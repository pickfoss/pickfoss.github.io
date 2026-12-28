window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "bios-uefi-guide",
    category: "install-hardware",
    order: 15,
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
            text: "mokutil --sb-state\nmokutil --list-enrolled\n# Windows PowerShell (administrator)\nConfirm-SecureBootUEFI",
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
  }
]);
