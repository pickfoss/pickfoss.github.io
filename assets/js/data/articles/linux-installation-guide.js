window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "linux-installation-guide",
    category: "install-hardware",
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
  }
]);
