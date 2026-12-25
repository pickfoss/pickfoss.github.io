window.LP = window.LP || {};

LP.data.addArticles([
  {
    id: "linux-installation-guide",
    pinned: true,
    order: 1,
    icon: "download",
    tone: "teal",
    published: "2026-12-23",
    updated: "2026-12-23",
    readingTime: 16,
    level: { tr: "Başlangıç", en: "Beginner" },
    title: {
      tr: "Linux Kurulumuna Detaylı Başlangıç: USB'den İlk Açılışa",
      en: "A Detailed Guide to Installing Linux: From USB to First Boot"
    },
    summary: {
      tr: "ISO indirmekten USB'ye yazmaya, dağıtım seçiminden Secure Boot ve dual boot'a, disk adlarından ilk güncellemelere kadar eksiksiz bir kurulum yol haritası.",
      en: "A complete installation roadmap: from downloading an ISO and writing a USB to choosing a distribution, Secure Boot, dual boot, disk names, and first-day updates."
    },
    highlights: {
      tr: [
        "Ventoy, Rufus, balenaEtcher ve dd karşılaştırması",
        "Dağıtım seçimi, canlı USB testi ve chooser bağlantısı",
        "Secure Boot, MOK kaydı ve BitLocker uyarıları",
        "Dual boot, disk adları ve izin hataları"
      ],
      en: [
        "Ventoy, Rufus, balenaEtcher, and dd compared",
        "Choosing a distribution, live USB testing, and the chooser",
        "Secure Boot, MOK enrolment, and BitLocker warnings",
        "Dual boot, disk names, and permission errors"
      ]
    },
    tags: {
      tr: ["Linux", "Kurulum", "USB", "Secure Boot", "Dual Boot", "Yeni başlayanlar"],
      en: ["Linux", "Installation", "USB", "Secure Boot", "Dual Boot", "Beginners"]
    },
    sections: [
      {
        id: "preparation",
        icon: "shield-check",
        title: {
          tr: "Kurulumdan önce: yedek, hedef ve donanım",
          en: "Before you start: backup, goal, and hardware"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux kurulumu planlı ilerlediğinizde geri dönüşü olan bir işlemdir. Kurulum medyasını hazırlamadan önce neyi neden yaptığınızı netleştirmek, sonradan “acaba yanlış diski mi seçtim?” endişesini ortadan kaldırır.",
              en: "Installing Linux is reversible when you plan ahead. Getting clear on what you are doing and why before preparing installation media removes the later worry of “did I just pick the wrong disk?”"
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Önemli dosyalarınızı harici bir diske veya güvenilir bir bulut hesabına yedekleyin; yalnızca belgeleri değil, tarayıcı yer imlerini, şifre yöneticisi kurtarma kodlarını ve lisans anahtarlarını da düşünün.",
                en: "Back up important files to an external drive or a trusted cloud account; include browser bookmarks, password-manager recovery codes, and licence keys, not just documents."
              },
              {
                tr: "Windows'u silmeyecekseniz BitLocker kurtarma anahtarınızı Microsoft hesabınızdan veya manage-bde -protectors -get C: çıktısından kaydedin.",
                en: "If you are keeping Windows, save your BitLocker recovery key from your Microsoft account or from the output of manage-bde -protectors -get C:."
              },
              {
                tr: "Kurulum için en az 8 GB, rahatça çalışmak için 16 GB'lık bir USB bellek ayırın; içindeki her şey silinecek.",
                en: "Set aside a USB flash drive of at least 8 GB, preferably 16 GB; everything on it will be erased."
              },
              {
                tr: "Günlük kullanım, oyun, ofis veya eski donanım gibi asıl hedefinizi belirleyin; dağıtım seçiminizi buna göre yapın.",
                en: "Decide on your main goal — daily use, gaming, office work, or reviving old hardware — and choose a distribution with that in mind."
              },
              {
                tr: "Masaüstü için 4 GB RAM ve 30 GB boş disk pratik alt sınırdır; hafif dağıtımlar 2 GB RAM'li makinelerde de çalışabilir.",
                en: "For a desktop, 4 GB of RAM and 30 GB of free disk space are practical minimums; lightweight distributions can run on machines with 2 GB of RAM."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yedek olmadan başlamayın",
              en: "Do not start without a backup"
            },
            text: {
              tr: "Disk bölümleme ve kurulum adımları yanlış hedef seçildiğinde veri kaybına yol açabilir. Önemli dosyalarınızın en az iki ayrı yerde kopyası olsun.",
              en: "Partitioning and installation can cause data loss when the wrong target is selected. Keep copies of important files in at least two separate places."
            }
          }
        ]
      },
      {
        id: "usb-writers",
        icon: "download",
        title: {
          tr: "USB'ye yazmak için hangi aracı seçmeli?",
          en: "Which tool should you use to write the USB?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "İndirdiğiniz ISO dosyasını USB'ye kopyalamak yetmez; dosya sistemini ve önyükleme kaydını yazacak bir araca ihtiyacınız vardır. Aşağıdaki araçların tümü işi yapar; farkları kullanım kolaylığı, platform ve çoklu önyükleme desteğidir.",
              en: "Copying the downloaded ISO file onto a USB drive is not enough; you need a tool that writes the filesystem and boot record. All the tools below get the job done; they differ in ease of use, platform, and multi-boot support."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "En uygun olduğu durum", "Platform", "Not"],
              en: ["Tool", "Best for", "Platform", "Note"]
            },
            rows: {
              tr: [
                ["Ventoy", "Tek USB'de birden fazla ISO denemek", "Windows, Linux", "Kurulumdan sonra ISO dosyalarını USB'ye kopyalarsınız. İleri düzey ve çoklu önyükleme için uygundur."],
                ["Rufus", "Windows'tan tek seferlik kurulum USB'si", "Windows", "ISO modunu seçin; yazma sonrası doğrulamayı açık bırakın. UEFI ve BIOS için ayrı hedef seçilebilir."],
                ["balenaEtcher", "Az tıklamayla güvenilir yazma", "Windows, macOS, Linux", "ISO'yu seçip hedefi gösterirsiniz; her yazmada diski doğrular. Tek imaj içindir."],
                ["Fedora Media Writer", "Fedora ve diğer ISO'lar için sade arayüz", "Windows, macOS, Linux", "Özel imaj seçeneğiyle diğer dağıtımları da yazabilir; Fedora'da önerilen resmî araçtır."],
                ["dd / GNOME Disks", "Ek yazılım kurmadan komut satırı veya masaüstü", "Linux", "dd güçlüdür ve onay sormaz. GNOME Disks'te “Disk İmajını Geri Yükle” seçeneği daha güvenlidir."]
              ],
              en: [
                ["Ventoy", "Trying several ISOs on one USB", "Windows, Linux", "After setup, you copy ISO files onto the USB. Suited to advanced users and multi-boot."],
                ["Rufus", "A one-off installer USB from Windows", "Windows", "Choose ISO mode and leave verification on after writing. UEFI and BIOS can be targeted separately."],
                ["balenaEtcher", "Reliable writing with a few clicks", "Windows, macOS, Linux", "Pick the ISO and target; it verifies the drive on every write. One image at a time."],
                ["Fedora Media Writer", "A simple interface for Fedora and other ISOs", "Windows, macOS, Linux", "Its custom-image option writes other distributions too; it is the recommended official tool for Fedora."],
                ["dd / GNOME Disks", "Command line or desktop without installing extra software", "Linux", "dd is powerful and asks no confirmation. GNOME Disks' “Restore Disk Image” is safer."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "Yeni başlıyorsanız Rufus (Windows) ya da balenaEtcher/Fedora Media Writer iyi bir başlangıçtır. Birden fazla dağıtım denemek istiyorsanız Ventoy pratik olur. Hangi aracı seçerseniz seçin USB'nin tamamı yeniden biçimlendirilir; önce yedekleyin.",
              en: "If you are new, Rufus (Windows) or balenaEtcher/Fedora Media Writer is a good starting point. If you want to try several distributions, Ventoy is convenient. Whichever tool you pick, the whole USB drive is reformatted, so back it up first."
            }
          },
          {
            type: "links",
            title: {
              tr: "Resmî indirme sayfaları",
              en: "Official download pages"
            },
            items: [
              {
                href: "https://www.ventoy.net/",
                external: true,
                label: "Ventoy",
                text: {
                  tr: "Çoklu ISO önyüklenebilir USB oluşturma aracı",
                  en: "Tool for creating a multi-ISO bootable USB"
                }
              },
              {
                href: "https://rufus.ie/",
                external: true,
                label: "Rufus",
                text: {
                  tr: "Windows için hızlı ve yaygın USB yazıcı",
                  en: "Fast, widely used USB writer for Windows"
                }
              },
              {
                href: "https://etcher.balena.io/",
                external: true,
                label: "balenaEtcher",
                text: {
                  tr: "Windows, macOS ve Linux için sade yazıcı",
                  en: "Simple writer for Windows, macOS, and Linux"
                }
              },
              {
                href: "https://fedoraproject.org/workstation/download/",
                external: true,
                label: "Fedora Media Writer",
                text: {
                  tr: "Fedora'nın resmî USB yazma aracı",
                  en: "Fedora's official USB writing tool"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "ISO'yu yalnızca resmî kaynaktan indirin",
              en: "Download ISO images only from official sources"
            },
            text: {
              tr: "Üçüncü taraf “hazır USB” imajları veya değiştirilmiş ISO'lar güvenilir değildir. Dosyayı dağıtımın kendi sitesinden veya resmî aynasından indirin ve bir sonraki adımda özetini doğrulayın.",
              en: "Third-party “ready-made USB” images or modified ISOs cannot be trusted. Download the file from the distribution's own site or an official mirror, then verify its checksum in the next step."
            }
          }
        ]
      },
      {
        id: "choosing-a-distribution",
        icon: "layers",
        title: {
          tr: "Hangi Linux dağıtımını seçmelisiniz?",
          en: "Which Linux distribution should you choose?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Tek bir “en iyi Linux” yoktur; masaüstü ortamı, paket tabanı ve güncelleme ritmi size uymalıdır. PickFOSS önerileri topluluk dostu, bağımsız ve öğrenmesi kolay seçeneklerden yanadır:",
              en: "There is no single “best Linux”; the desktop environment, package base, and update rhythm should fit you. PickFOSS recommendations favour community-friendly, independent, and approachable options:"
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Linux Mint (Cinnamon): Windows'tan geçenler için tanıdık masaüstü, sağlam Debian/Ubuntu tabanı ve geniş topluluk. Günlük iş ve ofis için ilk tercih.",
                en: "Linux Mint (Cinnamon): a familiar desktop for Windows switchers, a solid Debian/Ubuntu base, and a large community. A first choice for daily work and office tasks."
              },
              {
                tr: "MX Linux: Debian tabanlı, hafif ve kullanıma hazır araçlarla gelen bir masaüstü. Eski veya sınırlı donanımda akıcı kalır.",
                en: "MX Linux: a lightweight Debian-based desktop with ready-to-use tools. It stays responsive on older or modest hardware."
              },
              {
                tr: "CachyOS: Arch tabanlı ve performans odaklı. Yeni donanım, güncel çekirdek ve oyun için güçlü bir seçenektir; komut satırına biraz daha alışkın olmayı gerektirir.",
                en: "CachyOS: Arch-based and performance-focused. A strong pick for new hardware, current kernels, and gaming; it expects a little more familiarity with the command line."
              },
              {
                tr: "Fedora Workstation: Güncel çekirdek ve masaüstü bileşenleriyle yeni donanımı ve oyunu iyi destekler; hızlı sürüm döngüsü vardır.",
                en: "Fedora Workstation: current kernels and desktop components support new hardware and gaming well; it has a fast release cadence."
              },
              {
                tr: "Pardus: TÜBİTAK ULAKBİM tarafından geliştirilen Debian tabanlı dağıtım. Ofis ve kamu kurumlarında yönetimi kolay bir seçenek arıyorsanız inceleyin.",
                en: "Pardus: a Debian-based distribution developed by TÜBİTAK ULAKBİM. Look into it if you want an easy-to-manage option for office and public-sector use."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Ubuntu da geniş belgeleri ve topluluğuyla güçlü bir seçenektir; ancak Canonical bağlantısı nedeniyle PickFOSS sıralamalarında ikinci planda tutulur. Hangi dağıtımı seçerseniz seçin, canlı USB'de masaüstünü ve donanım uyumluluğunu önce deneyin.",
              en: "Ubuntu is also a strong option with extensive documentation and a large community; because of its Canonical ties, PickFOSS keeps it in the second tier of its rankings. Whichever distribution you choose, try the desktop and hardware compatibility from the live USB first."
            }
          },
          {
            type: "cta",
            title: {
              tr: "Kararsız mısınız? İki aracımız var",
              en: "Not sure? Use our two tools"
            },
            text: {
              tr: "60 dağıtımı taban, paket yöneticisi ve masaüstüne göre karşılaştırın ya da 12 kısa soruda size en uygun beş dağıtımı öğrenin.",
              en: "Compare 60 distributions by base, package manager, and desktop, or answer 12 short questions to discover your five best matches."
            },
            actions: [
              {
                label: { tr: "Dağıtımları karşılaştır", en: "Compare distributions" },
                href: "distros.html",
                kind: "primary",
                icon: "layers"
              },
              {
                label: { tr: "Linuxunu Seç testini başlat", en: "Start Choose Your Linux" },
                href: "chooser.html",
                kind: "secondary",
                icon: "sparkles"
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Masaüstü ortamı dağıtımdan önce gelir",
              en: "The desktop environment matters as much as the distribution"
            },
            text: {
              tr: "Cinnamon, Xfce, KDE Plasma ve GNOME günlük deneyimi belirler. Aynı dağıtımın farklı masaüstü sürümlerini canlı USB'de denemek, kısa yoldan karar vermenizi sağlar.",
              en: "Cinnamon, Xfce, KDE Plasma, and GNOME shape the everyday experience. Trying different desktop editions of the same distribution from a live USB is the quickest way to decide."
            }
          }
        ]
      },
      {
        id: "iso-verification",
        icon: "check",
        title: {
          tr: "ISO dosyasını indirdikten sonra doğrulayın",
          en: "Verify the ISO after downloading"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Eksik inen ya da bozulan bir imaj, USB'ye yazma sırasında hata vermese bile kurulumda “cannot read” veya açılış sorunlarına yol açabilir. Resmî sitede yayımlanan SHA-256 özetiyle karşılaştırma yapmak birkaç saniyenizi alır.",
              en: "A truncated or corrupted image may not fail while writing to USB but can still cause “cannot read” errors or boot problems during installation. Comparing it with the SHA-256 checksum published on the official site takes only a few seconds."
            }
          },
          {
            type: "code",
            label: { tr: "Linux / macOS — SHA-256", en: "Linux / macOS — SHA-256" },
            text: "sha256sum linuxmint.iso",
            note: {
              tr: "Dosya adını indirdiğiniz ISO ile değiştirin. macOS'ta sha256sum yerine shasum -a 256 kullanın.",
              en: "Replace the filename with the ISO you downloaded. On macOS, use shasum -a 256 instead of sha256sum."
            }
          },
          {
            type: "code",
            label: { tr: "Windows PowerShell — SHA-256", en: "Windows PowerShell — SHA-256" },
            text: "Get-FileHash .\\linuxmint.iso -Algorithm SHA256",
            note: {
              tr: "Çıkan Hash değerini resmî SHA256SUMS dosyasındaki değerle karşılaştırın.",
              en: "Compare the resulting Hash value with the one in the official SHA256SUMS file."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "İmza doğrulama daha da güçlüdür",
              en: "Signature verification is even stronger"
            },
            text: {
              tr: "Daha yüksek güvenlik istiyorsanız dağıtımın yayımladığı .sig veya .asc dosyasını GPG ile doğrulayın. SHA-256 bozulmayı yakalar; imza ise dosyanın gerçekten dağıtım ekibinden geldiğini kanıtlar.",
              en: "For higher assurance, verify the .sig or .asc file published by the distribution with GPG. SHA-256 catches corruption; a signature proves the file really came from the distribution's team."
            }
          }
        ]
      },
      {
        id: "bios-uefi",
        icon: "monitor",
        title: {
          tr: "BIOS/UEFI, önyükleme menüsü ve Secure Boot",
          en: "BIOS/UEFI, boot menu, and Secure Boot"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Modern bilgisayarlar UEFI ürün yazılımıyla açılır. Kurulum USB'sini görmek için bilgisayarı kapatıp açarken üreticinin önyükleme menüsü tuşuna basın (F12, F11, F9 veya Esc; ayar ekranı için F2 ya da Del). Menüde USB'yi “UEFI: ...” ön ekiyle seçin; Legacy/CSM seçeneğini yalnızca çok eski donanımda kullanın.",
              en: "Modern computers boot through UEFI firmware. To see the installer USB, press the manufacturer's boot-menu key while the machine restarts (F12, F11, F9, or Esc; F2 or Del for setup). Pick the USB entry prefixed with “UEFI: ...”; use Legacy/CSM only on very old hardware."
            }
          },
          {
            type: "p",
            text: {
              tr: "Secure Boot, ürün yazılımının yalnızca imzalı önyükleyicileri çalıştırmasını sağlar. Ubuntu, Linux Mint, Fedora, openSUSE ve Pardus gibi yaygın dağıtımların imzalı önyükleyicileri vardır ve Secure Boot açıkken genellikle sorunsuz açılır. Yine de kurulum öncesinde şu durumları bilmekte yarar var:",
              en: "Secure Boot makes firmware run only signed bootloaders. Widely used distributions such as Ubuntu, Linux Mint, Fedora, openSUSE, and Pardus ship signed bootloaders and usually start with Secure Boot enabled. Still, it helps to know these cases before installing:"
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "“Verification failed: (0x1A) Security Violation” görürseniz Secure Boot imzayı reddediyor demektir. Dağıtım Secure Boot destekliyorsa USB'yi UEFI modunda yeniden deneyin; desteklemiyorsa kurulum için geçici olarak kapatın.",
                en: "If you see “Verification failed: (0x1A) Security Violation”, Secure Boot is rejecting the signature. Retry the USB in UEFI mode if the distribution supports Secure Boot; if it does not, turn Secure Boot off temporarily for installation."
              },
              {
                tr: "NVIDIA gibi üçüncü taraf çekirdek modülleri ve bazı Arch tabanlı dağıtımlar MOK (Machine Owner Key) kaydı isteyebilir. Yeniden başlatmada “Enroll MOK” ekranı çıkarsa anahtarı kaydedin, parolayı girin ve yeniden başlatın.",
                en: "Third-party kernel modules such as NVIDIA, and some Arch-based distributions, may ask you to enrol a MOK (Machine Owner Key). If an “Enroll MOK” screen appears on reboot, enrol the key, enter your password, and reboot."
              },
              {
                tr: "Secure Boot'u kapatmak Windows 11 ve BitLocker için sorun çıkarabilir; bazı çevrimiçi oyunların hile korumaları da açık olmasını bekler. Windows'u kullanmaya devam edecekseniz kurulumdan sonra yeniden açmayı deneyin.",
                en: "Disabling Secure Boot can cause trouble with Windows 11 and BitLocker, and some online games' anti-cheat systems expect it enabled. If you will keep using Windows, try re-enabling it after installation."
              },
              {
                tr: "Windows açıkken BitLocker kullanıyorsanız ürün yazılımı ayarlarını değiştirmeden önce kurtarma anahtarınızı kaydedin; aksi halde açılışta “BitLocker recovery” ekranı sizi kilitleyebilir.",
                en: "If BitLocker is active while Windows is installed, save your recovery key before changing firmware settings; otherwise a “BitLocker recovery” screen can lock you out at boot."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "“Fast Boot” ile “Fast Startup” farklıdır",
              en: "“Fast Boot” and “Fast Startup” are different"
            },
            text: {
              tr: "Ürün yazılımındaki Fast Boot, USB'yi önyükleme menüsünde göstermeyebilir; geçici olarak kapatın. Windows'taki Fast Startup (Hızlı Başlatma) ise NTFS diskini yarı uykulu bırakır ve dual boot'ta Linux'un Windows bölümüne erişmesini engeller. İkisini de ayrı ayrı kontrol edin.",
              en: "Fast Boot in the firmware may hide the USB from the boot menu; turn it off temporarily. Fast Startup in Windows leaves the NTFS volume half-hibernated and blocks Linux from accessing it in a dual-boot setup. Check both settings separately."
            }
          }
        ]
      },
      {
        id: "disk-permissions",
        icon: "hard-drive",
        title: {
          tr: "Disk adları, /dev/sda ve izin hataları",
          en: "Disk names, /dev/sda, and permission errors"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta diskler /dev altında aygıt dosyaları olarak görünür. Eski SATA diskler sda, sdb...; NVMe diskler nvme0n1...; bölümler ise sda1, nvme0n1p1 gibi numarayla biter. Harf sırası her açılışta değişebilir; bu yüzden işlem yapmadan önce boyut ve modeli doğrulayın.",
              en: "On Linux, disks appear as device files under /dev. Older SATA disks are sda, sdb…; NVMe disks are nvme0n1…; partitions end with a number such as sda1 or nvme0n1p1. Letter order can change between boots, so confirm size and model before touching anything."
            }
          },
          {
            type: "code",
            label: {
              tr: "Diskleri ve bağlama noktalarını listele",
              en: "List disks and mount points"
            },
            text: "lsblk -o NAME,SIZE,MODEL,FSTYPE,MOUNTPOINT",
            note: {
              tr: "Önyüklenebilir USB'nizi listede boyutu ve modeliyle bulun. Kurulum USB'si yazılırken hedef, bölüm değil USB'nin kendisidir (ör. /dev/sdb, /dev/sdb1 değil).",
              en: "Find your bootable USB in the list by size and model. When writing an installer USB, the target is the whole USB device, not a partition (e.g. /dev/sdb, not /dev/sdb1)."
            }
          },
          {
            type: "p",
            text: {
              tr: "Bir USB'yi yazıcıya verirken “permission denied” almanız normaldir: blok aygıtlar güvenlik gereği yalnızca root tarafından yazılabilir. Bu kural yanlışlıkla sistem diskinizi silmenizi engeller. Çözüm /dev/sda üzerinde chmod veya chown denemek değil; yetkiyi isteyen bir yazıcı kullanmak ya da gerekli tek komut için sudo çalıştırmaktır.",
              en: "Getting “permission denied” when handing a USB drive to a writer is normal: block devices are writable only by root for safety. This rule stops you from wiping your system disk by accident. The fix is not to try chmod or chown on /dev/sda; use a writer that asks for privileges, or run the single command you need with sudo."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Hedef USB'nin bağlı bölümlerini önce ayırın: udisksctl unmount -b /dev/sdb1 (sdb1 yerine kendi bölümünüzü yazın).",
                en: "Unmount the target USB's mounted partitions first: udisksctl unmount -b /dev/sdb1 (replace sdb1 with your partition)."
              },
              {
                tr: "ISO'yu ham olarak yazmak için: sudo dd if=~/Downloads/linuxmint.iso of=/dev/sdb bs=4M status=progress conv=fsync. Ardından sync çalıştırıp USB'yi güvenle çıkarın.",
                en: "To write the ISO raw: sudo dd if=~/Downloads/linuxmint.iso of=/dev/sdb bs=4M status=progress conv=fsync. Then run sync and remove the USB safely."
              },
              {
                tr: "dd onay sormaz ve of= hedefini ne yazarsanız oraya yazar. /dev/sda sistem diskinizse ve USB'niz /dev/sdb ise sdb'yi kullanın; emin değilseniz dd yerine GNOME Disks veya Etcher'ı seçin.",
                en: "dd asks no confirmation and writes wherever of= points. If /dev/sda is your system disk and your USB is /dev/sdb, use sdb; if in doubt, choose GNOME Disks or Etcher instead of dd."
              },
              {
                tr: "Takılı bir USB veri diskine dosya kopyalarken izin hatası alıyorsanız bu aygıt izni değil dosya sistemi iznidir: ext4'te chown, exFAT/NTFS'te bağlama seçenekleri (uid, gid) gerekir. Kurulum USB'si için bu adım gerekmez.",
                en: "If you get a permission error while copying files to a mounted USB data drive, that is filesystem permission, not device permission: use chown on ext4, or mount options (uid, gid) on exFAT/NTFS. An installer USB does not need this step."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Asla sudo chmod 777 /dev/sda yazmayın",
              en: "Never run sudo chmod 777 /dev/sda"
            },
            text: {
              tr: "Blok aygıtın izinlerini genişletmek kalıcı bir çözüm değildir; udev kuralları yeniden başlatmada izinleri geri alır ve yanlış bir komut diskteki veriyi geri dönüşsüz silebilir. Gereken tek şey doğru aygıtı seçip yetkiyi sudo ya da polkit üzerinden vermektir.",
              en: "Loosening a block device's permissions is not a lasting fix: udev rules restore them on reboot, and a mistyped command can erase a disk irreversibly. All you need is to select the right device and grant privilege through sudo or polkit."
            }
          }
        ]
      },
      {
        id: "live-usb",
        icon: "terminal",
        title: {
          tr: "Canlı USB'yi deneme ve kurulum türü",
          en: "Trying the live USB and choosing an install type"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "USB'den UEFI modunda açıldığınızda çoğu dağıtım önce masaüstünü “canlı oturum” olarak başlatır. Burada hiçbir şey sabit diske yazılmaz; kuruluma geçmeden önce Wi-Fi, ses, dokunmatik yüzey, ekran parlaklığı ve varsa harici monitörü test edin.",
              en: "When you boot from USB in UEFI mode, most distributions first start the desktop as a “live session”. Nothing is written to the internal disk there; before installing, test Wi-Fi, sound, the touchpad, brightness, and any external monitor."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Açılış menüsünde “Try” veya “Start Linux Mint” gibi canlı oturum seçeneğini seçin; doğrudan kuruluma atlamayın.",
                en: "Choose the live-session option such as “Try” or “Start Linux Mint” in the boot menu; do not jump straight into the installer."
              },
              {
                tr: "Ağa bağlanın, ses ve ekranı kontrol edin; dizüstü bilgisayarda kapağı kapatıp açarak uyku modunu deneyin.",
                en: "Connect to the network, check sound and display, and test suspend by closing and opening the lid on a laptop."
              },
              {
                tr: "Masaüstündeki kurulum simgesini başlatın; dil, klavye ve saat dilimi adımlarını izleyin.",
                en: "Launch the installer icon on the desktop and follow the language, keyboard, and time-zone steps."
              },
              {
                tr: "“Diski sil ve Linux kur” seçeneği tüm diski temizler. Windows'u koruyacaksanız önce Windows içinde bölüm küçültüp boş alan hazırlayın; kurulumda “Windows yanına kur” ya da “Başka bir şey” seçeneğini kullanın.",
                en: "“Erase disk and install Linux” wipes the whole drive. If you want to keep Windows, shrink its partition inside Windows first and choose “Install alongside Windows” or “Something else” in the installer."
              },
              {
                tr: "Tam disk şifreleme istiyorsanız kurtarma parolasını güvenli bir yere yazın; bu parola kaybolursa veriler açılamaz. Kurulum bitince yeniden başlatın ve USB'yi çıkarın.",
                en: "If you enable full-disk encryption, write the recovery passphrase somewhere safe; without it the data cannot be unlocked. When installation finishes, reboot and remove the USB drive."
              }
            ]
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Kurulumda hedef diski iki kez kontrol edin",
              en: "Double-check the target disk during installation"
            },
            text: {
              tr: "Özellikle birden fazla disk varken kurulum sihirbazının hangi sürücüyü seçtiğini gösteren satırı okuyun. Yanlışlıkla yedek diskinizi biçimlendirmemek için önemli disklerinizi kurulum sırasında fiziksel olarak çıkarın.",
              en: "Especially with more than one drive, read the line showing which disk the installer selected. To avoid formatting a backup drive by mistake, physically disconnect important disks during installation."
            }
          }
        ]
      },
      {
        id: "dual-boot",
        icon: "grid-2x2",
        title: {
          tr: "Windows'un yanına dual boot kurulumu",
          en: "Dual-boot installation alongside Windows"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aynı bilgisayarda Windows ve Linux'u birlikte kullanmak mümkündür; ancak iki işletim sistemi de önyükleme düzenini ve disk bölümlerini paylaşır. Kurulumdan önce Windows tarafında şu hazırlıkları yapın:",
              en: "Running Windows and Linux together on one computer is possible, but both systems share the boot setup and partitions. Make these preparations on the Windows side before installing:"
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "BitLocker kurtarma anahtarınızı kaydedin ve mümkünse korumayı geçici olarak askıya alın; Linux kurulumu önyükleme ölçümlerini değiştirebilir.",
                en: "Save your BitLocker recovery key and, if possible, suspend protection temporarily; installing Linux can change the boot measurements."
              },
              {
                tr: "Windows'ta “Hızlı Başlatma”yı kapatın: Denetim Masası > Güç Seçenekleri > Güç düğmelerinin yapabileceklerini seçin. Bu seçenek NTFS bölümünü yarı uykulu bırakır.",
                en: "Turn off “Fast Startup” in Windows: Control Panel > Power Options > Choose what the power buttons do. This setting leaves the NTFS volume half-hibernated."
              },
              {
                tr: "Disk Yönetimi'nde Windows bölümünü sağ tıklayıp “Birimi Küçült” ile en az 30–50 GB boş alan ayırın; bu alanı biçimlendirmeyin, kurulumda kullanılacak.",
                en: "In Disk Management, right-click the Windows volume and use “Shrink Volume” to free at least 30–50 GB; do not format that space, the installer will use it."
              },
              {
                tr: "Windows'un EFI Sistem Bölümü'nü (genellikle 100–300 MB) silmeyin veya biçimlendirmeyin; Linux kurulumu önyükleyicisini buraya ekler.",
                en: "Do not delete or format Windows' EFI System Partition (usually 100–300 MB); the Linux installer adds its bootloader there."
              },
              {
                tr: "Linux kurulumunda “Windows yanına kur” seçeneği genellikle işi otomatik yapar. “Başka bir şey” seçeneğini kullanırsanız yalnızca ayırdığınız boş alana ext4 kök bölümü (/) oluşturun; Windows bölümlerine dokunmayın.",
                en: "“Install alongside Windows” usually handles the work automatically. If you choose “Something else”, create an ext4 root partition (/) only in the free space you prepared; leave Windows partitions untouched."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Kurulumdan sonra bilgisayar doğrudan Windows ile açılıyorsa ürün yazılımı önyükleme sırasına bakın. GRUB menüsü görünmüyorsa Linux'ta sudo update-grub (Debian/Ubuntu/Mint/Pardus) veya sudo grub-mkconfig -o /boot/grub/grub.cfg (Fedora/Arch) komutunu çalıştırın. GRUB, Windows'u çoğu zaman kendisi bulur; bulmazsa os-prober paketinin kurulu olduğundan emin olun. Windows güncellemeleri bazen GRUB'u öne alabilir; aynı yöntemle geri alınabilir.",
              en: "If the computer still boots straight into Windows, check the firmware boot order. If the GRUB menu does not appear, run sudo update-grub (Debian/Ubuntu/Mint/Pardus) or sudo grub-mkconfig -o /boot/grub/grub.cfg (Fedora/Arch) on Linux. GRUB usually finds Windows by itself; if not, make sure the os-prober package is installed. Windows updates can occasionally put themselves first again; the same method restores GRUB."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Windows'u silmeyin, yalnızca yanına kurun",
              en: "Do not remove Windows, install alongside it"
            },
            text: {
              tr: "Dual boot kurulumunda en sık hata, Windows bölümünü yanlışlıkla biçimlendirmek veya EFI bölümünü silmektir. Kurulumun özet ekranında hangi bölümün biçimlendirileceğini görmeden “İleri”ye basmayın.",
              en: "The most common dual-boot mistake is formatting the Windows partition or deleting the EFI partition by accident. Do not press “Next” on the summary screen until you have checked which partitions will be formatted."
            }
          }
        ]
      },
      {
        id: "first-boot",
        icon: "sparkles",
        title: {
          tr: "İlk açılış ve kurulum sonrası ayarlar",
          en: "First boot and post-install setup"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kurulum tamamlandıktan sonra ilk iş güncellemeleri yüklemek ve sistemi kendi ihtiyaçlarınıza hazırlamaktır. Aşağıdaki komutlar dağıtım ailesine göre güncelleme yapar; ilk çalıştırmada ağ bağlantınızın açık olması gerekir.",
              en: "After installation, the first job is to apply updates and prepare the system around your needs. The commands below update by distribution family; you need a working network connection on first run."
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
              tr: "Yeni bir çekirdek kurulduysa güncelleme sonunda yeniden başlatın.",
              en: "If a new kernel was installed, reboot after the upgrade finishes."
            }
          },
          {
            type: "code",
            label: "Fedora",
            text: "sudo dnf upgrade --refresh",
            note: {
              tr: "Güncellemeleri uygulamak için onay isteğini kabul edin.",
              en: "Accept the confirmation prompt to apply the updates."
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
              tr: "Arch tabanlı sistemlerde kısmi güncelleme yapmayın; her zaman -Syu kullanın.",
              en: "Do not perform partial upgrades on Arch-based systems; always use -Syu."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yeniden başlattıktan sonra ekran kartı sürücünüzü kontrol edin: Linux Mint'te Sürücü Yöneticisi, Ubuntu'da Ek Sürücüler, Fedora'da yazılım araçları uygun sürücüyü önerir.",
                en: "After rebooting, check your graphics driver: Driver Manager on Linux Mint, Additional Drivers on Ubuntu, or software tools on Fedora will suggest the right one."
              },
              {
                tr: "Güvenlik duvarını açın (ör. Gufw/ufw veya firewalld) ve oturum açılışını istediğiniz gibi yapılandırın.",
                en: "Enable the firewall (e.g. Gufw/ufw or firewalld) and configure login the way you want."
              },
              {
                tr: "Sistem anlık görüntüleri veya düzenli yedekleme kurun; Linux Mint'te Timeshift, Btrfs kullanan sistemlerde Snapper iyi bir başlangıçtır.",
                en: "Set up system snapshots or regular backups; Timeshift on Linux Mint and Snapper on Btrfs systems are good starting points."
              },
              {
                tr: "Flatpak'ı kurun ve Flathub deposunu ekleyin; ardından uygulamaları PickFOSS kategorilerinden seçin.",
                en: "Install Flatpak, add the Flathub repository, and then choose applications from the PickFOSS categories."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Flatpak ve Flathub — Debian/Ubuntu/Mint/Pardus",
              en: "Flatpak and Flathub — Debian/Ubuntu/Mint/Pardus"
            },
            text: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
            note: {
              tr: "Fedora'da ilk satır yerine sudo dnf install flatpak kullanın. Kurulumdan sonra oturumu kapatıp açın.",
              en: "On Fedora, use sudo dnf install flatpak for the first line. Log out and back in after setup."
            }
          },
          {
            type: "cta",
            title: {
              tr: "Uygulamalarınızı seçin",
              en: "Choose your applications"
            },
            text: {
              tr: "Günlük işleriniz için açık kaynak uygulamaları kategorilerden bulabilir veya bir uygulamanın Linux'ta olup olmadığını Uygulama Ara sayfasında sorgulayabilirsiniz.",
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
        id: "troubleshooting",
        icon: "alert-circle",
        title: {
          tr: "Sık karşılaşılan sorunlar ve çözümleri",
          en: "Common problems and fixes"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kurulum her zaman ilk denemede tamamlanmayabilir. Aşağıdaki belirtiler en sık raporlanan sorunlardır; her adımda hangi diski veya aygıtı seçtiğinizi kontrol edin.",
              en: "Installation does not always succeed on the first try. The symptoms below are the most commonly reported ones; at every step, check which disk or device you have selected."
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
                ["USB önyükleme menüsünde görünmüyor", "Fast Boot açık, USB yanlış modda veya imaj bozuk", "Ürün yazılımındaki Fast Boot'u kapatın, farklı bir USB portu deneyin, ISO'yu yeniden doğrulayıp yazın; menüde “UEFI: USB” girdisini seçin."],
                ["“Security Violation” veya imza hatası", "Secure Boot imzayı reddediyor", "Dağıtım Secure Boot destekliyorsa UEFI USB'yi yeniden deneyin; değilse geçici olarak kapatın veya MOK kaydını tamamlayın."],
                ["Kurulumda disk görünmüyor", "BIOS'ta Intel RST/RAID modu açık", "Önce BitLocker anahtarınızı kaydedin; üretici desteğiyle SATA modunu AHCI'ya alın veya kuruluma sürücü ekleyin. Windows'u hazırlamadan bu ayarı değiştirmeyin."],
                ["Kurulumdan sonra Wi-Fi yok", "Ürün yazılımı veya çekirdek sürücüsü eksik", "Geçici olarak Ethernet ya da telefon USB paylaşımı kullanın; dağıtımın sürücü aracını veya ek depoyu kurup yeniden başlatın."],
                ["NVIDIA'da siyah ekran veya takılma", "Açık kaynak sürücü yeni kartı desteklemiyor", "Önyükleme menüsünde “safe graphics” seçeneğini deneyin; kurulumdan sonra dağıtımın sürücü aracıyla kapalı sürücüyü kurun."],
                ["Windows doğrudan açılıyor, GRUB gelmiyor", "UEFI önyükleme sırasında Windows önde", "Ürün yazılımı menüsünden Linux/GRUB girdisini ilk sıraya alın; Linux'ta efibootmgr ile sırayı kontrol edin."],
                ["Dosya kopyalarken “permission denied”", "Aygıt izni veya dosya sistemi sahipliği", "USB yazarken sudo ya da polkit'li yazıcı kullanın; takılı veri diskinde chown veya bağlama seçeneklerini uygulayın. /dev/sda izinlerini değiştirmeyin."],
                ["Windows ile saat farklı", "Windows yerel saati, Linux UTC'yi kullanıyor", "Linux'ta timedatectl set-local-rtc 1 --adjust-system-clock çalıştırın veya Windows'ta UTC kullanımını etkinleştirin."]
              ],
              en: [
                ["USB does not appear in the boot menu", "Fast Boot is on, the USB is in the wrong mode, or the image is corrupt", "Turn off Fast Boot in firmware, try another USB port, re-verify and rewrite the ISO; pick the “UEFI: USB” entry in the menu."],
                ["“Security Violation” or signature error", "Secure Boot is rejecting the signature", "Retry the UEFI USB if the distribution supports Secure Boot; otherwise disable it temporarily or complete MOK enrolment."],
                ["The installer cannot see the disk", "Intel RST/RAID mode is enabled in firmware", "Save your BitLocker key first; with vendor guidance switch SATA mode to AHCI or load a driver in the installer. Do not change this setting without preparing Windows."],
                ["No Wi-Fi after installation", "Firmware or kernel driver is missing", "Temporarily use Ethernet or phone USB tethering; install the distribution's driver tool or an extra repository, then reboot."],
                ["Black screen or freeze with NVIDIA", "The open-source driver does not support the new card", "Try the “safe graphics” boot option; after installation, install the proprietary driver through the distribution's driver tool."],
                ["Windows starts directly and GRUB never appears", "Windows is first in the UEFI boot order", "Move the Linux/GRUB entry to the top in firmware setup; check the order with efibootmgr from Linux."],
                ["“Permission denied” while copying files", "Device permission or filesystem ownership", "Use sudo or a polkit-backed writer for USB drives, and chown or mount options on a mounted data drive. Do not change /dev/sda permissions."],
                ["Clock differs between Windows and Linux", "Windows uses local time while Linux uses UTC", "Run timedatectl set-local-rtc 1 --adjust-system-clock on Linux or enable UTC time in Windows."]
              ]
            }
          }
        ]
      },
      {
        id: "checklist",
        icon: "list",
        title: {
          tr: "Kurulum öncesi ve sonrası kontrol listesi",
          en: "Pre- and post-install checklist"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki maddeleri sırayla işaretlemek gözden kaçan adımları önler. İlk yedi madde kurulumdan önce, kalanlar kurulumdan sonra tamamlanmalıdır.",
              en: "Ticking these items in order prevents overlooked steps. The first seven belong before installation; the rest come after."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Önemli dosyaların yedeği alındı.",
                en: "Important files are backed up."
              },
              {
                tr: "Windows kullanılacaksa BitLocker kurtarma anahtarı kaydedildi.",
                en: "If Windows will be kept, the BitLocker recovery key is saved."
              },
              {
                tr: "ISO resmî kaynaktan indirildi ve SHA-256 özeti doğrulandı.",
                en: "The ISO was downloaded from an official source and its SHA-256 checksum verified."
              },
              {
                tr: "USB yazıcı ve hedef aygıt (ör. /dev/sdb) doğru seçildi.",
                en: "The USB writer and target device (e.g. /dev/sdb) are chosen correctly."
              },
              {
                tr: "Canlı USB'de ağ, ses ve ekran test edildi.",
                en: "Network, sound, and display were tested from the live USB."
              },
              {
                tr: "Secure Boot ve MOK durumu netleştirildi.",
                en: "The Secure Boot and MOK situation is clear."
              },
              {
                tr: "Dual boot için Windows'ta Hızlı Başlatma kapatıldı ve boş alan hazırlandı.",
                en: "For dual boot, Fast Startup is disabled in Windows and free space is prepared."
              },
              {
                tr: "Kurulum tamamlandı, USB çıkarıldı ve sistem ilk kez yeniden başlatıldı.",
                en: "Installation finished, the USB was removed, and the system booted for the first time."
              },
              {
                tr: "Güncellemeler yüklendi ve sürücüler kontrol edildi.",
                en: "Updates are installed and drivers checked."
              },
              {
                tr: "Flatpak/Flathub ve yedekleme düzeni kuruldu.",
                en: "Flatpak/Flathub and a backup routine are set up."
              }
            ]
          }
        ]
      },
      {
        id: "video-resources",
        icon: "clapperboard",
        title: {
          tr: "Videolu kaynaklar ve rehberler",
          en: "Video sources and guides"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yazılı adımları görsel olarak takip etmek veya farklı anlatımları izlemek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce, ikinci video Türkçe anlatımdır; ikinci video kurulum anlatımına 4:51'den başlar.",
              en: "If you want to follow the written steps visually or watch a different walkthrough, use the two videos below. The first video is in English and the second is in Turkish; the second video starts at the installation walkthrough at 4:51."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "pwWfJwlZLWg",
                url: "https://www.youtube.com/watch?v=pwWfJwlZLWg",
                title: {
                  tr: "How to Download and Install Linux from USB Flash Drive Step-By-Step Guide",
                  en: "How to Download and Install Linux from USB Flash Drive Step-By-Step Guide"
                },
                source: {
                  tr: "HelpCloud (İngilizce)",
                  en: "HelpCloud (English)"
                },
                description: {
                  tr: "Linux ISO'sunu indirme, USB belleğe yazma ve adım adım kurulum anlatımı.",
                  en: "Downloading a Linux ISO, writing it to a USB flash drive, and installing step by step."
                }
              },
              {
                id: "dtNtOB-eEhw",
                url: "https://www.youtube.com/watch?v=dtNtOB-eEhw&t=291s",
                start: 291,
                title: {
                  tr: "Linuxa Geçme Rehberi - Sıfırdan Adım Adım Linux Kurulumu",
                  en: "Linuxa Geçme Rehberi - Sıfırdan Adım Adım Linux Kurulumu"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Sıfırdan adım adım Linux kurulumu; video 4:51'deki kurulum bölümünden başlıyor.",
                  en: "Step-by-step Linux installation from scratch; the video starts at the installation section at 4:51."
                }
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
              tr: "Kuruluma hazırlık aşamasını derinleştirmek için iki ek kaynak: ilki İngilizce olarak Ventoy ile çoklu önyüklenebilir USB hazırlamayı, ikincisi Türkçe olarak Ventoy'un ne işe yaradığını ve tek USB'de birden fazla ISO'yu nasıl çalıştıracağını anlatıyor.",
              en: "Two extras to go deeper into installation preparation: the first shows preparing a multi-boot USB with Ventoy in English, the second explains what Ventoy does and how to boot several ISOs from one USB in Turkish."
            },
            items: [
              {
                id: "10L8aCY3VBs",
                url: "https://www.youtube.com/watch?v=10L8aCY3VBs",
                title: {
                  tr: "How to create a Ventoy Bootable Flash Drive for Linux Distribution Installation and Testing",
                  en: "How to create a Ventoy Bootable Flash Drive for Linux Distribution Installation and Testing"
                },
                source: {
                  tr: "Learn Linux TV (İngilizce)",
                  en: "Learn Linux TV (English)"
                },
                description: {
                  tr: "Ventoy ile Linux dağıtımı kurulumu ve testi için önyüklenebilir USB bellek hazırlama.",
                  en: "Preparing a bootable USB flash drive with Ventoy for installing and testing Linux distributions."
                }
              },
              {
                id: "3PsRxJZTXEY",
                url: "https://www.youtube.com/watch?v=3PsRxJZTXEY",
                title: {
                  tr: "Ventoy USB Diskinize Yüzlerce ISO Yazdırın",
                  en: "Write Hundreds of ISOs to Your USB Drive with Ventoy"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Ventoy'un çoklu ISO önyükleme mantığı ve USB belleğe kurulumu.",
                  en: "Ventoy's multi-ISO boot logic and how to install it on a USB drive."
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
              tr: "Linux kurulumunu güvenilir kaynaklardan daha ayrıntılı öğrenmek için resmî dağıtım belgelerine ve USB hazırlama araçlarının sitelerine aşağıdan ulaşabilirsiniz.",
              en: "For deeper, authoritative Linux installation material, use the official distribution documentation and USB tool sites below."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://linuxmint-installation-guide.readthedocs.io/en/latest/",
                external: true,
                label: "Linux Mint Installation Guide",
                text: {
                  tr: "Linux Mint kurulum rehberi: USB hazırlama, bölümleme ve ilk açılış",
                  en: "Linux Mint installation guide: USB preparation, partitioning, and first boot"
                }
              },
              {
                href: "https://ubuntu.com/tutorials/install-ubuntu-desktop",
                external: true,
                label: "Ubuntu Desktop kurulumu",
                text: {
                  tr: "Ubuntu'nun resmî adım adım masaüstü kurulum eğitimi",
                  en: "Ubuntu's official step-by-step desktop installation tutorial"
                }
              },
              {
                href: "https://docs.fedoraproject.org/en-US/fedora/latest/install-guide/",
                external: true,
                label: "Fedora Installation Guide",
                text: {
                  tr: "Fedora'nın resmî kurulum kılavuzu",
                  en: "Fedora's official installation guide"
                }
              },
              {
                href: "https://www.debian.org/releases/stable/amd64/index.en.html",
                external: true,
                label: "Debian Installation Guide",
                text: {
                  tr: "Debian kararlı sürüm kurulum kılavuzu",
                  en: "Debian stable installation guide"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/Installation_guide",
                external: true,
                label: "Arch Wiki — Installation guide",
                text: {
                  tr: "UEFI, bölümleme ve önyükleyici adımlarını ayrıntılı anlatan topluluk rehberi",
                  en: "Community guide detailing UEFI, partitioning, and bootloader steps"
                }
              },
              {
                href: "https://www.ventoy.net/",
                external: true,
                label: "Ventoy",
                text: {
                  tr: "Tek USB'de birden fazla ISO önyüklemek için açık kaynak araç",
                  en: "Open-source tool for booting multiple ISOs from one USB"
                }
              },
              {
                href: "https://rufus.ie/",
                external: true,
                label: "Rufus",
                text: {
                  tr: "Windows'ta önyüklenebilir USB oluşturma aracı",
                  en: "Bootable USB creation tool for Windows"
                }
              },
              {
                href: "https://etcher.balena.io/",
                external: true,
                label: "balenaEtcher",
                text: {
                  tr: "Windows, macOS ve Linux için sade imaj yazma aracı",
                  en: "Simple image writer for Windows, macOS, and Linux"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "linux-post-install-first-10-steps",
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
            text: "mkdir -p \"/media/$USER/YEDEK/Belgeler\"\nrsync -avh --delete ~/Belgeler/ \"/media/$USER/YEDEK/Belgeler/\"",
            note: {
              tr: "YEDEK yerine takılı diskinizin etiketini yazın; disk otomatik bağlandığında /media/kullanıcı/ETİKET altında görünür. Belgeler klasörünüz farklı adlandırılmışsa yolu ona göre değiştirin. Kaynak ve hedef yolun sonundaki / işareti önemlidir: kaynakta dizinin içeriğini, hedefte o dizinin kendisini hedefler. --delete hedefte kaynakta olmayan dosyaları siler; ilk denemede bu seçeneği kaldırıp deneme kopyası alın.",
              en: "Replace YEDEK with your mounted drive's label; when the drive mounts automatically it appears under /media/user/LABEL. Adjust ~/Belgeler if your folders use English names. The trailing / matters: on the source it means the directory's contents, on the destination the directory itself. --delete removes files on the target that no longer exist in the source; for a first run, omit it or test on a copy."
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
  },
  {
    id: "public-sector-open-source-migration",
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
  },
  {
    id: "run-open-source-ai-locally",
    order: 4,
    icon: "cpu",
    tone: "ink",
    published: "2026-12-23",
    updated: "2026-12-23",
    readingTime: 15,
    level: { tr: "Başlangıç", en: "Beginner" },
    title: {
      tr: "Kendi Bilgisayarına Yapay Zeka Kurmak: Açık Kaynak Yerel LLM Rehberi",
      en: "Running Open-Source AI on Your Own Computer: A Local LLM Guide"
    },
    summary: {
      tr: "Bulut aboneliklerine bağımlı kalmadan açık kaynak yapay zeka modellerini kendi donanımınızda çalıştırın: donanım seçiminden Ollama, Jan ve Open WebUI kurulumuna, model seçiminden gizlilik ve güvenliğe kadar adım adım bir rehber.",
      en: "Run open-source AI models on your own hardware without depending on cloud subscriptions: a step-by-step guide from hardware sizing and Ollama, Jan, and Open WebUI setup to model selection, privacy, and security."
    },
    highlights: {
      tr: [
        "Yerel yapay zekanın gizlilik, maliyet ve çevrimdışı çalışma avantajları",
        "RAM ve VRAM'e göre model boyutu seçimi ve kuantizasyonun anlamı",
        "Ollama, llama.cpp, Jan, GPT4All, AnythingLLM ve Open WebUI karşılaştırması",
        "Kendi belgelerinizle çalışma (RAG), güvenlik ve sık görülen hatalar"
      ],
      en: [
        "Privacy, cost, and offline advantages of local AI",
        "Choosing model size by RAM and VRAM, and what quantization means",
        "Ollama, llama.cpp, Jan, GPT4All, AnythingLLM, and Open WebUI compared",
        "Working with your own documents (RAG), security, and common pitfalls"
      ]
    },
    tags: {
      tr: ["Yapay Zeka", "Açık Kaynak", "Yerel LLM", "Ollama", "Gizlilik", "Linux"],
      en: ["AI", "Open Source", "Local LLM", "Ollama", "Privacy", "Linux"]
    },
    sections: [
      {
        id: "why-local",
        icon: "shield-check",
        title: {
          tr: "Neden kendi bilgisayarında yapay zeka? Gizlilik, bağımsızlık ve maliyet",
          en: "Why run AI on your own computer? Privacy, independence, and cost"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "ChatGPT, Gemini veya Claude gibi bulut servisleri güçlüdür; ancak yazdığınız her istem, yüklediğiniz her belge ve ürettiğiniz her yanıt uzak sunucularda işlenir. Yerel yapay zeka ise modelin ağırlıklarını kendi diskinize indirip hesaplamayı kendi işlemcinizde veya ekran kartınızda yapmanız anlamına gelir. Model internet bağlantısı olmadan da çalışır ve verileriniz cihazınızdan çıkmaz.",
              en: "Cloud services such as ChatGPT, Gemini, or Claude are powerful, but every prompt you type, every file you upload, and every response you receive is processed on remote servers. Local AI means downloading the model weights to your own disk and doing the computation on your own processor or graphics card. The model keeps working without an internet connection, and your data never leaves your device."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Hassas belge, kişisel veri veya şirket içi yazışmaları buluta göndermeden işleyebilirsiniz.",
                en: "You can process sensitive documents, personal data, or internal correspondence without sending them to the cloud."
              },
              {
                tr: "Aylık abonelik, kullanım kotası veya API faturası olmadan istediğiniz kadar deneme yapabilirsiniz.",
                en: "You can experiment as much as you like without a monthly subscription, usage quota, or API bill."
              },
              {
                tr: "İnternet kesildiğinde ya da bir hizmet erişime kapandığında araçlarınız çalışmaya devam eder.",
                en: "When the internet drops or a service becomes unavailable, your tools keep working."
              },
              {
                tr: "Modeli, arayüzü ve eklentileri kendi ihtiyacınıza göre seçip değiştirebilirsiniz.",
                en: "You can choose and replace the model, interface, and extensions to suit your own needs."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yerel her zaman daha güçlü demek değildir",
              en: "Local is not automatically more capable"
            },
            text: {
              tr: "8 GB RAM'li bir dizüstünde çalışan 3-8 milyar parametreli bir model, en büyük bulut modellerinin genel bilgi ve karmaşık akıl yürütme düzeyine ulaşamaz. Yerel modelin gücü gizlilik, çevrimdışı çalışma, sınırsız kullanım ve tam denetimdedir. En zor görevler için bulut modelini, hassas ve günlük işler için yerel modeli kullanan hibrit bir düzen çoğu zaman en pratik çözümdür.",
              en: "A 3-8 billion parameter model running on an 8 GB laptop cannot match the general knowledge and complex reasoning of the largest cloud models. The strength of a local model is privacy, offline operation, unlimited use, and full control. A hybrid setup — a cloud model for the hardest tasks and a local model for sensitive, everyday work — is usually the most practical approach."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Yerel model hangi işlerde parlıyor?",
              en: "Where does a local model shine?"
            },
            text: {
              tr: "Uzun bir belgeyi özetlemek, e-posta ve rapor taslağı yazmak, çeviri yapmak, notlardan soru-cevap çıkarmak, kod tamamlama ve kişisel bilgi tabanınızda arama yapmak yerel modellerin rahatça üstesinden geldiği işlerdir. Önce bu görevlerle başlayıp donanımınızın sınırlarını tanıyın.",
              en: "Summarising a long document, drafting emails and reports, translating, answering questions from your notes, completing code, and searching your personal knowledge base are tasks local models handle comfortably. Start with these jobs and learn the limits of your hardware along the way."
            }
          }
        ]
      },
      {
        id: "hardware",
        icon: "cpu",
        title: {
          tr: "Donanım: Hangi model bilgisayarınızda rahat çalışır?",
          en: "Hardware: which model fits your computer?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir dil modelinin çalışırken ağırlıkları belleğe yüklenir; yani modelin boyutu doğrudan RAM ve ekran kartı belleği (VRAM) ihtiyacını belirler. Model adlarındaki 3b, 7b veya 8b ifadeleri milyar parametre sayısını gösterir. 4 bit kuantizasyonlu (örneğin Q4_K_M) bir model kabaca parametre sayısının yarısı kadar gigabayt yer kaplar: 8B bir model yaklaşık 4,5-5 GB, 14B yaklaşık 9 GB, 32B ise 18-20 GB civarındadır. Buna işletim sistemi, bağlam penceresi ve diğer uygulamalar için ek pay eklemek gerekir.",
              en: "When a language model runs, its weights are loaded into memory, so the model size directly determines the RAM and graphics memory (VRAM) you need. The 3b, 7b, or 8b in model names indicate billions of parameters. A 4-bit quantized model (such as Q4_K_M) takes roughly half as many gigabytes as it has billions of parameters: an 8B model is about 4.5-5 GB, a 14B model about 9 GB, and a 32B model around 18-20 GB. Add headroom for the operating system, context window, and other applications."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["RAM / VRAM", "Rahat çalışan model", "Ne beklemeli?"],
              en: ["RAM / VRAM", "Comfortable model size", "What to expect"]
            },
            rows: {
              tr: [
                ["4-6 GB", "1-3B (Q4)", "Hızlı özet ve basit sohbet; karmaşık görevlerde zayıf"],
                ["8 GB", "3-4B rahat, 7-8B sınırda", "Günlük soru-cevap ve kısa metinler; uzun bağlamda yavaşlama"],
                ["16 GB", "7-8B rahat, 14B (Q4) denenebilir", "Kod, çeviri ve belge özeti için tatmin edici denge"],
                ["24-32 GB", "14B rahat, 32B (Q4) sınırda", "Daha iyi akıl yürütme; uzun sohbetlerde daha fazla bellek"],
                ["48 GB ve üzeri", "32B rahat, 70B (Q4) sınırda", "Güçlü yerel model; token hızı donanıma göre değişir"]
              ],
              en: [
                ["4-6 GB", "1-3B (Q4)", "Quick summaries and simple chat; weak on complex tasks"],
                ["8 GB", "3-4B comfortable, 7-8B borderline", "Everyday Q&A and short texts; slower with long context"],
                ["16 GB", "7-8B comfortable, 14B (Q4) worth trying", "A satisfying balance for code, translation, and summaries"],
                ["24-32 GB", "14B comfortable, 32B (Q4) borderline", "Better reasoning; more memory helps in long conversations"],
                ["48 GB and up", "32B comfortable, 70B (Q4) borderline", "A capable local model; token speed depends on the hardware"]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "Bu tablo kaba bir başlangıçtır; asıl sınır ekran kartı belleğidir. GPU'ya sığan model çok daha hızlı yanıt verir. Model VRAM'e tamamen sığmıyorsa Ollama ve llama.cpp katmanların bir kısmını GPU'ya, kalanını RAM'e koyarak yine çalıştırabilir; ancak hız düşer. Apple Silicon Mac'lerde birleşik bellek hem CPU hem GPU tarafından paylaşıldığı için RAM miktarı doğrudan GPU bütçesi gibi davranır.",
              en: "This table is a rough starting point; the real limit is graphics memory. A model that fits in VRAM responds much faster. If the model does not fit entirely in VRAM, Ollama and llama.cpp can offload some layers to the GPU and keep the rest in RAM, but speed drops. On Apple Silicon Macs, unified memory is shared by the CPU and GPU, so the installed RAM acts directly as the GPU budget."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "RAM yetersizse model yüklenmez",
              en: "If RAM is too small, the model will not load"
            },
            text: {
              tr: "8 GB RAM'li bir makinede 14B veya 32B model indirmek zaman kaybıdır; yükleme sırasında sistem donabilir veya süreç bellek yetersizliğinden kapatılabilir. Tarayıcı sekmelerini kapatmak geçici rahatlama sağlar ama kalıcı çözüm daha küçük model veya daha düşük kuantizasyon seçmektir. İlk denemede küçük bir modelle başlayıp yanıt hızına ve kaliteye bakın.",
              en: "Downloading a 14B or 32B model on an 8 GB machine wastes time; the system may freeze during loading or the process may be killed for running out of memory. Closing browser tabs helps temporarily, but the lasting fix is a smaller model or lower quantization. Start with a small model and judge response speed and quality first."
            }
          },
          {
            type: "code",
            label: {
              tr: "Donanımı hızlıca kontrol edin",
              en: "Check your hardware quickly"
            },
            text: "free -h && lscpu | grep -E 'Model name|CPU' && df -h",
            note: {
              tr: "free -h RAM'i, df -h disk alanını gösterir. Model indirmeden önce Ollama'nın model klasörü için yeterli boş alan olduğundan emin olun; varsayılan konum ~/.ollama/models'tir ve du -sh ~/.ollama/models ile boyutunu görebilirsiniz.",
              en: "free -h shows RAM and df -h shows free disk space. Before pulling a model, make sure there is enough room for Ollama's model folder; the default location is ~/.ollama/models and du -sh ~/.ollama/models shows its size."
            }
          },
          {
            type: "code",
            label: {
              tr: "Ekran kartınızı kontrol edin",
              en: "Check your graphics card"
            },
            text: "nvidia-smi",
            note: {
              tr: "NVIDIA kartınız varsa sürücü durumunu ve boş VRAM'i gösterir. AMD kartlar için rocm-smi, Intel entegre GPU'lar için intel_gpu_top deneyebilirsiniz. Çıktı hata veriyorsa sürücü kurulu olmayabilir; yerel model yine CPU üzerinde çalışır ama belirgin şekilde yavaş olur.",
              en: "If you have an NVIDIA card, this shows driver status and free VRAM. Try rocm-smi for AMD cards and intel_gpu_top for integrated Intel GPUs. If the command errors, the driver may not be installed; the model will still run on the CPU, just noticeably slower."
            }
          }
        ]
      },
      {
        id: "open-source-models",
        icon: "package",
        title: {
          tr: "Açık kaynak model, açık ağırlık ve lisanslar",
          en: "Open-source models, open weights, and licences"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yerel yapay zeka ekosisteminin çoğu “açık ağırlıklı” (open-weight) modellerden oluşur: modelin eğitilmiş ağırlıkları indirilebilir ve kendi donanımınızda çalıştırılabilir. Ancak açık ağırlık ile tam anlamıyla açık kaynak aynı şey değildir. Open Source Initiative'ın Open Source AI Definition belgesi; kullanma, inceleme, değiştirme ve paylaşma özgürlüklerinin yanında eğitim verisi ve kodu hakkında da şeffaflık ister. Bazı popüler modeller Apache 2.0 veya MIT gibi izin verici lisanslarla gelirken, bazıları kullanım koşulları, kullanıcı sayısı veya ticari kullanım için ek maddeler içeren topluluk lisanslarıyla yayımlanır.",
              en: "Most of the local AI ecosystem consists of open-weight models: the trained weights can be downloaded and run on your own hardware. Open weights, however, are not the same thing as fully open source. The Open Source Initiative's Open Source AI Definition asks for the freedom to use, study, modify, and share — along with transparency about training data and code. Some popular models ship under permissive licences such as Apache 2.0 or MIT, while others use community licences with extra terms on usage, user counts, or commercial use."
            }
          },
          {
            type: "links",
            title: {
              tr: "Model ve lisans kaynakları",
              en: "Model and licence resources"
            },
            items: [
              {
                href: "https://opensource.org/ai/open-source-ai-definition",
                external: true,
                label: "Open Source AI Definition",
                text: {
                  tr: "OSI'nin açık kaynak yapay zeka tanımı ve özgürlük listesi",
                  en: "The OSI definition of open-source AI and its list of freedoms"
                }
              },
              {
                href: "https://huggingface.co/",
                external: true,
                label: "Hugging Face",
                text: {
                  tr: "Model kartları, lisans bilgileri ve GGUF dosyaları",
                  en: "Model cards, licence details, and GGUF files"
                }
              },
              {
                href: "https://ollama.com/library",
                external: true,
                label: "Ollama Library",
                text: {
                  tr: "Tek komutla indirilebilen modeller ve boyutları",
                  en: "Models you can pull with one command, plus their sizes"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Lisansı okumadan indirmeyin",
              en: "Read the licence before downloading"
            },
            text: {
              tr: "Özellikle ticari kullanım, kurum içi dağıtım ve modelden türetilmiş yeni bir model yayımlama koşulları modele göre değişir. Model kartındaki lisans bağlantısını açıp kullanım amacınızın kapsam içinde olduğundan emin olun. Dosyaları üçüncü taraf dosya paylaşım sitelerinden değil, resmî depodan veya Hugging Face'teki doğrulanmış model kartındaki kaynaktan indirin.",
              en: "Terms for commercial use, internal distribution, and publishing a model derived from it vary from one model to another. Open the licence link on the model card and confirm your intended use is covered. Download files from the official repository or the verified source linked on the Hugging Face model card, not from third-party file-sharing sites."
            }
          },
          {
            type: "p",
            text: {
              tr: "Dosya biçimi de güvenlik ve uyumluluk açısından önemlidir. llama.cpp ve Ollama GGUF biçimini kullanır; bu biçim tek dosyada ağırlıkları ve üst veriyi taşır. Hugging Face'te yaygın olan safetensors biçimi de kod çalıştırmayan güvenli bir kapsayıcıdır. Eski pickle tabanlı .bin dosyaları ise yüklenirken rastgele kod çalıştırabilir; kaynağına güvenmediğiniz pickle dosyalarını model klasörünüze koymayın.",
              en: "File format matters for security and compatibility too. llama.cpp and Ollama use GGUF, which carries weights and metadata in a single file. The safetensors format common on Hugging Face is also a safe container that does not execute code. Old pickle-based .bin files can execute arbitrary code when loaded, so do not put pickle files from untrusted sources into your model folder."
            }
          }
        ]
      },
      {
        id: "tool-selection",
        icon: "layers",
        title: {
          tr: "Araç seçimi: Ollama, llama.cpp, Jan, GPT4All ve Open WebUI",
          en: "Choosing a tool: Ollama, llama.cpp, Jan, GPT4All, and Open WebUI"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki araçların neredeyse tamamı aynı temel motorların (özellikle llama.cpp) üzerine kuruludur; farkları kullanım kolaylığı, arayüz ve hedef kitledir. Yeni başlıyorsanız tek bir çalışma zamanı seçip onunla ilerlemek, aynı modeli üç ayrı aracın klasörüne indirmekten çok daha az disk ve zaman harcatır.",
              en: "Almost all of the tools below build on the same underlying engines (especially llama.cpp); they differ in ease of use, interface, and audience. If you are new, pick one runtime and stick with it — that saves far more disk space and time than downloading the same model into three different app folders."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Rolü", "Kime uygun?", "Not"],
              en: ["Tool", "Role", "Best for", "Note"]
            },
            rows: {
              tr: [
                ["Ollama", "Model indirme, yerel sunucu ve CLI", "Terminalden rahat edenler, API ile entegrasyon isteyenler", "Tek komutla model yönetimi; 11434 portunda REST API"],
                ["llama.cpp", "GGUF çalıştırma motoru", "Performans ve ince ayar isteyen ileri kullanıcılar", "Ollama'nın da temel aldığı motor; derleme gerekir"],
                ["Jan", "Masaüstü sohbet uygulaması", "Grafik arayüzle başlamak isteyenler", "Flatpak ile kolay kurulum; modelleri içeriden indirir"],
                ["GPT4All", "Çevrimdışı sohbet ve belge", "Kurulumsuz hissi veren çevrimdışı asistan", "Python paketi veya masaüstü sürümü; belge ekleyip sorabilirsiniz"],
                ["Open WebUI", "Web tabanlı ChatGPT benzeri arayüz", "Ollama'yı şık ve çok kullanıcılı bir arayüzle kullanmak isteyenler", "Docker veya Python ile kurulur; Ollama'ya bağlanır"],
                ["AnythingLLM", "Belge tabanlı (RAG) çalışma alanı", "PDF ve notlarınızla konuşmak isteyenler", "Docker imajıyla gelir; yerel veya bulut model seçilebilir"]
              ],
              en: [
                ["Ollama", "Model pulls, local server, and CLI", "People comfortable in a terminal and anyone wanting API integration", "One-command model management; REST API on port 11434"],
                ["llama.cpp", "GGUF inference engine", "Advanced users after performance and fine control", "The engine Ollama also builds on; compiling is required"],
                ["Jan", "Desktop chat application", "People who want to start with a graphical UI", "Easy Flatpak install; downloads models from inside the app"],
                ["GPT4All", "Offline chat and documents", "An offline assistant that feels ready out of the box", "Python package or desktop build; add documents and ask questions"],
                ["Open WebUI", "Web-based ChatGPT-style interface", "Anyone wanting a polished, multi-user UI for Ollama", "Installed via Docker or Python; connects to Ollama"],
                ["AnythingLLM", "Document-based (RAG) workspace", "People who want to chat with PDFs and notes", "Ships as a Docker image; local or cloud models can be selected"]
              ]
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS kataloğunda AI araçları",
              en: "AI tools in the PickFOSS catalogue"
            },
            items: [
              {
                href: "app.html?id=ollama",
                label: "Ollama",
                text: {
                  tr: "Yerel model çalıştırma ve yönetme aracı",
                  en: "Run and manage local models"
                }
              },
              {
                href: "app.html?id=llama-cpp",
                label: "llama.cpp",
                text: {
                  tr: "GGUF modelleri için hafif çalıştırma motoru",
                  en: "A lightweight inference engine for GGUF models"
                }
              },
              {
                href: "app.html?id=jan",
                label: "Jan",
                text: {
                  tr: "Çevrimdışı çalışan masaüstü yapay zeka istemcisi",
                  en: "An offline desktop AI client"
                }
              },
              {
                href: "app.html?id=open-webui",
                label: "Open WebUI",
                text: {
                  tr: "Ollama için tarayıcı tabanlı sohbet arayüzü",
                  en: "A browser-based chat interface for Ollama"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Aynı modeli iki kez indirmeyin",
              en: "Do not download the same model twice"
            },
            text: {
              tr: "Ollama modelleri kendi deposunda, Jan kendi klasöründe, GPT4All ise ayrı bir dizinde tutar. Aynı 8B modeli üç uygulamada da indirirseniz diskte 15 GB'a varan gereksiz kopya oluşur. Hangi aracı kullanacağınıza karar verin; birden fazla arayüz kullanmak isterseniz hepsini aynı Ollama sunucusuna bağlayın.",
              en: "Ollama keeps models in its own store, Jan in its own folder, and GPT4All in another directory. Pulling the same 8B model in all three can leave 15 GB of unnecessary copies on disk. Decide which tool you will use; if you want several interfaces, point them all at the same Ollama server."
            }
          }
        ]
      },
      {
        id: "ollama-setup",
        icon: "terminal",
        title: {
          tr: "Adım adım: Linux'ta Ollama ile ilk yerel modelinizi çalıştırın",
          en: "Step by step: run your first local model with Ollama on Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ollama, Linux'ta en hızlı başlangıç yoludur: modeli indirir, arka planda bir servis olarak çalıştırır ve hem komut satırından hem de 11434 portundaki REST API üzerinden kullanmanızı sağlar. Aşağıdaki adımlar Ubuntu, Fedora, Debian, Arch ve Pardus gibi systemd kullanan dağıtımlarda benzer şekilde işler.",
              en: "Ollama is the quickest way to get started on Linux: it downloads models, runs as a background service, and lets you use them from the command line or through the REST API on port 11434. The steps below work much the same on systemd-based distributions such as Ubuntu, Fedora, Debian, Arch, and Pardus."
            }
          },
          {
            type: "code",
            label: {
              tr: "1. Ollama'yı kurun",
              en: "1. Install Ollama"
            },
            text: "curl -fsSL https://ollama.com/install.sh | sh",
            note: {
              tr: "Resmî betik systemd servisini kurar. Betiği doğrudan boruya vermek yerine önce indirip incelemek isterseniz: curl -fsSL https://ollama.com/install.sh -o install.sh komutuyla kaydedip dosyayı bir metin düzenleyiciyle açabilir, ardından sh install.sh ile çalıştırabilirsiniz.",
              en: "The official script installs the systemd service. If you prefer to inspect it before piping it to a shell, save it with curl -fsSL https://ollama.com/install.sh -o install.sh, open the file in a text editor, then run sh install.sh."
            }
          },
          {
            type: "code",
            label: {
              tr: "2. Servisi doğrulayın",
              en: "2. Verify the service"
            },
            text: "ollama --version && systemctl is-active ollama",
            note: {
              tr: "İkinci komut active döndürmelidir. Dönmüyorsa sudo systemctl status ollama ve journalctl -u ollama -n 50 çıktılarına bakın.",
              en: "The second command should return active. If it does not, check sudo systemctl status ollama and journalctl -u ollama -n 50."
            }
          },
          {
            type: "code",
            label: {
              tr: "3. Küçük bir model indirin",
              en: "3. Pull a small model"
            },
            text: "ollama pull llama3.2:3b",
            note: {
              tr: "3b, 3 milyar parametreli küçük sürüm demektir ve 8 GB RAM'li makinelerde rahatça denenir. 16 GB ve üzeri RAM'iniz varsa daha yetenekli bir model için ollama pull qwen2.5:7b komutunu deneyebilirsiniz. İndirme birkaç gigabayt olabilir; bağlantınıza göre sabırlı olun.",
              en: "3b means the small 3-billion-parameter version, which runs comfortably on 8 GB machines. With 16 GB of RAM or more, try ollama pull qwen2.5:7b for a more capable model. The download can be several gigabytes, so give it time on a slower connection."
            }
          },
          {
            type: "code",
            label: {
              tr: "4. Sohbeti başlatın",
              en: "4. Start chatting"
            },
            text: "ollama run llama3.2:3b",
            note: {
              tr: "İlk çalıştırmada model belleğe yüklenir ve birkaç saniye sürebilir. Sohbetten çıkmak için /bye yazın. İndirilen modelleri görmek için ollama list, silmek için ollama rm llama3.2:3b, bellekte yüklü modeli görmek için ollama ps kullanılır.",
              en: "The first run loads the model into memory and may take a few seconds. Type /bye to leave the chat. Use ollama list to see downloaded models, ollama rm llama3.2:3b to remove one, and ollama ps to see which model is loaded in memory."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "ollama list çıktısında indirdiğiniz model görünüyor.",
                en: "The model you pulled appears in the output of ollama list."
              },
              {
                tr: "Basit bir Türkçe soru sorup anlamlı bir yanıt aldınız.",
                en: "You asked a simple question in your own language and got a sensible answer."
              },
              {
                tr: "İnternet bağlantısını kapatıp aynı modeli tekrar çalıştırarak çevrimdışı kullanımı doğruladınız.",
                en: "You turned off the internet and started the same model again to confirm offline use."
              },
              {
                tr: "GPU kullanımını nvidia-smi veya sistem monitöründen gözlemlediniz.",
                en: "You watched GPU usage in nvidia-smi or a system monitor."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Model etiketleri ve boyutları değişir",
              en: "Model tags and sizes change"
            },
            text: {
              tr: "llama3.2, qwen2.5 gibi etiketler güncellenebilir; aynı ad altında farklı bir sürüm veya kuantizasyon gelebilir. İndirmeden önce Ollama Library sayfasındaki güncel açıklamaya ve dosya boyutuna bakın. Emin olmadığınız etiketleri denemek yerine listelenen resmî etiketleri kullanın; sürüm sabitlemek isterseniz etiketi tam yazın (örneğin model:tag biçiminde).",
              en: "Tags such as llama3.2 and qwen2.5 can be updated; the same name may point to a different version or quantization over time. Check the current description and file size on the Ollama Library page before pulling. Use the listed official tags rather than guessing, and pin a version by writing the full tag (model:tag) when you need stability."
            }
          }
        ]
      },
      {
        id: "graphical-ui",
        icon: "monitor",
        title: {
          tr: "Terminalden çıkın: Jan, GPT4All ve Open WebUI ile sohbet arayüzü",
          en: "Beyond the terminal: chat interfaces with Jan, GPT4All, and Open WebUI"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Komut satırı hızlı ve güçlüdür ama günlük kullanımda herkes kod yazmak istemez. Masaüstü uygulamaları model indirmeyi, sohbet geçmişini ve ayarları tek pencerede toplar. Aşağıdaki seçeneklerden donanımınıza ve alışkanlığınıza uygun olanı seçin; hepsi yerel çalışır.",
              en: "The command line is fast and powerful, but not everyone wants to type commands every day. Desktop applications bring model downloads, chat history, and settings into one window. Pick whichever option below suits your hardware and habits; they all run locally."
            }
          },
          {
            type: "code",
            label: "Jan (Flatpak)",
            text: "flatpak install flathub ai.jan.Jan",
            note: {
              tr: "Flatpak kurulumundan sonra uygulamayı menüden veya jan komutuyla açın. Modeli Jan'ın kendi arayüzünden indirebilir ya da mevcut Ollama sunucunuza bağlanabilirsiniz. İlk açılışta Jan sizden bir model seçmenizi ister.",
              en: "After the Flatpak install, open the app from the menu or by running jan. Pull models from inside Jan or connect to your existing Ollama server. On first launch, Jan asks you to choose a model."
            }
          },
          {
            type: "code",
            label: "GPT4All (pip)",
            text: "pip install gpt4all",
            note: {
              tr: "Python paketi geliştirme ve komut satırı için uygundur. Günlük sohbet için GPT4All'un masaüstü sürümünü resmî sitesinden indirmek daha rahattır; içinde model yöneticisi ve belge ekleme özelliği hazır gelir. Sistem Python'unda pip kullanmak yerine sanal ortam oluşturmayı tercih edin.",
              en: "The Python package suits development and command-line use. For everyday chat, the GPT4All desktop app from the official site is easier — it includes a model manager and document upload out of the box. Prefer a virtual environment over installing into the system Python."
            }
          },
          {
            type: "code",
            label: "Open WebUI (Docker)",
            text: "docker run -d -p 127.0.0.1:3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main",
            note: {
              tr: "Konteyner açıldıktan sonra tarayıcıda http://localhost:3000 adresine gidin. Open WebUI aynı makinede çalışan Ollama'ya 11434 portundan bağlanır; ilk açılışta yönetici hesabı oluşturursunuz. Port eşlemesinde 127.0.0.1 yazmak arayüzü yalnızca kendi bilgisayarınıza açar.",
              en: "Once the container is up, open http://localhost:3000 in your browser. Open WebUI connects to Ollama on the same machine through port 11434; you create an admin account on first launch. Binding the port to 127.0.0.1 exposes the interface only to your own computer."
            }
          },
          {
            type: "code",
            label: {
              tr: "Open WebUI (Python 3.11+)",
              en: "Open WebUI (Python 3.11+)"
            },
            text: "python3 -m venv ~/.venvs/open-webui && source ~/.venvs/open-webui/bin/activate && pip install open-webui && open-webui serve",
            note: {
              tr: "Docker kurmak istemiyorsanız izole bir Python sanal ortamında deneyebilirsiniz; Python 3.11 veya üzeri gerekir. Kurulumdan sonra tarayıcıda http://localhost:8080 adresini açın.",
              en: "If you would rather not install Docker, try it in an isolated Python virtual environment; Python 3.11 or newer is required. After installation, open http://localhost:8080 in your browser."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Web arayüzünü güvenlik duvarı olmadan internete açmayın",
              en: "Do not expose the web UI to the internet without a firewall"
            },
            text: {
              tr: "Open WebUI ve Ollama varsayılan olarak yerel makineyi dinler. Bir profili veya sunucuyu dış dünyaya açmak isterseniz kimlik doğrulama, HTTPS ve güvenlik duvarı kurallarını birlikte yapılandırın. Aksi hâlde ağınızdaki herkes modellerinizi ve sohbet geçmişinizi kullanabilir. Ev kullanımında yalnızca localhost veya 127.0.0.1 adreslerini kullanın.",
              en: "Open WebUI and Ollama listen on the local machine by default. If you want to expose an instance to other devices, configure authentication, HTTPS, and firewall rules together. Otherwise anyone on your network can use your models and read chat history. For home use, stick to localhost or 127.0.0.1 addresses."
            }
          }
        ]
      },
      {
        id: "model-selection",
        icon: "sparkles",
        title: {
          tr: "Model seçimi ve kuantizasyon: küçük ama işe yarar modeller",
          en: "Model selection and quantization: small but useful models"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kuantizasyon, model ağırlıklarının daha az bit kullanılarak saklanması demektir. Q4_K_M gibi 4 bit bir kuantizasyon, aynı modelin tam hassasiyetli sürümüne göre bellegi ciddi biçimde azaltır; karşılığında kalitede küçük bir düşüş olur. Günlük kullanım için bu takas neredeyse her zaman mantıklıdır. Model seçerken yalnızca parametre sayısına bakmayın; modelin Türkçe desteği, eğitildiği alan ve lisansı da en az boyutu kadar önemlidir.",
              en: "Quantization means storing model weights with fewer bits. A 4-bit quantization such as Q4_K_M cuts memory use dramatically compared with the full-precision version of the same model, at the cost of a small quality drop. For everyday use that trade-off is almost always worth it. When choosing a model, do not look only at parameter count; Turkish support, the domain it was trained for, and its licence matter just as much as size."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["İhtiyaç", "Düşünülebilecek model aileleri", "İpucu"],
              en: ["Need", "Model families to consider", "Tip"]
            },
            rows: {
              tr: [
                ["Günlük sohbet ve taslak", "Llama 3.2 3B, Qwen2.5 3B-7B, Gemma 3 4B", "8 GB RAM'de 3-4B ile başlayın; Türkçe kaliteyi kendi cümlelerinizle deneyin."],
                ["Kod yazma ve açıklama", "Qwen2.5-Coder, DeepSeek-Coder, CodeLlama", "Kod modelleri bağlam penceresine duyarlıdır; 16 GB RAM avantaj sağlar."],
                ["Adım adım akıl yürütme", "DeepSeek-R1 damıtılmış sürümler, Qwen2.5", "Düşünen modeller yanıt vermeden önce uzun metin üretir; sabırlı olun."],
                ["Görsel anlama", "Llama 3.2 Vision, Gemma 3", "Ekran görüntüsü veya fotoğraf için GPU belleği daha önemlidir."]
              ],
              en: [
                ["Everyday chat and drafts", "Llama 3.2 3B, Qwen2.5 3B-7B, Gemma 3 4B", "Start with 3-4B on 8 GB RAM; test Turkish quality with your own sentences."],
                ["Writing and explaining code", "Qwen2.5-Coder, DeepSeek-Coder, CodeLlama", "Code models are sensitive to context size; 16 GB of RAM helps."],
                ["Step-by-step reasoning", "DeepSeek-R1 distilled variants, Qwen2.5", "Reasoning models generate long text before answering; be patient."],
                ["Vision and images", "Llama 3.2 Vision, Gemma 3", "For screenshots and photos, GPU memory matters even more."]
              ]
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Türkçe kaliteyi kendi testinizle ölçün",
              en: "Measure Turkish quality with your own test"
            },
            text: {
              tr: "Aynı üç istemi iki farklı modelde deneyin: kısa bir paragrafı özetleme, resmî bir e-posta taslağı ve bir paragraf çeviri. Yanıtların doğruluğuna, dilbilgisine ve uydurma bilgiye düşüp düşmediğine bakın. Genel amaçlı benchmark puanları Türkçe nüansları ve sizin alanınızı göstermez; indirme boyutu küçük olan model çoğu zaman günlük iş için yeterince iyidir.",
              en: "Try the same three prompts on two different models: summarise a short paragraph, draft a formal email, and translate a paragraph. Look at accuracy, grammar, and whether the model invents facts. General benchmark scores do not reflect Turkish nuance or your domain; a smaller download is often good enough for daily work."
            }
          },
          {
            type: "p",
            text: {
              tr: "Bağlam penceresi de model seçiminin parçasıdır. 8K, 32K veya 128K token gibi değerler modelin aynı anda ne kadar metni görebileceğini belirtir; pencere büyüdükçe bellek kullanımı da artar. Uzun belgelerle çalışıyorsanız modelin desteklediği bağlamın yanında donanımınızın bu bağlamı kaldırıp kaldıramayacağını da kontrol edin. Gerekmiyorsa varsayılan bağlam boyutunu yükseltmek için acele etmeyin.",
              en: "The context window is part of model selection too. Values such as 8K, 32K, or 128K tokens describe how much text the model can see at once; a larger window uses more memory. If you work with long documents, check not only the context the model supports but whether your hardware can hold it. Do not rush to raise the default context size unless you actually need it."
            }
          }
        ]
      },
      {
        id: "your-own-documents",
        icon: "database",
        title: {
          tr: "Kendi belgelerinizle konuşma: RAG ve yerel bilgi tabanı",
          en: "Chat with your own documents: RAG and a local knowledge base"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir dil modeli yalnızca eğitildiği veriyi bilir; şirket içi prosedürlerinizi, ders notlarınızı veya kişisel PDF'lerinizi kendiliğinden tanımaz. RAG (Retrieval-Augmented Generation, getirmeyle desteklenen üretim) bu boşluğu kapatır: belgeleriniz parçalara ayrılır, vektör temsillerine (embedding) dönüştürülür ve sorunuza en yakın parçalar modelin bağlamına eklenir. Tüm bu adımlar kendi bilgisayarınızda yapıldığında belgeleriniz buluta hiç çıkmaz.",
              en: "A language model only knows what it was trained on; it does not automatically know your internal procedures, lecture notes, or personal PDFs. RAG (Retrieval-Augmented Generation) closes that gap: your documents are split into chunks, converted into vector representations (embeddings), and the chunks closest to your question are added to the model's context. When every step runs on your own computer, your documents never touch the cloud."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Belgelerinizi sade bir klasörde toplayın; taranmış PDF'lerde metin katmanı olduğundan emin olun, yoksa önce OCR uygulayın.",
                en: "Gather your documents in a simple folder; make sure scanned PDFs have a text layer, or run OCR first."
              },
              {
                tr: "AnythingLLM veya Open WebUI içinde bir çalışma alanı oluşturup yerel Ollama modelinizi seçin.",
                en: "Create a workspace in AnythingLLM or Open WebUI and select your local Ollama model."
              },
              {
                tr: "Belgeleri yükleyin, parçalama ve embedding ayarlarını seçin; gizlilik için embedding modelini de yerelde çalıştırın.",
                en: "Upload the documents and choose chunking and embedding settings; for privacy, run the embedding model locally too."
              },
              {
                tr: "Modelden yalnızca verilen belgelere dayanarak yanıt vermesini isteyin ve yanıtlardaki kaynak parçaları kontrol edin.",
                en: "Ask the model to answer only from the supplied documents, and check the source chunks cited in its answers."
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Belge tabanlı çalışma araçları",
              en: "Document-based tools"
            },
            items: [
              {
                href: "app.html?id=anythingllm",
                label: "AnythingLLM",
                text: {
                  tr: "PDF ve notlarınızı çalışma alanına dönüştürür",
                  en: "Turns PDFs and notes into a searchable workspace"
                }
              },
              {
                href: "app.html?id=open-webui",
                label: "Open WebUI",
                text: {
                  tr: "Sohbet arayüzünde belge yükleme ve RAG desteği sunar",
                  en: "Document upload and RAG support inside the chat interface"
                }
              },
              {
                href: "app.html?id=gpt4all",
                label: "GPT4All",
                text: {
                  tr: "Çevrimdışı belge soru-cevabı için hafif bir seçenek",
                  en: "A lightweight option for offline document Q&A"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "RAG yanıtları da hata yapabilir",
              en: "RAG answers can still be wrong"
            },
            text: {
              tr: "Bir model belge bulduğunda bile yanlış yorumlayabilir veya eksik cümleleri tamamlayabilir. Sistem isteminde “Yalnızca verilen bağlamı kullan; bilmiyorsan bilmiyorum de” talimatı verin ve yanıtlardaki kaynak parçaları mutlaka okuyun. Hukuki, tıbbi veya finansal kararlar için çıktıyı tek başına yeterli saymayın. Ayrıca embedding için bulut servisi seçtiğinizde belge parçalarının dışarı gideceğini unutmayın.",
              en: "Even when a model finds the right document, it can misread it or fill gaps. Add a system instruction such as “Use only the provided context; if you do not know, say so,” and always read the cited source chunks. Do not treat the output as sufficient on its own for legal, medical, or financial decisions. Also remember that choosing a cloud embedding service sends your document chunks off the machine."
            }
          }
        ]
      },
      {
        id: "other-workflows",
        icon: "image",
        title: {
          tr: "Sadece sohbet değil: ses, görüntü ve kod üretimi",
          en: "More than chat: audio, images, and code generation"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yerel yapay zeka yalnızca metin sohbetiyle sınırlı değildir. Whisper ile toplantı kayıtlarını veya ses notlarını kendi makinenizde metne çevirebilir, ComfyUI veya InvokeAI gibi arayüzlerle Stable Diffusion modellerini yerelde çalıştırabilirsiniz. Görüntü üretimi metin modellerine göre çok daha fazla VRAM ister; 8 GB VRAM rahat bir başlangıçtır, CPU üzerinde ise saniyeler yerine dakikalar sürer.",
              en: "Local AI is not limited to text chat. Whisper can transcribe meeting recordings or voice notes on your own machine, and interfaces such as ComfyUI or InvokeAI can run Stable Diffusion models locally. Image generation needs much more VRAM than text models; 8 GB of VRAM is a comfortable start, while CPU-only generation takes minutes rather than seconds."
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS'ta ilgili uygulamalar",
              en: "Related apps on PickFOSS"
            },
            items: [
              {
                href: "app.html?id=whisper",
                label: "Whisper",
                text: {
                  tr: "Konuşmaları yerel olarak metne dönüştürür",
                  en: "Transcribes speech to text locally"
                }
              },
              {
                href: "app.html?id=comfyui",
                label: "ComfyUI",
                text: {
                  tr: "Düğüm tabanlı yerel görsel üretim arayüzü",
                  en: "A node-based interface for local image generation"
                }
              },
              {
                href: "app.html?id=invokeai",
                label: "InvokeAI",
                text: {
                  tr: "Stable Diffusion için düzenlenebilir çalışma alanı",
                  en: "An editable workspace for Stable Diffusion"
                }
              },
              {
                href: "category.html?k=ai",
                label: {
                  tr: "Yapay Zeka kategorisi",
                  en: "AI category"
                },
                text: {
                  tr: "Yerel çalışma zamanları, sohbet arayüzleri ve üretim araçları",
                  en: "Local runtimes, chat interfaces, and generation tools"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Kod düzenleyicinizi yerel modele bağlayın",
              en: "Connect your code editor to a local model"
            },
            text: {
              tr: "Kod tamamlama ve açıklama için Ollama'nın 11434 portundaki API'sine bağlanabilen eklentiler kullanabilirsiniz. Bu düzen, kaynak kodunuzun bir bulut kod asistanına gönderilmesini istemediğiniz projelerde özellikle değerlidir. Küçük modeller karmaşık refaktörlerde zorlanabilir; görevi küçük parçalara bölmek ve yeterli bağlam vermek sonucu belirgin şekilde iyileştirir.",
              en: "For code completion and explanation, you can use editor extensions that talk to Ollama's API on port 11434. This is especially valuable on projects where you do not want source code sent to a cloud coding assistant. Small models struggle with large refactors; splitting the task into small pieces and providing enough context improves results noticeably."
            }
          }
        ]
      },
      {
        id: "security",
        icon: "lock",
        title: {
          tr: "Güvenlik ve gizlilik: yerel olmak tek başına yeterli değil",
          en: "Security and privacy: local alone is not enough"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Verilerinizin cihazda kalması güçlü bir gizlilik avantajıdır, ancak yanlış yapılandırılmış bir yerel servis ağınızdaki diğer cihazlara açılabilir. Aynı şekilde güvenilmeyen bir kaynaktan indirilen model dosyası veya üçüncü taraf eklentisi yeni bir risk yüzeyi oluşturur. Aşağıdaki kontroller kısa sürede yapılır ve olası sorunların çoğunu baştan engeller.",
              en: "Keeping your data on the device is a strong privacy advantage, but a misconfigured local service can be exposed to other devices on your network. Likewise, a model file or third-party extension from an untrusted source creates a new risk surface. The checks below take little time and prevent most problems up front."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Modelleri yalnızca resmî kütüphaneden veya model kartındaki güvenilir depodan indirdiniz.",
                en: "You download models only from the official library or the trusted repository linked on the model card."
              },
              {
                tr: "Ollama ve Open WebUI yalnızca 127.0.0.1 veya localhost üzerinde dinliyor; güvenlik duvarı dış erişimi engelliyor.",
                en: "Ollama and Open WebUI listen only on 127.0.0.1 or localhost, and the firewall blocks outside access."
              },
              {
                tr: "İnterneti kapatıp modelin çevrimdışı çalıştığını doğruladınız.",
                en: "You turned off the internet and confirmed the model works offline."
              },
              {
                tr: "Disk şifreleme (örneğin LUKS) açık ve sohbet/model verileriniz için yedekleme planınız var.",
                en: "Disk encryption (for example LUKS) is enabled and you have a backup plan for chat and model data."
              },
              {
                tr: "Kurumsal kullanımda KVKK ve veri sınıflandırma politikasına göre hangi belgelerin işleneceği tanımlandı.",
                en: "For organisational use, you defined which documents may be processed under data-protection policy and data classification rules."
              },
              {
                tr: "Kullandığınız modellerin lisanslarını ticari kullanım ve dağıtım açısından kontrol ettiniz.",
                en: "You checked the licences of the models you use for commercial use and distribution."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Servisin hangi adresi dinlediğini kontrol edin",
              en: "Check which address the service listens on"
            },
            text: "ss -ltnp | grep 11434",
            note: {
              tr: "Yalnızca 127.0.0.1:11434 görüyorsanız servis dışarıya kapalıdır. 0.0.0.0:11434 veya *:11434 görüyorsanız ağınızdaki diğer cihazlar da modelinize erişebilir; bunu bilerek yapın ve gerekmiyorsa kapatın.",
              en: "If you only see 127.0.0.1:11434, the service is closed to the outside. If you see 0.0.0.0:11434 or *:11434, other devices on your network can reach your model; keep that only if you intend it, and close it otherwise."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "API'yi güvenlik duvarı olmadan açmayın",
              en: "Do not expose the API without a firewall"
            },
            text: {
              tr: "Docker çalıştırırken -p 3000:8080 yazmak portu tüm ağ arayüzlerine açar; -p 127.0.0.1:3000:8080 yazmak ise yalnızca yerel bilgisayara bağlar. Uzaktan erişim gerekiyorsa araya kimlik doğrulama, HTTPS ve erişim kuralları koyan bir ters vekil sunucu yerleştirin. Sohbet geçmişi ve yüklenen belgeler de kişisel veri içerebileceği için bu klasörlerin yedeklerini şifreli tutun.",
              en: "With Docker, -p 3000:8080 publishes the port on every network interface, while -p 127.0.0.1:3000:8080 binds it to the local machine only. If you need remote access, put a reverse proxy in front that enforces authentication, HTTPS, and access rules. Chat history and uploaded documents can contain personal data too, so keep backups of those folders encrypted."
            }
          }
        ]
      },
      {
        id: "troubleshooting",
        icon: "alert-circle",
        title: {
          tr: "Sık karşılaşılan hatalar ve çözümleri",
          en: "Common problems and fixes"
        },
        blocks: [
          {
            type: "table",
            headers: {
              tr: ["Belirti", "Olası neden", "Çözüm"],
              en: ["Symptom", "Likely cause", "Fix"]
            },
            rows: {
              tr: [
                ["Model yükleniyor deyip hata veriyor", "RAM/VRAM yetersiz veya disk dolu", "Daha küçük ya da daha düşük kuantizasyonlu model deneyin; df -h ve free -h çıktılarına bakın."],
                ["Yanıtlar çok yavaş", "Model CPU'da çalışıyor, GPU kullanılmıyor", "nvidia-smi veya rocm-smi ile sürücüyü doğrulayın; modeli VRAM'e sığacak boyuta düşürün."],
                ["ollama: command not found", "Kurulum tamamlanmamış veya PATH güncel değil", "Terminali yeniden açın; servis durumunu ve kurulum betiğinin çıktısını kontrol edin."],
                ["Open WebUI Ollama'ya bağlanamıyor", "Yanlış adres veya servis kapalı", "Adres olarak http://localhost:11434 deneyin; Docker içinden host.docker.internal:11434 kullanın."],
                ["Cevap uyduruyor veya yanlış", "Model küçük ya da bağlam yetersiz", "Daha büyük model, daha net istem ve RAG deneyin; kritik bilgiyi kaynaktan doğrulayın."],
                ["İlk cevap çok uzun sürüyor", "Model belleğe yükleniyor", "İlk istek modeli yükler, sonrakiler hızlanır; ollama ps ile bellekteki modeli görün."]
              ],
              en: [
                ["Model starts loading and then errors", "Not enough RAM/VRAM or the disk is full", "Try a smaller or lower-quantization model; check df -h and free -h."],
                ["Responses are very slow", "The model is running on the CPU; no GPU is used", "Verify the driver with nvidia-smi or rocm-smi; drop to a model that fits in VRAM."],
                ["ollama: command not found", "Install did not finish or PATH is stale", "Reopen the terminal; check service status and the install script output."],
                ["Open WebUI cannot reach Ollama", "Wrong address or the service is down", "Try http://localhost:11434 as the address; from inside Docker use host.docker.internal:11434."],
                ["The answer is made up or wrong", "The model is small or lacks context", "Try a larger model, a clearer prompt, and RAG; verify critical facts at the source."],
                ["The first answer takes very long", "The model is loading into memory", "The first request loads it and later ones speed up; use ollama ps to see the loaded model."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Servis günlüğünü inceleyin",
              en: "Inspect the service log"
            },
            text: "journalctl -u ollama -n 100 --no-pager",
            note: {
              tr: "Hata mesajları çoğunlukla yetersiz bellek, eksik sürücü veya izin sorununu doğrudan söyler. Günlükte “out of memory” görüyorsanız model boyutunu düşürün; “CUDA” ile ilgili hata varsa sürücü ve çalışma zamanı sürümlerini kontrol edin.",
              en: "Error messages usually name the problem directly: insufficient memory, a missing driver, or a permission issue. If the log says “out of memory,” reduce the model size; if it mentions CUDA, check driver and runtime versions."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Sorunu daraltmak için tek değişkeni değiştirin",
              en: "Change one variable at a time"
            },
            text: {
              tr: "Çalışan bir kurulumda modeli, arayüzü ve ayarları aynı anda değiştirmek sorunun kaynağını bulmayı zorlaştırır. Önce terminalden ollama run ile modelin kendisini test edin; orada sorun yoksa arayüzün adres ve port ayarlarına, ardından GPU ayarlarına bakın. Hangi adımda bozulduğunu bilmek yarım saatlik deneme yanılmayı beş dakikaya indirir.",
              en: "Changing the model, interface, and settings all at once on a working setup makes the cause hard to find. First test the model itself from the terminal with ollama run; if that works, check the interface's address and port settings, then GPU settings. Knowing which step broke turns half an hour of trial and error into five minutes."
            }
          }
        ]
      },
      {
        id: "checklist",
        icon: "list",
        title: {
          tr: "Kurulum sonrası kontrol listesi ve ileri adımlar",
          en: "Post-setup checklist and next steps"
        },
        blocks: [
          {
            type: "checklist",
            items: [
              {
                tr: "En az bir model indirildi ve terminalden çalıştırıldı.",
                en: "At least one model is downloaded and has been run from the terminal."
              },
              {
                tr: "Grafik arayüz (Jan, GPT4All veya Open WebUI) aynı modele bağlandı.",
                en: "A graphical interface (Jan, GPT4All, or Open WebUI) is connected to the same model."
              },
              {
                tr: "İnternet kapalıyken sohbet testi yapıldı.",
                en: "A chat test was completed with the internet turned off."
              },
              {
                tr: "Model boyutu RAM/VRAM bütçesine uygun ve sistem donmuyor.",
                en: "The model size fits the RAM/VRAM budget and the system does not freeze."
              },
              {
                tr: "Hassas belgeler için RAG aracı yerel embedding modeliyle denendi.",
                en: "The RAG tool was tested on sensitive documents with a local embedding model."
              },
              {
                tr: "Servis adresleri, lisanslar ve yedekleme düzeni gözden geçirildi.",
                en: "Service addresses, licences, and the backup routine have been reviewed."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Bu noktadan sonra ilerlemek isterseniz iki yol var. Birincisi araçları birbirine bağlamak: Ollama'nın 11434 portundaki API'si sayesinde kendi betiklerinizden, not uygulamanızdan veya kod düzenleyicinizden aynı yerel modele istek gönderebilirsiniz. İkincisi modeli kendi verinizle özelleştirmek: LoRA veya tam ince ayar (fine-tuning) daha fazla GPU belleği ve teknik bilgi ister; çoğu kullanıcı için iyi bir istem ve RAG, ince ayardan önce denenmesi gereken adımlardır.",
              en: "To go further from here you have two paths. First, connect your tools: Ollama's API on port 11434 lets your own scripts, note-taking app, or code editor send requests to the same local model. Second, customise the model with your own data: LoRA or full fine-tuning demands more GPU memory and technical skill; for most users, a good prompt and RAG are the steps to try before fine-tuning."
            }
          },
          {
            type: "cta",
            title: {
              tr: "Bir sonraki adım: araç setinizi genişletin",
              en: "Next step: expand your toolkit"
            },
            text: {
              tr: "Yerel yapay zeka araçlarının tamamını Yapay Zeka kategorisinden bulabilir, başka bir uygulamanın Linux'ta olup olmadığını Uygulama Ara sayfasında sorgulayabilirsiniz.",
              en: "Browse all local AI tools in the AI category, or check whether another application is available on Linux from the Find an App page."
            },
            actions: [
              {
                label: {
                  tr: "Yapay Zeka kategorisi",
                  en: "AI category"
                },
                href: "category.html?k=ai",
                kind: "primary",
                icon: "sparkles"
              },
              {
                label: {
                  tr: "Uygulama Ara",
                  en: "Find an App"
                },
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
              tr: "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve Ollama ile yerel model çalıştırmayı 15 dakikada anlatır; ikinci video Türkçe olarak Ollama, DeepSeek ve AnythingLLM ile kendi bilgisayarınızda yapay zeka kurulumunu gösterir.",
              en: "If you want to follow the written steps visually, use the two videos below. The first is in English and teaches running local models with Ollama in 15 minutes; the second is in Turkish and shows setting up AI on your own computer with Ollama, DeepSeek, and AnythingLLM."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "UtSSMs6ObqY",
                url: "https://www.youtube.com/watch?v=UtSSMs6ObqY",
                title: {
                  tr: "Learn Ollama in 15 Minutes - Run LLM Models Locally for FREE",
                  en: "Learn Ollama in 15 Minutes - Run LLM Models Locally for FREE"
                },
                source: {
                  tr: "Tech With Tim (İngilizce)",
                  en: "Tech With Tim (English)"
                },
                description: {
                  tr: "Ollama kurulumu, model indirme, terminalden sohbet ve REST API'ye kısa bir giriş.",
                  en: "A short introduction to installing Ollama, pulling models, chatting from the terminal, and the REST API."
                }
              },
              {
                id: "-MSwiPRPvkE",
                url: "https://www.youtube.com/watch?v=-MSwiPRPvkE",
                title: {
                  tr: "Kendi bilgisayarınızda yapay zeka kurun: Ollama + DeepSeek + Anything LLM",
                  en: "Kendi bilgisayarınızda yapay zeka kurun: Ollama + DeepSeek + Anything LLM"
                },
                source: {
                  tr: "Mücteba Dikmen (Türkçe)",
                  en: "Mücteba Dikmen (Turkish)"
                },
                description: {
                  tr: "Ollama ile DeepSeek modellerini indirme, AnythingLLM ile belgelerinizle konuşma ve yerel kurulum adımları.",
                  en: "Pulling DeepSeek models with Ollama and chatting with your documents using AnythingLLM, step by step."
                }
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Resmî belgeler ve topluluk kaynakları",
              en: "Official docs and community resources"
            },
            items: [
              {
                href: "https://docs.ollama.com/",
                external: true,
                label: "Ollama Docs",
                text: {
                  tr: "Kurulum, komutlar, API ve model seçenekleri",
                  en: "Installation, commands, API, and model options"
                }
              },
              {
                href: "https://github.com/ggml-org/llama.cpp",
                external: true,
                label: "llama.cpp",
                text: {
                  tr: "Kaynak kod, derleme notları ve GGUF araçları",
                  en: "Source code, build notes, and GGUF tooling"
                }
              },
              {
                href: "https://docs.openwebui.com/",
                external: true,
                label: "Open WebUI Docs",
                text: {
                  tr: "Docker, yapılandırma ve Ollama bağlantısı",
                  en: "Docker, configuration, and connecting Ollama"
                }
              },
              {
                href: "https://jan.ai/docs/",
                external: true,
                label: "Jan Docs",
                text: {
                  tr: "Masaüstü istemci kurulumu ve model ayarları",
                  en: "Desktop client setup and model settings"
                }
              },
              {
                href: "https://opensource.org/ai/open-source-ai-definition",
                external: true,
                label: "Open Source AI Definition",
                text: {
                  tr: "Açık kaynak yapay zekanın ölçütleri",
                  en: "The criteria for open-source AI"
                }
              },
              {
                href: "https://huggingface.co/",
                external: true,
                label: "Hugging Face",
                text: {
                  tr: "Model kartları, lisanslar ve topluluk dosyaları",
                  en: "Model cards, licences, and community files"
                }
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
              tr: "Yerel LLM kurulumunu adım adım görmek için iki ek video: ilki İngilizce olarak Ollama ile ücretsiz yerel yapay zeka kullanımını, ikincisi Türkçe olarak Ollama kurulumunu ve RAM gereksinimlerini anlatıyor.",
              en: "Two extras for seeing local LLM setup step by step: the first demonstrates using free local AI with Ollama in English, the second explains installing Ollama and RAM requirements in Turkish."
            },
            items: [
              {
                id: "btMoPRHz8eM",
                url: "https://www.youtube.com/watch?v=btMoPRHz8eM",
                title: {
                  tr: "How to Use Ollama (Free Local AI)",
                  en: "How to Use Ollama (Free Local AI)"
                },
                source: {
                  tr: "Kevin Stratvert (İngilizce)",
                  en: "Kevin Stratvert (English)"
                },
                description: {
                  tr: "Ollama'yı kurup model indirme, sohbet ve temel kullanım adımlarını gösteren uygulamalı bir rehber.",
                  en: "A hands-on guide that installs Ollama and demonstrates downloading models, chatting, and basic usage."
                }
              },
              {
                id: "PCL1GxmA8pM",
                url: "https://www.youtube.com/watch?v=PCL1GxmA8pM",
                title: {
                  tr: "Ollama Nasıl Kurulur? | Yapay Zeka Modelleri, RAM Gereksinimleri ve Türkçe Rehber",
                  en: "How to Install Ollama? | AI Models, RAM Requirements, and Turkish Guide"
                },
                source: {
                  tr: "Ayberk Sedefoğlu (Türkçe)",
                  en: "Ayberk Sedefoğlu (Turkish)"
                },
                description: {
                  tr: "Ollama kurulumu, model seçenekleri ve yerel çalıştırma için RAM gereksinimleri.",
                  en: "Ollama installation, model options, and RAM requirements for running locally."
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
              tr: "Yerel yapay zeka araçlarının resmî belgelerine, model kaynaklarına ve topluluk tartışmalarına aşağıdaki bağlantılardan ulaşabilirsiniz.",
              en: "Use the links below for official documentation of local AI tools, model sources, and community discussions."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://github.com/ollama/ollama",
                external: true,
                label: "Ollama (GitHub)",
                text: {
                  tr: "Ollama kaynak kodu, kurulum notları ve sürüm notları",
                  en: "Ollama source code, installation notes, and release notes"
                }
              },
              {
                href: "https://ollama.com/library",
                external: true,
                label: "Ollama Model Library",
                text: {
                  tr: "İndirilebilir açık ağırlıklı modeller ve boyutları",
                  en: "Downloadable open-weight models and their sizes"
                }
              },
              {
                href: "https://github.com/ggml-org/llama.cpp",
                external: true,
                label: "llama.cpp (GitHub)",
                text: {
                  tr: "Yerel LLM çalıştırmanın temelini oluşturan açık kaynak motor",
                  en: "The open-source engine behind many local LLM runtimes"
                }
              },
              {
                href: "https://huggingface.co/",
                external: true,
                label: "Hugging Face",
                text: {
                  tr: "Açık modeller, veri kümeleri ve model kartları",
                  en: "Open models, datasets, and model cards"
                }
              },
              {
                href: "https://jan.ai/",
                external: true,
                label: "Jan",
                text: {
                  tr: "Çevrimdışı çalışabilen açık kaynak masaüstü yapay zeka istemcisi",
                  en: "Open-source desktop AI client that works offline"
                }
              },
              {
                href: "https://docs.openwebui.com/",
                external: true,
                label: "Open WebUI belgeleri",
                text: {
                  tr: "Kendi sunucunuzda çalışan sohbet arayüzü kurulumu ve yapılandırması",
                  en: "Installing and configuring the self-hosted chat interface"
                }
              },
              {
                href: "https://www.nomic.ai/gpt4all",
                external: true,
                label: "GPT4All",
                text: {
                  tr: "Yerel belgelerle çalışabilen açık kaynak masaüstü asistanı",
                  en: "Open-source desktop assistant that works with local documents"
                }
              },
              {
                href: "https://www.reddit.com/r/LocalLLaMA/",
                external: true,
                label: "r/LocalLLaMA",
                text: {
                  tr: "Yerel modeller, donanım ve kurulum tartışmaları için topluluk",
                  en: "Community for local models, hardware, and setup discussions"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "build-your-own-home-server",
    order: 5,
    icon: "server",
    tone: "teal",
    published: "2026-12-23",
    updated: "2026-12-23",
    readingTime: 38,
    level: { tr: "Başlangıç", en: "Beginner" },
    title: {
      tr: "Kendi Sunucunu Kur: Eski Bilgisayar veya Raspberry Pi ile Açık Kaynak Ev Sunucusu",
      en: "Build Your Own Server: An Open-Source Home Server Guide with an Old PC or Raspberry Pi"
    },
    summary: {
      tr: "Eski bir bilgisayarı, mini PC'yi veya Raspberry Pi'yi kullanarak kendi bulut depolama, fotoğraf, DNS, medya ve parola servislerinizi barındırın. Donanım seçiminden Docker'a, Nextcloud, Immich, Pi-hole, Jellyfin ve Vaultwarden kurulumundan uzak erişim, yedekleme ve güvenliğe kadar adım adım uygulamalı rehber.",
      en: "Turn an old computer, a mini PC, or a Raspberry Pi into your own cloud storage, photo library, DNS filter, media server, and password vault. A step-by-step, hands-on guide from hardware choice and Docker to Nextcloud, Immich, Pi-hole, Jellyfin, and Vaultwarden, plus remote access, backups, and security."
    },
    highlights: {
      tr: [
        "Eski PC, mini PC ve Raspberry Pi karşılaştırması; ilk servis için doğru donanım",
        "Debian/Ubuntu üzerinde SSH güvenliği, Docker ve Docker Compose temelleri",
        "Nextcloud, Immich, Pi-hole, Jellyfin ve Vaultwarden için hazır Compose yapılandırmaları",
        "Port açmadan Tailscale/WireGuard ile erişim, Caddy ile HTTPS, 3-2-1 yedekleme ve sorun giderme"
      ],
      en: [
        "Old PC vs. mini PC vs. Raspberry Pi, and choosing the right hardware for your first service",
        "SSH hardening, Docker, and Docker Compose fundamentals on Debian/Ubuntu",
        "Ready-to-use Compose configurations for Nextcloud, Immich, Pi-hole, Jellyfin, and Vaultwarden",
        "Access without port forwarding via Tailscale/WireGuard, HTTPS with Caddy, 3-2-1 backups, and troubleshooting"
      ]
    },
    tags: {
      tr: ["Ev Sunucusu", "Kendi Sunucun", "Docker", "Nextcloud", "Immich", "Linux", "Gizlilik"],
      en: ["Home Server", "Self-Hosting", "Docker", "Nextcloud", "Immich", "Linux", "Privacy"]
    },
    sections: [
      {
        id: "why-self-host",
        icon: "server",
        title: {
          tr: "Neden kendi sunucun? Gizlilik, bağımsızlık ve gerçekçi beklentiler",
          en: "Why run your own server? Privacy, independence, and realistic expectations"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bulut hizmetleri kullanışlıdır; ancak aile fotoğrafları, belgeler, parolalar ve notlar başkasının diskinde ve başkasının kurallarıyla durur. Kendi sunucunu kurmak (self-hosting), kullanmadığınız bir bilgisayarı, mini PC'yi veya Raspberry Pi'yi sürekli açık bırakıp açık kaynak servisleri bu makinede çalıştırmak demektir. Nextcloud ile dosya ve takviminizi, Immich ile fotoğraf arşivinizi, Jellyfin ile medya kitaplığınızı, Vaultwarden ile parolalarınızı tek bir kutuda toplayabilirsiniz.",
              en: "Cloud services are convenient, but family photos, documents, passwords, and notes sit on someone else's disk under someone else's rules. Self-hosting means keeping an unused computer, a mini PC, or a Raspberry Pi always on and running open-source services on that machine. You can bring your files and calendar together with Nextcloud, your photo library with Immich, your media with Jellyfin, and your passwords with Vaultwarden — all in one box."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Verileriniz sizin donanımınızda kalır; ev ağınızdan çıkmak zorunda değildir.",
                en: "Your data stays on your own hardware and never has to leave your home network."
              },
              {
                tr: "Aylık depolama aboneliği ve kota derdi ortadan kalkar; diski dolduğunda yeni disk eklersiniz.",
                en: "Monthly storage subscriptions and quotas disappear; when a disk fills up, you add another disk."
              },
              {
                tr: "İnternet kesildiğinde bile ev içinden dosyalarınıza, fotoğraflarınıza ve medyanıza erişebilirsiniz.",
                en: "Even when the internet drops, you can still reach your files, photos, and media from home."
              },
              {
                tr: "Hangi yazılımın hangi sürümle çalıştığını, hangi verinin nereye gittiğini siz belirlersiniz.",
                en: "You decide which software runs at which version and where every piece of data goes."
              },
              {
                tr: "Konteyner, ağ, yedekleme ve güvenlik konularında gerçek bir beceri kazanırsınız.",
                en: "You gain practical skills in containers, networking, backups, and security."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Kendi sunucun ücretsiz değildir",
              en: "Your own server is not free"
            },
            text: {
              tr: "Yaklaşık 5-15 W tüketen bir mini PC veya Raspberry Pi yıl boyunca elektrik harcar; eski masaüstü bunun birkaç katıdır. Ayrıca diskler zamanla arızalanır, yedek diski gerekir ve sistemin bakımı size düşer. Kendi sunucun, verinizin tek kopyası olmamalıdır: en az bir yedeği sunucunun dışında, tercihen çevrimdışı veya şifreli bir uzak konumda tutun.",
              en: "A mini PC or Raspberry Pi drawing 5-15 W costs electricity all year, and an old desktop uses several times more. Disks fail over time, you need backup disks, and upkeep falls on you. Your server must never be the only copy of your data: keep at least one backup off the machine, ideally offline or in an encrypted remote location."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Tek servisle başlayın",
              en: "Start with one service"
            },
            text: {
              tr: "Aynı hafta içinde beş servis kurmak yerine gerçekten her gün kullanacağınız bir tanesiyle başlayın; çoğu kişi için bu Nextcloud veya Immich olur. Kurulumu, yedeğini ve güncellemesini oturtmadan ikinci servise geçmeyin. Yeni bir konteyner yalnızca yeni bir kolaylık değil, aynı zamanda yeni bir güvenlik yüzeyi ve bakım işidir.",
              en: "Rather than installing five services in one week, start with the one you will genuinely use every day — for most people that is Nextcloud or Immich. Do not move to a second service until setup, backup, and updates feel routine. Every new container is not only a new convenience but also a new attack surface and maintenance task."
            }
          }
        ]
      },
      {
        id: "hardware",
        icon: "cpu",
        title: {
          tr: "Donanım seçimi: Eski bilgisayar, mini PC veya Raspberry Pi",
          en: "Choosing hardware: an old PC, mini PC, or Raspberry Pi"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ev sunucusunda asıl belirleyici güçlü bir işlemci değil; yeterli RAM, sağlıklı bir disk, kablolu ağ ve düşük güç tüketimidir. x86_64 donanım (eski masaüstü, dizüstü veya mini PC) neredeyse tüm konteyner imajlarıyla uyumludur. Raspberry Pi gibi ARM kartlar daha az elektrik harcar ve küçüktür; ancak bazı imajların ARM sürümü yoktur veya daha yavaş çalışır. Elinizde çalışan bir eski dizüstü veya masaüstü varsa ilk deneme için en ekonomik ve öğretici seçenektir.",
              en: "The deciding factors for a home server are not a powerful CPU but enough RAM, a healthy disk, wired networking, and low power draw. x86_64 hardware (an old desktop, laptop, or mini PC) is compatible with almost every container image. ARM boards such as the Raspberry Pi use less electricity and take little space, but some images lack ARM builds or run more slowly. If you already have a working old laptop or desktop, it is the cheapest and most educational way to start."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Senaryo", "Örnek donanım", "Önerilen bellek ve disk", "Dikkat edilecekler"],
              en: ["Scenario", "Example hardware", "Suggested RAM and storage", "Things to watch"]
            },
            rows: {
              tr: [
                ["İlk deneme, 1-2 servis", "Raspberry Pi 4/5 veya eski dizüstü", "4-8 GB RAM, 128 GB+ SSD", "Pi'de microSD yerine USB SSD veya NVMe kullanın; güç adaptörü ve soğutma önemli."],
                ["Nextcloud + birkaç servis", "Mini PC (Intel N100, i3, i5) veya eski masaüstü", "8-16 GB RAM, 256-512 GB SSD", "7/24 düşük tüketim ve sessizlik; fotoğraf arşivi için 1-2 TB ayrı disk düşünün."],
                ["Immich ve fotoğraf ağırlıklı kullanım", "Mini PC veya eski masaüstü", "En az 6 GB, önerilen 8 GB+ RAM; fotoğraf boyutu kadar disk", "Immich resmî belgeleri en az 6 GB RAM ve 2 çekirdek önerir; makine öğrenmesi ve yedekleme ek yük getirir."],
                ["Jellyfin ile medya akışı", "Mini PC veya eski masaüstü (Quick Sync/NVENC avantajlı)", "8-16 GB RAM, medya boyutuna göre HDD/SSD", "Video dönüştürme (transcoding) CPU'yu yorar; donanım hızlandırma büyük fark yaratır."],
                ["Aile veya küçük ekip", "Kule sunucu ya da güçlü mini PC", "16-32 GB RAM, RAID/ZFS + harici yedek", "RAID yedek değildir; mutlaka ayrı ve çevrimdışı bir yedek diski kullanın."]
              ],
              en: [
                ["First try, 1-2 services", "Raspberry Pi 4/5 or an old laptop", "4-8 GB RAM, 128 GB+ SSD", "On a Pi, use a USB SSD or NVMe instead of a microSD card; the power supply and cooling matter."],
                ["Nextcloud plus a few services", "Mini PC (Intel N100, i3, i5) or an old desktop", "8-16 GB RAM, 256-512 GB SSD", "Low 24/7 power draw and quiet operation; consider a separate 1-2 TB disk for photos."],
                ["Immich and photo-heavy use", "Mini PC or an old desktop", "At least 6 GB, 8 GB+ RAM recommended; storage to match your library", "Immich's official docs recommend at least 6 GB RAM and 2 cores; machine learning and backups add load."],
                ["Streaming with Jellyfin", "Mini PC or old desktop (Quick Sync/NVENC helps)", "8-16 GB RAM, HDD/SSD sized to your media", "Transcoding is CPU-heavy; hardware acceleration makes a big difference."],
                ["Family or small team", "Tower server or a capable mini PC", "16-32 GB RAM, RAID/ZFS plus an external backup", "RAID is not a backup; always keep a separate, offline backup disk."]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Mümkünse Wi-Fi yerine Ethernet kablosu kullanın; kablosuz bağlantıdaki kopmalar servisleri erişilemez hâle getirir.",
                en: "Use an Ethernet cable rather than Wi-Fi where possible; wireless dropouts make services unreachable."
              },
              {
                tr: "Diskin sağlığını kontrol edin (örneğin smartmontools ile) ve mümkünse SSD kullanın; eski bir HDD'nin arızalanma riskini hesaba katın.",
                en: "Check disk health (for example with smartmontools) and prefer an SSD; factor in the failure risk of an old HDD."
              },
              {
                tr: "Kesintilerde veri kaybını önlemek için küçük bir UPS veya en azından ani güç kesintisine karşı bir plan edinin.",
                en: "Get a small UPS or at least a plan for sudden power cuts to avoid data loss during outages."
              },
              {
                tr: "Sunucuyu havalandırılan, tozsuz ve kablolarına takılmayacak bir yere koyun; 7/24 çalışacak bir cihazın ısınmasını takip edin.",
                en: "Place the server somewhere ventilated, dust-free, and out of the way of cables; keep an eye on temperatures for a machine running 24/7."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "microSD kartlar kalıcı sunucu diski değildir",
              en: "microSD cards are not durable server disks"
            },
            text: {
              tr: "Raspberry Pi'nin microSD kartı sürekli yazma işlemleri altında zamanla yıpranır ve genellikle habersizce okunamaz hâle gelir. Kalıcı bir Pi sunucusunda USB SSD veya NVMe HAT kullanın, günlük yazımını azaltın ve yedeği asla karta güvenerek planlamayın. x86 donanımda da tek diskli kurulumda düzenli yedek şarttır.",
              en: "A Raspberry Pi's microSD card wears out under constant writes and often becomes unreadable without warning. On a permanent Pi server, use a USB SSD or an NVMe HAT, reduce logging, and never build your backup plan around the card. On x86 hardware with a single disk, regular backups are just as essential."
            }
          },
          {
            type: "p",
            text: {
              tr: "Bu rehberdeki komutlar Debian ve Ubuntu Server (LTS) üzerinde denenmiş akışı izler; Fedora, Pardus, Arch veya Raspberry Pi OS gibi dağıtımlarda paket adları ve bazı yollar değişebilir. Elinizde boşta duran bir bilgisayar yoksa sanal makine yazılımıyla (örneğin Proxmox veya VirtualBox) bu kurulumu önce bir sanal makinede deneyebilirsiniz; gerçek sunucuya geçtiğinizde neredeyse tüm adımlar aynı kalır.",
              en: "The commands in this guide follow a flow tested on Debian and Ubuntu Server (LTS); package names and some paths differ on distributions such as Fedora, Pardus, Arch, or Raspberry Pi OS. If you do not have a spare computer, you can first try this setup in a virtual machine (for example with Proxmox or VirtualBox); most steps stay the same when you move to real hardware."
            }
          }
        ]
      },
      {
        id: "system-setup",
        icon: "terminal",
        title: {
          tr: "Sunucu sistemini hazırla: dağıtım, SSH ve Docker",
          en: "Prepare the server OS: distribution, SSH, and Docker"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Sunucuya grafik masaüstü kurmak zorunda değilsiniz; başsız (headless) bir Debian Stable veya Ubuntu Server LTS kurulumu daha az kaynak kullanır ve daha az güncelleme yüzeyi sunar. Kurulumdan sonra yönlendiricinizin DHCP ayarlarından sunucuya sabit bir IP ayırın; böylece adres değişmez ve erişim sorunları ortadan kalkar. Örneklerde sunucunun yerel adresinin 192.168.1.50 ve kullanıcı adının kullanici olduğunu varsayacağız.",
              en: "You do not need a graphical desktop on a server; a headless Debian Stable or Ubuntu Server LTS install uses fewer resources and offers a smaller update surface. After installation, reserve a fixed IP for the server in your router's DHCP settings so the address never changes and access problems disappear. The examples assume the server's LAN address is 192.168.1.50 and your username is kullanici."
            }
          },
          {
            type: "code",
            label: {
              tr: "1. Sistemi güncelleyin ve saat dilimini ayarlayın",
              en: "1. Update the system and set the timezone"
            },
            text: "sudo apt update && sudo apt full-upgrade -y\nsudo timedatectl set-timezone Europe/Istanbul\ntimedatectl",
            note: {
              tr: "Doğru saat dilimi log kayıtlarını ve zamanlanmış görevleri (cron) tutarlı kılar. Türkiye dışındaysanız kendi bölgenizi yazın; örneğin Almanya için Europe/Berlin.",
              en: "The correct timezone keeps log timestamps and scheduled jobs (cron) consistent. Outside Türkiye, use your own zone; for example Europe/Berlin for Germany."
            }
          },
          {
            type: "code",
            label: {
              tr: "2. SSH anahtarı oluşturup sunucuya kopyalayın (kendi bilgisayarınızda çalıştırın)",
              en: "2. Create an SSH key and copy it to the server (run this on your own computer)"
            },
            text: "ssh-keygen -t ed25519 -C \"ev-sunucu\"\nssh-copy-id kullanici@192.168.1.50\nssh kullanici@192.168.1.50",
            note: {
              tr: "Parola yerine SSH anahtarı kullanmak, İnternet'e açık olsun olmasın her sunucunun ilk güvenlik adımıdır. Anahtar oluştururken bir parola belirlemeniz, anahtar dosyanız çalınırsa onu da korur.",
              en: "Using an SSH key instead of a password is the first security step for any server, exposed or not. Setting a passphrase on the key protects it if the key file itself is stolen."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yeni bir terminalde ssh kullanici@192.168.1.50 komutunun parola sormadan çalıştığını doğruladınız.",
                en: "You confirmed in a new terminal that ssh kullanici@192.168.1.50 works without asking for a password."
              },
              {
                tr: "Sunucudaki /etc/ssh/sshd_config dosyasında (veya sshd_config.d altındaki bir dosyada) PasswordAuthentication no ve PermitRootLogin no ayarlarını yaptınız.",
                en: "In /etc/ssh/sshd_config (or a file under sshd_config.d) on the server, you set PasswordAuthentication no and PermitRootLogin no."
              },
              {
                tr: "Ayarları sudo sshd -t ile doğrulayıp sudo systemctl reload ssh ile yükledikten sonra yeni bir oturumun açıldığını test ettiniz; mevcut oturumu kapatmadan önce mutlaka ikinci bir terminalde deneyin.",
                en: "You validated the settings with sudo sshd -t, reloaded with sudo systemctl reload ssh, and tested that a new session opens; always test from a second terminal before closing your current one."
              },
              {
                tr: "Root hesabıyla doğrudan giriş yapmak yerine sudo kullanıyorsunuz.",
                en: "You use sudo instead of logging in directly as root."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "3. Docker Engine ve Compose eklentisini kurun",
              en: "3. Install Docker Engine and the Compose plugin"
            },
            text: "sudo apt install docker.io docker-compose-v2\nsudo systemctl enable --now docker\nsudo usermod -aG docker \"$USER\"\n# Oturumu kapatıp yeniden açtıktan sonra:\ndocker --version && docker compose version\ndocker run --rm hello-world",
            note: {
              tr: "docker grubuna eklenme yalnızca yeni bir oturumda geçerli olur; oturumu kapatıp açın. Sürümünüzde docker-compose-v2 paketi yoksa Docker'ın resmî belgelerindeki depo kurulumunu veya dağıtımınızın compose eklentisi paketini kullanın. Fedora, Pardus ve Arch'ta paket adları farklıdır. Docker'ı root'suz çalıştırmak güvenlik açısından geniş yetki verir; bu sunucuyu yalnızca siz yönetiyorsanız kabul edilebilir.",
              en: "Group membership only takes effect in a new session, so log out and back in. If your release has no docker-compose-v2 package, use the repository instructions in Docker's official docs or your distribution's Compose plugin package. Package names differ on Fedora, Pardus, and Arch. Running Docker without root grants broad privileges; that is acceptable when you are the only administrator of this server."
            }
          }
        ]
      },
      {
        id: "network-security",
        icon: "network",
        title: {
          tr: "Ağ ve uzak erişim: Port açmadan güvenli bağlantı",
          en: "Networking and remote access: secure connections without opening ports"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ev sunucularında en sık yapılan hata, yönlendiricide port yönlendirme (port forwarding), DMZ veya UPnP açarak servisleri doğrudan İnternet'e sunmaktır. İnternete açılan her servis dakikalar içinde otomatik taramalarla karşılaşır; ev bağlantısının yükleme hızı ve CGNAT gibi kısıtlar da cabasıdır. Önce yalnızca yerel ağda çalışın; dışarıdan erişim gerektiğinde ise servisleri tek tek dışarı açmak yerine bir VPN tüneli kullanın.",
              en: "The most common home-server mistake is exposing services directly to the internet through router port forwarding, a DMZ, or UPnP. Anything reachable from the internet meets automated scans within minutes, and home upload speeds or carrier-grade NAT add further limits. Start on the local network only; when you need remote access, use a VPN tunnel instead of exposing each service."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Yöntem", "Kolaylık", "Ne zaman uygun?", "Not"],
              en: ["Method", "Ease", "When does it fit?", "Note"]
            },
            rows: {
              tr: [
                ["Yalnızca yerel ağ (LAN)", "Çok kolay", "Evde aynı ağdaki cihazlardan kullanım", "Hiçbir portu dışarı açmayın; en güvenli başlangıç."],
                ["Tailscale", "Kolay", "Dışarıdayken yalnızca kendi cihazlarınıza erişim", "İstemciler açık kaynaklıdır; eşleştirme için Tailscale'in koordinasyon hizmetini kullanır. Kurulumu en hızlı VPN çözümüdür."],
                ["WireGuard", "Orta", "Tam kontrol ve düşük gecikme isteyenler", "Tamamen açık kaynak; sunucuda VPN, yönlendiricide yalnızca WireGuard UDP portu açılır."],
                ["Headscale", "İleri", "Tailscale istemcilerini kendi sunucunuzdan yönetmek", "Tailscale'in açık kaynak, kendi barındırdığınız koordinasyon sunucusudur; ek bir servis ve bakım ister."],
                ["Caddy / Nginx Proxy Manager ile genel HTTPS", "Orta-İleri", "Tarayıcıdan her yerden erişim ve alan adı", "80/443 portları açılır; HTTPS, güçlü parola, iki adımlı doğrulama ve düzenli güncelleme şarttır."]
              ],
              en: [
                ["Local network only (LAN)", "Very easy", "Using services from devices at home on the same network", "Forward no ports at all; the safest starting point."],
                ["Tailscale", "Easy", "Reaching only your own devices while away", "Clients are open source; pairing uses Tailscale's coordination service. It is the quickest VPN setup."],
                ["WireGuard", "Moderate", "People wanting full control and low latency", "Fully open source; run the VPN on the server and forward only its UDP port on the router."],
                ["Headscale", "Advanced", "Managing Tailscale clients from your own server", "Tailscale's open-source, self-hosted coordination server; it adds another service to maintain."],
                ["Public HTTPS via Caddy / Nginx Proxy Manager", "Moderate-Advanced", "Browser access from anywhere with a domain name", "Ports 80/443 are opened; HTTPS, strong passwords, two-factor authentication, and regular updates are mandatory."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Güvenlik duvarını açın ve dinlenen portları görün",
              en: "Enable the firewall and inspect listening ports"
            },
            text: "sudo apt install ufw\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow OpenSSH\nsudo ufw enable\nsudo ufw status verbose\nsudo ss -ltnp",
            note: {
              tr: "Önce SSH kuralını ekleyip sonra etkinleştirdiğinizden emin olun; aksi hâlde mevcut SSH oturumunuz dahil dışarıdan gelen her şey engellenir. ss -ltnp çıktısında bir servis 127.0.0.1 dışında bir adreste (0.0.0.0, *, :: veya Ethernet IP'si) dinliyorsa o port ağınıza açıktır. Docker'ın ports: satırları kendi iptables kurallarını yazdığı için UFW'yi tek başına atlatabilir; bu yüzden konteyner portlarını bilinçli bağlayın.",
              en: "Make sure the SSH rule is added before enabling the firewall; otherwise all incoming traffic, including your current SSH session, is blocked. In the ss -ltnp output, a service listening anywhere other than 127.0.0.1 (0.0.0.0, *, ::, or the Ethernet IP) is reachable on your network. Docker's ports: entries write their own iptables rules and can bypass UFW on their own, so bind container ports deliberately."
            }
          },
          {
            type: "code",
            label: {
              tr: "Tailscale kurulumu (VPN için)",
              en: "Install Tailscale (for VPN access)"
            },
            text: "curl -fsSL https://tailscale.com/install.sh | sh\nsudo tailscale up\nip -brief address show tailscale0",
            note: {
              tr: "Komut size bir giriş bağlantısı yazdırır; tarayıcıdan kendi hesabınızla onayladıktan sonra sunucu ve telefonunuz aynı özel ağda görünür. Betiği doğrudan çalıştırmak yerine önce indirip incelemek isterseniz curl -fsSL https://tailscale.com/install.sh -o tailscale.sh komutuyla kaydedip dosyayı bir düzenleyicide açın, ardından sudo sh tailscale.sh ile çalıştırın. Tailscale'i tercih etmiyorsanız WireGuard tamamen açık kaynak ve kendi kontrolünüzde bir VPN sunar; sunucu tarafındaki yapılandırma için WireGuard hızlı başlangıç belgesine bakın.",
              en: "The command prints a login link; after approving it in your browser with your account, the server and your phone appear on the same private network. If you prefer not to pipe a script into a shell, save it with curl -fsSL https://tailscale.com/install.sh -o tailscale.sh, open it in an editor, then run sudo sh tailscale.sh. If Tailscale is not for you, WireGuard provides a fully open-source VPN under your own control; see WireGuard's quickstart for the server-side setup."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yönlendiricide UPnP ve DMZ kapalı olsun",
              en: "Keep UPnP and DMZ off on your router"
            },
            text: {
              tr: "Servislerin dışarıya açılmasına gerek yokken yönlendiricinin UPnP özelliğini kapatın, hiçbir cihazı DMZ'ye almayın ve yönetim arayüzü için güçlü bir yönetici parolası kullanın. Uzaktan erişim için yalnızca VPN veya bilinçli olarak yapılandırdığınız HTTPS tünelini kullanın; SSH portunu internete açmadan SSH anahtarı ve VPN yeterlidir.",
              en: "Turn off UPnP on the router when services do not need outward access, never place a device in the DMZ, and use a strong router admin password. For remote access, use only a VPN or an HTTPS tunnel you configured deliberately; with SSH keys and a VPN you never need to expose SSH to the internet."
            }
          }
        ]
      },
      {
        id: "docker-basics",
        icon: "box",
        title: {
          tr: "Docker ve Compose temelleri: bir kez öğren, her serviste kullan",
          en: "Docker and Compose basics: learn once, use for every service"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Konteyner, uygulamayı kendi bağımlılıklarıyla birlikte paketlenmiş bir kutudur: imaj salt okunurdur, konteyner onun çalışan kopyasıdır, volume ya da bağlanmış klasör kalıcı veriyi tutar, ağ ise konteynerlerin birbirini servis adıyla bulmasını sağlar. Docker Compose, bir uygulamanın tüm parçalarını (uygulama, veritabanı, önbellek, zamanlanmış görev) tek bir YAML dosyasında tanımlamanızı ve tek komutla yönetmenizi sağlar. Her servis için /srv/docker altında ayrı bir klasör açın; böylece compose dosyası, .env sırları ve veri klasörleri bir arada durur.",
              en: "A container packages an application together with its dependencies: the image is read-only, the container is the running copy, a volume or bind-mounted directory holds persistent data, and networks let containers find each other by service name. Docker Compose lets you describe every part of an application (app, database, cache, scheduled tasks) in one YAML file and manage it with a few commands. Create one folder per service under /srv/docker; that way the compose file, .env secrets, and data folders stay together."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Komut", "Ne yapar?", "Not"],
              en: ["Command", "What it does", "Note"]
            },
            rows: {
              tr: [
                ["docker compose up -d", "Servisleri arka planda başlatır; ilk çalıştırmada imajları indirir", "Klasörün içinde çalıştırın; compose.yaml veya docker-compose.yml dosyasını otomatik bulur."],
                ["docker compose ps", "Servislerin durumunu ve sağlık bilgisini gösterir", "Restart döngüsündeki konteyneri hemen fark edersiniz."],
                ["docker compose logs -f app", "Bir servisin günlüklerini canlı izler", "Son satırları sonraki teşhislerde docker compose logs --tail=100 kullanın."],
                ["docker compose pull", "Daha yeni imaj sürümlerini indirir", "Güncellemeden önce yedeğinizi alın."],
                ["docker compose up -d", "Yeni imajlarla servisleri yeniden oluşturur", "Pull sonrası ikinci adım; veriler volume'larda kalır."],
                ["docker compose down", "Konteynerleri ve ağı durdurup kaldırır", "Veriler silinmez; -v eklerseniz volume'lar da silinir."],
                ["docker compose config", "Compose dosyasını doğrular ve birleştirilmiş hâlini gösterir", "Yazım hatalarını ve tanımsız değişkenleri yakalamak için birebir."]
              ],
              en: [
                ["docker compose up -d", "Starts services in the background and pulls images on first run", "Run it inside the project folder; it finds compose.yaml or docker-compose.yml automatically."],
                ["docker compose ps", "Shows service status and health", "You will immediately spot a container stuck in a restart loop."],
                ["docker compose logs -f app", "Follows one service's logs live", "For later diagnosis, use docker compose logs --tail=100."],
                ["docker compose pull", "Downloads newer image versions", "Take a backup before updating."],
                ["docker compose up -d", "Recreates services with the new images", "The second step after pull; data remains in volumes."],
                ["docker compose down", "Stops and removes containers and the network", "Data is kept; adding -v also deletes volumes."],
                ["docker compose config", "Validates the compose file and prints the merged result", "Ideal for catching typos and undefined variables."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Günlük boyutunu sınırlayın (her servisin logging bölümüne ekleyin)",
              en: "Limit log size (add this logging section to each service)"
            },
            text: "logging:\n  driver: json-file\n  options:\n    max-size: \"10m\"\n    max-file: \"3\"",
            note: {
              tr: "Docker varsayılan olarak günlükleri sınırsız büyütür; aylar sonra küçük bir disk dolabilir. Yukarıdaki ayar her servis için en fazla 3 x 10 MB günlük tutar. Bunu her compose dosyasına ekleyebileceğiniz gibi /etc/docker/daemon.json içinde genel varsayılan olarak da tanımlayabilirsiniz; ancak daemon.json her uygulamada olduğu gibi dikkatle düzenlenmeli ve Docker yeniden başlatılmalıdır.",
              en: "By default Docker lets logs grow without limit, and a small disk can fill up months later. The setting above keeps at most 3 × 10 MB of logs per service. You can add it to every compose file or set it globally in /etc/docker/daemon.json, but edit that file carefully and restart Docker for changes to apply."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Veri silen iki komut: down -v ve system prune --volumes",
              en: "Two data-destroying commands: down -v and system prune --volumes"
            },
            text: {
              tr: "docker compose down -v, o projenin volume'larını, docker system prune -a --volumes ise kullanılmayan tüm imaj, ağ ve volume'ları siler. İnternette sorun çözmek için önerilen bu komutları tanımadan çalıştırmayın; bir konteyner verisini kaybettiğinizde geri gelmesi için yedeğiniz olması gerekir. Yalnızca kullanılmayan imajları temizlemek istiyorsanız önce docker system df ile neyin yer kapladığına bakın ve volume'suz komutları tercih edin.",
              en: "docker compose down -v deletes that project's volumes, while docker system prune -a --volumes deletes all unused images, networks, and volumes. Never run these commands without understanding them, even when forum posts suggest them as quick fixes; if a container's data is removed, only a backup can bring it back. To clean only unused images, first check what uses space with docker system df and prefer commands that leave volumes untouched."
            }
          }
        ]
      },
      {
        id: "nextcloud",
        icon: "cloud",
        title: {
          tr: "İlk servis: Nextcloud ile kendi bulut depolamanız",
          en: "First service: your own cloud storage with Nextcloud"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Nextcloud; dosya senkronizasyonu, takvim, kişiler, yapılacaklar ve tarayıcıdan belge düzenleme sunar. Masaüstü ve mobil istemcileriyle Google Drive benzeri bir deneyim verir; veriler sizin diskinizde kalır. Aşağıdaki yapılandırma Nextcloud'un resmî Apache imajını MariaDB ve Redis ile birlikte çalıştırır; zamanlanmış görevler için de resmî cron konteynerini ekler. Veri klasörleri proje klasörünün içinde tutulduğu için yedeklemesi de kolaydır.",
              en: "Nextcloud provides file sync, calendars, contacts, tasks, and browser-based document editing. Its desktop and mobile clients deliver a Google Drive-like experience while your data stays on your disk. The configuration below runs Nextcloud's official Apache image with MariaDB and Redis, plus the official cron container for scheduled jobs. Because the data folders live inside the project directory, backups are straightforward too."
            }
          },
          {
            type: "code",
            label: {
              tr: "1. /srv/docker/nextcloud/.env dosyasını oluşturun",
              en: "1. Create /srv/docker/nextcloud/.env"
            },
            text: "DB_ROOT_PASSWORD=uzun-rastgele-bir-root-parolasi\nDB_PASSWORD=uzun-rastgele-bir-veritabani-parolasi\nNC_ADMIN_USER=admin\nNC_ADMIN_PASSWORD=uzun-rastgele-bir-yonetici-parolasi",
            note: {
              tr: "Bu değerleri kendiniz üretin; örneğin openssl rand -base64 24 komutu her çalıştırmada güçlü bir parola verir. Parolalarda boşluk kullanmayın ve .env dosyasını başkalarına okumayacak şekilde chmod 600 .env ile koruyun. Bu dosyayı Git gibi bir sürüm kontrol deposuna asla eklemeyin.",
              en: "Generate these values yourself; for example, openssl rand -base64 24 outputs a strong password on each run. Avoid spaces in the passwords and protect the file with chmod 600 .env. Never commit this file to version control such as Git."
            }
          },
          {
            type: "code",
            label: {
              tr: "2. /srv/docker/nextcloud/compose.yaml dosyasını oluşturun",
              en: "2. Create /srv/docker/nextcloud/compose.yaml"
            },
            text: "services:\n  db:\n    image: mariadb:lts\n    restart: unless-stopped\n    command: --transaction-isolation=READ-COMMITTED\n    environment:\n      MARIADB_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}\n      MARIADB_DATABASE: nextcloud\n      MARIADB_USER: nextcloud\n      MARIADB_PASSWORD: ${DB_PASSWORD}\n      MARIADB_AUTO_UPGRADE: \"1\"\n    volumes:\n      - ./data/db:/var/lib/mysql\n\n  redis:\n    image: redis:alpine\n    restart: unless-stopped\n\n  app:\n    image: nextcloud:apache\n    restart: unless-stopped\n    ports:\n      - \"127.0.0.1:8080:80\"\n    environment:\n      MYSQL_HOST: db\n      MYSQL_DATABASE: nextcloud\n      MYSQL_USER: nextcloud\n      MYSQL_PASSWORD: ${DB_PASSWORD}\n      REDIS_HOST: redis\n      NEXTCLOUD_ADMIN_USER: ${NC_ADMIN_USER}\n      NEXTCLOUD_ADMIN_PASSWORD: ${NC_ADMIN_PASSWORD}\n      NEXTCLOUD_TRUSTED_DOMAINS: sunucu.ornek-alan.org localhost 192.168.1.50\n    volumes:\n      - ./data/nextcloud:/var/www/html\n    depends_on:\n      - db\n      - redis\n\n  cron:\n    image: nextcloud:apache\n    restart: unless-stopped\n    entrypoint: /cron.sh\n    volumes:\n      - ./data/nextcloud:/var/www/html\n    depends_on:\n      - db\n      - redis",
            note: {
              tr: "127.0.0.1:8080:80 bağlaması Nextcloud'u yalnızca sunucunun kendisine açar; aşağıdaki adımlarda Tailscale veya Caddy ile güvenli erişim ekleyeceğiz. NEXTCLOUD_TRUSTED_DOMAINS satırına Nextcloud'a hangi alan adı veya IP üzerinden erişecekseniz onları yazın; SSH tüneliyle localhost üzerinden bağlanacaksanız localhost da listede kalsın. Yanlış adresle açtığınızda \"güvenilmeyen alan adı\" uyarısı alırsınız. SELinux kullanan Fedora/RHEL tabanlı sistemlerde bağlama satırlarının sonuna :Z eklemeniz gerekir.",
              en: "Binding 127.0.0.1:8080:80 exposes Nextcloud only to the server itself; you will add secure access with Tailscale or Caddy below. In NEXTCLOUD_TRUSTED_DOMAINS, list the domain names or IPs you will use to reach Nextcloud; keep localhost in the list if you connect through an SSH tunnel. Opening it under an unlisted address triggers an \"untrusted domain\" warning. On SELinux systems such as Fedora/RHEL, append :Z to the bind-mount lines."
            }
          },
          {
            type: "code",
            label: {
              tr: "3. Klasörü hazırlayıp başlatın",
              en: "3. Prepare the folder and start it"
            },
            text: "sudo mkdir -p /srv/docker/nextcloud\nsudo chown -R \"$USER\":\"$USER\" /srv/docker\ncd /srv/docker/nextcloud\n# .env ve compose.yaml dosyalarını buraya kaydedin\nchmod 600 .env\ndocker compose up -d\ndocker compose ps\ndocker compose logs -f app",
            note: {
              tr: "İlk açılış veritabanının hazırlanmasıyla birlikte bir-iki dakika sürebilir. Sunucuda curl -I http://127.0.0.1:8080 komutuyla yanıt geldiğini gördükten sonra kendi bilgisayarınızdan SSH tüneli açabilirsiniz: ssh -L 8080:127.0.0.1:8080 kullanici@192.168.1.50 ve tarayıcıda http://localhost:8080 adresine gidin. Nextcloud'un yönetim ekranında güncelleme ve güvenlik uyarılarını kontrol edin.",
              en: "The first start can take a minute or two while the database initialises. Once curl -I http://127.0.0.1:8080 on the server returns a response, open an SSH tunnel from your own computer with ssh -L 8080:127.0.0.1:8080 kullanici@192.168.1.50 and browse to http://localhost:8080. Check Nextcloud's administration overview for update and security warnings."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Tarayıcıda Nextcloud giriş ekranı açıldı ve .env dosyasındaki yönetici hesabıyla giriş yapıldı.",
                en: "The Nextcloud login page opens in the browser and you can sign in with the admin account from .env."
              },
              {
                tr: "Telefon veya masaüstü istemcisinden bir test dosyası yüklenip geri indirildi; senkronizasyon çalışıyor.",
                en: "A test file was uploaded and downloaded from the phone or desktop client; sync is working."
              },
              {
                tr: "Yönetim Ayarları > Genel Bakış ekranında cron ve güvenlik uyarıları kontrol edildi; cron konteyneri çalışıyor.",
                en: "The Administration Settings > Overview page was checked for cron and security warnings; the cron container is running."
              },
              {
                tr: "Veri klasörünün (/srv/docker/nextcloud/data) diskte yeterli alana sahip olduğu ve yedek planına dahil edildiği doğrulandı.",
                en: "The data folder (/srv/docker/nextcloud/data) has enough free space and is included in your backup plan."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Nextcloud'u güncellemeden önce yedek alın",
              en: "Back up Nextcloud before updating"
            },
            text: {
              tr: "Nextcloud büyük sürüm atlamalarında veritabanı şemasını değiştirebilir ve geri dönüş her zaman kolay değildir. Güncelleme öncesi hem veritabanı dökümünü hem de ./data klasörünü yedekleyin; güncellemeyi bakım penceresinde yapın ve sürüm notlarını okuyun. Nextcloud'u doğrudan İnternet'e açmak yerine Tailscale veya HTTPS'li bir ters vekil sunucu arkasında kullanın.",
              en: "Nextcloud can change its database schema across major versions, and rolling back is not always easy. Before updating, back up both a database dump and the ./data folder; update during a maintenance window and read the release notes. Rather than exposing Nextcloud directly to the internet, run it behind Tailscale or an HTTPS reverse proxy."
            }
          }
        ]
      },
      {
        id: "other-services",
        icon: "grid-2x2",
        title: {
          tr: "Diğer popüler servisler: Immich, Pi-hole, Jellyfin ve Vaultwarden",
          en: "Other popular services: Immich, Pi-hole, Jellyfin, and Vaultwarden"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Nextcloud çalışmaya başladıktan sonra ikinci servisi seçin. Immich fotoğraf ve videolarınız için Google Photos benzeri bir arşiv, Pi-hole ağınızdaki reklamları engelleyen bir DNS filtresi, Jellyfin kendi medya kitaplığınızı yayınlayan bir sunucu, Vaultwarden ise Bitwarden istemcileriyle uyumlu bir parola kasasıdır. Aşağıdaki kaynak değerleri kaba tahminlerdir; her servisin bellek ve disk ihtiyacı kullanımınıza göre değişir.",
              en: "Once Nextcloud is running, pick a second service. Immich is a Google Photos-style library for your photos and videos, Pi-hole is a DNS filter that blocks ads across your network, Jellyfin streams your own media library, and Vaultwarden is a password vault compatible with Bitwarden clients. The resource figures below are rough estimates; each service's memory and disk use depends on your workload."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Servis", "Görev", "Yaklaşık kaynak", "Erişim önerisi"],
              en: ["Service", "Purpose", "Approximate resources", "Suggested access"]
            },
            rows: {
              tr: [
                ["Nextcloud", "Dosya, takvim, kişiler, belge düzenleme", "1-2 GB RAM + veri boyutu", "VPN veya HTTPS ters vekil"],
                ["Immich", "Fotoğraf ve video arşivi, mobil yedekleme", "En az 6 GB, önerilen 8 GB+ RAM; 2-4 çekirdek + kitaplık boyutu", "VPN veya HTTPS ters vekil"],
                ["Pi-hole", "Ağ geneli reklam ve izleyici engelleme (DNS)", "256-512 MB RAM, çok az disk", "Yerel ağ DNS'i; yönetim arayüzü VPN/LAN"],
                ["Jellyfin", "Film, dizi ve müzik akışı", "1-2 GB RAM + transcoding payı + medya boyutu", "VPN veya HTTPS ters vekil"],
                ["Vaultwarden", "Parola ve hassas not kasası", "256-512 MB RAM + veri boyutu", "Yalnızca HTTPS; asla çıplak HTTP değil"]
              ],
              en: [
                ["Nextcloud", "Files, calendar, contacts, document editing", "1-2 GB RAM + data size", "VPN or HTTPS reverse proxy"],
                ["Immich", "Photo and video library, mobile backup", "At least 6 GB, 8 GB+ RAM recommended; 2-4 cores + library size", "VPN or HTTPS reverse proxy"],
                ["Pi-hole", "Network-wide ad and tracker blocking (DNS)", "256-512 MB RAM, very little disk", "LAN DNS; admin UI via VPN/LAN"],
                ["Jellyfin", "Film, series, and music streaming", "1-2 GB RAM + transcoding headroom + media size", "VPN or HTTPS reverse proxy"],
                ["Vaultwarden", "Password and secret note vault", "256-512 MB RAM + data size", "HTTPS only; never plain HTTP"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Immich: resmî sürüm dosyalarıyla kurulum",
              en: "Immich: install with the official release files"
            },
            text: "sudo mkdir -p /srv/docker/immich\nsudo chown -R \"$USER\":\"$USER\" /srv/docker/immich\ncd /srv/docker/immich\nwget -O docker-compose.yml https://github.com/immich-app/immich/releases/latest/download/docker-compose.yml\nwget -O .env https://github.com/immich-app/immich/releases/latest/download/example.env\n# .env içinde UPLOAD_LOCATION, DB_DATA_LOCATION, DB_PASSWORD ve TZ değerlerini düzenleyin\nchmod 600 .env\ndocker compose up -d\ndocker compose ps",
            note: {
              tr: "Immich hızlı geliştirilen bir projedir; compose dosyasını ve .env şablonunu mutlaka aynı sürümün resmî sürüm sayfasından indirin, ana daldan kopyalamayın. .env içindeki DB_PASSWORD yalnızca harf ve rakamlardan oluşmalıdır. Immich'in resmî belgeleri en az 6 GB RAM, önerilen 8 GB RAM ve 2-4 çekirdek bildirir; fotoğraf kitaplığınız büyükse UPLOAD_LOCATION'ı yeterli alana sahip ayrı bir diske yönlendirin. Büyük sürüm yükseltmelerinden önce sürüm notlarını okuyun ve hem veritabanını hem kütüphaneyi yedekleyin.",
              en: "Immich evolves quickly; always download the compose file and .env template from the same official release page, never copy them from the main branch. DB_PASSWORD in .env should contain only letters and numbers. Immich's official docs state at least 6 GB RAM, 8 GB RAM recommended, and 2-4 cores; if your photo library is large, point UPLOAD_LOCATION at a separate disk with enough space. Before major upgrades, read the release notes and back up both the database and the library."
            }
          },
          {
            type: "code",
            label: {
              tr: "Pi-hole: /srv/docker/pihole/compose.yaml",
              en: "Pi-hole: /srv/docker/pihole/compose.yaml"
            },
            text: "services:\n  pihole:\n    container_name: pihole\n    image: pihole/pihole:latest\n    restart: unless-stopped\n    ports:\n      - \"53:53/tcp\"\n      - \"53:53/udp\"\n      - \"127.0.0.1:8081:80/tcp\"\n    environment:\n      TZ: \"Europe/Istanbul\"\n      FTLCONF_webserver_api_password: \"${PIHOLE_PASSWORD}\"\n      FTLCONF_dns_listeningMode: \"ALL\"\n    volumes:\n      - ./etc-pihole:/etc/pihole",
            note: {
              tr: "Aynı klasördeki .env dosyasına PIHOLE_PASSWORD=uzun-rastgele-bir-parola yazın. Pi-hole 53 numaralı portu kullanır; sisteminizde systemd-resolved çalışıyorsa /etc/systemd/resolved.conf içinde DNSStubListener=no ayarlayıp sudo systemctl restart systemd-resolved komutunu çalıştırın, aksi hâlde 53 portu dolu olduğu için konteyner başlamaz. Çalıştıktan sonra yönlendiricinizin DHCP ayarlarında DNS adresi olarak sunucunun IP'sini (192.168.1.50) verin; yönetim arayüzüne http://127.0.0.1:8081 adresinden SSH tüneli veya Tailscale ile ulaşın. FTLCONF_dns_listeningMode: ALL, Docker köprüsünde gelen yerel ağ sorgularına izin vermek için gerekir.",
              en: "Add PIHOLE_PASSWORD=uzun-rastgele-bir-parola to the .env file in the same folder. Pi-hole uses port 53; if systemd-resolved is running, set DNSStubListener=no in /etc/systemd/resolved.conf and run sudo systemctl restart systemd-resolved, or the container will fail to start because port 53 is taken. Once it runs, set your router's DHCP DNS address to the server's IP (192.168.1.50); reach the admin UI at http://127.0.0.1:8081 through an SSH tunnel or Tailscale. FTLCONF_dns_listeningMode: ALL is needed to accept local-network queries arriving over Docker's bridge."
            }
          },
          {
            type: "code",
            label: {
              tr: "Jellyfin: /srv/docker/jellyfin/compose.yaml",
              en: "Jellyfin: /srv/docker/jellyfin/compose.yaml"
            },
            text: "services:\n  jellyfin:\n    container_name: jellyfin\n    image: jellyfin/jellyfin:latest\n    restart: unless-stopped\n    ports:\n      - \"127.0.0.1:8096:8096\"\n    environment:\n      - TZ=Europe/Istanbul\n    volumes:\n      - ./config:/config\n      - ./cache:/cache\n      - /srv/media:/media:ro",
            note: {
              tr: "/srv/media klasörünü film ve müzik dosyalarınızla doldurun; :ro eki Jellyfin'in medyanızı yanlışlıkla değiştirmesini veya silmesini engeller. Tarayıcıdan http://127.0.0.1:8096 adresine ilk girişte sihirbazı tamamlayıp kütüphanenizi ekleyin. Donanım hızlandırmalı video dönüştürme (Intel Quick Sync, AMD VA-API veya NVIDIA NVENC) için resmî Jellyfin belgelerindeki ek ayarları ve /dev/dri gibi aygıt geçişlerini uygulamanız gerekir; CPU üzerinde de çalışır ama daha gürültülüdür.",
              en: "Fill /srv/media with your films and music; the :ro suffix prevents Jellyfin from accidentally modifying or deleting your media. Complete the wizard at http://127.0.0.1:8096 in a browser and add your library. Hardware-accelerated transcoding (Intel Quick Sync, AMD VA-API, or NVIDIA NVENC) requires the extra settings and device mappings such as /dev/dri described in the official Jellyfin docs; CPU transcoding works too but is heavier."
            }
          },
          {
            type: "code",
            label: {
              tr: "Vaultwarden: /srv/docker/vaultwarden/compose.yaml",
              en: "Vaultwarden: /srv/docker/vaultwarden/compose.yaml"
            },
            text: "services:\n  vaultwarden:\n    container_name: vaultwarden\n    image: vaultwarden/server:latest\n    restart: unless-stopped\n    ports:\n      - \"127.0.0.1:8222:80\"\n    volumes:\n      - ./vw-data:/data\n    environment:\n      DOMAIN: \"https://vault.ornek-alan.org\"\n      SIGNUPS_ALLOWED: \"false\"",
            note: {
              tr: "Vaultwarden, Bitwarden istemcileriyle uyumlu açık kaynak bir sunucudur; resmî Bitwarden bulut hizmeti değildir. Tarayıcılar Web Crypto API'yi yalnızca HTTPS veya localhost üzerinde açtığı için web kasasına düz HTTP ile girmeyin; Caddy veya Tailscale Serve ile HTTPS sağlayın. SIGNUPS_ALLOWED: \"false\" yeni kayıtları kapatır; ilk hesabınızı oluşturmak için değeri geçici olarak \"true\" yapın, hesabınızı açtıktan sonra yeniden \"false\" yapıp docker compose up -d ile uygulayın. /srv/docker/vaultwarden/vw-data klasörü veritabanını ve ekleri tutar; yedekte bu klasörün tamamını alın.",
              en: "Vaultwarden is an open-source server compatible with Bitwarden clients; it is not the official Bitwarden cloud service. Because browsers only enable Web Crypto on HTTPS or localhost, never open the web vault over plain HTTP; provide HTTPS with Caddy or Tailscale Serve. SIGNUPS_ALLOWED: \"false\" disables new registrations; temporarily set it to \"true\" to create your first account, then switch it back to \"false\" and apply with docker compose up -d. The /srv/docker/vaultwarden/vw-data folder holds the database and attachments; back up the entire folder."
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS kataloğundaki ilgili uygulamalar",
              en: "Related apps in the PickFOSS catalogue"
            },
            items: [
              {
                href: "app.html?id=immich",
                label: "Immich",
                text: {
                  tr: "Kendi fotoğraf ve video yedekleme sunucunuz",
                  en: "Your own photo and video backup server"
                }
              },
              {
                href: "app.html?id=pi-hole",
                label: "Pi-hole",
                text: {
                  tr: "Ağ geneli reklam engelleme için DNS filtresi",
                  en: "A DNS filter for network-wide ad blocking"
                }
              },
              {
                href: "app.html?id=jellyfin",
                label: "Jellyfin",
                text: {
                  tr: "Kendi medya kitaplığınız için açık kaynak akış sunucusu",
                  en: "An open-source streaming server for your own media"
                }
              },
              {
                href: "app.html?id=vaultwarden",
                label: "Vaultwarden",
                text: {
                  tr: "Bitwarden istemcileriyle uyumlu kendi barındırdığınız parola kasası",
                  en: "A self-hosted password vault compatible with Bitwarden clients"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Her yeni servis ayrı bir sorumluluk ister",
              en: "Every new service is another responsibility"
            },
            text: {
              tr: "Pi-hole, Jellyfin ve Vaultwarden gibi yönetim arayüzleri de bulunan servisleri doğrudan İnternet'e açmayın. Immich'in çalışan sürümlerine geçmeden önce mutlaka güncel yedek alın; Vaultwarden'ı güncellerken ana parolanızı ve kurtarma anahtarınızı başka bir yerde güvenceye alın. Aynı diskte tuttuğunuz tüm servislerin verileri tek bir disk arızasıyla tehlikeye gireceği için harici yedek şarttır.",
              en: "Do not expose services with admin interfaces, such as Pi-hole, Jellyfin, and Vaultwarden, directly to the internet. Always take a fresh backup before moving Immich to a new release, and while updating Vaultwarden keep your master password and recovery key safe elsewhere. Because data from every service on the same disk is endangered by a single drive failure, an external backup is essential."
            }
          }
        ]
      },
      {
        id: "remote-access",
        icon: "globe",
        title: {
          tr: "Dışarıdan güvenli erişim: Tailscale, WireGuard ve Caddy ile HTTPS",
          en: "Secure remote access: HTTPS with Tailscale, WireGuard, and Caddy"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Servisler 127.0.0.1 adresine bağlıyken yalnızca sunucunun kendisinden erişilebilir; bu, kurulum sırasında bilinçli bir güvenlik tercihidir. Dışarıdan erişim için iki temel yol vardır: cihazlarınız arasında özel bir VPN ağı kurmak (Tailscale veya WireGuard) ya da bir alan adı ve ters vekil sunucu ile seçtiğiniz servisi HTTPS üzerinden yayınlamak. Çoğu ev kullanıcısı için ilk yol daha güvenli ve daha az bakım gerektirir.",
              en: "While services are bound to 127.0.0.1, they are reachable only from the server itself — a deliberate security choice during setup. For outside access there are two approaches: build a private VPN network among your devices (Tailscale or WireGuard), or publish selected services over HTTPS with a domain name and reverse proxy. For most home users, the first is safer and needs less upkeep."
            }
          },
          {
            type: "code",
            label: {
              tr: "Caddy ile otomatik HTTPS (yalnızca genel erişim istiyorsanız)",
              en: "Automatic HTTPS with Caddy (only if you need public access)"
            },
            text: "# /etc/caddy/Caddyfile\ncloud.ornek-alan.org {\n    reverse_proxy 127.0.0.1:8080\n}\n# Ardından:\nsudo caddy validate --config /etc/caddy/Caddyfile\nsudo systemctl reload caddy",
            note: {
              tr: "Bu yöntem için alan adınızın DNS kaydı evinizin genel IP'sine bakmalı, yönlendiricide 80 ve 443 portları Caddy'ye yönlendirilmeli ve Caddy'nin kurulu olması gerekir (Debian/Ubuntu'da sudo apt install caddy). Caddy Let's Encrypt sertifikasını otomatik alır ve yeniler. Nextcloud'u ters vekil arkasında kullanırken resmî belgelerdeki güvenilen vekil (trusted_proxies) ve protokol ayarlarını da uygulayın; yalnızca Tailscale kullanacaksanız port açmanıza gerek kalmaz, Tailscale Serve ile HTTPS yönlendirmesini inceleyin.",
              en: "For this method your domain's DNS record must point to your home's public IP, ports 80 and 443 must be forwarded to Caddy on the router, and Caddy must be installed (sudo apt install caddy on Debian/Ubuntu). Caddy obtains and renews the Let's Encrypt certificate automatically. When Nextcloud runs behind a reverse proxy, also apply the trusted-proxy and protocol settings in its official docs. If you only use Tailscale, you do not need to open ports; look into Tailscale Serve for HTTPS forwarding."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Uzaktan erişim için önce Tailscale veya WireGuard denendi; servisler doğrudan İnternet'e açılmadı.",
                en: "Tailscale or WireGuard was tried first for remote access; services were not exposed directly to the internet."
              },
              {
                tr: "VPN üzerinden erişilemeyen bir servis gerekiyorsa yalnızca o servis HTTPS ile yayınlandı; yönetim panelleri dışarıya açılmadı.",
                en: "If a service must be reachable without the VPN, only that service is published over HTTPS; admin panels stay private."
              },
              {
                tr: "HTTPS kullanan her serviste güçlü ve tekil parolalar ile mümkünse iki adımlı doğrulama açık.",
                en: "Every HTTPS service uses strong, unique passwords and, where available, two-factor authentication."
              },
              {
                tr: "Caddy veya ters vekil sunucunun sertifika yenilemesini otomatik yaptığı doğrulandı ve günlükleri izleniyor.",
                en: "Caddy or the reverse proxy was confirmed to renew certificates automatically, and its logs are monitored."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "HTTPS olmadan parola yöneticisi ve hassas veri göndermeyin",
              en: "Never send passwords or sensitive data without HTTPS"
            },
            text: {
              tr: "Düz HTTP üzerinden gönderilen parolalar aynı ağdaki cihazlar veya aradaki herhangi bir nokta tarafından görülebilir. Vaultwarden web kasası ve Nextcloud gibi servisleri yalnızca HTTPS veya VPN üzerinden kullanın; kendinden imzalı sertifikalara tarayıcıda istisna eklemek yerine Caddy, Tailscale Serve veya WireGuard gibi düzgün bir çözüm kurun. Genel yayın yapıyorsanız başarısız giriş denemelerini izleyin ve gerekirse fail2ban benzeri bir koruma ekleyin.",
              en: "Passwords sent over plain HTTP can be seen by devices on the same network or anywhere along the path. Use services such as the Vaultwarden web vault and Nextcloud only over HTTPS or a VPN; instead of adding browser exceptions for self-signed certificates, set up a proper solution such as Caddy, Tailscale Serve, or WireGuard. If you publish publicly, watch failed login attempts and add protection such as fail2ban when needed."
            }
          }
        ]
      },
      {
        id: "backups",
        icon: "archive",
        title: {
          tr: "Yedekleme: 3-2-1 kuralı, konteyner verisi ve geri yükleme provası",
          en: "Backup: the 3-2-1 rule, container data, and restore drills"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kendi sunucunuz verinizin tek kopyası olmamalıdır. RAID veya ZFS aynası yalnızca disk arızasına karşı dayanıklılık sağlar; yanlışlıkla silmeye, fidyeye, hatalı güncellemeye, yıldırıma veya hırsızlığa karşı korumaz. 3-2-1 kuralı basittir: verinin en az üç kopyası, iki farklı ortamda (örneğin sunucu diski ve harici disk) ve biri farklı bir konumda (ev dışı veya çevrimdışı) bulunmalıdır. Yedek, geri yüklenebildiğini test ettiğiniz güne kadar yalnızca bir umuttur.",
              en: "Your server must never be the only copy of your data. RAID or ZFS mirrors provide resilience against disk failure only; they do not protect against accidental deletion, ransomware, a bad update, lightning, or theft. The 3-2-1 rule is simple: keep at least three copies of the data, on two different media (for example the server disk and an external disk), with one in a different location (off-site or offline). A backup is only a hope until you have tested restoring it."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Ne yedeklenir?", "Neden?", "Nasıl?"],
              en: ["What to back up", "Why", "How"]
            },
            rows: {
              tr: [
                ["/srv/docker (compose dosyaları, .env, veri klasörleri)", "Kurulumu sıfırdan dakikalar içinde geri getirir", "Servisleri kısa süre durdurup klasörün tamamını şifreli yedekleyin"],
                ["Veritabanları (MariaDB, PostgreSQL)", "Çalışırken kopyalanan dosyalar bozuk olabilir", "Uygulamanın dump aracıyla (mariadb-dump, pg_dump) tutarlı döküm alın"],
                ["Immich kitaplığı ve veritabanı", "Yılların fotoğraf arşivi tek diskte", "Immich'in resmî yedekleme belgesindeki sırayı izleyin; UPLOAD_LOCATION ve DB dökümü birlikte"],
                ["Host ayarları (/etc, SSH anahtarları, firewall)", "Yeni diske veya makineye geçişi kolaylaştırır", "Restic veya Borg ile şifreli olarak /etc ve seçili klasörleri alın"],
                ["Çevrimdışı veya uzak kopya", "Hırsızlık, yangın, sel ve fidye yazılımı", "Dönüşümlü harici disk veya şifreli uzak depo (rclone, restic, Borg)"]
              ],
              en: [
                ["/srv/docker (compose files, .env, data folders)", "Brings the whole setup back from scratch in minutes", "Briefly stop services and back up the entire folder with encryption"],
                ["Databases (MariaDB, PostgreSQL)", "Files copied while running can be inconsistent", "Take a consistent dump with the app's tool (mariadb-dump, pg_dump)"],
                ["Immich library and database", "Years of photo archives live on one disk", "Follow the sequence in Immich's official backup docs; UPLOAD_LOCATION and the database dump together"],
                ["Host settings (/etc, SSH keys, firewall)", "Makes moving to a new disk or machine easier", "Use Restic or Borg to back up /etc and selected folders encrypted"],
                ["Offline or remote copy", "Theft, fire, flood, and ransomware", "Alternating external disks or encrypted remote storage (rclone, restic, Borg)"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Restic ile şifreli yedek ve geri yükleme provası",
              en: "Encrypted backup and restore drill with Restic"
            },
            text: "sudo apt install restic\nexport RESTIC_PASSWORD=\"uzun-rastgele-bir-yedek-parolasi\"\nrestic -r /mnt/yedek/restic init\nrestic -r /mnt/yedek/restic backup /srv/docker /etc /home\nrestic -r /mnt/yedek/restic snapshots\nrestic -r /mnt/yedek/restic restore latest --target /tmp/geri-yukleme-testi",
            note: {
              tr: "/mnt/yedek, sunucudan ayrı fiziksel bir disk olmalıdır ve yedek bittikten sonra çıkarılabilir. RESTIC_PASSWORD'ü kabuk geçmişine yazmamak için parola dosyası kullanın (chmod 600) veya komut isteminde sorulmasını sağlayın; bu parolayı kaybederseniz yedeği açamazsınız. Gerçek yedeği almadan önce /srv/docker içindeki veritabanlarını durdurup dump alın ya da bakım penceresinde servisleri kısa süreli durdurun. Uzak kopya için restic'in SFTP, S3 veya rclone arka uçlarını kullanabilirsiniz; ayrıntılar resmî belgelerde.",
              en: "/mnt/yedek should be a separate physical disk that you can unplug after the backup. To keep RESTIC_PASSWORD out of shell history, use a password file (chmod 600) or let restic prompt you; if you lose this password, the backup cannot be opened. Before the real backup, dump the databases under /srv/docker or briefly stop services during a maintenance window. For off-site copies, restic supports SFTP, S3, and rclone backends; see the official docs for details."
            }
          },
          {
            type: "code",
            label: {
              tr: "Nextcloud veritabanı dökümü (çalışırken tutarlı kopya)",
              en: "Nextcloud database dump (a consistent copy while running)"
            },
            text: "cd /srv/docker/nextcloud\ndocker compose exec -T db sh -c 'mariadb-dump --single-transaction -uroot -p\"$MARIADB_ROOT_PASSWORD\" nextcloud' > nextcloud-db-$(date +%F).sql\nls -lh nextcloud-db-*.sql",
            note: {
              tr: "Bu döküm veritabanının tutarlı bir metin kopyasıdır; ./data/nextcloud klasöründeki dosyalarla birlikte yedeklenmelidir. Veritabanı ve dosyaları tam olarak eşleştirmek için bakım penceresinde docker compose stop komutuyla kısa süreliğine her şeyi durdurmak en kolay ve güvenilir yöntemdir. Yedeği geri yüklerken önce servisleri durdurun, dökümü MariaDB'ye geri yükleyin, dosyaları yerine koyun ve ardından docker compose up -d ile başlatın.",
              en: "This dump is a consistent text copy of the database; back it up together with the files in ./data/nextcloud. To keep the database and files exactly in step, the simplest reliable method is to stop everything briefly with docker compose stop during a maintenance window. When restoring, stop the services, import the dump into MariaDB, put the files back, then start with docker compose up -d."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yedeğin sunucudan ayrı bir diskte veya uzak konumda şifreli bir kopyası var.",
                en: "An encrypted copy of the backup exists on a disk separate from the server or in a remote location."
              },
              {
                tr: "Son yedeği yeni bir klasöre geri yükleyip dosya sayısını ve veritabanı açılışını kontrol ettiniz.",
                en: "You restored the latest backup into a fresh folder and checked the file count and that the database opens."
              },
              {
                tr: "Yedek parolası sunucunun dışında, güvenli bir parola yöneticisinde saklanıyor.",
                en: "The backup password is stored outside the server in a secure password manager."
              },
              {
                tr: "Geri yükleme adımlarını ve neyin nerede olduğunu bir notta kaydettiniz; yedeği üç ayda bir test etmeyi planladınız.",
                en: "You wrote down the restore steps and what lives where, and scheduled a backup test every three months."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yedek diskini sürekli takılı bırakmayın",
              en: "Do not leave the backup disk permanently attached"
            },
            text: {
              tr: "Sunucuya sürekli bağlı duran yedek disk, fidye yazılımı veya yanlış bir komut kadar elektrik dalgalanmalarından da etkilenir. Dönüşümlü iki harici disk kullanıp birini ev dışında (güvendiğiniz bir yakınınızda veya kiralık bir kasada) saklamak 3-2-1 kuralını gerçekten uygular. Yedeği şifrelemek veri sızıntısına karşı korur; yalnızca şifreleme anahtarını ve parolayı kaybetmeyeceğinizden emin olun.",
              en: "A backup disk that stays plugged into the server is exposed to ransomware and bad commands as well as power surges. Truly applying the 3-2-1 rule means alternating two external disks and keeping one off-site — at a trusted relative's home or in a safe-deposit box. Encrypting backups protects against data leaks; just make sure you will not lose the encryption key and password."
            }
          }
        ]
      },
      {
        id: "updates-monitoring",
        icon: "activity",
        title: {
          tr: "Güncelleme, izleme ve bakım rutini",
          en: "Updates, monitoring, and a maintenance routine"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir sunucuyu güvenli ve çalışır tutmak tek seferlik kurulumdan çok haftalık küçük rutinlere bağlıdır. Host işletim sisteminin güvenlik güncellemelerini otomatikleştirin; konteynerleri ise bilinçli olarak, yedek aldıktan sonra güncelleyin. Özellikle Nextcloud, Immich ve veritabanı imajları büyük sürüm atladığında geri dönüşü zorlaşabilir; etiketleri rastgele latest'ten güncellemek yerine sürüm notlarını okumak ve mümkünse belirli sürümlere sabitlemek daha güvenlidir.",
              en: "Keeping a server secure and running depends less on one-time setup and more on small weekly routines. Automate host security updates, but update containers deliberately after taking a backup. Major releases of Nextcloud, Immich, and database images can be hard to roll back; instead of blindly moving latest tags, read the release notes and pin specific versions where possible."
            }
          },
          {
            type: "code",
            label: {
              tr: "Host güvenlik güncellemelerini otomatikleştirin (Debian/Ubuntu)",
              en: "Automate host security updates (Debian/Ubuntu)"
            },
            text: "sudo apt install unattended-upgrades\nsudo dpkg-reconfigure --priority=low unattended-upgrades\nsudo unattended-upgrade --dry-run --debug",
            note: {
              tr: "Etkileşimli ekranda güvenlik güncellemelerini otomatik kurmayı onaylayın. Çekirdek güncellemeleri sonrası sunucunun yeniden başlatılması gerekebilir; bunu sizin kontrolünüzde bir zamanda yapmak için /var/run/reboot-required dosyasının varlığına bakın. Fedora tarafında dnf-automatic, Arch'ta ise düzenli olarak elle güncelleme alışkanlığı kullanılır.",
              en: "Confirm automatic security updates in the interactive screen. Kernel updates may need a reboot; check for /var/run/reboot-required and restart at a time that suits you. On Fedora look at dnf-automatic; on Arch, make a habit of updating regularly yourself."
            }
          },
          {
            type: "code",
            label: {
              tr: "Tek servisi güncelleme prosedürü",
              en: "Procedure for updating one service"
            },
            text: "cd /srv/docker/nextcloud\ndocker compose ps\ndocker compose pull\ndocker compose up -d\ndocker compose ps\ndocker compose logs --tail=50",
            note: {
              tr: "Bu komutlardan önce yedek alın ve sürüm notlarını okuyun. Büyük sürüm yükseltmelerinde önce image etiketini compose dosyasında bilinçli olarak değiştirin; örneğin rastgele latest yerine belirli bir sürüm etiketi kullanın. Güncelleme sonrası servisin sağlıklı göründüğünü ve günlüklerde hata olmadığını doğrulayın.",
              en: "Take a backup and read the release notes before these commands. For major upgrades, change the image tag deliberately in the compose file — for example a specific version tag rather than a rolling latest. After updating, confirm the service is healthy and that the logs show no errors."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Görev", "Sıklık", "Komut veya not"],
              en: ["Task", "Frequency", "Command or note"]
            },
            rows: {
              tr: [
                ["Disk, RAM ve konteyner durumu", "Haftalık", "df -h, free -h, docker stats --no-stream"],
                ["Günlüklerde hata kontrolü", "Haftalık", "docker compose logs --since 24h, journalctl -p err -b"],
                ["Konteyner ve host güncellemeleri", "Aylık veya güvenlik duyurusu çıkınca", "Önce yedek; sonra pull ve up -d; çekirdek için gerekirse yeniden başlatma"],
                ["Geri yükleme provası", "Üç ayda bir", "Yedeği boş bir klasöre geri yükleyip açılışı kontrol edin"],
                ["Kullanılmayan imaj temizliği", "İhtiyaç oldukça", "docker image prune; volume'lara dokunmayan komutları seçin"],
                ["Sertifika ve alan adı kontrolü", "Aylık", "Caddy günlüklerinde sertifika yenilemesini doğrulayın; Tailscale bağlantısını test edin"]
              ],
              en: [
                ["Disk, RAM, and container status", "Weekly", "df -h, free -h, docker stats --no-stream"],
                ["Error check in logs", "Weekly", "docker compose logs --since 24h, journalctl -p err -b"],
                ["Container and host updates", "Monthly or when a security advisory lands", "Back up first; then pull and up -d; reboot if a kernel update needs it"],
                ["Restore drill", "Every three months", "Restore a backup into an empty folder and check it opens"],
                ["Unused image cleanup", "When needed", "docker image prune; choose commands that leave volumes alone"],
                ["Certificate and domain check", "Monthly", "Confirm certificate renewal in Caddy logs; test the Tailscale connection"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Haftalık hızlı kontrol",
              en: "Weekly quick check"
            },
            text: "docker compose ps\ndocker stats --no-stream\ndf -h\nsudo du -sh /srv/docker/*\ndocker system df",
            note: {
              tr: "Bu beş komut disk doluluğunu, konteyner sağlığını ve hangi servisin ne kadar kaynak kullandığını gösterir. Disk dolmaya başladıysa önce günlükleri ve kullanılmayan imajları kontrol edin; asla veri klasörlerini silerek yer açmaya çalışmayın. Yedeklerin de diskte yer kapladığını hatırlayın; /mnt/yedek ayrı bir diskte değilse 3-2-1 kuralı uygulanmıyor demektir.",
              en: "These five commands show disk usage, container health, and how much each service consumes. If the disk is filling up, check logs and unused images first; never free space by deleting data folders. Remember that backups take space too; if /mnt/yedek is not on a separate disk, you are not applying the 3-2-1 rule."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "İzleme için Uptime Kuma yeterlidir",
              en: "Uptime Kuma is enough for monitoring"
            },
            text: {
              tr: "Servisleriniz çöktüğünde veya sertifika süresi dolmak üzereyken haber almak için Uptime Kuma gibi küçük bir izleme aracı kurup HTTP/TCP kontrolleri tanımlayabilirsiniz. Ev bağlantılarında 25 numaralı port genellikle kapalı olduğu için e-posta gönderimi sorun çıkarabilir; ntfy gibi bir bildirim uygulaması veya kendi barındırdığınız bir bildirim kanalı daha güvenilir çalışır. İzleme, yedeklemenin ve yedek diskinin yerini tutmaz; ayrı bir sistemden (telefon veya başka bir makine) erişilebilirliği test edin.",
              en: "To hear about crashed services or certificates about to expire, run a small monitoring tool such as Uptime Kuma and define HTTP/TCP checks. Home connections usually block port 25, so email delivery can be unreliable; a notification app such as ntfy or a self-hosted push channel works better. Monitoring does not replace backups or an offline backup disk; test reachability from a separate system (your phone or another machine)."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Otomatik güncelleyicilere körlemesine güvenmeyin",
              en: "Do not trust automatic updaters blindly"
            },
            text: {
              tr: "Watchtower benzeri araçlar konteynerleri otomatik güncelleyebilir; ancak veritabanı şeması değiştiren büyük sürümlerde habersiz güncelleme veri kaybına veya servisin çökmesine yol açabilir. Otomatik güncellemeyi yalnızca düşük riskli, sürüm sabitlenmiş ve önemsiz servislerde kullanın; Nextcloud, Immich ve veritabanı konteynerlerini her zaman elde, yedekle ve sürüm notlarıyla güncelleyin.",
              en: "Tools such as Watchtower can update containers automatically, but an unannounced major version with schema changes can lose data or break a service. Use automatic updates only for low-risk, pinned, unimportant services; always update Nextcloud, Immich, and database containers manually, with a backup and the release notes."
            }
          }
        ]
      },
      {
        id: "security",
        icon: "shield-check",
        title: {
          tr: "Güvenlik kontrol listesi: ev sunucusunu sağlam tutmak",
          en: "Security checklist: keeping the home server locked down"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir sunucuyu İnternet'e açmasanız bile yanlış yapılandırma, eski bir imaj veya güvenilmeyen bir şablon bütün verilerinizi riske atabilir. Aşağıdaki liste kurulumdan sonra bir kez gözden geçirmek ve ayda bir hatırlamak için hazırlanmıştır. Amaç kusursuz olmak değil; en olası hataları baştan kapatmaktır.",
              en: "Even if you never expose a server to the internet, a misconfiguration, an outdated image, or an untrusted template can put all your data at risk. The list below is meant to be reviewed once after setup and recalled once a month. The goal is not perfection; it is closing the most likely mistakes up front."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "SSH'da yalnızca anahtarla giriş açık; parola ile giriş ve root girişi kapalı.",
                en: "SSH accepts key-only logins; password authentication and root login are disabled."
              },
              {
                tr: "Her servis ve yönetici hesabı için farklı, güçlü parolalar kullanılıyor; Nextcloud gibi servislerde iki adımlı doğrulama açık.",
                en: "Every service and admin account uses a unique, strong password; two-factor authentication is enabled where available, such as on Nextcloud."
              },
              {
                tr: ".env dosyaları chmod 600 ile korunuyor, sürüm kontrolüne eklenmiyor ve ekran görüntülerinde ya da sohbetlerde paylaşılmıyor.",
                en: ".env files are protected with chmod 600, excluded from version control, and never shared in screenshots or chats."
              },
              {
                tr: "Konteyner imajları yalnızca resmî kaynaklardan çekiliyor; mümkünse belirli sürümlere sabitleniyor ve düzenli güncelleniyor.",
                en: "Container images come only from official sources, are pinned to specific versions where practical, and are updated regularly."
              },
              {
                tr: "Yönetim panelleri (Portainer, Pi-hole, Jellyfin, Vaultwarden) VPN veya yerel ağ dışına açılmıyor; port 53, 80 ve 443 dışında gereksiz port açık değil.",
                en: "Admin panels (Portainer, Pi-hole, Jellyfin, Vaultwarden) are not exposed beyond the VPN or local network; no unnecessary ports beyond 53, 80, and 443 are open."
              },
              {
                tr: "Docker soketi (/var/run/docker.sock) yalnızca güvendiğiniz yönetim araçlarına ve asla dışarıya açık bir konteynere bağlanmıyor.",
                en: "The Docker socket (/var/run/docker.sock) is mounted only into trusted management tools and never into an internet-facing container."
              },
              {
                tr: "Yönlendiricide UPnP ve DMZ kapalı; yönetim parolası değiştirilmiş durumda.",
                en: "UPnP and DMZ are disabled on the router, and its admin password has been changed."
              },
              {
                tr: "Yedekler şifreli ve çevrimdışı/uzak bir kopyaya sahip; yedek parolası ayrı yerde saklanıyor.",
                en: "Backups are encrypted with an offline or remote copy, and the backup password is stored separately."
              },
              {
                tr: "Host güvenlik güncellemeleri otomatik; konteyner güncellemeleri aylık rutinde ve öncesinde yedek alınıyor.",
                en: "Host security updates are automatic; container updates follow a monthly routine and always start with a backup."
              },
              {
                tr: "Sunucu ve yedek diskleri fiziksel olarak güvenli bir yerde; ani elektrik kesintilerine karşı UPS veya önlem var.",
                en: "The server and backup disks are physically secure, and a UPS or other measure protects against sudden power cuts."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Docker soketi root yetkisi demektir",
              en: "The Docker socket equals root access"
            },
            text: {
              tr: "Bir konteynerin içine /var/run/docker.sock bağlamak, o konteynere sunucudaki neredeyse tüm yetkileri vermek gibidir: konteyner kolayca ayrıcalıklı başka bir konteyner başlatıp dosya sistemine erişebilir. Portainer, Watchtower veya otomatik güncelleyiciler gibi araçları bu soketi kullandığı için yalnızca yerel ağdan veya VPN üzerinden erişilebilir tutun; mümkünse soketi salt okunur (:ro) bağlayın ve bu araçların yönetim arayüzünü asla doğrudan İnternet'e açmayın.",
              en: "Mounting /var/run/docker.sock into a container is close to handing that container almost all privileges on the host: it can start a privileged container and reach the filesystem. Tools such as Portainer, Watchtower, or automatic updaters use this socket, so keep them reachable only from the local network or a VPN; mount the socket read-only (:ro) where possible, and never expose their admin UI directly to the internet."
            }
          },
          {
            type: "p",
            text: {
              tr: "Evinizde birden fazla kişi kullanıyorsa Nextcloud'da herkes için ayrı hesap açın ve yönetici hesabını günlük işler için kullanmayın. Çocuklar veya misafirler için ayrı bir Wi-Fi ağı ve DNS filtresi düşünebilirsiniz; ancak Pi-hole gibi bir DNS filtresini tek başına güvenlik önlemi saymayın, yalnızca reklam ve istenmeyen alan adlarını azaltan bir katman olarak görün.",
              en: "If several people share your home, create separate Nextcloud accounts for everyone and avoid using the admin account for daily work. For children or guests, consider a separate Wi-Fi network and DNS filter; but do not treat a DNS filter such as Pi-hole as a security control on its own — it is only a layer that reduces ads and unwanted domains."
            }
          }
        ]
      },
      {
        id: "troubleshooting",
        icon: "bug",
        title: {
          tr: "Sık karşılaşılan sorunlar ve hızlı teşhis",
          en: "Common problems and quick diagnostics"
        },
        blocks: [
          {
            type: "table",
            headers: {
              tr: ["Belirti", "Olası neden", "Çözüm"],
              en: ["Symptom", "Likely cause", "Fix"]
            },
            rows: {
              tr: [
                ["Pi-hole başlamıyor: 53 portu kullanılıyor", "systemd-resolved veya başka bir DNS servisi 53'ü dinliyor", "sudo ss -ltnp | grep :53 ile bakın; /etc/systemd/resolved.conf içinde DNSStubListener=no yapıp systemd-resolved'ı yeniden başlatın."],
                ["permission denied: /var/run/docker.sock", "Kullanıcı docker grubunda değil veya oturum yenilenmemiş", "sudo usermod -aG docker $USER yapıp oturumu kapatıp açın; hâlâ sürüyorsa id komutuyla grubu kontrol edin."],
                ["Konteyner sürekli yeniden başlıyor", "Eksik ortam değişkeni, yanlış yapılandırma veya dosya izni", "docker compose logs --tail=100 <servis> ile ilk hatayı okuyun; .env ve klasör izinlerini kontrol edin."],
                ["Caddy 502 Bad Gateway veriyor", "Yanlış hedef adres/port veya servis çalışmıyor", "Hedefin 127.0.0.1:8080 gibi yayınlanmış porta baktığından emin olun; docker compose ps ile servisi kontrol edin."],
                ["Başka cihazdan servise ulaşılamıyor", "Servis 127.0.0.1'e bağlı veya güvenlik duvarı engelliyor", "Bu çoğu zaman bilinçli bir güvenliktir; Tailscale/Caddy/SSH tüneli kullanın veya LAN IP'sine bağlayın. ss -ltnp ve ufw status ile doğrulayın."],
                ["Disk doldu veya veritabanı hata veriyor", "Günlükler, kullanılmayan imajlar veya yedekler diski doldurmuş", "df -h, docker system df ve du -sh /srv/docker/* çıktılarına bakın; günlük sınırı koyun, volume'suz temizlik yapın."],
                ["ARM kartta imaj bulunamıyor", "İmajın ARM64 sürümü yok (no matching manifest)", "Çok mimarili resmî imaj seçin veya x86_64 donanıma geçin; imaj sayfasında desteklenen mimarilere bakın."],
                ["Nextcloud güvenilmeyen alan adı uyarısı", "Farklı IP veya alan adıyla erişim", "NEXTCLOUD_TRUSTED_DOMAINS değerine eriştiğiniz adresi ekleyip docker compose up -d ile yeniden oluşturun."],
                ["Immich büyük güncellemeden sonra açılmıyor", "Sürüm atlanmış veya uyumsuz compose/veritabanı", "Yedeğe dönün; resmî sürüm notlarını izleyerek aynı sürümün compose dosyasıyla adım adım yükseltin."],
                ["Konteyner kapanınca veriler kayboluyor", "Kalıcı volume veya bağlanmış klasör tanımlanmamış", "Compose dosyasındaki volumes satırlarını kontrol edin; veriler konteyner katmanında değil, volume/bağlama klasöründe olmalı."]
              ],
              en: [
                ["Pi-hole will not start: port 53 is in use", "systemd-resolved or another DNS service is listening on 53", "Check with sudo ss -ltnp | grep :53; set DNSStubListener=no in /etc/systemd/resolved.conf and restart systemd-resolved."],
                ["permission denied: /var/run/docker.sock", "The user is not in the docker group or the session was not refreshed", "Run sudo usermod -aG docker $USER, log out and back in; if it persists, check the group with id."],
                ["A container keeps restarting", "Missing environment variable, wrong configuration, or file permissions", "Read the first error with docker compose logs --tail=100 <service>; check .env and folder ownership."],
                ["Caddy returns 502 Bad Gateway", "Wrong upstream address/port or the service is down", "Make sure the target points at the published port such as 127.0.0.1:8080, and check the service with docker compose ps."],
                ["A service is unreachable from other devices", "It is bound to 127.0.0.1 or the firewall blocks it", "This is often intentional; use Tailscale, Caddy, or an SSH tunnel, or bind to the LAN IP. Verify with ss -ltnp and ufw status."],
                ["The disk is full or the database errors", "Logs, unused images, or backups have filled the disk", "Inspect df -h, docker system df, and du -sh /srv/docker/*; set log limits and clean without touching volumes."],
                ["No image is found on an ARM board", "The image has no ARM64 build (no matching manifest)", "Choose an official multi-arch image or move to x86_64 hardware; check supported architectures on the image page."],
                ["Nextcloud warns about an untrusted domain", "You are using a different IP or domain name", "Add the address you use to NEXTCLOUD_TRUSTED_DOMAINS and recreate the container with docker compose up -d."],
                ["Immich will not start after a major update", "A release was skipped or the compose file and database are mismatched", "Restore the backup; follow the official release notes and upgrade step by step using the matching release's compose file."],
                ["Data disappears when a container stops", "No persistent volume or bind mount is defined", "Check the volumes lines in the compose file; data must live in a volume or bind-mounted folder, not in the container layer."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Temel teşhis komutları",
              en: "Core diagnostic commands"
            },
            text: "docker compose ps\ndocker compose logs --tail=100\ndocker compose config\nsudo ss -ltnp\nsudo ufw status verbose\nsudo journalctl -u docker -n 50 --no-pager\ndf -h\nfree -h",
            note: {
              tr: "Sorunu daraltmak için aynı anda birden çok değişikliği değil, tek bir değişikliği deneyin. Önce konteynerin sağlık durumuna, sonra günlüklerine, ardından port ve güvenlik duvarına bakın. Yeni bir yapılandırma denedikten sonra docker compose config ile sözdizimini doğrulayın; işe yaramazsa değişikliği geri alın. Yedeği olmayan bir kurulumda deneysel komutlar çalıştırmayın.",
              en: "To narrow down a problem, change one variable at a time rather than several at once. Check container health first, then logs, then ports and the firewall. After editing configuration, validate the syntax with docker compose config; if the change does not help, revert it. Do not run experimental commands on a setup that has no backup."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Çalışan sistemi kopyalamadan denemeyin",
              en: "Do not experiment on your only working copy"
            },
            text: {
              tr: "Bir güncelleme veya yeni servis denemesi öncesi /srv/docker klasörünün yedeğini almak, çoğu hatadan dakikalar içinde geri dönmenizi sağlar. Bir sorunla karşılaştığınızda önce son değişikliği hatırlayın: yeni eklenen ortam değişkeni, değiştirilen port, güncellenen imaj etiketi veya değişen klasör izni. Günlüklerdeki ilk hata satırı neredeyse her zaman asıl nedeni söyler; sonraki satırlar çoğu zaman zincirleme sonuçtur.",
              en: "Backing up the /srv/docker folder before an update or a new service trial lets you roll back from most mistakes within minutes. When something breaks, first recall your last change: a new environment variable, a changed port, an updated image tag, or a different folder permission. The first error line in the logs almost always names the root cause; lines after it are usually knock-on effects."
            }
          }
        ]
      },
      {
        id: "advanced-checklist",
        icon: "list",
        title: {
          tr: "Kurulum sonrası kontrol listesi ve sonraki adımlar",
          en: "Post-setup checklist and next steps"
        },
        blocks: [
          {
            type: "checklist",
            items: [
              {
                tr: "Sunucuya sabit IP verdiniz, SSH anahtarıyla bağlanıyorsunuz ve parola ile giriş kapalı.",
                en: "The server has a fixed IP, you connect with an SSH key, and password logins are disabled."
              },
              {
                tr: "Docker ve Compose çalışıyor; en az bir servis (örneğin Nextcloud) sağlıklı biçimde ayakta.",
                en: "Docker and Compose work, and at least one service (for example Nextcloud) is healthy."
              },
              {
                tr: "Servise yalnızca güvenli yoldan (yerel ağ, SSH tüneli, Tailscale/WireGuard veya HTTPS) erişiyorsunuz.",
                en: "You reach the service only through a secure path (local network, SSH tunnel, Tailscale/WireGuard, or HTTPS)."
              },
              {
                tr: "Yönlendiricide gereksiz port açık değil; UPnP ve DMZ kapalı; güvenlik duvarı kuralları gözden geçirildi.",
                en: "No unnecessary ports are open on the router; UPnP and DMZ are off; firewall rules have been reviewed."
              },
              {
                tr: "Host için otomatik güvenlik güncellemeleri açık; konteyner güncellemeleri için aylık bakım rutini belirlendi.",
                en: "Automatic host security updates are enabled, and a monthly maintenance routine for container updates is set."
              },
              {
                tr: "Yedek alındı, farklı bir ortama kopyalandı ve en az bir kez geri yükleme provası yapıldı.",
                en: "A backup exists, has been copied to another medium, and has been restore-tested at least once."
              },
              {
                tr: "Ailenizden biri telefonundan veya bilgisayarından test ederek servise erişebildi; kullanım kolaylığı kontrol edildi.",
                en: "A family member has tested access from their phone or computer, confirming it is easy enough to use."
              },
              {
                tr: "Günlüklerde hata yok ve disk kullanımı beklenen aralıkta; izleme için Uptime Kuma gibi bir araç planlandı.",
                en: "Logs show no errors and disk usage is within expectations; monitoring such as Uptime Kuma is planned."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Bu noktadan sonra iki yol var. Birincisi yeni servisleri sırayla eklemek: Home Assistant ile akıllı ev cihazlarını yerelleştirmek, Gitea ile kendi Git depolarınızı barındırmak, Syncthing ile cihazlar arasında dosya senkronize etmek veya Uptime Kuma ile servisleri izlemek. İkincisi altyapıyı büyütmek: birden fazla sanal makine ve konteyner yönetmeye başladığınızda Proxmox gibi bir hipervizör, ayrı bir NAS veya ZFS havuzu düşünebilirsiniz. İlk aşamada bunlara gerek yoktur; tek bir Docker sunucusu yıllarca yeterlidir.",
              en: "From here you have two paths. The first is adding services one by one: local smart-home control with Home Assistant, your own Git repositories with Gitea, file sync between devices with Syncthing, or service monitoring with Uptime Kuma. The second is growing the infrastructure: once you manage several virtual machines and containers, consider a hypervisor such as Proxmox, or a dedicated NAS or ZFS pool. You do not need any of that at first; a single Docker server can serve you well for years."
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS'ta ilgili sayfalar ve rehberler",
              en: "Related pages and guides on PickFOSS"
            },
            items: [
              {
                href: "category.html?k=virtualization",
                label: {
                  tr: "Sanallaştırma ve Bulut kategorisi",
                  en: "Virtualization & Cloud category"
                },
                text: {
                  tr: "Kendi sunucunuzda barındırabileceğiniz bulut, konteyner ve sanal makine uygulamaları",
                  en: "Cloud, container, and virtual machine apps you can host on your own server"
                }
              },
              {
                href: "category.html?k=networking",
                label: {
                  tr: "Ağ ve Sunucular kategorisi",
                  en: "Networking & Servers category"
                },
                text: {
                  tr: "Ters vekil sunucular, VPN araçları, izleme ve DNS uygulamaları",
                  en: "Reverse proxies, VPN tools, monitoring, and DNS applications"
                }
              },
              {
                href: "category.html?k=privacy",
                label: {
                  tr: "Gizlilik ve Güvenlik kategorisi",
                  en: "Privacy & Security category"
                },
                text: {
                  tr: "Pi-hole, WireGuard, parola yöneticileri ve daha fazlası",
                  en: "Pi-hole, WireGuard, password managers, and more"
                }
              },
              {
                href: "article.html?id=run-open-source-ai-locally",
                label: {
                  tr: "Kendi bilgisayarınıza yapay zeka kurma rehberi",
                  en: "Running open-source AI on your own computer"
                },
                text: {
                  tr: "Sunucunuzda yerel LLM çalıştırmak için Ollama, Open WebUI ve model seçimi",
                  en: "Ollama, Open WebUI, and model selection for running local LLMs on your server"
                }
              },
              {
                href: "article.html?id=linux-post-install-first-10-steps",
                label: {
                  tr: "Linux kurulum sonrası ilk 10 adım",
                  en: "First 10 steps after installing Linux"
                },
                text: {
                  tr: "Temel araçlar, güncellemeler, yedekleme ve güvenlik alışkanlıkları",
                  en: "Essential tools, updates, backups, and security habits"
                }
              }
            ]
          },
          {
            type: "cta",
            title: {
              tr: "Bir sonraki servisi seçin",
              en: "Choose your next service"
            },
            text: {
              tr: "Kendi sunucunuzda çalıştırabileceğiniz daha fazla uygulamayı Sanallaştırma ve Bulut kategorisinde bulabilir, başka bir uygulamanın Linux'ta olup olmadığını Uygulama Ara sayfasında kontrol edebilirsiniz.",
              en: "Browse more applications you can run on your own server in the Virtualization & Cloud category, or check whether another app is available on Linux on the Find an App page."
            },
            actions: [
              {
                label: {
                  tr: "Sanallaştırma ve Bulut",
                  en: "Virtualization & Cloud"
                },
                href: "category.html?k=virtualization",
                kind: "primary",
                icon: "cloud"
              },
              {
                label: {
                  tr: "Uygulama Ara",
                  en: "Find an App"
                },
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
              tr: "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve bir sanal makinede Debian, Docker, Immich ve Nextcloud kurarak kendi kendine yeten bir ev laboratuvarı oluşturuyor; ikinci video Türkçe olarak sunucu seçimi, SSH, Runtipi ve Docker kurulumu, panel ayarları ve Cloudflare Tunnel ile alan adı bağlamayı 24 dakikada anlatıyor.",
              en: "If you want to follow the written steps visually, use the two videos below. The first is in English and builds a self-sufficient home lab on a virtual machine with Debian, Docker, Immich, and Nextcloud; the second is in Turkish and covers choosing a server, SSH, installing Runtipi and Docker, panel settings, and connecting a domain with Cloudflare Tunnel in 24 minutes."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "eaq8nkSYDs8",
                url: "https://www.youtube.com/watch?v=eaq8nkSYDs8",
                title: {
                  tr: "They Said Self-Hosting Was Hard!",
                  en: "They Said Self-Hosting Was Hard!"
                },
                source: {
                  tr: "arthurpizza (İngilizce)",
                  en: "arthurpizza (English)"
                },
                description: {
                  tr: "Debian, Docker, Immich ve Nextcloud ile küçük bir sanal makinede ev sunucusu kuran uygulamalı bir tur; kurulumun ne kadar erişilebilir olduğunu gösterir.",
                  en: "A hands-on walkthrough that sets up a tiny virtual-machine homelab with Debian, Docker, Immich, and Nextcloud, showing how approachable self-hosting can be."
                }
              },
              {
                id: "45e9ftDiUPI",
                url: "https://www.youtube.com/watch?v=45e9ftDiUPI",
                title: {
                  tr: "24 Dakikada Kendi Sunucunu Kur!",
                  en: "24 Dakikada Kendi Sunucunu Kur!"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Sunucu seçimi, SSH bağlantısı, Runtipi ve Docker kurulumu, panel erişimi ve Cloudflare Tunnel ile alan adı bağlamayı anlatan Türkçe rehber.",
                  en: "A Turkish walkthrough covering server selection, SSH access, Runtipi and Docker setup, panel access, and connecting a domain with Cloudflare Tunnel."
                }
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Resmî belgeler ve topluluk kaynakları",
              en: "Official docs and community resources"
            },
            items: [
              {
                href: "https://docs.docker.com/",
                external: true,
                label: "Docker Docs",
                text: {
                  tr: "Docker Engine ve Compose kurulumu, komutlar ve sorun giderme",
                  en: "Docker Engine and Compose installation, commands, and troubleshooting"
                }
              },
              {
                href: "https://github.com/nextcloud/docker",
                external: true,
                label: "Nextcloud Docker",
                text: {
                  tr: "Resmî imaj değişkenleri, compose örnekleri ve yükseltme notları",
                  en: "Official image variables, compose examples, and upgrade notes"
                }
              },
              {
                href: "https://docs.immich.app/",
                external: true,
                label: "Immich Docs",
                text: {
                  tr: "Kurulum, yedekleme, donanım gereksinimleri ve mobil uygulama",
                  en: "Installation, backup, hardware requirements, and mobile apps"
                }
              },
              {
                href: "https://docs.pi-hole.net/",
                external: true,
                label: "Pi-hole Docs",
                text: {
                  tr: "Docker kurulumu, DNS yapılandırması ve sorun giderme",
                  en: "Docker installation, DNS configuration, and troubleshooting"
                }
              },
              {
                href: "https://jellyfin.org/docs/",
                external: true,
                label: "Jellyfin Docs",
                text: {
                  tr: "Kurulum, medya kütüphaneleri ve donanım hızlandırma",
                  en: "Installation, media libraries, and hardware acceleration"
                }
              },
              {
                href: "https://github.com/dani-garcia/vaultwarden/wiki",
                external: true,
                label: "Vaultwarden Wiki",
                text: {
                  tr: "Yapılandırma, HTTPS zorunluluğu ve yedekleme",
                  en: "Configuration, HTTPS requirements, and backups"
                }
              },
              {
                href: "https://caddyserver.com/docs/",
                external: true,
                label: "Caddy Docs",
                text: {
                  tr: "Caddyfile, otomatik HTTPS ve ters vekil ayarları",
                  en: "Caddyfile, automatic HTTPS, and reverse proxy settings"
                }
              },
              {
                href: "https://tailscale.com/kb/",
                external: true,
                label: "Tailscale Docs",
                text: {
                  tr: "Kurulum, Tailscale Serve ve cihaz paylaşımı",
                  en: "Installation, Tailscale Serve, and device sharing"
                }
              },
              {
                href: "https://www.wireguard.com/quickstart/",
                external: true,
                label: "WireGuard Quickstart",
                text: {
                  tr: "Kendi VPN'iniz için anahtar üretimi ve yapılandırma",
                  en: "Key generation and configuration for your own VPN"
                }
              },
              {
                href: "https://restic.readthedocs.io/",
                external: true,
                label: "Restic Docs",
                text: {
                  tr: "Şifreli yedekleme, uzak depo ve geri yükleme",
                  en: "Encrypted backups, remote repositories, and restore"
                }
              },
              {
                href: "https://github.com/awesome-selfhosted/awesome-selfhosted",
                external: true,
                label: "Awesome Selfhosted",
                text: {
                  tr: "Kendi sunucunuzda çalıştırabileceğiniz açık kaynak servislerin topluluk listesi",
                  en: "A community list of open-source services you can run on your own server"
                }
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
              tr: "Ev sunucusu kurulumunu derinleştiren iki ek video: ilki İngilizce olarak Docker Compose'un mantığını ve çok konteynerli servisleri, ikincisi Türkçe olarak Nextcloud ile kendi kişisel bulutunuzu adım adım kurmayı anlatıyor.",
              en: "Two extras that deepen the home-server setup: the first explains Docker Compose and multi-container services in English, the second shows setting up your own private cloud with Nextcloud in Turkish."
            },
            items: [
              {
                id: "DM65_JyGxCo",
                url: "https://www.youtube.com/watch?v=DM65_JyGxCo",
                title: {
                  tr: "Docker Compose will BLOW your MIND!! (a tutorial)",
                  en: "Docker Compose will BLOW your MIND!! (a tutorial)"
                },
                source: {
                  tr: "NetworkChuck (İngilizce)",
                  en: "NetworkChuck (English)"
                },
                description: {
                  tr: "Docker Compose dosyasıyla birden fazla konteyneri tek komutla çalıştırmayı eğlenceli bir dille anlatır.",
                  en: "Explains running multiple containers with a single Docker Compose file in an engaging style."
                }
              },
              {
                id: "kiXVK0b4F1Y",
                url: "https://www.youtube.com/watch?v=kiXVK0b4F1Y",
                title: {
                  tr: "Kendi Google Drive'ımızı Yaptık! Adım Adım Nextcloud Rehberi",
                  en: "We Built Our Own Google Drive! Step-by-Step Nextcloud Guide"
                },
                source: {
                  tr: "Techolay (Türkçe)",
                  en: "Techolay (Turkish)"
                },
                description: {
                  tr: "Nextcloud kurulumu ve kişisel bulut depolama için pratik yapılandırma adımları.",
                  en: "Nextcloud installation and practical configuration steps for personal cloud storage."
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
              tr: "Ev sunucusu ve Docker servislerini güvenilir belgelerden kurmaya devam etmek için aşağıdaki resmî ve topluluk kaynaklarına göz atabilirsiniz.",
              en: "To continue building your home server and Docker services from trusted documentation, see the official and community resources below."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://docs.docker.com/",
                external: true,
                label: "Docker Docs",
                text: {
                  tr: "Docker kurulumu, konteynerler ve ağ belgeleri",
                  en: "Docker installation, containers, and networking documentation"
                }
              },
              {
                href: "https://docs.docker.com/compose/",
                external: true,
                label: "Docker Compose Docs",
                text: {
                  tr: "Çok konteynerli servisleri tanımlama ve çalıştırma kılavuzu",
                  en: "Guide to defining and running multi-container services"
                }
              },
              {
                href: "https://github.com/awesome-selfhosted/awesome-selfhosted",
                external: true,
                label: "Awesome Selfhosted",
                text: {
                  tr: "Kendi sunucunuzda barındırabileceğiniz açık kaynak servisler listesi",
                  en: "List of open-source services you can self-host"
                }
              },
              {
                href: "https://docs.nextcloud.com/server/latest/admin_manual/",
                external: true,
                label: "Nextcloud Admin Manual",
                text: {
                  tr: "Nextcloud kurulumu, yedekleme ve güvenlik belgeleri",
                  en: "Nextcloud installation, backup, and security documentation"
                }
              },
              {
                href: "https://docs.immich.app/",
                external: true,
                label: "Immich belgeleri",
                text: {
                  tr: "Immich fotoğraf ve video arşivinin kurulumu",
                  en: "Installing the Immich photo and video library"
                }
              },
              {
                href: "https://docs.pi-hole.net/",
                external: true,
                label: "Pi-hole belgeleri",
                text: {
                  tr: "Ağ geneli DNS filtresi kurulumu ve yapılandırması",
                  en: "Installing and configuring a network-wide DNS filter"
                }
              },
              {
                href: "https://jellyfin.org/docs/",
                external: true,
                label: "Jellyfin belgeleri",
                text: {
                  tr: "Kendi medya sunucunuz için Jellyfin kılavuzları",
                  en: "Jellyfin guides for your own media server"
                }
              },
              {
                href: "https://github.com/dani-garcia/vaultwarden/wiki",
                external: true,
                label: "Vaultwarden Wiki",
                text: {
                  tr: "Hafif Bitwarden uyumlu parola sunucusu kurulumu",
                  en: "Setting up a lightweight Bitwarden-compatible password server"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "linux-gaming-guide",
    order: 6,
    icon: "gamepad-2",
    tone: "amber",
    published: "2026-12-23",
    updated: "2026-12-23",
    readingTime: 34,
    level: { tr: "Başlangıç", en: "Beginner" },
    title: {
      tr: "Linux'ta Oyun Rehberi: Steam, Proton, Lutris, Wine ve Heroic ile Adım Adım Oyun",
      en: "Linux Gaming Guide: Steam, Proton, Lutris, Wine, and Heroic Step by Step"
    },
    summary: {
      tr: "Linux'ta oyun oynamanın eksiksiz rehberi: Steam ve Steam Play, Proton sürümleri (Stable, Experimental, Hotfix, GE-Proton), Wine 11, Lutris, Heroic Games Launcher, Bottles, performans araçları, emülatörler ve Bazzite, CachyOS, Nobara karşılaştırmasıyla kurulum, ayar, güvenlik ve sorun giderme. İngilizce ve Türkçe video kaynakları dahil.",
      en: "The complete guide to gaming on Linux: Steam and Steam Play, Proton versions (Stable, Experimental, Hotfix, GE-Proton), Wine 11, Lutris, Heroic Games Launcher, Bottles, performance tools, emulators, and a comparison of Bazzite, CachyOS, and Nobara — with setup, tuning, security, troubleshooting, and English and Turkish video sources."
    },
    highlights: {
      tr: [
        "Steam, Steam Play ve Proton sürümleri: Stable 11.0-3, Experimental, Hotfix ve GE-Proton 11-19 ne zaman seçilmeli?",
        "Wine 11 ve prefix mantığı; winetricks, Protontricks, Bottles ve güvenli kullanım",
        "Lutris ve Heroic Games Launcher ile Steam dışı, Epic, GOG ve Amazon oyunları",
        "MangoHud, GameMode, Gamescope, HDR/VRR/FSR ve ölçülü performans ayarları",
        "Bazzite, CachyOS ve Nobara: üç oyun dağıtımının ayrıntılı karşılaştırması",
        "Anti-cheat gerçeği, yedekleme, güvenlik, sorun giderme ve İngilizce/Türkçe video kaynakları"
      ],
      en: [
        "Steam, Steam Play, and Proton versions: when to pick Stable 11.0-3, Experimental, Hotfix, or GE-Proton 11-19",
        "Wine 11 and the prefix model; winetricks, Protontricks, Bottles, and safe usage",
        "Lutris and Heroic Games Launcher for non-Steam, Epic, GOG, and Amazon games",
        "MangoHud, GameMode, Gamescope, HDR/VRR/FSR, and measured performance tuning",
        "Bazzite, CachyOS, and Nobara: a detailed comparison of three gaming distributions",
        "The anti-cheat reality, backups, security, troubleshooting, and English/Turkish video sources"
      ]
    },
    tags: {
      tr: ["Linux Oyun", "Steam", "Proton", "Wine", "Lutris", "Heroic", "Oyun", "Rehber"],
      en: ["Linux Gaming", "Steam", "Proton", "Wine", "Lutris", "Heroic", "Gaming", "Guide"]
    },
    sections: [
      {
        id: "why-linux-gaming",
        icon: "gamepad-2",
        title: {
          tr: "Linux'ta oyun oynamak 2026'da neden gerçekçi? Önce beklentileri netleştirin",
          en: "Is Linux gaming realistic in 2026? Setting expectations first"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun oynamak artık bir deney değil, Steam Deck ve SteamOS sayesinde Valve'nin yıllardır üzerinde çalıştığı olgun bir alan. Steam'in Windows oyunlarını Linux'ta çalıştıran Steam Play/Proton katmanı, topluluk tarafından bakımı yapılan GE-Proton ve Wine-GE sürümleri, Lutris ve Heroic Games Launcher gibi başlatıcılar sayesinde Windows'ta oynadığınız oyunların büyük çoğunluğu Linux'ta da açılıyor. Ancak bu, “her oyun sorunsuz açılır” demek değil: özellikle çekirdek seviyesinde anti-cheat kullanan çevrimiçi oyunlar, bazı yeni çıkışlar ve kopya koruması tuhaf davranan başlıklar hâlâ Linux'ta çalışmayabilir.",
              en: "Gaming on Linux is no longer an experiment: thanks to the Steam Deck and SteamOS, it is a mature field Valve has invested in for years. Steam Play/Proton, which runs Windows games on Linux, community-maintained GE-Proton and Wine-GE builds, and launchers such as Lutris and Heroic Games Launcher mean the vast majority of games you played on Windows will also open on Linux. That does not mean every game will run flawlessly: online titles using kernel-level anti-cheat, some brand-new releases, and a few titles with unusual copy protection still may not work."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Oyun türü", "Önerilen yol", "Gerçekçi beklenti"],
              en: ["Game type", "Recommended path", "Realistic expectation"]
            },
            rows: {
              tr: [
                ["Linux için yerel çıkan oyunlar", "Steam, GOG, itch.io veya dağıtım deposu", "Genellikle doğrudan çalışır; performans Windows ile başa baş olabilir."],
                ["Steam'deki Windows oyunları (DirectX 9/10/11/12)", "Steam + Steam Play/Proton", "Çoğu oyun çalışır; oyun başına Proton sürümü değişebilir, ProtonDB'ye bakın."],
                ["Epic Games, GOG ve Amazon oyunları", "Heroic Games Launcher + Wine-GE veya GE-Proton", "Hesap ve indirme Heroic içinde; kurulum Steam kadar pürüzsüz olmayabilir."],
                ["Steam dışı .exe kurulumları ve eski oyunlar", "Lutris, Bottles veya doğrudan Wine", "Kurulum scripti veya prefix ayarı gerekir; biraz sabır ister."],
                ["Klasik konsol oyunları", "RetroArch, PCSX2, DuckStation, RPCS3, EmuDeck", "BIOS ve ROM dosyalarının yasal olarak sizin olması gerekir."],
                ["Çekirdek seviyesi anti-cheat kullanan çevrimiçi oyunlar", "Çoğunlukla Windows veya dual boot", "İstisnalar var ama evrensel destek yok; atlatma araçlarına güvenmeyin."]
              ],
              en: [
                ["Games released natively for Linux", "Steam, GOG, itch.io, or a distro repository", "Usually runs directly; performance can match Windows."],
                ["Windows games on Steam (DirectX 9/10/11/12)", "Steam + Steam Play/Proton", "Most run; the best Proton version varies per game, so check ProtonDB."],
                ["Epic Games, GOG, and Amazon games", "Heroic Games Launcher + Wine-GE or GE-Proton", "Accounts and downloads live in Heroic; setup may not be as seamless as Steam."],
                ["Non-Steam .exe installers and older games", "Lutris, Bottles, or plain Wine", "Needs an install script or prefix tweaks; some patience required."],
                ["Classic console games", "RetroArch, PCSX2, DuckStation, RPCS3, EmuDeck", "BIOS and ROM files must be legally yours."],
                ["Online games with kernel-level anti-cheat", "Usually Windows or dual boot", "Exceptions exist, but support is not universal; do not rely on bypass tools."]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Oyunun Steam'de “Steam Deck Verified” veya “Playable” etiketi taşıması iyi bir başlangıç işaretidir; oyunun Linux'ta çalışacağına dair güçlü bir ipucudur.",
                en: "A game carrying the Steam Deck Verified or Playable badge is a good early sign that it will work on Linux."
              },
              {
                tr: "ProtonDB'de oyunun sayfasına bakın; son 30 gün içindeki raporlar ve kullanıcıların yazdığı başlatma seçenekleri en güncel bilgiyi verir.",
                en: "Check the game's ProtonDB page; reports from the last 30 days and user-posted launch options are the most current signal."
              },
              {
                tr: "Çevrimiçi rekabetçi oyun oynuyorsanız AreWeAntiCheatYet sitesinden oyunun anti-cheat durumunu mutlaka kontrol edin.",
                en: "If you play competitive online games, always check the game's anti-cheat status on AreWeAntiCheatYet."
              },
              {
                tr: "Yerel/Linux sürümü olan oyunları mümkünse yerel sürümden oynayın; Proton, Windows sürümünü çalıştırmak içindir, her zaman ilk tercih olmamalıdır.",
                en: "When a game has a native Linux build, prefer it where practical; Proton exists to run the Windows build and should not always be the first choice."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Her oyun açılmaz ve anti-cheat aşılamaz",
              en: "Not every game runs, and anti-cheat cannot be bypassed"
            },
            text: {
              tr: "Easy Anti-Cheat ve BattlEye gibi sistemlerin çekirdek seviyesindeki sürümleri Linux'ta çalışmayı desteklemez; oyunun Linux desteği geliştirici tarafından özellikle açılmadıkça oyun başlamaz. 2026'da bazı oyunlarda EAC için Linux desteği ve deneysel çekirdek çalışmaları görülse de bu evrensel bir çözüm değil, oyun bazlı bir istisnadır. Anti-cheat'ı devre dışı bırakma, sanal makinede gizleme veya korsan çalıştırıcılar hem hesap yasağına hem de güvenlik riskine yol açar; bu rehber bunları önermez.",
              en: "Kernel-level anti-cheat such as Easy Anti-Cheat and BattlEye does not support running under Linux unless the developer explicitly enables Linux support for that game. Even with some 2026 EAC Linux work and experimental kernels, this is not a universal fix but a per-game exception. Disabling anti-cheat, hiding a VM, or using cracked launchers risks account bans and malware; this guide does not recommend them."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Önce tek bir oyunla başlayın",
              en: "Start with one game"
            },
            text: {
              tr: "Dağıtım değiştirmek, onlarca Proton sürümü indirmek veya aynı anda beş başlatıcı kurmak yerine iyi çalıştığı bilinen tek bir oyunla başlayın. O oyunu çalıştırıp akıcı oynadıktan sonra ikinci oyuna, ardından Steam dışı bir oyuna geçin. Bu sıralama sorun çıktığında hangi değişikliğin sebep olduğunu bulmayı çok kolaylaştırır.",
              en: "Instead of hopping distributions, downloading dozens of Proton builds, or installing five launchers at once, start with a single game known to work well. Once it runs smoothly, move to a second game and then to one outside Steam. This order makes it far easier to identify what changed when something breaks."
            }
          }
        ]
      },
      {
        id: "concepts-and-layers",
        icon: "layers",
        title: {
          tr: "Teknoloji haritası: Linux, Vulkan, DXVK, Wine ve Proton nasıl birlikte çalışır?",
          en: "The technology map: how Linux, Vulkan, DXVK, Wine, and Proton fit together"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun oynarken karşınıza çıkan araçların çoğu birbirinin alternatifi değil, aynı zincirin farklı halkalarıdır. Windows oyunları doğrudan Linux çekirdeğini anlamaz: DirectX çağrılarının Vulkan'a, Windows API'lerinin de Linux sistem çağrılarına çevrilmesi gerekir. Bu çeviriyi DXVK, VKD3D-Proton ve Wine yapar; Proton ise bunları Steam ile birlikte paketleyip oyunun tek tuşla açılmasını sağlar. Bu tabloyu anlamak, “neden bu oyun açılmıyor?” sorusunun cevabını yarı yarıya verir.",
              en: "Most tools you meet while gaming on Linux are not alternatives to each other; they are different links in the same chain. Windows games do not understand the Linux kernel directly: DirectX calls must be translated to Vulkan and Windows APIs to Linux system calls. DXVK, VKD3D-Proton, and Wine perform that translation, while Proton bundles them with Steam so a game starts with one click. Understanding this map answers half of every “why doesn't this game launch?” question."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Katman", "Görevi", "Nerede karşınıza çıkar?"],
              en: ["Layer", "What it does", "Where you meet it"]
            },
            rows: {
              tr: [
                ["Linux çekirdeği ve GPU sürücüsü", "Donanımı yönetir, Vulkan ve OpenGL sürücülerini sunar", "En altta çalışır; sürücü sorunları tüm oyunları etkiler."],
                ["Vulkan", "Modern GPU'ya düşük seviyeli grafik ve hesaplama API'si", "DXVK, VKD3D-Proton, Proton ve emülatörlerin ortak zemini."],
                ["DXVK", "Direct3D 9/10/11 çağrılarını Vulkan'a çevirir", "DirectX 9–11 Windows oyunlarının performansını belirler."],
                ["VKD3D-Proton", "Direct3D 12 çağrılarını Vulkan'a çevirir", "DirectX 12 oyunlarında kullanılır; DX12 oyunlarında DXVK yoktur."],
                ["Wine", "Windows API'lerini POSIX/Linux karşılıklarına çevirir; .exe çalıştırır", "DirectX dışındaki Windows bağımlılıkları, launcher'lar, ses ve giriş."],
                ["Proton", "Valve'nin Wine + DXVK + VKD3D-Proton + Steam entegrasyonu", "Steam'de oyun özelliklerindeki Uyumluluk sekmesi."],
                ["GE-Proton / Wine-GE", "Topluluk yamaları, ek medya kodekleri ve düzeltmelerle derlenmiş sürümler", "ProtonUp-Qt, ProtonPlus, Heroic ve Lutris'te seçilebilir."],
                ["Steam Linux Runtime", "Oyunun dağıtımdan bağımsız çalışması için kapsayıcı ortam", "Steam oyunlarının arka plandaki çalışma zamanı; genellikle görünmez."],
                ["Lutris, Heroic, Bottles", "Farklı kaynaklardan oyunları indirip uygun Wine/Proton ayarlarıyla başlatan yöneticiler", "Steam dışı oyunlar ve farklı mağazalar için kullanılır."],
                ["MangoHud, GameMode, Gamescope", "FPS ölçümü, sistem önceliği ve pencere/kompozisyon yönetimi", "Başlatma seçeneklerinde veya Bazzite/SteamOS içinde hazır gelir."]
              ],
              en: [
                ["Linux kernel and GPU driver", "Manages hardware and exposes Vulkan and OpenGL drivers", "Runs underneath everything; driver problems affect every game."],
                ["Vulkan", "Low-level graphics and compute API for modern GPUs", "The shared foundation for DXVK, VKD3D-Proton, Proton, and emulators."],
                ["DXVK", "Translates Direct3D 9/10/11 calls to Vulkan", "Determines performance for DirectX 9–11 Windows games."],
                ["VKD3D-Proton", "Translates Direct3D 12 calls to Vulkan", "Used by DirectX 12 games; DXVK does not handle DX12."],
                ["Wine", "Maps Windows APIs to POSIX/Linux equivalents and runs .exe files", "Non-DirectX Windows dependencies, launchers, audio, and input."],
                ["Proton", "Valve's integration of Wine + DXVK + VKD3D-Proton + Steam", "The Compatibility tab in a Steam game's Properties."],
                ["GE-Proton / Wine-GE", "Builds with community patches, extra media codecs, and fixes", "Selectable in ProtonUp-Qt, ProtonPlus, Heroic, and Lutris."],
                ["Steam Linux Runtime", "A container environment so games run consistently across distros", "The background runtime for Steam games; usually invisible."],
                ["Lutris, Heroic, Bottles", "Managers that install games from other sources and launch them with the right Wine/Proton settings", "Used for non-Steam games and other stores."],
                ["MangoHud, GameMode, Gamescope", "FPS monitoring, system priority, and window/compositing management", "Launch options, or included out of the box on Bazzite/SteamOS."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "En sık karıştırılan nokta, Wine'ın bir emülatör olmamasıdır. Wine, Windows'un tamamını taklit etmez; programların işletim sistemine yaptığı çağrıları Linux'un anlayacağı biçime çevirir. Bu nedenle bir oyun Wine'da “çalışıyor” görünse bile DirectX katmanı (DXVK/VKD3D), ses motoru, DRM veya anti-cheat gibi parçalardan biri eksik olduğunda durabilir. Proton ise Valve'nin oyunlar için özel olarak ayarladığı bu tarifi paketler; Steam dışı bir oyunu Proton ile çalıştırmak için Heroic, Lutris veya umu-launcher gibi araçlar gerekir.",
              en: "The most common confusion is thinking Wine is an emulator. Wine does not imitate all of Windows; it translates the operating system calls a program makes into something Linux understands. So even when a game appears to run under Wine, it can still stop if a piece such as the DirectX layer (DXVK/VKD3D), the audio engine, DRM, or anti-cheat is missing. Proton is Valve's recipe of these pieces tuned for games; running a non-Steam game with Proton requires a tool such as Heroic, Lutris, or umu-launcher."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Wine bir emülatör değil, çeviri katmanıdır",
              en: "Wine is a translation layer, not an emulator"
            },
            text: {
              tr: "Wine'ın açılımı “Wine Is Not an Emulator”dır. Windows programlarını çalıştırırken CPU talimatlarını taklit etmez, sistem çağrılarını çevirir. Bu yüzden hem yerel hıza yakındır hem de her Windows programının çalışacağı garanti değildir. Emülatörler ise (RetroArch, PCSX2, DuckStation gibi) başka bir donanımın komut setini veya oyun konsolunun mimarisini taklit eder; bu rehberde ayrı bir bölümde ele alınırlar.",
              en: "Wine stands for “Wine Is Not an Emulator.” It does not emulate CPU instructions to run Windows programs; it translates system calls. That is why it can be close to native speed yet never guarantees every Windows program will run. Emulators such as RetroArch, PCSX2, and DuckStation do emulate another console's architecture and appear in their own section of this guide."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Hata ayıklarken katmanı karıştırmayın",
              en: "Do not change several layers at once when debugging"
            },
            text: {
              tr: "Oyun açılmıyorsa önce oyunun Steam/Proton zincirinde mi (Proton sürümü, Steam Linux Runtime, başlatma seçenekleri) yoksa Wine/prefix tarafında mı (Lutris, Heroic, Bottles, winetricks) sorun olduğunu belirleyin. Aynı anda hem Proton sürümünü değiştirip hem DXVK eklemek hem de başlatma seçeneği yazarsanız hangi değişikliğin işe yaradığını veya sorunu büyüttüğünü anlayamazsınız.",
              en: "When a game does not start, first determine whether the problem sits in the Steam/Proton chain (Proton version, Steam Linux Runtime, launch options) or in the Wine/prefix layer (Lutris, Heroic, Bottles, winetricks). If you change the Proton version, add a DXVK setting, and paste launch options all at once, you cannot tell which change helped or made things worse."
            }
          }
        ]
      },
      {
        id: "system-preparation",
        icon: "monitor",
        title: {
          tr: "Oyun öncesi sistem hazırlığı: sürücüler, Vulkan, 32-bit kütüphaneler ve disk",
          en: "Pre-game system setup: drivers, Vulkan, 32-bit libraries, and storage"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun performansının büyük kısmı dağıtımdan değil, GPU sürücüsünden ve Vulkan yığınından gelir. Oyuna başlamadan önce ekran kartınızın doğru sürücüyle çalıştığını, Vulkan'ın kullanılabilir olduğunu ve Steam kütüphanenizin Linux dosya sisteminde durduğunu doğrulayın. Bu üç kontrol, ilerleyen bölümlerde “Proton sürümü çalışmıyor” sandığınız sorunların çoğunu baştan önler.",
              en: "Most gaming performance on Linux comes from the GPU driver and the Vulkan stack, not the distribution. Before starting a game, verify that your graphics card uses the right driver, that Vulkan is available, and that your Steam library lives on a Linux filesystem. These three checks prevent most of the problems you might later blame on “Proton not working.”"
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Donanım", "Kurulması gereken", "Kontrol"],
              en: ["Hardware", "What to install", "Check"]
            },
            rows: {
              tr: [
                ["AMD", "Mesa sürücüleri (amdgpu çekirdek sürücüsü ve RADV Vulkan); ekstra amdgpu-pro paketi oyun için genellikle gerekmez.", "vulkaninfo --summary çıktısında RADV ve kart adı görünmeli."],
                ["Intel", "Mesa sürücüleri (ANV Vulkan, güncel sistemlerde xe/i915); modern kartlar Mesa'da iyi desteklenir.", "vulkaninfo --summary çıktısında Intel ANV görünmeli."],
                ["NVIDIA", "Güncel NVIDIA sürücüsü (proprietary veya açık çekirdek modüllü paket); Secure Boot açıksa modül imzası/MOK gerekebilir.", "nvidia-smi çalışmalı; vulkaninfo --summary NVIDIA cihazını göstermeli."]
              ],
              en: [
                ["AMD", "Mesa drivers (amdgpu kernel driver and RADV Vulkan); the extra amdgpu-pro stack is usually unnecessary for gaming.", "vulkaninfo --summary should list RADV and your card."],
                ["Intel", "Mesa drivers (ANV Vulkan, xe/i915 on newer systems); modern cards are well supported in Mesa.", "vulkaninfo --summary should list Intel ANV."],
                ["NVIDIA", "A current NVIDIA driver (proprietary or open kernel modules); Secure Boot may require module signing/MOK.", "nvidia-smi should work and vulkaninfo --summary should show the NVIDIA device."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Debian, Ubuntu, Pardus ve Linux Mint için temel paketler",
              en: "Base packages for Debian, Ubuntu, Pardus, and Linux Mint"
            },
            text: "sudo dpkg --add-architecture i386\nsudo apt update\nsudo apt install vulkan-tools mesa-vulkan-drivers mangohud gamemode\nvulkaninfo --summary",
            note: {
              tr: "Steam'i Flatpak ile kullanacaksanız yine de Vulkan araçları ve güncel Mesa sürücüsü gerekir. Native Steam kullanacaksanız 32-bit i386 mimarisi ve ilgili 32-bit Mesa/NVIDIA paketleri de gerekir.",
              en: "Even if you use Flatpak Steam you still need Vulkan tools and a current Mesa driver. Native Steam also needs the 32-bit i386 architecture and matching 32-bit Mesa/NVIDIA packages."
            }
          },
          {
            type: "code",
            label: {
              tr: "Fedora ve Nobara için temel paketler",
              en: "Base packages for Fedora and Nobara"
            },
            text: "sudo dnf install vulkan-tools mesa-vulkan-drivers mangohud gamemode\nvulkaninfo --summary",
            note: {
              tr: "NVIDIA kullanıyorsanız RPM Fusion deposundan güncel NVIDIA sürücüsünü ve 32-bit Vulkan desteğini kurun. Nobara'da bu ayarların çoğu kutudan çıkar; yine de kontrol edin.",
              en: "On NVIDIA, install the current driver and 32-bit Vulkan support from the RPM Fusion repository. Nobara ships many of these settings out of the box, but verify them anyway."
            }
          },
          {
            type: "code",
            label: {
              tr: "Arch, CachyOS ve Arch tabanlı dağıtımlar",
              en: "Arch, CachyOS, and Arch-based distributions"
            },
            text: "sudo pacman -S --needed vulkan-tools mangohud lib32-mangohud gamemode lib32-gamemode\nsudo pacman -S --needed vulkan-radeon lib32-vulkan-radeon  # AMD\n# Intel: vulkan-intel lib32-vulkan-intel\nvulkaninfo --summary",
            note: {
              tr: "NVIDIA için nvidia-utils ve lib32-nvidia-utils paketlerini kurun. CachyOS gibi dağıtımlarda bu paketlerin çoğu kurulum sırasında seçilebilir veya CachyOS Hello üzerinden eklenebilir.",
              en: "On NVIDIA, install nvidia-utils and lib32-nvidia-utils. On distributions such as CachyOS, most of these packages can be selected during installation or added through CachyOS Hello."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "vulkaninfo --summary komutu hata vermeden GPU'nuzu listeliyor mu? Boşsa veya llvmpipe görünüyorsa yazılım render'ına düşmüşsünüz demektir; sürücüyü düzeltin.",
                en: "Does vulkaninfo --summary list your GPU without errors? If it is empty or shows llvmpipe, you have fallen back to software rendering; fix the driver."
              },
              {
                tr: "Oyun kütüphaneniz ext4, Btrfs veya XFS gibi Linux dosya sisteminde mi? NTFS bölümüne Steam kütüphanesi eklemek izin, sembolik bağlantı ve büyük/küçük harf sorunlarına yol açar.",
                en: "Does your game library sit on a Linux filesystem such as ext4, Btrfs, or XFS? Adding a Steam library on an NTFS partition causes permission, symlink, and case-sensitivity problems."
              },
              {
                tr: "Diskte oyun başına yer açın: büyük AAA oyunlar 100 GB'ı aşabilir; ayrıca shader önbelleği ve prefix'ler için ek alan bırakın.",
                en: "Leave room per game: large AAA titles can exceed 100 GB, and shader caches and prefixes need extra space too."
              },
              {
                tr: "Sisteminizi büyük ayarlardan önce anlık görüntüleyin (Btrfs snapshot veya Timeshift gibi); özellikle NVIDIA sürücüsü veya çekirdek güncellemesi sonrası geri dönmek işinizi kolaylaştırır.",
                en: "Snapshot your system before big changes (Btrfs snapshots or Timeshift); being able to roll back after an NVIDIA driver or kernel update saves the day."
              },
              {
                tr: "Güncellemeleri bekletmeyin: Mesa, Vulkan ve Proton geliştirmeleri oyun düzeltmeleriyle birlikte gelir; ancak büyük güncellemeden sonra ilk oyun testinizi not edin.",
                en: "Do not sit on updates: Mesa, Vulkan, and Proton improvements arrive with game fixes; still, note your first game test after a major update."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Oyun kütüphanesini NTFS'e kurmayın",
              en: "Do not install your game library on NTFS"
            },
            text: {
              tr: "Windows ile ortak kullandığınız NTFS diskine Steam kütüphanesi eklemek ilk bakışta pratik görünür; ancak Steam sembolik bağlantılar, çalıştırma izinleri ve büyük/küçük harfe duyarlı yollar kullanır. NTFS bağlantıları Linux izin modeliyle uyuşmadığı için oyunlar açılmaz, güncellemeler bozulur veya kütüphane kaybolur. Linux oyunlarını kendi ext4/Btrfs bölümünüzde tutun; Windows'taki oyun arşivini yalnızca veri olarak erişmek istiyorsanız ayrı bir disk kullanın.",
              en: "Adding a Steam library on an NTFS disk shared with Windows looks convenient, but Steam relies on symlinks, execute permissions, and case-sensitive paths. NTFS mappings do not match the Linux permission model, so games fail to start, updates break, or the library vanishes. Keep Linux games on their own ext4/Btrfs partition; if you only want to read a Windows game archive as data, use a separate disk."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Native Steam mi, Flatpak Steam mi?",
              en: "Native Steam or Flatpak Steam?"
            },
            text: {
              tr: "Flatpak Steam, tüm dağıtımlarda aynı çalışma zamanını kullandığı için özellikle Bazzite gibi değiştirilemez (immutable) sistemlerde ve yeni başlayanlarda daha öngörülebilirdir. Native Steam ise sisteminizdeki sürücüleri doğrudan kullanır ve bazı yardımcı araçlarla (MangoHud gibi) daha kolay entegre olur. İkisinden birini seçin, ikisini aynı anda kurup aynı kütüphaneyi paylaşmaya çalışmayın; kütüphane yolları ve izinler karışır.",
              en: "Flatpak Steam is more predictable, especially on immutable systems such as Bazzite and for newcomers, because it uses the same runtime across distributions. Native Steam uses your system drivers directly and integrates more easily with helpers such as MangoHud. Pick one; do not install both and point them at the same library, or paths and permissions will collide."
            }
          }
        ]
      },
      {
        id: "steam-and-steam-play",
        icon: "package",
        title: {
          tr: "Steam kurulumu ve Steam Play: ilk oyununuzu Linux'ta çalıştırın",
          en: "Installing Steam and enabling Steam Play: run your first game on Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Steam, Linux'ta oyun oynamanın en kolay ve en iyi desteklenen yoludur. Valve'nin Linux için hazırladığı Steam istemcisi, Steam Play aracılığıyla Windows oyunlarını Proton ile çalıştırır; Steam Deck de aynı altyapıyı kullanır. Kurulumda seçebileceğiniz iki ana yol vardır: Flatpak paketi veya dağıtımınızın kendi Steam paketi. Flatpak sürümü dağıtımdan bağımsız bir çalışma zamanı sunduğu için özellikle yeni başlayanlara ve Bazzite gibi imaja dayalı sistemlere önerilir.",
              en: "Steam is the easiest and best-supported way to play games on Linux. Valve's Linux client runs Windows games through Proton via Steam Play, and the Steam Deck uses the same stack. You have two main installation paths: the Flatpak package or your distribution's native Steam package. Flatpak offers a distribution-independent runtime, which makes it especially good for newcomers and image-based systems such as Bazzite."
            }
          },
          {
            type: "code",
            label: {
              tr: "Flatpak ile Steam kurulumu (çoğu dağıtımda önerilen)",
              en: "Install Steam with Flatpak (recommended on most distributions)"
            },
            text: "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo\nflatpak install flathub com.valvesoftware.Steam\nflatpak run com.valvesoftware.Steam",
            note: {
              tr: "Flatpak kurulu değilse önce dağıtımınızın paket yöneticisinden flatpak paketini kurun (örneğin Debian/Ubuntu/Pardus için sudo apt install flatpak, Fedora için sudo dnf install flatpak, Arch için sudo pacman -S flatpak). Kurulumdan sonra oturumu kapatıp açmanız gerekebilir.",
              en: "If Flatpak is not installed, first install it with your package manager (for example sudo apt install flatpak on Debian/Ubuntu/Pardus, sudo dnf install flatpak on Fedora, sudo pacman -S flatpak on Arch). You may need to log out and back in after installing it."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Dağıtım", "Native Steam notu", "Öneri"],
              en: ["Distribution", "Native Steam note", "Recommendation"]
            },
            rows: {
              tr: [
                ["Debian, Pardus, Linux Mint", "non-free/multiverse deposundan steam-installer paketi; 32-bit mimari eklenmelidir.", "Flatpak ile başlamak daha kolay olabilir."],
                ["Ubuntu", "steam-installer veya Valve'nin resmî .deb paketi; Snap sürümü ek kısıtlamalar getirebilir.", "Flatpak veya resmî .deb tercih edin."],
                ["Fedora", "RPM Fusion nonfree deposundan steam paketi; RPM Fusion'ı etkinleştirmek gerekir.", "Fedora'da native veya Flatpak ikisi de yaygındır."],
                ["Arch, CachyOS, EndeavourOS", "multilib deposundan steam ve lib32 paketleri; /etc/pacman.conf içinde multilib açık olmalı.", "Deneyimli kullanıcılar native Steam'i tercih edebilir."],
                ["Bazzite, SteamOS", "Steam sistem imajına dahil gelir, ek kurulum gerekmez.", "Flatpak Steam kurmayın; sistemdekini kullanın."],
                ["Nobara", "Steam ve oyun araçları büyük ölçüde hazır gelir.", "Kutudan çıkan Steam'i veya Flatpak'i kullanabilirsiniz."]
              ],
              en: [
                ["Debian, Pardus, Linux Mint", "steam-installer from the non-free/multiverse repository; add the 32-bit architecture first.", "Starting with Flatpak may be easier."],
                ["Ubuntu", "steam-installer or Valve's official .deb; the Snap edition can add extra restrictions.", "Prefer Flatpak or the official .deb."],
                ["Fedora", "steam from the RPM Fusion nonfree repository after enabling RPM Fusion.", "Both native and Flatpak are common on Fedora."],
                ["Arch, CachyOS, EndeavourOS", "steam and lib32 packages from the multilib repository; multilib must be enabled in /etc/pacman.conf.", "Experienced users can choose native Steam."],
                ["Bazzite, SteamOS", "Steam ships in the system image; no extra install needed.", "Do not install Flatpak Steam; use the included one."],
                ["Nobara", "Steam and gaming tools are mostly preinstalled.", "Use the bundled Steam or Flatpak."]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Steam'i açın, hesabınıza giriş yapın ve Steam Guard'ı etkinleştirin. Oyun kütüphanenizi Linux dosya sistemindeki bir klasöre (örneğin ~/Oyunlar veya ayrı bir ext4 bölümü) ekleyin; NTFS kullanmayın.",
                en: "Open Steam, sign in, and enable Steam Guard. Add your game library to a folder on a Linux filesystem (for example ~/Games or a separate ext4 partition); do not use NTFS."
              },
              {
                tr: "Ayarlar → Uyumluluk (Settings → Compatibility) bölümüne gidin. “Desteklenen başlıklar için Steam Play'i etkinleştir” seçeneği açık olmalı; ikinci seçenek olan “Diğer tüm başlıklar için Steam Play'i etkinleştir” seçeneğini de açın ve varsayılan araç olarak Proton 11.0-3 gibi güncel bir stable sürümü seçin.",
                en: "Go to Settings → Compatibility. Keep “Enable Steam Play for supported titles” on; also enable “Enable Steam Play for all other titles” and pick a current stable tool such as Proton 11.0-3 as the default."
              },
              {
                tr: "Oyunu yükleyin ve ilk başlatmada Vulkan gölgelendiricilerinin işlenmesini bekleyin. İlk açılışta birkaç dakika süren bu işlem normaldir; sonraki açılışlar hızlanır. Gölgelendirici ön önbelleğe almayı Ayarlar → İndirilenler bölümünden açık tutabilirsiniz.",
                en: "Install the game and let Vulkan shaders finish processing on the first launch. A few minutes on first start is normal; later launches are faster. You can keep shader pre-caching enabled under Settings → Downloads."
              },
              {
                tr: "Oyun açılmazsa kütüphanede oyuna sağ tıklayıp Özellikler → Uyumluluk bölümünden o oyuna özel farklı bir Proton sürümü zorlayın. Değiştirdiğiniz sürümü not edin; sorun çözülürse diğer oyunları etkilemeden kalır.",
                en: "If a game does not start, right-click it in the library, open Properties → Compatibility, and force a different Proton version for that game only. Note which version you picked; if it fixes the game, other titles remain unaffected."
              },
              {
                tr: "Oyun açılmadan önce ProtonDB'de son raporlara ve önerilen başlatma seçeneklerine bakın; çevrimiçi oyunlarda anti-cheat durumunu ayrıca kontrol edin.",
                en: "Before launching, check recent ProtonDB reports and suggested launch options; for online games, verify anti-cheat status separately."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Steam'de ne nerede?", "Türkçe arayüz", "İngilizce arayüz"],
              en: ["Where is it in Steam?", "Turkish UI", "English UI"]
            },
            rows: {
              tr: [
                ["Genel Steam Play ayarı", "Ayarlar → Uyumluluk", "Settings → Compatibility"],
                ["Oyun başına Proton sürümü", "Kütüphane → sağ tık → Özellikler → Uyumluluk", "Library → right-click → Properties → Compatibility"],
                ["Gölgelendirici önbelleği", "Ayarlar → İndirilenler → Gölgelendirici Ön Önbelleğe Alma", "Settings → Downloads → Shader Pre-Caching"],
                ["Başlatma seçenekleri", "Özellikler → Genel → Başlatma Seçenekleri", "Properties → General → Launch Options"],
                ["Kütüphane klasörleri", "Ayarlar → Depolama", "Settings → Storage"],
                ["Oyun dosyalarını doğrulama", "Özellikler → Kurulu Dosyalar → Oyun Dosyalarının Bütünlüğünü Doğrula", "Properties → Installed Files → Verify Integrity of Game Files"]
              ],
              en: [
                ["Global Steam Play setting", "Ayarlar → Uyumluluk", "Settings → Compatibility"],
                ["Per-game Proton version", "Kütüphane → sağ tık → Özellikler → Uyumluluk", "Library → right-click → Properties → Compatibility"],
                ["Shader cache", "Ayarlar → İndirilenler → Gölgelendirici Ön Önbelleğe Alma", "Settings → Downloads → Shader Pre-Caching"],
                ["Launch options", "Özellikler → Genel → Başlatma Seçenekleri", "Properties → General → Launch Options"],
                ["Library folders", "Ayarlar → Depolama", "Settings → Storage"],
                ["Verify game files", "Özellikler → Kurulu Dosyalar → Oyun Dosyalarının Bütünlüğünü Doğrula", "Properties → Installed Files → Verify Integrity of Game Files"]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Steam dışı .exe'yi Steam'e eklemek her zaman iyi fikir değildir",
              en: "Adding a non-Steam .exe to Steam is not always a good idea"
            },
            text: {
              tr: "Steam'in “Kitaplığa Steam Dışı Oyun Ekle” özelliği yalnızca bir kısayol oluşturur; oyunun kendi prefix'ini, bağımlılıklarını veya Wine sürümünü sizin için hazırlamaz. Steam dışı bir .exe'yi Steam üzerinden Proton ile çalıştırmak mümkündür ama başlatma seçenekleri ve prefix yönetimiyle uğraşmanız gerekir. Steam dışı oyunlar için Heroic, Lutris veya Bottles kullanmak çok daha az sürpriz üretir.",
              en: "Steam's “Add a Non-Steam Game” feature only creates a shortcut; it does not prepare the game's own prefix, dependencies, or Wine version. Running a non-Steam .exe through Steam with Proton is possible, but you must handle launch options and prefix management yourself. Heroic, Lutris, or Bottles produce far fewer surprises for non-Steam games."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Steam Client Beta'yı gereksiz yere açmayın",
              en: "Do not enable the Steam Client Beta without a reason"
            },
            text: {
              tr: "Steam'in beta istemcisi yeni düzeltmeleri erken getirir ama bazı güncellemelerde regresyon da yaşatabilir. Kararlı istemci çoğu oyuncu için yeterlidir. Beta'ya yalnızca belirli bir sorun için çözüm yazıyorsa geçin ve sorun çözülünce kararlı sürüme dönmeyi düşünün. Proton sürümlerini ise istemci beta ayarından bağımsız olarak oyun başına değiştirebilirsiniz.",
              en: "The Steam client beta brings fixes early but can also introduce regressions. The stable client is enough for most players. Join the beta only when release notes or a guide specifically recommend it for a problem, and consider returning to stable once it is fixed. Proton versions can be changed per game independently of the client beta setting."
            }
          }
        ]
      },
      {
        id: "proton-versions",
        icon: "layers",
        title: {
          tr: "Proton sürümleri: Stable, Experimental, Hotfix ve GE-Proton ne zaman seçilmeli?",
          en: "Proton versions: when to choose Stable, Experimental, Hotfix, or GE-Proton"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Steam'deki Proton listesi ilk bakışta kalabalık görünür: numaralı kararlı sürümler, Proton Experimental, Proton Hotfix ve topluluk tarafından üretilen GE-Proton. Doğru strateji çok basittir: önce varsayılan kararlı sürümü deneyin, sorun varsa oyun başına tek bir alternatif seçin ve hangi sürümü neden seçtiğinizi not edin. Sürüm numaraları hızla değişir; aşağıdaki tablo Aralık 2026 başındaki durumu özetler, kesin güncel sürümü ilgili projenin sürüm sayfasından veya Steam arayüzünden doğrulayın.",
              en: "The Proton list in Steam looks crowded at first: numbered stable builds, Proton Experimental, Proton Hotfix, and the community-made GE-Proton. The right strategy is simple: try the default stable build first, then pick one alternative per game if needed, and note which version you chose and why. Version numbers change quickly; the table below reflects early December 2026, so confirm the exact current build on the project's releases page or in Steam."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç / sürüm", "Aralık 2026 durumu", "Ne zaman kullanılır?"],
              en: ["Tool / version", "Status in December 2026", "When to use it"]
            },
            rows: {
              tr: [
                ["Proton 11.0-3", "Valve kararlı sürümü (24 Kasım 2026); Steam'de varsayılan öneri.", "İlk deneme. Yeni oyunların ve güncel bağımlılıkların çoğu burada çalışır."],
                ["Proton 10.0-4", "Önceki kararlı dal (26 Ocak 2026).", "Proton 11'de gerileme yaşayan eski bir oyun veya eski bağımlılık için."],
                ["Proton Experimental", "Sürekli güncellenen deneysel dal.", "Yeni çıkan bir düzeltme kararlı sürüme henüz gelmediyse; oyun bazlı deneyin."],
                ["Proton Hotfix", "Valve'nin acil oyun düzeltmeleri dalı.", "Belirli bir oyunda kararlı sürümde bilinen bir hata varsa; sürüm notlarına bakın."],
                ["GE-Proton 11-19", "GloriousEggroll topluluk sürümü (14 Aralık 2026).", "Kararlı Proton'da açılmayan oyunlar, ek medya kodekleri, launcher'lar ve mod senaryoları."],
                ["Wine 11.0", "WineHQ kararlı sürümü (13 Ocak 2026); yıllık kararlı dal.", "Steam dışı oyunlarda, Lutris/Heroic/Bottles runner'ı veya doğrudan test için; Steam Proton'un yerine geçmez."],
                ["Lutris 0.5.23", "Kararlı sürüm (26 Kasım 2026).", "Steam dışı oyunların kurulum scriptleri ve Wine/Proton runner yönetimi."],
                ["Heroic 2.22.4", "Kararlı sürüm (15 Ekim 2026); 3.0.0 beta ayrı kanal.", "Epic Games, GOG ve Amazon oyunları."],
                ["ProtonUp-Qt 2.16.0 / ProtonPlus 0.6.10", "GE-Proton ve Wine-GE indirme araçları (Ekim/Aralık 2026).", "GE-Proton'u tek tıkla indirip Steam/Lutris/Heroic'e tanıtmak için."]
              ],
              en: [
                ["Proton 11.0-3", "Valve stable release (24 November 2026); Steam's default recommendation.", "First try. Most modern games and dependencies work here."],
                ["Proton 10.0-4", "Previous stable branch (26 January 2026).", "For an older game or dependency that regressed on Proton 11."],
                ["Proton Experimental", "Continuously updated experimental branch.", "When a new fix has not reached stable yet; test it per game."],
                ["Proton Hotfix", "Valve's urgent game-fix branch.", "For a specific title with a known issue on stable; read the release notes."],
                ["GE-Proton 11-19", "GloriousEggroll community build (14 December 2026).", "Games that fail on stable Proton, extra media codecs, launchers, and modding scenarios."],
                ["Wine 11.0", "WineHQ stable release (13 January 2026); annual stable branch.", "For non-Steam games as a Lutris/Heroic/Bottles runner or direct testing; it does not replace Steam Proton."],
                ["Lutris 0.5.23", "Stable release (26 November 2026).", "Non-Steam install scripts and Wine/Proton runner management."],
                ["Heroic 2.22.4", "Stable release (15 October 2026); 3.0.0 beta on a separate channel.", "Epic Games, GOG, and Amazon games."],
                ["ProtonUp-Qt 2.16.0 / ProtonPlus 0.6.10", "GE-Proton and Wine-GE download tools (October/December 2026).", "Downloading GE-Proton in one click and making it available to Steam/Lutris/Heroic."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "GE-Proton yöneticilerini Flatpak ile kurun (birini seçmeniz yeterli)",
              en: "Install GE-Proton managers via Flatpak (pick one)"
            },
            text: "flatpak install flathub net.davidotek.pupgui2\n# veya ProtonPlus:\nflatpak install flathub com.vysp3r.ProtonPlus",
            note: {
              tr: "ProtonUp-Qt ve ProtonPlus, GE-Proton, Wine-GE, Lutris-GE ve benzeri topluluk çalıştırıcılarını indirip doğru klasörlere yerleştirir. Tarayıcıdan rastgele Proton arşivi indirip elle kopyalamak yerine bu araçları kullanın; böylece sürümleri güncel tutmak ve gereksizlerini silmek kolaylaşır.",
              en: "ProtonUp-Qt and ProtonPlus download GE-Proton, Wine-GE, Lutris-GE, and similar community runners and place them in the right folders. Use these tools instead of downloading random Proton archives in a browser; keeping builds updated and removing unneeded ones becomes much easier."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "ProtonUp-Qt'yi açın, “Add version” düğmesine basın ve uyumluluk aracı olarak GE-Proton'u seçin. Listedeki en güncel kararlı sürümü (örneğin GE-Proton11-19) indirin; beta veya sürüm adayı etiketli olanları mecbur kalmadıkça seçmeyin.",
                en: "Open ProtonUp-Qt, click “Add version,” and choose GE-Proton as the compatibility tool. Download the latest stable build in the list (for example GE-Proton11-19); avoid beta or release-candidate tags unless necessary."
              },
              {
                tr: "Steam'i tamamen kapatıp yeniden açın. GE-Proton, oyunun Özellikler → Uyumluluk bölümündeki listede görünmelidir. Görünmüyorsa ProtonUp-Qt'nin Steam klasörünü doğru tanıdığından emin olun; Flatpak Steam kullanıyorsanız araçta Flatpak Steam seçeneğini işaretlemeniz gerekebilir.",
                en: "Close Steam completely and reopen it. GE-Proton should appear in the game's Properties → Compatibility list. If it does not, verify that ProtonUp-Qt detected the correct Steam folder; with Flatpak Steam you may need to tick the Flatpak Steam option in the tool."
              },
              {
                tr: "GE-Proton'u global varsayılan yapmak yerine yalnızca gereken oyunda seçin. Böylece bir oyundaki düzeltme başka bir oyunda yeni sorun çıkarmaz ve sorun giderme daha kontrollü ilerler.",
                en: "Instead of making GE-Proton the global default, select it only for the game that needs it. A fix for one title then cannot introduce issues elsewhere, and troubleshooting stays controlled."
              },
              {
                tr: "Heroic ve Lutris de kendi Wine yöneticilerinden GE-Proton/Wine-GE indirebilir. Steam'de kullandığınız sürümle aynı olması gerekmez; her aracın runner ayarını ayrı düşünün.",
                en: "Heroic and Lutris can also download GE-Proton/Wine-GE from their own wine managers. They do not need to match the version used in Steam; treat each tool's runner setting separately."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Sorun veya durum", "İlk deneme", "Sonraki adım"],
              en: ["Symptom or situation", "First try", "Next step"]
            },
            rows: {
              tr: [
                ["Yeni oyun kararlı Proton'da açılmıyor", "Proton Experimental veya GE-Proton", "ProtonDB'de aynı oyun için güncel raporları ve başlatma seçeneklerini kontrol edin."],
                ["Ara sahneler siyah, ses var görüntü yok", "GE-Proton (medya kodekleri içerir)", "Oyun içi tam ekran yerine sınırlandırılmış pencere deneyin; gerekirse eski Proton dalına dönün."],
                ["Oyun başlatıcı (launcher) açılmıyor", "GE-Proton veya Wine-GE (Heroic/Lutris üzerinden)", "Launcher'ı ayrı bir prefix'te test edin; log dosyasına bakın."],
                ["Eski DirectX 9 oyunu bozuk görünüyor", "GE-Proton", "DXVK ayarlarını varsayılanda bırakın; yamalı veya 32-bit DLL karıştırmayın."],
                ["Anti-cheat hatası", "Hiçbir Proton sürümü çözmez", "Dual boot/Windows kullanın; bypass araçlarını denemeyin."],
                ["Bir güncellemeden sonra oyun bozuldu", "Önceki Proton sürümüne dönün", "Hata kaydını Proton GitHub'da bildirin; geçici çözüm için ProtonDB'ye bakın."]
              ],
              en: [
                ["A new game does not launch on stable Proton", "Proton Experimental or GE-Proton", "Check recent ProtonDB reports and launch options for the game."],
                ["Cutscenes are black but audio plays", "GE-Proton (includes media codecs)", "Try borderless/windowed mode; if needed, fall back to an older Proton branch."],
                ["A game launcher does not open", "GE-Proton or Wine-GE via Heroic/Lutris", "Test the launcher in its own prefix and inspect the log."],
                ["An old DirectX 9 game renders badly", "GE-Proton", "Keep DXVK defaults; do not mix patched or 32-bit DLLs."],
                ["Anti-cheat error", "No Proton version fixes it", "Use Windows or dual boot; do not try bypass tools."],
                ["A game broke after an update", "Switch back to the previous Proton version", "Report the regression on Proton GitHub; check ProtonDB for workarounds."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "ProtonDB'yi doğru okumak da bu işin parçasıdır. Bir oyunun sayfasında Platinum ve Gold raporları çoğunlukla sorunsuz çalıştığını, Silver ve Bronze ise oynanabildiğini ama küçük hatalar veya ayar gerektirebileceğini gösterir. Raporların tarihine, kullanılan Proton sürümüne, ekran kartına ve dağıtıma dikkat edin; aylar önce yazılmış bir “çalışıyor” notu bugünkü sürümlerde geçerli olmayabilir. Kullanıcıların paylaştığı başlatma seçeneklerini körü körüne kopyalamak yerine ne işe yaradığını okuyun.",
              en: "Reading ProtonDB properly is part of the job too. Platinum and Gold reports usually mean a game runs well, while Silver and Bronze indicate it is playable with minor issues or tweaks. Pay attention to the date, Proton build, GPU, and distro in each report; a “works” note from months ago may not hold on today's builds. Read what user-posted launch options do instead of copying them blindly."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Kararlı sürümde kalın, deneyleri tek oyuna indirin",
              en: "Stay on stable and confine experiments to one game"
            },
            text: {
              tr: "Proton 11.0-3 gibi kararlı bir sürüm çoğu oyun için en iyi başlangıçtır; Valve oyunları bu dalda test eder ve düzeltmeleri buraya taşır. Experimental veya GE-Proton'u yalnızca belirli bir oyun için gerektiğinde kullanın. Her sorunda önce farklı Proton sürümleri arasında zıplamak yerine sürücüyü, oyun dosyalarını ve ProtonDB notlarını kontrol edin.",
              en: "A stable build such as Proton 11.0-3 is the best start for most games; Valve tests titles on this branch and promotes fixes to it. Use Experimental or GE-Proton only when a specific game needs it. When something breaks, check the driver, game files, and ProtonDB notes before jumping between Proton versions."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Proton'u rastgele sitelerden indirmeyin",
              en: "Do not download Proton from random sites"
            },
            text: {
              tr: "Proton Valve'nin Steam istemcisiyle gelir; GE-Proton ve Wine-GE gibi topluluk sürümlerini yalnızca resmi GitHub sürümlerinden veya ProtonUp-Qt, ProtonPlus, Lutris, Heroic gibi güvenilir araçlar üzerinden indirin. Forumlarda paylaşılan “hızlandırılmış Proton” arşivleri zararlı yazılım içerebilir veya oyun hesaplarınızı riske atabilir. Sürüm notlarını okumak, yeni bir sürümün sizin oyununuzu bozup bozmadığını anlamanın en hızlı yoludur.",
              en: "Valve's Proton arrives with the Steam client; download community builds such as GE-Proton and Wine-GE only from official GitHub releases or trusted tools like ProtonUp-Qt, ProtonPlus, Lutris, and Heroic. “Accelerated Proton” archives shared on forums can contain malware or put your game accounts at risk. Reading release notes is the fastest way to know whether a new build might break your game."
            }
          }
        ]
      },
      {
        id: "proton-settings-and-protontricks",
        icon: "zap",
        title: {
          tr: "Proton başlatma seçenekleri, prefix yönetimi ve Protontricks",
          en: "Proton launch options, prefix management, and Protontricks"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Başlatma seçenekleri, Steam'in oyunu başlatmadan önce çalıştırdığı komut ve ortam değişkenleridir. Özellik soldaki ortam değişkenleri veya sarmalayıcı komutlar, en sağda ise Steam'in oyun komutuyla değiştirdiği %command% yer tutucusu bulunur. Temiz bir başlangıç için hiçbir şey yazmadan test edin; yalnızca belirli bir ihtiyaç varsa tek bir seçenek ekleyin. Eski rehberlerden kopyalanan uzun başlatma seçenekleri çoğu zaman gereksizdir, hatta performansı düşürür veya oyunu bozar.",
              en: "Launch options are environment variables and wrapper commands Steam runs before starting a game. Environment variables sit on the left, wrapper commands in between, and the %command% placeholder at the right is replaced by Steam's game command. Start clean, with nothing at all, and add one option only when you have a specific need. Long launch-option strings copied from old guides are often unnecessary and can even hurt performance or break a game."
            }
          },
          {
            type: "code",
            label: {
              tr: "GameMode ve MangoHud'u birlikte başlatma",
              en: "Starting GameMode and MangoHud together"
            },
            text: "gamemoderun mangohud %command%",
            note: {
              tr: "gamemoderun sistemin oyun sırasında performans moduna geçmesini ister; mangohud ise FPS, kare süresi, GPU/CPU kullanımı gibi değerleri ekranda gösterir. İkisi de sistemde kurulu olmalıdır; Flatpak Steam kullanıyorsanız MangoHud'un Flatpak tarafındaki katman desteğini kontrol edin.",
              en: "gamemoderun asks the system to switch to performance mode while gaming; mangohud shows values such as FPS, frame time, and GPU/CPU load on screen. Both must be installed; with Flatpak Steam, verify that the Flatpak-side MangoHud layer is available."
            }
          },
          {
            type: "code",
            label: {
              tr: "Proton günlüğü açma (yalnızca sorun giderme sırasında)",
              en: "Enabling the Proton log (only while troubleshooting)"
            },
            text: "PROTON_LOG=1 %command%",
            note: {
              tr: "Oyunu bir kez açıp kapatın; ardından ev dizininde steam.log dosyasını inceleyin. Flatpak Steam'de günlük, uygulamanın kendi ev dizininde (~/.var/app/com.valvesoftware.Steam/steam.log) oluşur. Sorun çözülünce bu seçeneği kaldırın; sürekli açık bırakmak gereksiz disk yazımına yol açar.",
              en: "Start and close the game once, then inspect steam.log in your home directory. With Flatpak Steam the log appears inside the app's home (~/.var/app/com.valvesoftware.Steam/steam.log). Remove the option once the issue is solved; leaving it on causes needless disk writes."
            }
          },
          {
            type: "code",
            label: {
              tr: "DXVK tanılama katmanı ve Gamescope örneği",
              en: "DXVK diagnostic overlay and a Gamescope example"
            },
            text: "DXVK_HUD=fps,frametime,gpuload %command%\n# Gamescope ile belirli çözünürlük ve yenileme hızı:\ngamescope -W 2560 -H 1440 -r 165 -f -- %command%",
            note: {
              tr: "DXVK_HUD yalnızca tanılama içindir; FPS ve kare süresi ölçtükten sonra kapatın. Gamescope örneğindeki 2560, 1440 ve 165 değerlerini kendi ekranınıza göre değiştirin; -f tam ekran içindir. Her iki seçeneği aynı anda yazmak yerine ayrı ayrı test edin.",
              en: "DXVK_HUD is for diagnostics only; turn it off after measuring FPS and frame time. Replace 2560, 1440, and 165 in the Gamescope example with your display's values; -f means fullscreen. Test each option separately instead of stacking both at once."
            }
          },
          {
            type: "p",
            text: {
              tr: "Proton her Steam oyunu için ayrı bir Windows prefix'i (ön ek) oluşturur. Prefix, sahte bir C: sürücüsü, kayıt defteri ve oyunun Windows tarafındaki ayarlarını içerir. Yerel Steam'de bu klasörler ~/.local/share/Steam/steamapps/compatdata/<APPID>/pfx altındadır; Flatpak Steam'de aynı yol ~/.var/app/com.valvesoftware.Steam/.local/share/Steam/... altındadır. Oyunun Steam mağaza sayfası adresindeki sayı APPID'dir. Kayıt dosyalarınız bulut desteği yoksa bu prefix'in içinde, örneğin drive_c/users/steamuser/Documents altında olabilir.",
              en: "Proton creates a separate Windows prefix for each Steam game. A prefix holds a fake C: drive, the registry, and the game's Windows-side settings. On native Steam these folders live under ~/.local/share/Steam/steamapps/compatdata/<APPID>/pfx; on Flatpak Steam the same path sits under ~/.var/app/com.valvesoftware.Steam/.local/share/Steam/.... The number in the game's Steam store URL is the APPID. Without cloud saves, your saves may sit inside that prefix, for example under drive_c/users/steamuser/Documents."
            }
          },
          {
            type: "code",
            label: {
              tr: "Protontricks kurulumu ve kullanımı",
              en: "Installing and using Protontricks"
            },
            text: "flatpak install flathub com.github.Matoking.protontricks\nprotontricks -l\nprotontricks <APPID> vcrun2022 corefonts\nprotontricks --gui",
            note: {
              tr: "Protontricks, belirli bir Steam oyununun prefix'ine winetricks bileşenleri kurar (Visual C++ çalışma zamanları, yazı tipleri, .NET gibi). Önce -l ile oyunun APPID'sini doğrulayın. Flatpak Protontricks'in Steam klasörünü görememesi durumunda native sürümü kullanın veya Flatpak'a Steam dizini için erişim izni verin.",
              en: "Protontricks installs winetricks components (Visual C++ runtimes, fonts, .NET, etc.) into a specific Steam game's prefix. Use -l first to confirm the game's APPID. If Flatpak Protontricks cannot see your Steam folder, use the native package or grant the Flatpak access to the Steam directory."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Bozulan bir prefix'i sıfırlamak için önce Steam'i kapatın. Oyunun kayıtlarını ve ayarlarını yedekleyin; ardından compatdata/<APPID> klasörünü silmek yerine adını değiştirin (örneğin sonuna .bak ekleyin).",
                en: "To reset a broken prefix, close Steam first. Back up the game's saves and settings, then rename the compatdata/<APPID> folder instead of deleting it (for example add a .bak suffix)."
              },
              {
                tr: "Steam'i açıp oyun dosyalarını doğrulayın ve oyunu yeniden başlatın. Steam gerekli prefix'i ve çalışma zamanlarını baştan oluşturur. Yeni prefix çalışırsa eski klasörü bir süre sonra silebilirsiniz.",
                en: "Reopen Steam, verify the game files, and launch the game. Steam recreates the prefix and required runtimes from scratch. Once the new prefix works, you can delete the old folder after a while."
              },
              {
                tr: "Prefix'i silmek yerine yalnızca bir DLL veya ayar bozulduysa Protontricks ile bileşeni kaldırıp yeniden kurmayı deneyin; ancak çoğu durumda temiz prefix oluşturmak daha hızlıdır.",
                en: "If only a DLL or setting is corrupted, try uninstalling and reinstalling the component with Protontricks; in most cases, though, creating a fresh prefix is faster."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Başlatma seçeneği yağmuru yapmayın",
              en: "Do not pile on launch options"
            },
            text: {
              tr: "Eski forumlarda önerilen PROTON_USE_WINED3D=1, eski DXVK bayrakları veya rastgele LD_PRELOAD satırları güncel Proton sürümlerinde ya gereksizdir ya da performansı belirgin biçimde düşürür. Özellikle çevrimiçi oyunlarda ekran kartı sürücüsüne müdahale eden veya oyun sürecine DLL enjekte eden yöntemlerden uzak durun; bu tür müdahaleler anti-cheat tarafından yasaklama sebebi sayılabilir. Bir seçeneği eklediğinizde ne yaptığını bilin ve sonucu ölçün.",
              en: "Old forum suggestions such as PROTON_USE_WINED3D=1, outdated DXVK flags, or random LD_PRELOAD lines are either unnecessary on current Proton builds or noticeably slower. In online games especially, stay away from methods that hook GPU drivers or inject DLLs into the game process; such changes can be treated as bannable by anti-cheat. Know what an option does before adding it, and measure the result."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Günlük okumaya ilk hatadan başlayın",
              en: "Read the log from the first error"
            },
            text: {
              tr: "Proton günlüklerinde çok sayıda fixme satırı görürsünüz; bunların çoğu zararsızdır. Oyunun neden kapanmadan önce durduğunu anlamak için ilk err: satırına ve hemen ardından gelen birkaç satıra odaklanın. Eksik bir DLL, Vulkan cihazı bulunamadı hatası, disk alanı yetersizliği veya bir launcher'ın indirme hatası gibi ipuçları buradan çıkar. Log paylaşırken kullanıcı adı gibi kişisel bilgileri gizleyin.",
              en: "Proton logs contain many fixme lines; most are harmless. To understand why a game stopped before closing, focus on the first err: line and the few lines that follow. Clues such as a missing DLL, a Vulkan device not found error, low disk space, or a launcher download failure usually appear there. Redact personal details such as usernames before sharing a log."
            }
          }
        ]
      },
      {
        id: "wine-basics",
        icon: "box",
        title: {
          tr: "Wine: Windows oyunlarının çekirdeği, prefix'ler, winetricks ve Bottles",
          en: "Wine: the core of Windows gaming, prefixes, winetricks, and Bottles"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Wine, Windows uygulamalarını Linux'ta çalıştıran açık kaynak uyumluluk katmanıdır ve Proton dahil neredeyse tüm Windows oyun araçlarının temelinde yatar. Wine 11.0 kararlı sürümü 13 Ocak 2026'da yayımlandı; her yıl bir kararlı sürüm, aralarda ise sürekli geliştirme sürümleri çıkar. Dağıtımların paket depolarındaki wine genellikle biraz eski olabilir; oyun için Lutris, Heroic veya Bottles'ın yönettiği Wine-GE veya Proton tabanlı çalıştırıcılar daha güncel düzeltmeler içerir. Doğrudan wine komutu ise küçük bir .exe denemek, bir hatayı izole etmek veya ileri düzey kurcalama yapmak için değerlidir.",
              en: "Wine is the open-source compatibility layer that runs Windows applications on Linux and underlies nearly every Windows gaming tool, Proton included. Wine 11.0 stable arrived on 13 January 2026; a stable release comes each year with development builds in between. Distro repositories often ship a slightly older wine; for gaming, Wine-GE or Proton-based runners managed by Lutris, Heroic, or Bottles carry fresher fixes. Plain wine commands are still valuable for trying a small .exe, isolating a bug, or advanced tinkering."
            }
          },
          {
            type: "p",
            text: {
              tr: "Wine'ın en önemli kavramı prefix'tir (WINE ön eki). Her prefix kendi sahte C: sürücüsüne, kayıt defterine, Windows sürüm ayarına ve DLL'lerine sahiptir; bu da bir oyunun ayarlarını diğerinden yalıtmanızı sağlar. Varsayılan prefix ~/.wine'dır ama oyunlar için ayrı prefix kullanmak neredeyse zorunludur. Örneğin Lutris her oyun için ~/Games altında bir klasör, Bottles her şişe için kendi dizinini oluşturur. Bir prefix'e kurulan Visual C++ çalışma zamanı, .NET sürümü veya d3dx düzeltmesi diğer oyunları etkilemez; bu hem hata ayıklamayı hem de temiz kaldırmayı kolaylaştırır.",
              en: "Wine's most important concept is the prefix. Each prefix has its own fake C: drive, registry, Windows version setting, and DLLs, letting you isolate one game's configuration from another. The default prefix is ~/.wine, but separate prefixes per game are nearly mandatory. Lutris creates a folder under ~/Games per game, and Bottles creates its own directory per bottle. A Visual C++ runtime, .NET version, or d3dx fix installed into one prefix does not affect other games, which simplifies both debugging and clean removal."
            }
          },
          {
            type: "code",
            label: {
              tr: "İzole bir Wine prefix'i oluşturup küçük bir kurulum çalıştırma",
              en: "Creating an isolated Wine prefix and running a small installer"
            },
            text: "export WINEPREFIX=\"$HOME/Games/prefixes/eski-oyun\"\nexport WINEARCH=win64\nwineboot -u\nwinetricks -q corefonts vcrun2022\nwine setup.exe",
            note: {
              tr: "Bu komutları tek bir terminal oturumunda çalıştırın; WINEPREFIX ve WINEARCH yalnızca o terminali etkiler. WINEARCH yalnızca prefix ilk kez oluşturulurken belirlenir; sonradan değiştirmek prefix'i bozar. winetricks bileşenleri internetten indirir; yalnızca güvenilir kaynaktan indirdiğiniz setup.exe dosyalarını çalıştırın.",
              en: "Run these commands in one terminal session; WINEPREFIX and WINEARCH only affect that terminal. WINEARCH is fixed when the prefix is first created; changing it later corrupts the prefix. winetricks components download from the internet; only run setup.exe files you obtained from a trusted source."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["winetricks bileşeni", "Ne işe yarar?", "Dikkat"],
              en: ["winetricks component", "What it does", "Caution"]
            },
            rows: {
              tr: [
                ["vcrun2015 / vcrun2019 / vcrun2022", "Visual C++ çalışma zamanı kütüphaneleri; birçok oyun ve launcher bunlara ihtiyaç duyar.", "Oyunun istediği sürümü seçin; hepsini üst üste kurmak yerine gerekeni kurun."],
                ["dotnet48 ve türevleri", ".NET Framework uygulamaları için; bazı launcher'lar ve araçlar ister.", "Büyük indirme yapar, bazı prefix'lerde çakışabilir; oyunun gerçekten ihtiyacı var mı bakın."],
                ["corefonts / font bileşenleri", "Microsoft yazı tipleri; launcher ve arayüzlerde metin bozulmalarını düzeltir.", "Lisans notlarını dikkate alın; oyun içi font sorunu için genellikle zararsızdır."],
                ["d3dx9 ve eski DirectX bileşenleri", "DirectX 9 dönemi D3DX yardımcı kütüphaneleri; eski oyunlarda eksik DLL hatalarını çözer.", "DXVK'nın yerine geçmez; yalnızca eski oyun gerçekten D3DX kütüphanesi arıyorsa kurun."],
                ["xact / faudio bileşenleri", "Eski oyunların ses kütüphaneleri (XAudio2 gibi) için.", "Ses sorununda önce sistem sesinizi ve Proton sürümünü kontrol edin."],
                ["win10 / win11 ayarı", "Prefix'in bildirdiği Windows sürümünü değiştirir.", "Bazı eski oyunlar Windows 7 veya XP ister; oyun ayarına göre seçin."]
              ],
              en: [
                ["vcrun2015 / vcrun2019 / vcrun2022", "Visual C++ runtime libraries used by many games and launchers.", "Install the version the game needs; do not stack all of them unnecessarily."],
                ["dotnet48 and variants", ".NET Framework support for launchers and tools that require it.", "Large download and can conflict in some prefixes; confirm the game really needs it."],
                ["corefonts / font components", "Microsoft fonts that fix missing or broken text in launchers and UIs.", "Mind licensing notes; generally harmless for in-game font problems."],
                ["d3dx9 and legacy DirectX components", "DirectX 9-era D3DX helper libraries that fix missing DLL errors in old games.", "They do not replace DXVK; install only if an old game truly asks for D3DX."],
                ["xact / faudio components", "Legacy audio libraries such as XAudio2 for older games.", "Check system audio and the Proton version before adding audio components."],
                ["win10 / win11 setting", "Changes the Windows version reported by the prefix.", "Some old games want Windows 7 or XP; match the game's requirement."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "Bottles, Wine prefix'lerini grafik arayüzle yönetmenin en temiz yoludur. Her uygulama veya oyun için ayrı bir “şişe” oluşturur; Gaming hazır ayarı DXVK, VKD3D ve Esync gibi seçenekleri açar, Dependencies sekmesi eksik çalışma zamanlarını tek tıkla kurar ve anlık görüntüler (snapshot) ayarları bozmadan geri dönmenizi sağlar. Bottles özellikle Steam dışı küçük oyunlar, Windows araçları ve farklı Wine sürümlerini denemek isteyenler için uygundur; büyük bir kütüphaneyi yönetmek için Lutris veya Heroic daha pratik olabilir.",
              en: "Bottles is the cleanest way to manage Wine prefixes with a graphical interface. It creates a separate “bottle” per app or game; the Gaming preset enables DXVK, VKD3D, and Esync, the Dependencies tab installs missing runtimes in one click, and snapshots let you roll back without wrecking settings. Bottles suits non-Steam small games, Windows tools, and trying different Wine versions; Lutris or Heroic may be handier for managing a large library."
            }
          },
          {
            type: "code",
            label: {
              tr: "Bottles'ı Flatpak ile kurma",
              en: "Installing Bottles via Flatpak"
            },
            text: "flatpak install flathub com.usebottles.bottles\nflatpak run com.usebottles.bottles",
            note: {
              tr: "İlk açılışta Flatpak'ın gerektirdiği ek bileşenleri indirmesini bekleyin. Yeni şişe oluştururken oyun için Gaming, normal programlar için Application hazır ayarını seçin; kurulum dosyasını şişenin içinden çalıştırın.",
              en: "On first launch, wait for Flatpak to download any required extras. When creating a bottle, choose the Gaming preset for games and Application for normal programs; run installers from inside the bottle."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Varsayılan prefix / veri konumu", "Not"],
              en: ["Tool", "Default prefix / data location", "Note"]
            },
            rows: {
              tr: [
                ["Ham Wine", "~/.wine (veya $WINEPREFIX)", "Komut satırı ve izole testler için; oyun yöneticisi değildir."],
                ["Steam (native)", "~/.local/share/Steam/steamapps/compatdata/<APPID>/pfx", "Proton her oyun için ayrı prefix açar."],
                ["Steam (Flatpak)", "~/.var/app/com.valvesoftware.Steam/.local/share/Steam/steamapps/compatdata/<APPID>/pfx", "Yollar Flatpak sandbox'ı içindedir; yedek alırken buna dikkat edin."],
                ["Lutris", "~/Games altında oyun başına klasör", "Kurulumda veya oyun ayarlarında prefix yolunu değiştirebilirsiniz."],
                ["Heroic", "Heroic'in oyun ayarlarında gösterilen prefix klasörü", "Her oyun için Wine sürümü, DXVK ve winetricks ayrı yönetilir."],
                ["Bottles (Flatpak)", "~/.var/app/com.usebottles.bottles/data/bottles/bottles/<bottle>", "Her şişe ayrı prefix, ayar ve anlık görüntü deposudur."]
              ],
              en: [
                ["Plain Wine", "~/.wine (or $WINEPREFIX)", "For the command line and isolated tests; not a game manager."],
                ["Steam (native)", "~/.local/share/Steam/steamapps/compatdata/<APPID>/pfx", "Proton creates one prefix per game."],
                ["Steam (Flatpak)", "~/.var/app/com.valvesoftware.Steam/.local/share/Steam/steamapps/compatdata/<APPID>/pfx", "Paths live inside the Flatpak sandbox; remember this when backing up."],
                ["Lutris", "A folder per game under ~/Games", "You can change the prefix path during setup or in the game's settings."],
                ["Heroic", "The prefix folder shown in the game's settings", "Wine version, DXVK, and winetricks are managed per game."],
                ["Bottles (Flatpak)", "~/.var/app/com.usebottles.bottles/data/bottles/bottles/<bottle>", "Each bottle is a separate prefix, settings store, and snapshot repository."]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Wine güvenlik sınırı değildir",
              en: "Wine is not a security boundary"
            },
            text: {
              tr: "Wine ile çalıştırdığınız Windows programı sizin Linux kullanıcınızın yetkileriyle çalışır; prefix sadece dosyaları yalıtmaz, kötü niyetli bir .exe ev dizininizdeki dosyalara erişebilir. Bu yüzden güvenmediğiniz kaynaklardan indirdiğiniz oyunları, yamaları ve trainer'ları çalıştırmayın; korsan oyun ve “aktivasyon aracı” paketleri en yaygın zararlı yazılım tuzaklarındandır. Bottles'ın Flatpak sandbox'ı ek bir katman sağlar ama tam bir sanal makine veya konteyner güvenliği sunmaz; şüpheli programları ayrı bir kullanıcı hesabında veya sanal makinede test etmeyi düşünün.",
              en: "A Windows program you run through Wine runs with your Linux user's privileges; a prefix isolates files, not privileges, so a malicious .exe can read files in your home directory. Never run games, patches, or trainers downloaded from untrusted sources; pirated games and “activation tool” bundles are among the most common malware traps. Bottles' Flatpak sandbox adds a layer but is not a full VM or container boundary; consider testing suspicious software under a separate user account or in a virtual machine."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Winetricks'i bir düzeltme listesi gibi değil, son çare gibi kullanın",
              en: "Treat winetricks as a last resort, not a checklist"
            },
            text: {
              tr: "Her yeni prefix'e on bileşen kurmak yerine oyun açılmadığında logda eksik olan DLL'i bulun ve yalnızca onu kurun. Gereksiz .NET, d3dx ve codec kurulumları prefix'i şişirir, oyunlar arasında çakışmalara yol açar ve hata ayıklamayı zorlaştırır. Bir prefix bozulduysa saatlerce tamir etmeye çalışmak yerine yedeği alıp temiz bir prefix oluşturmak genellikle daha hızlıdır.",
              en: "Instead of installing ten components into every new prefix, find the missing DLL in the log when a game fails and install only that. Unnecessary .NET, d3dx, and codec installs bloat the prefix, cause conflicts, and make debugging harder. If a prefix breaks, backing up saves and creating a clean prefix is usually faster than hours of repair."
            }
          }
        ]
      },
      {
        id: "lutris",
        icon: "gamepad-2",
        title: {
          tr: "Lutris: Steam dışı oyunlar, kurulum scriptleri ve runner yönetimi",
          en: "Lutris: non-Steam games, install scripts, and runner management"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Lutris, Linux'ta Steam dışı oyunları tek bir kütüphanede toplamak ve her oyun için farklı Wine, Proton, DXVK, VKD3D, DOSBox veya ScummVM çalıştırıcılarını yönetmek için olgun bir platformdur. En güçlü yanı, lutris.net üzerindeki topluluk kurulum scriptleridir: bir oyunu aratıp tek tıkla kurabilir, gerekli Wine sürümü ve bağımlılıklar otomatik ayarlanabilir. 2026 sonu itibarıyla Lutris 0.5.23 kararlı sürümü kullanımdadır; GOG ve Epic gibi mağaza bağlantıları da desteklenir, ancak Epic/GOG için Heroic daha akıcı bir deneyim sunabilir.",
              en: "Lutris is a mature platform for bringing non-Steam games into one library and managing different Wine, Proton, DXVK, VKD3D, DOSBox, or ScummVM runners per game. Its strongest asset is the community install scripts on lutris.net: search for a game and install it in one click, with the right Wine version and dependencies configured automatically. Lutris 0.5.23 is the stable release as of late 2026; store connections such as GOG and Epic are supported, though Heroic often feels smoother for Epic and GOG."
            }
          },
          {
            type: "code",
            label: {
              tr: "Lutris'i Flatpak ile kurun (önerilen)",
              en: "Install Lutris via Flatpak (recommended)"
            },
            text: "flatpak install flathub net.lutris.Lutris\nflatpak run net.lutris.Lutris",
            note: {
              tr: "Arch/CachyOS'ta sudo pacman -S lutris, Fedora'da RPM Fusion etkinken sudo dnf install lutris da kullanılabilir; ancak Flatpak sürümü farklı dağıtımlarda aynı runner deneyimini verir ve sistem kütüphanelerini kirletmez. Flatpak Lutris'in oyun klasörlerine erişimi olduğundan emin olun.",
              en: "On Arch/CachyOS you can also use sudo pacman -S lutris, and on Fedora sudo dnf install lutris with RPM Fusion enabled; the Flatpak build gives the same runner experience across distributions and does not pollute system libraries. Verify that Flatpak Lutris can access your games folder."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Lutris'i ilk açtığınızda Runner tercihlerini kontrol edin. Wine sürümü listesinde Wine-GE veya Lutris-GE gibi güncel bir yapı seçin; DXVK'yı etkinleştirin. Sisteminizde Vulkan çalışmıyorsa Lutris de çalışmaz; önce sürücü kontrolünü tamamlayın.",
                en: "On first launch, check the runner preferences. Pick a current build such as Wine-GE or Lutris-GE in the Wine version list and enable DXVK. If Vulkan is not working on your system, Lutris will not either; finish the driver check first."
              },
              {
                tr: "lutris.net adresinde oyunun adını arayın, uyumluluk puanına ve scriptin son güncellemesine bakın. “Install” düğmesine bastığınızda script Lutris'te açılır; kurulum adımlarını ve indirilecek dosya listesini okuyun. Bazı scriptler sizden orijinal kurulum dosyasını veya mağaza hesabı girişini ister.",
                en: "Search for the game on lutris.net and review its compatibility rating and the script's last update. Clicking “Install” opens the script in Lutris; read the install steps and the list of downloads. Some scripts ask for the original installer file or a store login."
              },
              {
                tr: "Steam dışı bir kurulumu elle eklemek için sol üstteki artı düğmesinden “Yerel olarak yüklü oyun ekle”yi seçin. Runner olarak Wine'ı, Game options bölümünde çalıştırılacak .exe dosyasını ve prefix klasörünü belirtin.",
                en: "To add a non-Steam install manually, click the plus button and choose “Add locally installed game.” Select Wine as the runner, then set the .exe executable and prefix folder under Game options."
              },
              {
                tr: "Runner options bölümünde Wine sürümünü, DXVK'yı ve DirectX 12 oyunları için VKD3D'yı seçin. FSync, Esync ve Ntsync gibi eşitleme seçeneklerini varsayılanda bırakın; yalnızca sorun yaşarsanız tek tek deneyin. Her oyunun kendi prefix'ini kullanmayı alışkanlık edinin.",
                en: "In Runner options, choose the Wine version, enable DXVK, and enable VKD3D for DirectX 12 games. Leave synchronization options such as FSync, Esync, and Ntsync at defaults, testing one at a time only if problems appear. Make it a habit to give each game its own prefix."
              },
              {
                tr: "Kaydettikten sonra oyunu kütüphaneden başlatın. Açılmazsa önce Lutris'in runner ve DXVK ayarlarını, sonra oyunun başlatma komutunu ve log çıktısını kontrol edin. Lutris'in çalışma klasörlerini ~/Games gibi Linux dosya sistemindeki bir yere koyun.",
                en: "After saving, launch the game from the library. If it fails, check Lutris's runner and DXVK settings first, then the game's launch command and log output. Keep Lutris working folders on a Linux filesystem such as ~/Games."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Lutris seçeneği", "Ne yapar?", "Öneri"],
              en: ["Lutris option", "What it does", "Recommendation"]
            },
            rows: {
              tr: [
                ["Wine sürümü", "Oyunun çalıştırılacağı Wine/Wine-GE/Proton yapısını seçer", "Genel oyunlar için güncel Wine-GE; Proton gerektirenlerde Proton-GE deneyin."],
                ["DXVK", "DirectX 9/10/11 çağrılarını Vulkan'a çevirir", "DirectX 9–11 oyunlarında açık kalsın."],
                ["VKD3D", "DirectX 12 çağrılarını Vulkan'a çevirir", "Sadece DirectX 12 oyunlarında açın; DX9 oyunda gereksizdir."],
                ["Esync / FSync / Ntsync", "CPU iş parçacığı eşitlemesini hızlandırır", "Varsayılandan başlayın; birini açıp diğerini kapatarak deneyin."],
                ["System options / GameMode", "Oyun sırasında sistem önceliği ve ek ayarlar", "GameMode destekliyorsa açın; overlay'leri test ederek ekleyin."],
                ["Prefix", "Oyunun Windows ortamı (C: sürücüsü, kayıt defteri, DLL'ler)", "Her oyun için ayrı prefix; yedeği bu klasörden alın."],
                ["Lutris runtime", "Lutris'in taşınabilir kütüphane paketi", "Sorun çıkmadıkça açık bırakın; eski rehberlerdeki kapatma önerileri güncel değildir."]
              ],
              en: [
                ["Wine version", "Selects the Wine/Wine-GE/Proton build used to run the game", "Use current Wine-GE for most games; try Proton-GE for titles that need Proton."],
                ["DXVK", "Translates DirectX 9/10/11 calls to Vulkan", "Keep enabled for DirectX 9–11 games."],
                ["VKD3D", "Translates DirectX 12 calls to Vulkan", "Enable only for DirectX 12 games; unnecessary for DX9."],
                ["Esync / FSync / Ntsync", "Speeds up CPU thread synchronization", "Start with defaults; test one enabled and the others off."],
                ["System options / GameMode", "System priority and extra settings while playing", "Enable GameMode where supported; add overlays only after testing."],
                ["Prefix", "The game's Windows environment (C: drive, registry, DLLs)", "One prefix per game; back up saves from this folder."],
                ["Lutris runtime", "Lutris's portable library bundle", "Leave on unless it causes a specific problem; older advice to disable it is outdated."]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Kurulum scriptlerini körü kara çalıştırmayın",
              en: "Do not run install scripts blindly"
            },
            text: {
              tr: "Lutris scriptleri topluluk tarafından hazırlanır ve bakımı her zaman güncel olmayabilir. Script bir sudo komutu istiyorsa, bilinmeyen bir siteden dosya indiriyorsa veya sistem ayarlarını değiştiriyorsa durun ve script içeriğini okuyun. Mümkünse oyunun resmi dağıtıcısından indirilen kurulum dosyasını kendi prefix'inize elle kurmak daha güvenli olabilir. Bozuk bir script, oyunun hiç açılmamasından daha kötü sonuçlar doğurabilir.",
              en: "Lutris scripts are community-maintained and may not always be up to date. If a script asks for sudo, downloads files from an unknown site, or changes system settings, stop and read the script. Installing the official installer into your own prefix can be safer when in doubt. A broken script can cause worse results than a game that simply fails to start."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Lutris mi Heroic mi? İkisi de kalabilir",
              en: "Lutris or Heroic? Both can stay"
            },
            text: {
              tr: "Heroic'i Epic Games, GOG ve Amazon hesaplarınızı yönetmek ve mağazadan oyun indirmek için; Lutris'i Steam dışı .exe kurulumları, eski oyunlar, emülatör/ScummVM entegrasyonu ve topluluk scriptleri için kullanın. Aynı oyunu iki araçta da kurup iki farklı prefix'e sahip olmak kafa karıştırıcıdır; oyun başına tek bir araç seçin ve not tutun. İkisini birlikte kurmanın bir zararı yoktur.",
              en: "Use Heroic to manage Epic Games, GOG, and Amazon accounts and download store games; use Lutris for non-Steam .exe installs, older games, emulator/ScummVM integration, and community scripts. Installing the same game in both tools creates two prefixes and confusion; pick one tool per game and keep notes. There is no harm in having both installed."
            }
          }
        ]
      },
      {
        id: "heroic-games-launcher",
        icon: "download",
        title: {
          tr: "Heroic Games Launcher: Epic, GOG ve Amazon oyunlarını Linux'ta çalıştırın",
          en: "Heroic Games Launcher: play Epic, GOG, and Amazon games on Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Heroic Games Launcher, Epic Games Store, GOG ve Amazon Games oyunlarını Linux'a getiren açık kaynak bir başlatıcıdır. Kendi Wine yöneticisiyle Wine-GE veya GE-Proton gibi çalıştırıcıları indirir; DXVK, VKD3D, Esync/FSync ve winetricks bileşenlerini oyun başına yönetir. 2026 sonunda kararlı dal 2.22.4 iken 3.0.0 beta ayrı bir kanalda ilerliyor; günlük kullanımda kararlı sürümde kalın. Heroic özellikle Epic'teki ücretsiz oyunları ve GOG kütüphanesini Linux'ta oynamanın en pratik yoludur.",
              en: "Heroic Games Launcher is an open-source launcher that brings Epic Games Store, GOG, and Amazon Games titles to Linux. Its own Wine manager downloads runners such as Wine-GE or GE-Proton, and it manages DXVK, VKD3D, Esync/FSync, and winetricks components per game. As of late 2026 the stable branch is 2.22.4 while 3.0.0 beta advances on a separate channel; stay on stable for daily use. Heroic is the most practical way to play Epic's free games and a GOG library on Linux."
            }
          },
          {
            type: "code",
            label: {
              tr: "Heroic Games Launcher'ı Flatpak ile kurun",
              en: "Install Heroic Games Launcher via Flatpak"
            },
            text: "flatpak install flathub com.heroicgameslauncher.hgl\nflatpak run com.heroicgameslauncher.hgl",
            note: {
              tr: "Heroic'in kendi resmî sitesindeki AppImage ve paketleri de vardır; ancak Flatpak sürümü güncellemeleri ve Flatpak izinlerini merkezî yönetir. İlk açılışta dil, varsayılan kurulum klasörü ve Wine ayarlarını seçebilirsiniz.",
              en: "Heroic also offers AppImages and packages on its official site, but Flatpak centralizes updates and sandbox permissions. On first launch you can choose the language, default install folder, and Wine settings."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Heroic'i açın ve mağazalar bölümünden Epic Games, GOG veya Amazon hesabınıza giriş yapın. Giriş tarayıcıda veya Heroic'in kendi penceresinde tamamlanır; iki adımlı doğrulamayı etkinleştirin ve oturum bilgilerinizi kimseyle paylaşmayın.",
                en: "Open Heroic and sign in to your Epic Games, GOG, or Amazon account from the Stores section. Login completes in your browser or inside Heroic; enable two-factor authentication and never share session credentials."
              },
              {
                tr: "Kütüphaneyi yenileyip oyunu seçin ve Install deyin. Kurulum diski olarak Linux dosya sistemindeki bir klasörü seçin; NTFS veya ağ sürücüsü kullanmayın. İndirme ve kurulum sırasında Wine ayarlarını değiştirmeyin.",
                en: "Refresh the library, pick the game, and click Install. Choose a folder on a Linux filesystem; avoid NTFS or network drives. Do not change Wine settings while downloading and installing."
              },
              {
                tr: "Oyun ayarlarında Wine sürümünü seçin. Heroic'in Wine Manager bölümünden güncel bir Wine-GE veya GE-Proton indirebilirsiniz. DirectX 9–11 oyunları için DXVK'yı, DirectX 12 oyunları için VKD3D'yı açık bırakın; eski oyunlarda Windows sürümünü Windows 7 veya 10 yapmak gerekebilir.",
                en: "Choose the Wine version in the game's settings. Heroic's Wine Manager can download a current Wine-GE or GE-Proton build. Leave DXVK on for DirectX 9–11 games and enable VKD3D for DirectX 12; older titles may need the Windows version set to Windows 7 or 10."
              },
              {
                tr: "Gerekirse Winetricks düğmesiyle yalnızca eksik bileşeni kurun: Visual C++ çalışma zamanları (vcrun2019/2022), .NET veya ses kütüphaneleri gibi. Oyunun gerçekten istediği bileşeni kurmak için önce Heroic günlüklerine bakın.",
                en: "If needed, use the Winetricks button to install only the missing component: Visual C++ runtimes (vcrun2019/2022), .NET, or audio libraries. Check Heroic's logs first to see what the game actually asks for."
              },
              {
                tr: "Oyunu başlatın. İlk açılışta launcher güncellemesi veya shader derlemesi uzun sürebilir. Başarısız olursa Heroic'in log ekranını açın, sonra Wine sürümünü veya DXVK/VKD3D ayarını tek tek değiştirin.",
                en: "Launch the game. First start can take a while for launcher updates or shader compilation. If it fails, open Heroic's log view, then change the Wine version or DXVK/VKD3D setting one at a time."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Heroic oyun ayarı", "Öneri", "Sorun çıkarsa"],
              en: ["Heroic game setting", "Recommendation", "If it misbehaves"]
            },
            rows: {
              tr: [
                ["Wine Version", "Güncel Wine-GE veya GE-Proton; oyunun ProtonDB/heroic raporlarına bakın.", "Komşu bir sürüme geçin; tüm oyunlarda global değiştirmeyin."],
                ["Windows Version", "Varsayılan Windows 10; çok eski oyunlarda Windows 7 deneyin.", "Oyunun kendi belgelerindeki sürüme dönün."],
                ["DXVK", "DirectX 9–11 oyunlarında açık.", "Açıksa ve oyun açılmıyorsa DXVK sürümünü varsayılan yapın."],
                ["VKD3D", "DirectX 12 oyunlarında açık; DX9/11'de gerekmez.", "DX12 oyunu açılmıyorsa Proton-GE veya farklı VKD3D sürümü deneyin."],
                ["Esync / FSync", "Varsayılan; performans sorununda tek tek deneyin.", "İkisini de kapatıp kararlılığı test edin."],
                ["Winetricks", "Yalnızca logda eksik görünen bileşen.", "Prefix'i yedekleyip yeniden oluşturun."],
                ["Launch arguments", "Gerekmedikçe boş bırakın; GameMode/MangoHud varsa ayarlardan veya başlatma satırından ekleyin.", "Değişkenleri tek tek ekleyin."]
              ],
              en: [
                ["Wine Version", "Current Wine-GE or GE-Proton; check reports for the game.", "Switch to an adjacent build; do not change it globally for every game."],
                ["Windows Version", "Default Windows 10; try Windows 7 for very old games.", "Return to the version named in the game's documentation."],
                ["DXVK", "On for DirectX 9–11 games.", "If enabled and the game fails, reset DXVK to the default build."],
                ["VKD3D", "On for DirectX 12 games; not needed for DX9/11.", "If a DX12 game fails, try Proton-GE or another VKD3D build."],
                ["Esync / FSync", "Defaults; test one at a time if performance suffers.", "Disable both to check stability."],
                ["Winetricks", "Only the component missing from the log.", "Back up and recreate the prefix."],
                ["Launch arguments", "Leave empty unless needed; add GameMode/MangoHud from settings or the launch line.", "Add variables one at a time."]
              ]
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Kayıt dosyalarını yedekleyin, bulut senkronizasyonuna güvenmeyin",
              en: "Back up save files; do not trust cloud sync alone"
            },
            text: {
              tr: "Epic ve GOG oyunlarının birçoğu bulut kaydını destekler ama Heroic'te senkronizasyon her zaman Windows'taki kadar kusursuz olmayabilir; özellikle Wine sürümü değiştirdiğinizde veya prefix'i sıfırladığınızda yerel kayıtlar kaybolabilir. Oyunun kayıt klasörünü (çoğunlukla prefix içindeki Documents/Saved Games gibi bir yol) düzenli olarak dışarı kopyalayın. Oyunun ayarlarında bulut kaydı açıksa bile ilk oturumda bir yedek almak iyi bir alışkanlıktır.",
              en: "Many Epic and GOG games support cloud saves, but syncing through Heroic may not always be as seamless as on Windows; local saves can disappear, especially after changing Wine versions or resetting a prefix. Copy the game's save folder (often a path such as Documents/Saved Games inside the prefix) elsewhere regularly. Even with cloud saves enabled, taking a backup after your first session is a good habit."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Çevrimiçi oyunlarda anti-cheat ve hesap güvenliği",
              en: "Anti-cheat and account security in online games"
            },
            text: {
              tr: "Heroic, Epic hesabınızla oyunu indirip başlatmanızı sağlar; ancak oyunun kendi anti-cheat'i (Easy Anti-Cheat, BattlEye, Epic Online Services'in korumalı oyunları) Linux'ta çalışmıyorsa Heroic bunu aşamaz. Hesap bilgilerinizi üçüncü taraf sitelerde paylaşan “bedava oyun” araçları kimlik avıdır. Oturumunuz süresi dolduğunda Heroic'te yeniden giriş yapmanız gerekebilir; bu normaldir.",
              en: "Heroic lets you download and launch a game with your Epic account, but it cannot bypass the game's own anti-cheat (Easy Anti-Cheat, BattlEye, or protected Epic Online Services titles) when that does not work on Linux. “Free game” tools asking for your credentials on third-party sites are phishing. When a session expires you may need to sign in again in Heroic; that is normal."
            }
          }
        ]
      },
      {
        id: "other-tools-and-emulators",
        icon: "grid-2x2",
        title: {
          tr: "Bottles, Faugus, umu-launcher ve emülatörler: geri kalan her şey",
          en: "Bottles, Faugus, umu-launcher, and emulators: everything else"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Steam, Lutris ve Heroic günlük ihtiyacın büyük kısmını karşılar; ancak bazı senaryolar için daha sade veya daha özel araçlar vardır. Bottles'ı Windows uygulamaları ve küçük oyunlar için yalıtılmış ortam olarak, Faugus Launcher'ı hızlı bir Steam dışı başlatıcı olarak, RetroArch ve diğerlerini ise konsol oyunları için kullanabilirsiniz. Bu araçların ortak noktası, arka planda yine Wine/Proton ve Vulkan çalıştırmalarıdır; yani sürücü ve prefix temelleri aynıdır.",
              en: "Steam, Lutris, and Heroic cover most daily needs, but some scenarios benefit from simpler or more specialized tools. Use Bottles as an isolated environment for Windows apps and small games, Faugus Launcher as a quick non-Steam launcher, and RetroArch and friends for console games. All of them still run Wine/Proton and Vulkan underneath, so the driver and prefix fundamentals are the same."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "En iyi olduğu iş", "Kısa not"],
              en: ["Tool", "Best for", "Short note"]
            },
            rows: {
              tr: [
                ["Steam + Proton", "Steam kütüphanesi ve Windows oyunlarının çoğu", "Desteği Valve sağlar; oyun başına Proton seçilebilir."],
                ["Heroic Games Launcher", "Epic Games, GOG, Amazon", "Mağaza hesaplarını ve Wine yöneticisini bir arada tutar."],
                ["Lutris", "Steam dışı .exe, kurulum scriptleri, eski oyunlar", "Runner yönetimi güçlü; script güvenliğine dikkat."],
                ["Bottles", "Windows uygulamaları, küçük oyunlar, izole denemeler", "Gaming hazır ayarı ve şişe anlık görüntüleri."],
                ["Faugus Launcher", "Steam dışı oyunları sade arayüzle hızlı başlatma", "Lutris'e daha hafif bir alternatif arayanlar için."],
                ["umu-launcher", "Steam dışı oyunları Proton ile çalıştıran ortak altyapı", "Diğer başlatıcılar arka planda kullanır; doğrudan kurmak genellikle gerekmez."],
                ["Minigalaxy / itch.io", "GOG ve itch.io bağımsız oyunları", "Küçük kütüphaneler için sade istemciler."],
                ["RetroArch", "Çok sayıda klasik konsolu tek arayüzde toplamak", "BIOS ve ROM yasallığı; çekirdek (core) seçimi."],
                ["PCSX2 / DuckStation / RPCS3", "PS2 / PS1 / PS3 oyunları", "Sistem başına ayrı emülatör; BIOS/firmware gerekir."],
                ["ScummVM", "Klasik macera oyunları", "Dosya tabanlı, hafif ve çok uyumlu."]
              ],
              en: [
                ["Steam + Proton", "Your Steam library and most Windows games", "Valve-supported; Proton can be chosen per game."],
                ["Heroic Games Launcher", "Epic Games, GOG, Amazon", "Keeps store accounts and the Wine manager together."],
                ["Lutris", "Non-Steam .exe installs, scripts, older games", "Strong runner management; mind script safety."],
                ["Bottles", "Windows apps, small games, isolated tests", "Gaming preset and bottle snapshots."],
                ["Faugus Launcher", "Quickly launching non-Steam games from a simple UI", "For those wanting a lighter Lutris alternative."],
                ["umu-launcher", "Shared backend that runs non-Steam games with Proton", "Other launchers use it under the hood; installing it directly is rarely needed."],
                ["Minigalaxy / itch.io", "GOG and itch.io indie games", "Simple clients for smaller libraries."],
                ["RetroArch", "Many classic consoles under one interface", "BIOS/ROM legality; pick the right core."],
                ["PCSX2 / DuckStation / RPCS3", "PS2 / PS1 / PS3 games", "A dedicated emulator per system; BIOS/firmware needed."],
                ["ScummVM", "Classic adventure games", "File-based, light, and very compatible."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Emülatörleri Flatpak ile kurma",
              en: "Installing emulators via Flatpak"
            },
            text: "flatpak install flathub org.libretro.RetroArch\nflatpak install flathub net.pcsx2.PCSX2\nflatpak install flathub org.duckstation.DuckStation\nflatpak install flathub net.rpcs3.RPCS3",
            note: {
              tr: "Emülatörler Flatpak'ta da güncel tutulur. Kurulumdan sonra BIOS/firmware dosyalarını emülatörün kendi klasörüne ekleyin; bazı sistemler (PS2, PS3) BIOS olmadan açılmaz. Steam Deck veya Bazzite el konsolu modunda EmuDeck gibi araçlar bu kurulumu otomatik yapabilir.",
              en: "Emulators are kept current on Flatpak too. After installation, place BIOS/firmware files in the emulator's own folder; some systems (PS2, PS3) will not start without them. On a Steam Deck or Bazzite handheld, tools such as EmuDeck can automate this setup."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Hangi sistemi oynayacağınızı belirleyin: PS1 için DuckStation, PS2 için PCSX2, PS3 için RPCS3, GameCube/Wii için Dolphin, genel retro için RetroArch. Tek bir emülatörün her şeyi yapmasını beklemek yerine sistem başına doğru aracı seçin.",
                en: "Decide which system you want to play: DuckStation for PS1, PCSX2 for PS2, RPCS3 for PS3, Dolphin for GameCube/Wii, and RetroArch for general retro. Choose the right tool per system instead of expecting one emulator to do everything."
              },
              {
                tr: "Oyun kumandanızı bağlayın ve emülatörün giriş ayarlarından eşleyin. PS4/PS5 kolu, Xbox kolu veya 8BitDo gibi kontroller çoğu emülatörde doğrudan tanınır; Steam Input'u emülatör içinde devre dışı bırakmak çift giriş sorunlarını önler.",
                en: "Connect your controller and map it in the emulator's input settings. PS4/PS5, Xbox, or 8BitDo controllers are recognized directly in most emulators; disabling Steam Input inside the emulator avoids duplicate-input issues."
              },
              {
                tr: "Oyununuzun yasal yedeğini kendi cihazınızdan (dump) alın, BIOS/firmware dosyalarını emülatörün belirttiği klasöre koyun. Görüntü ayarında 4K/1080p ölçekleme, doku filtreleme ve shader seçeneklerini donanımınıza göre açın.",
                en: "Dump your own legally owned game and firmware files into the folder the emulator expects. In display settings, enable resolution scaling, texture filtering, and shaders to suit your hardware."
              },
              {
                tr: "Oyunu açıp performansı gözlemleyin; takılma varsa Vulkan arka ucunu (varsa) seçin, çözünürlük ölçeğini düşürün veya ayarları kapatın. Kayıt dosyalarını ve memory card görüntülerini yedeklemeyi unutmayın.",
                en: "Start the game and watch performance; if it stutters, choose the Vulkan backend where available, lower resolution scale, or turn off effects. Back up save files and memory-card images."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "ROM, BIOS ve telif hakları",
              en: "ROMs, BIOS files, and copyright"
            },
            text: {
              tr: "Emülatör yazılımlarının kendisi yasaldır; ancak oyun ROM'ları ve konsol BIOS dosyaları telif hakkına tabidir. Kendi sahip olduğunuz oyun kartuşlarının ve konsollarınızın yasal yedeğini (dump) almak birçok ülkede kişisel kullanım için kabul edilir; internetten ROM veya BIOS indirmek çoğu yargı alanında hukuka aykırıdır. Bu rehber hiçbir korsan ROM veya BIOS kaynağı önermez.",
              en: "Emulator software itself is legal, but game ROMs and console BIOS files are copyrighted. Dumping backups of cartridges and consoles you own is accepted for personal use in many countries; downloading ROMs or BIOS files from the internet is unlawful in most jurisdictions. This guide does not recommend any pirated ROM or BIOS source."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Faugus ve umu-launcher'ı ne zaman denemelisiniz?",
              en: "When to try Faugus and umu-launcher"
            },
            text: {
              tr: "Lutris arayüzü size ağır geliyor veya yalnızca tek bir .exe'yi hızlıca çalıştırmak istiyorsanız Faugus Launcher pratik bir seçenek olabilir. umu-launcher ise adını başlatıcıların loglarında görebileceğiniz bir altyapıdır: Steam dışı oyunları Proton çalışma zamanı ve Steam Linux Runtime ile çalıştırmayı standartlaştırır. Lutris ve Heroic gibi araçlar bunu arka planda kullanıyorsa, ayrıca kurmanız veya yapılandırmanız genellikle gerekmez.",
              en: "If the Lutris interface feels heavy or you only want to run a single .exe quickly, Faugus Launcher can be handy. umu-launcher is infrastructure you may see named in launcher logs: it standardizes running non-Steam games with the Proton runtime and Steam Linux Runtime. When tools such as Lutris and Heroic use it under the hood, you usually do not need to install or configure it separately."
            }
          }
        ]
      },
      {
        id: "performance-and-visual-settings",
        icon: "zap",
        title: {
          tr: "Performans ve görüntü: MangoHud, GameMode, Gamescope, HDR/VRR ve FSR",
          en: "Performance and display: MangoHud, GameMode, Gamescope, HDR/VRR, and FSR"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun performansı çoğunlukla sürücü, Vulkan, Proton sürümü ve oyunun kendi ayarlarıyla belirlenir. MangoHud, GameMode ve Gamescope gibi araçlar ise ölçüm, sistem önceliği ve pencere/kompozisyon yönetimi konusunda yardımcı olur; sihirli FPS artışı sağlamazlar. Bu yüzden her rehberde gördüğünüz başlatma seçeneklerini üst üste eklemek yerine önce ölçün, tek bir değişkeni değiştirin ve sonucu kare süresi ve 1% low değerleriyle karşılaştırın.",
              en: "Gaming performance on Linux is mostly determined by the driver, Vulkan, the Proton version, and the game's own settings. Tools such as MangoHud, GameMode, and Gamescope help with measurement, system priority, and window/compositing management; they are not magic FPS boosts. Rather than stacking every launch option you see, measure first, change one variable, and compare results using frame times and 1% lows."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Görevi", "Kullanım yeri"],
              en: ["Tool", "Purpose", "Where it is used"]
            },
            rows: {
              tr: [
                ["MangoHud", "FPS, kare süresi, GPU/CPU yükü ve sıcaklık katmanı", "Başlatma seçeneğinde mangohud sarmalayıcısı veya Lutris/Heroic ayarları."],
                ["GameMode", "Oyun sırasında CPU ayarlayıcısı ve süreç önceliği gibi iyileştirmeler", "gamemoderun %command% veya Lutris/Heroic anahtarı."],
                ["Gamescope", "Odaklanmış kompozitör; çözünürlük ölçekleme, kare sınırı, FSR, HDR desteği", "Steam başlatma seçeneği veya Bazzite/SteamOS oturumu."],
                ["GOverlay", "MangoHud ve benzeri katmanlar için grafik ayar arayüzü", "Masaüstünde yapılandırma dosyası düzenlemek yerine."],
                ["DXVK_HUD", "DXVK'nın kendi tanılama katmanı", "Yalnızca kısa süreli tanılama; sürekli açmayın."],
                ["VKBasalt", "Vulkan son işleme (keskinleştirme, renk) katmanı", "Çevrimiçi oyunlarda anti-cheat riski; dikkatli kullanın."]
              ],
              en: [
                ["MangoHud", "FPS, frame time, GPU/CPU load, and temperature overlay", "Launch option as a mangohud wrapper, or Lutris/Heroic settings."],
                ["GameMode", "Temporary CPU governor and process priority tweaks while gaming", "gamemoderun %command% or the Lutris/Heroic toggle."],
                ["Gamescope", "Focused compositor; resolution scaling, frame limiting, FSR, HDR support", "Steam launch option or the Bazzite/SteamOS session."],
                ["GOverlay", "Graphical configuration for MangoHud and similar layers", "On the desktop instead of editing config files by hand."],
                ["DXVK_HUD", "DXVK's own diagnostic overlay", "Short-lived diagnostics only; do not leave it on."],
                ["VKBasalt", "Vulkan post-processing (sharpening, color) layer", "Anti-cheat risk in online games; use with care."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Performans ve görüntü için başlatma seçeneği örnekleri",
              en: "Example launch options for performance and display"
            },
            text: "# GameMode + MangoHud\ngamemoderun mangohud %command%\n\n# Gamescope ile sabit çözünürlük, yenileme ve tam ekran\ngamescope -W 2560 -H 1440 -r 144 -f -- %command%\n\n# Gamescope + GameMode + MangoHud birlikte\ngamescope -W 2560 -H 1440 -r 144 -f -- gamemoderun mangohud %command%",
            note: {
              tr: "2560, 1440 ve 144 değerlerini kendi ekranınıza göre değiştirin. Gamescope'u her oyunda açmak gerekmez; kompozitör takılması, çoklu monitör sorunları, yapay kare sınırı veya ölçekleme ihtiyacı varsa deneyin. Bu komutları Steam'de oyunun Özellikler → Genel → Başlatma Seçenekleri alanına tek satır olarak yazın.",
              en: "Replace 2560, 1440, and 144 with your display's values. Gamescope is not needed for every game; try it for compositor stutter, multi-monitor issues, software frame limiting, or scaling. Paste these commands as a single line into the game's Properties → General → Launch Options in Steam."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Önce ölçüm alın: MangoHud'u açıp oyunun birkaç dakikalık tipik bir bölümünde ortalama FPS, 1% low ve kare süresi grafiğine bakın. Yalnızca ortalama FPS yüksek diye oyun akıcı olmayabilir; kare süresindeki zıplamalar takılma hissinin asıl sebebidir.",
                en: "Measure first: enable MangoHud and look at average FPS, 1% lows, and the frame-time graph over a few typical minutes. High average FPS alone does not mean smooth gameplay; spikes in frame time cause the stutter you feel."
              },
              {
                tr: "Sürücü ve sistemi güncel tutun; AMD'de Mesa/RADV, Intel'de ANV, NVIDIA'da güncel sürücü büyük fark yaratır. Masaüstünde gereksiz arka plan uygulamalarını, tarayıcı sekmelerini ve kayıt/overlay yazılımlarını kapatın.",
                en: "Keep the driver and system current; Mesa/RADV on AMD, ANV on Intel, and a current NVIDIA driver make a big difference. Close unnecessary background apps, browser tabs, and recording/overlay software on the desktop."
              },
              {
                tr: "Önce oyun içi ayarları düşürün: gölgeler, yansımalar, alan derinliği ve doku kalitesi genellikle en pahalı ayarlardır. Oyunun sunduğu FSR/DLSS benzeri ölçekleme varsa onu kullanın; yoksa Gamescope'un ölçekleme seçeneklerini değerlendirin.",
                en: "Lower in-game settings first: shadows, reflections, depth of field, and texture quality are usually the most expensive. Use the game's built-in FSR/DLSS-style upscaling if available; otherwise consider Gamescope's scaling options."
              },
              {
                tr: "GameMode'u açın ve oyunun kare hızını ekran yenileme hızına göre sınırlayın (örneğin 144 Hz ekranda 138–141 FPS). Sabit kare sınırı, ekran kartının gereksiz yüksek kareler üretmesini ve coil whine/isınmayı azaltır; VRR varsa daha da pürüzsüz olur.",
                en: "Enable GameMode and cap the frame rate relative to your refresh rate (for example 138–141 FPS on a 144 Hz display). A steady cap stops the GPU from rendering wasteful extra frames and reduces coil whine/heat; with VRR it feels smoother still."
              },
              {
                tr: "Shader takılmalarına ilk açılışta sabredin: Vulkan pipeline derlemesi tamamlanınca düzelir. Steam'in gölgelendirici ön önbelleğe almasını açık bırakın; oyunun kendi shader önbelleğini sık sık silmek durumu kötüleştirir.",
                en: "Be patient with first-run shader stutter: it improves once Vulkan pipeline compilation finishes. Leave Steam's shader pre-caching on; frequently wiping the game's shader cache makes things worse."
              },
              {
                tr: "Son çare olarak oyun başına farklı Proton/GE-Proton sürümü deneyin. Sürücü, ayar ve aygıt değişmeden yalnızca Proton değiştirmek performansı bazen düzeltir bazen bozar; önceki ölçümle karşılaştırmadan karar vermeyin.",
                en: "As a last resort, try a different Proton/GE-Proton build per game. Changing only Proton, without changing the driver or settings, sometimes fixes and sometimes hurts performance; do not decide without comparing against your earlier measurement."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "HDR ve VRR: donanım ve masaüstü desteklerse gerçekten güzel",
              en: "HDR and VRR: genuinely nice when hardware and desktop support them"
            },
            text: {
              tr: "HDR için HDR destekli bir ekran, uygun kablo, GPU sürücüsü, Wayland tabanlı güncel bir masaüstü (KDE Plasma veya GNOME) ve oyunun HDR desteği gerekir. Bazzite ve SteamOS, Gamescope oturumu sayesinde HDR ve VRR'ı en kolay sunan sistemlerdir. VRR (FreeSync/Adaptive Sync) için monitörün ayarı ve kompozitörün VRR desteği açık olmalıdır. HDR açıkken performans biraz düşebilir; desteklenmeyen oyunlarda zorlamak görüntüyü bozabilir.",
              en: "HDR needs an HDR display, a suitable cable, GPU driver support, a current Wayland desktop (KDE Plasma or GNOME), and HDR support in the game. Bazzite and SteamOS make HDR and VRR easiest through the Gamescope session. For VRR (FreeSync/Adaptive Sync), enable it on the monitor and ensure the compositor supports it. HDR can cost some performance, and forcing it in unsupported games can break the image."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Overlay, keskinleştirme ve DLL enjeksiyonu anti-cheat riski taşır",
              en: "Overlays, sharpening, and DLL injection carry anti-cheat risk"
            },
            text: {
              tr: "MangoHud ve GameMode yaygın olarak güvenli kabul edilse de bazı çok oyunculu oyunlar herhangi bir üçüncü taraf katmanı yasaklayabilir veya hile olarak algılayabilir. VKBasalt, ReShade, kaynak enjeksiyonu ve mod menüleri özellikle rekabetçi çevrimiçi oyunlarda hesap yasağı riskini artırır. Bir oyunda kullanacağınız aracın o oyunun kullanım koşullarına uygun olduğundan emin olun; kural ihlali sorumluluğu size aittir.",
              en: "MangoHud and GameMode are widely considered safe, but some multiplayer titles prohibit or flag any third-party layer. VKBasalt, ReShade, source injection, and mod menus raise ban risk especially in competitive online games. Make sure any tool you use in a game complies with that game's terms; rule violations are your responsibility."
            }
          }
        ]
      },
      {
        id: "distro-recommendations",
        icon: "layers",
        title: {
          tr: "Hangi dağıtım? Bazzite, CachyOS ve Nobara için ayrıntılı karşılaştırma",
          en: "Which distribution? A detailed comparison of Bazzite, CachyOS, and Nobara"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun performansı büyük ölçüde ekran kartı sürücüsü, Vulkan yığını, Proton sürümü ve oyunun kendisine bağlıdır; dağıtımın payı çoğu zaman birkaç yüzde puanla sınırlıdır. Yine de dağıtım; çekirdek ve Mesa sürümünün güncelliği, masaüstü kompozitörü, oyun araçlarının kutudan çıkması ve güncelleme modeliyle günlük deneyimi belirler. PickFOSS dağıtım veritabanında 60 dağıtım arasından oyun odaklı üç tanesi öne çıkar: Bazzite, CachyOS ve Nobara. Aşağıda her birini kime uygun olduğu, güçlü yanları ve dikkat edilecekleriyle ele alıyoruz.",
              en: "Gaming performance on Linux depends mostly on the GPU driver, Vulkan stack, Proton version, and the game itself; the distribution's share is usually limited to a few percentage points. Still, the distro shapes the daily experience through how fresh the kernel and Mesa are, the desktop compositor, out-of-the-box gaming tools, and the update model. Among the 60 distributions in PickFOSS's distro database, three gaming-focused options stand out: Bazzite, CachyOS, and Nobara. Below we cover each one's audience, strengths, and caveats."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Dağıtım", "Taban ve yönetim", "Kime uygun?", "Güçlü yanları", "Dikkat edilecekler"],
              en: ["Distribution", "Base and management", "Who is it for?", "Strengths", "Caveats"]
            },
            rows: {
              tr: [
                ["Bazzite", "Fedora Atomic; rpm-ostree + Flatpak + Distrobox", "Yeni başlayanlar, el konsolu/HTPC isteyenler, düşük bakım isteyenler", "Steam, Proton, Gamescope, MangoHud, HDR/VRR araçları önceden yapılandırılmış; imaja dayalı geri alınabilir güncellemeler; SteamOS benzeri oyun modu", "Kök dosya sistemi salt okunur; sistem paketleri imaja katmanlanır. Kalıcı kurulumlar için Flatpak/Distrobox öğrenmek gerekir; güncellemeler yeniden başlatma ister."],
                ["CachyOS", "Arch Linux; pacman + AUR", "Orta ve ileri düzey kullanıcılar, performans ve özelleştirme peşinde olanlar", "x86-64-v3/v4 optimizasyonlu paketler, özel çekirdekler, Btrfs anlık görüntü araçları, KDE varsayılan; AUR ile geniş yazılım erişimi", "Yuvarlanan sürüm; güncellemeleri takip etmek gerekir. AUR ve katmanlı paketler kullanıcı sorumluluğundadır; saf Arch kadar yalın değildir."],
                ["Nobara", "Fedora; dnf/rpm + Flatpak (Nobara depoları)", "Fedora'nın güncelliğini oyun yamalarıyla isteyen, Arch karmaşasına girmek istemeyenler", "Oyun ve medya üretimi için çekirdek/sürücü/Mesa yamaları, Steam ve Proton araçlarına yakınlık, OBS için hazır ayarlar; GE-Proton geliştiricisinin projesi", "Sabit sürüm; sürüm yükseltmeleri ve Nobara'ya özel depoların gecikmeleri olabilir. Bazzite kadar izole, CachyOS kadar güncel değildir."]
              ],
              en: [
                ["Bazzite", "Fedora Atomic; rpm-ostree + Flatpak + Distrobox", "Beginners, handheld/HTPC users, and people who want low maintenance", "Steam, Proton, Gamescope, MangoHud, and HDR/VRR tools preconfigured; image-based rollback updates; SteamOS-like gaming mode", "The root filesystem is read-only; system packages are layered onto the image. You need to learn Flatpak/Distrobox for persistent installs, and updates require a reboot."],
                ["CachyOS", "Arch Linux; pacman + AUR", "Intermediate and advanced users chasing performance and customisation", "x86-64-v3/v4 optimised packages, custom kernels, Btrfs snapshot tools, KDE by default; broad software via the AUR", "Rolling release; you must follow updates. The AUR and layered packages are your responsibility; less minimal than vanilla Arch."],
                ["Nobara", "Fedora; dnf/rpm + Flatpak (Nobara repositories)", "People who want Fedora freshness with gaming patches but not Arch complexity", "Kernel/driver/Mesa patches for gaming and media creation, Steam and Proton tools close at hand, OBS-ready tweaks; from the GE-Proton developer", "Fixed release; major upgrades and Nobara-specific repositories can lag. Not as immutable as Bazzite nor as bleeding-edge as CachyOS."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "Bazzite, oyun için hazırlanmış Fedora Atomic tabanlı bir dağıtımdır. Aralık 2026 itibarıyla 45 sürüm hattındaki imaj güncellemeleri kullanılıyor; son yapılar çekirdek 7.3, Mesa 26.3, Gamescope 3.17 ve MangoHud 0.8.4 seviyesinde paketlerle geliyor. Masaüstü (KDE Plasma veya GNOME), el konsolu ve HTPC görünümleri; AMD, Intel ve NVIDIA için ayrı imajlar vardır. Steam, Proton ve Gamescope kutudan çıkar; isterseniz Steam Big Picture benzeri oyun moduyla açılır. Kök dosya sistemi imaja dayalıdır: sistem güncellemesi yeni bir imaj indirir, sorun çıkarsa önceki imaja dönebilirsiniz. Uygulama kurmak için Flatpak, sistemde komut satırı aracı gerektiren şeyler için Distrobox veya rpm-ostree katmanı kullanılır. Yeni başlayan ve uğraşmak istemeyen oyuncu için en rahat seçenektir.",
              en: "Bazzite is a gaming-ready distribution built on Fedora Atomic. As of December 2026 its 45-series image updates are in use; recent builds ship kernel 7.3, Mesa 26.3, Gamescope 3.17, and MangoHud 0.8.4. Desktop (KDE Plasma or GNOME), handheld, and HTPC images are available for AMD, Intel, and NVIDIA. Steam, Proton, and Gamescope arrive out of the box, optionally in a console-like gaming mode. Its root filesystem is image-based: a system update downloads a new image, and you can roll back to the previous one if something breaks. Install apps with Flatpak and use Distrobox or rpm-ostree layering for command-line system tools. It is the easiest choice for beginners who just want to play."
            }
          },
          {
            type: "p",
            text: {
              tr: "CachyOS, Arch Linux tabanlı ve performans için optimize edilmiş bir dağıtımdır. x86-64-v3/v4 talimat setlerine göre derlenmiş paket deposu, BORE gibi zamanlayıcı yamaları içeren çekirdek seçenekleri, KDE Plasma varsayılan masaüstü (Xfce, GNOME, Hyprland seçenekleriyle) ve Btrfs anlık görüntü/geri alma araçları sunar. Kurulum Calamares sihirbazıyla oldukça kolaydır; kurulum sonrası CachyOS Hello ve Paket Yöneticisi ile oyun paketleri eklenebilir. Yuvarlanan sürüm olduğu için güncellemeleri okuyarak yapmak, önemli değişiklik öncesi anlık görüntü almak gerekir. Kasım 2026'da CachyOS, Easy Anti-Cheat Linux v2 desteği için imzalı ve isteğe bağlı ayrı bir çekirdek (linux-cachyos-eac) duyurdu; bu yalnızca EAC'ın Linux desteğini açtığı oyunlarda ve deneysel koşullarda anlam taşır, genel bir anti-cheat çözümü değildir. Performans meraklısı, Arch/AUR ekosistemine aşina kullanıcı için en iyi seçenektir.",
              en: "CachyOS is an Arch Linux-based distribution optimised for performance. It provides a package repository built for x86-64-v3/v4 instruction sets, kernel options with scheduler patches such as BORE, KDE Plasma as the default desktop (plus Xfce, GNOME, and Hyprland options), and Btrfs snapshot/rollback tools. The Calamares installer makes setup straightforward, and CachyOS Hello and the Package Manager add gaming packages after install. Because it is rolling, read update notes and snapshot before major changes. In November 2026 CachyOS announced an optional signed separate kernel (linux-cachyos-eac) for Easy Anti-Cheat Linux v2 support; that only matters for games where EAC has enabled Linux support and remains experimental, not a general anti-cheat solution. It is the best pick for performance-minded users comfortable with Arch and the AUR."
            }
          },
          {
            type: "p",
            text: {
              tr: "Nobara Linux, GE-Proton'un geliştiricisi GloriousEggroll tarafından Fedora üzerine inşa edilen ve oyun, yayıncılık ile medya üretimi için yamalanmış bir dağıtımdır. Sabit sürüm modelini kullanır; Fedora'nın güncelliğini daha az kırılgan bir düzende sunarken çekirdek, sürücü ve Mesa tarafında oyun düzeltmelerini içerir. GNOME ve KDE sürümleri vardır; Steam, OBS Studio, medya kodekleri ve Flatpak desteği büyük ölçüde hazırdır. Nobara'nın kendi paket yöneticisi ve depoları ek oyun araçları getirir. Avantajı, Fedora tabanının kararlılığıyla oyun yamalarını birleştirmesidir; dikkat edilecek nokta ise sürüm yükseltmelerinin ve bazı paketlerin Fedora ana deposuna göre birkaç hafta geriden gelebilmesi ile sistemin Bazzite gibi atomik olmamasıdır. Fedora kullanmak isteyen ama kurulum sonrası uğraşmak istemeyen oyuncuya uygundur.",
              en: "Nobara Linux is built on Fedora by GloriousEggroll, the developer behind GE-Proton, and patched for gaming, streaming, and media creation. It follows a fixed-release model, delivering Fedora's freshness in a less fragile arrangement with kernel, driver, and Mesa gaming fixes. GNOME and KDE editions exist; Steam, OBS Studio, media codecs, and Flatpak support are largely ready. Nobara's own package manager and repositories add gaming tools. Its advantage is combining Fedora's stability with gaming patches; the caveat is that release upgrades and some packages can trail Fedora's main repositories by a few weeks, and the system is not atomic like Bazzite. It suits players who want Fedora without manual post-install tuning."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yeni başlayanım, konsol gibi bir oyun oturumu ve az bakım istiyorum: Bazzite ile başlayın. İmaja dayalı güncelleme ve geri alma, bozulan bir sürücüyü dakikalar içinde geri almanızı sağlar.",
                en: "I am new, want a console-like gaming session and low maintenance: start with Bazzite. Image-based updates and rollback let you recover from a bad driver in minutes."
              },
              {
                tr: "Arch, AUR ve çekirdek/performans ayarlarıyla uğraşmayı seviyorum: CachyOS sizin için. Güncelleme notlarını okumayı ve önemli değişiklik öncesi anlık görüntü almayı ihmal etmeyin.",
                en: "I enjoy Arch, the AUR, and kernel/performance tuning: CachyOS is for you. Read update notes and snapshot before major changes."
              },
              {
                tr: "Fedora'yı seviyorum ama oyunlar için kutudan çıkan yamaları istiyorum: Nobara'yı deneyin. KDE veya GNOME sürümünü masaüstü alışkanlığınıza göre seçin.",
                en: "I like Fedora but want gaming patches out of the box: try Nobara. Pick the KDE or GNOME edition based on your desktop habits."
              },
              {
                tr: "Zaten Ubuntu, Linux Mint, Fedora veya Pop!_OS kullanıyorsanız dağıtım değiştirmeye acele etmeyin: sürücü, Steam Play, Proton ve gerekirse GE-Proton ile bu rehberdeki her şeyi o sistemde de yapabilirsiniz.",
                en: "If you already run Ubuntu, Linux Mint, Fedora, or Pop!_OS, do not rush to switch: everything in this guide works there too with drivers, Steam Play, Proton, and GE-Proton if needed."
              },
              {
                tr: "El konsolu, TV'de oyun veya Raspberry Pi benzeri düşük güçlü bir cihaz düşünüyorsanız Bazzite'ın handheld/HTPC imajlarına bakın; Steam Deck'te ise SteamOS zaten bu iş için tasarlanmıştır.",
                en: "For a handheld, TV gaming, or a low-power device, look at Bazzite's handheld/HTPC images; on a Steam Deck, SteamOS is already purpose-built."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Dağıtım değiştirmek sihirli FPS getirmez",
              en: "Switching distributions does not magically add FPS"
            },
            text: {
              tr: "Oyun performansını asıl belirleyen ekran kartı sürücüsü, Vulkan arka ucu, Proton sürümü, oyun ayarları ve donanımınızdır. CachyOS'un optimizasyonlu paketleri veya Nobara'nın yamaları bazı oyunlarda küçük farklar yaratabilir; ancak bir dağıtımdan diğerine geçerken yaşayacağınız kurulum ve alışma maliyeti bu farkın çok üstündedir. Bir dağıtımı denemek istiyorsanız önce canlı USB'de veya ikinci bir diskte test edin; oyunlarınızı, yedeklerinizi ve hesap ayarlarınızı taşımadan karar vermeyin.",
              en: "Game performance is driven mainly by the GPU driver, Vulkan backend, Proton version, game settings, and your hardware. CachyOS's optimised packages or Nobara's patches may produce small differences in some games, but the installation and adjustment cost of switching distros outweighs that. To try a distro, test it from a live USB or a second disk first; do not decide before planning how to carry your games, backups, and account settings."
            }
          }
        ]
      },
      {
        id: "troubleshooting",
        icon: "alert-circle",
        title: {
          tr: "Sık karşılaşılan sorunlar ve adım adım teşhis",
          en: "Common problems and step-by-step troubleshooting"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir oyun açılmadığında ya da bozuk göründüğünde ilk refleksimiz farklı Proton sürümleri, başlatma seçenekleri ve DXVK ayarları arasında koşturmak olur; bu genellikle sorunu büyütür. Bunun yerine sorunun hangi katmanda olduğunu daraltın: oyunun kendisi mi, Steam/Proton mu, Wine prefix'i mi, sürücü/Vulkan mı, yoksa disk mi? Aşağıdaki tablo en sık görülen belirtileri ve ilk deneyeceğiniz adımları özetler. Her adımda yalnızca bir şeyi değiştirip sonucu not edin.",
              en: "When a game fails to launch or looks broken, the first instinct is to jump between Proton versions, launch options, and DXVK settings; that usually makes things worse. Instead, narrow down which layer the problem sits in: the game itself, Steam/Proton, the Wine prefix, the driver/Vulkan, or the disk. The table below summarises the most common symptoms and first steps. Change one thing at a time and note the result."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Belirti", "Olası neden", "Çözüm yolu"],
              en: ["Symptom", "Likely cause", "How to fix"]
            },
            rows: {
              tr: [
                ["Oyun hiç başlamıyor veya anında kapanıyor", "Proton sürümü, eksik bağımlılık veya bozuk prefix", "Önce dosyaları doğrulayın; kararlı Proton yerine oyun için Experimental/GE-Proton deneyin; PROTON_LOG=1 ile günlüğe bakın; eksik VC++ bileşenini Protontricks ile kurun."],
                ["Siyah ekran, ses var", "Tam ekran/çözünürlük, codec veya kompozitör sorunu", "Oyunu pencere moduna alın, GE-Proton deneyin, gerekirse Gamescope kullanın; GPU sürücüsünü güncelleyin."],
                ["“Vulkan cihazı bulunamadı” veya düşük FPS", "Sürücü yok/eksik, 32-bit bileşen eksik veya yazılım render'ı", "vulkaninfo --summary çıktısını kontrol edin; Mesa/NVIDIA sürücüsünü ve 32-bit paketleri kurun; llvmpipe görünüyorsa sürücüyü düzeltin."],
                ["İlk dakikalarda takılma, sonra düzelme", "Shader/pipeline derleme takılması", "Bekleyin; Steam gölgelendirici ön önbelleğe almayı açık tutun; oyunun shader önbelleğini silmeyin."],
                ["Oyun açılıyor ama sürekli takılıyor", "GPU sürücüsü, güç profili, arka plan veya kare sınırı", "MangoHud ile kare süresini ölçün; gölge/yansıma ayarlarını düşürün; GameMode ve kare sınırı deneyin; sıcaklıkları kontrol edin."],
                ["Kol algılanmıyor", "Steam Input kapalı, izin veya sürücü", "Steam Input'u açın, Big Picture'te test edin; kabloyu/Bluetooth'u yeniden bağlayın; Xbox Bluetooth için xpadneo, DualSense için güncel çekirdek/Steam Input kullanın."],
                ["Epic/GOG girişi başarısız", "Heroic oturumu, WebView veya sistem saati", "Heroic'te yeniden giriş yapın, uygulamayı güncelleyin, sistem saatini kontrol edin; alternatif giriş yöntemini deneyin."],
                ["Kayıt ilerlemesi yok", "Bulut senkronizasyonu kapalı veya yanlış prefix", "Kayıt klasörünü prefix içinde bulup yedekleyin; doğru hesapla giriş yaptığınızdan emin olun; Windows'taki kayıtla karşılaştırın."],
                ["Ses yok veya cızırtılı", "PipeWire/PulseAudio yönlendirmesi, oyun ayarı veya Proton", "Sistem ses aygıtını ve oyun içi ses çıkışını kontrol edin; farklı çıkış deneyin; güncellemelerinizi yükleyin; gerekirse farklı Proton sürümü deneyin."],
                ["Steam kütüphanesi kayboldu veya oyunlar açılmıyor", "NTFS kitaplığı, izin veya sembolik bağlantı sorunu", "Kütüphaneyi Linux dosya sistemine taşıyın; Steam'de klasörü yeniden ekleyip dosyaları doğrulayın."],
                ["Anti-cheat hatası veya oyundan atılma", "Desteklenmeyen çekirdek seviyesi anti-cheat", "Linux'ta çözümü yoktur; Windows/dual boot kullanın. Atlatma, sanal makine gizleme veya enjeksiyon denemeyin."],
                ["Flatpak uygulaması oyun dosyasını göremiyor", "Flatpak sandbox izinleri", "Oyunu ev dizininde tutun; Flatseal veya flatpak override ile yalnızca gerekli klasöre erişim verin; tüm dosya sistemini açmayın."],
                ["Disk hızla doluyor", "Prefix'ler, shader önbelleği veya eski Proton sürümleri", "du -sh ile compatdata ve shadercache klasörlerini inceleyin; yedeklediğiniz eski prefix'leri ve kullanılmayan Proton sürümlerini silin."]
              ],
              en: [
                ["Game does not start or exits immediately", "Proton version, missing dependency, or broken prefix", "Verify files first; try Experimental/GE-Proton for that game; capture a PROTON_LOG=1 log; install the missing VC++ component with Protontricks."],
                ["Black screen but audio plays", "Fullscreen/resolution, codec, or compositor issue", "Switch the game to windowed mode, try GE-Proton, use Gamescope if needed, and update the GPU driver."],
                ["“No Vulkan device” or low FPS", "Missing driver, missing 32-bit pieces, or software rendering", "Check vulkaninfo --summary; install Mesa/NVIDIA drivers and 32-bit packages; if llvmpipe shows up, fix the driver."],
                ["Stutter in the first minutes, then smooth", "Shader/pipeline compilation", "Wait it out; keep Steam shader pre-caching on; do not delete the game's shader cache."],
                ["Game runs but constantly stutters", "GPU driver, power profile, background load, or no frame cap", "Measure frame time with MangoHud; lower shadows/reflections; try GameMode and a frame cap; check temperatures."],
                ["Controller is not detected", "Steam Input off, permissions, or driver", "Enable Steam Input and test in Big Picture; replug the cable/Bluetooth; use xpadneo for Xbox Bluetooth and current kernel/Steam Input for DualSense."],
                ["Epic/GOG login fails", "Heroic session, WebView, or system clock", "Sign in again in Heroic, update the app, check the system clock, and try the alternative login method."],
                ["Progress is not saved", "Cloud sync off or wrong prefix", "Find and back up the save folder inside the prefix; confirm the right account; compare with the Windows save."],
                ["No sound or crackling", "PipeWire/PulseAudio routing, in-game setting, or Proton", "Check the system audio device and in-game output; try another output; apply updates; try a different Proton version if needed."],
                ["Steam library vanished or games fail", "NTFS library, permissions, or symlink issue", "Move the library to a Linux filesystem; re-add the folder in Steam and verify files."],
                ["Anti-cheat error or kick", "Unsupported kernel-level anti-cheat", "There is no Linux fix; use Windows/dual boot. Do not attempt bypasses, VM hiding, or injection."],
                ["Flatpak app cannot see game files", "Flatpak sandbox permissions", "Keep games in your home folder; grant only the needed folder via Flatseal or flatpak override; do not open the whole filesystem."],
                ["Disk fills up quickly", "Prefixes, shader cache, or old Proton versions", "Inspect compatdata and shadercache with du -sh; delete backed-up old prefixes and unused Proton versions."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Hızlı teşhis komutları",
              en: "Quick diagnostic commands"
            },
            text: "vulkaninfo --summary\nglxinfo -B            # mesa-utils paketi gerekir\ndf -h\nfree -h\nflatpak list --app | grep -Ei 'steam|heroic|lutris|bottles'",
            note: {
              tr: "vulkaninfo çıktısında GPU'nuzu görmüyorsanız veya llvmpipe yazıyorsa oyunların çoğu açılmaz; önce sürücüyü düzeltin. glxinfo -B yalnızca OpenGL bilgisini gösterir; Vulkan için vulkaninfo esastır. Disk doluluğu ve RAM yetersizliği de oyun çökmelerinin sık sebeplerindendir.",
              en: "If vulkaninfo does not show your GPU or reports llvmpipe, most games will not start; fix the driver first. glxinfo -B only shows OpenGL information; vulkaninfo is the key check for Vulkan. Full disks and insufficient RAM are also frequent causes of crashes."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Oyunun kayıtlarını yedekleyin. Ardından tüm başlatma seçeneklerini kaldırın, overlay'leri kapatın ve oyunu Steam'in önerdiği kararlı Proton sürümüyle bir kez başlatın. Böylece yıllar içinde biriken ayarların hangi soruna yol açtığını görürsünüz.",
                en: "Back up the game's saves. Remove every launch option, disable overlays, and launch once with Steam's default stable Proton. This reveals whether accumulated tweaks caused the problem."
              },
              {
                tr: "Oyun dosyalarını doğrulayın ve diskte yeterli alan olduğundan emin olun. Güncelleme yarım kaldıysa veya disk dolduysa belirti genellikle “anında kapanma”dır.",
                en: "Verify the game files and confirm free disk space. An interrupted update or full disk often presents as “exits instantly.”"
              },
              {
                tr: "Hâlâ açılmıyorsa o oyun için Proton Experimental ve GE-Proton'u sırayla deneyin. Her denemede PROTON_LOG=1 ile günlük alın, ilk err: satırına bakın ve ProtonDB'de aynı oyun için güncel bir çözüm var mı kontrol edin.",
                en: "If it still fails, try Proton Experimental and GE-Proton in turn for that game. Capture a log with PROTON_LOG=1 each time, read the first err: line, and check ProtonDB for a recent fix."
              },
              {
                tr: "Sorun devam ediyorsa prefix'i yenilemeyi deneyin: Steam kapalıyken compatdata/<APPID> klasörünü silmek yerine .bak uzantısıyla yeniden adlandırın, Steam'i açıp dosyaları doğrulayın ve oyunu başlatın. Kayıtlarınızın prefix içinde olabileceğini unutmayın.",
                en: "If the problem persists, refresh the prefix: with Steam closed, rename compatdata/<APPID> with a .bak suffix instead of deleting it, reopen Steam, verify files, and launch the game. Remember that saves may live inside the prefix."
              },
              {
                tr: "Hâlâ çözülmediyse sorunu netleştirin: GPU modeli, dağıtım, sürücü sürümü, Proton sürümü, oyunun Steam AppID'si ve günlükteki ilk hata. Bu bilgilerle Proton GitHub, oyunun forumları veya ProtonDB'de arama yapmak, rastgele ayar denemekten çok daha hızlı sonuç verir.",
                en: "If still unresolved, pin down the facts: GPU model, distro, driver version, Proton version, the game's Steam AppID, and the first error in the log. Searching Proton GitHub, game forums, or ProtonDB with those details beats random tweaking."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Prefix'i silmeden önce mutlaka yedek alın",
              en: "Always back up before deleting a prefix"
            },
            text: {
              tr: "Steam Cloud her oyunu kapsamaz; kayıt dosyaları çoğu zaman prefix içindeki Documents veya Saved Games klasöründe tutulur. compatdata klasörünü silmek o oyunun bulut dışı kayıtlarını ve ayarlarını geri dönüşü olmadan yok edebilir. Önce oyunun kayıt klasörünü başka bir yere kopyalayın; prefix'i yeniden adlandırmayı deneyin ve yeni prefix çalıştıktan sonra eski klasörü bir süre bekletip öyle silin.",
              en: "Steam Cloud does not cover every game; save files often live in Documents or Saved Games inside the prefix. Deleting the compatdata folder can permanently erase non-cloud saves and settings. Copy the game's save folder elsewhere first, try renaming the prefix, and wait until the new prefix works before deleting the old folder."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Sorun yokken ayar kurcalamayın",
              en: "Do not tweak what is not broken"
            },
            text: {
              tr: "Çalışan bir oyunda yeni bir Proton sürümüne geçmek, DXVK sürümünü değiştirmek veya on başlatma seçeneği eklemek gereksizdir. Güncellemelerden sonra oyununuz bozulmadıysa hiçbir şeyi değiştirmeden devam edin. Her değişikliği not etmek ve gerekirse geri almak, Linux oyunculuğunda en değerli alışkanlıktır.",
              en: "Switching a working game to a new Proton build, swapping DXVK, or adding ten launch options is unnecessary. If your game is fine after updates, keep going without changing anything. Noting every change and reverting when needed is the most valuable habit in Linux gaming."
            }
          }
        ]
      },
      {
        id: "security-and-maintenance",
        icon: "shield-check",
        title: {
          tr: "Güvenlik, güncelleme ve bakım: oyun kütüphanenizi sağlam tutmak",
          en: "Security, updates, and maintenance: keeping your game library healthy"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'muş gibi görünen her şey güvenli değildir; Wine ile çalıştırılan bir Windows oyunu veya launcher, sizin kullanıcı hesabınızın yetkileriyle çalışır ve ağa erişebilir. Güvenlik planınız üç basit alışkanlığa dayanır: hesapları korumak (iki adımlı doğrulama ve parola yöneticisi), güvenilmeyen çalıştırılabilir dosya ve scriptleri çalıştırmamak ve önemli verileri düzenli yedeklemek. Bu üçü, en pahalı güvenlik yazılımından daha çok iş görür.",
              en: "Not everything on Linux is automatically safe; a Windows game or launcher running under Wine uses your user account's privileges and can reach the network. Your security plan rests on three simple habits: protect accounts (two-factor authentication and a password manager), do not run untrusted executables or scripts, and back up important data regularly. Those three beat the most expensive security software."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Steam, Epic Games, GOG ve Amazon hesaplarında iki adımlı doğrulamayı açın; her hesap için parola yöneticisinde farklı ve uzun bir parola kullanın.",
                en: "Enable two-factor authentication on Steam, Epic Games, GOG, and Amazon; use a unique long password in a password manager for each."
              },
              {
                tr: "Korsan oyunlar, ücretsiz skin/para hileleri, “trainer” ve “aktivasyon aracı” arşivleri en yaygın zararlı yazılım kaynaklarıdır. Bu tür içerikleri Linux'ta da çalıştırmayın; hem hesap yasağı hem de veri hırsızlığı riski taşır.",
                en: "Pirated games, free skin/currency cheats, trainers, and activation tools are leading malware sources. Do not run them on Linux either; they risk both account bans and data theft."
              },
              {
                tr: "Lutris kurulum scriptlerini çalıştırmadan önce okuyun; sudo isteyen, bilinmeyen adreslerden dosya indiren veya sistem dosyalarını değiştiren scriptleri çalıştırmayın. İndirdiğiniz kurulum dosyalarının resmi kaynaktan geldiğini doğrulayın.",
                en: "Read Lutris install scripts before running them; skip scripts that ask for sudo, download from unknown addresses, or modify system files. Verify installers come from official sources."
              },
              {
                tr: "Oyunları, başlatıcıları ve Wine prefix'lerini asla root/sudo ile çalıştırmayın; bu gereksiz yetki, bir hatayı veya zararlıyı tüm sisteme yayabilir.",
                en: "Never run games, launchers, or Wine prefixes as root/sudo; that unnecessary privilege can turn a mistake or malware into system-wide damage."
              },
              {
                tr: "Flatpak uygulamalarının izinlerini ara sıra gözden geçirin; bir oyun yöneticisi yalnızca ihtiyaç duyduğu oyun klasörüne erişmeli, tüm ev dizinine değil. Flatseal veya flatpak override ile izinleri daraltın.",
                en: "Review Flatpak app permissions occasionally; a game manager should access only its games folder, not your entire home directory. Tighten permissions with Flatseal or flatpak override."
              },
              {
                tr: "Güvenmediğiniz bir .exe veya betiği denemek istiyorsanız yalıtılmış bir yöntem kullanın: ayrı bir kullanıcı hesabı, Bottles'ın Flatpak sandbox'ı veya bir sanal makine. Wine'ın kendisi güvenlik sınırı değildir.",
                en: "To try an untrusted .exe or script, use isolation: a separate user account, Bottles' Flatpak sandbox, or a virtual machine. Wine itself is not a security boundary."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Bakım rutini haftalık veya aylık birkaç dakikadan ibarettir: sistem ve Flatpak güncellemelerini uygulayın, ekran kartı sürücüsünü ve Mesa'yı güncel tutun, Proton/GE-Proton sürümlerini güncelleyin ve kullanmadığınız eski sürümleri temizleyin. Büyük bir sürücü veya çekirdek güncellemesinden önce Btrfs anlık görüntüsü veya Timeshift yedeği almak, bir sorun çıktığında dakikalar içinde geri dönmenizi sağlar. Güncellemelerden sonra her oyunun bozulacağını varsaymayın; ama sorun çıkan bir oyunda ilk şüpheli olarak son güncellemeyi not edin.",
              en: "A maintenance routine takes a few minutes weekly or monthly: apply system and Flatpak updates, keep the GPU driver and Mesa current, refresh Proton/GE-Proton builds, and remove old unused ones. Taking a Btrfs snapshot or Timeshift backup before a big driver or kernel update lets you roll back within minutes if something breaks. Do not assume every update will break every game, but when a title fails, note the latest update as your first suspect."
            }
          },
          {
            type: "code",
            label: {
              tr: "Güncelleme, temizlik ve yedekleme için pratik komutlar",
              en: "Practical commands for updates, cleanup, and backups"
            },
            text: "flatpak update\nflatpak uninstall --unused\n\n# Steam prefix'lerinin ve oyun klasörlerinin boyutu:\ndu -sh ~/.local/share/Steam/steamapps/compatdata 2>/dev/null\ndu -sh ~/.var/app/com.valvesoftware.Steam/.local/share/Steam/steamapps/compatdata 2>/dev/null\ndu -sh ~/Games 2>/dev/null\n\n# Örnek: bir oyunun compatdata klasörünü yedekleme (Steam kapalıyken)\ntar -czf ~/Yedekler/steam-prefix-$(date +%F).tar.gz \\\n  ~/.local/share/Steam/steamapps/compatdata/<APPID>",
            note: {
              tr: "Yedekleme örneğindeki yolu kendi kurulumunuza göre düzeltin (Flatpak Steam'de ~/.var/app/... yolu). Yedeği başka bir diskte veya bulutta ayrıca saklayın ve ara sıra geri yüklemeyi deneyerek çalıştığını doğrulayın. flatpak uninstall --unused yalnızca artık hiçbir uygulamanın ihtiyaç duymadığı çalışma zamanlarını kaldırır; oyun verilerinize dokunmaz.",
              en: "Adjust the path in the backup example for your setup (the ~/.var/app/... path for Flatpak Steam). Keep a copy on another disk or in the cloud and occasionally test a restore. flatpak uninstall --unused only removes runtimes no app needs anymore; it does not touch game data."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Steam Cloud bir yedekleme değildir",
              en: "Steam Cloud is not a backup"
            },
            text: {
              tr: "Bulut kaydı yalnızca destekleyen oyunlarda, yalnızca hesabınızla eşleştiğinde ve çoğu zaman sürüm çakışmalarına açık biçimde çalışır. Heroic veya Lutris prefix'lerindeki kayıtlar, emülatörlerin memory card dosyaları, oyun modları ve ayarlar bulutun dışında kalabilir. Ayda bir kayıt klasörlerinizi dışarı kopyalayın; 3-2-1 kuralını (en az iki kopya farklı ortamda, biri çevrimdışı/uzak) uygulamak en sağlam yöntemdir.",
              en: "Cloud saves work only in supported games, only with the right account, and are prone to version conflicts. Saves inside Heroic or Lutris prefixes, emulator memory-card files, mods, and settings may stay outside the cloud. Copy your save folders out monthly; the 3-2-1 rule (at least three copies on two media types, one offsite) is the most robust approach."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "“Linux'ta virüs yok” bir efsanedir",
              en: "“No viruses on Linux” is a myth"
            },
            text: {
              tr: "Linux masaüstü hedeflenmiş zararlı yazılım sayısı Windows'a göre daha azdır; ama bu rehberdeki Wine ve Proton kullanımı, Windows için yazılmış zararlı yazılımların kullanıcı yetkileriyle çalışmasına kapı açar. Tarayıcıdan indirdiğiniz “bedava oyun” paketleri, korsan DLC'ler ve rastgele Discord bağlantıları en riskli kaynaklardır. Şüpheli bir dosyayı çalıştırmadan önce kaynağını ve hash'ini doğrulayın; gerekirse VirusTotal gibi çevrimiçi tarayıcılarla kontrol edin.",
              en: "Desktop Linux sees less targeted malware than Windows, but using Wine and Proton opens a door for Windows malware to run with your user privileges. “Free game” bundles from browsers, pirated DLCs, and random Discord links are the riskiest sources. Verify a suspicious file's origin and hash before running it, and check it with online scanners such as VirusTotal when in doubt."
            }
          }
        ]
      },
      {
        id: "checklist-and-next-steps",
        icon: "list",
        title: {
          tr: "Baştan sona kontrol listesi ve sonraki adımlar",
          en: "End-to-end checklist and next steps"
        },
        blocks: [
          {
            type: "checklist",
            items: [
              {
                tr: "GPU sürücüsü ve Vulkan doğrulandı: vulkaninfo --summary ekran kartınızı gösteriyor, llvmpipe görünmüyor.",
                en: "GPU driver and Vulkan verified: vulkaninfo --summary shows your card and no llvmpipe."
              },
              {
                tr: "Steam kütüphanesi ext4/Btrfs gibi bir Linux dosya sisteminde; NTFS kullanılmıyor ve yeterli boş alan var.",
                en: "Steam library is on a Linux filesystem such as ext4/Btrfs, not NTFS, with enough free space."
              },
              {
                tr: "Steam Play, desteklenen ve desteklenmeyen tüm başlıklar için etkinleştirildi; ilk test oyunu kararlı Proton sürümüyle çalıştırıldı.",
                en: "Steam Play is enabled for supported and unsupported titles; the first test game runs on the stable Proton version."
              },
              {
                tr: "ProtonDB ve gerekiyorsa AreWeAntiCheatYet kontrol edildi; oyuna özel Proton sürümü seçildiyse bu not edildi.",
                en: "ProtonDB and, when relevant, AreWeAntiCheatYet were checked; any per-game Proton version is documented."
              },
              {
                tr: "ProtonUp-Qt veya ProtonPlus kuruldu ve gereken oyun için GE-Proton 11-19 gibi güncel bir sürüm indirildi.",
                en: "ProtonUp-Qt or ProtonPlus is installed and a current build such as GE-Proton 11-19 is downloaded where needed."
              },
              {
                tr: "Lutris (veya Bottles) kuruldu; Steam dışı en az bir oyun ya da .exe kendi prefix'inde çalıştırıldı.",
                en: "Lutris (or Bottles) is installed; at least one non-Steam game or .exe runs in its own prefix."
              },
              {
                tr: "Heroic Games Launcher kuruldu; Epic, GOG veya Amazon hesabı bağlandı ve kütüphane görüntülendi.",
                en: "Heroic Games Launcher is installed; an Epic, GOG, or Amazon account is connected and the library is visible."
              },
              {
                tr: "MangoHud ve GameMode ile en az bir oyunda FPS ve kare süresi ölçüldü; kare sınırı veya VRR ayarı ihtiyaca göre yapıldı.",
                en: "FPS and frame time were measured with MangoHud and GameMode in at least one game; frame cap or VRR was configured as needed."
              },
              {
                tr: "Sistem güncellemeleri, yedekleme ve zorunlu anti-cheat oyunları için dual boot/Windows senaryosu netleştirildi.",
                en: "System updates, backups, and the dual-boot/Windows fallback for mandatory anti-cheat games are planned."
              },
              {
                tr: "Kayıt dosyaları ve prefix'ler için yedek planı yazıldı; Steam Cloud'un tek başına yeterli olmadığı biliniyor.",
                en: "A backup plan for saves and prefixes is written down; Steam Cloud alone is known to be insufficient."
              }
            ]
          },
          {
            type: "steps",
            items: [
              {
                tr: "Bir oyun seçin ve yalnızca onu çalıştırın. İlk başarıdan önce ikinci bir Proton sürümü, overlay veya performans ayarı eklemeyin.",
                en: "Pick one game and run only that. Do not add a second Proton build, overlay, or performance tweak before your first success."
              },
              {
                tr: "İkinci aşamada Steam dışı bir oyunu Heroic veya Lutris ile kurun; farklı mağaza ve prefix mantığını deneyimleyin.",
                en: "Next, install a non-Steam game with Heroic or Lutris to learn store and prefix handling."
              },
              {
                tr: "Üçüncü aşamada MangoHud/GameMode ile ölçüm yapın ve gerçekten ihtiyacınız olan tek bir performans ayarını deneyin.",
                en: "Third, measure with MangoHud/GameMode and try the single performance setting you actually need."
              },
              {
                tr: "Dördüncü aşamada el konsolu, TV veya ikinci bir bilgisayar istiyorsanız Bazzite'ı canlı USB'de deneyin; günlük sisteminizi bozmadan test edin.",
                en: "Fourth, if you want a handheld, TV box, or second machine, try Bazzite from a live USB without touching your daily system."
              },
              {
                tr: "Kurulumunuzu sağlamlaştırın: yedeklerinizi alın, iki adımlı doğrulamayı açın ve çalışan ayarlarınızı bir not dosyasında belgeleyin.",
                en: "Solidify your setup: take backups, enable two-factor authentication, and document your working settings in a notes file."
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS içindeki ilgili sayfalar",
              en: "Related pages on PickFOSS"
            },
            items: [
              {
                href: "category.html?k=gaming",
                external: false,
                label: {
                  tr: "Oyun ve Emülasyon kategorisi",
                  en: "Gaming & Emulation category"
                },
                text: {
                  tr: "Steam, Lutris, Heroic, Bottles, ProtonUp-Qt, MangoHud, RetroArch ve daha fazlasının künyeleri ve kurulum komutları",
                  en: "Profiles and install commands for Steam, Lutris, Heroic, Bottles, ProtonUp-Qt, MangoHud, RetroArch, and more"
                }
              },
              {
                href: "app-search.html",
                external: false,
                label: {
                  tr: "Uygulama Ara",
                  en: "Find an App"
                },
                text: {
                  tr: "Bir oyun veya aracın Linux'ta ve Flathub'da bulunup bulunmadığını sorgulayın",
                  en: "Check whether a game or tool is available on Linux and Flathub"
                }
              },
              {
                href: "distros.html",
                external: false,
                label: {
                  tr: "Linux Dağıtımları",
                  en: "Linux Distributions"
                },
                text: {
                  tr: "Bazzite, CachyOS, Nobara ve diğer 57 dağıtımı filtreleyip karşılaştırın",
                  en: "Filter and compare Bazzite, CachyOS, Nobara, and 57 other distributions"
                }
              },
              {
                href: "chooser.html",
                external: false,
                label: {
                  tr: "Linuxunu Seç",
                  en: "Choose Your Linux"
                },
                text: {
                  tr: "Kullanım alışkanlıklarınıza göre en uygun dağıtımları bulun",
                  en: "Find distributions that match your usage habits"
                }
              },
              {
                href: "article.html?id=linux-installation-guide",
                external: false,
                label: {
                  tr: "Linux Kurulumuna Detaylı Başlangıç",
                  en: "A Detailed Guide to Installing Linux"
                },
                text: {
                  tr: "USB yazıcılar, ISO doğrulama, Secure Boot, dual boot ve ilk açılış",
                  en: "USB writers, ISO verification, Secure Boot, dual boot, and first boot"
                }
              },
              {
                href: "article.html?id=linux-post-install-first-10-steps",
                external: false,
                label: {
                  tr: "Kurulum Sonrası İlk 10 Adım",
                  en: "The First 10 Steps After Installing Linux"
                },
                text: {
                  tr: "Sürücüler, Flatpak, temel uygulamalar, terminal ve yedekleme rutini",
                  en: "Drivers, Flatpak, essential apps, terminal basics, and backup routine"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Sırada ne var?",
              en: "What comes next?"
            },
            text: {
              tr: "Oyunlarınızı Linux'a taşıdıktan sonra sıradaki adım, arkadaşlarınızla oynamak için kendi oyun sunucunuzu veya mod sunucunuzu kurmak olabilir. Kendi bilgisayarınızda bir ev sunucusu kurmayı anlatan rehberimiz Docker, uzak erişim, yedekleme ve güvenlik temellerini adım adım ele alıyor; oyun sunucusu barındırma mantığı da aynı altyapıya oturur.",
              en: "Once your games have moved to Linux, the next step might be hosting a game or mod server for friends. Our home-server guide walks through Docker, remote access, backups, and security on your own hardware; hosting a game server rests on the same foundation."
            }
          },
          {
            type: "cta",
            title: {
              tr: "Oyun araçlarını ve dağıtımları keşfedin",
              en: "Explore gaming tools and distributions"
            },
            text: {
              tr: "Oyun ve Emülasyon kategorisinde Steam, Lutris, Heroic, Bottles, ProtonUp-Qt ve diğer araçların kurulum komutlarına ulaşabilir; Linux Dağıtımları sayfasından size uygun dağıtımı seçebilirsiniz.",
              en: "Find install commands for Steam, Lutris, Heroic, Bottles, ProtonUp-Qt, and more in the Gaming & Emulation category, or pick the right distribution on the Linux Distributions page."
            },
            actions: [
              {
                label: {
                  tr: "Oyun ve Emülasyon",
                  en: "Gaming & Emulation"
                },
                href: "category.html?k=gaming",
                kind: "primary",
                icon: "gamepad-2"
              },
              {
                label: {
                  tr: "Dağıtımını Seç",
                  en: "Choose Your Distro"
                },
                href: "chooser.html",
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
              tr: "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve bir Linux'a yeni başlayanın oyun kurulumunu adım adım gösteriyor: önerilen paketler, ProtonPlus ile GE-Proton kurulumu, Steam'de varsayılan Proton seçimi, ProtonDB, başlatma seçenekleri, Lutris, Heroic ve Bottles. İkinci video Türkçe ve 2026 başında çekilmiş güncel bir rehber: Flatpak kurulumu, ProtonPlus, MangoHud, Steam'de oyun, Epic için Heroic, Steam dışı oyunlar ve EA/Ubisoft için Bottles ile Lutris'i anlatıyor.",
              en: "If you want to follow the written steps visually, use the two videos below. The first is in English and walks a Linux beginner through gaming setup step by step: recommended packages, installing GE-Proton with ProtonPlus, choosing Steam's default Proton, ProtonDB, launch options, Lutris, Heroic, and Bottles. The second is in Turkish, recorded in early 2026: Flatpak setup, ProtonPlus, MangoHud, playing a Steam game, Heroic for Epic, non-Steam titles, and Bottles vs. Lutris for EA/Ubisoft games."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "i-Qds_OwwG4",
                url: "https://www.youtube.com/watch?v=i-Qds_OwwG4",
                title: {
                  tr: "Linux for Beginners - Gaming on Linux! (Steam, Lutris, Heroic, etc.)",
                  en: "Linux for Beginners - Gaming on Linux! (Steam, Lutris, Heroic, etc.)"
                },
                source: {
                  tr: "Yuberz (İngilizce)",
                  en: "Yuberz (English)"
                },
                description: {
                  tr: "Önerilen paketler, ProtonPlus ile GE-Proton kurulumu, Steam'in varsayılan Proton sürümü, ProtonDB, başlatma seçenekleri, Windows sürümünü tercih etme, Lutris, Heroic ve Bottles kullanımını yaklaşık 12 dakikada gösteren başlangıç rehberi.",
                  en: "A beginner-friendly walkthrough covering recommended packages, installing GE-Proton with ProtonPlus, Steam's default Proton, ProtonDB, launch options, running the Windows version over native, and using Lutris, Heroic, and Bottles in about 12 minutes."
                }
              },
              {
                id: "KeENQ6pUMCA",
                url: "https://www.youtube.com/watch?v=KeENQ6pUMCA",
                title: {
                  tr: "Linux'ta Oyun Oynama Rehberi | Steam, ProtonPlus, Heroic, Bottles, Lutris, GOG, EA, Ubisoft Connect",
                  en: "Linux Oyun Rehberi: Steam, ProtonPlus, Heroic, Bottles, Lutris, GOG, EA, Ubisoft Connect"
                },
                source: {
                  tr: "xVentra (Türkçe)",
                  en: "xVentra (Turkish)"
                },
                description: {
                  tr: "Flatpak ile gerekli uygulamaların kurulumu, ProtonDB ve ProtonPlus, MangoHud ayarları, Steam'de oyun, Heroic ile Epic Games, Bottles ile Steam dışı oyunlar ve EA/Ubisoft, Lutris ile oyun odaklı alternatif anlatım.",
                  en: "A Turkish walkthrough covering Flatpak app setup, ProtonDB and ProtonPlus, MangoHud settings, playing on Steam, Epic Games via Heroic, non-Steam games and EA/Ubisoft via Bottles, and Lutris as the game-focused alternative."
                }
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Resmî belgeler ve topluluk kaynakları",
              en: "Official docs and community resources"
            },
            items: [
              {
                href: "https://help.steampowered.com/en/faqs/view/4D0B-4B28-1A17-0A6B",
                external: true,
                label: "Steam Support — Steam Play",
                text: {
                  tr: "Steam Play ve Proton hakkında Valve'nin resmî destek yazısı",
                  en: "Valve's official support article on Steam Play and Proton"
                }
              },
              {
                href: "https://www.protondb.com/",
                external: true,
                label: "ProtonDB",
                text: {
                  tr: "Oyunların Linux/Proton uyumluluk raporları ve kullanıcı ipuçları",
                  en: "Community Linux/Proton compatibility reports and tips per game"
                }
              },
              {
                href: "https://github.com/ValveSoftware/Proton",
                external: true,
                label: "ValveSoftware/Proton",
                text: {
                  tr: "Resmî Proton kaynak kodu ve sürüm notları",
                  en: "Official Proton source and release notes"
                }
              },
              {
                href: "https://github.com/ValveSoftware/Proton/wiki/Changelog",
                external: true,
                label: "Proton Changelog",
                text: {
                  tr: "Hangi oyunların hangi Proton sürümüyle düzeltildiğini gösteren değişiklik günlüğü",
                  en: "Changelog showing which games were fixed in which Proton build"
                }
              },
              {
                href: "https://github.com/GloriousEggroll/proton-ge-custom",
                external: true,
                label: "GE-Proton (GloriousEggroll)",
                text: {
                  tr: "Topluluk Proton sürümleri, sürüm notları ve indirme bağlantıları",
                  en: "Community Proton builds, release notes, and downloads"
                }
              },
              {
                href: "https://www.winehq.org/",
                external: true,
                label: "WineHQ",
                text: {
                  tr: "Wine haberleri, sürüm notları ve indirme sayfaları",
                  en: "Wine news, release notes, and downloads"
                }
              },
              {
                href: "https://appdb.winehq.org/",
                external: true,
                label: "Wine AppDB",
                text: {
                  tr: "Windows uygulamalarının Wine uyumluluk veritabanı",
                  en: "Wine compatibility database for Windows applications"
                }
              },
              {
                href: "https://lutris.net/",
                external: true,
                label: "Lutris",
                text: {
                  tr: "Oyun kütüphanesi, kurulum scriptleri ve topluluk puanları",
                  en: "Game library, install scripts, and community ratings"
                }
              },
              {
                href: "https://github.com/lutris/docs",
                external: true,
                label: "Lutris Docs",
                text: {
                  tr: "Runner kurulumu, DXVK/VKD3D ve sorun giderme belgeleri",
                  en: "Runner setup, DXVK/VKD3D, and troubleshooting docs"
                }
              },
              {
                href: "https://heroicgameslauncher.com/",
                external: true,
                label: "Heroic Games Launcher",
                text: {
                  tr: "Epic, GOG ve Amazon oyunları için resmî site ve indirmeler",
                  en: "Official site and downloads for Epic, GOG, and Amazon games"
                }
              },
              {
                href: "https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/wiki",
                external: true,
                label: "Heroic Wiki",
                text: {
                  tr: "Linux hızlı başlangıç, Wine ayarları ve sık sorulan sorular",
                  en: "Linux quick start, Wine settings, and FAQ"
                }
              },
              {
                href: "https://usebottles.com/",
                external: true,
                label: "Bottles",
                text: {
                  tr: "Windows uygulamaları için şişe (prefix) yöneticisi",
                  en: "Bottle (prefix) manager for Windows apps and games"
                }
              },
              {
                href: "https://github.com/DavidoTek/ProtonUp-Qt",
                external: true,
                label: "ProtonUp-Qt",
                text: {
                  tr: "GE-Proton, Wine-GE ve benzeri runner'ları indirme aracı",
                  en: "Downloader for GE-Proton, Wine-GE, and similar runners"
                }
              },
              {
                href: "https://github.com/Vysp3r/ProtonPlus",
                external: true,
                label: "ProtonPlus",
                text: {
                  tr: "ProtonUp-Qt'ye alternatif modern runner yöneticisi",
                  en: "A modern runner manager as an alternative to ProtonUp-Qt"
                }
              },
              {
                href: "https://github.com/Matoking/protontricks",
                external: true,
                label: "Protontricks",
                text: {
                  tr: "Steam oyunu prefix'lerinde winetricks bileşenleri ve kabuk komutları",
                  en: "Winetricks components and shell access in Steam game prefixes"
                }
              },
              {
                href: "https://github.com/Winetricks/winetricks",
                external: true,
                label: "Winetricks",
                text: {
                  tr: "Wine bağımlılıkları ve ayarları için betik koleksiyonu",
                  en: "Script collection for Wine dependencies and settings"
                }
              },
              {
                href: "https://github.com/flightlessmango/MangoHud",
                external: true,
                label: "MangoHud",
                text: {
                  tr: "Vulkan/OpenGL oyunlarında FPS ve sistem izleme katmanı",
                  en: "FPS and system monitoring overlay for Vulkan/OpenGL games"
                }
              },
              {
                href: "https://github.com/FeralInteractive/gamemode",
                external: true,
                label: "GameMode",
                text: {
                  tr: "Oyun sırasında geçici sistem performans iyileştirmeleri",
                  en: "Temporary system performance optimisations while gaming"
                }
              },
              {
                href: "https://github.com/ValveSoftware/gamescope",
                external: true,
                label: "Gamescope",
                text: {
                  tr: "SteamOS'un kullandığı kompozitör; ölçekleme, kare sınırı ve HDR",
                  en: "The compositor used by SteamOS; scaling, frame limiting, and HDR"
                }
              },
              {
                href: "https://areweanticheatyet.com/",
                external: true,
                label: "AreWeAntiCheatYet",
                text: {
                  tr: "Oyunların anti-cheat uyumluluk durumunu topluluk veritabanı",
                  en: "Community database of game anti-cheat compatibility"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/Steam",
                external: true,
                label: "Arch Wiki — Steam",
                text: {
                  tr: "Steam'in kurulumu, 32-bit kütüphaneler ve ayrıntılı sorun giderme",
                  en: "Steam installation, 32-bit libraries, and detailed troubleshooting"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/Gaming",
                external: true,
                label: "Arch Wiki — Gaming",
                text: {
                  tr: "Wine, Proton, DXVK ve oyun araçları için kapsamlı teknik başvuru",
                  en: "Comprehensive technical reference for Wine, Proton, DXVK, and gaming tools"
                }
              },
              {
                href: "https://docs.bazzite.gg/",
                external: true,
                label: "Bazzite Docs",
                text: {
                  tr: "Bazzite imajları, oyun modu, Flatpak ve katmanlama rehberleri",
                  en: "Guides for Bazzite images, gaming mode, Flatpak, and layering"
                }
              },
              {
                href: "https://wiki.cachyos.org/",
                external: true,
                label: "CachyOS Wiki",
                text: {
                  tr: "CachyOS kurulumu, oyun ayarları, çekirdekler ve AUR notları",
                  en: "CachyOS installation, gaming setup, kernels, and AUR notes"
                }
              },
              {
                href: "https://nobaraproject.org/",
                external: true,
                label: "Nobara Project",
                text: {
                  tr: "Nobara indirmeleri, sürüm notları ve paket yöneticisi bilgileri",
                  en: "Nobara downloads, release notes, and package manager info"
                }
              },
              {
                href: "https://flathub.org/apps/com.valvesoftware.Steam",
                external: true,
                label: "Flathub — Steam",
                text: {
                  tr: "Steam Flatpak sayfası; izinler ve sürüm notları",
                  en: "Steam Flatpak page with permissions and release notes"
                }
              },
              {
                href: "https://www.pcgamingwiki.com/",
                external: true,
                label: "PCGamingWiki",
                text: {
                  tr: "Oyunların kayıt dosyası yolları, başlatma bayrakları ve teknik düzeltmeleri",
                  en: "Save-file paths, launch flags, and technical fixes for games"
                }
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
              tr: "Linux'ta oyun kurulumunu pekiştirmek için iki ek video: ilki İngilizce olarak Lutris ile Linux'ta oyun oynamayı, ikincisi Türkçe olarak Steam, Epic, Battle.net ve GOG gibi platformları Linux'ta çalıştırmayı anlatıyor.",
              en: "Two extras to reinforce gaming setup on Linux: the first shows using Lutris for gaming on Linux in English, the second covers running Steam, Epic, Battle.net, GOG, and other launchers on Linux in Turkish."
            },
            items: [
              {
                id: "k3b0w2yEo34",
                url: "https://www.youtube.com/watch?v=k3b0w2yEo34",
                title: {
                  tr: "How to Use Lutris for Gaming on Linux",
                  en: "How to Use Lutris for Gaming on Linux"
                },
                source: {
                  tr: "Chris Titus Tech (İngilizce)",
                  en: "Chris Titus Tech (English)"
                },
                description: {
                  tr: "Lutris kurulumu, oyun kütüphanesi ve Windows oyunlarını çalıştırma ayarları.",
                  en: "Installing Lutris, managing your game library, and configuring Windows games."
                }
              },
              {
                id: "P7Hb_dWSeVU",
                url: "https://www.youtube.com/watch?v=P7Hb_dWSeVU",
                title: {
                  tr: "Linux Oyun Oynama Rehberi - Her Şeyi Oyna: Steam, Epic, Origin, Ubisoft, Battle.net, GOG",
                  en: "Linux Gaming Guide - Play Everything: Steam, Epic, Origin, Ubisoft, Battle.net, GOG"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Farklı oyun platformlarını Linux'ta çalıştırma yöntemleri ve pratik ipuçları.",
                  en: "Ways to run different game platforms on Linux with practical tips."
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
              tr: "Linux'ta oyun oynamayı güvenilir kaynaklardan araştırmak için resmî proje belgelerine, oyun uyumluluk veritabanlarına ve topluluk kaynaklarına aşağıdan ulaşabilirsiniz.",
              en: "To research Linux gaming from trusted sources, use the official project docs, game compatibility databases, and community resources below."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://github.com/ValveSoftware/Proton",
                external: true,
                label: "Proton (GitHub)",
                text: {
                  tr: "Valve'ın Steam Play için Proton katmanının kaynak kodu ve sürüm notları",
                  en: "Source code and release notes for Valve's Proton layer for Steam Play"
                }
              },
              {
                href: "https://www.protondb.com/",
                external: true,
                label: "ProtonDB",
                text: {
                  tr: "Topluluk oy bildirimlerine dayalı oyun uyumluluk veritabanı",
                  en: "Community reports on game compatibility"
                }
              },
              {
                href: "https://lutris.net/",
                external: true,
                label: "Lutris",
                text: {
                  tr: "Oyun betikleri, kurulumlar ve topluluk veritabanı",
                  en: "Game scripts, installers, and community database"
                }
              },
              {
                href: "https://heroicgameslauncher.com/",
                external: true,
                label: "Heroic Games Launcher",
                text: {
                  tr: "Epic, GOG ve Amazon oyunları için açık kaynak başlatıcı",
                  en: "Open-source launcher for Epic, GOG, and Amazon games"
                }
              },
              {
                href: "https://wiki.winehq.org/",
                external: true,
                label: "WineHQ Wiki",
                text: {
                  tr: "Wine belgeleri, uygulama veritabanı ve sorun giderme",
                  en: "Wine documentation, application database, and troubleshooting"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/Gaming",
                external: true,
                label: "Arch Wiki — Gaming",
                text: {
                  tr: "Sürücüler, Proton, Lutris ve performans araçları için ayrıntılı topluluk rehberi",
                  en: "Detailed community guide to drivers, Proton, Lutris, and performance tools"
                }
              },
              {
                href: "https://areweanticheatyet.com/",
                external: true,
                label: "Are We Anti-Cheat Yet?",
                text: {
                  tr: "Oyunların anti-cheat sistemlerinin Linux uyumluluğu",
                  en: "Linux compatibility of games' anti-cheat systems"
                }
              },
              {
                href: "https://www.pcgamingwiki.com/",
                external: true,
                label: "PCGamingWiki",
                text: {
                  tr: "Oyunların teknik düzeltmeleri, dosya yolları ve başlatma bayrakları",
                  en: "Technical fixes, file paths, and launch flags for games"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bios-uefi-guide",
    order: 7,
    icon: "cpu",
    tone: "plum",
    published: "2026-12-25",
    updated: "2026-12-25",
    readingTime: 23,
    level: { tr: "Orta", en: "Intermediate" },
    title: {
      tr: "BIOS & UEFI Detaylı Kullanım ve Bilinmeyenler",
      en: "BIOS & UEFI: Detailed Usage and the Unknowns"
    },
    summary: {
      tr: "Bilgisayar açılmadan önce çalışan firmware'i adım adım tanıyın: BIOS ile UEFI arasındaki gerçek farklar, Secure Boot, MOK ve TPM'in perde arkası, önyükleme sırası, kritik ayarların anlamı, güncelleme yöntemleri ve kurtarma senaryoları.",
      en: "A step-by-step look at the firmware that runs before your computer boots: the real differences between BIOS and UEFI, how Secure Boot, MOK, and TPM work behind the scenes, boot order, what the critical settings mean, update methods, and recovery scenarios."
    },
    highlights: {
      tr: [
        "BIOS, UEFI, CSM/Legacy ve önyükleme zinciri arasındaki farklar",
        "Secure Boot, shim, MOK, TPM ve BitLocker'ın Linux ile ilişkisi",
        "Sanallaştırma, IOMMU, XMP/EXPO, fan ve önyükleme ayarlarının anlamı",
        "Firmware güncelleme, BIOS şifresi sıfırlama, CMOS ve kurtarma adımları"
      ],
      en: [
        "The differences between BIOS, UEFI, CSM/Legacy, and the boot chain",
        "How Secure Boot, shim, MOK, TPM, and BitLocker relate to Linux",
        "What virtualization, IOMMU, XMP/EXPO, fan, and boot settings actually do",
        "Firmware updates, clearing a BIOS password, CMOS reset, and recovery steps"
      ]
    },
    tags: {
      tr: ["BIOS", "UEFI", "Firmware", "Secure Boot", "TPM", "Önyükleme"],
      en: ["BIOS", "UEFI", "Firmware", "Secure Boot", "TPM", "Booting"]
    },
    sections: [
      {
        id: "what-is-firmware",
        icon: "cpu",
        title: {
          tr: "Firmware nedir, BIOS ile UEFI neden karıştırılıyor?",
          en: "What is firmware, and why are BIOS and UEFI confused?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bilgisayarı açtığınızda işletim sistemi daha yüklenmeden çalışan ilk yazılım firmware'dir. Anakart üzerindeki SPI flash çipinde saklanır; işlemciyi, belleği, diskleri ve çevre birimlerini başlatır, güç ve saat ayarlarını yapar ve işletim sistemini yükleyecek önyükleyiciyi çalıştırır. Halk arasında tamamına “BIOS” dense de günümüz bilgisayarlarının neredeyse tamamı UEFI standardını kullanır.",
              en: "The first software that runs when you press the power button is firmware, before any operating system loads. It lives on an SPI flash chip on the motherboard, initializes the CPU, memory, disks, and peripherals, configures power and clock settings, and then launches the bootloader that loads the operating system. People call all of it “BIOS”, but nearly every modern computer actually uses the UEFI standard."
            }
          },
          {
            type: "p",
            text: {
              tr: "Klasik BIOS 16 bit gerçek kipli, yalnızca klavyeyle kullanılan ve 2 TB üzerindeki disklerde zorlanan eski bir yapıdır. UEFI ise 2000'lerin başında Intel'in EFI çalışmasıyla ortaya çıktı ve 2005'te UEFI Forum çatısı altında standartlaştı. 32/64 bit çalışır; grafik arayüz, GPT diskler, ağ yığını, Secure Boot ve kendi sürücü modelini getirir. Anakart üreticileri menülerde her iki adı da kullandığı için “UEFI BIOS” ifadesini görmeniz normaldir.",
              en: "Classic BIOS is an old design that runs in 16-bit real mode, is navigated only with the keyboard, and struggles with disks larger than 2 TB. UEFI emerged from Intel's EFI work in the early 2000s and was standardized under the UEFI Forum in 2005. It runs in 32/64-bit mode and brings a graphical interface, GPT disks, a network stack, Secure Boot, and its own driver model. Vendors use both names in their menus, so seeing the phrase “UEFI BIOS” is normal."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Özellik", "Klasik BIOS (Legacy)", "UEFI"],
              en: ["Feature", "Classic BIOS (Legacy)", "UEFI"]
            },
            rows: {
              tr: [
                ["Çalışma kipi", "16 bit gerçek kip", "32/64 bit korumalı kip"],
                ["Disk bölümleme", "MBR; 2 TB sınırı, 4 birincil bölüm", "GPT; çok büyük diskler, 128 bölüm"],
                ["Arayüz", "Metin tabanlı, yalnızca klavye", "Grafiksel; fare ve dokunmatik destekli"],
                ["Önyükleme", "MBR sektöründeki küçük önyükleme kodu", "FAT32 ESP içindeki .efi dosyaları"],
                ["Güvenlik", "Disk ve ayar şifresiyle sınırlı", "Secure Boot, imzalı önyükleme, TPM entegrasyonu"],
                ["Ağ desteği", "Yok denecek kadar sınırlı", "PXE, HTTP önyükleme, uzaktan yönetim"],
                ["Güncelleme", "Üretici aracı, USB veya disk", "USB, Windows/Linux (fwupd), ağ üzerinden"]
              ],
              en: [
                ["Operating mode", "16-bit real mode", "32/64-bit protected mode"],
                ["Disk partitioning", "MBR; 2 TB limit, 4 primary partitions", "GPT; very large disks, 128 partitions"],
                ["Interface", "Text-based, keyboard only", "Graphical; mouse and touch support"],
                ["Booting", "Small boot code in the MBR sector", ".efi files on a FAT32 ESP"],
                ["Security", "Limited to disk and settings passwords", "Secure Boot, signed boot, TPM integration"],
                ["Networking", "Virtually none", "PXE, HTTP boot, remote management"],
                ["Updates", "Vendor utility, USB, or disk", "USB, Windows/Linux (fwupd), over the network"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Firmware sürümünü öğrenme (Linux)",
              en: "Check your firmware version (Linux)"
            },
            text: "sudo dmidecode -s bios-version\nsudo dmidecode -s bios-release-date\nsudo dmidecode -s baseboard-product-name",
            note: {
              tr: "Windows'ta msinfo32 yazıp Sistem Bilgisi penceresindeki BIOS Sürümü/Tarihi alanlarına bakabilirsiniz. Güncelleme ararken anakartın tam modelini kullanın.",
              en: "On Windows, run msinfo32 and look at the BIOS Version/Date fields. Use the exact motherboard model when searching for updates."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Menüde gördüğünüz her şey UEFI değildir",
              en: "Not everything in the menu is UEFI"
            },
            text: {
              tr: "Üretici menüsünde CSM (Compatibility Support Module) veya Legacy Boot açıksa firmware eski BIOS uyumluluğunu da çalıştırıyor demektir. Modern bir kurulum için CSM kapalı, saf UEFI kipi tercih edilir; eski bir işletim sistemi veya 32 bit sistem gerekiyorsa açık kalabilir.",
              en: "If CSM (Compatibility Support Module) or Legacy Boot is enabled in the vendor menu, the firmware is also providing old BIOS compatibility. For a modern installation, pure UEFI mode with CSM disabled is preferred; it may stay on only if you need a legacy or 32-bit operating system."
            }
          }
        ]
      },
      {
        id: "boot-chain",
        icon: "git-branch",
        title: {
          tr: "Açılış perdesinin arkası: POST, ESP ve önyükleme zinciri",
          en: "Behind the boot curtain: POST, ESP, and the boot chain"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Güç düğmesine bastığınız andan masaüstünü gördüğünüz ana kadar zincirleme bir dizi adım çalışır. Bu zincirin her halkası bir sonrakine güvenmek zorundadır; Secure Boot tam olarak bu güveni imza kontrolüyle sağlar. Nerede tıkandığını bilmek, “bilgisayar açılmıyor” sorunlarının yarısını daha ilk dakikada ayırmanızı sağlar.",
              en: "A chain of steps runs from the moment you press power until you see the desktop. Every link in this chain has to trust the next one; Secure Boot exists precisely to enforce that trust with signature checks. Knowing where the chain stalls helps you diagnose half of all “the computer will not boot” problems within the first minute."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Güç verilir; anakarttaki güç devreleri işlemciye düzgün voltaj olup olmadığını kontrol eder.",
                en: "Power is applied; the motherboard's power circuitry checks that the CPU receives the correct voltages."
              },
              {
                tr: "Firmware çalışır ve POST (Power-On Self-Test) ile bellek, ekran kartı ve temel donanımı sınar. Hata varsa bip kodu, Q-LED veya ekranda mesaj görürsünüz.",
                en: "Firmware starts and runs POST (Power-On Self-Test) over memory, the GPU, and essential hardware. If something fails you get beep codes, a Q-LED, or an on-screen message."
              },
              {
                tr: "Firmware, NVRAM'deki önyükleme girişlerini (BootOrder) okur ve sıradaki hedefi seçer.",
                en: "Firmware reads the boot entries in NVRAM (BootOrder) and selects the next target."
              },
              {
                tr: "UEFI kipinde seçilen diskteki EFI Sistem Bölümü (ESP, genelde FAT32) içinden önyükleyici çalıştırılır: \\EFI\\BOOT\\BOOTX64.EFI veya Windows Boot Manager, systemd-boot, GRUB gibi bir giriş.",
                en: "In UEFI mode, a bootloader is launched from the EFI System Partition (ESP, usually FAT32) on the selected disk: \\EFI\\BOOT\\BOOTX64.EFI or an entry such as Windows Boot Manager, systemd-boot, or GRUB."
              },
              {
                tr: "Önyükleyici çekirdeği ve initramfs'i yükler. Disk şifreliyse (LUKS) parola bu aşamada istenir.",
                en: "The bootloader loads the kernel and initramfs. If the disk is encrypted (LUKS), the passphrase is requested at this stage."
              },
              {
                tr: "Çekirdek donanım sürücülerini başlatır ve ilk kullanıcı alanı sürecini (init/systemd) çalıştırır.",
                en: "The kernel initializes hardware drivers and starts the first user-space process (init/systemd)."
              },
              {
                tr: "Oturum açma ekranı gelir. Zincir tamamlandı; artık sorumluluk işletim sisteminde ve sizde.",
                en: "The login screen appears. The chain is complete; responsibility now belongs to the operating system and to you."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Sistemin hangi kipte açıldığını kontrol etme",
              en: "Check which mode your system booted in"
            },
            text: "[ -d /sys/firmware/efi ] && echo \"UEFI\" || echo \"Legacy BIOS\"\nlsblk -f | grep -i vfat",
            note: {
              tr: "EFI dizini varsa sistem UEFI kipinde açılmıştır. İkinci komut ESP olabilecek FAT32 bölümlerini gösterir; bölüm etiketi genelde EFI veya SYSTEM olur.",
              en: "If the EFI directory exists, the system booted in UEFI mode. The second command lists FAT32 partitions that could be the ESP; the label is usually EFI or SYSTEM."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Grafik gelmiyorsa önce kabloyu ve ışıkları kontrol edin",
              en: "If there is no picture, check the cable and lights first"
            },
            text: {
              tr: "Anakartta turuncu/kırmızı bir hata LED'i (DRAM, CPU, VGA, BOOT) veya bip kodu varsa firmware ekranına hiç ulaşamamış olabilirsiniz. Monitör kablosunun ekran kartına değil anakart çıkışına takılı olması ya da RAM'in tam oturmaması en sık nedenlerdir.",
              en: "If the motherboard shows an amber/red error LED (DRAM, CPU, VGA, BOOT) or beeps, you may never be reaching the firmware screen. A monitor cable plugged into the motherboard rather than the GPU, or a stick of RAM not fully seated, are the most common causes."
            }
          }
        ]
      },
      {
        id: "entry-keys",
        icon: "key",
        title: {
          tr: "BIOS/UEFI'ye nasıl girilir? Marka tuşları ve Windows'tan giriş",
          en: "How to enter BIOS/UEFI: vendor keys and entering from Windows"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Firmware ayarlarına girmek için bilgisayar açılırken ekranda üretici logosu göründüğü anda belirtilen tuşa basmanız gerekir. Tuş modelden modele değişir; aşağıdaki tablo yaygın örnekleri gösterir, kesin bilgi için anakart veya dizüstü modelinizin kılavuzuna bakın. Tuşa tek seferlik basmak yerine logo kaybolana kadar aralıklarla basmak daha güvenilirdir.",
              en: "To reach firmware settings, press the designated key while the vendor logo is on screen during startup. The key varies by model; the table below lists common examples, so check your motherboard or laptop manual for the exact one. Tapping the key repeatedly until the logo disappears is more reliable than pressing it once."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Üretici", "Masaüstü / anakart tuşu", "Dizüstü tuşu ve not"],
              en: ["Vendor", "Desktop / motherboard key", "Laptop key and note"]
            },
            rows: {
              tr: [
                ["ASUS", "Del veya F2", "F2; bazı modellerde Fn+F2"],
                ["MSI", "Del", "Del; yakalama tuşu olarak F2 de denenebilir"],
                ["Gigabyte / AORUS", "Del", "Del; bazı modellerde F2"],
                ["ASRock", "F2 veya Del", "F2"],
                ["Lenovo", "—", "F1 veya F2; ThinkPad'de Enter ardından F1"],
                ["HP", "—", "F10 (Esc menüsünden de seçilebilir)"],
                ["Dell", "—", "F2; önyükleme menüsü F12"],
                ["Acer", "—", "F2; bazı modellerde Del"],
                ["Microsoft Surface", "—", "Ses açma tuşuna basılı tutup güç düğmesine basın"]
              ],
              en: [
                ["ASUS", "Del or F2", "F2; Fn+F2 on some models"],
                ["MSI", "Del", "Del; F2 also works as a capture key on some models"],
                ["Gigabyte / AORUS", "Del", "Del; F2 on some models"],
                ["ASRock", "F2 or Del", "F2"],
                ["Lenovo", "—", "F1 or F2; on ThinkPad press Enter then F1"],
                ["HP", "—", "F10 (also selectable from the Esc menu)"],
                ["Dell", "—", "F2; boot menu is F12"],
                ["Acer", "—", "F2; Del on some models"],
                ["Microsoft Surface", "—", "Hold Volume Up and press Power"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Windows'ta Ayarlar > Sistem > Kurtarma bölümüne gidin ve Gelişmiş başlatma altındaki “Şimdi yeniden başlat”a tıklayın.",
                en: "In Windows, go to Settings > System > Recovery and click “Restart now” under Advanced startup."
              },
              {
                tr: "Mavi menüde Sorun Giderme > Gelişmiş seçenekler > UEFI Firmware Ayarları yolunu izleyin.",
                en: "In the blue menu, follow Troubleshoot > Advanced options > UEFI Firmware Settings."
              },
              {
                tr: "Yeniden başlat'a bastığınızda bilgisayar doğrudan firmware ekranını açar; tuş yakalamaya çalışmanıza gerek kalmaz.",
                en: "Press Restart and the computer opens the firmware screen directly; you do not have to race the key."
              },
              {
                tr: "Alternatif: Başlat menüsünden Shift tuşuna basılıyken Yeniden başlat'a tıklayın; aynı kurtarma menüsü açılır.",
                en: "Alternative: hold Shift while clicking Restart in the Start menu; the same recovery menu appears."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Linux'tan doğrudan firmware ayarlarına yeniden başlatma",
              en: "Reboot straight into firmware settings from Linux"
            },
            text: "systemctl reboot --firmware-setup",
            note: {
              tr: "Kernel UEFI değişkenlerine yazabiliyorsa çalışır; bazı sistemlerde yönetici yetkisi gerekir. Diğer bir yol: sudo efibootmgr çıktısındaki girişleri incelemek.",
              en: "Works when the kernel can write UEFI variables; some systems require administrator privileges. Another approach is to inspect entries with sudo efibootmgr."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Fast Startup tuş penceresini kaçırtabilir",
              en: "Fast Startup can swallow the key window"
            },
            text: {
              tr: "Windows'ta Fast Startup (hızlı başlatma) açıksa kapatma işlemi aslında yarı uyku gibidir ve açılış çok hızlı olur. Firmware'e giremiyorsanız Shift+Yeniden başlat kullanın, USB'den açmaya çalışıyorsanız BIOS'ta Fast Boot'u geçici olarak kapatın.",
              en: "With Windows Fast Startup enabled, shutting down is more like a partial hibernation and boot is very quick. If you cannot reach firmware, use Shift+Restart; if you are trying to boot from USB, temporarily disable Fast Boot in BIOS."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Ayarlara değil, önyükleme menüsüne ihtiyacınız olabilir",
              en: "You may need the boot menu, not the settings"
            },
            text: {
              tr: "Sadece USB'den tek seferlik açmak istiyorsanız ayarları değiştirmeye gerek yoktur. F8, F11, F12 veya Esc gibi tuşlarla açılan Boot Menu, o oturum için hedef diski seçmenizi sağlar; aşağıdaki bölümde Windows'tan bu menüye ulaşmanın yolunu da bulabilirsiniz.",
              en: "If you only want a one-time boot from USB, you do not need to change settings. The Boot Menu on keys such as F8, F11, F12, or Esc lets you pick a target for that session only; the next section also shows how to reach it from Windows."
            }
          }
        ]
      },
      {
        id: "interface-and-modes",
        icon: "layout-dashboard",
        title: {
          tr: "UEFI arayüzü: EZ Mode, Advanced Mode ve Legacy/CSM",
          en: "UEFI interface: EZ Mode, Advanced Mode, and Legacy/CSM"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Günümüz firmware arayüzleri iki katmanlıdır: açılışta gelen sade EZ Mode ekranı saat, sıcaklık, fan hızı, bellek profili ve önyükleme sırası gibi sık kullanılan bilgileri gösterir; F7 veya “Advanced Mode” ile sekmeli ayrıntılı menüye geçilir. Sekme isimleri üreticiye göre değişse de mantık aynıdır: sistem durumu, gelişmiş donanım ayarları, önyükleme, güvenlik ve çıkış.",
              en: "Modern firmware interfaces have two layers: a simple EZ Mode screen at startup shows clocks, temperatures, fan speeds, memory profiles, and boot order; F7 or “Advanced Mode” opens the tabbed detailed menu. Tab names differ by vendor, but the logic is the same: system status, advanced hardware settings, boot, security, and exit."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Sekme / menü adı", "Tipik içerik", "Dikkat"],
              en: ["Tab / menu name", "Typical contents", "Watch out"]
            },
            rows: {
              tr: [
                ["Main / System Status", "Model, BIOS sürümü, işlemci, bellek, saat", "Güncelleme öncesi sürüm ve modeli not edin"],
                ["Boot", "Önyükleme sırası, Boot Mode, CSM, Fast Boot, Secure Boot girişi", "CSM ve UEFI kipi tutarlı olmalı"],
                ["Advanced", "Sanallaştırma, IOMMU/SVM, SATA kipi, USB, güç yönetimi, TPM", "Buradaki bir değişiklik açılışı engelleyebilir"],
                ["Security", "Yönetici/kullanıcı şifresi, Secure Boot anahtarları, TPM, güvenli önyükleme", "Secure Boot anahtarlarını silmek sistemi açılmaz yapabilir"],
                ["Overclocking / Tweaker", "XMP/EXPO profilleri, voltaj, fan eğrisi, bellek zamanlamaları", "Kararsızlıkta önce XMP'yi kapatın"],
                ["Power / APM", "AC kaybı sonrası açılma, ErP, Wake-on-LAN, USB güç", "Sunucu/NAS için açılış davranışını burada belirleyin"],
                ["Exit", "Save & Exit, Discard, Load Defaults, Boot Override", "Kaydetmeden çıkmak değişiklikleri iptal eder"]
              ],
              en: [
                ["Main / System Status", "Model, BIOS version, CPU, memory, clock", "Note the version and model before an update"],
                ["Boot", "Boot order, Boot Mode, CSM, Fast Boot, Secure Boot entry", "CSM and UEFI mode must be consistent"],
                ["Advanced", "Virtualization, IOMMU/SVM, SATA mode, USB, power management, TPM", "A change here can prevent the system from booting"],
                ["Security", "Admin/user password, Secure Boot keys, TPM, secure boot", "Deleting Secure Boot keys can make the system unbootable"],
                ["Overclocking / Tweaker", "XMP/EXPO profiles, voltages, fan curves, memory timings", "If unstable, disable XMP first"],
                ["Power / APM", "Power-on after AC loss, ErP, Wake-on-LAN, USB power", "Set server/NAS boot behaviour here"],
                ["Exit", "Save & Exit, Discard, Load Defaults, Boot Override", "Leaving without saving cancels changes"]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "Üretici arayüzleri kendi terimlerini kullanır: ASUS “UEFI BIOS Utility”, MSI “Click BIOS”, Gigabyte “UEFI DualBIOS”, Lenovo “Setup Utility” gibi. Menüdeki bir ayarın ne yaptığını bilmiyorsanız önce sağdaki açıklama panelini okuyun; çoğu firmware “F1” veya “Help” ile seçili ayarın açıklamasını gösterir. Emin olmadığınız ayarları kurcalamak yerine ekran görüntüsü alın ve tek tek değiştirin.",
              en: "Vendor interfaces use their own terminology: ASUS calls it “UEFI BIOS Utility”, MSI “Click BIOS”, Gigabyte “UEFI DualBIOS”, and Lenovo “Setup Utility”. If you do not know what a setting does, read the description panel on the right first; most firmware show help for the selected item with F1 or “Help”. Instead of poking at settings you do not understand, take a photo of the screen and change one thing at a time."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "CSM/Legacy kipi eski sorunları geri getirir",
              en: "CSM/Legacy mode brings back old problems"
            },
            text: {
              tr: "CSM açıkken Secure Boot genelde devre dışı kalır, Windows 11 bazı yapılandırmalarda uyarı verir ve Linux kurulum USB'si farklı davranabilir. UEFI kurulumlu bir sistemi sonradan Legacy'ye çevirmek açılış yapamaz hale getirebilir; kip değiştirmeden önce mevcut kurulumun hangi kipte olduğunu mutlaka doğrulayın.",
              en: "With CSM enabled, Secure Boot is usually disabled, Windows 11 may complain in some configurations, and a Linux install USB can behave differently. Switching an existing UEFI installation to Legacy can render it unbootable; always confirm which mode your current system uses before changing it."
            }
          }
        ]
      },
      {
        id: "boot-settings",
        icon: "list",
        title: {
          tr: "Önyükleme sırası, Boot Manager ve NVRAM girişleri",
          en: "Boot order, Boot Manager, and NVRAM entries"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "UEFI, önyükleme seçeneklerini NVRAM'de Boot0001, Boot0002 gibi numaralı girişler olarak saklar ve BootOrder değişkeniyle önceliklendirir. Bir giriş; adını, bağlı olduğu diski, bölümü ve çalıştırılacak .efi dosyasının yolunu içerir. BIOS menüsündeki “Boot Option #1” satırı bu listenin ilk elemanıdır. Windows'u silip yeniden kurduğunuzda eski Windows Boot Manager veya Linux girişleri listede kalabilir.",
              en: "UEFI stores boot options in NVRAM as numbered entries such as Boot0001 and Boot0002, prioritized by the BootOrder variable. An entry contains its name, the disk and partition it belongs to, and the path of the .efi file to execute. The “Boot Option #1” row in the BIOS menu is the first item in that list. When you wipe and reinstall Windows, old Windows Boot Manager or Linux entries can remain listed."
            }
          },
          {
            type: "code",
            label: {
              tr: "Linux'ta önyükleme girişlerini yönetme (efibootmgr)",
              en: "Managing boot entries on Linux (efibootmgr)"
            },
            text: "sudo efibootmgr -v\nsudo efibootmgr -o 0001,0002,0003\nsudo efibootmgr -b 0004 -B\nsudo efibootmgr -n 0002",
            note: {
              tr: "İlk komut tüm girişleri ayrıntılı listeler. İkinci komut BootOrder'ı verdiğiniz sıraya göre yazar; üçüncüsü 0004 numaralı girişi siler; dördüncüsü yalnızca bir sonraki açılışta 0002'yi kullanır (BootNext). Silmeden önce -v çıktısındaki yolu doğrulayın.",
              en: "The first command lists every entry in detail. The second writes BootOrder in the order you give; the third deletes entry 0004; the fourth uses 0002 only for the next boot (BootNext). Verify the path in the -v output before deleting anything."
            }
          },
          {
            type: "p",
            text: {
              tr: "Yaygın girişler: Windows Boot Manager (\\EFI\\Microsoft\\Boot\\bootmgfw.efi), ubuntu (\\EFI\\ubuntu\\shimx64.efi), fedora (\\EFI\\fedora\\shimx64.efi), Linux Mint (\\EFI\\ubuntu\\grubx64.efi), systemd-boot (\\EFI\\systemd\\systemd-bootx64.efi) ve taşınabilir kurulumlar için \\EFI\\BOOT\\BOOTX64.EFI. Ubuntu tabanlı dağıtımlar sık sık “ubuntu” adlı girişi paylaşır; bu yüzden Mint ve Ubuntu yan yana kurulduğunda iki giriş de aynı shim'i gösterebilir. Bu bir hata değil, ortak EFI dizini kullanımının sonucudur.",
              en: "Common entries include Windows Boot Manager (\\EFI\\Microsoft\\Boot\\bootmgfw.efi), ubuntu (\\EFI\\ubuntu\\shimx64.efi), fedora (\\EFI\\fedora\\shimx64.efi), Linux Mint (\\EFI\\ubuntu\\grubx64.efi), systemd-boot (\\EFI\\systemd\\systemd-bootx64.efi), and \\EFI\\BOOT\\BOOTX64.EFI for portable installs. Ubuntu-based distributions often share the “ubuntu” entry, so when Mint and Ubuntu are installed side by side both entries may point at the same shim. That is not a bug; it is the result of sharing the EFI directory."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Windows Boot Manager'ı silmeyin",
              en: "Do not delete Windows Boot Manager"
            },
            text: {
              tr: "Windows ile dual boot kullanıyorsanız Windows girişini silmek Windows'u açılmaz hale getirmez ama bootloader'ı tamamen bozar. Linux girişini sildiyseniz GRUB'ı yeniden kurmak için canlı USB'den grub-install ve update-grub (Debian/Ubuntu) veya grub-mkconfig komutlarını kullanmanız gerekir. Değişiklikten önce efibootmgr -v çıktısını bir yere kaydedin.",
              en: "If you dual-boot with Windows, deleting the Windows entry will not break Windows itself but can leave the bootloader unusable. If you removed the Linux entry, you will need to reinstall GRUB from a live USB using grub-install and update-grub (Debian/Ubuntu) or grub-mkconfig. Save the output of efibootmgr -v somewhere before making changes."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "USB bellek önyükleme menüsünde görünmüyorsa BIOS'ta Fast Boot'u kapatın ve USB'yi açılıştan önce takın.",
                en: "If the USB drive does not appear in the boot menu, disable Fast Boot in BIOS and plug the USB in before powering on."
              },
              {
                tr: "USB'yi USB 2.0 portuna takın; bazı UEFI firmware'ler USB 3.x denetleyicilerini önyükleme sırasında başlatmaz.",
                en: "Try a USB 2.0 port; some UEFI firmware does not initialize USB 3.x controllers during boot."
              },
              {
                tr: "USB'yi GPT + UEFI olarak yazdığınızdan emin olun; MBR yazılmış bir USB, CSM kapalıyken açılmaz.",
                en: "Make sure the USB was written as GPT + UEFI; an MBR-written USB will not boot with CSM disabled."
              },
              {
                tr: "Secure Boot açıksa imzasız bazı araçlar reddedilir; kurulum medyası için geçici olarak kapatmak gerekebilir.",
                en: "With Secure Boot enabled, some unsigned tools are rejected; you may need to turn it off temporarily for installation media."
              },
              {
                tr: "Bazı dizüstülerde USB önyükleme BIOS'ta ayrı bir seçenekle (USB Boot / Removable Device) etkinleştirilir.",
                en: "On some laptops USB booting is gated behind a separate option (USB Boot / Removable Device) in BIOS."
              }
            ]
          }
        ]
      },
      {
        id: "secure-boot",
        icon: "shield-check",
        title: {
          tr: "Secure Boot, shim, MOK ve Linux: gerçekte ne yapıyor?",
          en: "Secure Boot, shim, MOK, and Linux: what it actually does"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Secure Boot, firmware'nin yalnızca güvenilir anahtarlarla imzalanmış önyükleme yazılımlarını çalıştırmasını sağlar. Amaç, önyükleme zincirine sızmış bir rootkit'in veya önyükleme bölümünü değiştiren bir saldırganın işletim sistemi başlamadan önce kendini çalıştırmasını engellemektir. “Linux'ta çalışmaz” yaygın bir yanlış anlamadır: Ubuntu, Fedora, openSUSE, Debian (shim ile) ve birçok dağıtım Microsoft tarafından imzalanmış shim önyükleyicisi üzerinden Secure Boot ile açılır.",
              en: "Secure Boot makes firmware run only boot software signed with trusted keys. Its goal is to stop a rootkit that has tampered with the boot chain, or an attacker who modified the boot partition, from executing before the operating system starts. “It does not work with Linux” is a common misconception: Ubuntu, Fedora, openSUSE, Debian (via shim), and many other distributions boot with Secure Boot through the Microsoft-signed shim bootloader."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Anahtar / mekanizma", "Ne işe yarar?"],
              en: ["Key / mechanism", "What does it do?"]
            },
            rows: {
              tr: [
                ["PK (Platform Key)", "Firmware'in sahibi olan üst düzey anahtar; KEK'i değiştirme yetkisi verir"],
                ["KEK (Key Exchange Key)", "db ve dbx veritabanlarını güncelleyebilen anahtarlar"],
                ["db (Allowed Signatures)", "Güvenilen imza sahipleri: Microsoft, dağıtım üreticileri, kendi anahtarınız"],
                ["dbx (Forbidden Signatures)", "İptal edilmiş, artık güvenilmeyen imzalar"],
                ["MOK (Machine Owner Key)", "shim'in kendi güven listesi; kullanıcı kendi çekirdek/sürücü anahtarını ekleyebilir"],
                ["shim", "Microsoft imzalı küçük önyükleyici; Sonraki aşamayı MOK veya dağıtım anahtarıyla doğrular"]
              ],
              en: [
                ["PK (Platform Key)", "Top-level key owned by the firmware; authorized to change the KEK"],
                ["KEK (Key Exchange Key)", "Keys allowed to update the db and dbx databases"],
                ["db (Allowed Signatures)", "Trusted signers: Microsoft, distribution vendors, your own key"],
                ["dbx (Forbidden Signatures)", "Revoked signatures that are no longer trusted"],
                ["MOK (Machine Owner Key)", "shim's own trust list; lets the user enroll a custom kernel/driver key"],
                ["shim", "Small Microsoft-signed bootloader; verifies the next stage with a MOK or distro key"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Kendi çekirdeğinizi veya imzasız bir sürücüyü (ör. NVIDIA, VirtualBox, ZFS) kullanacaksanız anahtarı MOK olarak kaydedin: sudo mokutil --import /yol/anahtar.der (veya .pem).",
                en: "If you use your own kernel or an unsigned driver (e.g. NVIDIA, VirtualBox, ZFS), enroll the key as a MOK: sudo mokutil --import /path/key.der (or .pem)."
              },
              {
                tr: "Sistemden bir kez yeniden başlatmanız istenir. Açılışta mavi “Perform MOK management” ekranı gelir; klavye gerekebilir.",
                en: "You will be asked for one reboot. At startup a blue “Perform MOK management” screen appears; a keyboard may be required."
              },
              {
                tr: "“Enroll MOK” > “View key” ile parmak izini kontrol edin, ardından “Continue” > “Yes” deyin.",
                en: "Choose “Enroll MOK”, verify the fingerprint with “View key”, then select “Continue” > “Yes”."
              },
              {
                tr: "İstediğiniz kadar şifre girin; parola yalnızca bu oturumda kullanılır ve kaydedilmez. Ardından yeniden başlatın.",
                en: "Enter a password; it is used only for this session and is not stored. Then reboot."
              },
              {
                tr: "Durumu doğrulayın: mokutil --sb-state veya mokutil --list-enrolled. Windows'ta yönetici PowerShell'de Confirm-SecureBootUEFI.",
                en: "Verify the state with mokutil --sb-state or mokutil --list-enrolled. On Windows, run Confirm-SecureBootUEFI in an elevated PowerShell."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Secure Boot durumunu sorgulama",
              en: "Query Secure Boot status"
            },
            text: "mokutil --sb-state\nmokutil --list-enrolled\n# Windows PowerShell (yönetici)\nConfirm-SecureBootUEFI",
            note: {
              tr: "SecureBoot enabled görüyorsanız Secure Boot etkindir. Bazı sistemlerde kurulumdan sonra anahtar değişikliği için bir kez BIOS'tan “Restore Factory Keys” ya da MOK listesini temizlemek gerekebilir.",
              en: "If you see SecureBoot enabled, Secure Boot is active. On some systems you may need a one-time “Restore Factory Keys” from BIOS or to clear the MOK list after enrollment."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Secure Boot'u kapatmak en kolay değil, en zayıf çözümdür",
              en: "Turning Secure Boot off is the easiest, not the strongest, fix"
            },
            text: {
              tr: "Sürücü veya çekirdek imzası sorununda hemen Secure Boot'u kapatmak yaygın bir alışkanlıktır. Ancak bu, önyükleme zinciri korumasını tamamen devre dışı bırakır ve Windows 11 ile bazı oyunların anti-cheat sistemleri Secure Boot'u isteyebilir. Mümkünse MOK kaydı veya imzalı çekirdek kullanın; kapatmanız gerekiyorsa nedenini not edin ve sorun çözülünce yeniden açın.",
              en: "Disabling Secure Boot at the first driver or kernel signature error is a common habit. It disables the entire boot-chain protection, and Windows 11 plus some game anti-cheat systems may require Secure Boot. Use MOK enrollment or a signed kernel where possible; if you must disable it, note why and turn it back on once the issue is resolved."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Secure Boot neyi korumaz?",
              en: "What does Secure Boot not protect?"
            },
            text: {
              tr: "Secure Boot yalnızca önyükleme zincirini korur; kötü amaçlı tarayıcı eklentileri, kullanıcı alanı açıkları veya zayıf parolalar için bir şey yapmaz. Ayrıca anahtarları yönetemeyen eski firmware'lerde saldırgan db anahtarlarını değiştirebilir. Güncel firmware, yönetici şifresi ve imzalı önyükleyici birlikte anlam kazanır.",
              en: "Secure Boot protects only the boot chain; it does nothing about malicious browser extensions, user-space vulnerabilities, or weak passwords. On old firmware that cannot manage keys properly, an attacker may be able to change the db keys. Updated firmware, an administrator password, and a signed bootloader only make sense together."
            }
          }
        ]
      },
      {
        id: "tpm-bitlocker",
        icon: "lock",
        title: {
          tr: "TPM, BitLocker ve Windows 11: Linux kurmadan önce bilmeniz gerekenler",
          en: "TPM, BitLocker, and Windows 11: what to know before installing Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "TPM (Trusted Platform Module), anahtar ve ölçüm saklamak için tasarlanmış küçük bir güvenlik çipidir. Günümüzde iki biçimde gelir: anakartta ayrı bir çip (dTPM) veya işlemci içinde yazılımsal çözüm (Intel PTT, AMD fTPM). Windows 11, TPM 2.0 ve Secure Boot'u zorunlu tutar; BitLocker ise disk şifreleme anahtarını TPM'e bağlayarak bilgisayar çalınması durumunda veriyi korur.",
              en: "A TPM (Trusted Platform Module) is a small security chip designed to store keys and measurements. It comes in two forms today: a discrete chip on the motherboard (dTPM) or a firmware-based implementation inside the CPU (Intel PTT, AMD fTPM). Windows 11 requires TPM 2.0 and Secure Boot, while BitLocker protects data on a stolen computer by tying the disk-encryption key to the TPM."
            }
          },
          {
            type: "p",
            text: {
              tr: "Linux kurulumu veya firmware güncellemesi öncesinde yapılacak en pahalı hata, BitLocker kurtarma anahtarını kontrol etmemektir. Firmware ayarlarında Secure Boot, TPM ya da önyükleme sırası değiştiğinde Windows TPM'deki ölçümlerin artık eşleşmediğini görür ve açılışta 48 haneli kurtarma anahtarını ister. Bu anahtar Microsoft hesabınızda, iş hesabınızda veya kaydettiğiniz bir dosyada olmalıdır; aksi halde Windows diski kilitli kalır.",
              en: "The most expensive mistake before a Linux installation or firmware update is not checking your BitLocker recovery key. When Secure Boot, TPM, or boot order changes in firmware, Windows sees that the TPM measurements no longer match and asks for the 48-digit recovery key at boot. That key must be in your Microsoft account, work account, or a file you saved; otherwise the Windows disk stays locked."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Konu", "Windows'ta", "Linux'ta"],
              en: ["Topic", "On Windows", "On Linux"]
            },
            rows: {
              tr: [
                ["TPM durumu", "tpm.msc veya Get-Tpm", "ls /sys/class/tpm/ veya tpm2_getcap (tpm2-tools)"],
                ["Disk şifreleme", "BitLocker / Cihaz şifrelemesi", "LUKS2 (cryptsetup), systemd-cryptenroll"],
                ["Kurtarma anahtarı", "Microsoft hesabı, AD, dosya", "LUKS başlık yedeği (kritik!)"],
                ["TPM ile otomatik açılış", "BitLocker + TPM", "systemd-cryptenroll --tpm2-device=auto (dikkatli kullanın)"]
              ],
              en: [
                ["TPM status", "tpm.msc or Get-Tpm", "ls /sys/class/tpm/ or tpm2_getcap (tpm2-tools)"],
                ["Disk encryption", "BitLocker / Device encryption", "LUKS2 (cryptsetup), systemd-cryptenroll"],
                ["Recovery key", "Microsoft account, AD, file", "LUKS header backup (critical!)"],
                ["TPM auto-unlock", "BitLocker + TPM", "systemd-cryptenroll --tpm2-device=auto (use cautiously)"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "BitLocker anahtarını kontrol etme ve güncelleme öncesi askıya alma",
              en: "Check BitLocker and suspend it before updates"
            },
            text: "manage-bde -status C:\nmanage-bde -protectors -get C:\nmanage-bde -protectors -disable C: -rebootcount 2\nmanage-bde -protectors -enable C:",
            note: {
              tr: "Bu komutlar yönetici olarak çalıştırılmalıdır. -disable yalnızca iki yeniden başlatma boyunca koruyucuları askıya alır ve kurtarma anahtarıyla otomatik açılışı etkinleştirir; işlemden sonra -enable ile geri açın. PowerShell karşılığı: Suspend-BitLocker -MountPoint 'C:' -RebootCount 2.",
              en: "Run these from an elevated prompt. -disable suspends protectors for two reboots only and enables recovery-key unlock; re-enable with -enable after the work. PowerShell equivalent: Suspend-BitLocker -MountPoint 'C:' -RebootCount 2."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Kurtarma anahtarını sonradan bulmaya çalışmayın",
              en: "Do not wait to look for the recovery key later"
            },
            text: {
              tr: "Kurumsal hesaplarda BitLocker anahtarı kişisel Microsoft hesabında görünmez; şirket portalında veya Entra ID'de olur. Cihazın sahibi siz değilseniz veya kurumsal yönetim varsa firmware'e dokunmadan önce BT ekibine haber verin. Kurtarma anahtarını bulut hesabına güvenmeden ayrıca yazdırıp güvenli bir yerde saklamak en güvenli yoldur.",
              en: "On work accounts the BitLocker key does not appear in your personal Microsoft account; it lives in the company portal or Entra ID. If you do not own the device or it is managed by an organization, contact IT before touching firmware. Printing the recovery key and keeping it somewhere safe, rather than relying only on a cloud account, is the safest route."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "fTPM donmanın bilinen nedeni",
              en: "The known cause of fTPM stutter"
            },
            text: {
              tr: "AMD sistemlerde oyunlarda kısa takılmaların suçlusu bazen fTPM (firmware TPM) olur; AGESA içeren BIOS güncellemeleri bunu çözmek için yayınlanmıştır. Linux tarafında ise systemd-cryptenroll ile TPM2'ye bağlanan LUKS açılışı, fiziksel hırsızlığa karşı direnci azaltır; mümkünse parola + TPM2 kombinasyonu ve güncel yedek başlık kullanın.",
              en: "On AMD systems, brief stutters in games are sometimes caused by the firmware TPM; BIOS updates with newer AGESA code have been released to fix it. On Linux, unlocking LUKS through TPM2 with systemd-cryptenroll reduces resistance to physical theft; prefer a passphrase + TPM2 combination and keep an up-to-date header backup."
            }
          }
        ]
      },
      {
        id: "virtualization-settings",
        icon: "zap",
        title: {
          tr: "Sık kullanılan ayarlar: sanallaştırma, IOMMU, XMP/EXPO, fan ve güç",
          en: "Common settings: virtualization, IOMMU, XMP/EXPO, fan, and power"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "BIOS ekranındaki yüzlerce satırın çoğuna dokunmanız gerekmez; ancak birkaç ayar günlük kullanımda, sanallaştırmada, oyunda ve sunucuda gerçek fark yaratır. Aşağıdaki tablo bu ayarları, hangi menüde aranacağını ve neye dikkat etmeniz gerektiğini özetler. Üretici isimleri değişebilir; örneğin AMD'de sanallaştırma “SVM Mode”, Intel'de “VT-x” olarak geçer.",
              en: "You do not need to touch most of the hundreds of rows in the BIOS screen, but a few settings make a real difference in daily use, virtualization, gaming, and servers. The table below summarizes these settings, where to look for them, and what to watch out for. Vendor names vary; for example, virtualization is “SVM Mode” on AMD and “VT-x” on Intel."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Ayar", "Tipik konum", "Ne işe yarar?", "Öneri"],
              en: ["Setting", "Typical location", "What it does", "Recommendation"]
            },
            rows: {
              tr: [
                ["Intel VT-x / AMD SVM", "Advanced > CPU / OC", "KVM, VirtualBox, WSL2, Docker Desktop için donanım sanallaştırması", "Gerekmiyorsa bile açık bırakın"],
                ["VT-d / AMD-Vi (IOMMU)", "Advanced > Chipset / Northbridge", "GPU geçişi (VFIO), DMA koruması, güvenli cihaz izolasyonu", "GPU geçişi veya güçlü izolasyon istiyorsanız açın"],
                ["Above 4G Decoding / Resizable BAR", "Advanced > PCI", "Modern ekran kartlarına geniş bellek penceresi", "Mümkünse açın; eski kartlarda sorun çıkarabilir"],
                ["XMP / EXPO / DOCP", "EZ Mode veya OC", "RAM'i test edilmiş profil hızında çalıştırır", "Açın; kararsızlıkta kapatıp test edin"],
                ["SATA / NVMe kipi (AHCI, RAID, RST/VMD)", "Advanced > Storage", "Disk denetleyicisi çalışma kipi", "Kurulumdan sonra değiştirmeyin; Linux'ta AHCI"],
                ["Fast Boot", "Boot", "POST'ta bazı cihaz testlerini atlar, açılışı hızlandırır", "Günlükte açık, sorun gidermede kapalı"],
                ["CSM / Legacy Boot", "Boot", "Eski BIOS uyumluluk katmanı", "Modern sistemlerde kapalı"],
                ["Secure Boot", "Boot / Security", "İmzasız önyükleyicileri engeller", "Windows ve çoğu Linux dağıtımı için açık"],
                ["Power On after AC loss / ErP", "Power / APM", "Elektrik kesintisinden sonra otomatik açılış; beklerken güç tüketimi", "Sunucu/NAS'ta açık, masaüstünde size bağlı"],
                ["İntegre GPU / Çoklu monitör", "Advanced > Graphics", "Dahili ekran kartını kapatma veya birincil seçme", "Harici kart varken sorun çıkarırsa kapatın"]
              ],
              en: [
                ["Intel VT-x / AMD SVM", "Advanced > CPU / OC", "Hardware virtualization for KVM, VirtualBox, WSL2, Docker Desktop", "Leave on even if not using it now"],
                ["VT-d / AMD-Vi (IOMMU)", "Advanced > Chipset / Northbridge", "GPU passthrough (VFIO), DMA protection, secure device isolation", "Enable for GPU passthrough or stronger isolation"],
                ["Above 4G Decoding / Resizable BAR", "Advanced > PCI", "Large memory windows for modern GPUs", "Enable if possible; can trouble older cards"],
                ["XMP / EXPO / DOCP", "EZ Mode or OC", "Runs RAM at its tested profile speed", "Enable; disable if you see instability"],
                ["SATA / NVMe mode (AHCI, RAID, RST/VMD)", "Advanced > Storage", "Disk controller operating mode", "Do not change after install; AHCI for Linux"],
                ["Fast Boot", "Boot", "Skips some device tests in POST for faster startup", "On in daily use, off when troubleshooting"],
                ["CSM / Legacy Boot", "Boot", "Old BIOS compatibility layer", "Off on modern systems"],
                ["Secure Boot", "Boot / Security", "Blocks unsigned bootloaders", "On for Windows and most Linux distributions"],
                ["Power On after AC loss / ErP", "Power / APM", "Auto power-on after an outage; standby power draw", "On for servers/NAS, your choice for desktops"],
                ["Integrated GPU / Multi-monitor", "Advanced > Graphics", "Disable the iGPU or choose the primary display", "Disable if a dGPU causes conflicts"]
              ]
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Tek seferde tek ayar değiştirin",
              en: "Change one setting at a time"
            },
            text: {
              tr: "Aynı anda XMP, Secure Boot ve SATA kipini değiştirirseniz bir sorun çıktığında hangisinin neden olduğunu bulamazsınız. Değişiklik öncesi ayarların fotoğrafını çekin; sistem açılmazsa “Load Optimized Defaults” veya Clear CMOS ile geri dönün. Özellikle kurulum yaptıktan sonra depolama kipini değiştirmek kurulu sistemi açılmaz hale getirebilir.",
              en: "If you change XMP, Secure Boot, and the SATA mode at the same time, you will not know which one caused a problem. Take a photo of the settings before changing anything; if the system fails to boot, restore with “Load Optimized Defaults” or a Clear CMOS. Changing the storage mode after an installation in particular can make the installed system unbootable."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Intel VMD/RST Linux kurulumunda diskleri gizleyebilir",
              en: "Intel VMD/RST can hide disks during Linux installation"
            },
            text: {
              tr: "Bazı yeni Intel platformlarda VMD (Volume Management Device) veya RST açıkken Linux kurulum ve canlı ortam diskleri görmez. Kurulum öncesi BIOS'ta VMD'yi kapatmak veya uygun sürücüyü eklemek gerekir. Windows'ta RST ile kurulmuş bir sistemi AHCI'ye çevirmek için önce Windows'ta güvenli kipte msconfig üzerinden güvenli önyüklemeyi etkinleştirmek ya da gerekli kayıt değişikliğini yapmak gerekebilir.",
              en: "On some recent Intel platforms, Linux installers and live environments cannot see disks while VMD (Volume Management Device) or RST is enabled. You need to disable VMD in BIOS or add the appropriate driver before installing. Converting a Windows install from RST to AHCI may require enabling Safe Boot via msconfig in Safe Mode first or applying the relevant registry change."
            }
          }
        ]
      },
      {
        id: "firmware-updates",
        icon: "download",
        title: {
          tr: "Firmware (BIOS) güncelleme: güvenli yöntemler ve riskler",
          en: "Firmware (BIOS) updates: safe methods and risks"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Firmware güncellemeleri güvenlik açıklarını kapatır, işlemci mikro kodunu yeniler, bellek uyumluluğunu ve kararlılığı artırır, bazen de yeni CPU desteği getirir. Buna karşılık yanlış model firmware'i yazmak veya işlemi yarıda kesmek anakartı kullanılamaz hale getirebilir. Güncelleme yalnızca üreticinin resmî sayfasındaki modelinize ait dosyayla ve mümkünse güç kesintisine karşı korunarak yapılmalıdır.",
              en: "Firmware updates close security holes, refresh CPU microcode, improve memory compatibility and stability, and sometimes add support for new CPUs. On the other hand, flashing firmware for the wrong model or interrupting the process can leave the motherboard unusable. Only update with the file for your exact model from the vendor's official page, preferably with protection against power loss."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Anakart veya dizüstü modelini kesin olarak belirleyin (sudo dmidecode -s baseboard-product-name ya da kutunun etiketi) ve üreticinin destek sayfasındaki en son sürümle karşılaştırın.",
                en: "Identify your exact motherboard or laptop model (sudo dmidecode -s baseboard-product-name or the box label) and compare it with the latest version on the vendor's support page."
              },
              {
                tr: "Sürüm notlarını okuyun: yalnızca güvenlik düzeltmesi mi, yoksa başka bir güncellemenin önkoşulu mu? Bazı üreticiler sıralı (önce ara sürüm) yükleme ister.",
                en: "Read the release notes: is it only a security fix or a prerequisite for another update? Some vendors require sequential flashing through an intermediate version."
              },
              {
                tr: "Dizüstünü fişe takın ve mümkünse pilin yeterli olduğundan emin olun; masaüstünde kesintisiz güç kaynağı (UPS) varsa kullanın.",
                en: "Plug the laptop into AC and make sure the battery has charge; use a UPS on a desktop if you have one."
              },
              {
                tr: "BitLocker açıksa kurtarma anahtarını hazırda tutun ve güncelleme öncesi koruyucuları askıya alın.",
                en: "If BitLocker is active, keep the recovery key at hand and suspend protectors before updating."
              },
              {
                tr: "Üreticinin yöntemini kullanın: Windows aracı, FAT32 USB üzerinden BIOS içi Q-Flash/M-Flash/EZ Flash veya açılışta BIOS Flashback düğmesi.",
                en: "Use the vendor's method: a Windows utility, in-BIOS Q-Flash/M-Flash/EZ Flash from a FAT32 USB, or the BIOS Flashback button at power-on."
              },
              {
                tr: "Güncelleme sonrası ilk açılışta ayarlar sıfırlanmış olabilir. XMP/EXPO, sanallaştırma, Secure Boot ve önyükleme sırasını kontrol edin; gerekirse önceki ayarları geri yükleyin (profiller genelde güncellemeden sonra uyumsuz olabilir).",
                en: "Settings may be reset on the first boot after an update. Check XMP/EXPO, virtualization, Secure Boot, and boot order; restore your previous settings if needed (profiles often do not survive updates)."
              },
              {
                tr: "Sistem açıldıktan sonra yeni sürümü doğrulayın ve kararlılığı bir süre gözlemleyin.",
                en: "After the system boots, verify the new version and observe stability for a while."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Linux'ta fwupd ile firmware güncelleme",
              en: "Updating firmware with fwupd on Linux"
            },
            text: "sudo apt install fwupd\nfwupdmgr get-devices\nfwupdmgr refresh --force\nfwupdmgr get-updates\nfwupdmgr update",
            note: {
              tr: "fwupd yalnızca üreticinin LVFS'ye (Linux Vendor Firmware Service) yüklediği cihazları güncelleyebilir. Bazı üreticiler yalnızca Windows aracı sunar; bu durumda üreticinin USB yöntemini kullanın. fwupdmgr get-devices çıktısında “UEFI dbx” gibi güvenlik güncellemeleri de görünebilir.",
              en: "fwupd can only update devices for which the vendor publishes firmware on LVFS (Linux Vendor Firmware Service). Some vendors only offer a Windows tool; in that case use the vendor's USB method. The fwupdmgr get-devices output may also list security updates such as “UEFI dbx”."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Yöntem", "Artıları", "Eksileri / Riskler"],
              en: ["Method", "Pros", "Cons / Risks"]
            },
            rows: {
              tr: [
                ["Üretici Windows aracı", "Resmî, geniş destek, otomatik model kontrolü", "Windows gerekir; bazı araçlar arka planda ek yazılım kurar"],
                ["USB + BIOS içi araç (Q-Flash, M-Flash, EZ Flash)", "İşletim sisteminden bağımsız, çevrimdışı", "Doğru dosyayı seçmek ve FAT32 biçimlendirmek gerekir"],
                ["BIOS Flashback / kurtarma düğmesi", "CPU/RAM olmadan bazı kartlarda çalışır; tuğla durumunda kurtarıcı", "Her kartta yoktur; dikkatli model kontrolü şart"],
                ["fwupd / LVFS", "Linux içinden tek komut, imzalı paketler", "Yalnızca destekleyen donanımlar; laptop desteği sınırlı olabilir"],
                ["Windows Update / OEM güncelleme", "Kullanıcı için kolay", "Sürüm notlarını göstermez, zamanlamayı siz seçemezsiniz"]
              ],
              en: [
                ["Vendor Windows utility", "Official, broad support, automatic model checks", "Requires Windows; some tools install extra software in the background"],
                ["USB + in-BIOS utility (Q-Flash, M-Flash, EZ Flash)", "Independent of the OS, works offline", "Requires picking the right file and formatting as FAT32"],
                ["BIOS Flashback / recovery button", "Works without CPU/RAM on some boards; rescues a brick", "Not available on every board; exact model check is essential"],
                ["fwupd / LVFS", "Single command from Linux, signed packages", "Only supported hardware; laptop support may be limited"],
                ["Windows Update / OEM updater", "Easy for end users", "Does not show release notes; you cannot pick the timing"]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Güncelleme sırasında gücü kesmeyin",
              en: "Do not cut power during an update"
            },
            text: {
              tr: "Firmware yazma işlemi sırasında yeniden başlatmak, USB'yi çıkarmak veya elektriği kesmek yarım kalmış bir firmware bırakabilir. Dizüstünde pil takılı ve adaptör bağlı olsun; masaüstünde güç düğmesine dokunmayın. İşlem bittikten sonra bazı kartlar “CMOS Clear” veya ilk açılışta bellek eğitimi (memory training) nedeniyle 1-2 dakika siyah ekranda kalabilir; bu normaldir.",
              en: "Rebooting, unplugging the USB drive, or cutting power while firmware is being written can leave it half-flashed. On a laptop keep the battery in and the adapter connected; on a desktop do not touch the power button. After flashing, some boards may show a black screen for 1–2 minutes during memory training or a CMOS reset; that is normal."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Mikro kod bazen BIOS'tan ayrı gelir",
              en: "Microcode sometimes arrives separately from BIOS"
            },
            text: {
              tr: "İşlemci güvenlik yamaları (ör. Spectre/Meltdown sınıfı açıklar) hem BIOS güncellemesi hem de Linux tarafında intel-ucode veya amd-ucode paketiyle gelebilir. Dağıtımınızın mikro kod paketini güncel tutmak BIOS'u her zaman güncelleyemeseniz bile önemli bir katman sağlar; ancak kalıcı firmware düzeltmeleri için üretici BIOS'u gerekir.",
              en: "CPU security patches (for example Spectre/Meltdown-class issues) can come both through a BIOS update and on Linux through the intel-ucode or amd-ucode package. Keeping your distribution's microcode package current adds an important layer even when you cannot always update the BIOS; durable firmware fixes still require a vendor BIOS."
            }
          }
        ]
      },
      {
        id: "bios-password",
        icon: "key",
        title: {
          tr: "BIOS şifresi, yönetici şifresi ve unutulduğunda ne olur?",
          en: "BIOS password, administrator password, and what happens when you forget it"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Firmware'de birkaç farklı şifre türü vardır ve karıştırılmaları pahalıya patlayabilir. Kullanıcı (power-on) şifresi bilgisayarın açılmasını engeller; yönetici (supervisor) şifresi ayarların değiştirilmesini engeller; HDD/SSD şifresi diskin kendi denetleyicisine yazılır ve şifre olmadan disk okunamaz; Secure Boot anahtar şifresi ise anahtar değişikliklerini korur. Kurumsal cihazlarda yönetici şifresi genelde BT biriminde saklanır ve kullanıcıya verilmez.",
              en: "Firmware has several distinct password types, and confusing them can be expensive. A user (power-on) password stops the computer from starting; a supervisor (administrator) password stops settings from being changed; an HDD/SSD password is written to the disk's own controller and makes the disk unreadable without it; a Secure Boot key password protects key changes. On corporate devices the administrator password is usually kept by IT and not shared with the user."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Şifre türü", "Neyi korur?", "Unutulursa"],
              en: ["Password type", "What it protects", "If forgotten"]
            },
            rows: {
              tr: [
                ["Kullanıcı / power-on", "Açılışı", "CMOS sıfırlama veya servis desteğiyle kaldırılabilir"],
                ["Yönetici / supervisor", "Firmware ayarlarını", "Anakart üreticisinin servis prosedürü gerekir"],
                ["HDD / SSD (ATA) şifresi", "Diskin kendisini", "Disk kalıcı olarak kilitlenebilir; yedek yoksa veri gider"],
                ["Secure Boot key / MOK şifresi", "Anahtar değişikliklerini", "Anahtarlar silinip yeniden yüklenebilir, dikkatli olun"],
                ["Windows BitLocker", "Disk içeriğini (TPM ile)", "Kurtarma anahtarı olmadan veri erişilemez"]
              ],
              en: [
                ["User / power-on", "Startup", "Removable via CMOS reset or service support"],
                ["Admin / supervisor", "Firmware settings", "Requires the motherboard vendor's service procedure"],
                ["HDD / SSD (ATA) password", "The disk itself", "The disk can stay locked permanently; data is lost without a backup"],
                ["Secure Boot key / MOK password", "Key changes", "Keys can be cleared and reloaded, carefully"],
                ["Windows BitLocker", "Disk contents (via TPM)", "Data is inaccessible without the recovery key"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Bilgisayarı kapatın, fişi çekin ve mümkünse güç düğmesine birkaç saniye basılı tutarak kalan elektriği boşaltın.",
                en: "Shut the computer down, unplug it, and if possible hold the power button for a few seconds to drain residual power."
              },
              {
                tr: "Kasanın yan kapağını açın ve anakart üzerindeki gümüş renkli yuvarlak CMOS pili (CR2032) çıkarın.",
                en: "Open the case side panel and remove the silver coin-cell CMOS battery (CR2032) on the motherboard."
              },
              {
                tr: "Anakartta CLR_CMOS veya CLRTC etiketli iki/üç pinli jumper varsa, iletken bir tornavida veya jumper ile 10-15 saniye kısa devre yapın; bazı kartlarda arka panelde Clear CMOS düğmesi bulunur.",
                en: "If the board has a two/three-pin CLR_CMOS or CLRTC jumper, short it with a jumper or a conductive screwdriver for 10–15 seconds; some boards have a Clear CMOS button on the rear panel."
              },
              {
                tr: "Pili 5-10 dakika sonra geri takın, gücü bağlayın ve ilk açılışta saat/tarih ile ayarları yeniden yapılandırın.",
                en: "Reinsert the battery after 5–10 minutes, reconnect power, and reconfigure the clock/date and settings on first boot."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Disk şifresi ile BIOS şifresini aynı sanmayın",
              en: "Do not confuse a disk password with a BIOS password"
            },
            text: {
              tr: "BIOS'ta “HDD Password” veya “Storage Password” gördüğünüzde bu, diskin donanım düzeyinde kilitlenmesidir. Şifreyi unutursanız CMOS sıfırlamak işe yaramaz; disk başka bir bilgisayara takıldığında da şifre ister. Bu özelliği yalnızca şifreyi güvenle saklayabilecekseniz ve diski başka bir sisteme taşımayacaksanız kullanın.",
              en: "If you see “HDD Password” or “Storage Password” in BIOS, that is a hardware-level disk lock. Forgetting it makes a CMOS reset useless; moving the disk to another computer will still ask for the password. Use this only if you can store the password safely and will not move the disk to another system."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "CMOS sıfırlama masum değildir",
              en: "Clearing CMOS is not harmless"
            },
            text: {
              tr: "CMOS sıfırlama BIOS ayarlarını fabrika değerlerine döndürür: önyükleme sırası değişir, Secure Boot kapanabilir, TPM yeniden ölçüm yapar ve BitLocker kurtarma anahtarı isteyebilir. Sunucu veya NAS'ta kullanılan RAID/disk kipi ayarları da sıfırlanabilir. Sıfırlamadan önce ayarların fotoğrafını çekin ve BitLocker anahtarınızın elinizde olduğundan emin olun.",
              en: "Clearing CMOS restores BIOS defaults: boot order changes, Secure Boot may turn off, the TPM re-measures and BitLocker may ask for its recovery key. RAID/storage mode settings used on a server or NAS can also reset. Photograph your settings before clearing and make sure you have your BitLocker key."
            }
          }
        ]
      },
      {
        id: "recovery",
        icon: "alert-circle",
        title: {
          tr: "Kurtarma senaryoları: görüntü yok, boot döngüsü ve tuğla riski",
          en: "Recovery scenarios: no display, boot loop, and brick risk"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Firmware kaynaklı sorunların çoğunun belirtisi benzerdir: ekran gelmez, açılış döngüsüne girer veya “No bootable device” mesajı görürsünüz. Panik yapmadan önce belirtiyi en olası nedene eşlemek, gereksiz CMOS sıfırlamalarının ve veri kaybının önüne geçer. Aşağıdaki tablo en sık karşılaşılan durumları özetler.",
              en: "Most firmware-related problems look similar: no picture, a boot loop, or a “No bootable device” message. Matching the symptom to the most likely cause before panicking avoids unnecessary CMOS resets and data loss. The table below summarizes the most common situations."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Belirti", "Olası neden", "İlk adım"],
              en: ["Symptom", "Likely cause", "First step"]
            },
            rows: {
              tr: [
                ["Güç geliyor, ekran yok", "RAM/XMP sorunu, ekran kartı kablosu, monitör girişi", "Kabloyu ve girişi kontrol edin; RAM'i tek modüle indirin, Clear CMOS deneyin"],
                ["Açılış döngüsü (boot loop)", "Bellek eğitimi, güncelleme sonrası uyumsuz ayar, bozuk önyükleyici", "XMP'yi kapatın, Clear CMOS; son değişikliği geri alın"],
                ["“Secure Boot Violation”", "İmzasız önyükleyici veya eksik MOK/anahtar", "MOK kaydını yapın ya da Secure Boot'u geçici kapatın"],
                ["“No bootable device”", "CSM/UEFI kipi uyuşmazlığı, silinmiş önyükleme girişi, disk arızası", "Boot Mode'un kurulumla uyumlu olduğunu kontrol edin, efibootmgr -v"],
                ["USB önyüklemede görünmüyor", "Fast Boot, USB 3.0 başlatılmaması, MBR/GPT uyumsuzluğu", "Fast Boot'u kapatın, USB 2.0 portu ve GPT yazımı deneyin"],
                ["Windows BitLocker kurtarma ekranı", "Firmware/TPM değişikliği", "Kurtarma anahtarını girin, ardından BitLocker'ı yönetin"],
                ["Güncelleme sonrası açılmıyor", "Yarım kalan flash veya sıfırlanan ayar", "BIOS Flashback/dual BIOS/kurtarma USB'si ile yeniden yazın"],
                ["Aşırı ısınma / sürekli fan", "Fan kablosu, fan eğrisi, termal macun", "Fan bağlantısını ve eğriyi kontrol edin; gerekirse servis"]
              ],
              en: [
                ["Power on, no display", "RAM/XMP issue, GPU cable, monitor input", "Check cable and input; test one RAM stick, try Clear CMOS"],
                ["Boot loop", "Memory training, bad setting after an update, broken bootloader", "Disable XMP, clear CMOS; revert the last change"],
                ["“Secure Boot Violation”", "Unsigned bootloader or missing MOK/key", "Enroll the MOK or temporarily disable Secure Boot"],
                ["“No bootable device”", "CSM/UEFI mode mismatch, deleted boot entry, disk failure", "Check Boot Mode matches the installation, run efibootmgr -v"],
                ["USB not shown in boot", "Fast Boot, USB 3.0 not initialized, MBR/GPT mismatch", "Disable Fast Boot, try a USB 2.0 port and GPT writing"],
                ["Windows BitLocker recovery screen", "Firmware/TPM change", "Enter the recovery key, then manage BitLocker"],
                ["Won't start after an update", "Interrupted flash or reset settings", "Reflash via BIOS Flashback/dual BIOS/recovery USB"],
                ["Overheating / fan always on", "Fan cable, fan curve, thermal paste", "Check fan connection and curve; service if needed"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Tüm gücü kesin (fiş + varsa güç kaynağı düğmesi) ve anakarttaki güç LED'i sönene kadar bekleyin.",
                en: "Cut all power (cable + PSU switch if present) and wait until the motherboard power LED goes off."
              },
              {
                tr: "Statik elektrikten korunmak için metal bir yüzeye dokunun; anakarta çıplak elle mümkünse dokunmayın.",
                en: "Touch a metal surface to discharge static; avoid touching the board with bare hands if possible."
              },
              {
                tr: "Clear CMOS jumper'ını veya arka panel düğmesini kullanın; gerekirse CR2032 pilini çıkarıp 5-10 dakika bekleyin.",
                en: "Use the Clear CMOS jumper or rear-panel button; if needed remove the CR2032 battery and wait 5–10 minutes."
              },
              {
                tr: "Yalnızca bir RAM modülü, dahili ekran (varsa) ve klavyeyle en sade yapılandırmada açmayı deneyin.",
                en: "Try booting with the simplest configuration: one RAM stick, integrated graphics if available, and a keyboard."
              },
              {
                tr: "Sorun sürüyorsa anakartın Q-LED/bip kodunu ve kılavuzdaki anlamını kontrol edin; üreticinin kurtarma prosedürünü uygulayın.",
                en: "If the problem persists, check the board's Q-LED/beep code and its meaning in the manual; follow the vendor's recovery procedure."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Tuğla her zaman kalıcı değildir",
              en: "A brick is not always permanent"
            },
            text: {
              tr: "BIOS güncellemesi yarıda kaldıysa çoğu anakartta DualBIOS (Gigabyte), BIOS Flashback (ASUS), M-Flash/Q-Flash gibi kurtarma yolları vardır; bazı dizüstülerde ise yalnızca yetkili servis yeniden programlayabilir. Kesin çözüm için panikleyip art arda güç döngüsü yapmak yerine üreticinin kılavuzundaki kurtarma adımlarını izleyin. Uzaktan yönetilen sunucularda BMC/IPMI üzerinden kurtarma seçenekleri bulunur.",
              en: "If a BIOS flash was interrupted, many boards offer recovery paths such as DualBIOS (Gigabyte), BIOS Flashback (ASUS), or M-Flash/Q-Flash; some laptops can only be reprogrammed by an authorized service center. Instead of panicking and power-cycling repeatedly, follow the recovery steps in the vendor manual. Remotely managed servers have recovery options through BMC/IPMI."
            }
          }
        ]
      },
      {
        id: "myths-and-misconceptions",
        icon: "circle-help",
        title: {
          tr: "Bilinmeyenler ve şehir efsaneleri",
          en: "The unknowns and urban legends"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Firmware konusunda doğru sanılan pek çok yanlış bilgi dolaşır. Aşağıdaki liste en sık duyulan iddiaları kısa açıklamalarla düzeltir; hangi ayarın gerçekten işe yaradığını bilmek zaman kaybını ve gereksiz risk almayı önler.",
              en: "Plenty of widely repeated firmware claims are simply wrong. The list below corrects the most common ones with short explanations; knowing which settings actually matter saves time and avoids unnecessary risk."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "“BIOS güncellemesi bilgisayarı hızlandırır.” — Genelde fark edilir bir hız artışı olmaz; güncellemeler güvenlik, kararlılık ve uyumluluk içindir. Performans için RAM profili, sürücüler ve termal koşullar daha önemlidir.",
                en: "“A BIOS update speeds up the computer.” — There is usually no noticeable speed gain; updates are for security, stability, and compatibility. RAM profiles, drivers, and thermal conditions matter more for performance."
              },
              {
                tr: "“Clear CMOS zarar verir.” — Ayarları fabrika değerlerine döndürür, donanıma zarar vermez; ancak önyükleme sırasını, güvenlik ayarlarını ve BitLocker durumunu etkileyebilir.",
                en: "“Clearing CMOS does damage.” — It resets settings to factory defaults and does not harm hardware, but it can affect boot order, security settings, and BitLocker state."
              },
              {
                tr: "“CMOS pili firmware'i saklar.” — Pil yalnızca saat ve CMOS ayarlarını besler; firmware kalıcı olarak SPI flash çipindedir. Pil bittiğinde saat sıfırlanır, sistem genelde yine açılır.",
                en: "“The CMOS battery stores the firmware.” — The battery only powers the clock and CMOS settings; firmware lives permanently on the SPI flash chip. When the battery dies the clock resets, but the system usually still boots."
              },
              {
                tr: "“UEFI virüsü diye bir şey yoktur.” — Olabilir. LoJax ve BlackLotus gibi firmware önyükleyici örnekleri gerçek saldırılardı. Güncel firmware, Secure Boot ve yönetici şifresi bu riski azaltır.",
                en: "“There is no such thing as a UEFI virus.” — It exists. Firmware bootkit examples such as LoJax and BlackLotus were real attacks. Updated firmware, Secure Boot, and an administrator password reduce this risk."
              },
              {
                tr: "“Secure Boot yalnızca Windows içindir.” — Hayır. shim ve MOK mekanizması sayesinde Linux dağıtımları Secure Boot ile açılabilir; kendi çekirdeğinizi de imzalayabilirsiniz.",
                en: "“Secure Boot is only for Windows.” — No. Through shim and MOK, Linux distributions boot with Secure Boot enabled; you can even sign your own kernel."
              },
              {
                tr: "“Fast Boot ile Fast Startup aynı şeydir.” — Fast Boot firmware'in POST adımlarını kısaltır; Fast Startup Windows'un kapatma sırasında oturumu yarı uyutmasıdır. Biri BIOS'ta, diğeri Windows ayarlarındadır.",
                en: "“Fast Boot and Fast Startup are the same.” — Fast Boot shortens firmware POST steps; Fast Startup is Windows keeping a partial hibernation on shutdown. One is in BIOS, the other in Windows settings."
              },
              {
                tr: "“TPM beni izler.” — TPM yerel bir kripto çipi ve kendisi veri toplamaz. Uzaktan kanıtlama (remote attestation) senaryoları gizlilik açısından değerlendirilmelidir; ancak günlük disk şifrelemede rolü savunmadır.",
                en: "“The TPM tracks me.” — A TPM is a local crypto chip and does not collect data by itself. Remote attestation scenarios deserve privacy scrutiny, but its role in everyday disk encryption is defensive."
              },
              {
                tr: "“XMP/EXPO açmak garantiyi düşürür.” — Çoğu üretici profilli RAM hızlarını destekler ve garanti kapsamında sayar; yine de kararsızlıkta manuel voltaj denemeleri yerine profili kapatmak en güvenli adımdır.",
                en: "“Enabling XMP/EXPO voids the warranty.” — Most vendors support rated RAM profiles and honour them under warranty; still, disabling the profile is the safest step if you see instability rather than manual voltage tuning."
              }
            ]
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Firmware güvenliği katmanlıdır",
              en: "Firmware security is layered"
            },
            text: {
              tr: "Firmware yazmaya karşı koruma (BIOS Write Protect), imzalı güncelleme, Secure Boot, yönetici şifresi ve güncel mikro kod birlikte çalışır. Windows'ta bazı kartların sunduğu “BIOS Write Protect” seçeneği kötü amaçlı yazılımların firmware'i değiştirmesini zorlaştırır; Linux'ta fwupdmgr security (fwupd'nin HSI özelliği) bu katmanların hangilerinin etkin olduğunu raporlayabilir.",
              en: "BIOS write protection, signed updates, Secure Boot, an administrator password, and current microcode work together. The “BIOS Write Protect” option offered on some Windows boards makes it harder for malware to change firmware; on Linux, fwupdmgr security (fwupd's HSI feature) can report which of these layers are active."
            }
          }
        ]
      },
      {
        id: "checklist",
        icon: "list",
        title: {
          tr: "Kontrol listesi: firmware'e dokunmadan önce ve sonra",
          en: "Checklist: before and after touching firmware"
        },
        blocks: [
          {
            type: "checklist",
            items: [
              {
                tr: "Anakart veya dizüstü modelini ve mevcut BIOS sürümünü not ettim; üreticinin resmî destek sayfasından doğruladım.",
                en: "I noted the motherboard or laptop model and current BIOS version, and verified it on the vendor's official support page."
              },
              {
                tr: "Önemli veriler yedeklendi; BitLocker açıksa kurtarma anahtarı elimde ve güncelleme öncesi koruyucuları askıya aldım.",
                en: "Important data is backed up; if BitLocker is on, I have the recovery key and suspended protectors before updating."
              },
              {
                tr: "Güç kesintisine karşı önlem aldım: dizüstü fişte ve pilli, masaüstünde UPS veya kesintisiz elektrik.",
                en: "I protected against power loss: laptop on AC with battery, desktop on a UPS or stable power."
              },
              {
                tr: "Değiştireceğim ayarların fotoğrafını çektim ve tek seferde tek ayar değiştirdim.",
                en: "I photographed the settings I plan to change and changed one setting at a time."
              },
              {
                tr: "Kurulumun hangi kipte (UEFI/Legacy) olduğunu doğruladım; CSM ayarını bilinçsizce değiştirmedim.",
                en: "I confirmed which mode my installation uses (UEFI/Legacy) and did not blindly change CSM."
              },
              {
                tr: "Güncelleme sonrası XMP/EXPO, Secure Boot, sanallaştırma ve önyükleme sırasını kontrol ettim.",
                en: "After the update I checked XMP/EXPO, Secure Boot, virtualization, and boot order."
              },
              {
                tr: "BIOS yönetici şifresi gibi kritik bilgileri güvenli bir parola yöneticisinde sakladım; disk (ATA) şifresini yalnızca gerekiyorsa kullandım.",
                en: "I stored critical information such as the BIOS administrator password in a secure password manager; I use a disk (ATA) password only if truly needed."
              },
              {
                tr: "Sorun çıkarsa başvuracağım kurtarma adımlarını (Clear CMOS, BIOS Flashback, canlı USB) biliyorum.",
                en: "I know the recovery steps to use if something goes wrong (Clear CMOS, BIOS Flashback, live USB)."
              }
            ]
          },
          {
            type: "cta",
            title: {
              tr: "Sırada Linux kurulumu var",
              en: "Next up: installing Linux"
            },
            text: {
              tr: "Firmware ayarlarınız hazır olduğuna göre USB hazırlama, Secure Boot ve disk bölümleme adımlarıyla kurulum rehberine geçebilirsiniz. Kararsızsanız önce dağıtım seçme testini deneyin.",
              en: "Now that firmware settings are ready, continue with the installation guide covering USB preparation, Secure Boot, and partitioning. If unsure, try the distribution chooser first."
            },
            actions: [
              {
                label: {
                  tr: "Linux kurulum rehberi",
                  en: "Linux installation guide"
                },
                href: "article.html?id=linux-installation-guide",
                kind: "primary",
                icon: "download"
              },
              {
                label: {
                  tr: "Linuxunu Seç testini başlat",
                  en: "Start Choose Your Linux"
                },
                href: "chooser.html",
                kind: "secondary",
                icon: "sparkles"
              }
            ]
          }
        ]
      },
      {
        id: "video-resources",
        icon: "clapperboard",
        title: {
          tr: "Videolu kaynaklar ve rehberler",
          en: "Video sources and guides"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve BIOS/UEFI ayarlarını ekran üzerinde gösteriyor; ikinci video Türkçe ve UEFI BIOS menülerini (Boot Manager, Secure Boot, TPM) ayrıntılı olarak ele alıyor. Monster Notebook cihazı üzerinde çekilmiş olsa da menü mantığı birçok üreticide benzerdir.",
              en: "If you prefer to follow the steps visually, use the two videos below. The first is in English and walks through BIOS/UEFI settings on screen; the second is in Turkish and covers UEFI BIOS menus (Boot Manager, Secure Boot, TPM) in detail. It was recorded on a Monster Notebook device, though the menu logic is similar on many vendors."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "ezubjTO7rRI",
                url: "https://www.youtube.com/watch?v=ezubjTO7rRI",
                title: {
                  tr: "PC BIOS Settings",
                  en: "PC BIOS Settings"
                },
                source: {
                  tr: "ExplainingComputers (İngilizce)",
                  en: "ExplainingComputers (English)"
                },
                description: {
                  tr: "BIOS ile UEFI farkı, yaygın ve gelişmiş ayarlar, XMP profili, sıcaklık takibi ve BIOS şifreleri.",
                  en: "BIOS vs UEFI, common and advanced settings, XMP profiles, temperature monitoring, and BIOS passwords."
                }
              },
              {
                id: "bB38Kdue748",
                url: "https://www.youtube.com/watch?v=bB38Kdue748",
                title: {
                  tr: "Monster Notebook UEFI BIOS Ayarları Rehberi",
                  en: "Monster Notebook UEFI BIOS Settings Guide"
                },
                source: {
                  tr: "Monster Notebook (Türkçe)",
                  en: "Monster Notebook (Turkish)"
                },
                description: {
                  tr: "UEFI BIOS arayüzünde Boot Manager, Secure Boot, TPM yapılandırması ve Setup Utility menülerinin kullanımı.",
                  en: "Using Boot Manager, Secure Boot, TPM configuration, and the Setup Utility menus in a UEFI BIOS interface."
                }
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
              tr: "Konuyu pekiştirmek için iki kısa ek kaynak: biri İngilizce önyükleme ve disk bölümleme temellerini, diğeri Türkçe Secure Boot etkinleştirmeyi anlatıyor.",
              en: "Two short extras to reinforce the topic: one explains booting and partitioning basics in English, the other shows enabling Secure Boot in Turkish."
            },
            items: [
              {
                id: "DwO7dn5iNJ0",
                url: "https://www.youtube.com/watch?v=DwO7dn5iNJ0",
                title: {
                  tr: "BIOS, UEFI, MBR, GPT, Primary, Extended and Logical Partition Types Explained",
                  en: "BIOS, UEFI, MBR, GPT, Primary, Extended and Logical Partition Types Explained"
                },
                source: {
                  tr: "ComputerNetworkingNotes (İngilizce)",
                  en: "ComputerNetworkingNotes (English)"
                },
                description: {
                  tr: "Firmware, POST, önyükleme süreci, MBR/GPT ve bölüm türlerini karşılaştırmalı olarak anlatır.",
                  en: "Compares firmware, POST, the boot process, MBR/GPT, and partition types."
                }
              },
              {
                id: "dI-h4kqypdA",
                url: "https://www.youtube.com/watch?v=dI-h4kqypdA",
                title: {
                  tr: "Secure Boot Nasıl Açılır?",
                  en: "How to Enable Secure Boot?"
                },
                source: {
                  tr: "Techolay (Türkçe)",
                  en: "Techolay (Turkish)"
                },
                description: {
                  tr: "UEFI BIOS'ta Secure Boot durumunu kontrol etme ve etkinleştirme adımları.",
                  en: "Checking Secure Boot status in UEFI BIOS and enabling it step by step."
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
              tr: "Firmware konusunda en güvenilir bilgi üreticinin kılavuzu ve standart kuruluşlarının belgeleridir. Aşağıdaki bağlantılar konuyu daha derinlemesine öğrenmek isteyenler için ücretsiz ve güncel kaynaklardır.",
              en: "The most reliable firmware information comes from vendor manuals and standards bodies. The links below are free, current resources for anyone who wants to go deeper."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://uefi.org/faq",
                external: true,
                label: "UEFI Forum — SSS",
                text: {
                  tr: "UEFI standardının resmî tanımı ve sık sorulan sorular",
                  en: "Official UEFI specification overview and frequently asked questions"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/UEFI",
                external: true,
                label: "Arch Wiki — UEFI",
                text: {
                  tr: "UEFI kurulum yapısı, efibootmgr ve Secure Boot ayrıntıları",
                  en: "UEFI setup details, efibootmgr, and Secure Boot"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/Unified_Extensible_Firmware_Interface/Secure_Boot",
                external: true,
                label: "Arch Wiki — Secure Boot",
                text: {
                  tr: "shim, MOK, kendi anahtarınızı oluşturma ve imzalama adımları",
                  en: "shim, MOK, creating your own keys, and signing steps"
                }
              },
              {
                href: "https://fwupd.org/",
                external: true,
                label: "fwupd / LVFS",
                text: {
                  tr: "Linux üzerinden desteklenen firmware güncellemeleri",
                  en: "Supported firmware updates from Linux"
                }
              },
              {
                href: "https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/",
                external: true,
                label: "Microsoft Learn — BitLocker",
                text: {
                  tr: "BitLocker yönetimi, kurtarma anahtarları ve TPM kullanımı",
                  en: "BitLocker management, recovery keys, and TPM usage"
                }
              },
              {
                href: "https://coreboot.org/",
                external: true,
                label: "coreboot",
                text: {
                  tr: "Açık kaynak firmware projesi; kendi çekirdek firmware'inizi derlemek isteyenler için",
                  en: "Open-source firmware project for building your own coreboot images"
                }
              },
              {
                href: "https://wiki.ubuntu.com/UEFI/SecureBoot",
                external: true,
                label: "Ubuntu Wiki — UEFI/SecureBoot",
                text: {
                  tr: "Ubuntu'da Secure Boot, imzalı çekirdek ve MOK yönetimi",
                  en: "Secure Boot, signed kernels, and MOK management on Ubuntu"
                }
              },
              {
                href: "https://github.com/fwupd/fwupd",
                external: true,
                label: "fwupd (GitHub)",
                text: {
                  tr: "fwupd kaynak kodu, sürüm notları ve sorun takibi",
                  en: "fwupd source code, release notes, and issue tracker"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "privacy-and-security-guide",
    order: 8,
    icon: "lock",
    tone: "ink",
    published: "2026-12-25",
    updated: "2026-12-25",
    readingTime: 41,
    level: { tr: "Orta", en: "Intermediate" },
    title: {
      tr: "Detaylı Gizlilik ve Mahremiyet İpuçları (Veriden Donanıma)",
      en: "Detailed Privacy and Security Tips: From Data to Hardware"
    },
    summary: {
      tr: "Tehdit modelinizden başlayıp hesaplar, tarayıcı, ağ, şifreleme, telefon, yedekleme ve donanım güvenliğine uzanan kapsamlı bir mahremiyet rehberi: hangi aracı neden kullanmalı, hangi ayarı değiştirmeli ve hangi hatalardan kaçınmalısınız?",
      en: "A comprehensive privacy guide that starts with your threat model and moves through accounts, browsers, networking, encryption, phones, backups, and hardware security: which tool to use and why, which setting to change, and which mistakes to avoid."
    },
    highlights: {
      tr: [
        "Tehdit modeli, veri envanteri ve 30 günlük uygulanabilir yol haritası",
        "Parola yöneticisi, 2FA/passkey, tarayıcı ve arama motoru sertleştirme",
        "LUKS, VeraCrypt, Cryptomator, DNS/VPN/Tor ve ağ izolasyonu",
        "Telefon, yedekleme, disk imhası, BIOS/TPM'den fiziksel güvenliğe donanım önlemleri"
      ],
      en: [
        "A threat model, a data inventory, and a practical 30-day roadmap",
        "Password managers, 2FA/passkeys, browser and search-engine hardening",
        "LUKS, VeraCrypt, Cryptomator, DNS/VPN/Tor, and network isolation",
        "Phone, backup, and drive disposal plus hardware measures from BIOS/TPM to physical security"
      ]
    },
    tags: {
      tr: ["Gizlilik", "Mahremiyet", "Güvenlik", "Şifreleme", "VPN", "Tor", "Donanım"],
      en: ["Privacy", "Security", "Encryption", "VPN", "Tor", "Hardware"]
    },
    sections: [
      {
        id: "threat-model",
        icon: "circle-help",
        title: {
          tr: "Tehdit modeli: kime karşı, neyi koruyorsunuz?",
          en: "Threat model: protecting what, from whom?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Gizlilik önlemleri kişiye ve bağlama göre değişir. Reklam takibinden rahatsız olan bir kullanıcının ihtiyaçlarıyla, cihazına el konulma riski taşıyan bir gazetecinin ihtiyaçları aynı değildir. Bu yüzden ilk adım araç indirmek değil, bir tehdit modeli kurmaktır: neyi koruyorsunuz, kimden koruyorsunuz, bu ne kadar olası, sonuçları ne kadar ağır ve ne kadar zahmete girmeye hazırsınız? EFF'nin Surveillance Self-Defense rehberi bu beş soruyu temel alır.",
              en: "Privacy measures depend on the person and the context. Someone annoyed by ad tracking has very different needs from a journalist whose device could be seized. That is why the first step is not downloading a tool but building a threat model: what are you protecting, from whom, how likely is it, how bad are the consequences, and how much trouble are you willing to go to? The EFF's Surveillance Self-Defense guide is built on these five questions."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Neyi korumak istiyorsunuz? Özel yazışmalar, fotoğraflar, banka hesapları, sağlık verileri, kaynak kodları, konum bilgisi… Listeyi somut varlıklar olarak yazın.",
                en: "What do you want to protect? Private conversations, photos, bank accounts, health data, source code, location data… Write the list as concrete assets."
              },
              {
                tr: "Kimden koruyorsunuz? Reklam şirketleri, veri simsarları, internet servis sağlayıcınız, hırsız, tanıdığınız biri, işveren, okul yönetimi veya devlet düzeyi bir aktör olabilir.",
                en: "From whom? It could be advertising companies, data brokers, your internet provider, a thief, someone you know, an employer, school administration, or a state-level actor."
              },
              {
                tr: "Bu tehdit ne kadar olası? Günlük hayatta en sık karşılaşılan riskler genelde hesap ele geçirme, dolandırıcılık, cihaz kaybı ve veri sızıntılarıdır; hedefli saldırılar daha nadirdir ama daha ağırdır.",
                en: "How likely is it? The risks you meet most often are account takeover, fraud, device loss, and data breaches; targeted attacks are rarer but far heavier."
              },
              {
                tr: "Sonuçları ne kadar ağır? Bir fotoğrafın sızması ile banka hesabınızın boşalması veya fiziksel güvenliğinizin tehdit edilmesi aynı önemde değildir.",
                en: "How bad are the consequences? A leaked photo, an emptied bank account, and a threat to your physical safety are not equally serious."
              },
              {
                tr: "Ne kadar zahmete değer? Her önlemi herkese uygulamak sürdürülemez; en yüksek etkili birkaç adımla başlayıp zamanla derinleşmek kalıcı sonuç verir.",
                en: "How much trouble is justified? Applying every measure to everyone is unsustainable; starting with the highest-impact steps and deepening over time produces lasting results."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Tehdit aktörü", "Tipik yetenek", "Öncelikli karşılık"],
              en: ["Threat actor", "Typical capability", "Priority response"]
            },
            rows: {
              tr: [
                ["Reklam ağları / veri simsarları", "Çerezler, parmak izi, konum, satın alma geçmişi", "Tarayıcı sertleştirme, izleyici engelleme, hesap ayarları"],
                ["İnternet servis sağlayıcı (İSS)", "DNS ve trafik meta verisi, IP adresi", "HTTPS, şifreli DNS (DoH/DoT), güvenilir VPN veya Tor"],
                ["Cihaz hırsızı / kayıp", "Fiziksel erişim, disk sökme", "Tam disk şifreleme, ekran kilidi, uzaktan silme, BIOS şifresi"],
                ["Dolandırıcı / kimlik avı", "Sahte e-posta, SMS, sosyal mühendislik", "Parola yöneticisi, 2FA/passkey, dikkatli alışkanlıklar"],
                ["Tanıdık / istismarcı kişi", "Çoğu zaman fiziksel veya hesap erişimi", "Güçlü ekran kilidi, ayrı hesaplar, cihaz izleme taraması"],
                ["İşveren / okul", "Yönetilen cihaz, ağ izleme", "İş ve kişisel veriyi ayırma, kişisel cihaz kullanma"],
                ["Hedefli / devlet düzeyi aktör", "Zararlı yazılım, fiziksel müdahale, veri toplama", "Qubes OS, Tails, Tor, donanım güvenliği, operasyonel disiplin"]
              ],
              en: [
                ["Ad networks / data brokers", "Cookies, fingerprinting, location, purchase history", "Browser hardening, tracker blocking, account settings"],
                ["Internet service provider (ISP)", "DNS and traffic metadata, IP address", "HTTPS, encrypted DNS (DoH/DoT), trusted VPN or Tor"],
                ["Device thief / loss", "Physical access, disk removal", "Full-disk encryption, screen lock, remote wipe, BIOS password"],
                ["Scammer / phishing", "Fake email, SMS, social engineering", "Password manager, 2FA/passkeys, careful habits"],
                ["Someone you know / abuser", "Often physical or account access", "Strong screen lock, separate accounts, stalkerware checks"],
                ["Employer / school", "Managed device, network monitoring", "Separate work and personal data, use personal devices"],
                ["Targeted / state-level actor", "Malware, physical tampering, data collection", "Qubes OS, Tails, Tor, hardware security, operational discipline"]
              ]
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Gizlilik ile güvenlik aynı şey değildir",
              en: "Privacy and security are not the same"
            },
            text: {
              tr: "Güvenlik, verinizin yetkisiz kişilerce değiştirilmesini veya ele geçirilmesini engeller; gizlilik ise hangi bilginin kim tarafından bilinebileceğini kontrol eder. Bir uygulama çok güvenli olabilir ama yine de sizi istediği kadar izleyebilir. Rehberdeki her öneri ikisini birlikte düşünür, ancak hangi amaca hizmet ettiğini bilmek doğru aracı seçmeyi kolaylaştırır.",
              en: "Security prevents unauthorised people from changing or taking your data; privacy controls who can know what about you. An app can be very secure and still track you as much as it likes. Every tip in this guide considers both, but knowing which goal a measure serves makes it easier to pick the right tool."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Mükemmellik değil, sürdürülebilirlik hedefleyin",
              en: "Aim for sustainability, not perfection"
            },
            text: {
              tr: "Hepsini bir haftada yapmaya çalışan kişiler genelde birkaç gün içinde eski alışkanlıklarına döner. Tehdit modelinize göre en yüksek etkili üç beş adımı seçin, bunları alışkanlık haline getirin ve sonraki katmana geçin. Bu rehberin sonundaki 30 günlük plan tam olarak bunun için hazırlandı.",
              en: "People who try to do everything in one week usually fall back into old habits within days. Pick the three to five highest-impact steps for your threat model, turn them into habits, and then move to the next layer. The 30-day plan at the end of this guide exists for exactly that reason."
            }
          }
        ]
      },
      {
        id: "data-inventory",
        icon: "database",
        title: {
          tr: "Veri envanteri: hangi bilginiz nerede duruyor?",
          en: "Data inventory: where does your information actually live?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Korumaya başlamadan önce korunacak şeyin nerede olduğunu bilmek gerekir. Çoğu kişi hesaplarını, telefonundaki uygulamaları, bulut yedeklerini, eski cihazları ve fotoğraf arşivini ayrı ayrı düşündüğü için bazı verilerin varlığını tamamen unutur. Basit bir envanter çıkarmak; hangi hesabın gerçekten gerekli olduğunu, hangi verinin şifrelenmesi gerektiğini ve hangi erişimin kapatılacağını gösterir.",
              en: "Before you start protecting something, you need to know where it is. Most people think about their accounts, phone apps, cloud backups, old devices, and photo archives separately, so they completely forget some data exists. A simple inventory shows which accounts are truly needed, which data must be encrypted, and which access should be closed."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Hesaplar: e-posta, bankacılık, sosyal medya, alışveriş, oyun, devlet hizmetleri, abonelikler. Hangi e-posta adresiyle açıldıklarını not edin.",
                en: "Accounts: email, banking, social media, shopping, gaming, government services, subscriptions. Note which email address each is registered to."
              },
              {
                tr: "Tarayıcı: kayıtlı parolalar, otomatik doldurma verileri, kart bilgileri, geçmiş, yer imleri ve eklentiler.",
                en: "Browser: saved passwords, autofill data, card details, history, bookmarks, and extensions."
              },
              {
                tr: "Telefon: uygulamalar, fotoğraf galerisi, WhatsApp/Signal yedekleri, konum geçmişi, reklam kimliği, bulut senkronizasyonu.",
                en: "Phone: apps, photo gallery, WhatsApp/Signal backups, location history, advertising ID, cloud sync."
              },
              {
                tr: "Bulut ve cihazlar: Google Drive, iCloud, OneDrive, Dropbox, e-posta kutunuzdaki eski ekler, yedek diskler, eski telefon ve dizüstüler.",
                en: "Cloud and devices: Google Drive, iCloud, OneDrive, Dropbox, old attachments in your mailbox, backup drives, old phones and laptops."
              },
              {
                tr: "Mesajlaşma ve iletişim: hangi uygulamada kiminle yazıştığınız, e-posta arşivi, arama geçmişi, kişi listesi.",
                en: "Messaging and communication: who you talk to on which app, email archive, call history, contact list."
              },
              {
                tr: "Finans ve kimlik: banka uygulamaları, kart bilgileri, kimlik ve pasaport taramaları, faturalar, sözleşmeler.",
                en: "Finance and identity: banking apps, card details, scans of ID and passport, invoices, contracts."
              },
              {
                tr: "Ev ve IoT: akıllı hoparlör, kamera, priz, televizyon, araba uygulaması, çocuk oyuncakları ve bunların bulut hesapları.",
                en: "Home and IoT: smart speakers, cameras, plugs, TV, car apps, children's toys, and their cloud accounts."
              },
              {
                tr: "Eski hesaplar: yıllardır açmadığınız forumlar, deneme sürümleri, kullanmadığınız uygulamalar. Bunlar sızıntıların en sık kaynağıdır.",
                en: "Old accounts: forums you have not opened in years, trials, abandoned apps. These are the most common source of breaches."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Hesap verilerinizi kendiniz indirin",
              en: "Download your own account data"
            },
            text: {
              tr: "Google, Meta ve benzeri platformlarda “verilerimi indir” araçları hangi bilgilerin toplandığını görmenizi sağlar. Bu arşiv hem envanter için hem de eski hesapları kapatmadan önce saklamak istediğiniz fotoğraf ve belgeleri kurtarmak için işe yarar. Arşivi indirdikten sonra şifreli bir yerde saklayın, çünkü kendisi de hassas veri içerir.",
              en: "On Google, Meta, and similar platforms, “download your data” tools show you what information they hold. That archive is useful both for your inventory and for rescuing photos and documents you want to keep before closing old accounts. Store the archive encrypted afterwards, because it contains sensitive data itself."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Toplamadığınız veri sızmaz",
              en: "Data you do not collect cannot leak"
            },
            text: {
              tr: "En güçlü gizlilik önlemi veri toplamayı bırakmaktır. Gerekmediği hâlde verdiğiniz telefon numarası, doğum tarihi, adres veya konum izni bir gün bir sızıntıda veya veri simsarı listesinde karşınıza çıkar. Yeni bir hesap açarken veya form doldururken “bu alan gerçekten gerekli mi?” diye sormak çoğu araçtan daha değerlidir.",
              en: "The strongest privacy measure is not collecting data in the first place. A phone number, birth date, address, or location permission you handed over unnecessarily will one day show up in a breach or a data-broker list. Asking “is this field really required?” when signing up or filling a form is worth more than most tools."
            }
          }
        ]
      },
      {
        id: "account-security",
        icon: "key",
        title: {
          tr: "Hesap güvenliği: parola yöneticisi, 2FA ve passkey",
          en: "Account security: password managers, 2FA, and passkeys"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Hesaplarınızın çoğu tek bir parolanın tekrarıyla korunuyorsa, bir sitedeki sızıntı tüm dijital hayatınızı açar. Çözüm daha karmaşık parolalar ezberlemek değil; her hesap için tekil, uzun ve rastgele parolaları sizin yerinize hatırlayacak bir parola yöneticisi kullanmaktır. Parola yöneticisi aynı zamanda kimlik avına karşı da yardımcı olur: sahte bir alan adında otomatik doldurma çalışmaz.",
              en: "If most of your accounts share one reused password, a breach on a single site opens your entire digital life. The answer is not memorising more complex passwords; it is using a password manager that remembers unique, long, random passwords for every account. A password manager also helps against phishing: autofill simply does not trigger on a look-alike domain."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Güçlü yanı", "Dikkat edilmesi gereken"],
              en: ["Tool", "Strength", "Caveat"]
            },
            rows: {
              tr: [
                ["Bitwarden", "Açık kaynak, ücretsiz katman, çapraz platform, paylaşım", "Bulut tabanlı; çok gizli kasalar için kendiniz barındırın (Vaultwarden) veya dışa aktarımı koruyun"],
                ["KeePassXC", "Tamamen çevrimdışı, tek dosya, açık kaynak", "Dosyayı siz senkronize etmelisiniz; kaybolursa yedek şart"],
                ["Proton Pass", "E-posta diğer adları ve şifreli notlarla bütünleşik", "Proton ekosistemine bağımlılık"],
                ["Vaultwarden (kendi sunucunuz)", "Veri sizde, Bitwarden istemcileriyle uyumlu", "Sunucu güncellemesi, yedek ve TLS sorumluluğu sizde"],
                ["Tarayıcı parola yöneticisi", "Kurulum gerektirmez, kullanımı kolay", "Cihazlar arası taşınabilirlik ve dışa aktarma sınırlı; ana parola ve ekran kilidi şart"]
              ],
              en: [
                ["Bitwarden", "Open source, free tier, cross-platform, sharing", "Cloud-based; self-host (Vaultwarden) for sensitive vaults or protect exports"],
                ["KeePassXC", "Fully offline, single file, open source", "You sync the file yourself; backups are essential"],
                ["Proton Pass", "Integrated with email aliases and encrypted notes", "Tied to the Proton ecosystem"],
                ["Vaultwarden (self-hosted)", "Data stays with you, compatible with Bitwarden clients", "You own server updates, backups, and TLS"],
                ["Browser password manager", "No install, easy to use", "Limited portability/export; master password and screen lock required"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Uzun ve akılda kalıcı bir ana parola seçin: rastgele 5-6 kelimeden oluşan bir cümle (ör. kelime-kelime-rakam-kelime) hem güçlü hem yazması kolaydır. Bu parolayı hiçbir yere yazmayın; isterseniz kâğıda yazıp güvenli bir yerde saklayın.",
                en: "Choose a long, memorable master passphrase: a random sequence of 5–6 words (e.g. word-word-number-word) is both strong and easy to type. Never reuse it anywhere; if you must, write it on paper and store it securely."
              },
              {
                tr: "Parola yöneticisini resmî mağazasından veya dağıtımınızın deposundan kurun; tarayıcı eklentisini etkinleştirin ve tüm mevcut parolaları içe aktarın.",
                en: "Install the password manager from its official store or your distribution's repository, enable the browser extension, and import your existing passwords."
              },
              {
                tr: "Her hesap için yöneticinin ürettiği en az 16 karakterlik parolayı kullanın; özellikle e-posta, bankacılık ve sosyal medyada tekrar eden parolaları hemen değiştirin.",
                en: "Use a generated password of at least 16 characters for every account; immediately change reused passwords, especially for email, banking, and social media."
              },
              {
                tr: "E-posta ve bankacılık başta olmak üzere kritik hesaplarda 2FA'yı açın. Uygulama tabanlı TOTP (Aegis, Ente Auth, Proton Authenticator) veya donanım anahtarı (YubiKey) SMS'ten çok daha güvenlidir.",
                en: "Turn on 2FA for critical accounts, starting with email and banking. App-based TOTP (Aegis, Ente Auth, Proton Authenticator) or a hardware key (YubiKey) is far safer than SMS."
              },
              {
                tr: "Yedekleme kodlarını yazdırın veya şifreli bir notta saklayın; telefonunuzu kaybettiğinizde hesaba girebilmek buna bağlıdır.",
                en: "Print recovery codes or store them in an encrypted note; getting back into your account after losing your phone depends on them."
              },
              {
                tr: "Destekleyen her yerde passkey kullanın. Passkey parola yerine cihazdaki özel anahtarla oturum açar; kimlik avına karşı dirençlidir ve parola sızıntılarından etkilenmez.",
                en: "Use passkeys wherever supported. A passkey signs in with a private key on your device instead of a password; it resists phishing and is unaffected by password breaches."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Parola yöneticisi kurulumu (Flatpak)",
              en: "Installing a password manager (Flatpak)"
            },
            text: "flatpak install flathub com.bitwarden.desktop\nflatpak install flathub org.keepassxc.KeePassXC",
            note: {
              tr: "Pardus, Ubuntu veya Fedora'da Flatpak kurulu değilse önce flatpak paketini yükleyin. Dağıtım depolarında da güncel sürümler bulunur: sudo apt install keepassxc gibi.",
              en: "If Flatpak is not installed on Pardus, Ubuntu, or Fedora, install the flatpak package first. Distribution repositories also carry current versions, e.g. sudo apt install keepassxc."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "SMS ile 2FA iyi bir başlangıç, son durak değil",
              en: "SMS 2FA is a start, not the finish line"
            },
            text: {
              tr: "SMS kodları SIM kart değiştirme (SIM swap) ve operatör çalışanı yönlendirmesiyle ele geçirilebilir. Operatörünüzde SIM değişikliği için ek şifre veya uygulama kilidi açabiliyorsanız açın. Ayrıca beklenmedik 2FA onayı isteklerini asla onaylamayın; saldırganlar sizi bunaltıp yanlışlıkla onaylatmaya çalışabilir (MFA yorgunluğu).",
              en: "SMS codes can be intercepted through SIM swapping and operator social engineering. If your carrier offers a SIM-change PIN or app lock, enable it. Never approve unexpected 2FA prompts either; attackers may tire you out until you approve by mistake (MFA fatigue)."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Ana parolayı unutursanız kurtarma yolu sizin elinizde olsun",
              en: "Own your own recovery path for the master password"
            },
            text: {
              tr: "Parola yöneticisi sağlayıcıları ana parolayı sıfırlayamaz; sıfırlayabilen bir yapı uçtan uca şifreleme vaadini zedeler. Bu yüzden ana parolayı ve yedek kodları birbirinden ayrı en az iki yerde saklayın: biri evde kilitli bir çekmecede kâğıt, biri de güvendiğiniz bir kişide mühürlü zarf gibi.",
              en: "Password-manager providers cannot reset your master password; any that could would weaken the end-to-end encryption promise. Store the master password and recovery codes separately in at least two places: one on paper in a locked drawer, one with a trusted person as a sealed envelope, for example."
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS uygulama sayfaları",
              en: "PickFOSS app pages"
            },
            items: [
              {
                href: "app.html?id=bitwarden",
                label: "Bitwarden",
                text: {
                  tr: "Kurulum komutları, özellikler ve alternatifler",
                  en: "Install commands, features, and alternatives"
                }
              },
              {
                href: "app.html?id=keepassxc",
                label: "KeePassXC",
                text: {
                  tr: "Çevrimdışı parola kasası ve kurulum yöntemleri",
                  en: "Offline password vault and installation methods"
                }
              },
              {
                href: "app.html?id=gnupg",
                label: "GnuPG",
                text: {
                  tr: "Şifreleme ve imzalama için komut satırı araçları",
                  en: "Command-line tools for encryption and signing"
                }
              }
            ]
          }
        ]
      },
      {
        id: "browser",
        icon: "search",
        title: {
          tr: "Tarayıcı mahremiyeti: izleme, parmak izi ve eklentiler",
          en: "Browser privacy: tracking, fingerprinting, and extensions"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Tarayıcı, dijital hayatınızın en büyük gözlem noktasıdır: ziyaret ettiğiniz siteler, aramalarınız, alışverişleriniz ve hatta fare hareketleriniz buradan geçer. Varsayılan ayarlarla Chrome veya Edge gibi tarayıcılar reklam profili oluşturmak için geniş veri toplar. Firefox veya onun gizlilik odaklı türevleriyle başlamak, ayarları sertleştirmek ve iyi bir içerik engelleyici eklemek çoğu kullanıcı için en yüksek getirili adımdır.",
              en: "The browser is the biggest observation point in your digital life: the sites you visit, your searches, your purchases, even your mouse movements pass through it. With default settings, browsers such as Chrome or Edge collect extensive data to build advertising profiles. Starting with Firefox or its privacy-focused derivatives, hardening the settings, and adding a good content blocker is the highest-yield step for most people."
            }
          },
          {
            type: "p",
            text: {
              tr: "İzlemenin iki katmanı vardır: çerezler ve parmak izi (fingerprinting). Çerezleri engellemek kolaydır; parmak izi ise ekran çözünürlüğü, yazı tipleri, WebGL, ses ve canvas özelliklerinden cihazınızı tanır. Tor Browser ve Mullvad Browser parmak izini tüm kullanıcıları aynı görünecek şekilde tekilleştirmeye çalışır; günlük tarayıcıda ise arkenfox veya LibreWolf gibi hazır profiller dengeyi sağlar.",
              en: "Tracking has two layers: cookies and fingerprinting. Blocking cookies is easy; fingerprinting identifies your device by screen resolution, fonts, WebGL, audio, and canvas characteristics. Tor Browser and Mullvad Browser try to make every user look the same; for a daily browser, prepared profiles such as arkenfox or LibreWolf strike a balance."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Tarayıcı", "En uygun kullanım", "Ödün / dikkat"],
              en: ["Browser", "Best use", "Trade-off / caveat"]
            },
            rows: {
              tr: [
                ["Firefox + uBlock Origin", "Günlük kullanım, bankacılık, iş", "Varsayılan ayarlar orta düzey; ETP'yi Katı yapın, telemetriyi kapatın"],
                ["LibreWolf", "Hazır sertleştirilmiş masaüstü tarayıcı", "Bazı siteler bozulabilir; Google hesabı senkronizasyonu yok"],
                ["Mullvad Browser", "İz bırakmadan gezinme, araştırma", "VPN veya Tor arkasında anlamlı; eklenti eklemek parmak izini bozar"],
                ["Tor Browser", "Hassas araştırma, sansür ve anonimlik", "Yavaş; hesaba giriş yapmak anonimliği bozar"],
                ["Brave", "Chromium uyumluluğu isteyenler", "Reklam ağı kapatılabilir; kaynak kod denetimi ve tartışmalar var"],
                ["Chrome / Edge", "Yalnızca kurumsal zorunluluk varsa", "Varsayılan veri toplama yüksek; ayrı profil kullanın"]
              ],
              en: [
                ["Firefox + uBlock Origin", "Daily use, banking, work", "Default settings are moderate; set ETP to Strict, disable telemetry"],
                ["LibreWolf", "Ready-hardened desktop browser", "Some sites may break; no Google account sync"],
                ["Mullvad Browser", "Low-footprint browsing and research", "Makes sense behind a VPN or Tor; extra extensions break fingerprint uniformity"],
                ["Tor Browser", "Sensitive research, censorship, anonymity", "Slow; signing into an account breaks anonymity"],
                ["Brave", "When Chromium compatibility is needed", "Ad network can be turned off; audits and controversies exist"],
                ["Chrome / Edge", "Only when required by work", "High default data collection; use a separate profile"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "uBlock Origin kurun (Firefox, Chrome, Edge; Manifest V3 nedeniyle Chromium'da işlevi sınırlı olabilir). Reklam, izleyici ve zararlı alan adlarını büyük ölçüde engeller.",
                en: "Install uBlock Origin (Firefox, Chrome, Edge; its capabilities may be limited under Manifest V3 in Chromium). It blocks most ads, trackers, and malicious domains."
              },
              {
                tr: "Firefox'ta Ayarlar > Gizlilik ve Güvenlik bölümünde Gelişmiş İzleyici Korumayı “Katı” yapın; “Kendi kendine imzalı sertifikalar” ve HTTPS-only modunu açın.",
                en: "In Firefox Settings > Privacy & Security, set Enhanced Tracking Protection to “Strict”; enable “Only HTTPS” and HTTPS-Only mode."
              },
              {
                tr: "Telemetri ve araştırma verilerini kapatın: Firefox'ta about:config içinde toolkit.telemetry.enabled, datareporting.healthreport.uploadEnabled ve browser.ping-centre.telemetry değerlerini false yapın.",
                en: "Disable telemetry and studies: in Firefox about:config, set toolkit.telemetry.enabled, datareporting.healthreport.uploadEnabled, and browser.ping-centre.telemetry to false."
              },
              {
                tr: "İş, alışveriş, bankacılık ve kişisel sosyal medya için ayrı profiller veya çoklu hesap konteynerleri (Multi-Account Containers) kullanın; bir sitedeki çerez diğerine sızmasın.",
                en: "Use separate profiles or Multi-Account Containers for work, shopping, banking, and personal social media so cookies from one site cannot leak into another."
              },
              {
                tr: "Eklenti sayısını minimumda tutun ve yalnızca açık kaynak, aktif geliştirilen, gereksiz izin istemeyen eklentileri kurun. Eklentiler en sık kullanılan kimlik avı vektörlerinden biridir.",
                en: "Keep the number of extensions to a minimum and install only open-source, actively maintained add-ons that request few permissions. Extensions are one of the most common phishing vectors."
              },
              {
                tr: "Gizlilik dostu bir arama motoru seçin (sonraki bölümde) ve adres çubuğunda gelen arama önerilerini kapatın.",
                en: "Pick a privacy-friendly search engine (next section) and turn off search suggestions coming from the address bar."
              },
              {
                tr: "Tarayıcınızı ve eklentilerinizi otomatik güncellemede tutun; çoğu istismar bilinen eski sürüm açıkları üzerinden çalışır.",
                en: "Keep your browser and extensions on automatic updates; most exploits target known vulnerabilities in outdated versions."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Gizli pencere izlenmediğiniz anlamına gelmez",
              en: "Incognito mode does not mean you are not tracked"
            },
            text: {
              tr: "Gizli/özel pencere yalnızca yerel geçmişi ve çerezleri oturum sonunda siler. İnternet servis sağlayıcınız, işyeri ağınız, ziyaret ettiğiniz siteler ve parmak iziniz sizi görmeye devam eder. Gizli pencerede oturum açmak da hesabınızı o siteye ve reklam ağına bağlar.",
              en: "Private/incognito windows only clear local history and cookies when the session ends. Your ISP, workplace network, visited sites, and fingerprint still see you. Logging into an account in a private window also links it to that site and its ad network."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Parmak izinizi kendiniz test edin",
              en: "Test your own fingerprint"
            },
            text: {
              tr: "EFF'in Cover Your Tracks (coveryourtracks.eff.org) ve AmIUnique (amiunique.org) siteleri tarayıcınızın ne kadar ayırt edilebilir olduğunu gösterir. Sonuç “benzersiz” çıkıyorsa reklam engelleyici tek başına yetmiyor demektir; LibreWolf, Mullvad Browser veya Tor Browser deneyin ve eklenti parmak izinizi azaltın.",
              en: "The EFF's Cover Your Tracks (coveryourtracks.eff.org) and AmIUnique (amiunique.org) show how distinguishable your browser is. If the result is “unique”, a content blocker alone is not enough; try LibreWolf, Mullvad Browser, or Tor Browser and reduce your extension fingerprint."
            }
          }
        ]
      },
      {
        id: "search-and-data-brokers",
        icon: "globe",
        title: {
          tr: "Arama motorları, veri simsarları ve hesap temizliği",
          en: "Search engines, data brokers, and account cleanup"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Arama geçmişi, bir kişinin ilgi alanları, sağlık endişeleri, siyasi görüşleri ve hatta borç durumu hakkında şaşırtıcı derecede ayrıntılı bir profil sunar. Google, aramaları reklam hedeflemesi için kullanır; ayrıca çerezler, girişli hesaplar ve reklam kimlikleri üzerinden diğer sitelerdeki davranışlarla birleştirir. Arama motorunuzu değiştirmek tek başına yeterli olmasa da veri toplama yüzeyini belirgin biçimde daraltır.",
              en: "Search history paints a surprisingly detailed profile of a person's interests, health worries, political views, and even debt situation. Google uses searches for ad targeting and links them with behaviour on other sites through cookies, signed-in accounts, and advertising IDs. Changing search engines alone is not enough, but it noticeably reduces the data-collection surface."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Arama motoru", "Not"],
              en: ["Search engine", "Note"]
            },
            rows: {
              tr: [
                ["DuckDuckGo", "Kolay varsayılan, Bing tabanlı sonuçlar, temiz arayüz", "Microsoft ile anlaşma nedeniyle bazı aramalarda reklam ortaklığı tartışmaları var"],
                ["Startpage", "Google sonuçlarını proxy üzerinden, izlemeden sunar", "Bağımsız denetim önemli; bazı özellikler ücretli"],
                ["Brave Search", "Bağımsız dizin, reklamları kapatılabilir", "Bazı sonuçlar kalite olarak geride kalabilir"],
                ["SearXNG (kendi örneğiniz)", "Tam kontrol, sorguları karıştırır, kendi sunucunuzda", "Kurulum ve bakım gerektirir; halka açık örneklerin güvenilirliği değişir"],
                ["Google / Yandex / Bing", "En iyi sonuç kalitesi, harita ve çeviri ekosistemi", "Varsayılan olarak en yüksek profil oluşturma; girişsiz ve reklam ayarları kapalı kullanın"]
              ],
              en: [
                ["DuckDuckGo", "Easy default, Bing-based results, clean interface", "Some ad-partnership controversies with Microsoft"],
                ["Startpage", "Serves Google results through a proxy without tracking", "Independent audits matter; some features are paid"],
                ["Brave Search", "Independent index, ads can be turned off", "Some results may lag in quality"],
                ["SearXNG (self-hosted)", "Full control, mixes queries, runs on your own server", "Requires setup and maintenance; public instances vary in trustworthiness"],
                ["Google / Yandex / Bing", "Best result quality, maps and translation ecosystem", "Highest default profiling; use signed out with ad settings off"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Google hesabınız varsa Etkinlik Denetimi'nde Web ve Uygulama Etkinliği, Konum Geçmişi ve YouTube Geçmişi için otomatik silme süresini (3/18 ay) açın veya geçmişi duraklatın.",
                en: "If you have a Google account, enable auto-delete (3/18 months) or pause Web & App Activity, Location History, and YouTube History in Activity Controls."
              },
              {
                tr: "Google, Meta, TikTok, X gibi platformlarda reklam kişiselleştirmeyi kapatın ve “reklam kimliği”ni sıfırlayın; telefon ayarlarından reklam kimliğini silin.",
                en: "Turn off ad personalisation on Google, Meta, TikTok, and X, and reset your advertising ID; delete the advertising ID in phone settings."
              },
              {
                tr: "Kullanmadığınız hesapları kapatın. Silmeden önce fotoğraf ve belgelerinizi indirin; JustDeleteMe benzeri dizinler hangi hizmetin nasıl kapatılacağını gösterir.",
                en: "Close accounts you no longer use. Download photos and documents first; directories such as JustDeleteMe show how to close each service."
              },
              {
                tr: "Veri ihlali kontrolü yapın: haveibeenpwned.com adresinde e-posta adreslerinizi sorgulayın; sızan hesapların parolalarını ve oturumlarını değiştirin.",
                en: "Check for breaches: look up your email addresses on haveibeenpwned.com and change the passwords and sessions of any leaked accounts."
              },
              {
                tr: "Veri simsarlarına karşı: Türkiye'de KVKK kapsamında veri sorumlusuna başvurarak hangi verilerinizin işlendiğini öğrenme, düzeltme ve silinmesini talep etme hakkınız vardır. Yurt dışındaki simsarlar için opt-out formlarını veya DeleteMe/Optery gibi ücretli temizlik hizmetlerini değerlendirin.",
                en: "Against data brokers: under Turkish data protection law (KVKK) you can ask a data controller what is processed and request correction or deletion. For foreign brokers, consider opt-out forms or paid removal services such as DeleteMe or Optery."
              },
              {
                tr: "Sosyal medyada “herkese açık” paylaşımlarınızı gözden geçirin; eski gönderilerde adres, okul, işyeri, araç plakası ve konum etiketi kalmış olabilir.",
                en: "Review your public social-media posts; old ones may still reveal your address, school, workplace, licence plate, or location tags."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Aramada oturum açmayın",
              en: "Stay signed out when searching"
            },
            text: {
              tr: "Arama motorunuzda oturum açtığınız anda tüm aramalarınız kimliğinize bağlanır. Gizlilik odaklı bir motoru varsayılan yapın, alternatif olarak başka bir tarayıcıda oturumsuz arama yapın ve tarayıcının arama çubuğu önerilerini kapatın. Özellikle sağlık, hukuk ve finans aramalarını ayrı bir profilde yapmak iyi bir alışkanlıktır.",
              en: "The moment you sign in to your search engine, every query is tied to your identity. Make a privacy-focused engine your default, use a separate browser profile for signed-out searching, and turn off search-bar suggestions. Keeping health, legal, and financial searches in a dedicated profile is a good habit."
            }
          }
        ]
      },
      {
        id: "email-and-messaging",
        icon: "mail",
        title: {
          tr: "E-posta, e-posta diğer adları ve şifreli mesajlaşma",
          en: "Email, email aliases, and encrypted messaging"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "E-posta adresiniz dijital kimliğinizin anahtarıdır: parola sıfırlama bağlantıları, faturalar, banka yazışmaları ve kişisel belgeler oraya gelir. Bu yüzden e-posta hesabınız diğer tüm hesaplardan daha güçlü korunmalı, hatta ayrı bir e-posta ile kurtarma yapılandırılmalıdır. Aynı zamanda e-posta adresinizi her siteye vermek yerine bir hizmete özel diğer ad (alias) kullanmak, hangi sitenin veri sattığını da size gösterir.",
              en: "Your email address is the key to your digital identity: password-reset links, invoices, bank correspondence, and personal documents all arrive there. That is why your email account should be protected more strongly than any other, even with a separate recovery address. Using a per-service alias instead of handing out your real address also shows you which sites sell data."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Hizmet", "Ne sunar?", "Not"],
              en: ["Service", "What it offers", "Note"]
            },
            rows: {
              tr: [
                ["Proton Mail", "Uçtan uca şifreli posta kutusu, İsviçre merkezli, diğer ad desteği", "Ücretsiz katman sınırlı; alan adı ve ek özellikler ücretli"],
                ["Tuta", "Şifreli takvim ve kişilerle birlikte çalışır", "Ekosistem küçük; bazı istemcilerle uyumluluk sınırlı"],
                ["Posteo / mailbox.org", "Almanya merkezli, düşük maliyet, ek diğer ad ve takvim", "Arayüz daha sade; ekosistem dışı özellikler az"],
                ["SimpleLogin / addy.io / Firefox Relay", "Site başına rastgele e-posta adresi", "Yönlendirme hizmetine güvenmek gerekir; bazı siteler engelleyebilir"],
                ["Gmail / Outlook", "Ücretsiz, entegre, tanıdık", "İçerik taranır ve profil oluşturmada kullanılır; hassas işler için ideal değil"]
              ],
              en: [
                ["Proton Mail", "End-to-end encrypted mailbox, Swiss-based, alias support", "Free tier is limited; custom domains and extras are paid"],
                ["Tuta", "Encrypted calendar and contacts included", "Small ecosystem; limited client compatibility"],
                ["Posteo / mailbox.org", "German-based, low cost, extra aliases and calendar", "Plainer interface; fewer outside integrations"],
                ["SimpleLogin / addy.io / Firefox Relay", "Random email address per site", "You trust the forwarding service; some sites block them"],
                ["Gmail / Outlook", "Free, integrated, familiar", "Content is scanned and used for profiling; not ideal for sensitive matters"]
              ]
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Mesajlaşma", "Uçtan uca şifreleme", "Meta veri / yedek"],
              en: ["Messaging", "End-to-end encryption", "Metadata / backup"]
            },
            rows: {
              tr: [
                ["Signal", "Varsayılan olarak tüm sohbetlerde", "Telefon numarası gerekir; artık kullanıcı adı destekleniyor; yedekler şifreli"],
                ["WhatsApp", "Sohbetlerde var", "Meta veri Meta'da; bulut yedeği varsayılan olarak şifresiz olabilir, uçtan uca şifreli yedek açın"],
                ["Telegram", "Yalnızca “gizli sohbetler” ve sesli aramalar", "Normal sohbetler bulutta şifrelenir ama Telegram erişebilir; varsayılan E2EE değil"],
                ["Element / Matrix", "Şifreli odalar destekler", "Sunucu seçimi önemli; meta veri sunucuda kalır"],
                ["SMS / RCS", "Yok", "Operatör ve cihaz üreticisi görebilir; 2FA dışında hassas içerik için uygun değil"]
              ],
              en: [
                ["Signal", "By default on all chats", "Phone number required; usernames now supported; backups encrypted"],
                ["WhatsApp", "In chats", "Metadata stays with Meta; cloud backup may be unencrypted by default, enable end-to-end encrypted backup"],
                ["Telegram", "Only “secret chats” and voice calls", "Regular chats are encrypted in the cloud but Telegram can access them; no E2EE by default"],
                ["Element / Matrix", "Supports encrypted rooms", "Server choice matters; metadata stays on the server"],
                ["SMS / RCS", "None", "Visible to carrier and device vendor; unsuitable for sensitive content beyond 2FA"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Günlük mesajlaşmanızı Signal'e taşıyın; kullanıcı adı ayarlayıp numaranızı gizleyebilirsiniz. Kaybolan mesajların süresini ihtiyacınıza göre ayarlayın.",
                en: "Move your daily messaging to Signal; set a username to hide your number. Set disappearing-message timers to suit your needs."
              },
              {
                tr: "WhatsApp kullanmak zorundaysanız: Ayarlar > Sohbetler > Sohbet Yedeği bölümünde “Uçtan uca şifreli yedek” seçeneğini açın ve yedek anahtarını güvenle saklayın.",
                en: "If you must use WhatsApp: enable “End-to-end encrypted backup” under Settings > Chats > Chat Backup and store the backup key safely."
              },
              {
                tr: "Alışveriş, forum ve tek kullanımlık kayıtlar için e-posta diğer adı üretin; her sitede farklı adres kullanmak sızıntıları izole eder.",
                en: "Generate email aliases for shopping, forums, and one-off signups; a different address per site isolates breaches."
              },
              {
                tr: "E-posta istemcinizde uzak içerikleri (izleme pikselleri) varsayılan olarak engelleyin; Thunderbird'de bu ayar Gizlilik bölümündedir.",
                en: "Block remote content (tracking pixels) by default in your email client; in Thunderbird this is in the Privacy section."
              },
              {
                tr: "Gizli belge veya hassas yazışma gönderecekseniz önce uçtan uca şifreli bir kanal (Signal) veya dosya için şifreli arşiv (GPG/age) kullanın; sadece HTTPS'in içerik gizliliği sağladığına güvenmeyin.",
                en: "For confidential documents or sensitive correspondence, use an end-to-end encrypted channel (Signal) or an encrypted archive (GPG/age); do not rely on HTTPS alone for end-to-end confidentiality."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "E-posta şifrelemesi uçtan uca değildir",
              en: "Email encryption is not end-to-end by default"
            },
            text: {
              tr: "Proton Mail gibi hizmetlerde bile iki Proton kullanıcısı arasındaki posta uçtan uca şifrelidir, ancak dışarıya gönderilen veya dışarıdan gelen postalar genelde PGP olmadan şifrelenmez. Gerçek uçtan uca gizlilik için mesajlaşmada Signal, e-postada ise PGP/OpenPGP veya S/MIME ile ek şifreleme gerekir; çoğu kişi için pratik çözüm hassas konuşmayı Signal'e taşımaktır.",
              en: "Even on services like Proton Mail, mail between two Proton users is end-to-end encrypted, but messages leaving or entering the service are usually not encrypted without PGP. True end-to-end confidentiality needs Signal for messaging and additional PGP/OpenPGP or S/MIME encryption for email; for most people the practical answer is moving sensitive conversations to Signal."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili PickFOSS sayfaları",
              en: "Related PickFOSS pages"
            },
            items: [
              {
                href: "app.html?id=thunderbird",
                label: "Thunderbird",
                text: {
                  tr: "Açık kaynak e-posta istemcisi ve OpenPGP desteği",
                  en: "Open-source email client with OpenPGP support"
                }
              },
              {
                href: "app.html?id=element",
                label: "Element",
                text: {
                  tr: "Matrix tabanlı şifreli mesajlaşma",
                  en: "Matrix-based encrypted messaging"
                }
              },
              {
                href: "app.html?id=gnupg",
                label: "GnuPG",
                text: {
                  tr: "E-posta ve dosya şifreleme için OpenPGP araçları",
                  en: "OpenPGP tools for email and file encryption"
                }
              }
            ]
          }
        ]
      },
      {
        id: "operating-system",
        icon: "monitor",
        title: {
          tr: "İşletim sistemi ve telemetri: Windows, macOS ve Linux",
          en: "Operating system and telemetry: Windows, macOS, and Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "İşletim sistemi, hangi uygulamaların çalışabileceğini ve hangi verilerin toplanabileceğini belirleyen temel katmandır. Windows 11 varsayılan olarak tanılama verisi, reklam kimliği, etkinlik geçmişi ve bulut bütünleşmesiyle gelir; birçok ayar kapatılabilse de tamamı sınırlıdır. macOS görece daha az telemetri toplar ancak Apple ekosistemine bağlıdır. Linux dağıtımları ise kaynak kodunun denetlenebilir olması ve bağımsız paket yönetimiyle daha fazla kontrol sunar; ancak Linux kullanmak tek başına sizi izlenmez yapmaz.",
              en: "The operating system is the foundation layer that decides which apps can run and which data can be collected. Windows 11 ships with diagnostic data, an advertising ID, activity history, and cloud integration by default; many settings can be disabled, though not completely. macOS collects relatively less telemetry but ties you to the Apple ecosystem. Linux distributions offer more control through auditable source code and independent package management, but using Linux alone does not make you untracked."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Seçenek", "Gizlilik profili", "Kimler için?"],
              en: ["Option", "Privacy profile", "Who is it for?"]
            },
            rows: {
              tr: [
                ["Linux Mint / Fedora", "Telemetri yok veya minimum; günlük kullanım", "Windows'tan geçenler, ofis ve internet işleri"],
                ["Debian", "Kararlı, yalın, topluluk odaklı", "Sunucu ve sade masaüstü isteyenler"],
                ["Tails", "USB'den çalışır, iz bırakmaz, Tor'a yönlendirir", "Hassas seyahat ve araştırma"],
                ["Qubes OS", "Uygulamaları ayrı sanal makinelere böler", "Yüksek güvenlik ihtiyacı olan gazeteci/araştırmacılar"],
                ["Windows 11 (sertleştirilmiş)", "Varsayılan yoğun; ayarlarla azaltılır", "Windows'a mecbur olanlar; mümkünse ayrı kullanıcı, yerel hesap, Recall kapalı"],
                ["macOS (sertleştirilmiş)", "Orta; Apple ekosistemi", "Apple donanımı kullananlar; FileVault, Lockdown Mode, ADP ile"]
              ],
              en: [
                ["Linux Mint / Fedora", "No or minimal telemetry; daily use", "Windows switchers, office and internet tasks"],
                ["Debian", "Stable, lean, community-driven", "Servers and simple desktops"],
                ["Tails", "Runs from USB, leaves no trace, routes through Tor", "Sensitive travel and research"],
                ["Qubes OS", "Splits apps into separate virtual machines", "Journalists and researchers with high security needs"],
                ["Windows 11 (hardened)", "Heavy defaults; reduced by settings", "Those tied to Windows; use a local account, separate user, Recall off"],
                ["macOS (hardened)", "Moderate; Apple ecosystem", "Apple hardware users; with FileVault, Lockdown Mode, ADP"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Windows 11: Ayarlar > Gizlilik ve güvenlik bölümünde reklam kimliğini, tanılama verisini, etkinlik geçmişini, konum ve çağrı izlemesini gözden geçirin; Kişiselleştirilmiş deneyimleri kapatın.",
                en: "Windows 11: under Settings > Privacy & security, review the advertising ID, diagnostic data, activity history, location, and call logging; turn off personalised experiences."
              },
              {
                tr: "Windows 11: Yerel hesapla oturum açın veya Microsoft hesabını zorunlu kılan kurulumu atlatın; Copilot/Recall açıksa kapatın; oturum açma ekranında ve uyku sonrası parola isteyin.",
                en: "Windows 11: sign in with a local account or bypass the Microsoft-account setup; turn off Copilot/Recall if enabled; require a password on the lock screen and after sleep."
              },
              {
                tr: "Windows 11: BitLocker/Cihaz Şifrelemesi'ni açın; kurtarma anahtarını kaydedin. Gereksiz varsayılan uygulamaları kaldırın, izinleri (mikrofon, kamera, konum, pano) uygulama bazında kısın.",
                en: "Windows 11: enable BitLocker/Device Encryption and save the recovery key. Remove unnecessary default apps and restrict permissions (microphone, camera, location, clipboard) per app."
              },
              {
                tr: "macOS: FileVault'u açın, iCloud Gelişmiş Veri Koruması'nı etkinleştirin, Safari'de İzleme Önleme'yi ve Gizlilik Raporu'nu kontrol edin. Yüksek risk altındaysanız Lockdown Mode'u açın.",
                en: "macOS: enable FileVault and iCloud Advanced Data Protection, and check Safari's Tracking Prevention and Privacy Report. Turn on Lockdown Mode if you are at high risk."
              },
              {
                tr: "Linux: dağıtımınızın telemetri paketlerini kaldırın (ör. ubuntu-report, popularity-contest); Snap'te ölçüm verisi istemeyebilirsiniz. Flatpak izinlerini Flatseal ile kısın.",
                en: "Linux: remove your distribution's telemetry packages (e.g. ubuntu-report, popularity-contest); you may want to opt out of Snap metrics. Restrict Flatpak permissions with Flatseal."
              },
              {
                tr: "Güvenlik duvarını açın: Linux'ta UFW varsayılan olarak çoğu dağıtımda kapalıdır; gelen bağlantıları reddedin.",
                en: "Enable the firewall: UFW is off by default on many Linux distributions; deny incoming connections."
              },
              {
                tr: "Yükseltmeleri otomatikleştirin: güvenlik güncellemelerini geciktirmemek, en büyük gizlilik ve güvenlik kazancıdır.",
                en: "Automate updates: not postponing security updates is the biggest privacy and security win."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Linux'ta temel güvenlik duvarı ve telemetri kontrolü",
              en: "Basic firewall and telemetry check on Linux"
            },
            text: "sudo apt install ufw\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw enable\nsudo ufw status verbose\nflatpak list --app",
            note: {
              tr: "UFW komutları Debian/Ubuntu/Pardus/Mint içindir; Fedora'da firewalld kullanılır. flatpak list --app yüklü uygulamaları gösterir; izinleri Flatseal ile ayrıntılı düzenleyebilirsiniz.",
              en: "UFW commands are for Debian/Ubuntu/Pardus/Mint; Fedora uses firewalld. flatpak list --app lists installed apps; permissions can be edited in detail with Flatseal."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Linux da otomatik olarak gizli değildir",
              en: "Linux is not automatically private"
            },
            text: {
              tr: "Dağıtım değiştirmek tarayıcı parmak izinizi, İSS'nizin gördüklerini veya çevrimiçi hesaplarınıza girdiğiniz bilgileri değiştirmez. Linux'un avantajı kontrol ve denetlenebilirliktir; bunu kullanmak için güncellemeleri yapmak, gereksiz servisleri kapatmak, Flatpak izinlerini gözden geçirmek ve tarayıcı sertleştirmesini uygulamak gerekir. Ayrıca üçüncü taraf PPA'lar ve rastgele kurulum betikleri güvenlik riskini artırır.",
              en: "Switching distributions does not change your browser fingerprint, what your ISP sees, or the information you type into online accounts. Linux's advantage is control and auditability; realising it requires applying updates, disabling unnecessary services, reviewing Flatpak permissions, and hardening the browser. Third-party PPAs and random install scripts also increase risk."
            }
          }
        ]
      },
      {
        id: "dns-vpn-tor",
        icon: "network",
        title: {
          tr: "DNS, VPN ve Tor: neyi gizler, neyi gizlemez?",
          en: "DNS, VPN, and Tor: what they hide and what they do not"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "İnternete bağlandığınızda trafiğiniz İSS'inizden geçer. HTTPS sayfa içeriğini şifreler ama İSS yine de hangi alan adlarına bağlandığınızı (DNS sorguları ve TLS el sıkışmasındaki SNI), ne kadar veri kullandığınızı ve ne zaman bağlandığınızı görebilir. Şifreli DNS (DoH/DoT) alan adı sorgularını İSS'den gizler; VPN tüm trafiği farklı bir sunucudan yönlendirir ama güvenilir bir VPN seçmeniz gerekir. Tor ise trafiği üç aktör üzerinden dolandırarak sizi ağ düzeyinde daha güçlü biçimde anonimleştirir.",
              en: "When you connect to the internet, your traffic passes through your ISP. HTTPS encrypts page contents, but your ISP can still see which domains you connect to (DNS queries and the SNI in the TLS handshake), how much data you use, and when you connect. Encrypted DNS (DoH/DoT) hides domain lookups from the ISP; a VPN routes all traffic through another server, but you must choose a trustworthy VPN. Tor bounces traffic through three relays, giving much stronger network-level anonymity."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["DNS sağlayıcısı", "Özellik", "Not"],
              en: ["DNS provider", "Feature", "Note"]
            },
            rows: {
              tr: [
                ["Quad9 (9.9.9.9)", "Kötü amaçlı alan adlarını engeller, günlük tutmaz", "Türkiye'den erişimi genelde sorunsuz; DoH/DoT destekli"],
                ["Mullvad DNS", "Reklam ve izleyici engelleme seçenekleri", "Mullvad hesabı olmadan da bazı uç noktaları kullanılabilir"],
                ["NextDNS", "Özelleştirilebilir engelleme listeleri, istatistik", "Hesap oluşturmanız gerekir; ücretsiz kota sınırlı"],
                ["AdGuard DNS", "Reklam engelleme odaklı", "Filtre hataları nadiren site bozabilir"],
                ["İSS / modem varsayılanı", "Kurulum kolay", "Sorgular İSS'de kayıtlı olabilir; sansür veya yönlendirme riski"]
              ],
              en: [
                ["Quad9 (9.9.9.9)", "Blocks malicious domains, no logging", "Generally reachable from Turkey; supports DoH/DoT"],
                ["Mullvad DNS", "Ad and tracker blocking options", "Some endpoints work without a Mullvad account"],
                ["NextDNS", "Customisable blocklists and statistics", "Requires an account; free quota is limited"],
                ["AdGuard DNS", "Ad-blocking focused", "Filter mistakes can occasionally break a site"],
                ["ISP / modem default", "Easy setup", "Queries may be logged at the ISP; risk of censorship or redirection"]
              ]
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Neyi gizler?", "Neyi gizlemez?"],
              en: ["Tool", "What it hides", "What it does not hide"]
            },
            rows: {
              tr: [
                ["Şifreli DNS (DoH/DoT)", "Alan adı sorgularını İSS'den", "Bağlandığınız IP'leri ve SNI'yı; DNS sağlayıcınız sorguları yine görür"],
                ["Güvenilir VPN", "IP adresinizi ve trafiğinizi İSS'den", "VPN sağlayıcısı trafiğinizi görür; oturum açtığınız hesaplar kimliğinizi gösterir"],
                ["Tor Browser", "IP adresinizi ve siteyle doğrudan bağlantınızı", "Giriş yaptığınız hesap, indirdiğiniz dosyalar, özel eklentiler anonimliği bozar"],
                ["Proxy", "Yalnızca belirli uygulamada IP'yi", "Trafiği şifrelemez; çoğu zaman güvenilirliği düşüktür"]
              ],
              en: [
                ["Encrypted DNS (DoH/DoT)", "Domain lookups from the ISP", "IPs and SNI you connect to; your DNS provider still sees queries"],
                ["Trusted VPN", "Your IP address and traffic from the ISP", "The VPN provider sees your traffic; accounts you sign into reveal identity"],
                ["Tor Browser", "Your IP address and direct connection to the site", "Accounts you sign into, downloaded files, custom extensions break anonymity"],
                ["Proxy", "IP address in one application only", "Does not encrypt traffic; trustworthiness is often low"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "DNS ve ağ durumunu kontrol etme (Linux)",
              en: "Check DNS and network status (Linux)"
            },
            text: "resolvectl status\nresolvectl query example.com\nnmcli device show | grep -i DNS\nsudo apt install wireguard",
            note: {
              tr: "resolvectl status etkin DNS sunucularını ve DoT/DoH desteğini gösterir. WireGuard istemcisi kurduktan sonra sağlayıcınızın .conf dosyasını sudo wg-quick up wg0 ile etkinleştirebilirsiniz; dosyayı yalnızca güvendiğiniz yerden alın.",
              en: "resolvectl status shows the active DNS servers and DoT/DoH support. After installing the WireGuard client, activate your provider's .conf file with sudo wg-quick up wg0; only obtain the file from a trusted source."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Ücretsiz VPN'lerin çoğu ürün değil, veridir",
              en: "Most free VPNs are not the product, you are"
            },
            text: {
              tr: "“Ücretsiz VPN” reklamlarıyla sunulan uygulamaların önemli bir kısmı gelirini kullanıcı verilerini satmaktan veya reklam enjeksiyonundan sağlar; bazıları zararlı yazılım içerir. VPN sağlayıcınızın merkezi, iş modeli, bağımsız denetimleri ve açık kaynak istemcileri önemlidir. VPN ayrıca tarayıcı parmak izinizi veya çerezlerle izlenmenizi engellemez; yalnızca ağ katmanında IP görünürlüğünü değiştirir.",
              en: "Many apps advertised as “free VPNs” make money by selling user data or injecting ads, and some contain malware. Your VPN provider's jurisdiction, business model, independent audits, and open-source clients matter. A VPN also does not stop browser fingerprinting or cookie tracking; it only changes IP visibility at the network layer."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Tor anonimlik ister disiplin",
              en: "Tor anonymity demands discipline"
            },
            text: {
              tr: "Tor Browser'ı yalnızca indirip açmak sizi korumaz: pencere boyutunu değiştirmek, ekstra eklenti kurmak, hesaba giriş yapmak veya Tor üzerinden normal tarayıcıyla aynı siteye giriş yapmak anonimliği bozar. Gerçekten anonimlik gerekiyorsa Tails gibi tüm sistemi geçici hale getiren bir çözüm düşünün; günlük gizlilik için ise güvenilir VPN + DoH + sertleştirilmiş tarayıcı çoğu senaryoda yeterlidir.",
              en: "Simply downloading and opening Tor Browser does not protect you: resizing the window, adding extensions, signing in, or logging into the same site you visit normally breaks anonymity. If you truly need anonymity, consider a solution that makes the whole system amnesic such as Tails; for everyday privacy, a trusted VPN + DoH + hardened browser is enough in most scenarios."
            }
          }
        ]
      },
      {
        id: "disk-encryption",
        icon: "hard-drive",
        title: {
          tr: "Disk ve dosya şifreleme: LUKS, VeraCrypt, Cryptomator",
          en: "Disk and file encryption: LUKS, VeraCrypt, Cryptomator"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Cihazınız kaybolduğunda veya çalındığında verinizi koruyan son savunma hattı şifrelemedir. Tam disk şifreleme (Linux'ta LUKS, Windows'ta BitLocker, macOS'ta FileVault) diskteki her şeyi tek bir güçlü anahtarla kilitler; bilgisayar çalınmışsa bile parola veya kurtarma anahtarı olmadan veri okunamaz. Bulut dosyaları için ise istemci tarafında şifreleme yapan Cryptomator gibi araçlar gerekir, çünkü sağlayıcı zaten dosyanıza erişebilir.",
              en: "When a device is lost or stolen, encryption is the last line of defence for your data. Full-disk encryption (LUKS on Linux, BitLocker on Windows, FileVault on macOS) locks everything on the disk with one strong key; even if the computer is stolen, the data cannot be read without the passphrase or recovery key. For cloud files you need a tool that encrypts on the client side such as Cryptomator, because the provider has access to your files by default."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Çözüm", "Ne için?", "Not"],
              en: ["Solution", "Best for", "Note"]
            },
            rows: {
              tr: [
                ["LUKS2", "Linux tam disk/bölüm şifreleme", "Kurulumda tercih edin; başlık yedeği alın; kayıp parola kurtarılamaz"],
                ["VeraCrypt", "Taşınabilir şifreli kapsayıcı, çapraz platform", "Eski TrueCrypt uyumlu desteği var; kapsayıcıyı açmadan kullanır"],
                ["Cryptomator", "Bulut senkronizasyon klasörleri", "Dosya adları ve içerik şifreli; bulut sağlayıcı yalnızca boyut ve değişim görür"],
                ["GPG / age", "Tek dosya, yedek veya yazışma şifreleme", "Alıcı anahtarı veya güçlü parola gerekir; anahtar yönetimi önemli"],
                ["7-Zip / zstd şifreli arşiv", "Geçici paylaşım", "Güçlü parola ve güncel şifreleme (AES-256) seçin; dosya adları görünür olabilir"]
              ],
              en: [
                ["LUKS2", "Linux full-disk/partition encryption", "Choose during installation; back up the header; a lost passphrase is unrecoverable"],
                ["VeraCrypt", "Portable encrypted containers, cross-platform", "Supports legacy TrueCrypt volumes; mounts as a virtual drive"],
                ["Cryptomator", "Cloud-synced folders", "Names and contents are encrypted; the cloud provider sees only sizes and changes"],
                ["GPG / age", "Single files, backups, or correspondence", "Requires a recipient key or strong passphrase; key management matters"],
                ["7-Zip / zstd encrypted archive", "Ad-hoc sharing", "Use a strong passphrase and modern encryption (AES-256); filenames may remain visible"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Linux'ta şifreli kapsayıcı oluşturma (LUKS)",
              en: "Create an encrypted container on Linux (LUKS)"
            },
            text: "sudo dd if=/dev/zero of=~/kasa.img bs=1M count=2048\nsudo cryptsetup luksFormat ~/kasa.img\nsudo cryptsetup open ~/kasa.img kasa\nsudo mkfs.ext4 /dev/mapper/kasa\nsudo mount /dev/mapper/kasa /mnt\n# işiniz bitince\nsudo umount /mnt\nsudo cryptsetup close kasa",
            note: {
              tr: "Bu adımlar 2 GB'lık bir dosya kapsayıcı oluşturur; gerçek disk bölümü için /dev/sdX kullanın ve verilerin yedekli olduğundan emin olun. luksFormat o bölümdeki her şeyi siler. Başlık yedeği: sudo cryptsetup luksHeaderBackup ~/kasa.img --header-backup-file kasa-header.img (bu dosyayı ayrı ve güvenli saklayın).",
              en: "These steps create a 2 GB file container; for a real disk partition use /dev/sdX and make sure data is backed up. luksFormat erases everything on that partition. Header backup: sudo cryptsetup luksHeaderBackup ~/kasa.img --header-backup-file kasa-header.img (store this file separately and securely)."
            }
          },
          {
            type: "code",
            label: {
              tr: "Tek dosyayı parolayla şifreleme (GPG)",
              en: "Encrypt a single file with a passphrase (GPG)"
            },
            text: "gpg --symmetric --cipher-algo AES256 --output gizli.pdf.gpg gizli.pdf\ngpg --decrypt --output gizli.pdf gizli.pdf.gpg",
            note: {
              tr: "Komut güçlü bir parola ister. Parolayı aynı kanaldan göndermeyin; alıcıya ayrı bir yoldan iletin. GPG'nin parola yöneticinizdeki anahtarla birlikte çalışmasını isterseniz gpg-agent kullanılır.",
              en: "The command prompts for a strong passphrase. Do not send the passphrase over the same channel; give it to the recipient separately. gpg-agent handles passphrase caching with your password manager."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Linux kurulumunda “Diski şifrele (LUKS)” seçeneğini işaretleyin; güçlü bir parola belirleyin ve yedek olarak bir kurtarma anahtarı veya ikinci parola ekleyin (cryptsetup luksAddKey).",
                en: "Tick “Encrypt disk (LUKS)” during Linux installation; set a strong passphrase and add a backup recovery key or second passphrase (cryptsetup luksAddKey)."
              },
              {
                tr: "Kurulumdan sonra LUKS başlığını yedekleyin ve yedeği şifreli bir USB'de veya çevrimdışı bir yerde saklayın. Başlık bozulursa parola işe yaramaz.",
                en: "After installation, back up the LUKS header and store it on an encrypted USB or offline location. If the header is corrupted, the passphrase is useless."
              },
              {
                tr: "Bulut depolamaya hassas dosya koyacaksanız önce Cryptomator kasasına veya şifreli bir arşive yerleştirin.",
                en: "Before placing sensitive files in cloud storage, put them in a Cryptomator vault or an encrypted archive."
              },
              {
                tr: "Yedek dosyalarınızı da şifreleyin; şifresiz bir yedek, diskinizi şifrelemeyi anlamsız kılar.",
                en: "Encrypt your backups too; an unencrypted backup makes encrypting your disk pointless."
              },
              {
                tr: "Şifreli diskte uyku (hibernation) kullanıyorsanız anahtarın diskte/swap'ta açık kalmadığından emin olun; şüpheliyseniz şifreli swap kullanın.",
                en: "If you use hibernation on an encrypted disk, ensure the key is not left on disk/swap; if unsure, use encrypted swap."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Şifrelemede parola kaybı = veri kaybı",
              en: "Lost passphrase = lost data"
            },
            text: {
              tr: "LUKS, VeraCrypt ve Cryptomator'da arka kapı yoktur; parolayı veya kurtarma anahtarını kaybederseniz veriye kimse, hatta üretici bile erişemez. Parolayı güvenli bir parola yöneticisinde ve çevrimdışı bir yedekte saklayın; düzenli olarak geri yükleme provası yapın. Cihaz açıkken veya oturum kilitsizken şifreleme sizi fiziksel erişimden korumaz; ekran kilidini de ihmal etmeyin.",
              en: "There is no back door in LUKS, VeraCrypt, or Cryptomator; if you lose the passphrase or recovery key, nobody — not even the vendor — can access the data. Store the passphrase in a secure password manager and an offline backup, and practise recovery regularly. Encryption does not protect you from physical access while the device is unlocked; do not neglect the screen lock."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili PickFOSS sayfaları",
              en: "Related PickFOSS pages"
            },
            items: [
              {
                href: "app.html?id=cryptomator",
                label: "Cryptomator",
                text: {
                  tr: "Bulut dosyalarını istemci tarafında şifreleme",
                  en: "Client-side encryption for cloud files"
                }
              },
              {
                href: "app.html?id=veracrypt",
                label: "VeraCrypt",
                text: {
                  tr: "Çapraz platform şifreli disk kapsayıcıları",
                  en: "Cross-platform encrypted disk containers"
                }
              },
              {
                href: "app.html?id=gnupg",
                label: "GnuPG",
                text: {
                  tr: "Dosya ve e-posta şifreleme araçları",
                  en: "File and email encryption tools"
                }
              }
            ]
          }
        ]
      },
      {
        id: "network-security",
        icon: "wifi",
        title: {
          tr: "Ağ güvenliği: modem, Wi-Fi ve misafir ağı",
          en: "Network security: router, Wi-Fi, and guest network"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ev ağınız internete açılan ilk kapıdır. Varsayılan yönetici parolası değiştirilmemiş bir modem, güncellenmeyen firmware veya açık bırakılmış uzaktan yönetim, ağdaki tüm cihazları riske atar. Ayrıca akıllı ev cihazları gibi güvenlik güncellemesi almayan ürünler ayrı bir ağa alınmadığında bilgisayar ve telefonlarınızla aynı broadcast alanını paylaşır. Modem ayarlarına 15 dakika ayırmak, sonradan gelen birçok sorunu önler.",
              en: "Your home network is the first door to the internet. A router with the default admin password unchanged, outdated firmware, or remote management left open puts every device on the network at risk. Smart-home devices that do not receive security updates also share the same broadcast domain as your computers and phones unless they are separated. Spending 15 minutes on router settings prevents many problems later."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yönetici parolasını değiştirin; kullanıcı adı varsayılan admin yerine farklı bir şey olsun. Parolayı parola yöneticisine kaydedin.",
                en: "Change the admin password; use a username other than the default admin. Store the password in your password manager."
              },
              {
                tr: "Modem firmware'ini güncelleyin ve otomatik güncelleme varsa açın; üretici desteği bitmiş çok eski bir modemse değiştirmeyi planlayın.",
                en: "Update router firmware and enable auto-update if offered; if the vendor no longer supports a very old router, plan to replace it."
              },
              {
                tr: "Uzaktan yönetimi (WAN'dan yönetim) kapatın; yalnızca yerel ağdan erişilebilsin.",
                en: "Disable remote management from the WAN; allow admin access only from the local network."
              },
              {
                tr: "WPS'i kapatın, UPnP'yi mümkünse kapatın; gerekiyorsa oyun konsolu gibi tek cihaz için port yönlendirme tanımlayın.",
                en: "Disable WPS and, if possible, UPnP; if needed, add port forwarding only for a specific device such as a game console."
              },
              {
                tr: "Wi-Fi için WPA3 (destekleyen cihazlarda) veya en az WPA2-AES kullanın; WEP/TKIP ve eski WPS'ten kaçının.",
                en: "Use WPA3 (where devices support it) or at least WPA2-AES for Wi-Fi; avoid WEP/TKIP and legacy WPS."
              },
              {
                tr: "Misafir ağı oluşturun ve akıllı ev cihazlarını, ziyaretçileri oraya bağlayın; misafir ağı yerel cihazlara erişemesin (AP isolation).",
                en: "Create a guest network for smart-home devices and visitors; make sure it cannot reach local devices (AP isolation)."
              },
              {
                tr: "DNS sunucularını gizlilik odaklı sağlayıcıya çevirin (ör. Quad9 veya NextDNS) veya cihazlarda DoH/DoT kullanın.",
                en: "Point DNS to a privacy-focused provider (e.g. Quad9 or NextDNS) or use DoH/DoT on devices."
              },
              {
                tr: "Kullanmadığınız servisleri kapatın: kolay paylaşım (SMB/USB portu), telnet, uzaktan bakım özellikleri.",
                en: "Turn off services you do not use: easy sharing (SMB/USB port), telnet, remote support features."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Wi-Fi güvenliği", "Durum", "Yorum"],
              en: ["Wi-Fi security", "Status", "Comment"]
            },
            rows: {
              tr: [
                ["WPA3-SAE", "Önerilen", "Kaba kuvvet ve çevrimdışı saldırılara daha dayanıklı; eski cihazlar bağlanmayabilir"],
                ["WPA2-AES (CCMP)", "Kabul edilebilir", "WPA2-TKIP'ten kaçının; güçlü parola kullanın"],
                ["WPA / TKIP", "Eski", "Kırılabilir; yalnızca eski cihaz için geçici kullanın"],
                ["WEP", "Kullanmayın", "Dakikalar içinde kırılır"],
                ["Açık ağ + captive portal", "Riskli", "Yalnızca VPN veya HTTPS ile; cihaz izolasyonu varsa daha güvenli"]
              ],
              en: [
                ["WPA3-SAE", "Recommended", "More resistant to brute-force and offline attacks; older devices may not connect"],
                ["WPA2-AES (CCMP)", "Acceptable", "Avoid WPA2-TKIP; use a strong passphrase"],
                ["WPA / TKIP", "Legacy", "Breakable; use only temporarily for old devices"],
                ["WEP", "Do not use", "Broken within minutes"],
                ["Open network + captive portal", "Risky", "Only with a VPN or HTTPS; safer with client isolation"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Linux'ta Wi-Fi MAC adresini rastgeleleştirme",
              en: "Randomise the Wi-Fi MAC address on Linux"
            },
            text: "nmcli connection show\nnmcli con modify \"EvWiFi\" wifi.cloned-mac-address random\nnmcli con up \"EvWiFi\"",
            note: {
              tr: "\"EvWiFi\" yerine kendi ağ adınızı yazın. random her bağlantıda yeni MAC üretir; bazı ağlar MAC tabanlı filtreleme yapıyorsa stable seçin. Kamu Wi-Fi ağlarında telefon ve dizüstülerde MAC rastgeleleştirmeyi açmak takip edilebilirliği azaltır.",
              en: "Replace \"EvWiFi\" with your own network name. random generates a new MAC on every connection; use stable if a network filters by MAC. Enabling MAC randomisation on phones and laptops on public Wi-Fi reduces trackability."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Halka açık Wi-Fi'de ne yapılmaz?",
              en: "What not to do on public Wi-Fi?"
            },
            text: {
              tr: "Kafe, otel ve havalimanı ağlarında bankacılık veya hassas hesap işlemlerini mümkünse erteleyin. Zorundaysanız güvenilir bir VPN kullanın, HTTPS olmayan sitelere giriş yapmayın ve sahte captive portal sayfalarının parola istemesine dikkat edin. Ücretsiz Wi-Fi adına benzeyen sahte erişim noktaları (evil twin) yaygındır; ağ adını personelden doğrulayın.",
              en: "In cafés, hotels, and airports, postpone banking or sensitive account work if possible. If you must, use a trusted VPN, never log into non-HTTPS sites, and beware fake captive portals asking for passwords. Rogue access points imitating free Wi-Fi names (evil twin) are common; verify the network name with staff."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Ağınızı haritalayın",
              en: "Map your own network"
            },
            text: {
              tr: "Modem arayüzündeki bağlı cihaz listesini tanımadığınız cihazlar için kontrol edin; tanımadığınız bir cihaz varsa Wi-Fi parolasını değiştirin ve misafir ağı izolasyonunu açın. Ayrıca ev ağınızda çalışan bir DNS filtresi (Pi-hole, AdGuard Home veya NextDNS) reklam ve izleyicileri tüm cihazlarda engeller; bu projenin ev sunucusu rehberinde Pi-hole kurulumu adım adım anlatılıyor.",
              en: "Check the modem's connected-device list for anything you do not recognise; if something is unknown, change the Wi-Fi password and enable guest-network isolation. A DNS filter on your home network (Pi-hole, AdGuard Home, or NextDNS) blocks ads and trackers on every device; this project's home-server guide walks through Pi-hole setup."
            }
          }
        ]
      },
      {
        id: "isolation",
        icon: "layers",
        title: {
          tr: "İzolasyon: profiller, sanal makineler ve kum havuzları",
          en: "Isolation: profiles, virtual machines, and sandboxes"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aynı tarayıcıda iş hesabınıza, kişisel e-postanıza ve şüpheli bir siteden indirdiğiniz dosyaya aynı oturumda erişmek, tüm bu dünyaları birbirine bağlar. İzolasyon (compartmentalization) ilkesi verileri ve kimlikleri ayırmak üzerine kuruludur: iş, kişisel, alışveriş ve hassas araştırma birbirinden ayrı profillerde veya makinelerde çalışır. Bu, hem reklam takibini hem de bir hesap ele geçirildiğinde yayılabilecek hasarı sınırlar.",
              en: "Using the same browser session for your work account, personal email, and a file downloaded from a sketchy site links all of those worlds together. The principle of compartmentalization is to separate data and identities: work, personal, shopping, and sensitive research run in distinct profiles or machines. This limits both ad tracking and the damage that can spread when one account is compromised."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Yöntem", "Neyi ayırır?", "Ne zaman kullanılır?"],
              en: ["Method", "What it separates", "When to use it"]
            },
            rows: {
              tr: [
                ["Tarayıcı profili / konteyner", "Çerezler, oturumlar, geçmiş", "Günlük iş ve kişisel kullanımı ayırmak için ilk adım"],
                ["Farklı tarayıcı veya cihaz", "Parmak izi ve hesap ilişkileri", "Bankacılık veya iş hesaplarını ayırmak"],
                ["Sanal makine (Boxes, VirtualBox, virt-manager)", "Tam işletim sistemi ve dosya sistemi", "Şüpheli yazılım denemek, ayrı kimlik yönetmek"],
                ["Flatpak / Flatseal", "Dosya, ağ, cihaz izinleri", "Masaüstü uygulamalarının erişimini sınırlamak"],
                ["Firejail / bubblewrap", "Uygulama dosya sistemi ve ağ erişimi", "Tarayıcı, PDF okuyucu gibi riskli uygulamaları sarmak"],
                ["Qubes OS", "Her uygulama ayrı VM, ekran penceresi bazlı", "Yüksek güvenlik ihtiyacı olan araştırmacı ve gazeteciler"],
                ["Tails", "Geçici, iz bırakmayan oturum + Tor", "Hassas seyahat, ödünç bilgisayar kullanımı"],
                ["Ayrı fiziksel cihaz", "Her şey; en güçlü sınır", "Yüksek riskli iş ve kişisel hayatı ayırmak"]
              ],
              en: [
                ["Browser profile / container", "Cookies, sessions, history", "First step to separate daily work and personal use"],
                ["Different browser or device", "Fingerprint and account relationships", "Separating banking or work accounts"],
                ["Virtual machine (Boxes, VirtualBox, virt-manager)", "Entire OS and filesystem", "Trying suspicious software or managing a separate identity"],
                ["Flatpak / Flatseal", "File, network, device permissions", "Limiting what desktop apps can access"],
                ["Firejail / bubblewrap", "Application filesystem and network access", "Wrapping risky apps such as browsers or PDF readers"],
                ["Qubes OS", "Each app in its own VM, window-level isolation", "Researchers and journalists with high security needs"],
                ["Tails", "Amnesic session + Tor", "Sensitive travel or using borrowed computers"],
                ["Separate physical device", "Everything; the strongest boundary", "Separating high-risk work from personal life"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Firefox'ta en az iki profil oluşturun: “kişisel” ve “iş/alışveriş”. Firefox'ta about:profiles sayfasından yeni profil açabilir, masaüstü kısayollarına ayrı profil parametresi ekleyebilirsiniz.",
                en: "Create at least two Firefox profiles: “personal” and “work/shopping”. Open about:profiles in Firefox to add a new profile and add a separate profile argument to desktop shortcuts."
              },
              {
                tr: "Daha kolay bir yol: Multi-Account Containers eklentisiyle her siteyi farklı bir renkli konteynere atayın; aynı sekmede bile çerezler konteynerler arasında paylaşılmaz.",
                en: "An easier route: with the Multi-Account Containers extension, assign each site to a differently coloured container; cookies are not shared between containers even in the same window."
              },
              {
                tr: "Şüpheli bir dosya veya yeni bir uygulama denemek için GNOME Boxes ya da virt-manager ile hafif bir sanal makine kurun; makineden çıkmak istediğinizde anlık görüntüye (snapshot) dönün.",
                en: "For a suspicious file or a new app to test, create a lightweight virtual machine with GNOME Boxes or virt-manager; when done, revert to a snapshot."
              },
              {
                tr: "Flatpak uygulamalarının izinlerini Flatseal ile gözden geçirin: bir hesap makinesinin dosya sisteminize veya mikrofonunuza erişmesi gerekmez. Gereksiz home ve network izinlerini kapatın.",
                en: "Review Flatpak app permissions with Flatseal: a calculator does not need access to your filesystem or microphone. Turn off unnecessary home and network permissions."
              },
              {
                tr: "Riskli bir masaüstü uygulamasını doğrudan çalıştırmak yerine Firejail gibi bir sarmalayıcıyla başlatmayı öğrenin (ör. firejail firefox). Profil şablonlarını inceleyip yalnızca gereken dizinlere erişim verin.",
                en: "Instead of running a risky desktop app directly, learn to launch it through a wrapper such as Firejail (e.g. firejail firefox). Inspect the profiles and grant access only to the directories it needs."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "En azından bankacılığı ayırın",
              en: "At minimum, separate banking"
            },
            text: {
              tr: "Hepsini yapmaya zamanınız olmasa bile bankacılık ve e-devlet gibi yüksek değerli hesapları günlük tarayıcınızdan ayırın: ayrı bir tarayıcı profili, tercihen yalnızca bu iş için kullanılan bir tarayıcı ve mümkünse ayrı cihaz. Bu hesaplarda eklenti sayısını minimumda tutun ve giriş bilgilerini yalnızca o profilde kullanın.",
              en: "Even if you have no time for everything, separate high-value accounts such as banking and e-government from your daily browser: a dedicated browser profile, preferably a browser used only for this, and if possible a separate device. Keep extensions to a minimum in those accounts and use login details only in that profile."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "İzolasyonun sınırları vardır",
              en: "Isolation has limits"
            },
            text: {
              tr: "Sanal makine veya Flatpak kusursuz bir hapishane değildir; kötü yapılandırılmış bir VM, paylaşılan klasörler veya pano yoluyla ana sisteme veri sızdırabilir. Ayrıca yönetici (root) yetkisiyle çalışan bir zararlı yazılım kum havuzundan kaçabilir. İzolasyon katmanlı bir savunmadır; güncelleme, yedekleme ve dikkatli davranışın yerini almaz.",
              en: "A virtual machine or Flatpak is not a perfect prison; a badly configured VM can leak data to the host via shared folders or the clipboard. Malware running with root privileges can also escape a sandbox. Isolation is one layer of defence; it does not replace updates, backups, and careful behaviour."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili PickFOSS sayfaları",
              en: "Related PickFOSS pages"
            },
            items: [
              {
                href: "app.html?id=firejail",
                label: "Firejail",
                text: {
                  tr: "Uygulamaları dosya sistemi ve ağ kısıtlarıyla çalıştırma",
                  en: "Run applications with filesystem and network restrictions"
                }
              },
              {
                href: "app.html?id=flatseal",
                label: "Flatseal",
                text: {
                  tr: "Flatpak izinlerini grafik arayüzle yönetme",
                  en: "Manage Flatpak permissions graphically"
                }
              },
              {
                href: "app.html?id=gnome-boxes",
                label: "GNOME Boxes",
                text: {
                  tr: "Kolay sanal makine oluşturma ve deneme",
                  en: "Create and try virtual machines easily"
                }
              },
              {
                href: "app.html?id=virt-manager",
                label: "virt-manager",
                text: {
                  tr: "KVM/QEMU tabanlı ayrıntılı sanallaştırma yönetimi",
                  en: "Detailed virtualization management on KVM/QEMU"
                }
              }
            ]
          }
        ]
      },
      {
        id: "phone",
        icon: "smartphone",
        title: {
          tr: "Telefon mahremiyeti: izinler, reklam kimliği ve işletim sistemi seçenekleri",
          en: "Phone privacy: permissions, advertising ID, and OS options"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Telefon, günün her saatinde yanınızda olan ve konum, kamera, mikrofon, kişiler, sağlık verileri ve ödeme bilgilerine erişebilen en hassas cihazınızdır. İzinlerin çoğu uygulamayı ilk açtığınızda sorulur ve sonrasında unutulur; oysa bir flaş uygulamasının kişilerinize erişmesi gerekmez. Hem izinleri gözden geçirmek hem de hangi işletim sistemini kullandığınızı bilinçli seçmek büyük fark yaratır.",
              en: "Your phone is with you every hour of the day and can access location, camera, microphone, contacts, health data, and payment details. Most permissions are requested when you first open an app and then forgotten; a flashlight app does not need your contacts. Reviewing permissions and making a conscious choice about which operating system you use makes a big difference."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Seçenek", "Artısı", "Sınırı / not"],
              en: ["Option", "Advantage", "Limitation / note"]
            },
            rows: {
              tr: [
                ["GrapheneOS (Pixel)", "Donanım güvenliği güçlü, izinler sıkı, sandboxed Play Services isteğe bağlı", "Yalnızca Pixel cihazlar; kurulum ve bazı uygulamalarda uyum sorunları"],
                ["CalyxOS", "Pixel ve bazı cihazlarda kolay kurulum, microG seçeneği", "Cihaz listesi sınırlı; GrapheneOS kadar sıkı değil"],
                ["LineageOS", "Birçok eski cihazı canlandırır, açık kaynak", "Google servisleri yok; güvenlik yamaları gecikebilir"],
                ["Stok Android", "Geniş uygulama uyumu", "Google veri toplama yoğun; ayarlardan azaltılabilir"],
                ["iOS", "Kilitli ekosistem, iyi varsayılan şifreleme, Lockdown Mode", "Apple'a bağımlılık; yedekler ve iCloud ayarları dikkat ister"]
              ],
              en: [
                ["GrapheneOS (Pixel)", "Strong hardware security, strict permissions, optional sandboxed Play Services", "Pixel devices only; installation and some app compatibility hurdles"],
                ["CalyxOS", "Easier setup on Pixel and some devices, microG option", "Limited device list; not as hardened as GrapheneOS"],
                ["LineageOS", "Revives many older devices, open source", "No Google services; security patches may be delayed"],
                ["Stock Android", "Broadest app compatibility", "Heavy Google data collection; can be reduced in settings"],
                ["iOS", "Locked-down ecosystem, good default encryption, Lockdown Mode", "Apple dependency; backups and iCloud settings need attention"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Ayarlar > Uygulamalar > İzinler bölümünde konum, mikrofon, kamera, kişiler, dosyalar ve yakındaki cihazlar izinlerini tek tek gözden geçirin; “yalnızca kullanırken” seçeneğini tercih edin.",
                en: "In Settings > Apps > Permissions, review location, microphone, camera, contacts, files, and nearby devices one by one; prefer “only while using”."
              },
              {
                tr: "Konum geçmişini (Google Haritalar Zaman Çizelgesi) kapatın veya otomatik silin; reklam kimliğini sıfırlayıp kişiselleştirilmiş reklamları kapatın.",
                en: "Turn off or auto-delete location history (Google Maps Timeline); reset the advertising ID and turn off personalised ads."
              },
              {
                tr: "Gereksiz uygulamaları kaldırın; özellikle ücretsiz oyunlar, flaş, QR tarayıcı ve “temizlik” uygulamaları reklam ve veri toplama odaklıdır.",
                en: "Remove unnecessary apps; free games, flashlights, QR scanners, and “cleaner” apps in particular are focused on ads and data collection."
              },
              {
                tr: "Özel DNS (Private DNS) ayarını açıp güvenilir bir sağlayıcı adresi girin (ör. dns.quad9.net veya cihaz üreticinizin desteklediği DoT sağlayıcısı).",
                en: "Enable Private DNS and enter a trusted provider hostname (e.g. dns.quad9.net or a DoT provider supported by your device)."
              },
              {
                tr: "Ekran kilidini güçlü bir PIN veya parolayla kullanın, biyometriği yalnızca ekran kilidi için açın; telefonunuzun şifreli olduğundan emin olun (modern cihazlarda varsayılan).",
                en: "Use a strong PIN or passphrase for the lock screen and enable biometrics only for unlocking; ensure your phone is encrypted (default on modern devices)."
              },
              {
                tr: "Bulut yedeklerini şifreleyin veya yalnızca güvendiğiniz cihaza yerel yedek alın; WhatsApp/Google yedekleri hesabınıza erişen biri için açık kapı olabilir.",
                en: "Encrypt cloud backups or back up locally to a device you trust; WhatsApp/Google backups can be an open door for anyone with access to your account."
              },
              {
                tr: "Uygulamaları yalnızca resmî mağazadan veya F-Droid gibi güvenilir kaynaklardan yükleyin; APK dosyalarını rastgele sitelerden indirmeyin.",
                en: "Install apps only from official stores or trusted sources such as F-Droid; do not download APKs from random sites."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "SIM kartınız ve numaranız da bir hesaptır",
              en: "Your SIM card and number are an account too"
            },
            text: {
              tr: "Telefon numaranız birçok hesabın kurtarma anahtarıdır. Operatörünüzde SIM değişikliği için ek doğrulama/şifre açın, kayıp durumunda hattı hemen dondurun ve numaranızı mümkün olduğunca az yerde kullanın. SMS tabanlı 2FA'yı kritik hesaplarda uygulama tabanlı kod veya donanım anahtarıyla değiştirin.",
              en: "Your phone number is the recovery key for many accounts. Enable extra verification/a PIN for SIM changes at your carrier, freeze the line immediately if the phone is lost, and use your number in as few places as possible. Replace SMS 2FA on critical accounts with app-based codes or a hardware key."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Uçak modu ve konum hakkında gerçekler",
              en: "Facts about aeroplane mode and location"
            },
            text: {
              tr: "Uçak modu hücresel bağlantıyı keser ama Wi-Fi ve Bluetooth'u ayrıca kapatmadıkça cihaz iz bırakabilir. Hücresel ağ açıkken operatörünüz hangi baz istasyonuna bağlandığınızı görür; bu, telefonu kapatana kadar konumunuzu yaklaşık olarak gösterir. Hassas görüşmeler için telefonu tamamen kapatmak veya Faraday çantası kullanmak gerekir; GPS'in kapanması bu operatör kaydını değiştirmez.",
              en: "Aeroplane mode cuts the cellular radio, but the device can still leave traces unless Wi-Fi and Bluetooth are turned off separately. With the cellular radio on, your carrier sees which cell tower you are attached to, which approximates your location until the phone is powered off. Sensitive meetings require powering the phone off completely or using a Faraday bag; turning off GPS does not change that carrier record."
            }
          }
        ]
      },
      {
        id: "social-media",
        icon: "users",
        title: {
          tr: "Sosyal medya, aşırı paylaşım ve fotoğraf meta verileri",
          en: "Social media, oversharing, and photo metadata"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Sosyal medyada paylaştığınız her fotoğraf, yorum ve “neredeyim” etiketi sizin hakkınızda bir arayüz oluşturur. Seyahat fotoğrafları evde olmadığınızı, doğum günü paylaşımları annelik kızlık soyadınızı, okul ve iş yeri bilgileri kimlik avı sorularının yanıtlarını açığa çıkarabilir. Ayrıca fotoğrafların içinde EXIF denilen ve çekim yeri, cihaz modeli, hatta tarih-saat bilgisini taşıyan meta veriler bulunabilir.",
              en: "Every photo, comment, and “I'm here” tag you share on social media builds a portrait of you. Travel photos reveal that you are away from home, birthday posts can expose your mother's maiden name, and school or workplace details answer phishing security questions. Photos can also contain EXIF metadata such as where and when they were taken and which device was used."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Her platformda gizlilik ayarlarını gözden geçirin: kimler arkadaş ekleyebilir, kimler yorum yapabilir, etiketlenme onayı açık mı, telefon ve e-posta görünür mü?",
                en: "Review privacy settings on every platform: who can add you, who can comment, is tag approval on, are your phone and email visible?"
              },
              {
                tr: "Kişisel bilgileri profilde minimumda tutun: gerçek doğum tarihi, telefon numarası, ev adresi, işyeri ve okul bilgisi zorunlu değilse eklemeyin.",
                en: "Keep personal details on your profile minimal: do not add your real birth date, phone number, home address, employer, or school unless necessary."
              },
              {
                tr: "Bağlı uygulamaları temizleyin: yıllar önce izin verdiğiniz oyunlar, anketler ve “X ile giriş yap” uygulamalarının erişimini kaldırın.",
                en: "Clean up connected apps: revoke access for games, quizzes, and “log in with X” apps you authorised years ago."
              },
              {
                tr: "Hesap güvenliğini güçlendirin: 2FA, passkey, yetkisiz oturumları kapatma, giriş uyarıları. Kritik hesaplarda şifre yöneticisiyle tekil parola kullanın.",
                en: "Secure accounts: 2FA, passkeys, revoking active sessions, login alerts. Use unique passwords from your password manager on important accounts."
              },
              {
                tr: "Paylaşmadan önce fotoğraflardan konum/EXIF bilgisini silin; birçok platform yüklerken silse de dosyayı başka biriyle ya da bir sitede paylaşırken silinmemiş olabilir.",
                en: "Strip location/EXIF data before sharing photos; many platforms remove it on upload, but the file may still carry it when shared elsewhere."
              },
              {
                tr: "Eski gönderileri gözden geçirin: eski e-postalar, telefon numaraları, adres bilgileri, araç plakası, bilet ve boarding pass fotoğrafları hâlâ görünür olabilir.",
                en: "Review old posts: former emails, phone numbers, addresses, licence plates, and ticket or boarding-pass photos may still be visible."
              },
              {
                tr: "Kullanmadığınız hesapları silin veya devre dışı bırakın; sizden önceki yılların verisi de sızabilir.",
                en: "Delete or deactivate accounts you no longer use; data from years before can still leak."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Fotoğraftaki EXIF bilgisini silme (exiftool)",
              en: "Strip EXIF data from a photo (exiftool)"
            },
            text: "sudo apt install libimage-exiftool-perl\nexiftool -all= -overwrite_original foto.jpg\nexiftool foto.jpg | head",
            note: {
              tr: "-all= tüm meta verileri siler (yön ve renk profili gibi bazı bilgiler de gidebilir). Önce bir kopya üzerinde deneyin. Windows ve macOS için ExifTool sitesindeki ikili dosyalar kullanılabilir; bazı dosya yöneticileri “konumu kaldır” seçeneği de sunar.",
              en: "-all= removes all metadata (some information such as orientation and colour profile may go too). Try it on a copy first. Windows and macOS binaries are available from the ExifTool site; some file managers also offer a “remove location” option."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "“Gizli” hesaplar da veri sızdırır",
              en: "“Private” accounts leak data too"
            },
            text: {
              tr: "Özel bir hesap, oradaki herkesin güvenilir olduğu anlamına gelmez; ekran görüntüleri dolaşabilir. Ayrıca bazı platformlar reklam hedefleme için “gizli” tercihlerinizi de kullanır. Zorunlu olmayan gerçek bilgileri paylaşmamak, hesabı kapatmaktan daha etkilidir. Çocukların fotoğraflarını paylaşırken rızayı ve gelecekteki dijital ayak izlerini düşünün.",
              en: "A private account does not mean everyone there is trustworthy; screenshots travel. Some platforms also use your “private” preferences for ad targeting. Not sharing real details that are not required is more effective than closing an account. When sharing photos of children, consider consent and their future digital footprint."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "İlişkisel güvenlik: konum paylaşımını sınırlayın",
              en: "Relational safety: limit location sharing"
            },
            text: {
              tr: "Tanıdığınız veya güvendiğiniz biriyle bile canlı konum paylaşmayı süresiz açık bırakmayın; mümkünse yalnızca belirli bir süre için paylaşın. Ayrılık veya anlaşmazlık durumunda eski ortakların hesap erişimi, ortak bulut aile planı, “Ailemi Bul” gibi özellikler ve cihaz paylaşımı kontrol edilmelidir.",
              en: "Do not leave live location sharing on indefinitely, even with someone you trust; if possible, share only for a set period. After a separation or dispute, review ex-partners' account access, shared cloud family plans, features like Find My, and device sharing."
            }
          }
        ]
      },
      {
        id: "backups-and-disposal",
        icon: "archive",
        title: {
          tr: "Yedekleme, şifreli arşivler ve verinin güvenli imhası",
          en: "Backups, encrypted archives, and secure data disposal"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Gizlilik ve güvenlik pratiğinin en sık ihmal edilen parçası yedeklemedir; çünkü yedek, fidye yazılımından disk arızasına ve cihaz hırsızlığına kadar tüm senaryolarda verinizi kurtarır. Ancak yedek aynı zamanda verinizin ikinci bir kopyasıdır ve şifrelenmemişse yeni bir risk oluşturur. 3-2-1 kuralı: verinin en az üç kopyası, iki farklı ortamda ve biri fiziksel olarak ayrı bir yerde bulunmalı; kritik yedekler şifreli olmalıdır.",
              en: "Backups are the most neglected part of privacy and security practice, yet they rescue your data in every scenario from ransomware to disk failure and theft. But a backup is also a second copy of your data and creates a new risk if left unencrypted. The 3-2-1 rule: keep at least three copies of your data, on two different media, with one physically off-site; critical backups must be encrypted."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç / yöntem", "Ne için?", "Not"],
              en: ["Tool / method", "Best for", "Note"]
            },
            rows: {
              tr: [
                ["restic / Borg", "Şifreli, artımlı yedekleme", "Uzaktaki depoya da şifreli gider; depolama sağlayıcı içeriği görmez"],
                ["Deja Dup (GNOME)", "Basit masaüstü yedeği", "Arka uçta duplicity; şifreleme ve zamanlama ayarlanabilir"],
                ["Syncthing", "Cihazlar arası eşitleme", "Yedek değildir; yanlışlıkla silinen dosya diğer cihazdan da silinir"],
                ["rclone", "Bulut depolama kopyalama/eşitleme", "Şifreli uzak depo (crypt) yapılandırılabilir"],
                ["Çevrimdışı USB/SSD", "Hızlı ve ucuz yedek", "Şifreli kapsayıcıda tutun; evden uzakta ikinci kopya"],
                ["Kâğıt / metal yedek", "Kurtarma kodları, ana parola", "Elektronik olmayan, çevrimdışı son çare"]
              ],
              en: [
                ["restic / Borg", "Encrypted, incremental backups", "Encrypted before reaching remote storage; the provider cannot see contents"],
                ["Deja Dup (GNOME)", "Simple desktop backup", "Uses duplicity under the hood; encryption and scheduling available"],
                ["Syncthing", "Device-to-device sync", "Not a backup; an accidental deletion syncs to other devices too"],
                ["rclone", "Cloud storage copy/sync", "Can configure an encrypted remote (crypt)"],
                ["Offline USB/SSD", "Fast and cheap backup", "Keep in an encrypted container; store a second copy off-site"],
                ["Paper / metal backup", "Recovery codes, master password", "Non-electronic, offline last resort"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Yedeği şifreleyip bütünlüğünü doğrulama",
              en: "Encrypt a backup and verify its integrity"
            },
            text: "tar -czf yedek.tar.gz ~/Belgeler ~/Resimler\ngpg --symmetric --cipher-algo AES256 yedek.tar.gz\nsha256sum yedek.tar.gz.gpg > yedek.sha256\nsha256sum -c yedek.sha256\n# geri yükleme testi\ngpg --decrypt yedek.tar.gz.gpg | tar -tzf - | head",
            note: {
              tr: "gpg --symmetric parola ister; bu parolayı yedekten ayrı saklayın. tar -tzf - arşivin içeriğini açmadan listeler; böylece geri yükleme provası yapmış olursunuz. Büyük arşivler için restic veya Borg gibi artımlı araçlar daha uygundur.",
              en: "gpg --symmetric asks for a passphrase; store it separately from the backup. tar -tzf - lists the archive without extracting, giving you a restore rehearsal. For large archives, incremental tools such as restic or Borg are more suitable."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Yedeklerin şifreli olduğundan emin olun; bulut sağlayıcıya şifreli bloklar dışında bir şey gitmesin.",
                en: "Make sure backups are encrypted; nothing but encrypted blobs should reach a cloud provider."
              },
              {
                tr: "Şifreleme parolasını yedekten ayrı bir yerde saklayın; aynı kutuda duran şifre bir işe yaramaz.",
                en: "Store the encryption passphrase separately from the backup; a password in the same box is useless."
              },
              {
                tr: "Düzenli aralıklarla geri yükleme provası yapın: yedeği başka bir cihaza açıp birkaç dosyanın gerçekten okunabildiğini kontrol edin.",
                en: "Rehearse restoration regularly: open the backup on another device and verify that a few files actually read correctly."
              },
              {
                tr: "Yedeklerinizin en az bir kopyasını fiziksel olarak ayrı bir yerde (güvenli bir dolap, güvendiğiniz bir yakın) tutun; hırsızlık veya yangın durumunda ikinci kopya işe yarar.",
                en: "Keep at least one copy physically off-site (a safe, a trusted relative); the second copy matters in a theft or fire."
              },
              {
                tr: "Kritik yedeklerin kurtarma kodlarını ve anahtar dosyalarını da yedekleyin; şifreli yedek tek başına anahtarsız açılmaz.",
                en: "Back up recovery codes and key files too; an encrypted backup cannot be opened without its key."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Eski cihazı devretmeden önce",
              en: "Before passing on an old device"
            },
            text: {
              tr: "Diskteki verileri silmeden önce disk şifrelemesini kullandıysanız cihazı fabrika ayarlarına döndürmek anahtarı yok eder ve veri okunamaz hale gelir. Şifresiz bir HDD'de tek geçişli rastgele yazma, SSD'de ise üreticinin Secure Erase/ATA Sanitize aracı veya şifreleme + fabrika sıfırlama gerekir; shred komutu SSD'lerde her hücreyi garanti kapsamaz. En kritik veriler için fiziksel imha (diskin ezilmesi/parçalanması) tek kesin çözümdür.",
              en: "If you used disk encryption before erasing, a factory reset destroys the key and makes the data unreadable. On an unencrypted HDD, a single pass of random overwrite helps; on an SSD you need the vendor's Secure Erase/ATA Sanitize tool or encryption plus factory reset, since shred does not guarantee every SSD cell is overwritten. Physical destruction (crushing/shredding the drive) is the only certain option for truly critical data."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Silinen dosya SSD'de hemen kaybolmaz",
              en: "Deleted files do not vanish immediately on SSDs"
            },
            text: {
              tr: "SSD'lerde TRIM ve aşınma dengeleme nedeniyle silinen bir dosyanın kalıntıları bir süre yazılabilir alanlarda kalabilir. Gizli bir dosyayı sildikten sonra tam disk şifreleme kullanıyorsanız risk düşüktür; kullanmıyorsanız hassas veriler için şifreli kapsayıcı tercih edin. Yedeklerden silinen dosyalar da sızıntı kaynağı olabilir; “her yerde sil” adımını unutmayın.",
              en: "On SSDs, TRIM and wear leveling mean remnants of a deleted file can remain in writable cells for a while. If you use full-disk encryption, the risk after deleting a sensitive file is low; if not, prefer an encrypted container for sensitive data. Deleted files in backups can also leak; do not skip the “delete everywhere” step."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili PickFOSS sayfaları",
              en: "Related PickFOSS pages"
            },
            items: [
              {
                href: "app.html?id=restic",
                label: "restic",
                text: {
                  tr: "Şifreli ve artımlı yedekleme aracı",
                  en: "Encrypted incremental backup tool"
                }
              },
              {
                href: "app.html?id=syncthing",
                label: "Syncthing",
                text: {
                  tr: "Kendi cihazlarınız arasında uçtan uca eşitleme",
                  en: "End-to-end sync between your own devices"
                }
              },
              {
                href: "app.html?id=rclone",
                label: "rclone",
                text: {
                  tr: "Bulut depolarına şifreli kopyalama",
                  en: "Encrypted copying to cloud storage"
                }
              }
            ]
          }
        ]
      },
      {
        id: "physical-hardware",
        icon: "cpu",
        title: {
          tr: "Donanım güvenliği: firmware'den fiziksel önlemlere",
          en: "Hardware security: from firmware to physical measures"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Mahremiyet yalnızca yazılım ayarlarından ibaret değildir; cihazın fiziksel bütünlüğü ve firmware katmanı en temel savunmadır. İyi bir yazılım güvenliği, firmware'i değiştirilmiş veya diskine fiziksel erişilmiş bir cihazda işe yaramaz. Bu bölüm, veriden donanıma uzanan rehberin son halkasında BIOS/UEFI şifresinden TPM'e, DMA saldırılarından kamera kapaklarına ve açık firmware projelerine kadar fiziksel katmanı ele alır.",
              en: "Privacy is not only software settings; the physical integrity of the device and the firmware layer are the most fundamental defence. Good software security is useless on a device whose firmware has been modified or whose disk has been physically accessed. In the final link of this data-to-hardware guide, we cover the physical layer: from BIOS/UEFI passwords to TPM, from DMA attacks to camera covers and open-firmware projects."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Katman", "Önlem", "Koruduğu tehdit"],
              en: ["Layer", "Measure", "Threat it addresses"]
            },
            rows: {
              tr: [
                ["Firmware", "BIOS yönetici şifresi, Secure Boot, güncel firmware, BIOS Write Protect", "Önyükleme rootkit'leri, evil maid, yetkisiz USB önyükleme"],
                ["Disk", "Tam disk şifreleme (LUKS/BitLocker/FileVault) + güçlü ekran kilidi", "Cihaz hırsızlığı, disk sökme"],
                ["TPM", "Anahtar ve ölçüm koruması; kurtarma anahtarını çevrimdışı saklama", "Disk şifresi anahtarının çalınması"],
                ["DMA / IOMMU", "VT-d / AMD-Vi açık, Thunderbolt güvenliği (IOMMU ile)", "Kötü niyetli PCIe/Thunderbolt cihazlarıyla bellek okuma"],
                ["USB", "USB veri engelleyici (data blocker), usbguard, bilinmeyen USB takmamak", "Kötü niyetli USB, Rubber Ducky, BadUSB"],
                ["Kamera / mikrofon", "Fiziksel kapak, kullanılmayan radyoları kapatma, donanım kesici", "Uzaktan izleme, casus yazılım"],
                ["Ekran / omuz sörfü", "Gizlilik filtresi, ekranı kilitleme alışkanlığı", "Çevredeki kişilerin ekranı görmesi"],
                ["Taşıma", "Faraday çantası, cihazı gözetimsiz bırakmamak", "Hücresel izleme, evil maid, fiziksel müdahale"],
                ["Tedarik zinciri", "Açık firmware (coreboot), güvenilir satıcı, ikinci el cihazı sıfırlama", "Fabrika düzeyinde müdahale, Intel ME/AMD PSP"]
              ],
              en: [
                ["Firmware", "BIOS admin password, Secure Boot, updated firmware, BIOS Write Protect", "Bootkits, evil maid, unauthorised USB boot"],
                ["Disk", "Full-disk encryption (LUKS/BitLocker/FileVault) + strong screen lock", "Device theft, disk removal"],
                ["TPM", "Key and measurement protection; keep recovery key offline", "Theft of the disk encryption key"],
                ["DMA / IOMMU", "VT-d / AMD-Vi enabled, Thunderbolt security via IOMMU", "Memory reads by malicious PCIe/Thunderbolt devices"],
                ["USB", "USB data blocker, usbguard, not plugging in unknown USBs", "Malicious USB, Rubber Ducky, BadUSB"],
                ["Camera / mic", "Physical cover, turn off unused radios, hardware kill switch", "Remote spying, spyware"],
                ["Screen / shoulder surfing", "Privacy filter, habit of locking the screen", "People nearby reading your screen"],
                ["Travel", "Faraday bag, never leaving devices unattended", "Cellular tracking, evil maid, physical tampering"],
                ["Supply chain", "Open firmware (coreboot), trusted vendors, resetting second-hand devices", "Factory-level tampering, Intel ME/AMD PSP"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "BIOS/UEFI yönetici şifresi koyun; USB'den önyüklemeyi kısıtlayın (gerektiğinde geçici açın) ve Secure Boot'u etkin bırakın.",
                en: "Set a BIOS/UEFI administrator password; restrict booting from USB (open it temporarily when needed) and leave Secure Boot on."
              },
              {
                tr: "Kullanmadığınız kablosuz radyoları kapatın (Bluetooth, Wi-Fi, webcam, mikrofon) ve dizüstünde kamera kapağı gibi fiziksel kesici varsa kullanın.",
                en: "Turn off unused radios (Bluetooth, Wi-Fi, webcam, microphone) and use physical kill switches on laptops where available."
              },
              {
                tr: "Güvenmediğiniz USB bellekleri takmayın; yabancı bir bilgisayarda USB belleğinizi takarken veri hatlarının yalnızca güç taşıdığından emin olun (USB veri engelleyici).",
                en: "Do not plug in untrusted USB drives; when using your own USB on someone else's computer, ensure only power lines are used (USB data blocker)."
              },
              {
                tr: "Yüksek güvenlik gerekiyorsa Thunderbolt/PCIe hot-plug'ı IOMMU korumasıyla kullanın; eski cihazlarda DMA saldırısına karşı cihazı uyurken bile kilitleyin.",
                en: "For high-security use, enable Thunderbolt/PCIe hot-plug with IOMMU protection; on older devices, keep the device locked even while asleep against DMA attacks."
              },
              {
                tr: "Seyahatte cihazı gözetimsiz bırakmayın; mümkünse varsayılan olarak kapalı (hibernasyonda değil) bir cihaz kullanın ve gerekirse Faraday çantası taşıyın.",
                en: "Do not leave devices unattended when travelling; prefer a device that is powered off (not hibernating) and carry a Faraday bag if needed."
              },
              {
                tr: "Eski cihazı satmadan veya atarken diski şifreleyin/sıfırlayın ya da fiziksel olarak imha edin; SSD'de Secure Erase kullanın.",
                en: "Before selling or discarding old devices, encrypt/reset or physically destroy the disk; use Secure Erase on SSDs."
              },
              {
                tr: "Firmware'inizi düzenli güncelleyin ve fwupd güvenlik raporunu kontrol edin; kritik güncellemeleri geciktirmeyin.",
                en: "Keep firmware updated and check the fwupd security report; do not delay critical updates."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Firmware ve IOMMU durumunu kontrol etme (Linux)",
              en: "Check firmware and IOMMU status (Linux)"
            },
            text: "fwupdmgr get-devices\nsudo dmesg | grep -i -e DMAR -e AMD-Vi\nls /sys/class/tpm/ 2>/dev/null\nsudo fwupdmgr security",
            note: {
              tr: "dmesg çıktısında DMAR veya AMD-Vi satırları IOMMU'nun desteklendiğini gösterir; BIOS'ta VT-d/AMD-Vi açık olmayabilir. fwupdmgr security yalnızca yeni fwupd sürümlerinde bulunur ve HSI puanını gösterir.",
              en: "DMAR or AMD-Vi lines in dmesg indicate IOMMU support; it may still be disabled in BIOS as VT-d/AMD-Vi. fwupdmgr security exists only in newer fwupd versions and shows the HSI score."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Intel ME ve AMD PSP: işlemcinin içindeki küçük bilgisayar",
              en: "Intel ME and AMD PSP: a small computer inside your CPU"
            },
            text: {
              tr: "Modern x86 işlemcilerde ana çekirdeklerden bağımsız çalışan bir yönetim alt sistemi bulunur (Intel Management Engine veya AMD Platform Security Processor). Uzaktan yönetim, güç ve fan kontrolü gibi görevler için tasarlanmıştır; kapatılamaz ve kapalı kaynaktır. Gizliliğe çok önem veriyorsanız BIOS'ta ME/PSP ilgili ayarları (varsa) kısıtlayın, coreboot gibi açık firmware projelerini veya Libreboot destekli donanımı değerlendirin; ancak bu, tehdit modelinize bağlıdır.",
              en: "Modern x86 CPUs include a management subsystem running independently of the main cores (Intel Management Engine or AMD Platform Security Processor). It is designed for remote management, power and fan control; it cannot be fully disabled and is closed source. If privacy matters deeply, restrict any ME/PSP-related BIOS settings, and consider open firmware projects such as coreboot or Libreboot-supported hardware; whether this is worth it depends on your threat model."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "İkinci el cihaz ve kurumsal cihaz riski",
              en: "Second-hand and corporate device risks"
            },
            text: {
              tr: "İkinci el aldığınız bir dizüstü veya kurumsal cihazda önceki sahibinin MDM profili, BIOS şifresi veya donanım değişikliği olabilir. Cihazı almadan önce BIOS şifresinin kaldırıldığını doğrulayın, mümkünse firmware'i yeniden yazın ve diski sıfırlayın. Kurumsal cihazlarda yönetim ajanları (MDM) cihazı izleyebilir; kişisel kullanım için ayrı cihaz veya temiz kurulum tercih edin.",
              en: "A second-hand laptop or ex-corporate device may carry the previous owner's MDM profile, BIOS password, or hardware modifications. Confirm the BIOS password is removed before buying, reflash firmware if possible, and reset the disk. Corporate devices may have management agents (MDM) that monitor the device; prefer a separate device or clean install for personal use."
            }
          }
        ]
      },
      {
        id: "digital-footprint",
        icon: "search",
        title: {
          tr: "Dijital ayak izinizi kendiniz tarayın",
          en: "Audit your own digital footprint"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bazen en değerli bilgi, sizin hakkınızda internette zaten açık olan bilgidir. Bir saldırgan veya dolandırıcı ilk olarak adınızı, e-postanızı ve telefon numaranızı arar; sosyal medya profilleri, eski forum üyeliği, sızmış veri tabanları ve fotoğraf meta verileriyle kimlik avı sorularını yanıtlayabilir. Kendi OSINT taramanızı yapmak hem neyin açıkta olduğunu gösterir hem de hangi hesabı temizlemeniz gerektiğini netleştirir.",
              en: "Sometimes the most valuable information is what is already public about you online. An attacker or scammer first searches your name, email, and phone number; social-media profiles, old forum memberships, leaked databases, and photo metadata can answer phishing questions. Doing your own OSINT scan shows what is exposed and clarifies which account to clean up."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Adınızı, e-posta adreslerinizi ve kullanıcı adlarınızı tırnak içinde arayın; sonuçlarda eski hesaplar, forum imzaları ve fotoğraflar çıkabilir.",
                en: "Search your name, email addresses, and usernames in quotes; old accounts, forum signatures, and photos may surface."
              },
              {
                tr: "haveibeenpwned.com üzerinden e-posta ve (varsa) parola ihlallerini kontrol edin; sızan hesapları kapatın veya parolalarını değiştirin.",
                en: "Check email and (where available) password breaches on haveibeenpwned.com; close or change the passwords of leaked accounts."
              },
              {
                tr: "Google hesabınız varsa “Hesabımı kontrol et” ve myactivity.google.com sayfalarında hangi cihaz ve aktivitelerin kayıtlı olduğunu görün; oturumları kapatın.",
                en: "If you have a Google account, review “Security checkup” and myactivity.google.com to see which devices and activities are recorded; sign out sessions."
              },
              {
                tr: "Telefon numaranızı arama motorlarında aratın; rehber sitelerinde veya eski ilanlarda görünüyor olabilir, kaldırma talebi oluşturun.",
                en: "Search your phone number; it may appear in directory sites or old listings — file removal requests."
              },
              {
                tr: "Kullandığınız kullanıcı adının başka platformlarda da aynı olup olmadığını kontrol edin; aynı kullanıcı adı hesapları birbirine bağlar.",
                en: "Check whether your username exists on other platforms; the same username links accounts together."
              },
              {
                tr: "Fotoğraflarınızı ters arama (reverse image search) ile kontrol edin; profil fotoğrafınızın başka yerde kullanılıp kullanılmadığını görün.",
                en: "Run reverse image searches on your photos to see whether your profile picture is reused elsewhere."
              },
              {
                tr: "Açık kalan belgeleri kontrol edin: paylaşım bağlantıları olan Google Drive dosyaları, eski blog yazılarındaki PDF'ler ve ekran görüntüleri.",
                en: "Check exposed documents: shared Google Drive links, PDFs in old blog posts, and screenshots."
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Kendi kendinizi kontrol edebileceğiniz araçlar",
              en: "Tools to check yourself"
            },
            items: [
              {
                href: "https://haveibeenpwned.com/",
                external: true,
                label: "Have I Been Pwned",
                text: {
                  tr: "E-posta adresinizin bilinen veri ihlallerinde görünüp görünmediğini sorgulayın",
                  en: "Check whether your email appears in known data breaches"
                }
              },
              {
                href: "https://coveryourtracks.eff.org/",
                external: true,
                label: "EFF Cover Your Tracks",
                text: {
                  tr: "Tarayıcı parmak izinizi ve izlenebilirliğinizi test edin",
                  en: "Test your browser fingerprint and trackability"
                }
              },
              {
                href: "https://amiunique.org/",
                external: true,
                label: "AmIUnique",
                text: {
                  tr: "Parmak izi özelliklerinizi diğer kullanıcılarla karşılaştırın",
                  en: "Compare your fingerprint attributes with other users"
                }
              },
              {
                href: "https://myactivity.google.com/",
                external: true,
                label: "Google Etkinlik Denetimi",
                text: {
                  tr: "Google hesabınızda kayıtlı arama, konum ve YouTube etkinliklerini görün",
                  en: "View search, location, and YouTube activity saved in your Google account"
                }
              },
              {
                href: "https://justdeleteme.xyz/",
                external: true,
                label: "JustDeleteMe",
                text: {
                  tr: "Hizmetlerin hesap silme zorluk seviyelerini ve bağlantılarını görün",
                  en: "See account-deletion difficulty ratings and links for services"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Sorun çıkarmaya gerek yok, azaltmak yeter",
              en: "No need to disappear, reducing is enough"
            },
            text: {
              tr: "Amaç sıfır ayak izi değil, sizin hakkınızda gereksiz bilgiyi azaltmaktır. Eski bir forum hesabını silmek, eski telefon numaranızı kaldırmak veya arama sonuçlarında görünen bir belgeyi silmek, aylarca uğraşmadan yüksek fayda sağlar. Bu taramayı yılda bir kez tekrarlamak yeterlidir.",
              en: "The goal is not zero footprint but less unnecessary information about you. Deleting an old forum account, removing an old phone number, or taking down a document that shows up in search results delivers high value without months of effort. Repeating this scan once a year is enough."
            }
          }
        ]
      },
      {
        id: "incident-response",
        icon: "alert-circle",
        title: {
          tr: "Olay müdahalesi: cihaz kaybı, hesap ele geçirme ve zararlı yazılım",
          en: "Incident response: lost devices, account takeover, and malware"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "En iyi önlemler bile bir gün yetersiz kalabilir. Önemli olan, kötü bir olay yaşandığında ne yapacağınızı önceden bilmek ve panikle yanlış adımlar atmamaktır. Bu bölümdeki adımları bir kriz anında hatırlamak zor olabilir; bu yüzden güvendiğiniz bir kişiye planınızı anlatmak ve önemli kurtarma kodlarını çevrimdışı saklamak işinizi kolaylaştırır.",
              en: "Even the best precautions can fail one day. What matters is knowing in advance what to do when something bad happens and not taking wrong steps in a panic. Remembering the steps below in a crisis is hard, so telling a trusted person your plan and keeping critical recovery codes offline makes things easier."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Cihaz kayboldu/çalındı: mümkünse “Cihazımı Bul” ile uzaktan kilitleyin veya silin; operatörü arayıp SIM'i dondurun, bankacılık uygulamalarını geçici kapatın.",
                en: "Device lost/stolen: if possible lock or erase it remotely with “Find My Device”; call your carrier to freeze the SIM and temporarily disable banking apps."
              },
              {
                tr: "Aynı cihazdaki hesapların oturumlarını başka bir cihazdan kapatın, parolalarını değiştirin ve 2FA cihazlarını yeniden kaydedin; e-posta hesabından başlayın.",
                en: "From another device, revoke sessions of accounts on the lost device, change passwords, and re-enrol 2FA devices; start with the email account."
              },
              {
                tr: "Hesap ele geçirildiyse: hesabın kurtarma e-postasını ve telefonunu kontrol edin, yetkisiz uygulamaları ve yönlendirme kurallarını kaldırın, destek kanalına başvurun.",
                en: "Account compromised: check the recovery email and phone, remove unauthorised apps and forwarding rules, and contact the service's support."
              },
              {
                tr: "Zararlı yazılımdan şüpheleniyorsanız: cihazı ağdan ayırın, önemli dosyaları şifreli bir diske yedekleyin, biçimlendirip temiz kurulum yapın; parolaları temiz bir cihazdan değiştirin.",
                en: "If you suspect malware: disconnect the device from the network, back up important files to an encrypted disk, wipe and reinstall the system, and change passwords from a clean device."
              },
              {
                tr: "Kimlik hırsızlığı veya dolandırıcılık yaşandıysa bankayı, gerekliyse kolluğu bilgilendirin; Türkiye'de KVKK kapsamında veri ihlali bildirimi ve kayıt tutma süreçlerini takip edin.",
                en: "For identity theft or fraud, notify your bank and, if needed, the police; in Turkey follow the data-breach notification and record-keeping processes under KVKK."
              },
              {
                tr: "Olay sonrası: hangi kanaldan sızdığını not edin, ilgili parolaları ve izinleri gözden geçirin, aynı hatayı önleyecek ayarı değiştirin.",
                en: "After the incident: note how it happened, review relevant passwords and permissions, and change the setting that will prevent the same mistake."
              }
            ]
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Kurtarma kodlarını yazdırdım ve çevrimdışı sakladım; bir kopyası güvendiğim bir kişide.",
                en: "I printed recovery codes and stored them offline; a copy is with someone I trust."
              },
              {
                tr: "Cihazlarımın listesi, bulut hesaplarım ve hangi cihazın hangi hesaba bağlı olduğu yazılı.",
                en: "I have a written list of my devices, cloud accounts, and which device links to which account."
              },
              {
                tr: "Uzaktan silme/kilitleme özelliklerinin açık olduğunu ve nasıl kullanılacağını kontrol ettim.",
                en: "I verified that remote wipe/lock features are enabled and know how to use them."
              },
              {
                tr: "Önemli hesaplar için ikinci bir güvenilir kurtarma yolu (yedek e-posta, donanım anahtarı) tanımladım.",
                en: "I set up a second trusted recovery path (backup email, hardware key) for important accounts."
              },
              {
                tr: "Bir olay durumunda arayacağım banka, operatör ve destek numaralarını biliyorum.",
                en: "I know the bank, carrier, and support numbers to call in an incident."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Şüpheli durumda temiz cihaz kullanın",
              en: "Use a clean device when in doubt"
            },
            text: {
              tr: "Ele geçirildiğinden şüphelendiğiniz bir cihazdan yeni parola belirlemek ya da 2FA ayarlamak, yeni parolanın da çalınmasına yol açabilir. Mümkünse aile üyesinin cihazı veya yeni kurulmuş bir sistem gibi temiz bir cihaz kullanın ve önce e-posta hesabını güvenceye alın. Ayrıca kurtarma e-postasına erişiminiz olduğundan emin olun; saldırganlar genelde ilk olarak kurtarma kanallarını değiştirir.",
              en: "Setting a new password or configuring 2FA from a device you suspect is compromised can leak the new password too. If possible, use a clean device such as a family member's phone or a fresh installation, and secure your email account first. Also make sure you can access your recovery email; attackers usually change recovery channels first."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Panik planınız kısa olsun",
              en: "Keep your panic plan short"
            },
            text: {
              tr: "Kriz anında uzun listeler okunmaz. Bir kartın üzerine üç adım yazın: 1) SIM'i dondur ve cihazı kilitle, 2) e-posta parolasını temiz cihazdan değiştir, 3) oturumları kapat ve bankayı ara. Bu kartı cüzdanınızda veya çevrimdışı bir notta saklayın; yanına güvendiğiniz kişinin telefonunu ekleyin.",
              en: "Nobody reads long lists in a crisis. Write three steps on a card: 1) freeze the SIM and lock the device, 2) change the email password from a clean device, 3) revoke sessions and call the bank. Keep the card in your wallet or an offline note, with the number of a trusted person next to it."
            }
          }
        ]
      },
      {
        id: "common-mistakes",
        icon: "bug",
        title: {
          tr: "Sık yapılan 10 gizlilik hatası",
          en: "10 common privacy mistakes"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bu rehberdeki önerilerin çoğu, hayatı zorlaştırmadan uygulanabilir. Yine de en sık karşılaşılan hatalar genelde tek bir yanlış alışkanlıktan kaynaklanır. Aşağıdaki liste, kendinizi kontrol etmeniz için hızlı bir hatırlatıcıdır.",
              en: "Most tips in this guide are practical without making life harder. Still, the most common mistakes usually come from a single bad habit. The list below is a quick reminder to check yourself against."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Aynı parolayı birden fazla sitede kullanmak: bir sızıntı tüm hesapları düşürür. Parola yöneticisi kullanın.",
                en: "Reusing one password across sites: a single breach knocks over every account. Use a password manager."
              },
              {
                tr: "Yalnızca SMS ile 2FA kullanmak: SIM swap ve operatör dolandırıcılığına karşı savunmasızdır; uygulama tabanlı kod veya passkey'e geçin.",
                en: "Relying only on SMS 2FA: it is vulnerable to SIM swaps and carrier fraud; move to app-based codes or passkeys."
              },
              {
                tr: "“Ücretsiz VPN” indirmek: çoğu veri satar veya reklam enjekte eder. Ücretsiz katmanı olan saygın sağlayıcıları tercih edin.",
                en: "Downloading a “free VPN”: most sell data or inject ads. Prefer reputable providers with free tiers."
              },
              {
                tr: "Kırık yazılım, crack ve rastgele APK indirmek: gizlilik ve güvenlik riskinin en doğrudan kaynağıdır.",
                en: "Downloading cracked software, cracks, and random APKs: the most direct source of privacy and security risk."
              },
              {
                tr: "Güncellemeleri ertelemek: bilinen açıkların çoğu aylar önce yamalanmıştır; güncellememek saldırganın işini kolaylaştırır.",
                en: "Postponing updates: most known vulnerabilities were patched months ago; not updating makes an attacker's job easy."
              },
              {
                tr: "Her sitede aynı tarayıcı profili ve aynı Google hesabıyla gezinmek: tüm davranışlar tek profilde birleşir.",
                en: "Browsing every site in the same profile and signed into the same Google account: all behaviour merges into one profile."
              },
              {
                tr: "Biniş kartı, kimlik, fatura veya ev anahtarı fotoğrafını paylaşmak: barkod ve belge numaraları kimlik ve rezervasyon bilgisi verir.",
                en: "Sharing photos of boarding passes, IDs, invoices, or house keys: barcodes and document numbers reveal identity and booking data."
              },
              {
                tr: "Yedekleri şifrelemeden buluta koymak: şifreleme dışarıdan sağlayıcıya karşı işe yaramaz.",
                en: "Putting unencrypted backups in the cloud: encryption has to happen before the provider sees the data."
              },
              {
                tr: "Gizli pencereyi anonimlik sanmak: IP adresiniz, İSS'niz ve parmak iziniz görünmeye devam eder.",
                en: "Mistaking a private window for anonymity: your IP address, ISP, and fingerprint remain visible."
              },
              {
                tr: "Antivirüsü tüm güvenlik sanmak veya yedek testi yapmamak: asıl koruma güncelleme, yedek ve bilinçli alışkanlıklardır.",
                en: "Treating antivirus as the whole of security or never testing backups: the real protection is updates, backups, and conscious habits."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Tek bir hata tüm sistemi çökertmez, ama zinciri zayıflatır",
              en: "One mistake does not break everything, but it weakens the chain"
            },
            text: {
              tr: "Gizlilik ve güvenlik bir zincir gibidir; en zayıf halka kadar güçlüdür. Şifreli disk kullanıp ekran kilidini açık bırakmak, güçlü parola kullanıp onu e-posta ile göndermek veya VPN kullanıp tarayıcıda her siteye giriş yapmak zinciri zayıflatır. Yeni bir önlem eklerken mevcut alışkanlıklarınızı da gözden geçirin.",
              en: "Privacy and security are like a chain: as strong as the weakest link. Using an encrypted disk but leaving the screen unlocked, using a strong password but emailing it, or using a VPN while signing into everything in the browser weakens the chain. When adding a measure, review your existing habits too."
            }
          }
        ]
      },
      {
        id: "30-day-plan",
        icon: "calendar",
        title: {
          tr: "30 günlük uygulanabilir plan",
          en: "A practical 30-day plan"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Tüm önerileri aynı anda uygulamak zordur. Aşağıdaki plan, en yüksek etkili adımları beş haftaya yayarak kalıcı alışkanlığa dönüştürmeyi hedefler: ilk gün hesaplarınızı güvenceye alın, sonraki haftalarda tarayıcı, ağ, şifreleme ve donanım katmanlarını derinleştirin. Her adımı tamamladıktan sonra işaretleyin; zamanınız yoksa haftaları uzatabilirsiniz.",
              en: "Applying every tip at once is hard. The plan below spreads the highest-impact steps over five weeks to turn them into habits: secure your accounts on day one, then deepen the browser, network, encryption, and hardware layers in the following weeks. Tick each step off as you finish; extend the weeks if you lack time."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Bugün (1 saat): Parola yöneticisi kurun, ana parolayı belirleyin, e-posta hesabınızda 2FA açın ve kurtarma kodlarını yazdırın.",
                en: "Today (1 hour): install a password manager, set the master passphrase, turn on 2FA for your email account, and print the recovery codes."
              },
              {
                tr: "Bugün: Bankacılık ve e-posta için kullanılan tekrar eden parolaları değiştirin; tarayıcıda kayıtlı kart bilgilerini gözden geçirin.",
                en: "Today: change reused passwords for banking and email; review card details saved in the browser."
              },
              {
                tr: "1. hafta: Firefox veya LibreWolf kurun, uBlock Origin ekleyin, ETP'yi Katı yapın, telemetriyi kapatın; arama motorunu DuckDuckGo ile değiştirin.",
                en: "Week 1: install Firefox or LibreWolf, add uBlock Origin, set ETP to Strict, disable telemetry, and switch search to DuckDuckGo."
              },
              {
                tr: "1. hafta: İş ve kişisel kullanım için ayrı tarayıcı profili/konteyner oluşturun; bankacılığı günlük tarayıcıdan ayırın.",
                en: "Week 1: create separate browser profiles/containers for work and personal use; separate banking from your daily browser."
              },
              {
                tr: "2. hafta: Google/Meta reklam ayarlarını kapatın, eski hesapları silin, haveibeenpwned.com kontrolü yapın, kullanmadığınız hesap ve uygulamaları temizleyin.",
                en: "Week 2: turn off Google/Meta ad settings, delete old accounts, run a haveibeenpwned.com check, and clear unused accounts and apps."
              },
              {
                tr: "2. hafta: Telefon izinlerini gözden geçirin, reklam kimliğini sıfırlayın, Özel DNS açın ve gereksiz uygulamaları kaldırın.",
                en: "Week 2: review phone permissions, reset the advertising ID, enable Private DNS, and remove unnecessary apps."
              },
              {
                tr: "3. hafta: Modem yönetici parolasını değiştirin, WPS/UPnP/uzaktan yönetimi kapatın, misafir ağı ve DNS filtresi kurun; WiFi'de WPA2-AES/WPA3'e geçin.",
                en: "Week 3: change the router admin password, disable WPS/UPnP/remote management, set up a guest network and DNS filter; move Wi-Fi to WPA2-AES/WPA3."
              },
              {
                tr: "3. hafta: Tam disk şifrelemesini doğrulayın (LUKS/BitLocker/FileVault), yedeklerinizin şifreli olduğundan emin olun ve bir geri yükleme provası yapın.",
                en: "Week 3: verify full-disk encryption (LUKS/BitLocker/FileVault), confirm your backups are encrypted, and do a restore rehearsal."
              },
              {
                tr: "4. hafta: BIOS yönetici şifresi, Secure Boot, firmware güncellemesi ve (varsa) IOMMU ayarlarını kontrol edin; eski cihazları sıfırlayın.",
                en: "Week 4: check the BIOS admin password, Secure Boot, firmware updates, and IOMMU settings if available; reset old devices."
              },
              {
                tr: "4. hafta: Paylaşmalardan EXIF temizleyin, sosyal medya gizlilik ayarlarını gözden geçirin, eski gönderileri temizleyin ve dijital ayak izi taramasını tekrarlayın.",
                en: "Week 4: strip EXIF from shared photos, review social-media privacy settings, clean old posts, and repeat the footprint scan."
              }
            ]
          },
          {
            type: "cta",
            title: {
              tr: "Gizlilik araçlarını keşfedin",
              en: "Explore privacy tools"
            },
            text: {
              tr: "Parola yöneticisi, şifreleme, VPN, güvenlik duvarı ve daha fazlası PickFOSS'un Gizlilik ve Güvenlik kategorisinde doğrulanmış kurulum komutlarıyla listeleniyor. Ayrıca kurulum sonrası ilk 10 adım rehberiyle sisteminizi baştan sıkılaştırabilirsiniz.",
              en: "Password managers, encryption, VPNs, firewalls, and more are listed with verified install commands in PickFOSS's Privacy & Security category. You can also harden your system from the start with the first 10 steps after installing guide."
            },
            actions: [
              {
                label: {
                  tr: "Gizlilik uygulamalarını gör",
                  en: "Browse privacy apps"
                },
                href: "category.html?k=privacy",
                kind: "primary",
                icon: "shield-check"
              },
              {
                label: {
                  tr: "Kurulum sonrası ilk 10 adım",
                  en: "First 10 steps after install"
                },
                href: "article.html?id=linux-post-install-first-10-steps",
                kind: "secondary",
                icon: "sparkles"
              }
            ]
          }
        ]
      },
      {
        id: "video-resources",
        icon: "clapperboard",
        title: {
          tr: "Videolu kaynaklar ve rehberler",
          en: "Video sources and guides"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yazılı adımları görsel olarak takip etmek için aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve tehdit modeli kurmaktan veri envanterine, cihaz güvenliğinden veri saklamaya kadar sistematik bir çerçeve çiziyor; ikinci video Türkçe ve dijital gözetim ile pratik mahremiyet önlemlerini anlatıyor. Ek videolar bölümünde ise günlük hayatta kullanabileceğiniz iki rehber daha var.",
              en: "Use the two videos below to follow the written steps visually. The first is in English and lays out a systematic framework from threat modelling and data inventory to device security and data storage; the second is in Turkish and covers digital surveillance and practical privacy measures. The extra-videos section adds two more guides for everyday use."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "6AXkJ3dot2s",
                url: "https://www.youtube.com/watch?v=6AXkJ3dot2s",
                title: {
                  tr: "How To Protect Your Online Privacy With A Threat Model | Tutorial 2022",
                  en: "How To Protect Your Online Privacy With A Threat Model | Tutorial 2022"
                },
                source: {
                  tr: "The Hated One (İngilizce)",
                  en: "The Hated One (English)"
                },
                description: {
                  tr: "Tehdit modeli kurma, veri envanteri çıkarma, veri akışını analiz etme ve cihaz güvenliği gibi adımlarla sistematik mahremiyet rehberi.",
                  en: "A systematic privacy tutorial covering threat modelling, building a data inventory, analysing data flows, and device security."
                }
              },
              {
                id: "9XpZcVRoZu0",
                url: "https://www.youtube.com/watch?v=9XpZcVRoZu0",
                title: {
                  tr: "Biri bizi gözetliyor!",
                  en: "Someone is watching us!"
                },
                source: {
                  tr: "Barış Özcan (Türkçe)",
                  en: "Barış Özcan (Turkish)"
                },
                description: {
                  tr: "Dijital gözetim ve veri toplama düzeninin nasıl işlediğini anlatıp şifreler, tarayıcı ve sosyal medya ayarları gibi pratik önlemlere değiniyor.",
                  en: "Explains how digital surveillance and data collection work and touches on practical measures such as passwords, browser, and social-media settings."
                }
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
              tr: "İki ek kaynak: biri İngilizce olarak günlük mahremiyet araçlarını (tarayıcı, arama motoru, mesajlaşma, e-posta, VPN) hızlıca özetliyor; diğeri Türkçe olarak Tails, Qubes OS ve GrapheneOS gibi anonimlik ve izolasyon odaklı işletim sistemlerini inceliyor.",
              en: "Two extras: one quickly summarizes everyday privacy tools (browser, search engine, messaging, email, VPN) in English; the other looks at anonymity- and isolation-focused systems such as Tails, Qubes OS, and GrapheneOS in Turkish."
            },
            items: [
              {
                id: "UgXjxQsyk4w",
                url: "https://www.youtube.com/watch?v=UgXjxQsyk4w",
                title: {
                  tr: "Privacy 101",
                  en: "Privacy 101"
                },
                source: {
                  tr: "Naomi Brockwell TV (İngilizce)",
                  en: "Naomi Brockwell TV (English)"
                },
                description: {
                  tr: "Tarayıcı, arama motoru, mesajlaşma uygulamaları, e-posta, takvim ve VPN için gizlilik odaklı alternatiflere hızlı bakış.",
                  en: "A quick look at privacy-focused alternatives for browsers, search engines, messaging apps, email, calendars, and VPNs."
                }
              },
              {
                id: "JIlYiWlgOog",
                url: "https://www.youtube.com/watch?v=JIlYiWlgOog",
                title: {
                  tr: "Windows'u Sil. Anonimlik İçin 3 Gerçek OS",
                  en: "Delete Windows: 3 Real OSes for Anonymity"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Tails, Qubes OS, Whonix ve GrapheneOS gibi gizlilik odaklı işletim sistemlerinin ne sunduğunu ve kime uygun olduğunu anlatıyor.",
                  en: "Explains what privacy-focused systems such as Tails, Qubes OS, Whonix, and GrapheneOS offer and who they suit."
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
              tr: "Bu rehberdeki bilgileri derinleştirmek ve güncel kalmak için aşağıdaki bağımsız kaynakları takip edebilirsiniz. Hiçbir araç veya hizmet tek başına sihirli değildir; önemli olan tehdit modelinize uygun araçları seçmek ve ayarlarını anlamaktır.",
              en: "To deepen and stay current with the information in this guide, follow the independent sources below. No tool or service is magic on its own; what matters is choosing tools that fit your threat model and understanding their settings."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://www.privacyguides.org/",
                external: true,
                label: "Privacy Guides",
                text: {
                  tr: "Topluluk tarafından bakımı yapılan araç ve hizmet önerileri, tehdit modeli rehberleri",
                  en: "Community-maintained tool and service recommendations, threat-model guides"
                }
              },
              {
                href: "https://ssd.eff.org/",
                external: true,
                label: "EFF — Surveillance Self-Defense",
                text: {
                  tr: "Dijital güvenlik ve mahremiyet için senaryo bazlı rehberler",
                  en: "Scenario-based guides for digital security and privacy"
                }
              },
              {
                href: "https://www.torproject.org/",
                external: true,
                label: "Tor Project",
                text: {
                  tr: "Tor Browser indirme, ağ ve anonimlik belgeleri",
                  en: "Tor Browser downloads, network, and anonymity documentation"
                }
              },
              {
                href: "https://grapheneos.org/",
                external: true,
                label: "GrapheneOS",
                text: {
                  tr: "Pixel cihazlar için güvenlik ve mahremiyet odaklı işletim sistemi",
                  en: "Security- and privacy-focused operating system for Pixel devices"
                }
              },
              {
                href: "https://www.qubes-os.org/",
                external: true,
                label: "Qubes OS",
                text: {
                  tr: "Uygulamaları sanal makinelerle izole eden güvenlik odaklı işletim sistemi",
                  en: "Security-focused OS that isolates apps in virtual machines"
                }
              },
              {
                href: "https://tails.net/",
                external: true,
                label: "Tails",
                text: {
                  tr: "USB'den çalışan, iz bırakmayan ve Tor'a yönlendiren işletim sistemi",
                  en: "Amnesic OS that runs from USB and routes through Tor"
                }
              },
              {
                href: "https://github.com/1Xnes/turkish-privacy-guide",
                external: true,
                label: "Türkçe Mahremiyet Rehberi (topluluk)",
                text: {
                  tr: "Türkiye ve Türkçe için topluluk tarafından hazırlanan araç ve kaynak listesi",
                  en: "Community-curated tools and resources in Turkish for Turkey"
                }
              },
              {
                href: "https://thenewoil.org/",
                external: true,
                label: "The New Oil",
                text: {
                  tr: "Topluluk odaklı, reklamsız ve bağımsız mahremiyet rehberleri ile araç listeleri",
                  en: "Community-oriented, ad-free, independent privacy guides and tool lists"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
