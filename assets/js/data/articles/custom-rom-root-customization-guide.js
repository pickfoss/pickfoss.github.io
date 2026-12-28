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

  function romLink(id, name, noteTr, noteEn) {
    return pageLink(
      "rominstall",
      id,
      name + " kurulum rehberi",
      name + " installation guide",
      noteTr,
      noteEn
    );
  }

  var rootGuide = {
    id: "custom-rom-root-customization-guide",
    category: "privacy-security",
    order: 23.5,
    icon: "terminal",
    tone: "plum",
    published: "2026-12-26",
    updated: "2026-12-26",
    readingTime: 80,
    level: L("İleri", "Advanced"),
    title: L(
      "Custom ROM ve Root ile Telefon Özelleştirme: Detaylı Rehber",
      "Customising Your Phone with Custom ROMs and Root: A Detailed Guide"
    ),
    summary: L(
      "Root'lu Android telefonlarda ileri seviye özelleştirme: Magisk, KernelSU ve APatch karşılaştırması, systemless modüller, LSPosed, Play Integrity ve root gizleme, sitedeki 16 ROM'un özelleştirme seçenekleri, performans, güvenlik, yedekleme ve sorun giderme.",
      "Advanced customisation on rooted Android phones: Magisk, KernelSU and APatch compared, systemless modules, LSPosed, Play Integrity and root hiding, customisation options for all 16 ROMs on the site, performance, security, backup and troubleshooting."
    ),
    highlights: L(
      [
        "Magisk, KernelSU ve APatch arasında bilinçli seçim",
        "Boot imajı yamalama, modül yönetimi ve LSPosed",
        "Play Integrity, bankacılık uygulamaları ve root gizleme",
        "16 ROM'un özelleştirme seçenekleri, performans ve güvenlik"
      ],
      [
        "An informed choice between Magisk, KernelSU and APatch",
        "Boot image patching, module management and LSPosed",
        "Play Integrity, banking apps and root hiding",
        "Customisation options for 16 ROMs, performance and security"
      ]
    ),
    tags: L(
      ["Android", "Root", "Magisk", "KernelSU", "APatch", "LSPosed", "Özelleştirme"],
      ["Android", "Root", "Magisk", "KernelSU", "APatch", "LSPosed", "Customisation"]
    ),
    sections: [
      section(
        "what-is-root",
        "circle-help",
        "Root nedir, ne değildir? Özelleştirme ve risk dengesi",
        "What is root and what is it not? The balance of customisation and risk",
        [
          p(
            "Önyükleyici kilidini açmak, özel ROM kurmak ve root atmak birbirinden farklı işlemlerdir. Özel ROM işletim sisteminin kendisini değiştirir; root ise çalışan sistemde en yüksek ayrıcalıklı kullanıcı (superuser) erişimi sağlar. Root'lu bir telefonda sistem dosyalarını değiştirebilir, uygulamalara ayrıcalık verebilir, çekirdek parametreleriyle oynayabilir ve sistemless modüller yükleyebilirsiniz. Karşılığında güvenlik yüzeyi genişler, bazı uygulamalar çalışmayı reddeder ve güncelleme süreci karmaşıklaşır.",
            "Unlocking the bootloader, installing a custom ROM and rooting are different operations. A custom ROM replaces the operating system itself; root grants the highest privileged user (superuser) access on the running system. On a rooted phone you can modify system files, grant privileges to apps, tune kernel parameters and load systemless modules. In return the attack surface grows, some apps refuse to run and the update process becomes more complex."
          ),
          p(
            "Root kararı bir tehdit modeli sorusudur: Telefonunuzda bankacılık, kurumsal e-posta veya kimlik doğrulama uygulamaları varsa root'un sağladığı özelleştirmeler bu risklere değer mi? Yalnızca reklam engelleme, yedekleme veya birkaç ince ayar istiyorsanız root gerektirmeyen çözümler (Shizuku, özel DNS, ROM'un kendi ayarları, F-Droid uygulamaları) çoğu zaman yeterlidir. Root'u yalnızca gerçekten ihtiyaç duyduğunuzda ve bilinçli bir geri dönüş planıyla kullanın.",
            "The root decision is a threat-model question: if your phone holds banking, enterprise email or identity apps, are the customisations root enables worth those risks? If you only want ad blocking, backups or a few tweaks, root-free options (Shizuku, private DNS, the ROM's own settings, F-Droid apps) are often enough. Use root only when you genuinely need it and with a deliberate rollback plan."
          ),
          callout(
            "warn",
            "Root bir güvenlik sınırını kaldırır",
            "Root removes a security boundary",
            "Root izni verdiğiniz her uygulama ve modül sistemin tamamına erişebilir. Güvenilmeyen modüller, rastgele Telegram gruplarından indirilen ZIP'ler veya kaynağı belirsiz uygulamalar cihazınızı ve hesaplarınızı ele geçirebilir. Modülleri yalnızca projenin resmi GitHub/GitLab deposundan kurun ve gereksiz modülleri kaldırın.",
            "Every app and module you grant root access can reach the entire system. Untrusted modules, ZIP files from random Telegram groups or apps of unknown origin can compromise your device and accounts. Install modules only from the project's official GitHub/GitLab repository and remove modules you do not need."
          ),
          links("Önce kurulumu tamamlayın", "Complete the installation first", [
            pageLink(
              "article",
              "custom-rom-installation-guide",
              "Detaylı Custom ROM kurma rehberi",
              "Detailed custom ROM installation guide",
              "Önyükleyici, recovery, sideload ve tüm ROM'lar için ortak kurulum akışı.",
              "Bootloader, recovery, sideload and the shared install flow across every ROM."
            ),
            pageLink(
              "article",
              "free-your-phone-android-guide",
              "Telefonunu özgürleştir rehberi",
              "Free your phone guide",
              "Root, Play Integrity ve bankacılık uygulamaları hakkında arka plan.",
              "Background on root, Play Integrity and banking apps."
            ),
            pageLink(
              "article",
              "privacy-and-security-guide",
              "Gizlilik ve güvenlik rehberi",
              "Privacy and security guide",
              "Tehdit modeli, izinler, ağ güvenliği ve hesap koruması.",
              "Threat modelling, permissions, network security and account protection."
            )
          ])
        ]
      ),
      section(
        "preparation",
        "shield-check",
        "Root öncesi hazırlık, yedek ve geri dönüş planı",
        "Preparation, backup and rollback plan before root",
        [
          p(
            "Root işlemi genellikle önyükleyicinin açık olmasını gerektirir; bu da verilerin silinmesi, garantinin etkilenmesi ve cihaz bütünlüğü uyarıları anlamına gelir. Root'tan önce kurduğunuz ROM'un tam sürümünü ve boot/init_boot imajını elinizde bulundurun. Güncelleme geldiğinde root'un kaybolmaması veya sorunsuz geri alınabilmesi için stok önyükleme imajının yedeği şarttır.",
            "Rooting usually requires an unlocked bootloader, which means data erasure, warranty implications and device integrity warnings. Before rooting, keep the exact version of the ROM you use and its boot/init_boot image. A backup of the stock boot image is essential so that updates do not silently remove root or leave you unable to restore."
          ),
          p(
            "Magisk veya KernelSU yamalı imajı yazmak veri bölümünü silmez, ancak yine de güncel bir yedek alın. Modül denemeleri sırasında açılış döngüsüne girmek yaygındır; hangi modülü en son eklediğinizi not etmek ve gerektiğinde modülleri devre dışı bırakabileceğiniz bir yöntemi bilmek kurtarma süresini kısaltır.",
            "Flashing a Magisk- or KernelSU-patched image does not erase the data partition, but take a current backup anyway. Boot loops are common while testing modules; noting which module you added last and knowing how to disable modules if needed shortens recovery time."
          ),
          checklist([
            ["Kurulu ROM sürümü, derleme numarası ve güvenlik yaması not edildi.", "Installed ROM version, build number and security patch were recorded."],
            ["ROM ZIP'i ve orijinal boot/init_boot imajı bilgisayarda yedeklendi.", "ROM ZIP and the original boot/init_boot image are backed up on the computer."],
            ["Fotoğraf, mesaj, 2FA ve uygulama verilerinin güncel yedeği alındı.", "A current backup of photos, messages, 2FA and app data was taken."],
            ["ADB/fastboot araçları, orijinal USB kablo ve %60 üzeri pil hazır.", "ADB/fastboot tools, original USB cable and battery above 60% are ready."],
            ["Hangi root çözümünü (Magisk, KernelSU veya APatch) neden seçtiğiniz netleşti.", "You have decided which root solution (Magisk, KernelSU or APatch) to use and why."],
            ["Banka/kimlik uygulamaları için rootsuz bir alternatif cihaz veya yöntem planlandı.", "A root-free alternative device or method is planned for banking/identity apps."]
          ]),
          callout(
            "tip",
            "Önce tek bir değişiklik yapın",
            "Make one change at a time",
            "Root'u kurduktan sonra önce 24 saat modülsüz kullanın; sistemin kararlı olduğundan emin olun. Ardından modülleri tek tek ekleyip her adımda yeniden başlatarak sorun çıkaran modülü kolayca bulun.",
            "After installing root, use the phone without modules for 24 hours first and confirm the system is stable. Then add modules one at a time and reboot after each so you can easily identify any problematic module."
          )
        ]
      ),
      section(
        "root-solutions",
        "layers",
        "Magisk, KernelSU ve APatch: hangisi kime uygun?",
        "Magisk, KernelSU and APatch: which one fits whom?",
        [
          p(
            "Android'de günümüzde üç yaygın root yaklaşımı vardır. Magisk önyükleme imajını yamalayarak systemless root sağlar ve en geniş modül ekosistemine sahiptir. KernelSU çekirdek içinde çalışır ve uyumlu bir çekirdek (genellikle GKI) gerektirir; bazı cihazlarda özel çekirdek derlemesi gerekir. APatch ise çekirdek imajını yamalayarak çekirdek seviyesinde ayrıcalık sunar ve hem Magisk hem KernelSU modüllerini desteklemeyi hedefler. Hangisinin cihazınızda desteklendiği ROM'a, çekirdeğe ve Android sürümüne bağlıdır.",
            "Three common root approaches exist on Android today. Magisk provides systemless root by patching the boot image and has the widest module ecosystem. KernelSU runs inside the kernel and requires a compatible kernel (usually GKI); some devices need a custom kernel build. APatch patches the kernel image to provide kernel-level privilege and aims to support both Magisk and KernelSU modules. Which one is supported on your device depends on the ROM, kernel and Android version."
          ),
          table(
            ["Çözüm", "Nasıl çalışır?", "Güçlü yanları", "Dikkat edilecekler"],
            ["Solution", "How it works", "Strengths", "Things to watch"],
            [
              ["Magisk", "boot/init_boot imajını yamalar (systemless).", "En yaygın; geniş modül ve dokümantasyon; DenyList ve Zygisk.", "Yamalı imaj her ROM güncellemesinde yeniden yüklenmeli; cihaz bazlı uyumluluk."],
              ["KernelSU", "Çekirdek içi (kernel-based) root; uyumlu GKI veya özel çekirdek ister.", "Daha düşük kullanıcı alanı izi; temiz modül yönetimi; bazı cihazlarda güçlü gizleme.", "Çekirdek desteği şart; her ROM/çekirdekte yok; Zygisk için ek modül gerekebilir."],
              ["APatch", "Çekirdek imajını (boot) KP ile yamalar.", "KernelSU benzeri yetenekler; Magisk modülleriyle kısmi uyumluluk.", "Daha yeni ve gelişen proje; cihaz/çekirdek uyumu ve modül uyumluluğu değişken."]
            ],
            [
              ["Magisk", "Patches boot/init_boot image (systemless).", "Most common; broad module support and docs; DenyList and Zygisk.", "Patched image must be re-flashed after ROM updates; device-specific compatibility."],
              ["KernelSU", "Kernel-based root; needs a compatible GKI or custom kernel.", "Lower userspace footprint; clean module management; strong hiding on some devices.", "Kernel support required; not on every ROM/kernel; may need extra Zygisk module."],
              ["APatch", "Patches the kernel image (boot) with KP.", "KernelSU-like capabilities; partial Magisk module compatibility.", "Newer evolving project; device/kernel and module compatibility varies."]
            ]
          ),
          callout(
            "info",
            "Cihazının desteklediğini doğrula",
            "Verify what your device supports",
            "GrapheneOS gibi güvenlik odaklı sistemlerde root önerilmez ve doğrulanmış önyükleme modelini zayıflatır. CalyxOS, /e/OS ve iodéOS gibi ROM'larda root resmi olarak desteklenmeyebilir. Kurduğun ROM'un kurulum rehberinde root ile ilgili uyarıları kontrol et.",
            "Root is discouraged on security-focused systems such as GrapheneOS and weakens the verified boot model. On ROMs such as CalyxOS, /e/OS and iodéOS root may not be officially supported. Check root-related warnings in your ROM's installation guide."
          )
        ]
      ),
      section(
        "magisk-installation",
        "terminal",
        "Magisk ile adım adım root: boot imajını yamalama",
        "Step-by-step root with Magisk: patching the boot image",
        [
          p(
            "Magisk'in modern yöntemi önyükleme imajını telefon içinde yamalamaktır. Önce ROM ZIP'inin veya resmi fabrika imajının içinden cihazına ait boot.img (bazı cihazlarda init_boot.img) dosyasını çıkarıp telefona kopyalarsın. Magisk uygulamasında Install > Select and Patch a File ile bu imajı yamalar, oluşan magisk_patched dosyasını fastboot ile etkin slota yazarsın. A/B cihazlarda yamalı imajı her iki slota yazmak güncelleme sonrası root'un kaybolmamasını sağlar.",
            "The modern Magisk method patches the boot image on the phone. First extract boot.img (or init_boot.img on some devices) for your device from the ROM ZIP or official factory image and copy it to the phone. In the Magisk app choose Install > Select and Patch a File, then flash the resulting magisk_patched file with fastboot to the active slot. On A/B devices flashing the patched image to both slots prevents root from disappearing after updates."
          ),
          code(
            "Yamalı önyükleme imajını fastboot ile yükleme",
            "Flashing the patched boot image with fastboot",
            "# Copy magisk_patched-*.img from the phone to the computer, then:\nadb devices\nadb reboot bootloader\nfastboot devices\n\n# Read the slot layout first; never guess\nfastboot getvar current-slot\n\n# Flash the patched boot image to the active slot\nfastboot flash boot magisk_patched.img\n\n# On A/B devices flash both slots when the ROM notes recommend it\n# fastboot flash boot_a magisk_patched.img\n# fastboot flash boot_b magisk_patched.img\n\n# Reboot and open Magisk to confirm installation\nfastboot reboot",
            "init_boot kullanan cihazlarda komut fastboot flash init_boot magisk_patched.img olur. Yanlış imajı yazmak cihazı açılmaz hale getirebilir; işlem öncesi orijinal boot imajını mutlaka saklayın.",
            "On devices using init_boot the command is fastboot flash init_boot magisk_patched.img. Flashing the wrong image can make the phone unbootable; always keep the original boot image before starting."
          ),
          code(
            "Root kurulumunu doğrulama",
            "Verifying the root installation",
            "# Reboot the phone, open Magisk and check 'Installed'\n# Then verify from a terminal on the computer\nadb shell su -c 'id'\n# Expected output includes uid=0(root)\n\n# Check the Magisk version from a root shell\nadb shell su -c 'magisk --version'",
            "Magisk uygulaması 'Installed' göstermiyorsa yanlış imaj yazılmış veya cihaz init_boot kullanıyor olabilir. Kurulumu doğrulamadan modül yüklemeyin.",
            "If the Magisk app does not show 'Installed', the wrong image may have been flashed or the device may use init_boot. Do not install modules before verifying root."
          ),
          callout(
            "warn",
            "OTA güncellemelerinde root kaybolur",
            "Root is lost on OTA updates",
            "Magisk kurulu bir cihazda OTA güncellemesi stok önyükleme imajının üzerine yazar. Güncellemeden önce Magisk uygulamasındaki Restore Images seçeneğiyle orijinal imajı geri yükleyip güncellemeyi uygulamak, ardından boş slota yeniden Magisk yamalamak gerekir. Adımları Magisk belgelerindeki OTA akışından doğrulayın.",
            "An OTA update on a rooted device overwrites the stock boot image. Before updating, restore the original image with the Restore Images option in the Magisk app, install the update, then re-patch the inactive slot. Verify the steps in the Magisk documentation's OTA flow."
          )
        ]
      ),
      section(
        "kernelsu-apatch",
        "cpu",
        "KernelSU ve APatch: çekirdek tabanlı root",
        "KernelSU and APatch: kernel-based root",
        [
          p(
            "KernelSU, root yetkisini kullanıcı alanındaki bir yamadan ziyade çekirdek içindeki bir sürücüyle yönetir. Bu nedenle çekirdeğin KernelSU desteğiyle derlenmiş olması veya cihazına uygun resmi bir KernelSU çekirdeğinin kurulması gerekir. GKI (Generic Kernel Image) kullanan cihazlarda uyumlu çekirdek imajı indirilip fastboot ile yüklenebilir; bazı cihazlarda ise ROM'un çekirdeği zaten destekliyordur. Kurulumdan sonra KernelSU Manager uygulamasıyla root izinleri ve modüller yönetilir.",
            "KernelSU manages root privilege through a driver inside the kernel rather than a userspace patch. The kernel must therefore be built with KernelSU support or an official KernelSU kernel for your device must be installed. On devices using GKI (Generic Kernel Image), a compatible kernel image can be downloaded and flashed with fastboot; on some devices the ROM kernel already supports it. After installation, the KernelSU Manager app manages root permissions and modules."
          ),
          p(
            "APatch, çekirdek imajını KP (KernelPatch) ile yamalayarak benzer bir yetenek sunar ve Magisk modüllerini de yüklemeyi hedefler. Her iki çözümde de cihazına uygun imajı resmi sürüm sayfasından indirmek ve cihazın çekirdek sürümünü doğrulamak zorunludur. Yanlış çekirdek imajı cihazı açılmaz hale getirebilir; bu nedenle orijinal boot/çekirdek imajının yedeği olmadan bu adımlara başlamayın.",
            "APatch offers similar capabilities by patching the kernel image with KP (KernelPatch) and aims to load Magisk modules as well. With both solutions you must download the image for your exact device from the official release page and verify your kernel version. A wrong kernel image can make the device unbootable, so do not start these steps without a backup of the original boot/kernel image."
          ),
          code(
            "Cihazın çekirdek sürümünü ve mimarisini doğrulama",
            "Verifying device kernel version and architecture",
            "# Kernel version and ABI\nadb shell uname -a\nadb shell uname -r\nadb shell getprop ro.product.cpu.abi\n\n# Android version and security patch level\nadb shell getprop ro.build.version.release\nadb shell getprop ro.build.version.security_patch\n\n# Backup the current boot image before flashing anything\n# (use the official ROM/factory image for your exact build)",
            "KernelSU ve APatch sürümleri belirli çekirdek aralıklarını destekler; indirdiğin imajın cihazının çekirdek sürümüyle eşleştiğini resmi sürüm notlarından doğrula.",
            "KernelSU and APatch releases support specific kernel ranges; verify from the official release notes that the image you download matches your device's kernel version."
          ),
          callout(
            "info",
            "KernelSU mu Magisk mi?",
            "KernelSU or Magisk?",
            "Cihazının ROM'u için resmi KernelSU çekirdeği varsa ve Zygisk tabanlı modüllere ihtiyacın yoksa KernelSU daha temiz bir yapı sunabilir. En geniş modül uyumluluğu ve dokümantasyon için Magisk hâlâ en güvenli başlangıçtır. APatch'i yalnızca resmi destek ve yeterli topluluk geri bildirimi varsa dene.",
            "If an official KernelSU kernel exists for your ROM and you do not need Zygisk-based modules, KernelSU may offer a cleaner setup. For the widest module compatibility and documentation, Magisk remains the safest starting point. Try APatch only when there is official support and enough community feedback."
          )
        ]
      ),
      section(
        "root-hiding",
        "lock",
        "Root gizleme, Play Integrity ve bankacılık uygulamaları",
        "Root hiding, Play Integrity and banking apps",
        [
          p(
            "Root'lu cihazlarda bankacılık, ödeme, kurumsal ve DRM uygulamaları Google Play Integrity API'sini veya kendi tespit yöntemlerini kullanarak cihazın bütünlüğünü sorgular. Açık önyükleyici, yamalı çekirdek veya root izinleri bu kontrolleri başarısız kılabilir. Magisk'te Zygisk ve DenyList, KernelSU'da ise uygulama bazlı root gizleme ve ek modüller bu tespiti zorlaştırmak için kullanılır; ancak hiçbir yöntem kalıcı olarak garantili değildir ve uygulama güncellemeleriyle bozulabilir.",
            "On rooted phones banking, payment, enterprise and DRM apps query device integrity via the Google Play Integrity API or their own detection methods. An unlocked bootloader, patched kernel or root permissions can fail these checks. Zygisk and DenyList on Magisk, and per-app root hiding plus extra modules on KernelSU, are used to make detection harder; however no method is permanently guaranteed and app updates can break it."
          ),
          table(
            ["Kontrol / belirti", "Neyi tespit eder?", "Pratik yaklaşım"],
            ["Check / symptom", "What it detects", "Practical approach"],
            [
              ["BASIC integrity", "Temel sistem bütünlüğü ve root izinleri.", "DenyList/Zygisk ile bankacılık uygulamasını root'tan gizle; gerekirse Play Integrity Fix modülünü resmi deposundan değerlendir."],
              ["DEVICE integrity", "Önyükleyici durumu ve doğrulanmış önyükleme.", "Kilit açıkken genellikle başarısız; root gizleme tek başına yetmez."],
              ["STRONG integrity", "Donanım destekli anahtar kanıtı ve imzalı sistem.", "Kilit açık cihazlarda çoğu zaman mümkün değil; garanti beklemeyin."],
              ["Uygulama kendi tespiti", "Root dosyaları, Magisk izleri, modüller, geliştirici ayarları.", "Yalnızca gereken uygulamalara root izni ver; gereksiz modülleri kaldır; uygulamayı DenyList'e ekle."],
              ["Play Store 'Device is not certified'", "Cihaz sertifikası / GSF kimliği.", "ROM'un GApps sürümünü kullan; ROM notlarında belirtilen kayıt adımlarını izle."]
            ],
            [
              ["BASIC integrity", "Basic system integrity and root permissions.", "Hide the banking app from root with DenyList/Zygisk; if needed evaluate a Play Integrity Fix module from its official repository."],
              ["DEVICE integrity", "Bootloader state and verified boot.", "Usually fails while unlocked; root hiding alone is not enough."],
              ["STRONG integrity", "Hardware-backed key attestation and signed system.", "Often impossible on unlocked devices; do not expect it."],
              ["App-specific detection", "Root files, Magisk traces, modules, developer settings.", "Grant root only to apps that need it; remove unused modules; add the app to DenyList."],
              ["Play Store 'Device is not certified'", "Device certification / GSF ID.", "Use the ROM's GApps build; follow registration steps in the ROM notes."]
            ]
          ),
          code(
            "Root ortamını ve gizleme durumunu kontrol etme",
            "Checking root environment and hiding status",
            "# Confirm which root manager is active\nadb shell su -c 'magisk --version'\n\n# List installed Magisk modules (when su is available)\nadb shell su -c 'ls /data/adb/modules'\n\n# Check whether Zygisk is enabled in the Magisk app settings\n# Enable DenyList and add only the apps that must not see root",
            "Play Integrity Fix gibi modüller Google'ın anahtarlarına ve sürekli değişen imza kurallarına bağlıdır; geliştirici depotsuz sürümleri kullanmayın. Bankacılık ve ödeme için kritikse root'lu cihazı ana cihaz yapmamak en güvenli yoldur.",
            "Modules such as Play Integrity Fix depend on Google keys and constantly changing attestation rules; avoid builds without a developer repository. If banking and payments are critical, keeping the rooted phone as your main device is not the safest option."
          ),
          callout(
            "warn",
            "Güvenlik açıklarını 'geçmek' için sahte kimlik kullanmayın",
            "Do not use fake identities to 'pass' security checks",
            "Play Integrity'yi aşmak için kullanılan bazı modüller cihaz kimliği veya anahtar taklidi yapar ve hesap kısıtlamasına yol açabilir. Bankacılık uygulamalarının kullanım şartlarını ihlal etmeyin; mümkünse hassas işlemleri rootsuz bir cihazda veya resmi web kanallarında yapın.",
            "Some modules used to bypass Play Integrity spoof device identities or keys and can lead to account restrictions. Do not violate banking app terms of service; where possible perform sensitive operations on a root-free device or through official web channels."
          )
        ]
      ),
      section(
        "modules",
        "package",
        "Systemless modüller, LSPosed ve modül hijyeni",
        "Systemless modules, LSPosed and module hygiene",
        [
          p(
            "Modüller root çerçevesinin en güçlü ve en riskli parçasıdır. Magisk modülleri sistem dosyalarını değiştirmeden ekleme yapar; bir modülü kaldırdığınızda değişiklikler büyük ölçüde geri alınır. LSPosed ise Zygisk üzerinden çalışan bir Xposed çerçevesidir ve uygulamaların davranışını kanca (hook) ile değiştiren modüller çalıştırır. KernelSU'da modül desteği vardır; Zygisk tabanlı modüller için ZygiskNext gibi ek bir uyumluluk modülü gerekebilir. Her modül sistemin tamamına erişebileceği için kaynağı doğrulanmamış hiçbir ZIP'i yüklemeyin.",
            "Modules are the most powerful and riskiest part of a root framework. Magisk modules overlay changes without modifying system files; removing a module largely reverts its changes. LSPosed is an Xposed framework running through Zygisk that runs modules hooking app behaviour. KernelSU supports modules; Zygisk-based modules may need an extra compatibility module such as ZygiskNext. Because every module can access the whole system, never install a ZIP whose source you cannot verify."
          ),
          table(
            ["Modül / araç", "Ne işe yarar?", "Kaynak / not"],
            ["Module / tool", "What it does", "Source / note"],
            [
              ["Play Integrity Fix", "Play Integrity kontrolü için temel/cihaz bütünlüğü düzeltmeleri sunar.", "Resmi GitHub deposundan indir; sık güncellenir, kırılabilir."],
              ["LSPosed", "Zygisk üzerinden Xposed modüllerini çalıştırır.", "Resmi GitHub deposu (LSPosed/LSPosed); Android sürümüyle uyumluluğu kontrol et."],
              ["Shamiko / root gizleme", "DenyList dışında ek root gizleme katmanı sağlar.", "Yalnızca resmi depo; bankacılık tespitini tamamen engellemez."],
              ["Systemless hosts", "Reklam engelleme için hosts dosyasını sistemless günceller.", "AdAway gibi açık kaynak uygulamalarla birlikte kullanılır."],
              ["AccA / pil koruma", "Pil şarjını belirli aralıkta tutmaya yardımcı olur.", "Cihaz ve çekirdek desteğini kontrol et."],
              ["ZygiskNext / uyumluluk", "KernelSU/APatch altında Zygisk modüllerini çalıştırmak için.", "Resmi deposundan; yalnızca gerekiyorsa kur."]
            ],
            [
              ["Play Integrity Fix", "Provides basic/device integrity fixes for Play Integrity checks.", "Install from the official GitHub repository; updates frequently and can break."],
              ["LSPosed", "Runs Xposed modules through Zygisk.", "Official GitHub repository (LSPosed/LSPosed); check Android version compatibility."],
              ["Shamiko / root hiding", "Adds an extra root hiding layer beyond DenyList.", "Official repo only; does not fully defeat banking detection."],
              ["Systemless hosts", "Updates the hosts file systemlessly for ad blocking.", "Used with open-source apps such as AdAway."],
              ["AccA / battery care", "Helps keep charging within a set range.", "Check device and kernel support."],
              ["ZygiskNext / compatibility", "Runs Zygisk modules under KernelSU/APatch.", "From its official repository; install only if needed."]
            ]
          ),
          code(
            "Modül listesini inceleme ve bir modülü devre dışı bırakma",
            "Listing modules and disabling a module",
            "# List installed module folders (requires root)\nadb shell su -c 'ls /data/adb/modules'\n\n# A module folder can contain a disable flag to turn it off safely\n# adb shell su -c 'touch /data/adb/modules/<module-id>/disable'\n\n# Reboot to apply the change\nadb reboot",
            "Modül kaynaklı açılış döngüsünde telefonu kurtarmak için modülleri devre dışı bırakmak gerekir. Dosya yolları ve komutlar Magisk sürümüne göre değişebilir; önce resmi belgeyi okuyun.",
            "Disabling modules is needed to recover from a module-caused boot loop. File paths and commands may vary by Magisk version; read the official documentation first."
          ),
          callout(
            "warn",
            "Modül hijyeni",
            "Module hygiene",
            "Aynı anda onlarca modül kurmak çakışmalara, pil tüketimine ve gizlilik sızıntılarına yol açar. Her modül için neden gerekli olduğunu yaz; kullanmadığın modülleri kaldır. Özellikle 'root gizleme', 'hızlandırma' veya 'pil iyileştirme' vaat eden kaynağı belirsiz modüllerden kaçın.",
            "Installing dozens of modules at once causes conflicts, battery drain and privacy leaks. Write down why each module is needed and remove unused ones. In particular, avoid untrusted modules promising 'root hiding', 'speed boosts' or 'battery improvements'."
          )
        ]
      ),
      section(
        "rom-customisation",
        "palette",
        "Sitedeki 16 ROM'da özelleştirme seçenekleri ve root notları",
        "Customisation options and root notes across all 16 ROMs on the site",
        [
          p(
            "Root'a başlamadan önce ROM'un kendi ayarlarında nelerin zaten mümkün olduğunu görmek çoğu zaman daha güvenlidir. Aşağıdaki tablo her ROM'un öne çıkan özelleştirme alanını ve root ile ilgili temel notunu özetler. Ayrıntılı kurulum, GApps/vanilla seçimi ve sorun giderme için her ROM'un kendi kurulum rehberini kullan.",
            "Before starting with root, check what is already possible in the ROM's own settings, which is often safer. The table below summarises each ROM's main customisation area and a basic root note. Use each ROM's dedicated installation guide for detailed setup, GApps/vanilla choice and troubleshooting."
          ),
          table(
            ["ROM", "Öne çıkan özelleştirme", "Root / modül notu"],
            ["ROM", "Main customisation", "Root / module note"],
            [
              ["LineageOS", "Sade AOSP deneyimi, tema ve arayüz ayarları, haftalık/aylık güncellemeler.", "Magisk yamalı boot imajı yaygındır; vanilla olduğu için modül seçimine dikkat."],
              ["GrapheneOS", "Minimal ayarlar; gizlilik ve güvenlik odaklı varsayılanlar.", "Root önerilmez; doğrulanmış önyükleme ve yeniden kilitli önyükleyici modelini zayıflatır."],
              ["CalyxOS", "microG tercihi, gizlilik göstergeleri ve sade arayüz.", "Resmi root desteği yok; çoğu cihazda önyükleyici açık kalır."],
              ["/e/OS", "microG, App Lounge, gizlilik göstergeleri ve izleyici engelleme.", "Root resmi olarak desteklenmez; günlük kullanım için önerilmez."],
              ["PixelOS", "Pixel launcher, Material You, Pixel kamera özellikleri.", "Magisk ile köklenebilir; OTA sonrası yamalı önyükleme imajı yeniden gerekir."],
              ["crDroid", "Durum çubuğu, hızlı ayarlar, kilit ekranı, jestler ve performans profilleri.", "Magisk/KernelSU modülleri yaygın; özelleştirme ayarları çakışmasın diye az modül kullan."],
              ["Evolution X", "Evolver menüsü: saat, pil, bildirim, tema, oyun ayarları.", "Temiz kurulum sonrası root; OTA öncesi stok imajı geri yükle."],
              ["DerpFest", "Pixel deneyimi + ek özelleştirmeler ve oyun araçları.", "Modül uyumluluğu ROM sürümüne bağlı; önce güncel sürümü kontrol et."],
              ["Project Elixir", "Elixir ayarları: tema, saat, bildirim, hareket.", "Root mümkün; firmware ve ROM sürümüyle uyumlu boot imajı kullan."],
              ["AlphaDroid", "Material You, renk paleti ve tema seçenekleri.", "GApps/vanilla varyantına göre root adımları değişir; doğru boot imajını al."],
              ["RisingOS Revived", "Yoğun arayüz ayarları, animasyonlar ve oyun araçları.", "Modüller kararsızlığı artırabilir; tek tek ekle ve güvenli modu bil."],
              ["VoltageOS", "Sade Pixel benzeri özellikler ve gizlilik/güvenlik yamaları.", "Vanilla; root gizleme ihtiyacı GApps yoksa daha az, bankacılık yine de riskli."],
              ["Nameless AOSP", "Pixel arayüzü ve OnePlus kamera desteği (arşiv).", "Eski Android 14 tabanı; modern root modülleri uyumsuz olabilir."],
              ["Infinity-X", "Tema motoru, oyun ayarları ve geniş özelleştirme.", "Modül eklemeden önce ROM'un kendi oyun/tema ayarlarını dene."],
              ["OmniROM", "Sade AOSP ve temel özelleştirmeler.", "Hafif yapı; gereksiz modüllerden kaçın, güncelleme temposunu takip et."],
              ["iodéOS", "Yerleşik reklam/izleyici engelleyici ve gizlilik ayarları.", "Root resmi olarak desteklenmez; engelleyiciyi bozacak modüllerden kaçın."]
            ],
            [
              ["LineageOS", "Minimal AOSP experience, theme and interface settings, weekly/monthly updates.", "Magisk-patched boot image is common; be careful with module choice on vanilla."],
              ["GrapheneOS", "Minimal settings; privacy and security focused defaults.", "Root is discouraged; weakens verified boot and re-locked bootloader model."],
              ["CalyxOS", "microG choice, privacy indicators and a clean interface.", "No official root support; bootloader stays unlocked on most devices."],
              ["/e/OS", "microG, App Lounge, privacy indicators and tracker blocking.", "Root is not officially supported; not recommended for daily use."],
              ["PixelOS", "Pixel launcher, Material You, Pixel camera features.", "Can be rooted with Magisk; patched boot image is needed again after OTA."],
              ["crDroid", "Status bar, quick settings, lock screen, gestures and performance profiles.", "Magisk/KernelSU modules are common; use few modules to avoid settings conflicts."],
              ["Evolution X", "Evolver menu: clock, battery, notifications, theme, gaming settings.", "Root after a clean install; restore stock image before OTA."],
              ["DerpFest", "Pixel experience plus extra customisations and gaming tools.", "Module compatibility depends on ROM version; check the current build first."],
              ["Project Elixir", "Elixir settings: theme, clock, notification, gestures.", "Root is possible; use a boot image matching firmware and ROM version."],
              ["AlphaDroid", "Material You, colour palette and theme options.", "Root steps differ by GApps/vanilla variant; get the right boot image."],
              ["RisingOS Revived", "Heavy interface settings, animations and gaming tools.", "Modules may increase instability; add one at a time and know safe mode."],
              ["VoltageOS", "Clean Pixel-like features and privacy/security patches.", "Vanilla; less need for root hiding without GApps, but banking is still at risk."],
              ["Nameless AOSP", "Pixel interface and OnePlus camera support (archived).", "Old Android 14 base; modern root modules may be incompatible."],
              ["Infinity-X", "Theme engine, gaming settings and broad customisation.", "Try the ROM's own gaming/theme settings before adding modules."],
              ["OmniROM", "Minimal AOSP and basic customisations.", "Lightweight base; avoid unnecessary modules and track update cadence."],
              ["iodéOS", "Built-in ad/tracker blocker and privacy settings.", "Root is not officially supported; avoid modules that break the blocker."]
            ]
          ),
          p(
            "Özelleştirmenin büyük kısmı root olmadan ROM ayarlarından yapılabilir: crDroid, Evolution X, RisingOS, Project Elixir, AlphaDroid ve Infinity-X'te arayüz, renk, animasyon ve oyun seçenekleri zaten geniştir. Root'u daha çok sistem seviyesinde konfor (reklam engelleme, yedekleme, otomasyon, tema kancaları) için düşünün. GrapheneOS gibi güvenlik odaklı ROM'larda ise özelleştirme ihtiyacını ROM dışına taşımadan, modül eklemeden çözmek daha sağlıklıdır.",
            "Most customisation is available in ROM settings without root: crDroid, Evolution X, RisingOS, Project Elixir, AlphaDroid and Infinity-X already offer broad interface, colour, animation and gaming options. Think of root for system-level conveniences (ad blocking, backups, automation, theme hooks). On security-focused ROMs such as GrapheneOS it is healthier to satisfy customisation needs without adding modules outside the ROM."
          ),
          links("ROM kurulum rehberleri", "ROM installation guides", [
            romLink("lineageos", "LineageOS", "Lineage Recovery ve sideload adımları.", "Lineage Recovery and sideload steps."),
            romLink("grapheneos", "GrapheneOS", "Web yükleyici, sandboxed Play ve yeniden kilitleme.", "Web installer, sandboxed Play and re-locking."),
            romLink("calyxos", "CalyxOS", "device-flasher, microG ve OTA.", "device-flasher, microG and OTA."),
            romLink("eos", "/e/OS", "Easy Installer, microG ve App Lounge.", "Easy Installer, microG and App Lounge."),
            romLink("pixelos", "PixelOS", "Recovery, firmware ve Pixel özellikleri.", "Recovery, firmware and Pixel features."),
            romLink("crdroid", "crDroid", "Varyant seçimi ve özelleştirme ayarları.", "Variant choice and customisation settings."),
            romLink("evolutionx", "Evolution X", "Temiz kurulum ve Evolver menüsü.", "Clean install and Evolver menu."),
            romLink("derpfest", "DerpFest", "Cihaz varyantı ve Pixel özellikleri.", "Device variant and Pixel features."),
            romLink("projectelixir", "Project Elixir", "Firmware, recovery ve Elixir ayarları.", "Firmware, recovery and Elixir settings."),
            romLink("alphadroid", "AlphaDroid", "GApps/vanilla varyantı ve Material You.", "GApps/vanilla variant and Material You."),
            romLink("risingos", "RisingOS Revived", "Stabilite notları ve oyun araçları.", "Stability notes and gaming tools."),
            romLink("voltageos", "VoltageOS", "Google'sız kurulum ve SourceForge derlemesi.", "De-Googled install and SourceForge build."),
            romLink("nameless", "Nameless AOSP", "Arşiv derlemesi ve risk uyarıları.", "Archived build and risk warnings."),
            romLink("infinityx", "Infinity-X", "Tema motoru, varyant ve oyun ayarları.", "Theme engine, variant and gaming settings."),
            romLink("omnirom", "OmniROM", "Vanilla kurulum ve güncelleme uyarısı.", "Vanilla install and update warning."),
            romLink("iodeos", "iodéOS", "Engelleyici ve gizlilik ayarları.", "Blocker and privacy settings.")
          ])
        ]
      ),
      section(
        "system-tools",
        "layout-dashboard",
        "Root'lu telefon için açık kaynak araçlar ve otomasyon",
        "Open-source tools and automation for a rooted phone",
        [
          p(
            "Root'lu bir telefonu verimli kullanmanın yolu mümkün olduğunca az sayıda güvenilir araç kullanmaktır. F-Droid ve resmi GitHub depoları açık kaynak uygulamalar için güvenli kaynaklardır. Aşağıdaki tablo yaygın ihtiyaçları açık kaynak araçlarla eşleştirir; her aracın kendi izin ve güvenlik modelini okumadan kurmayın.",
            "The way to use a rooted phone effectively is to rely on as few trusted tools as possible. F-Droid and official GitHub repositories are safer sources for open-source apps. The table below maps common needs to open-source tools; read each tool's permission and security model before installing."
          ),
          table(
            ["İhtiyaç", "Açık kaynak araç / yöntem", "Not"],
            ["Need", "Open-source tool / method", "Note"],
            [
              ["Terminal ve komut satırı", "Termux (F-Droid veya GitHub)", "Root komutlarını dikkatle çalıştır; kaynağı doğrulanmamış komut dosyalarını çalıştırma."],
              ["Uygulama ve izin yönetimi", "App Manager, Shizuku", "Shizuku ADB veya root ile ayrıcalıklı API erişimi sağlar; root gerektirmeyen çözümler için idealdir."],
              ["Reklam ve izleyici engelleme", "AdAway, RethinkDNS", "Systemless hosts modülü veya yerel VPN ile çalışır; bankacılık uygulamalarını etkilemediğini test et."],
              ["Yedekleme", "Neo Backup, Seedvault (ROM desteğine bağlı)", "Uygulama verilerini yedekler; yedeği şifreli sakla."],
              ["Uygulama güncellemeleri", "Obtainium, F-Droid, Aurora Store", "Yalnızca resmi kaynaklardan güncelleme takibi yap."],
              ["Sistem bilgisi ve süreçler", "Termux + top/htop, Sysinfo uygulamaları", "Gereksiz arka plan servislerini tespit et."]
            ],
            [
              ["Terminal and command line", "Termux (F-Droid or GitHub)", "Run root commands carefully; never execute scripts of unknown origin."],
              ["App and permission management", "App Manager, Shizuku", "Shizuku grants privileged API access via ADB or root; ideal for root-free workflows."],
              ["Ad and tracker blocking", "AdAway, RethinkDNS", "Works via systemless hosts or local VPN; test that banking apps are unaffected."],
              ["Backup", "Neo Backup, Seedvault (ROM-dependent)", "Backs up app data; store the backup encrypted."],
              ["App updates", "Obtainium, F-Droid, Aurora Store", "Track updates only from official sources."],
              ["System info and processes", "Termux + top/htop, Sysinfo apps", "Identify unnecessary background services."]
            ]
          ),
          code(
            "Termux ile temel sistem kontrolü",
            "Basic system inspection with Termux",
            "# On the phone inside Termux (root prompt is granted by the root manager)\nsu -c 'id'\nsu -c 'df -h'\nsu -c 'ps -A | head -40'\n\n# List active wake locks and battery-related info via Android tools\nadb shell dumpsys batterystats | head -60",
            "Termux'a root izni verirken yalnızca güvendiğin komutları çalıştır. İnternetten kopyalanan 'hızlandırma' veya 'pil' betikleri sistem dosyalarını değiştirebilir.",
            "Only run commands you trust when granting root to Termux. 'Speed' or 'battery' scripts copied from the internet can modify system files."
          ),
          callout(
            "tip",
            "Shizuku ile rootsuz çözümleri deneyin",
            "Try root-free options with Shizuku",
            "Sadece izin yönetimi, uygulama devre dışı bırakma veya ADB tabanlı bazı araçlar için root gerekmez; Shizuku bilgisayardan ADB ile başlatılarak bu yetenekleri rootsuz sunabilir. Önce bu yolu denemek cihazınızın güvenlik bütünlüğünü korur.",
            "Some tools for permission management, disabling apps or ADB-based automation do not need root; Shizuku started via ADB from a computer can provide these capabilities without root. Trying this path first preserves your device's security integrity."
          )
        ]
      ),
      section(
        "performance-battery",
        "zap",
        "Performans ve pil: ayarlar, profiller ve çekirdek ince ayarları",
        "Performance and battery: settings, profiles and kernel tuning",
        [
          p(
            "Root'lu cihazlarda performans ve pil süresini iyileştirmek için önce ROM'un kendi ayarlarını kullanın: crDroid ve Evolution X performans profilleri, RisingOS ve Infinity-X oyun araçları, Android'in pil tasarrufu ve uygulama uyku ayarları. Çekirdek yöneticileriyle hız aşırtma (overclock), CPU governor veya grafik ayarlarını değiştirmek ısı ve kararsızlık riskini artırır; özellikle günlük kullanılan cihazda küçük adımlarla ilerleyin.",
            "To improve performance and battery life on a rooted phone, start with the ROM's own settings: performance profiles in crDroid and Evolution X, gaming tools in RisingOS and Infinity-X, and Android's battery saver and app standby settings. Changing overclocking, CPU governors or GPU settings through kernel managers increases heat and instability risk; proceed in small steps, especially on a daily device."
          ),
          table(
            ["Amaç", "Güvenli yaklaşım", "Riskli / kaçınılması gereken"],
            ["Goal", "Safer approach", "Risky / avoid"],
            [
              ["Daha uzun pil ömrü", "Uygulama uyku ayarları, gereksiz servisleri kapatma, düşük güç modu.", "Agresif governor değişiklikleri, bilinmeyen 'pil sihri' modülleri."],
              ["Oyun performansı", "ROM'un oyun modu, dokunma hassasiyeti ve animasyon ölçeği ayarları.", "Kalıcı hız aşırtma, voltaj değişiklikleri, kaynağı belirsiz tweak modülleri."],
              ["Isı kontrolü", "Şarj sırasında oyun oynamamak, kılıfı çıkarmak, çekirdek termal profilleri.", "Termal korumayı devre dışı bırakan modüller."],
              ["Depolama alanı", "Uygulama önbelleğini temizleme, yedek alıp eski dosyaları silme.", "Sistem bölümlerine rastgele dosya yazan betikler."]
            ],
            [
              ["Longer battery life", "App standby settings, disabling unused services, power saving mode.", "Aggressive governor changes, unknown 'battery magic' modules."],
              ["Gaming performance", "ROM gaming mode, touch sensitivity and animation scale settings.", "Permanent overclocking, voltage changes, untrusted tweak modules."],
              ["Thermal control", "Avoid gaming while charging, remove the case, kernel thermal profiles.", "Modules that disable thermal protection."],
              ["Storage space", "Clear app caches, back up and delete old files.", "Scripts that write random files to system partitions."]
            ]
          ),
          callout(
            "warn",
            "Kararlılık önce gelir",
            "Stability comes first",
            "Herhangi bir performans ayarı telefonu kararsız hale getiriyorsa hemen geri alın. Günlük kullanılan cihazda 'en hızlı' ayarlar yerine kararlı ve öngörülebilir ayarları tercih edin. Çekirdek değiştirdiyseniz orijinal boot imajını saklayın.",
            "Revert any performance setting that makes the phone unstable immediately. On a daily device prefer stable and predictable settings over the 'fastest' ones. If you changed the kernel, keep the original boot image."
          )
        ]
      ),
      section(
        "privacy-security",
        "shield-check",
        "Root'lu cihazı sertleştirme ve güvenlik dengesi",
        "Hardening a rooted phone and the security balance",
        [
          p(
            "Root'lu bir telefon otomatik olarak daha az güvenli değildir; ancak saldırı yüzeyi daha geniştir. Güvenliği korumak için modül sayısını sınırlayın, her uygulamaya root izni vermeyin, root yöneticisinde izinleri düzenli gözden geçirin ve ROM güncellemelerini geciktirmeyin. Bankacılık, kurumsal e-posta ve kimlik doğrulama uygulamaları gibi hassas uygulamalarda root'u mümkünse hiç etkinleştirmeyin veya bu işlemleri rootsuz bir cihazda yapın.",
            "A rooted phone is not automatically less secure, but the attack surface is wider. To keep security, limit the number of modules, do not grant root to every app, review permissions in the root manager regularly and do not delay ROM updates. For sensitive apps such as banking, enterprise email and identity, avoid enabling root for them where possible or perform those operations on a root-free device."
          ),
          checklist([
            ["Root izni yalnızca gerçekten ihtiyaç duyan uygulamalara verildi.", "Root access is granted only to apps that genuinely need it."],
            ["Tüm modüller resmi kaynaklardan kuruldu ve güncel.", "All modules are installed from official sources and kept up to date."],
            ["Ekran kilidi, biyometri ve SIM PIN'i etkin; cihaz bulma açık.", "Screen lock, biometrics and SIM PIN are enabled; device finding is on."],
            ["Banka ve kimlik uygulamaları için rootsuz alternatif planlandı.", "A root-free alternative is planned for banking and identity apps."],
            ["Yedekler şifreli ve düzenli alınıyor.", "Backups are encrypted and taken regularly."],
            ["ROM ve güvenlik yamaları düzenli kontrol ediliyor.", "ROM and security patches are checked regularly."]
          ]),
          p(
            "Gizlilik açısından da aynı ilke geçerlidir: gereksiz izinler, arka plan erişimi ve reklam kimliği gibi ayarlar root'tan bağımsız olarak gözden geçirilmelidir. PickFOSS'un gizlilik ve güvenlik rehberi izin yönetimi, ağ güvenliği, hesap koruması ve yedekleme konularını ayrıntılı ele alır; root rehberi bu temelin üzerine eklenen ileri seviye bir katmandır.",
            "The same principle applies to privacy: unnecessary permissions, background access and advertising ID settings should be reviewed independently of root. PickFOSS's privacy and security guide covers permission management, network security, account protection and backups in detail; the root guide is an advanced layer on top of that foundation."
          ),
          links("Gizlilik ve güvenlik rehberleri", "Privacy and security guides", [
            pageLink(
              "article",
              "privacy-and-security-guide",
              "Gizlilik ve güvenlik rehberi",
              "Privacy and security guide",
              "Tehdit modeli, izinler, ağ ve hesap güvenliği.",
              "Threat modelling, permissions, network and account security."
            ),
            pageLink(
              "article",
              "opsec-and-digital-privacy-guide",
              "OpSec ve dijital mahremiyet rehberi",
              "OpSec and digital privacy guide",
              "İz bırakmadan çalışma ve hesap ayrımı.",
              "Low-footprint operations and account separation."
            ),
            pageLink(
              "article",
              "free-your-phone-android-guide",
              "Telefonunu özgürleştir: güvenlik bölümü",
              "Free your phone: security section",
              "Play Integrity, bankacılık ve günlük güvenlik alışkanlıkları.",
              "Play Integrity, banking and everyday security habits."
            )
          ])
        ]
      ),
      section(
        "backup-and-rollback",
        "archive",
        "Yedekleme, geri alma ve root'u kaldırma",
        "Backup, rollback and removing root",
        [
          p(
            "Root'lu cihazda yedekleme olmadan ileri gitmek risklidir. Kurduğun ROM'un orijinal boot/init_boot imajını, Magisk uninstaller ZIP'ini veya KernelSU/APatch için stok önyükleme imajını hazırda tut. Uygulama verileri için root destekli yedekleme araçları (örneğin Neo Backup) veya ROM'un destekliyorsa Seedvault kullanılabilir; ancak her aracın yedeği doğrulanmış ve şifreli bir konumda saklanmalıdır.",
            "Advancing with a rooted phone without backups is risky. Keep the ROM's original boot/init_boot image, the Magisk uninstaller ZIP or the stock boot image for KernelSU/APatch ready. Root-capable backup tools (such as Neo Backup) or Seedvault if your ROM supports it can back up app data; however every backup should be stored in a verified, encrypted location."
          ),
          code(
            "Orijinal önyükleme imajını yedekleme ve stok imaja dönme",
            "Backing up the original boot image and returning to stock",
            "# Save the original boot/init_boot image before flashing a patched one\nmkdir -p stock-backup\n# Copy the boot.img / init_boot.img extracted from your ROM or factory image here\nls -l stock-backup/\n\n# To remove root and return to the stock boot image\nadb reboot bootloader\nfastboot devices\nfastboot flash boot stock-backup/boot.img\n# fastboot flash init_boot stock-backup/init_boot.img   (if your device uses init_boot)\nfastboot reboot",
            "fastboot flash init_boot komutu yalnızca cihazınız init_boot kullanıyorsa geçerlidir. Magisk'i kaldırmadan önce Magisk uygulamasından 'Complete Uninstall' seçeneğiyle uninstaller ZIP'ini de kullanabilirsiniz; yöntemi resmi belgeden doğrulayın.",
            "The fastboot flash init_boot command applies only if your device uses init_boot. You can also use the uninstaller ZIP via the Magisk app's Complete Uninstall option; verify the method in the official documentation."
          ),
          p(
            "ROM güncellemelerinden önce root'u geri almak ve sonra yeniden uygulamak en güvenli yoldur. Magisk kurulu bir cihazda OTA öncesi Restore Images, güncelleme sonrası ise boş slota Install to Inactive Slot adımlarını izleyin. KernelSU ve APatch'te güncelleme önyüklemeyi veya çekirdeği değiştireceği için güncelleme sonrası root'un korunup korunmadığını kontrol edin; gerekirse resmi kurulum adımlarını yineleyin.",
            "Removing root before ROM updates and re-applying it afterwards is safest. On a Magisk device follow Restore Images before the OTA and Install to Inactive Slot after it. With KernelSU and APatch the update may replace the boot or kernel image, so check whether root survives the update and repeat the official steps if necessary."
          ),
          callout(
            "warn",
            "Yedekleri test edin",
            "Test your backups",
            "Hiç açılmamış bir yedek yedek değildir. Önemli verilerin bir kısmını yedekten geri yükleyerek çalıştığını doğrulayın. Özellikle 2FA uygulaması yedekleri olmadan hesap kurtarma süreci günler sürebilir.",
            "An untested backup is not a backup. Restore a small part of your important data to confirm it works. Account recovery without 2FA app backups can take days."
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: bootloop, modül çakışması ve güncelleme sonrası root",
        "Troubleshooting: bootloop, module conflicts and root after updates",
        [
          p(
            "Root ve modül denemelerinde en sık sorun açılış döngüsü, uygulama çökmeleri ve Play Integrity hatalarıdır. Telefon açılmıyorsa son eklediğiniz modülü hatırlayın; çoğu durumda sorunlu modülü devre dışı bırakmak veya kaldırmak yeterlidir. Cihazı kurtarma moduna alıp ADB ile modül bayrağı ekleyebilir ya da stok önyükleme imajına dönebilirsiniz.",
            "The most common issues when testing root and modules are boot loops, app crashes and Play Integrity errors. If the phone will not boot, recall the last module you added; disabling or removing the problematic module is often enough. You can boot into recovery and add a module disable flag via ADB or return to the stock boot image."
          ),
          table(
            ["Belirti", "Olası neden", "İlk deneme"],
            ["Symptom", "Likely cause", "First thing to try"],
            [
              ["Modülden sonra bootloop", "Uyumsuz veya çakışan modül.", "Kurtarma/ADB ile modül klasörüne disable bayrağı koy veya modülleri kaldır."],
              ["Güncellemeden sonra root yok", "OTA stok önyükleme imajını geri yazdı.", "Magisk ile boş slota yeniden yamala veya resmi root adımını yinele."],
              ["Play Integrity başarısız", "Açık önyükleyici, root izleri veya modül.", "DenyList/Zygisk yapılandır; güncel Play Integrity Fix sürümünü resmi depodan kontrol et."],
              ["Uygulama açılmıyor / çöküyor", "Modül veya LSPosed kancası uyumsuz.", "Sorunlu uygulamaya ait kancaları kapat; güncellemeyi geri al."],
              ["Sistem yavaş / pil tükeniyor", "Fazla modül veya arka plan servisi.", "Modülleri tek tek kapatıp pil istatistiklerini incele."]
            ],
            [
              ["Bootloop after a module", "Incompatible or conflicting module.", "Add a disable flag to the module folder via recovery/ADB or remove modules."],
              ["No root after an update", "OTA rewrote the stock boot image.", "Re-patch the inactive slot with Magisk or repeat the official root step."],
              ["Play Integrity fails", "Unlocked bootloader, root traces or a module.", "Configure DenyList/Zygisk; check the current Play Integrity Fix release from its official repo."],
              ["App will not open / crashes", "Incompatible module or LSPosed hook.", "Disable hooks for that app; roll back the update."],
              ["System slow / battery drain", "Too many modules or background services.", "Disable modules one by one and inspect battery statistics."]
            ]
          ),
          code(
            "Kurtarma modunda modülleri devre dışı bırakma",
            "Disabling modules in recovery",
            "# Boot into recovery and enable ADB sideload/shell as needed\nadb devices\n\n# Mount /data in recovery, then create a disable flag for a module\n# adb shell touch /data/adb/modules/<module-id>/disable\n\n# Alternatively, remove all modules from a root shell\n# adb shell su -c 'magisk --remove-modules'\n\n# Reboot the phone after the change\nadb reboot",
            "Komut yolları ve bayraklar root çözümüne ve sürüme göre değişebilir; önce Magisk/KernelSU/APatch resmi belgelerini okuyun. /data bağlı değilse kurtarma menüsündeki Mount seçeneğini kullanın.",
            "Command paths and flags can vary by root solution and version; read the official Magisk/KernelSU/APatch documentation first. If /data is not mounted use the Mount option in recovery."
          ),
          callout(
            "warn",
            "Kurtarma seçeneklerinizi önceden öğrenin",
            "Learn your recovery options in advance",
            "Telefon açılmadığında hangi tuş kombinasyonunun kurtarma veya fastboot moduna girdiğini ve stok boot imajınızın nerede olduğunu önceden bilin. Panik anında yanlış dosya yazmak durumu kötüleştirir.",
            "Before your phone fails to boot, know which key combination enters recovery or fastboot mode and where your stock boot image is stored. Flashing the wrong file in a panic makes things worse."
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
            "Aşağıdaki iki ana video Magisk ile root atmayı uygulamalı gösterir: ilki İngilizce olarak önyükleyici kilidi, boot imajını Magisk ile yamalama, fastboot yüklemesi ve root doğrulamasını anlatır; ikincisi Türkçe olarak Magisk kurulumunu ve root gizlemeyi uygulamalı gösterir. Ek videolar bölümünde İngilizce olarak Magisk ve KernelSU modüllerini tanıtan bir kaynak ile Türkçe olarak Magisk ayarları, root gizleme ve kurulum sonrası kontrolleri ele alan bir video yer alır. Videolardaki cihaz ve sürümler örnektir; kendi cihazının boot imajını ve ROM sürümünü kullan.",
            "The two main videos below demonstrate rooting with Magisk in practice: the first, in English, covers bootloader unlocking, patching the boot image with Magisk, fastboot flashing and root verification; the second, in Turkish, demonstrates Magisk installation and root hiding. The extra-videos section adds an English resource introducing Magisk and KernelSU modules, and a Turkish video covering Magisk settings, root hiding and post-install checks. Devices and versions in videos are examples; use your own device's boot image and ROM version."
          ),
          videos("", "", "", "", [
            video(
              "B9bFYxaUsFc",
              "How To Root Any Android Phone Safely | Android 14, 15, 16 | Install Magisk",
              "How To Root Any Android Phone Safely | Android 14, 15, 16 | Install Magisk",
              "Tech Jarves (İngilizce)",
              "Tech Jarves (English)",
              "Önyükleyici kilidi, boot imajını Magisk ile yamalama, tek/çift slot fastboot yüklemesi ve root doğrulamasını adım adım gösterir.",
              "Shows bootloader unlock, patching the boot image with Magisk, single/dual-slot fastboot flashing and root verification step by step."
            ),
            video(
              "xaiLb68FT-k",
              "Telefona Nasıl Root Atılır? Magisk Kurulumu",
              "Telefona Nasıl Root Atılır? Magisk Kurulumu",
              "Yusuf İpek (Türkçe)",
              "Yusuf İpek (Turkish)",
              "Boot imajını Magisk ile yamalama, root atma ve uygulamalardan root'u gizleme adımlarını uygulamalı anlatır.",
              "Practically demonstrates patching the boot image with Magisk, rooting and hiding root from apps."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            "İki ek kaynak: Everything Android İngilizce olarak Magisk ve KernelSU modüllerinin ne yaptığını ve popüler modül kategorilerini tanıtır; Tek Bilgin Türkçe olarak Magisk ayarları, Zygisk/DenyList kullanımı, kurulum sonrası kontroller ve root gizleme sorunlarını ele alır.",
            "Two extra resources: Everything Android introduces what Magisk and KernelSU modules do and popular module categories in English; Tek Bilgin covers Magisk settings, Zygisk/DenyList usage, post-install checks and root hiding issues in Turkish.",
            [
              video(
                "9g5buXmkXr0",
                "Magisk Modules/KernelSU Modules: All Modules are here | 2024 Edition",
                "Magisk Modules/KernelSU Modules: All Modules are here | 2024 Edition",
                "Everything Android (İngilizce)",
                "Everything Android (English)",
                "Magisk ve KernelSU modüllerinin ne yaptığını ve popüler modül kategorilerini tanıtır; modül seçerken kaynağı doğrulamanın önemini hatırlatır.",
                "Introduces what Magisk and KernelSU modules do and popular module categories; reminds viewers to verify module sources."
              ),
              video(
                "zBIGR64VTyI",
                "Magisk Hakkında - Ayarlar ve Kurulum Sonrası Kontrol | Root Gizleme Sorunu",
                "Magisk Hakkında - Ayarlar ve Kurulum Sonrası Kontrol | Root Gizleme Sorunu",
                "Tek Bilgin (Türkçe)",
                "Tek Bilgin (Turkish)",
                "Magisk ayarları, Zygisk/DenyList kullanımı, kurulum sonrası kontroller ve root gizleme sorunlarına değinir.",
                "Covers Magisk settings, Zygisk/DenyList usage, post-install checks and root hiding issues."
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
            "Root çözümlerini kurmadan ve modül eklemeden önce aşağıdaki sekiz resmi kaynağı inceleyin. Sürüm notları, bilinen sorunlar ve cihaz uyumluluğu en doğru şekilde projelerin kendi depolarında ve belgelerinde yer alır; üçüncü taraf sitelerden indirilen paketlere güvenmeyin.",
            "Before installing root solutions or adding modules, review the eight official resources below. Release notes, known issues and device compatibility are most accurate in the projects' own repositories and documentation; do not trust packages downloaded from third-party sites."
          ),
          links("", "", [
            ext("https://github.com/topjohnwu/Magisk", "Magisk (GitHub)", "Resmi kaynak kodu, sürümler ve sorun takibi.", "Official source code, releases and issue tracker."),
            ext("https://topjohnwu.github.io/Magisk/", "Magisk Documentation", "Kurulum, OTA akışı, modüller ve geliştirici belgeleri.", "Installation, OTA flow, modules and developer documentation."),
            ext("https://kernelsu.org/", "KernelSU", "Çekirdek tabanlı root, kurulum rehberi ve cihaz uyumluluğu.", "Kernel-based root, installation guide and device compatibility."),
            ext("https://apatch.dev/", "APatch", "Çekirdek imajı yamalama ve KP tabanlı root belgeleri.", "Kernel image patching and KP-based root documentation."),
            ext("https://github.com/LSPosed/LSPosed", "LSPosed (GitHub)", "Zygisk tabanlı Xposed çerçevesinin resmi deposu.", "Official repository of the Zygisk-based Xposed framework."),
            ext("https://developer.android.com/google/play/integrity/overview", "Google Play Integrity API", "Bütünlük kontrollerinin nasıl çalıştığına dair resmi genel bakış.", "Official overview of how integrity checks work."),
            ext("https://source.android.com/docs/security/features/verifiedboot", "Android Verified Boot", "Doğrulanmış önyükleme ve önyükleyici kilidinin güvenlik modeli.", "Security model of verified boot and bootloader locking."),
            ext("https://f-droid.org/", "F-Droid", "Root'lu veya rootsuz cihazlar için özgür ve açık kaynak uygulama mağazası.", "Free and open-source app store for rooted or root-free devices.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([rootGuide]);
})();
