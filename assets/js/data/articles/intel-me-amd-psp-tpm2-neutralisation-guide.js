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

  var guideFirmware = {
    id: "intel-me-amd-psp-tpm2-neutralisation-guide",
    category: "privacy-security",
    order: 37.5,
    icon: "cpu",
    tone: "plum",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingTime: 71,
    level: L("İleri", "Advanced"),
    title: L(
      "Intel ME, AMD PSP ve TPM 2.0: Güvenilir Hesaplama, Kısıtlamalar, Pasifleştirme ve Etkisiz Hale Getirme Rehberi",
      "Intel ME, AMD PSP and TPM 2.0: Trusted Computing, Limitations, Disabling and Neutralisation Guide"
    ),
    summary: L(
      "Intel Management Engine, AMD Platform Security Processor ve TPM 2.0'ın mimarisini, yeteneklerini ve sınırlarını mühendislik düzeyinde inceleyin; BIOS ayarları, me_cleaner ve HAP biti, coreboot, SPI yedekleme, Linux tpm2-tools, LUKS/BitLocker ve doğrulama adımlarıyla kontrollü biçimde etkisiz hale getirin.",
      "Examine the architecture, capabilities and limits of Intel Management Engine, AMD Platform Security Processor and TPM 2.0 at an engineering level; neutralise them under control with BIOS settings, me_cleaner and the HAP bit, coreboot, SPI backup, Linux tpm2-tools, LUKS/BitLocker and verification steps."
    ),
    highlights: L(
      [
        "ME/CSME, AMD PSP ve TPM 2.0 için tehdit modeli ve gerçek yetenekler",
        "Intel ME firmware düzeni, HAP biti, Boot Guard ve me_cleaner uygulaması",
        "AMD PSP, PSB, fTPM ve coreboot ile sınırlama seçenekleri",
        "TPM 2.0, PCR'lar, tpm2-tools, systemd-cryptenroll ve BitLocker",
        "SPI yedekleme, harici programlayıcı, doğrulama, uyumluluk ve kurtarma"
      ],
      [
        "Threat model and real capabilities for ME/CSME, AMD PSP and TPM 2.0",
        "Intel ME firmware layout, HAP bit, Boot Guard and using me_cleaner",
        "AMD PSP, PSB, fTPM and limitation options with coreboot",
        "TPM 2.0, PCRs, tpm2-tools, systemd-cryptenroll and BitLocker",
        "SPI backup, external programmer, verification, compatibility and recovery"
      ]
    ),
    tags: L(
      ["Intel ME", "AMD PSP", "TPM 2.0", "coreboot", "me_cleaner", "Güvenilir Hesaplama", "Güvenlik"],
      ["Intel ME", "AMD PSP", "TPM 2.0", "coreboot", "me_cleaner", "Trusted Computing", "Security"]
    ),
    sections: [
      section(
        "threat-model",
        "shield-check",
        "Tehdit modeli: neyi çözmek istiyorsunuz?",
        "Threat model: what are you actually trying to solve?",
        [
          p(
            `Intel Management Engine (ME/CSME), AMD Platform Security Processor (PSP) ve Trusted Platform Module (TPM 2.0) üç farklı amaca hizmet eden üç ayrı bileşendir. ME ve PSP, ana x86 çekirdeklerden bağımsız çalışan gömülü güvenlik/yönetim işlemcileridir; tümleşik oldukları SoC üzerinde erken önyükleme, güvenli önyükleme, DRM, uzaktan yönetim ve bazı durumlarda ağ erişimi gibi görevleri yerine getirir. TPM 2.0 ise ana işlemciye bağlı, sınırlı komut kümesi olan pasif bir kriptografik depolama ve ölçüm birimidir; kendi başına ağa erişemez, ana sistemde kod çalıştıramaz. Bu fark, her biri için farklı bir savunma ve devre dışı bırakma stratejisi gerektirir.`,
            `Intel Management Engine (ME/CSME), AMD Platform Security Processor (PSP) and Trusted Platform Module (TPM 2.0) are three separate components serving different purposes. ME and PSP are embedded security/management processors running independently of the main x86 cores; on the SoC they are integrated into they handle early boot, secure boot, DRM, remote management and in some cases network access. TPM 2.0 is a passive cryptographic storage and measurement unit attached to the main CPU with a limited command set; it cannot access the network on its own or execute code on the main system. This difference requires a different defence and disabling strategy for each.`
          ),
          table(
            ["Bileşen", "Ne yapar?", "Ana risk", "Etkisiz hale getirme"],
            ["Component", "What it does", "Main risk", "Neutralisation"],
            [
              ["Intel ME/CSME", "Önyükleme, AMT, PAVP, Boot Guard, güç yönetimi", "Geniş yetkili kapalı firmware, DMA/ağ erişimi", "HAP biti, me_cleaner, coreboot, BIOS seçeneği"],
              ["AMD PSP", "Önyükleme, güvenli önyükleme, fTPM, PSB, SMU", "Kapatılamayan kapalı firmware, güven kökü", "Sınırlama: fTPM kapatma, PSB füzyonundan kaçınma"],
              ["TPM 2.0 (dTPM)", "Anahtar saklama, ölçüm, mühürleme, sertifikasyon", "Platforma bağlama, DRM/attestation, kayıp anahtar", "Firmware'den kapatma, sökme, temizleme"],
              ["TPM 2.0 (fTPM/PTT)", "CPU üzerinde yazılımla TPM", "Firmware saldırı yüzeyi, güncelleme bağımlılığı", "BIOS'tan kapatma, ayrık TPM'ye geçiş"],
              ["Microsoft Pluton", "CPU'ya tümleşik güvenlik işlemcisi", "Donanıma daha sıkı bağlanma", "OEM firmware ayarlarına bağlı"]
            ],
            [
              ["Intel ME/CSME", "Boot, AMT, PAVP, Boot Guard, power management", "Wide-privilege closed firmware, DMA/network access", "HAP bit, me_cleaner, coreboot, BIOS option"],
              ["AMD PSP", "Boot, secure boot, fTPM, PSB, SMU", "Non-disableable closed firmware, root of trust", "Limitation: disable fTPM, avoid PSB fusing"],
              ["TPM 2.0 (dTPM)", "Key storage, measurement, sealing, attestation", "Platform binding, DRM/attestation, key loss", "Disable in firmware, remove, clear"],
              ["TPM 2.0 (fTPM/PTT)", "Software TPM on the CPU", "Firmware attack surface, update dependency", "Disable in BIOS, move to discrete TPM"],
              ["Microsoft Pluton", "Security processor integrated into the CPU", "Tighter hardware binding", "Dependent on OEM firmware settings"]
            ]
          ),
          p(
            `Bu rehberdeki adımların hangisinin sizin tehdit modelinize uygun olduğunu belirlemek ilk ve en önemli karardır. Günlük kullanıcı için amaç genellikle gereksiz arka plan erişimini ve kapalı firmware'e duyulan güveni azaltmaktır; kurumsal cihaz yönetimi, Uzaktan Yönetim (AMT/vPro), BitLocker, Windows 11 uyumluluğu veya anti-hile yazılımları gibi işlevler bu bileşenlere bağımlıdır. Bu nedenle "kapatmak" bir güvenlik sertifikası değil, riskleri ve işlev kayıplarını bilinçli olarak takas etmektir. Yanlış yapılan bir firmware müdahalesi cihazı tuğlaya çevirebilir veya veri kaybına yol açabilir; bu yüzden tüm işlemler yedekleme ve geri dönüş planıyla yapılmalıdır.`,
            `Deciding which steps in this guide fit your threat model is the first and most important decision. For ordinary users the goal is usually to reduce unnecessary background access and trust in closed firmware; enterprise device management, Remote Management (AMT/vPro), BitLocker, Windows 11 compliance and anti-cheat software depend on these components. So "disabling" is not a security certificate but a deliberate trade-off of risks and lost functionality. A mistaken firmware modification can brick the device or cause data loss; every step must be done with backups and a rollback plan.`
          ),
          callout(
            "warn",
            "Tuğlama ve veri kaybı riski",
            "Risk of bricking and data loss",
            "SPI flash programlama, me_cleaner veya coreboot yazma işlemleri yanlış yapıldığında sistem açılmayabilir. Değişikliklerden önce tam SPI yedeği alın, BitLocker/LUKS kurtarma anahtarlarını yazdırın ve mümkünse harici SPI programlayıcı ile kurtarma yolunu hazırlayın. Bu rehber bir garanti değil, mühendislik prosedürüdür.",
            "Wrongly flashing SPI firmware, running me_cleaner or writing coreboot can leave the system unbootable. Before changes take a full SPI backup, write down BitLocker/LUKS recovery keys and, if possible, prepare an external SPI programmer recovery path. This guide is not a warranty, it is an engineering procedure."
          )
        ]
      ),
      section(
        "intel-me-architecture",
        "cpu",
        "Intel ME/CSME mimarisi ve firmware düzeni",
        "Intel ME/CSME architecture and firmware layout",
        [
          p(
            `Intel ME, 2006 sonrası Intel yonga setlerinde bulunan ve ana CPU'dan bağımsız çalışan bir yardımcı işlemcidir. 6. nesil Core ve sonrasında CSME (Converged Security and Management Engine) adıyla anılır; MINIX tabanlı bir işletim sistemi, ARC/Tensilica çekirdekleri ve imzalı firmware modüllerinden oluşur. Firmware, anakarttaki SPI flash yongasının ME bölgesinde (ME region) durur. SPI flash tipik olarak Flash Descriptor, GbE (ağ), ME, BIOS ve varsa diğer bölgelerden oluşur. ME, önyükleme sırasında CPU'dan önce çalışır; bu nedenle "kapatmak" çoğu platformda firmware'i tamamen silmek değil, donanım başlatmasından sonra kendini devre dışı bırakmasını istemek (HAP biti) veya yalnızca önyükleme için gerekli modülleri bırakmak anlamına gelir.`,
            `Intel ME is an auxiliary processor present on Intel chipsets since 2006 that runs independently of the main CPU. From the 6th generation Core onward it is called CSME (Converged Security and Management Engine); it consists of a MINIX-based operating system, ARC/Tensilica cores and signed firmware modules. The firmware resides in the ME region of the SPI flash chip on the motherboard. SPI flash typically contains Flash Descriptor, GbE (network), ME, BIOS and possibly other regions. ME runs before the CPU during boot; therefore on most platforms "disabling" does not mean deleting the firmware completely but asking it to disable itself after hardware initialisation (the HAP bit) or leaving only the modules needed for boot.`
          ),
          table(
            ["Bölge / bileşen", "İçerik", "ME ile ilişkisi", "Not"],
            ["Region / component", "Content", "Relation to ME", "Note"],
            [
              ["Flash Descriptor", "Bölge adresleri, izinler, kilitler", "ME erişim izinlerini belirler", "Yanlış yazmak çipi kilitler"],
              ["ME region", "CSME firmware, modüller, MFS", "Ana firmware gövdesi", "me_cleaner bu bölgeyi değiştirir"],
              ["BIOS region", "UEFI firmware, Boot Guard manifest", "ME doğrulaması içerebilir", "OEM imzalı, güncellemeyle değişir"],
              ["GbE region", "Ağ firmware'i, MAC", "AMT ağ erişimi kullanır", "AMT yoksa genelde dokunulmaz"],
              ["MEI / HECI", "CPU-ME iletişim arayüzü", "Sürücü ve arayüz", "lspci ve /sys/class/mei"],
              ["AMT / vPro", "Uzaktan yönetim", "ME üzerinde çalışır", "Kurumsal, BIOS'tan kapatılabilir"],
              ["Boot Guard", "Önyükleme doğrulama", "ME tarafından yürütülür", "Füzyonlanmışsa BIOS değişikliği riskli"]
            ],
            [
              ["Flash Descriptor", "Region addresses, permissions, locks", "Defines ME access permissions", "Corrupting it can lock the chip"],
              ["ME region", "CSME firmware, modules, MFS", "Main firmware body", "me_cleaner modifies this region"],
              ["BIOS region", "UEFI firmware, Boot Guard manifest", "May include ME verification", "OEM signed, changed by updates"],
              ["GbE region", "Network firmware, MAC", "AMT uses network access", "Usually untouched without AMT"],
              ["MEI / HECI", "CPU-ME communication interface", "Driver and interface", "lspci and /sys/class/mei"],
              ["AMT / vPro", "Remote management", "Runs on ME", "Enterprise, can be disabled in BIOS"],
              ["Boot Guard", "Boot verification", "Executed by ME", "If fused, BIOS changes are risky"]
            ]
          ),
          p(
            `Müdahaleye başlamadan önce mevcut durumu yalnızca okuma işlemleriyle belgeleyin: kullanılan ME sürümü, MEI cihazı, BIOS sürümü, Boot Guard durumu, SPI flash modeli ve kilit durumu. Linux'ta lspci, dmesg, /sys/class/mei ve varsa intelmetool bu bilgileri verir. Windows'ta Intel ME sürücüsü ve sistem bilgisi araçları kullanılabilir; ancak asıl doğrulama firmware imajını ifdtool ve me_cleaner -c ile incelemektir. Bu okuma adımları, ileride bir sorun çıktığında elinizdeki "önce" durumunu kaydetmenizi sağlar.`,
            `Before any intervention, document the current state with read-only operations only: ME version, MEI device, BIOS version, Boot Guard status, SPI flash model and lock state. On Linux lspci, dmesg, /sys/class/mei and intelmetool if available provide this information. On Windows Intel ME drivers and system information tools can be used; however the real verification is inspecting the firmware image with ifdtool and me_cleaner -c. These read-only steps record the "before" state in case something goes wrong later.`
          ),
          code(
            "Intel ME durumunu okuma (Linux)",
            "Reading Intel ME state (Linux)",
            `# PCI devices and kernel messages
lspci -nn | grep -i -E 'mei|management|communication'
dmesg | grep -i -E 'mei|me_cleaner|csme|hec' | head -n 40
lsmod | grep -E '^mei|^mei_'
# Check the MEI character device and firmware version if present
ls -l /sys/class/mei/ 2>/dev/null
cat /sys/class/mei/mei0/fw_ver 2>/dev/null
cat /sys/class/mei/mei0/hbm_ver 2>/dev/null
# Read SPI flash layout (read-only)
sudo flashrom -p internal --flash-name
sudo flashrom -p internal --flash-size
# If you already have a dump, inspect it
python3 me_cleaner.py -c full-dump.bin
ifdtool -d full-dump.bin`,
            "flashrom -p internal bazı anakartlarda yazma koruması nedeniyle okuyamayabilir veya yalnızca BIOS bölgesini okuyabilir; bu normaldir ve okuma işlemi sisteme zarar vermez. me_cleaner -c yalnızca bütünlük kontrolü yapar, imajı değiştirmez. ifdtool -d flash descriptor'ı ve bölge adreslerini gösterir; ME bölgesi boyutu ve izinleri burada görünür. Bu komutları çalıştırmadan önce paketlerin (flashrom, intelmetool, coreboot-utils) dağıtımınızda karşılığı olup olmadığını kontrol edin.",
            "On some motherboards flashrom -p internal cannot read due to write protection or reads only the BIOS region; this is normal and reading does not harm the system. me_cleaner -c only checks integrity and does not modify the image. ifdtool -d shows the flash descriptor and region addresses; ME region size and permissions appear there. Before running these commands check whether packages such as flashrom, intelmetool and coreboot-utils are available in your distribution."
          ),
          callout(
            "info",
            "ME'yi tamamen silmek modern platformlarda mümkün değildir",
            "Removing ME completely is not possible on modern platforms",
            "Skylake ve sonrası ME 11+ platformlarda ME firmware'i olmadan sistem genellikle açılmaz veya 30 dakika içinde kapanır. HAP biti ve modül azaltma yaklaşımları ME'yi normal çalışma sırasında etkisiz hale getirmeyi hedefler; 'tamamen kapalı' iddialarına temkinli yaklaşın.",
            "On Skylake and later ME 11+ platforms the system usually does not boot without ME firmware or powers off within 30 minutes. The HAP bit and module reduction aim to neutralise ME during normal operation; be cautious about claims of being 'completely off'."
          )
        ]
      ),
      section(
        "amd-psp-architecture",
        "cpu",
        "AMD PSP ve platform güvenliği",
        "AMD PSP and platform security",
        [
          p(
            `AMD Platform Security Processor (PSP), AMD SoC'lerde bulunan ARM tabanlı bir güvenlik alt sistemidir. 2013'ten itibaren AMD işlemcilerde yer alır; sistem önyüklemesinden sorumludur, güvenli önyükleme ve Platform Secure Boot (PSB), fTPM, anahtar yönetimi, kriptografik hizmetler ve bazı DRM/Trusted Memory Region işlevlerini sağlar. PSP firmware'i AMD tarafından imzalanır ve anakart firmware'i (AGESA/BIOS) içinde veya ayrı bir bölümde taşınır. Intel ME'den farklı olarak PSP, modern AMD platformlarında x86 çekirdekleri başlatmadan önce çalışır; bu nedenle onu devre dışı bırakmak çoğu anakartta bir BIOS seçeneği olarak sunulmaz ve mümkün olduğunda da sistemin açılmamasına yol açabilir.`,
            `AMD Platform Security Processor (PSP) is an ARM-based security subsystem in AMD SoCs. It has been present in AMD processors since 2013; it is responsible for system boot, secure boot and Platform Secure Boot (PSB), fTPM, key management, cryptographic services and some DRM/Trusted Memory Region functions. PSP firmware is signed by AMD and carried in the motherboard firmware (AGESA/BIOS) or a separate region. Unlike Intel ME, on modern AMD platforms PSP runs before the x86 cores start; therefore disabling it is not offered as a BIOS option on most motherboards and where it exists can prevent the system from booting.`
          ),
          table(
            ["Bileşen", "İşlev", "Kullanıcı tarafından kapatılabilir mi?", "Sonuç"],
            ["Component", "Function", "Can the user disable it?", "Effect"],
            [
              ["PSP çekirdeği", "Önyükleme, güvenlik servisleri", "Genellikle hayır", "Kapatılırsa sistem açılmayabilir"],
              ["AMD fTPM", "Firmware TPM 2.0", "Evet (BIOS'ta)", "Windows 11/BitLocker/anti-cheat etkilenir"],
              ["Platform Secure Boot (PSB)", "OEM imzalı BIOS doğrulama", "Füzyonlanmışsa hayır", "Kendi BIOS'unuzu boot edemez"],
              ["Secure Boot", "UEFI imza doğrulama", "Evet", "Linux/Windows uyumluluğu değişir"],
              ["SMU", "Güç ve saat yönetimi", "Hayır", "PSP ile yakın çalışır"],
              ["Memory encryption (SME/SEV)", "Bellek şifreleme", "BIOS'a bağlı", "Kapatmak performans/gizlilik etkisi yaratır"]
            ],
            [
              ["PSP core", "Boot, security services", "Usually no", "System may not boot if disabled"],
              ["AMD fTPM", "Firmware TPM 2.0", "Yes (in BIOS)", "Windows 11/BitLocker/anti-cheat affected"],
              ["Platform Secure Boot (PSB)", "OEM-signed BIOS verification", "No once fused", "Cannot boot your own BIOS"],
              ["Secure Boot", "UEFI signature verification", "Yes", "Linux/Windows compatibility changes"],
              ["SMU", "Power and clock management", "No", "Works closely with PSP"],
              ["Memory encryption (SME/SEV)", "Memory encryption", "BIOS dependent", "Disabling affects performance/privacy"]
            ]
          ),
          p(
            `Linux'ta PSP'nin varlığını ve sürücü durumunu dmesg, lspci ve sysfs üzerinden gözlemleyebilirsiniz. AMD CCP (Crypto Co-Processor) ve PSP mailbox sürücüleri çekirdek günlüğüne satır yazar. coreboot kullanan sistemlerde cbmem -c çıktısı PSP'nin önyükleme aşamalarını ve PSB durumunu gösterebilir. AMD fTPM kapatmak PSP'yi kapatmak değildir; yalnızca PSP'nin sağladığı TPM hizmetini devre dışı bırakır. PSP'yi daha ileri düzeyde sınırlamak isteyenler için yol, PSP'yi kapatmaya çalışmak yerine PSB füzyonunu etkinleştirmemek, BIOS/AGESA güncellemelerini takip etmek, fTPM yerine ayrık TPM kullanmak ve mümkünse coreboot/Dasharo gibi açık firmware seçeneklerini değerlendirmektir.`,
            `On Linux you can observe PSP presence and driver state through dmesg, lspci and sysfs. The AMD CCP (Crypto Co-Processor) and PSP mailbox drivers write lines to the kernel log. On coreboot systems the cbmem -c output can show PSP boot stages and PSB state. Disabling AMD fTPM is not disabling PSP; it only disables the TPM service provided by PSP. For those wanting to limit PSP further, the path is not trying to turn PSP off but avoiding PSB fusing, following BIOS/AGESA updates, using a discrete TPM instead of fTPM and considering open firmware options such as coreboot/Dasharo where supported.`
          ),
          code(
            "AMD PSP ve fTPM durumunu inceleme",
            "Inspecting AMD PSP and fTPM state",
            `# AMD-related kernel messages and PCI devices
dmesg | grep -i -E 'psp|ccp|sev|amd|ftpm|tpm' | head -n 60
lspci -nn | grep -i -E 'amd|encryption|co-processor'
# TPM device presence
ls -l /dev/tpm* 2>/dev/null
dmesg | grep -i tpm | head -n 20
# BIOS information
sudo dmidecode -t bios | grep -E 'Vendor|Version|Release Date'
# coreboot users: inspect the boot log for PSP stages
sudo cbmem -c 2>/dev/null | grep -i -E 'psp|psb|ftpm|smu' | head -n 40
# Check kernel modules related to PSP/CCP
lsmod | grep -i -E 'ccp|psp|tpm'`,
            "dmesg çıktısında PSP'nin hangi işlevleri etkinleştirdiğini ve fTPM'nin tanınıp tanınmadığını görebilirsiniz. /dev/tpm0 ve /dev/tpmrm0 cihazlarının varlığı TPM'nin işletim sistemi tarafından görüldüğünü gösterir. Bazı sistemlerde PSP sürücüsü ayrı bir PCI işlevi olarak görünmeyebilir; bu durumda dmesg ve coreboot kayıtları tek kaynaktır. dmidecode BIOS sürümünü ve tarihini verir; AGESA güncellemelerini bu sürüm üzerinden takip edin.",
            "In dmesg you can see which PSP functions are enabled and whether fTPM is recognised. The presence of /dev/tpm0 and /dev/tpmrm0 shows the TPM is visible to the operating system. On some systems the PSP driver may not appear as a separate PCI function; in that case dmesg and coreboot logs are the only sources. dmidecode gives the BIOS version and date; track AGESA updates through that version."
          ),
          callout(
            "warn",
            "PSP'yi kapatma seçeneği varsa da dikkatli olun",
            "If a PSP disable option exists, be cautious",
            "Bazı anakartlarda gizli veya üreticiye özel BIOS menülerinde PSP ile ilgili seçenekler bulunabilir. Bu seçenekleri kapatmak fTPM'yi, güvenli önyüklemeyi veya sistemin açılışını bozabilir. Değişiklikten önce BIOS yedeği ve Clear CMOS yolunuz olduğundan emin olun.",
            "Some motherboards expose PSP-related options in hidden or vendor-specific BIOS menus. Disabling them can break fTPM, secure boot or system boot. Before changing anything make sure you have a BIOS backup and a Clear CMOS recovery path."
          )
        ]
      ),
      section(
        "tpm-architecture",
        "key",
        "TPM 2.0: ayrık TPM, Intel PTT ve AMD fTPM",
        "TPM 2.0: discrete TPM, Intel PTT and AMD fTPM",
        [
          p(
            `TPM 2.0, Trusted Computing Group tarafından standartlaştırılmış bir güvenilir platform modülüdür. Ayrık TPM (dTPM) anakart üzerindeki ayrı bir çiptir; Intel PTT ve AMD fTPM ise CPU/SoC üzerinde firmware ile çalışan yazılım TPM'lerdir (fTPM). TPM'nin temel işlevleri rastgele sayı üretimi, anahtar oluşturma ve saklama, platform konfigürasyon register'larında (PCR) ölçüm değerlerini tutma, bu değerlere bağlı olarak anahtar mühürleme (sealing) ve uzaktan kanıtlama (attestation) için imza üretmektir. TPM pasif bir cihazdır: ana işlemci ona komut gönderir, TPM yalnızca tanımlı komutları yürütür ve gizli anahtarları dışarı vermez.`,
            `TPM 2.0 is a trusted platform module standardised by the Trusted Computing Group. A discrete TPM (dTPM) is a separate chip on the motherboard; Intel PTT and AMD fTPM are software TPMs (fTPM) running in firmware on the CPU/SoC. The core functions of a TPM are random number generation, key creation and storage, holding measurement values in platform configuration registers (PCRs), sealing keys to those values and producing signatures for remote attestation. A TPM is a passive device: the main CPU sends it commands, the TPM executes only defined commands and never releases secret keys.`
          ),
          table(
            ["Tür", "Nerede?", "Avantaj", "Dezavantaj"],
            ["Type", "Where?", "Advantage", "Disadvantage"],
            [
              ["Ayrık TPM (dTPM)", "Anakart üzerinde ayrı çip", "CPU firmware'inden bağımsız, izole", "Maliyet, sökülebilir, pin saldırısı"],
              ["Intel PTT", "CPU/SoC firmware", "Ek çip gerekmez", "CPU firmware'ine bağlı, güncelleme bağımlı"],
              ["AMD fTPM", "PSP firmware", "Yaygın, ek maliyet yok", "PSP'ye bağlı, eski AGESA'larda stutter"],
              ["Microsoft Pluton", "CPU'ya tümleşik", "Daha sıkı entegrasyon", "OEM/OS kontrolü, sınırlı şeffaflık"],
              ["Yazılım TPM", "İşletim sistemi", "Test ve geliştirme", "Güvenlik sağlamaz"]
            ],
            [
              ["Discrete TPM (dTPM)", "Separate chip on motherboard", "Independent of CPU firmware, isolated", "Cost, removable, pin attacks"],
              ["Intel PTT", "CPU/SoC firmware", "No extra chip", "Depends on CPU firmware and updates"],
              ["AMD fTPM", "PSP firmware", "Widespread, no extra cost", "Depends on PSP, stutter on old AGESA"],
              ["Microsoft Pluton", "Integrated in CPU", "Tighter integration", "OEM/OS controlled, limited transparency"],
              ["Software TPM", "Operating system", "Testing and development", "Provides no security"]
            ]
          ),
          p(
            `PCR'lar TPM'nin ölçüm için kullandığı sabit olmayan register'lardır; BIOS, Secure Boot durumu, önyükleme yükleyicisi ve çekirdek gibi bileşenlerin özetlerini tutar. Linux'ta systemd-cryptenroll veya clevis gibi araçlar LUKS anahtarını belirli PCR değerlerine bağlayabilir; böylece disk şifreleme anahtarı yalnızca sistem beklenen önyükleme durumundayken açılır. Bu, fiziksel hırsızlığa karşı güçlü bir koruma sağlar ancak firmware güncellemesi veya Secure Boot ayarı değiştiğinde PCR değerleri değişir ve anahtar açılmaz. Bu nedenle TPM'e bağlı şifreleme her zaman bir kurtarma anahtarıyla birlikte kullanılmalıdır.`,
            `PCRs are the non-volatile registers a TPM uses for measurement; they hold digests of components such as BIOS, Secure Boot state, bootloader and kernel. On Linux tools such as systemd-cryptenroll or clevis can bind a LUKS key to specific PCR values so the disk encryption key is released only when the system is in the expected boot state. This provides strong protection against physical theft, but when firmware updates or Secure Boot settings change, PCR values change and the key is not released. Therefore TPM-bound encryption must always be used together with a recovery key.`
          ),
          code(
            "Linux'ta TPM 2.0 varlığını doğrulama",
            "Verifying TPM 2.0 presence on Linux",
            `# Kernel and device nodes
dmesg | grep -i tpm | head -n 30
ls -l /dev/tpm* 2>/dev/null
# Install tpm2-tools on Debian/Ubuntu/Fedora/Arch
sudo apt install tpm2-tools
sudo dnf install tpm2-tools
sudo pacman -S tpm2-tools
# Show fixed properties and active PCR banks
sudo tpm2_getcap properties-fixed
sudo tpm2_getcap properties-variable
sudo tpm2_pcrread sha256:0,7,14
# Check kernel modules
lsmod | grep -E '^tpm'
# Identify TPM version and vendor from sysfs
cat /sys/class/tpm/tpm0/tpm_version_major 2>/dev/null
cat /sys/class/tpm/tpm0/device/description 2>/dev/null`,
            "tpm2_getcap properties-fixed çıktısında TPM_PT_REVISION 1.38 veya üzeri (TPM 2.0) ve üretici bilgisi görünür. /dev/tpmrm0 kaynak yöneticili cihazdır ve çoklu erişim için tercih edilir; /dev/tpm0 tek istemci içindir. tpm2_pcrread yalnızca okuma yapar, TPM'yi değiştirmez. TPM cihazı görünmüyorsa BIOS'ta fTPM/PTT kapalı olabilir veya çekirdek modülü yüklü olmayabilir.",
            "In tpm2_getcap properties-fixed output TPM_PT_REVISION 1.38 or higher (TPM 2.0) and vendor information appear. /dev/tpmrm0 is the resource-managed device and is preferred for concurrent access; /dev/tpm0 is single-client. tpm2_pcrread only reads and does not modify the TPM. If no TPM device appears, fTPM/PTT may be disabled in BIOS or the kernel module may not be loaded."
          ),
          callout(
            "info",
            "TPM bir arka kapı değildir",
            "A TPM is not a backdoor",
            "TPM kendi başına ağa erişemez, kod çalıştıramaz ve anahtarınızı dışarı göndermez. Riskleri; firmware TPM uygulamalarının saldırı yüzeyi, platforma bağlanma, DRM/attestation kullanımı ve anahtar kaybıdır. TPM'yi kapatmak bu riskleri azaltır ancak BitLocker, Windows 11 ve bazı anti-cheat sistemlerini devre dışı bırakır.",
            "A TPM cannot access the network, execute code or send your keys out on its own. Its risks are the attack surface of firmware TPM implementations, platform binding, DRM/attestation use and key loss. Disabling the TPM reduces these risks but breaks BitLocker, Windows 11 and some anti-cheat systems."
          )
        ]
      ),
      section(
        "firmware-settings",
        "monitor",
        "BIOS/UEFI ayarları: ME, AMT, fTPM ve Secure Boot",
        "BIOS/UEFI settings: ME, AMT, fTPM and Secure Boot",
        [
          p(
            `Çoğu kullanıcı için ilk ve en güvenli adım BIOS/UEFI ayarlarını gözden geçirmektir. Bu menülerde Intel AMT/vPro, Intel ME, Intel PTT veya AMD fTPM, TPM State, Security Device Support, Secure Boot ve Clear TPM gibi seçenekler bulunur. Üretici terminolojisi farklıdır: ASUS'ta "PCH-FW Configuration", MSI'da "Security Device Support" ve "AMD fTPM switch", Gigabyte'ta "Trusted Computing", Dell'de "Security > TPM 2.0 Security", Lenovo'da "Security > Security Chip" olabilir. Ayarı değiştirmeden önce mevcut değeri fotoğrafla veya not alın; Clear TPM ve TPM State değişiklikleri mevcut şifreleme anahtarlarını geçersiz kılar.`,
            `For most users the first and safest step is reviewing BIOS/UEFI settings. These menus contain options such as Intel AMT/vPro, Intel ME, Intel PTT or AMD fTPM, TPM State, Security Device Support, Secure Boot and Clear TPM. Vendor terminology differs: "PCH-FW Configuration" on ASUS, "Security Device Support" and "AMD fTPM switch" on MSI, "Trusted Computing" on Gigabyte, "Security > TPM 2.0 Security" on Dell and "Security > Security Chip" on Lenovo. Before changing a value photograph or note the current value; Clear TPM and TPM State changes invalidate existing encryption keys.`
          ),
          table(
            ["Ayar / menü adı", "Ne yapar?", "Kapatılırsa", "Öneri"],
            ["Setting / menu name", "What it does", "If disabled", "Recommendation"],
            [
              ["Intel AMT / vPro", "Uzaktan yönetim", "AMT erişimi kapanır", "Kurumsal değilse kapatın"],
              ["Intel ME / CSME", "ME alt sistemi", "Bazı anakartlarda açılmaz", "Varsa test edin, yedek alın"],
              ["Intel PTT", "Firmware TPM", "TPM 2.0 kaybolur", "TPM'siz kullanacaksanız kapatın"],
              ["AMD fTPM switch", "Firmware TPM", "TPM 2.0 kaybolur", "Ayrık TPM yoksa dikkatli kapatın"],
              ["TPM State / Security Device Support", "TPM etkinleştirme", "TPM işletim sistemine görünmez", "Değişiklik öncesi BitLocker'ı askıya alın"],
              ["Clear TPM", "TPM sahipliğini ve anahtarları siler", "BitLocker kurtarma gerekir", "Yalnızca bilinçli kullanın"],
              ["Secure Boot", "Önyükleme imza denetimi", "Windows 11/anti-cheat uyumsuzluğu", "Gerekmiyorsa açık kalabilir"],
              ["Device Guard / VBS", "Sanal tabanlı güvenlik", "Bazı özellikler kapanır", "Tehdit modelinize göre karar verin"]
            ],
            [
              ["Intel AMT / vPro", "Remote management", "AMT access closed", "Disable if not enterprise"],
              ["Intel ME / CSME", "ME subsystem", "Some boards will not boot", "Test if present, keep a backup"],
              ["Intel PTT", "Firmware TPM", "TPM 2.0 disappears", "Disable if you will run without TPM"],
              ["AMD fTPM switch", "Firmware TPM", "TPM 2.0 disappears", "Be careful if no discrete TPM"],
              ["TPM State / Security Device Support", "TPM enablement", "TPM invisible to the OS", "Suspend BitLocker before changing"],
              ["Clear TPM", "Erases TPM ownership and keys", "BitLocker recovery required", "Use only deliberately"],
              ["Secure Boot", "Boot signature enforcement", "Windows 11/anti-cheat incompatibility", "Can stay on if not required off"],
              ["Device Guard / VBS", "Virtualisation-based security", "Some features disable", "Decide according to your threat model"]
            ]
          ),
          p(
            `Windows'ta mevcut TPM durumunu PowerShell ile doğrulayın: Get-Tpm, Get-CimInstance ve tpm.msc arayüzü. Linux'ta dmesg ve tpm2_getcap yeterlidir. Ayar değiştirdikten sonra sistemi yeniden başlatıp aynı komutlarla TPM'nin görünüp görünmediğini kontrol edin. AMD sistemlerde fTPM kapatıldığında Windows 11 kurulumu ve güncellemeleri TPM gereksinimi nedeniyle uyarı verebilir; bazı oyun anti-cheat sistemleri (örneğin Valorant) Windows 11'de TPM 2.0 ve Secure Boot ister. Bu etkileri kabul etmiyorsanız fTPM'yi kapatmak yerine ayrık TPM'ye geçmeyi değerlendirin.`,
            `Verify the current TPM state on Windows with PowerShell: Get-Tpm, Get-CimInstance and the tpm.msc interface. On Linux dmesg and tpm2_getcap are enough. After changing the setting reboot and check whether the TPM is visible with the same commands. On AMD systems disabling fTPM may cause warnings during Windows 11 installation and updates due to the TPM requirement; some game anti-cheat systems (for example Valorant) require TPM 2.0 and Secure Boot on Windows 11. If you do not accept these effects, consider moving to a discrete TPM instead of disabling fTPM.`
          ),
          code(
            "Windows ve Linux'ta TPM durumunu doğrulama",
            "Verifying TPM state on Windows and Linux",
            `# Windows PowerShell (run as Administrator)
Get-Tpm
Get-CimInstance -Namespace root/cimv2/security/microsofttpm -Class Win32_Tpm
tpm.msc
# Suspend BitLocker before firmware/TPM changes
Get-BitLockerVolume
Suspend-BitLocker -MountPoint "C:" -RebootCount 1
# Linux
sudo dmesg | grep -i tpm | tail -n 20
ls -l /dev/tpm* 2>/dev/null
sudo tpm2_getcap properties-fixed | grep -E 'TPM_PT_REVISION|TPM_PT_MANUFACTURER'
sudo tpm2_getcap properties-variable | grep -i -E 'owner|lockout|platform' | head -n 20`,
            "Get-Tpm çıktısında TpmPresent ve TpmReady değerleri true olmalıdır. Windows'ta BitLocker etkinse TPM ayarını değiştirmeden önce Suspend-BitLocker ile korumayı askıya alın; aksi halde yeniden başlatmada kurtarma anahtarı istenir. Linux'ta TPM_PT_REVISION değeri 1.38 veya üzeri TPM 2.0 anlamına gelir. tpm2_getcap properties-variable yalnızca okuma yapar; TPM sahipliği ve kilit durumunu gösterir.",
            "In Get-Tpm output TpmPresent and TpmReady must be true. If BitLocker is enabled on Windows suspend protection with Suspend-BitLocker before changing the TPM setting; otherwise a recovery key is requested on reboot. On Linux TPM_PT_REVISION 1.38 or higher means TPM 2.0. tpm2_getcap properties-variable is read-only; it shows TPM ownership and lock state."
          )
        ]
      ),
      section(
        "linux-tpm",
        "terminal",
        "Linux'ta TPM 2.0: tpm2-tools, PCR ve LUKS",
        "TPM 2.0 on Linux: tpm2-tools, PCRs and LUKS",
        [
          p(
            `Linux'ta TPM 2.0 kullanımı için tpm2-tools ve çekirdek TPM sürücüleri gerekir. TPM'yi isteğe bağlı olarak LUKS2 disk şifreleme anahtarını PCR'lara bağlamak için kullanabilirsiniz: systemd-cryptenroll, --tpm2-device=auto ve --tpm2-pcrs=7 (Secure Boot durumu) veya 7+14 (Secure Boot ve shim/MOK) seçenekleriyle bir LUKS slotu oluşturur. Bu slot, sistem beklenen önyükleme durumunda olduğunda şifre çözmeyi otomatikleştirir; ancak firmware güncellemesi, Secure Boot anahtarı değişikliği veya önyükleme yükleyicisi değişikliği PCR değerlerini değiştirir. Bu nedenle mutlaka bir parola slotu ve yedek kurtarma anahtarı bırakın.`,
            `Using TPM 2.0 on Linux requires tpm2-tools and the kernel TPM drivers. You can optionally bind a LUKS2 disk encryption key to PCRs: systemd-cryptenroll with --tpm2-device=auto and --tpm2-pcrs=7 (Secure Boot state) or 7+14 (Secure Boot and shim/MOK) creates a LUKS slot. This slot automates unlocking when the system is in the expected boot state; however firmware updates, Secure Boot key changes or bootloader changes alter PCR values. Therefore always keep a passphrase slot and a backup recovery key.`
          ),
          table(
            ["PCR", "Ölçülen şey", "Kararlılık", "Bağlama notu"],
            ["PCR", "What it measures", "Stability", "Binding note"],
            [
              ["PCR 0", "UEFI firmware kodu", "Firmware güncellemesinde değişir", "Güncellemede kilitlenir"],
              ["PCR 2", "Option ROM / sürücü", "Donanım değişiminde değişir", "Riskli"],
              ["PCR 4", "Boot manager", "Güncellemede değişir", "GRUB değişimine duyarlı"],
              ["PCR 7", "Secure Boot politikası", "Göreceli kararlı", "Yaygın kullanılan seçim"],
              ["PCR 14", "MOK / shim", "Sertifika değişiminde değişir", "7+14 birlikte kullanılır"],
              ["PCR 11", "UKI / unified kernel", "Kernel güncellemesinde değişir", "UKI kullanılıyorsa"]
            ],
            [
              ["PCR 0", "UEFI firmware code", "Changes on firmware update", "Locks out on update"],
              ["PCR 2", "Option ROM / drivers", "Changes on hardware change", "Risky"],
              ["PCR 4", "Boot manager", "Changes on update", "Sensitive to GRUB changes"],
              ["PCR 7", "Secure Boot policy", "Relatively stable", "Common choice"],
              ["PCR 14", "MOK / shim", "Changes on certificate change", "Used together with 7"],
              ["PCR 11", "UKI / unified kernel", "Changes on kernel update", "When using UKI"]
            ]
          ),
          p(
            `TPM'yi işletim sistemi düzeyinde "pasifleştirmek" istiyorsanız, firmware ayarını kapatmadan önce hangi şeylerin TPM'ye bağlı olduğunu belirleyin: LUKS slotları, systemd-cryptsetup, clevis, şifreli swap, measured boot ve sertifika/anahtar yönetimi. LUKS başlığını yedekleyin (cryptsetup luksHeaderBackup) ve tpm2 slotlarını kaldırmadan önce parola ile açılabildiğini doğrulayın. TPM'ye bağlı slotu kaldırmak için systemd-cryptenroll --wipe-slot=tpm2 kullanılır; bu işlem yalnızca ilgili slotu siler, veriyi silmez.`,
            `If you want to "neutralise" the TPM at the OS level, identify what depends on it before disabling the firmware setting: LUKS slots, systemd-cryptsetup, clevis, encrypted swap, measured boot and certificate/key management. Back up the LUKS header (cryptsetup luksHeaderBackup) and verify you can unlock with a passphrase before removing TPM slots. To remove a TPM-bound slot use systemd-cryptenroll --wipe-slot=tpm2; this deletes only that slot, not the data.`
          ),
          code(
            "TPM ile LUKS slotu oluşturma ve kaldırma",
            "Creating and removing a TPM-bound LUKS slot",
            `# Inspect the LUKS2 header and existing slots
sudo cryptsetup luksDump /dev/nvme0n1p3
# Back up the LUKS header before changes
sudo cryptsetup luksHeaderBackup /dev/nvme0n1p3 --header-backup-file /root/luks-header-backup.img
# Enroll a TPM2 slot bound to Secure Boot PCRs
sudo systemd-cryptenroll --tpm2-device=auto --tpm2-pcrs=7+14 /dev/nvme0n1p3
# Verify that a passphrase still works (do this from a live USB if unsure)
sudo cryptsetup open --test-passphrase /dev/nvme0n1p3
# Read PCR values and compare after a firmware update
sudo tpm2_pcrread sha256:7,14
# Remove the TPM2 slot (frees the slot, keeps data)
sudo systemd-cryptenroll --wipe-slot=tpm2 /dev/nvme0n1p3
# Check TPM ownership state without changing it
sudo tpm2_getcap properties-variable`,
            "luksDump çıktısında Token ve Keyslots bölümleri görünür; systemd-cryptenroll ile eklenen slot bir token olarak işaretlenir. luksHeaderBackup dosyasını güvenli bir yerde saklayın; bu dosya olmadan başlık bozulursa veri kurtarılamaz. --test-passphrase şifreyi gerçekten açmadan doğrular. TPM slotunu kaldırmak diğer parola slotlarını etkilemez; yine de işlem öncesi yedek alın.",
            "In luksDump output the Token and Keyslots sections appear; the slot added by systemd-cryptenroll is marked as a token. Store the luksHeaderBackup file safely; without it a corrupted header makes the data unrecoverable. --test-passphrase verifies the passphrase without mounting. Removing the TPM slot does not affect other passphrase slots; still take a backup before the operation."
          ),
          callout(
            "warn",
            "TPM slotunu tek açma yolu yapmayın",
            "Never make the TPM slot the only unlock method",
            "Firmware güncellemesi, BIOS ayarı değişikliği veya Secure Boot anahtarı değişimi PCR'ları değiştirir ve TPM slotu açılmaz. Her zaman bir parola slotu ve yazılı kurtarma anahtarı bulundurun; mümkünse değişiklik öncesi TPM slotunu geçici olarak kaldırın.",
            "Firmware updates, BIOS setting changes or Secure Boot key changes alter PCRs and the TPM slot will not unlock. Always keep a passphrase slot and a written recovery key; if possible remove the TPM slot temporarily before changes."
          )
        ]
      ),
      section(
        "windows-tpm",
        "shield-check",
        "Windows'ta BitLocker, fTPM ve Windows 11",
        "BitLocker, fTPM and Windows 11 on Windows",
        [
          p(
            `Windows'ta TPM 2.0; BitLocker disk şifrelemesi, Windows Hello, Credential Guard, Device Guard ve Windows 11 kurulum gereksinimi için kullanılır. BitLocker etkin bir sistemde TPM ayarını değiştirmek veya Clear TPM yapmak, bir sonraki açılışta kurtarma anahtarı sorulmasına yol açar. Bu nedenle firmware değişikliğinden önce BitLocker korumasını askıya alın, kurtarma anahtarını Microsoft hesabından veya kurumsal dizinden alın ve yazdırın. Windows 11'in TPM 2.0 zorunluluğunu registry ayarlarıyla aşmak mümkündür ancak desteklenmeyen bir yapılandırmadır ve bazı güncellemelerde veya anti-cheat sistemlerinde sorun çıkarabilir.`,
            `On Windows, TPM 2.0 is used for BitLocker disk encryption, Windows Hello, Credential Guard, Device Guard and the Windows 11 installation requirement. Changing the TPM setting or clearing the TPM on a system with BitLocker enabled causes a recovery key prompt on the next boot. Therefore suspend BitLocker protection before firmware changes, retrieve the recovery key from your Microsoft account or corporate directory and write it down. Bypassing the Windows 11 TPM 2.0 requirement with registry settings is possible but is an unsupported configuration and can cause problems with some updates or anti-cheat systems.`
          ),
          table(
            ["Özellik", "TPM'ye bağımlılık", "TPM kapatılırsa", "Geri dönüş"],
            ["Feature", "Dependency on TPM", "If TPM is disabled", "Recovery"],
            [
              ["BitLocker", "Yüksek (TPM + PIN/USB)", "Kurtarma anahtarı istenir", "BitLocker'ı askıya alın, kurtarma anahtarını girin"],
              ["Windows Hello", "Orta", "PIN/biyometri yeniden kurulur", "Hesabı yeniden yapılandırın"],
              ["Credential Guard", "Yüksek", "Devre dışı kalır", "Gerekirse yeniden etkinleştirin"],
              ["Windows 11 kurulumu", "Zorunlu", "Kurulum/uyumluluk hatası", "Desteklenen TPM veya bypass"],
              ["Valorant/anti-cheat", "Zorunlu (Win 11)", "Oyun açılmaz", "TPM ve Secure Boot açın"],
              ["Secure Boot", "İlişkili", "Önyükleme politikası değişir", "BIOS'tan yeniden açın"]
            ],
            [
              ["BitLocker", "High (TPM + PIN/USB)", "Recovery key requested", "Suspend BitLocker, enter recovery key"],
              ["Windows Hello", "Medium", "PIN/biometrics must be set up again", "Reconfigure the account"],
              ["Credential Guard", "High", "Disabled", "Re-enable if needed"],
              ["Windows 11 setup", "Required", "Setup/compatibility error", "Supported TPM or bypass"],
              ["Valorant/anti-cheat", "Required (Win 11)", "Game will not launch", "Enable TPM and Secure Boot"],
              ["Secure Boot", "Related", "Boot policy changes", "Re-enable in BIOS"]
            ]
          ),
          p(
            `BitLocker'ı askıya almak için yönetici PowerShell'de Suspend-BitLocker -MountPoint "C:" -RebootCount 1 kullanın; bu komut bir sonraki yeniden başlatmaya kadar korumayı askıya alır. Firmware değişikliğinden sonra sistemi açıp BitLocker'ın yeniden etkinleştiğini doğrulayın. TPM'yi temizlemek için Clear-Tpm komutu kullanılabilir ancak bu işlem TPM'deki tüm anahtarları ve sahipliği siler; BitLocker verisi şifreli kalır ve kurtarma anahtarı olmadan erişilemez. TPM otomatik sağlamasını kapatmak için Disable-TpmAutoProvisioning kullanılabilir; bu, yeni TPM'nin otomatik olarak Windows tarafından sahiplenilmesini engeller.`,
            `To suspend BitLocker use Suspend-BitLocker -MountPoint "C:" -RebootCount 1 in an administrator PowerShell; this suspends protection until the next reboot. After the firmware change boot the system and verify BitLocker is re-enabled. To clear the TPM you can use Clear-Tpm, but this erases all keys and ownership in the TPM; BitLocker data remains encrypted and inaccessible without the recovery key. To disable TPM auto-provisioning use Disable-TpmAutoProvisioning; this prevents a new TPM from being automatically owned by Windows.`
          ),
          code(
            "Windows BitLocker ve TPM komutları",
            "Windows BitLocker and TPM commands",
            `# Administrator PowerShell
Get-Tpm
Get-BitLockerVolume
manage-bde -status C:
# Suspend protection for one reboot before a firmware/TPM change
Suspend-BitLocker -MountPoint "C:" -RebootCount 1
# After the change, verify protection resumes
Get-BitLockerVolume
# Optional: prevent automatic TPM provisioning
Disable-TpmAutoProvisioning
# Clear the TPM only if you have the recovery key
Clear-Tpm
# Confirm the TPM state
tpm.msc`,
            "Suspend-BitLocker yalnızca belirtilen yeniden başlatma sayısı kadar askıya alır; -RebootCount 2 kullanırsanız iki açılış boyunca koruma kapalı kalır. Clear-Tpm sonrası BitLocker kurtarma anahtarı olmadan veriye erişilemez. Kurumsal cihazlarda TPM sahipliği grup ilkesiyle yönetiliyor olabilir; Clear-Tpm veya Disable-TpmAutoProvisioning öncesi BT politikasını kontrol edin.",
            "Suspend-BitLocker suspends only for the specified reboot count; with -RebootCount 2 protection stays off for two boots. After Clear-Tpm BitLocker data cannot be accessed without the recovery key. On corporate devices TPM ownership may be managed by group policy; check IT policy before Clear-Tpm or Disable-TpmAutoProvisioning."
          ),
          callout(
            "warn",
            "BitLocker kurtarma anahtarı olmadan Clear-Tpm yapmayın",
            "Do not run Clear-Tpm without the BitLocker recovery key",
            "Clear-Tpm veya BIOS'ta Clear TPM, TPM'deki BitLocker anahtarını siler. Kurtarma anahtarı Microsoft hesabında veya kurumsal dizinde yoksa veri kalıcı olarak kaybolur. İşlem öncesi anahtarı yazdırın ve test edin.",
            "Clear-Tpm or Clear TPM in BIOS erases the BitLocker key in the TPM. If the recovery key is not in your Microsoft account or corporate directory the data is permanently lost. Print and test the key before the operation."
          )
        ]
      ),
      section(
        "me-disable",
        "alert-circle",
        "Intel ME'yi etkisiz hale getirme: HAP biti ve me_cleaner",
        "Neutralising Intel ME: the HAP bit and me_cleaner",
        [
          p(
            `Intel ME'yi normal çalışma sırasında etkisiz hale getirmenin iki temel yolu vardır: Intel'in HAP (High Assurance Platform) bitini ayarlamak ve me_cleaner ile ME firmware modüllerini azaltmak. HAP biti, ME firmware'ine donanım başlatması tamamlandıktan sonra kendini devre dışı bırakmasını söyler; ME önyükleme sırasında çalışmaya devam eder ancak işletim sistemi çalışırken sessizleşir. me_cleaner, ME imajından gerekli olmayan modülleri kaldırarak saldırı yüzeyini küçültür; -S seçeneği hem normal modül azaltmayı hem HAP bitini uygular, -s yalnızca HAP bitini ayarlar. Bu işlemler için tam SPI dump gerekir; çoğu anakartta ME bölgesi işletim sistemi üzerinden yazılamadığı için harici SPI programlayıcı gerekir.`,
            `There are two main ways to neutralise Intel ME during normal operation: setting Intel's HAP (High Assurance Platform) bit and reducing ME firmware modules with me_cleaner. The HAP bit tells the ME firmware to disable itself after hardware initialisation completes; ME still runs during boot but goes quiet once the OS is running. me_cleaner removes non-essential modules from the ME image, shrinking the attack surface; -S applies both normal module reduction and the HAP bit, -s sets only the HAP bit. These operations need a full SPI dump; on most motherboards the ME region is not writable from the OS, so an external SPI programmer is required.`
          ),
          table(
            ["Yöntem", "Ne yapar?", "Gereksinim", "Risk"],
            ["Method", "What it does", "Requirement", "Risk"],
            [
              ["BIOS'ta ME disable", "ME'yi kapatır (nadir)", "Üretici seçeneği", "Bazı anakartlarda açılmaz"],
              ["HAP biti (-s)", "Önyükleme sonrası ME kapanır", "Tam dump + yazma", "Düşük-orta"],
              ["me_cleaner -S", "Modül azaltma + HAP", "Tam dump + yazma", "Orta (boot sorunu)"],
              ["me_cleaner -r", "FTPR bölümünü taşır", "Tam dump", "Orta"],
              ["coreboot + me_cleaner", "Açık firmware + temiz ME", "Desteklenen anakart", "Yüksek (tuğlama)"],
              ["AMT'yi kapatmak", "Uzaktan yönetimi kapatır", "BIOS/ME ayarı", "Düşük (ME çalışır)"]
            ],
            [
              ["ME disable in BIOS", "Turns ME off (rare)", "Vendor option", "Some boards will not boot"],
              ["HAP bit (-s)", "ME disables after boot", "Full dump + write", "Low-medium"],
              ["me_cleaner -S", "Module reduction + HAP", "Full dump + write", "Medium (boot issues)"],
              ["me_cleaner -r", "Relocates FTPR partition", "Full dump", "Medium"],
              ["coreboot + me_cleaner", "Open firmware + cleaned ME", "Supported board", "High (bricking)"],
              ["Disabling AMT", "Turns off remote management", "BIOS/ME setting", "Low (ME still runs)"]
            ]
          ),
          p(
            `me_cleaner yalnızca Intel ME/TXE imajları için çalışır; AMD PSP için kullanılamaz. Çalıştırmadan önce tam SPI dump'ın birden fazla okuma ile aynı olduğunu doğrulayın ve orijinal dosyayı yalnızca okunur bir yerde saklayın. me_cleaner -c ile imajın bütünlüğünü kontrol edin, ardından -S -O modified.bin original.bin komutuyla değiştirilmiş imajı oluşturun. Değiştirilmiş imajı yazmadan önce ifdtool -d ve me_cleaner -c ile tekrar inceleyin. Boot Guard füzyonlanmış sistemlerde BIOS veya ME değişikliği önyüklemeyi bozabilir; bu nedenle önce anakart modelinizin me_cleaner durum sayfasını ve Boot Guard raporunu kontrol edin.`,
            `me_cleaner works only on Intel ME/TXE images; it cannot be used for AMD PSP. Before running it verify that the full SPI dump matches across multiple reads and keep the original file read-only somewhere safe. Check image integrity with me_cleaner -c, then create the modified image with -S -O modified.bin original.bin. Before writing the modified image inspect it again with ifdtool -d and me_cleaner -c. On systems with Boot Guard fused, modifying BIOS or ME can break boot; therefore first check your motherboard model's me_cleaner status page and Boot Guard report.`
          ),
          code(
            "me_cleaner ile ME imajını hazırlama",
            "Preparing the ME image with me_cleaner",
            `# Work on a copy, never on the only backup
cp spi-backup.bin work.bin
sha256sum spi-backup.bin work.bin
# Check the image integrity (read-only)
python3 me_cleaner.py -c work.bin
# Recommended: soft-disable HAP bit plus module reduction
python3 me_cleaner.py -S -O work-clean.bin work.bin
# Only set the HAP bit, leave modules in place
python3 me_cleaner.py -s -O work-hap.bin work.bin
# Verify the resulting image
python3 me_cleaner.py -c work-clean.bin
ifdtool -d work-clean.bin | head -n 60
# Compare original and modified sizes and hashes
ls -lh spi-backup.bin work-clean.bin
sha256sum spi-backup.bin work-clean.bin`,
            " -S seçeneği hem HAP bitini ayarlar hem de gerekli olmayan modülleri kaldırır; -s yalnızca HAP bitini değiştirir. -O çıktı dosyasını ayrı yazar, orijinali değiştirmez. -c yalnızca temel modüllerin bütünlüğünü kontrol eder. ifdtool -d çıktısında ME bölgesi hâlâ yerinde görünmelidir; me_cleaner bölgeyi tamamen silmez, içeriğini küçültür. Boot Guard veya OEM imzası olan sistemlerde değiştirilmiş imajı yazmak risklidir; ilk denemeyi kurtarma imkanı olan bir sistemde yapın.",
            "-S sets the HAP bit and removes non-essential modules; -s changes only the HAP bit. -O writes the output to a separate file and does not modify the original. -c only checks the integrity of fundamental modules. In ifdtool -d output the ME region should still exist; me_cleaner does not delete the region, it shrinks its content. Writing a modified image on systems with Boot Guard or OEM signatures is risky; make your first attempt on a system with a recovery path."
          ),
          callout(
            "warn",
            "Boot Guard varsa önce doğrulayın",
            "Check Boot Guard first",
            "Boot Guard, BIOS'un Intel ME tarafından doğrulanmasını sağlar. Füzyonlanmış bir Boot Guard anahtarı varsa değiştirilmiş BIOS/ME imajıyla sistem açılmayabilir. flashrom ve chipsec çıktılarını veya me_cleaner wiki durumunu inceleyin; emin değilseniz yalnızca HAP bitini deneyin ve yine de tam yedek alın.",
            "Boot Guard makes Intel ME verify the BIOS. If a Boot Guard key is fused the system may not boot with a modified BIOS/ME image. Inspect flashrom and chipsec output or the me_cleaner wiki status; if unsure try only the HAP bit and still keep a full backup."
          )
        ]
      ),
      section(
        "me-flashing-backup",
        "hard-drive",
        "SPI yedekleme, harici programlayıcı ve kurtarma",
        "SPI backup, external programmer and recovery",
        [
          p(
            `SPI flash yongasının içeriğini değiştirmeden önce en az iki, mümkünse üç bağımsız okuma alın ve SHA-256 özetlerini karşılaştırın. Okumalar aynıysa yedek güvenilirdir. Harici programlayıcı (CH341A, Raspberry Pi ile spi0 veya profesyonel TL866) ile yonga üzerinde (in-circuit) okuma yaparken ana kartın gücünün kesildiğinden ve klipin doğru yönde takıldığından emin olun. Modern anakartlarda SPI yongası 1.8V olabilir; 3.3V programlayıcıyı doğrudan bağlamak yongayı veya anakartı kalıcı olarak bozabilir. 1.8V adaptörü veya seviye dönüştürücü kullanın.`,
            `Before modifying the SPI flash chip content take at least two and preferably three independent reads and compare their SHA-256 digests. If the reads are identical the backup is trustworthy. When reading in-circuit with an external programmer (CH341A, Raspberry Pi spi0 or a professional TL866) make sure the motherboard is powered off and the clip is oriented correctly. On modern motherboards the SPI chip may be 1.8V; connecting a 3.3V programmer directly can permanently damage the chip or board. Use a 1.8V adapter or level shifter.`
          ),
          table(
            ["Adım", "Komut / işlem", "Doğrulama", "Risk"],
            ["Step", "Command / operation", "Verification", "Risk"],
            [
              ["Gücü kes", "Adaptör ve batarya çıkar", "Multimetre ile 0V", "Temizlik"],
              ["Harici okuma", "flashrom -p ch341a_spi -r backup1.bin", "2-3 okuma aynı hash", "Klip kayması"],
              ["Dahili okuma", "flashrom -p internal -r backup.bin", "BIOS bölgesi okunabilir", "ME kilitli olabilir"],
              ["İmaj hazırlama", "me_cleaner / ifdtool", "me_cleaner -c", "Yanlış seçenek"],
              ["Yazma", "flashrom -p ch341a_spi -w work-clean.bin", "Verify adımı", "Yanlış voltaj"],
              ["İlk açılış", "BIOS ekranı, boot, TPM durumu", "dmesg, lspci", "Boot döngüsü"]
            ],
            [
              ["Power off", "Remove adapter and battery", "0V with multimeter", "Cleanliness"],
              ["External read", "flashrom -p ch341a_spi -r backup1.bin", "2-3 reads same hash", "Clip slip"],
              ["Internal read", "flashrom -p internal -r backup.bin", "BIOS region readable", "ME may be locked"],
              ["Image preparation", "me_cleaner / ifdtool", "me_cleaner -c", "Wrong option"],
              ["Write", "flashrom -p ch341a_spi -w work-clean.bin", "Verify step", "Wrong voltage"],
              ["First boot", "BIOS screen, boot, TPM state", "dmesg, lspci", "Boot loop"]
            ]
          ),
          p(
            `Dahili flashrom yazma çoğu Intel anakartta Flash Descriptor kilitleri ve BIOS write protection nedeniyle başarısız olur veya yalnızca BIOS bölgesini yazabilir. ME bölgesini değiştirmek için genellikle harici programlayıcı şarttır. Bazı anakartlarda dual BIOS veya BIOS Flashback özelliği kurtarma sağlar; ancak bu özellik ME bölgesini kapsamayabilir. Yazma sonrası ilk açılışta ekran gelmezse panik yapmadan gücü kesin, orijinal yedeği harici programlayıcıyla geri yükleyin ve Clear CMOS yapın. Bu prosedür için ikinci bir bilgisayar ve uygun sürücü/klip seti gereklidir.`,
            `Internal flashrom writing fails or can write only the BIOS region on most Intel motherboards due to Flash Descriptor locks and BIOS write protection. Changing the ME region usually requires an external programmer. Some motherboards provide recovery through dual BIOS or BIOS Flashback; however this may not cover the ME region. If the screen does not come on at first boot after writing, power off calmly, restore the original backup with the external programmer and clear CMOS. This procedure needs a second computer and a suitable driver/clip set.`
          ),
          code(
            "SPI yedekleme ve yazma komutları",
            "SPI backup and write commands",
            `# External programmer (CH341A + SOP8 clip, 3.3V/1.8V as appropriate)
sudo flashrom -p ch341a_spi -r backup1.bin
sudo flashrom -p ch341a_spi -r backup2.bin
sha256sum backup1.bin backup2.bin
# Write the modified image and verify
sudo flashrom -p ch341a_spi -w work-clean.bin
sudo flashrom -p ch341a_spi -v work-clean.bin
# Internal read-only identification
sudo flashrom -p internal --flash-name
sudo flashrom -p internal -r internal-read.bin
# Extract and inspect regions (ifdtool from coreboot utils)
ifdtool -d backup1.bin
ifdtool -x backup1.bin
ls -l flashregion_*.bin 2>/dev/null
# Restore original if needed
sudo flashrom -p ch341a_spi -w backup1.bin`,
            "Aynı hash'i veren iki okuma olmadan yazma yapmayın. flashrom -v yazdıktan sonra doğrulama yapar. ifdtool -x bölgeleri ayrı dosyalara çıkarır; ME bölgesini incelemek için kullanışlıdır. Dahili okuma bazı sistemlerde yalnızca BIOS bölgesini döndürür; bu durumda yedek eksiktir ve harici okuma gerekir. Yazma sırasında güç kesintisi olmaması için dizüstünde prize takılı ve uyku modu kapalı olun.",
            "Do not write without two reads giving the same hash. flashrom -v verifies after writing. ifdtool -x extracts regions into separate files; useful for inspecting the ME region. Internal reading on some systems returns only the BIOS region; in that case the backup is incomplete and an external read is required. To avoid power loss during writing, keep laptops plugged in and sleep disabled."
          )
        ]
      ),
      section(
        "me-verify",
        "search",
        "ME/PSP durumunu doğrulama ve izleme",
        "Verifying and monitoring ME/PSP state",
        [
          p(
            `Değişikliklerden sonra sistemin gerçekten istediğiniz durumda olduğunu doğrulayın: ME firmware sürümü, MEI cihazının durumu, HAP bitinin etkisi, TPM'nin görünürlüğü ve önyükleme süresi. Linux'ta lspci, dmesg, /sys/class/mei, lsmod ve tpm2_getcap; Windows'ta Aygıt Yöneticisi, PowerShell TPM komutları ve OBS/Event Viewer kullanılabilir. Ayrıca fwupd'nin Host Security ID (HSI) aracı, UEFI Secure Boot, SPI write protection, TPM ve platform durumunu tek raporda özetler. CHIPSEC daha ayrıntılı donanım/firmware denetimi için kullanılır, ancak dikkatli ve yedekli kullanılmalıdır.`,
            `After changes verify that the system is really in the intended state: ME firmware version, MEI device state, the effect of the HAP bit, TPM visibility and boot time. On Linux use lspci, dmesg, /sys/class/mei, lsmod and tpm2_getcap; on Windows Device Manager, PowerShell TPM commands and Event Viewer. Additionally fwupd's Host Security ID (HSI) tool summarises UEFI Secure Boot, SPI write protection, TPM and platform state in one report. CHIPSEC is used for deeper hardware/firmware auditing but must be used carefully and with backups.`
          ),
          code(
            "Doğrulama komutları",
            "Verification commands",
            `# MEI and ME state
lspci -nn | grep -i mei
dmesg | grep -i -E 'mei|csme|me_cleaner' | tail -n 30
ls -l /sys/class/mei/ 2>/dev/null
cat /sys/class/mei/mei0/fw_ver 2>/dev/null
lsmod | grep -E '^mei|^mei_'
# TPM state
ls -l /dev/tpm* 2>/dev/null
sudo tpm2_getcap properties-fixed | head -n 20
# Firmware security summary (fwupd)
sudo fwupdmgr security --force 2>/dev/null | head -n 80
# CHIPSEC overview (run from a live environment if possible)
sudo chipsec_main
# BIOS and board identification
sudo dmidecode -t baseboard,bios | grep -E 'Manufacturer|Product|Version|Release Date'`,
            "MEI cihazı hâlâ görünüyor olabilir; HAP biti ME'yi tamamen ortadan kaldırmaz, yalnızca önyükleme sonrası uyku moduna alır. Bu nedenle lspci'de MEI görünmesi tek başına başarısızlık değildir. fwupdmgr security HSI seviyesini ve zayıf noktaları listeler; bazı sistemlerde ACPI/BIOS desteği nedeniyle yanıltıcı sonuç verebilir. CHIPSEC ve fwupdmgr yazma yapmaz; yine de üretim sisteminde çalıştırmadan önce belgelerini okuyun.",
            "The MEI device may still appear; the HAP bit does not remove ME entirely, it only puts it to sleep after boot. So seeing MEI in lspci is not a failure by itself. fwupdmgr security lists the HSI level and weaknesses; on some systems it can be misleading due to ACPI/BIOS support. CHIPSEC and fwupdmgr do not write; still read their documentation before running on a production system."
          ),
          callout(
            "info",
            "Doğrulama için canlı USB kullanın",
            "Use a live USB for verification",
            "Firmware ve TPM değişikliklerinden sonra ilk açılışı canlı bir Linux USB'siyle yapmak, kurulu sistem açılmazsa sorunu ayırmayı kolaylaştırır. Canlı ortamda lspci, dmesg, flashrom ve tpm2-tools ile durumu inceleyebilir, gerekirse yedeği geri yükleyebilirsiniz.",
            "Booting a live Linux USB first after firmware and TPM changes makes it easier to isolate issues if the installed system does not boot. In the live environment you can inspect state with lspci, dmesg, flashrom and tpm2-tools and restore the backup if needed."
          )
        ]
      ),
      section(
        "amd-psp-practice",
        "cpu",
        "AMD PSP'yi sınırlama: fTPM, PSB ve coreboot seçenekleri",
        "Limiting AMD PSP: fTPM, PSB and coreboot options",
        [
          p(
            `AMD platformlarında PSP'yi yazılımla tamamen kapatmak çoğunlukla mümkün değildir; bu nedenle hedef PSP'yi yok etmek değil, yetkilerini ve bağımlılıklarını sınırlamaktır. Uygulanabilir adımlar: fTPM'yi BIOS'tan kapatmak (ayrık TPM varsa), Platform Secure Boot'u füzyonlamamak (coreboot'da CONFIG_PSP_PLATFORM_SECURE_BOOT varsayılan olarak kapalıdır), AGESA/BIOS güvenlik güncellemelerini zamanında uygulamak, Secure Boot'u ihtiyaca göre yönetmek ve açık kaynak firmware desteği olan anakartlarda Dasharo/coreboot kullanmaktır. coreboot, PSP firmware blobs olmadan modern AMD sistemleri başlatamaz; bu nedenle PSP çalışmaya devam eder ancak firmware zinciri daha denetlenebilir olur.`,
            `On AMD platforms completely disabling PSP in software is mostly not possible; so the goal is not to eliminate PSP but to limit its privileges and dependencies. Practical steps: disable fTPM in BIOS (if you have a discrete TPM), do not fuse Platform Secure Boot (CONFIG_PSP_PLATFORM_SECURE_BOOT defaults to off in coreboot), apply AGESA/BIOS security updates promptly, manage Secure Boot as needed and use Dasharo/coreboot on motherboards with open firmware support. coreboot cannot boot modern AMD systems without PSP firmware blobs; PSP keeps running but the firmware chain becomes more auditable.`
          ),
          table(
            ["Hedef", "Yapılabilir mi?", "Yöntem", "Etki"],
            ["Goal", "Possible?", "Method", "Effect"],
            [
              ["fTPM'yi kapatmak", "Evet", "BIOS / AMD CBS ayarı", "TPM 2.0 kaybolur"],
              ["AMT benzeri uzak yönetim", "AMD'de sınırlı", "DASH/PSP yönetim ayarları", "Kurumsal özellikler kapanır"],
              ["PSB'yi kapatmak", "Füzyonlanmadıysa", "coreboot'da etkinleştirmemek", "OEM imza zorunluluğu yok"],
              ["PSP'yi tamamen kapatmak", "Genellikle hayır", "Gizli BIOS seçeneği (varsa)", "Boot/TPM riski"],
              ["PSP firmware sürümünü görmek", "Evet", "dmesg/cbmem/BIOS", "Güncelleme takibi"],
              ["Bellek şifrelemeyi (SME) kapatmak", "BIOS'a bağlı", "BIOS ayarı", "Gizlilik/performans etkisi"]
            ],
            [
              ["Disable fTPM", "Yes", "BIOS / AMD CBS setting", "TPM 2.0 disappears"],
              ["AMT-like remote management", "Limited on AMD", "DASH/PSP management settings", "Enterprise features disabled"],
              ["Disable PSB", "If not fused", "Do not enable in coreboot", "No OEM signature requirement"],
              ["Disable PSP completely", "Usually no", "Hidden BIOS option (if present)", "Boot/TPM risk"],
              ["Read PSP firmware version", "Yes", "dmesg/cbmem/BIOS", "Update tracking"],
              ["Disable memory encryption (SME)", "BIOS dependent", "BIOS setting", "Privacy/performance effect"]
            ]
          ),
          p(
            `coreboot kullanan kullanıcılar için PSP firmware'i genellikle amd_blobs alt modülünden gelir ve doğrulanmış önyükleme için gereklidir. PSP'nin Platform Secure Boot özelliğini etkinleştirmek geri döndürülemez biçimde eFuse yakabilir; bu nedenle performans veya geliştirme amaçlı sistemlerde PSB'yi etkinleştirmeyin. AMD'nin güvenlik açığı duyurularını (PSP/SEV/AGESA) takip edin ve BIOS güncellemelerini mevcut en son sürüme uygulayın. fTPM'nin eski AGESA sürümlerinde neden olduğu mikro takılmalar için BIOS güncellemesi, ayrık TPM veya fTPM kapatma seçenekleri değerlendirilebilir.`,
            `For coreboot users PSP firmware usually comes from the amd_blobs submodule and is required for verified boot. Enabling PSP's Platform Secure Boot feature can irreversibly burn eFuses; so do not enable PSB on systems used for performance or development. Follow AMD security advisories (PSP/SEV/AGESA) and apply BIOS updates to the latest available version. For micro stutter caused by fTPM on older AGESA versions, consider a BIOS update, a discrete TPM or disabling fTPM.`
          ),
          callout(
            "warn",
            "PSB füzyonu geri alınamaz",
            "PSB fusing is irreversible",
            "coreboot'da PSP_PLATFORM_SECURE_BOOT seçeneğini etkinleştirmek veya OEM BIOS'unda PSB'yi fuse etmek, yalnızca OEM imzalı firmware'in açılmasına izin verir ve geri alınamaz. Kişisel/build sistemlerde etkinleştirmeyin.",
            "Enabling PSP_PLATFORM_SECURE_BOOT in coreboot or fusing PSB in OEM BIOS allows only OEM-signed firmware to boot and cannot be undone. Do not enable it on personal/build systems."
          )
        ]
      ),
      section(
        "tpm-neutralise",
        "key",
        "TPM 2.0'ı pasifleştirme ve kısıtlamaları kaldırma",
        "Neutralising TPM 2.0 and removing restrictions",
        [
          p(
            `TPM'yi etkisiz hale getirmek için dört farklı seviye vardır ve hangisini seçeceğiniz amacınıza bağlıdır. Birincisi firmware düzeyinde kapatmak: Intel PTT veya AMD fTPM seçeneğini kapatmak ya da varsa ayrık TPM'yi sökmek. İkincisi TPM'yi temizlemek: tpm2_clear veya Clear-Tpm ile sahiplik ve anahtarları silmek; TPM çalışmaya devam eder ama eski anahtarlar yok olur. Üçüncüsü işletim sisteminin TPM'yi kullanmamasını sağlamak: BitLocker'ı TPM'siz parola moduna almak, LUKS'u TPM slotu olmadan kullanmak ve measured boot'u kapatmak. Dördüncüsü çekirdek düzeyinde cihazı gizlemek veya sürücüyü kara listeye almak; bu yalnızca test amaçlıdır çünkü firmware TPM hâlâ çalışır.`,
            `There are four different levels of neutralising the TPM and which one you choose depends on your goal. First, disabling at firmware level: turning off Intel PTT or AMD fTPM, or removing a discrete TPM if present. Second, clearing the TPM: erasing ownership and keys with tpm2_clear or Clear-Tpm; the TPM keeps running but old keys are gone. Third, preventing the OS from using the TPM: switching BitLocker to password mode without TPM, using LUKS without a TPM slot and disabling measured boot. Fourth, hiding the device or blacklisting the driver at kernel level; this is for testing only because the firmware TPM still runs.`
          ),
          table(
            ["Yöntem", "TPM çalışır mı?", "Veriye etkisi", "Geri alınabilir mi?"],
            ["Method", "Does TPM run?", "Effect on data", "Reversible?"],
            [
              ["BIOS'tan fTPM/PTT kapat", "Hayır (OS'a görünmez)", "TPM anahtarları erişilemez", "Evet"],
              ["Ayrık TPM'yi sökmek", "Hayır", "BitLocker kurtarma gerekir", "Evet (fiziksel)"],
              ["tpm2_clear / Clear-Tpm", "Evet", "TPM'deki anahtarlar silinir", "Hayır (anahtarlar gider)"],
              ["LUKS TPM slotunu kaldır", "Evet", "Yalnızca o slot silinir", "Evet (yeniden eklenir)"],
              ["BitLocker'ı TPM'siz kullan", "Evet", "Parola/kurtarma ile açılır", "Evet"],
              ["Sürücüyü kara listeye al", "Evet (firmware'de)", "OS TPM'yi görmez", "Evet"],
              ["Windows 11 bypass", "Evet", "Kurulum devam eder", "Desteklenmez"]
            ],
            [
              ["Disable fTPM/PTT in BIOS", "No (invisible to OS)", "TPM keys inaccessible", "Yes"],
              ["Remove discrete TPM", "No", "BitLocker recovery required", "Yes (physical)"],
              ["tpm2_clear / Clear-Tpm", "Yes", "TPM keys erased", "No (keys gone)"],
              ["Remove LUKS TPM slot", "Yes", "Only that slot removed", "Yes (re-add)"],
              ["Use BitLocker without TPM", "Yes", "Unlocks with password/recovery", "Yes"],
              ["Blacklist the driver", "Yes (in firmware)", "OS does not see TPM", "Yes"],
              ["Windows 11 bypass", "Yes", "Setup proceeds", "Unsupported"]
            ]
          ),
          p(
            `Windows 11'in TPM 2.0 zorunluluğunu aşmak için registry'de LabConfig altında BypassTPMCheck ve BypassSecureBootCheck değerleri kullanılabilir; bu yöntem kurulum sırasında işe yarar ancak yükseltmelerde, güncellemelerde ve anti-cheat sistemlerinde sorun çıkarabilir. Eğer amacınız yalnızca TPM'ye bağımlılığı azaltmaksa, Windows 11'de TPM'yi kapatmak yerine ayrık TPM kullanmak veya Linux'a geçmek daha tutarlıdır. Linux'ta TPM'yi test amaçlı gizlemek için çekirdek komut satırına tpm_tis veya tpm_crb modülünü devre dışı bırakan parametreler eklenebilir; ancak bu firmware TPM'yi durdurmaz, yalnızca işletim sisteminin erişimini keser.`,
            `To bypass the Windows 11 TPM 2.0 requirement, registry values BypassTPMCheck and BypassSecureBootCheck under LabConfig can be used during setup; this works for installation but can cause issues with upgrades, updates and anti-cheat systems. If your goal is only to reduce TPM dependency, using a discrete TPM or moving to Linux is more consistent than disabling the TPM on Windows 11. On Linux, to hide the TPM for testing you can add kernel command line options that disable the tpm_tis or tpm_crb modules; however this does not stop the firmware TPM, it only cuts OS access.`
          ),
          code(
            "TPM temizleme, sürücü gizleme ve kısıtlama kontrolleri",
            "TPM clearing, driver hiding and restriction checks",
            `# Linux: clear TPM owner hierarchy (erases TPM-held keys)
sudo tpm2_clear
# Linux: try to unload TPM modules for testing (may fail if built in)
sudo modprobe -r tpm_tis tpm_crb tpm 2>/dev/null || true
ls -l /dev/tpm* 2>/dev/null
# Check if the OS currently uses TPM for LUKS
sudo dmsetup table --showkeys 2>/dev/null | grep -i crypt
sudo cryptsetup luksDump /dev/nvme0n1p3 | grep -i -E 'systemd-tpm2|tpm2'
# Windows: clear TPM after BitLocker is suspended and recovery key is saved
Clear-Tpm
# Windows: check anti-cheat/Windows 11 requirements
Get-CimInstance -Namespace root/cimv2/security/microsofttpm -Class Win32_Tpm | Select-Object IsEnabled_InitialValue,IsActivated_InitialValue,SpecVersion
# Verify Secure Boot state
Confirm-SecureBootUEFI`,
            "tpm2_clear lockout/owner yetkilendirmesini ve TPM'deki nesneleri siler; platform hiyerarşisi için -c p gerekir. LUKS TPM slotu varsa önce parola ile açılabildiğini doğrulayın. Windows'ta Clear-Tpm sonrası BitLocker kurtarma anahtarı olmadan veriye erişilemez. Confirm-SecureBootUEFI yalnızca UEFI modunda çalışır ve anti-cheat gereksinimlerini kontrol etmek için kullanışlıdır.",
            "tpm2_clear erases lockout/owner authorisation and TPM objects; the platform hierarchy requires -c p. If a LUKS TPM slot exists first verify you can unlock with a passphrase. On Windows after Clear-Tpm data cannot be accessed without the BitLocker recovery key. Confirm-SecureBootUEFI works only in UEFI mode and is useful for checking anti-cheat requirements."
          ),
          callout(
            "warn",
            "TPM'yi kapatmak güvenliği otomatik artırmaz",
            "Disabling the TPM does not automatically improve security",
            "TPM'yi kapatmak disk şifrelemesinin donanım korumasını, ölçülmüş önyüklemeyi ve anahtar izolasyonunu ortadan kaldırır. Eğer amaç kapalı firmware'e güvenmemekse, TPM'yi kapatmak yerine açık kaynak firmware, ayrık TPM ve güçlü parola/kurtarma anahtarı kombinasyonunu değerlendirin.",
            "Disabling the TPM removes hardware protection for disk encryption, measured boot and key isolation. If the goal is not to trust closed firmware, consider open firmware, a discrete TPM and strong passwords/recovery keys instead of disabling the TPM."
          )
        ]
      ),
      section(
        "compatibility",
        "list",
        "Uyumluluk: Windows 11, BitLocker, anti-cheat, Linux ve güncellemeler",
        "Compatibility: Windows 11, BitLocker, anti-cheat, Linux and updates",
        [
          p(
            `ME, PSP ve TPM üzerinde yapılan değişiklikler işletim sistemi ve uygulama dünyasında beklenmeyen etkiler yaratabilir. Windows 11 ve birçok oyun anti-cheat sistemi TPM 2.0 ve Secure Boot ister; BitLocker TPM olmadan parola veya kurtarma anahtarıyla açılır; Linux dağıtımları çoğunlukla TPM olmadan çalışır ancak systemd-cryptenroll ile bağlanmış diskler açılmaz. BIOS güncellemeleri me_cleaner değişikliklerini geri alabilir veya fTPM ayarını sıfırlayabilir. Bu nedenle her değişiklikten sonra uyumluluk testlerini tekrarlayın ve geri dönüş planınızı güncel tutun.`,
            `Changes to ME, PSP and TPM can have unexpected effects in the OS and application world. Windows 11 and many game anti-cheat systems require TPM 2.0 and Secure Boot; BitLocker unlocks with a password or recovery key without TPM; Linux distributions mostly work without a TPM but disks bound with systemd-cryptenroll will not unlock. BIOS updates can undo me_cleaner changes or reset the fTPM setting. Therefore repeat compatibility tests after every change and keep your rollback plan current.`
          ),
          table(
            ["Özellik / yazılım", "TPM 2.0 gerekli mi?", "ME/PSP etkisi", "Not"],
            ["Feature / software", "TPM 2.0 required?", "ME/PSP impact", "Note"],
            [
              ["Windows 11", "Evet", "fTPM/PTT sağlar", "Bypass desteklenmez"],
              ["BitLocker", "Genelde evet", "Anahtar TPM'de", "Kurtarma anahtarı şart"],
              ["Valorant (Win 11)", "Evet + Secure Boot", "fTPM/PTT", "Kapatılırsa oyun açılmaz"],
              ["Linux LUKS (TPM slotu)", "Evet", "TPM yoksa açılmaz", "Parola slotu bırakın"],
              ["Linux (TPM'siz)", "Hayır", "Genelde sorun yok", "TPM araçları hata verir"],
              ["Kurumsal AMT/vPro", "Hayır", "ME gerekli", "ME kapatılırsa çalışmaz"],
              ["BIOS güncellemesi", "Değişebilir", "ME/PSP firmware günceller", "Ayarları sıfırlayabilir"],
              ["Suspend/Resume", "Bazı sistemlerde", "fTPM/PSP uyku sorunları", "BIOS güncellemesi kontrol edin"]
            ],
            [
              ["Windows 11", "Yes", "Provided by fTPM/PTT", "Bypass unsupported"],
              ["BitLocker", "Usually yes", "Key in TPM", "Recovery key required"],
              ["Valorant (Win 11)", "Yes + Secure Boot", "fTPM/PTT", "Game will not launch if disabled"],
              ["Linux LUKS (TPM slot)", "Yes", "Will not unlock without TPM", "Keep a passphrase slot"],
              ["Linux (no TPM)", "No", "Usually fine", "TPM tools report errors"],
              ["Enterprise AMT/vPro", "No", "ME required", "Does not work if ME disabled"],
              ["BIOS update", "May change", "Updates ME/PSP firmware", "May reset settings"],
              ["Suspend/Resume", "On some systems", "fTPM/PSP sleep issues", "Check BIOS updates"]
            ]
          ),
          p(
            `Güncelleme yönetimi bu rehberin ayrılmaz parçasıdır: Intel ME/CSME ve AMD PSP güvenlik açıkları düzenli olarak yayımlanır ve BIOS güncellemeleri bu açıkları kapatır. me_cleaner ile temizlenmiş bir sistemde OEM BIOS güncellemesi ME bölgesini yeniden yazabilir; bu durumda temizleme işlemini yeni dump üzerinde tekrarlamanız gerekebilir. BIOS güncellemesi sonrası TPM ayarları sıfırlanabilir ve BitLocker kurtarma isteyebilir; bu nedenle güncelleme öncesi BitLocker'ı askıya alın ve LUKS TPM slotunun durumunu kontrol edin.`,
            `Update management is an inseparable part of this guide: Intel ME/CSME and AMD PSP security vulnerabilities are published regularly and BIOS updates close them. On a me_cleaner-cleaned system an OEM BIOS update can rewrite the ME region; you may need to repeat the cleaning on the new dump. After a BIOS update TPM settings may reset and BitLocker may request recovery; so suspend BitLocker before updating and check the state of LUKS TPM slots.`
          )
        ]
      ),
      section(
        "troubleshooting",
        "circle-help",
        "Sorun giderme: brick, TPM kaybı, BitLocker kurtarma ve boot döngüsü",
        "Troubleshooting: brick, TPM loss, BitLocker recovery and boot loops",
        [
          p(
            `Firmware veya TPM değişikliği sonrası sorun çıktığında panik yapmadan sırayla ilerleyin: gücü kesin, statik elektriği boşaltın, Clear CMOS deneyin, orijinal SPI yedeğini geri yükleyin ve canlı USB ile durumu inceleyin. Windows'ta BitLocker kurtarma ekranı gelirse kurtarma anahtarını girin; kurtarma anahtarı yoksa Microsoft hesabınızı veya kurumsal dizini kontrol edin. Linux'ta LUKS TPM slotu açılmıyorsa parola slotuyla açın ve systemd-cryptenroll ile slotu yeniden oluşturun.`,
            `When a problem occurs after a firmware or TPM change, proceed calmly in order: power off, discharge static, try Clear CMOS, restore the original SPI backup and inspect state with a live USB. If the BitLocker recovery screen appears on Windows enter the recovery key; if you do not have it, check your Microsoft account or corporate directory. If a Linux LUKS TPM slot does not unlock, open with the passphrase slot and recreate the slot with systemd-cryptenroll.`
          ),
          table(
            ["Belirti", "Olası neden", "Kurtarma"],
            ["Symptom", "Likely cause", "Recovery"],
            [
              ["Açılmıyor / siyah ekran", "Bozuk SPI imajı veya uyumsuz ME", "Harici programlayıcıyla orijinal yedeği yazın"],
              ["Boot döngüsü", "Boot Guard/BIOS uyumsuzluğu", "Yedek yazın, Clear CMOS, RAM'i tek modüle indirin"],
              ["BitLocker kurtarma", "TPM değişti/temizlendi", "Kurtarma anahtarını girin, sonra TPM'yi yeniden yapılandırın"],
              ["TPM görünmüyor", "BIOS'ta kapalı veya sürücü yok", "fTPM/PTT açın, dmesg/Get-Tpm kontrol"],
              ["Windows 11 uyumluluk hatası", "TPM 2.0 kapalı", "fTPM/PTT açın veya ayrık TPM"],
              ["Oyun açılmıyor (anti-cheat)", "TPM/Secure Boot kapalı", "BIOS'tan açın, oyunu doğrulayın"],
              ["MEI hatası / yüksek CPU", "Eksik ME sürücüsü veya bozuk ME", "Orijinal firmware'e dönün, sürücüyü güncelleyin"],
              ["LUKS açılmıyor", "PCR değişti", "Parola slotuyla açın, TPM slotunu yeniden ekleyin"],
              ["Sürekli BIOS sıfırlanıyor", "CMOS pil veya firmware uyumsuzluğu", "Pil değişimi, BIOS sürümü kontrolü"]
            ],
            [
              ["No display / black screen", "Corrupt SPI image or incompatible ME", "Write original backup with external programmer"],
              ["Boot loop", "Boot Guard/BIOS mismatch", "Restore backup, Clear CMOS, reduce to one RAM stick"],
              ["BitLocker recovery", "TPM changed/cleared", "Enter recovery key, then reconfigure TPM"],
              ["TPM not visible", "Disabled in BIOS or driver missing", "Enable fTPM/PTT, check dmesg/Get-Tpm"],
              ["Windows 11 compatibility error", "TPM 2.0 disabled", "Enable fTPM/PTT or use discrete TPM"],
              ["Game will not launch (anti-cheat)", "TPM/Secure Boot disabled", "Enable in BIOS, verify the game"],
              ["MEI error / high CPU", "Missing ME driver or corrupt ME", "Restore original firmware, update driver"],
              ["LUKS will not unlock", "PCR changed", "Open with passphrase, re-enrol TPM slot"],
              ["BIOS resets constantly", "CMOS battery or firmware mismatch", "Replace battery, check BIOS version"]
            ]
          ),
          code(
            "Kurtarma ve teşhis komutları",
            "Recovery and diagnostic commands",
            `# From a live Linux USB: check firmware and devices
sudo dmesg | grep -i -E 'tpm|mei|psp|error|fault' | tail -n 50
lspci -nn | grep -i -E 'mei|amd|vga|storage'
ls -l /dev/tpm* 2>/dev/null
# Restore original SPI backup with the external programmer
sudo flashrom -p ch341a_spi -w backup1.bin
sudo flashrom -p ch341a_spi -v backup1.bin
# Reset CMOS if the board supports a clear jumper or button (power off)
# Check TPM and Secure Boot from Windows recovery environment
tpm.msc
Confirm-SecureBootUEFI
# Check LUKS slots from a live USB
sudo cryptsetup luksDump /dev/nvme0n1p3 | grep -i -E 'tpm|keyslot'`,
            "Canlı USB'de kurulu sisteme dokunmadan firmware ve TPM durumunu inceleyebilirsiniz. Orijinal yedeği yazmak en güvenilir kurtarma yoludur; yazma sonrası flashrom -v ile doğrulama yapın. Clear CMOS bazı anakartlarda BIOS ayarlarını sıfırlar ancak ME bölgesini değiştirmez. BitLocker kurtarma anahtarı olmadan TPM temizliği yapmaktan kaçının; LUKS header yedeği varsa başlık geri yüklenebilir.",
            "From a live USB you can inspect firmware and TPM state without touching the installed system. Writing the original backup is the most reliable recovery path; verify with flashrom -v after writing. Clear CMOS resets BIOS settings on some boards but does not change the ME region. Avoid clearing the TPM without the BitLocker recovery key; if you have a LUKS header backup the header can be restored."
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
            ["Tehdit modelimi ve kapatmak istediğim bileşenleri netleştirdim", "I clarified my threat model and which components I want to disable"],
            ["Anakart modeli, BIOS sürümü ve Boot Guard durumunu belgeledim", "I documented the motherboard model, BIOS version and Boot Guard state"],
            ["BitLocker/LUKS kurtarma anahtarlarını yazdırdım ve doğruladım", "I wrote down and verified BitLocker/LUKS recovery keys"],
            ["Tam SPI yedeğini en az iki okumayla aldım ve hash'lerini karşılaştırdım", "I took a full SPI backup with at least two reads and compared hashes"],
            ["Harici programlayıcı ve uygun voltaj adaptörünü hazırladım", "I prepared an external programmer and the correct voltage adapter"],
            ["BIOS'ta AMT/vPro ve kullanılmayan ME özelliklerini kapattım", "I disabled AMT/vPro and unused ME features in BIOS"],
            ["TPM'yi kapatmadan önce Windows 11, BitLocker ve anti-cheat etkilerini değerlendirdim", "Before disabling TPM I evaluated Windows 11, BitLocker and anti-cheat effects"],
            ["ME için HAP bitini veya me_cleaner -S seçeneğini test imajı üzerinde doğruladım", "I verified the HAP bit or me_cleaner -S on a test image"],
            ["AMD sistemde fTPM/PSB etkilerini kontrol ettim, PSB'yi fuse etmedim", "On the AMD system I checked fTPM/PSB effects and did not fuse PSB"],
            ["LUKS TPM slotunu kaldırmadan önce parola ile açılabildiğini doğruladım", "Before removing the LUKS TPM slot I verified a passphrase unlocks it"],
            ["Değişiklik sonrası canlı USB ile ME/TPM durumunu doğruladım", "After the change I verified ME/TPM state with a live USB"],
            ["İlk açılışta ekran, ağ, uyku ve TPM işlevlerini test ettim", "On first boot I tested display, network, suspend and TPM functions"],
            ["Orijinal yedeği ve kurtarma prosedürünü erişilebilir bir yerde saklıyorum", "I keep the original backup and recovery procedure in an accessible place"],
            ["BIOS güncellemesi sonrası me_cleaner ve TPM ayarlarını yeniden kontrol edeceğim", "After BIOS updates I will recheck me_cleaner and TPM settings"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Intel Management Engine'in ne olduğunu ve HAP biti/coreboot ile nasıl devre dışı bırakılabileceğini anlatır; ikincisi Türkçe olarak TPM 2.0'ın ne olduğunu ve nasıl etkinleştirileceğini gösterir. Ek videolar İngilizce olarak AMD Platform Security Processor'ın teknik ayrıntılarını, Türkçe olarak Intel ME firmware güncellemesini inceler.`,
            `The two main videos cover the topic in two languages: the first explains what Intel Management Engine is and how it can be disabled with the HAP bit/coreboot in English; the second shows what TPM 2.0 is and how to enable it in Turkish. The extras examine the technical details of the AMD Platform Security Processor in English and Intel ME firmware updating in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "LzWy49LeI3U",
              "Intel Management Engine (ME) explained | disabling the potential backdoor",
              "Intel Management Engine (ME) explained | disabling the potential backdoor",
              "NovaCustom (İngilizce)",
              "NovaCustom (English)",
              "Intel ME'nin ne yaptığını ve HAP biti ile me_cleaner kullanılarak nasıl devre dışı bırakılabileceğini anlatır.",
              "Explains what Intel ME does and how it can be disabled using the HAP bit and me_cleaner."
            ),
            video(
              "eE623zHzVbg",
              "TPM 2.0 Nedir? Nereden Aktif Edilir?",
              "TPM 2.0 Nedir? Nereden Aktif Edilir?",
              "MINDFILE (Türkçe)",
              "MINDFILE (Turkish)",
              "TPM 2.0'ın ne işe yaradığını, nasıl kontrol edileceğini ve BIOS üzerinden nasıl etkinleştirileceğini Türkçe olarak gösterir.",
              "Shows in Turkish what TPM 2.0 does, how to check it and how to enable it through the BIOS."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak AMD Platform Security Processor'ın mimarisini ve açık kaynak emülasyon çalışmalarını teknik düzeyde anlatır; ikincisi Türkçe olarak Intel ME firmware güncellemesinin nasıl yapılacağını gösterir.`,
            `Two extras: the first explains the AMD Platform Security Processor architecture and open-source emulation work at a technical level in English; the second shows how to update Intel ME firmware in Turkish.`,
            [
              video(
                "KR8bPLj4nKE",
                "All You Ever Wanted to Know about the AMD Platform Security Processor and were Afraid to Emulate...",
                "All You Ever Wanted to Know about the AMD Platform Security Processor and were Afraid to Emulate...",
                "Black Hat (İngilizce)",
                "Black Hat (English)",
                "AMD PSP'nin mimarisini, önyükleme rolünü ve emülasyon araştırmalarını teknik bir sunumla ele alır.",
                "Covers the AMD PSP architecture, its boot role and emulation research in a technical presentation."
              ),
              video(
                "AMk4adMq9Nk",
                "Intel Management Engine Güncellemesi Nasıl Yapılır?",
                "Intel Management Engine Güncellemesi Nasıl Yapılır?",
                "Techolay (Türkçe)",
                "Techolay (Turkish)",
                "Intel ME firmware güncellemesinin nasıl yapılacağını ve mevcut sürümün nasıl kontrol edileceğini gösterir.",
                "Shows how to update Intel ME firmware and check the current version."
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
            `Aşağıdaki sekiz resmî kaynak Intel ME, AMD PSP, TPM 2.0, açık firmware, SPI programlama ve disk şifreleme konusunda birincil başvuru noktalarıdır. donanımınıza özel prosedürleri anakart kılavuzunuzla ve topluluk belgeleriyle doğrulayın; bu rehberdeki komutları üretim sisteminde çalıştırmadan önce yedek alın.`,
            `The eight official resources below are primary references for Intel ME, AMD PSP, TPM 2.0, open firmware, SPI programming and disk encryption. Verify hardware-specific procedures against your motherboard manual and community documentation; take a backup before running the commands in this guide on a production system.`
          ),
          links("", "", [
            ext("https://github.com/corna/me_cleaner", "me_cleaner", "Intel ME/TXE firmware'ini inceleyen ve HAP biti ile modül azaltma uygulayan açık kaynak araç.", "Open-source tool to inspect Intel ME/TXE firmware and apply the HAP bit and module reduction."),
            ext("https://coreboot.org/", "coreboot", "Açık kaynak firmware projesi, desteklenen anakartlar ve derleme belgeleri.", "Open-source firmware project, supported motherboards and build documentation."),
            ext("https://docs.dasharo.com/", "Dasharo Documentation", "coreboot tabanlı açık firmware, ME etkisizleştirme ve güvenlik özellikleri hakkında belgeler.", "Documentation on coreboot-based open firmware, ME neutralisation and security features."),
            ext("https://trustedcomputinggroup.org/resource/tpm-library-specification/", "TCG TPM 2.0 Library Specification", "TPM 2.0 komut kümesi, PCR'lar ve güvenlik modelinin resmî spesifikasyonu.", "Official specification of the TPM 2.0 command set, PCRs and security model."),
            ext("https://github.com/tpm2-software/tpm2-tools", "tpm2-tools", "TPM 2.0 cihazlarını yönetmek için komut satırı araçları ve belgeler.", "Command-line tools and documentation for managing TPM 2.0 devices."),
            ext("https://www.freedesktop.org/software/systemd/man/latest/systemd-cryptenroll.html", "systemd-cryptenroll", "LUKS2 birimlerine TPM2, FIDO2 ve parola slotu ekleme kılavuzu.", "Manual for enrolling TPM2, FIDO2 and password slots on LUKS2 volumes."),
            ext("https://github.com/chipsec/chipsec", "CHIPSEC", "Donanım, BIOS ve platform firmware güvenliğini denetlemek için açık kaynak çerçeve.", "Open-source framework for auditing hardware, BIOS and platform firmware security."),
            ext("https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/", "Microsoft BitLocker Documentation", "BitLocker, TPM, kurtarma anahtarları ve Windows güvenlik özellikleri hakkında resmî belgeler.", "Official documentation on BitLocker, TPM, recovery keys and Windows security features.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideFirmware]);
})();
