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

  var guideReverseEngineering = {
    id: "reverse-engineering-guide",
    category: "privacy-security",
    order: 34,
    icon: "bug",
    tone: "plum",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 38,
    level: L("Orta", "Intermediate"),
    title: L(
      "Başlangıçtan İleri Seviyeye Tersine Mühendislik Rehberi",
      "Reverse Engineering from Beginner to Advanced: A Practical Guide"
    ),
    summary: L(
      "Derlenmiş bir programın nasıl çalıştığını anlamak için güvenli laboratuvar kurulumu, ELF/PE biçimleri, Assembly ve bellek temelleri, statik ve dinamik analiz, Ghidra/x64dbg/GDB, gömülü firmware, kötü amaçlı yazılım analizi, Android/.NET/Java, otomasyon ve etik sınırlar üzerine uygulamalı orta seviye rehber.",
      "An applied intermediate guide to understanding how compiled software works: a safe lab, ELF/PE formats, Assembly and memory basics, static and dynamic analysis, Ghidra/x64dbg/GDB, embedded firmware, malware analysis, Android/.NET/Java, automation and ethical boundaries."
    ),
    highlights: L(
      [
        "Güvenli ve izole analiz laboratuvarı: VM, anlık görüntü, ağ ve hash kaydı",
        "ELF/PE/Mach-O, x86/x64/ARM, yığın, çağrı kuralları ve korumalar",
        "Statik analiz: strings, readelf, objdump, rizin, Ghidra iş akışı",
        "Dinamik analiz: GDB, x64dbg, strace, Frida ve bellek inceleme",
        "Firmware, kötü amaçlı yazılım, Android ve otomasyon temelleri"
      ],
      [
        "A safe, isolated analysis lab: VM, snapshots, network and hashing",
        "ELF/PE/Mach-O, x86/x64/ARM, stack, calling conventions and mitigations",
        "Static analysis: strings, readelf, objdump, rizin and a Ghidra workflow",
        "Dynamic analysis: GDB, x64dbg, strace, Frida and memory inspection",
        "Firmware, malware, Android and automation fundamentals"
      ]
    ),
    tags: L(
      ["Tersine mühendislik", "Ghidra", "x64dbg", "GDB", "Assembly", "ELF", "PE", "Firmware", "Kötü amaçlı yazılım"],
      ["Reverse engineering", "Ghidra", "x64dbg", "GDB", "Assembly", "ELF", "PE", "Firmware", "Malware"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Tersine mühendislik nedir, neden yapılır ve yasal sınırı nedir?",
        "What is reverse engineering, why do it and where is the legal line?",
        [
          p(
            `Tersine mühendislik, hazır bir ürünün veya yazılımın çalışma şeklini, zaman içinde kaybolmuş kaynak kodu olmadan anlamaya çalışmaktır. Bir kaynak dosyası derlendiğinde değişken adları, yorumlar ve büyük ölçüde orijinal yapı kaybolur; geriye makine kodu, sembol tabloları, sabitler, içe aktarılan fonksiyonlar ve davranış kalır. Tersine mühendis bu parçaları birleştirerek “bu program hangi veriyi nereden okuyor, hangi kararı nasıl veriyor, hangi ağ isteğini gönderiyor?” sorularını yanıtlar.`,
            `Reverse engineering is the practice of understanding how a finished product or program works without its original source code, which may be unavailable or lost. When source is compiled, variable names, comments and much of the original structure disappear; what remains is machine code, symbol tables, constants, imported functions and behaviour. A reverse engineer combines these pieces to answer “where does this program read data from, how does it make a decision, which network request does it send?”.`
          ),
          p(
            `Kullanım alanları geniştir: güvenlik açığı araştırması ve yamaların doğrulanması, kötü amaçlı yazılım analizi, eski veya kaynağı kaybolmuş bir yazılımın bakımı, birlikte çalışabilirlik (dosya biçimleri ve protokoller), donanım firmware'lerinin incelenmesi, CTF yarışmaları ve mühendislik eğitimi. Günlük işin çoğu bir programı kırmak değil, davranışını anlamak ve belgelemektir.`,
            `Its uses are broad: vulnerability research and patch verification, malware analysis, maintaining legacy or orphaned software, interoperability (file formats and protocols), studying hardware firmware, CTF competitions and engineering education. Most day-to-day work is not cracking a program but understanding and documenting its behaviour.`
          ),
          callout(
            "warn",
            "Yasal ve etik sınırlar",
            "Legal and ethical boundaries",
            `Tersine mühendislik birçok ülkede yasaldır; ancak lisans sözleşmeleri, telif hakları, anti-circumvention (DRM) düzenlemeleri ve kötüye kullanım yasaları sınırlar koyabilir. Yalnızca size ait olan, lisansı izin veren veya yazılı yetki aldığınız yazılımları analiz edin. Kötü amaçlı yazılım örneklerini asla ana makinenizde çalıştırmayın; lisans anahtarlarını kırmak veya başkasının yazılımını dağıtmak için kullanmayın.`,
            `Reverse engineering is legal in many countries, but licence agreements, copyright, anti-circumvention (DRM) rules and misuse laws may impose limits. Analyse only software you own, that is licensed for analysis, or for which you have written authorisation. Never run malware samples on your host machine, and do not use these skills to crack licence keys or redistribute someone else's software.`
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "network-security-and-pentest-basics",
              "Ağ güvenliği ve pentest temelleri",
              "Network security and pentest basics",
              "Yetkili test kapsamı, keşif ve raporlama alışkanlıkları.",
              "Authorised test scope, discovery and reporting habits."
            ),
            pageLink(
              "article",
              "microcontrollers-embedded-systems-guide",
              "Mikrodenetleyiciler ve gömülü sistemler",
              "Microcontrollers and embedded systems",
              "UART/JTAG/SWD, ESP32 ve STM32 firmware analizine köprü.",
              "UART/JTAG/SWD, a bridge to ESP32 and STM32 firmware analysis."
            ),
            pageLink(
              "article",
              "linux-terminal-guide",
              "Linux terminal rehberi",
              "Linux terminal guide",
              "GDB, objdump, strace ve komut satırı araçlarını rahat kullanmak için.",
              "For comfortable use of GDB, objdump, strace and command-line tools."
            ),
            pageLink(
              "article",
              "free-your-phone-android-guide",
              "Telefonunu özgürleştir",
              "Free your phone",
              "Android paket yapısı, ADB ve uygulama analizine arka plan.",
              "Background on Android packages, ADB and app analysis."
            )
          ])
        ]
      ),
      section(
        "lab",
        "shield-check",
        "Güvenli laboratuvar: izolasyon, anlık görüntü ve kayıt",
        "A safe lab: isolation, snapshots and record keeping",
        [
          p(
            `Tersine mühendislikte en pahalı hata, analiz edilen kodu kendi bilgisayarınızda çalıştırmaktır. Zararsız görünen bir program bile ağ taraması yapabilir, dosyaları silebilir veya kalıcı olmaya çalışabilir. Bu yüzden analiz için ayrı bir sanal makine (VM), yeterli bellek, CPU ve disk ayırın; ağ bağlantısını “host-only” veya izole bir NAT ağına alın ve ilk açılışta anlık görüntü (snapshot) oluşturun.`,
            `The costliest mistake in reverse engineering is running analysed code on your own computer. Even a seemingly harmless program can scan the network, delete files or attempt persistence. For analysis use a separate virtual machine (VM) with enough memory, CPU and disk; set its network to host-only or an isolated NAT and create a snapshot on first boot.`
          ),
          code(
            "Analiz öncesi temel kayıt: hash, tür ve ortam",
            "Basic record before analysis: hash, type and environment",
            `# Work in a dedicated folder, never directly in Downloads
mkdir -p ~/re-lab/samples ~/re-lab/notes ~/re-lab/dumps
cd ~/re-lab/samples

# Record the exact sample identity
sha256sum sample.bin | tee sample.sha256
stat sample.bin

# Identify the binary type, architecture and linking
file sample.bin
file -k sample.bin

# Check security mitigations on ELF binaries (install checksec if missing)
checksec --file=./sample.bin || true

# Inspect PE headers on Windows samples from Linux (install pefile)
python3 -m pip install --user pefile
python3 -c "import pefile; pe=pefile.PE('sample.exe'); print(pe.FILE_HEADER.Machine, hex(pe.OPTIONAL_HEADER.AddressOfEntryPoint))"

# List strings with offsets; useful for a first quick triage
strings -a -n 6 sample.bin | head -n 80

# Keep a notes file next to the sample
printf "%s\\n" "Sample: sample.bin" "Goal: understand licence check" "Date: $(date -I)" > ~/re-lab/notes/sample-notes.md`,
            `Örnekleri indirirken kaynak, tarih, hash ve lisans bilgisini not edin. Zararlı yazılım analizinde örneği asla ana makineden dışarı çıkarmayın; paylaşım gerekiyorsa şifreli arşiv kullanın.`,
            `When obtaining samples, record source, date, hash and licence. For malware analysis never move the sample out of the isolated VM; use a password-protected archive if sharing is required.`
          ),
          table(
            ["Bileşen", "Öneri", "Neden?"],
            ["Component", "Recommendation", "Why?"],
            [
              ["VM", "VirtualBox, VMware veya KVM/QEMU; 8 GB+ RAM", "Ana sistemi korur, anlık görüntüyle geri dönüş sağlar"],
              ["Ağ", "Host-only / izole NAT; isteğe bağlı INetSim veya sahte DNS", "Dışarı sızma ve yanlışlıkla zararlı yayılımını önler"],
              ["Statik araçlar", "file, strings, readelf, objdump, rizin, Ghidra", "Kodu çalıştırmadan yapı ve sabitleri görür"],
              ["Dinamik araçlar", "GDB/pwndbg, x64dbg, strace/ltrace, Frida, Wireshark", "Çalışma sırasında davranışı ve belleği izler"],
              ["Windows VM", "FLARE VM veya temiz Windows + araçlar", "PE örnekleri için uygun ortam"],
              ["Linux VM", "REMnux veya temiz Debian/Ubuntu", "ELF, script, ağ ve gömülü firmware analizi"],
              ["Kayıt", "Markdown not, hash, ekran görüntüsü, komut geçmişi", "Bulguları tekrarlanabilir ve raporlanabilir kılar"]
            ],
            [
              ["VM", "VirtualBox, VMware or KVM/QEMU; 8 GB+ RAM", "Protects the host and enables snapshot rollback"],
              ["Network", "Host-only / isolated NAT; optionally INetSim or fake DNS", "Prevents exfiltration and accidental malicious spread"],
              ["Static tools", "file, strings, readelf, objdump, rizin, Ghidra", "Shows structure and constants without executing code"],
              ["Dynamic tools", "GDB/pwndbg, x64dbg, strace/ltrace, Frida, Wireshark", "Observes behaviour and memory at runtime"],
              ["Windows VM", "FLARE VM or a clean Windows with tools", "Suitable environment for PE samples"],
              ["Linux VM", "REMnux or a clean Debian/Ubuntu", "ELF, script, network and embedded firmware analysis"],
              ["Records", "Markdown notes, hashes, screenshots, command history", "Makes findings reproducible and reportable"]
            ]
          ),
          callout(
            "tip",
            "Ağ bağlantısını bilinçli açın",
            "Enable networking deliberately",
            `Dinamik analizde programın ağ çıkışı yapmasını görmek isteyebilirsiniz. Bu durumda host-only ağda Wireshark ile izleyin veya INetSim gibi bir servisle sahte internet sağlayın. Gerçek interneti yalnızca gerektiğinde, riski kabul ederek açın.`,
            `During dynamic analysis you may want to observe outbound traffic. Capture it with Wireshark on a host-only network or provide a fake internet with a service such as INetSim. Enable real Internet only when needed and with accepted risk.`
          )
        ]
      ),
      section(
        "basics",
        "cpu",
        "İkililer, mimari ve bellek: tersine mühendisliğin dili",
        "Binaries, architecture and memory: the language of reverse engineering",
        [
          p(
            `Bir yürütülebilir dosya (binary) diskte başlık, bölümler ve makine kodu içeren bir kapsayıcıdır. Linux'ta ELF, Windows'ta PE (COFF), macOS'ta Mach-O biçimi kullanılır. Başlıklar; giriş noktası, bellek izinleri, içe aktarılan (import) ve dışa aktarılan (export) fonksiyonlar, bölüm adresleri ve bazen sembol isimleri hakkında bilgi verir. Semboller derleme sırasında kaldırılmışsa (stripped binary) fonksiyon adlarını Ghidra gibi araçların ürettiği anlamlı isimlerle takip etmeniz gerekir.`,
            `An executable file (binary) is a container on disk with headers, sections and machine code. Linux uses ELF, Windows uses PE (COFF) and macOS uses Mach-O. Headers describe the entry point, memory permissions, imported and exported functions, section addresses and sometimes symbol names. If symbols were removed during compilation (a stripped binary), you must track functions using meaningful names generated by tools such as Ghidra.`
          ),
          table(
            ["Kavram", "Açıklama", "Neden önemli?"],
            ["Concept", "Explanation", "Why it matters"],
            [
              ["Önek/section", ".text (kod), .data (başlatılmış veri), .rodata (sabitler), .bss (sıfır veri), .plt/.got ( dinamik çağrılar)", "Hangi verinin sabit, hangisinin değişken olduğunu gösterir"],
              ["Giriş noktası", "Programın ilk çalıştırılan adresi", "Analize başlamak için referans noktası"],
              ["İçe aktarma (import)", "Programın kütüphanelerden çağırdığı fonksiyonlar", "Davranışı hakkında ipucu verir (socket, CryptDecrypt, CreateFile)"],
              ["Sembol (symbol)", "Fonksiyon ve değişken adları; stripped ise yok", "Okunabilirlik; yoksa desen tanıma gerekir"],
              ["Yığın (stack)", "Yerel değişkenler, dönüş adresleri, parametreler", "Fonksiyon çağrılarını ve tampon taşmalarını anlamak için"],
              ["Heap", "Çalışma sırasında ayrılan dinamik bellek", "Nesneler, tamponlar ve şifre çözme işlemleri"],
              ["Kayıtçı (register)", "CPU'nun hızlı geçici alanları (RAX, RBX, RSP, RIP...)", "Karşılaştırma ve dallanma kararları burada oluşur"],
              ["Çağrı kuralı", "x64 Windows RCX/RDX/R8/R9; Linux RDI/RSI/RDX/RCX/R8/R9; ARM r0-r3", "Fonksiyon argümanlarını takip etmek için"]
            ],
            [
              ["Section", ".text (code), .data (initialised data), .rodata (constants), .bss (zero data), .plt/.got (dynamic calls)", "Shows what data is constant and what is variable"],
              ["Entry point", "First executed address", "Starting reference for analysis"],
              ["Import", "Functions the program calls from libraries", "Hints at behaviour (socket, CryptDecrypt, CreateFile)"],
              ["Symbol", "Function and variable names; absent if stripped", "Readability; otherwise pattern recognition is needed"],
              ["Stack", "Local variables, return addresses, parameters", "For understanding calls and buffer overflows"],
              ["Heap", "Memory allocated at runtime", "Objects, buffers and decryption"],
              ["Register", "CPU fast temporary storage (RAX, RBX, RSP, RIP...)", "Comparison and branch decisions happen here"],
              ["Calling convention", "x64 Windows RCX/RDX/R8/R9; Linux RDI/RSI/RDX/RCX/R8/R9; ARM r0-r3", "For tracking function arguments"]
            ]
          ),
          table(
            ["Koruma", "Ne yapar?", "Nasıl fark edilir?"],
            ["Mitigation", "What it does", "How to spot it"],
            [
              ["NX / DEP", "Yığında bulunan verinin kod olarak çalıştırılmasını engeller", "checksec, PE Characteristics'te NX_COMPAT"],
              ["ASLR / PIE", "Her çalışmada adresleri rastgeleleştirir", "checksec PIE, ELF Type DYN"],
              ["Stack canary", "Yığın taşmasını fark eder", "fs:0x28 referansı, __stack_chk_fail importu"],
              ["RELRO", "GOT gibi çağrı tablolarını salt okunur yapar", "checksec RELRO Full/Partial"],
              ["CFG / Control Flow Guard", "Dolaylı çağrıları doğrular", "PE Load Config dizininde görünür"],
              ["Kod imzalama", "Binary'nin değiştirilmediğini doğrular", "Authenticode / codesign / GPG ile kontrol edilir"]
            ],
            [
              ["NX / DEP", "Prevents data on the stack from executing as code", "checksec, NX_COMPAT in PE characteristics"],
              ["ASLR / PIE", "Randomises addresses on every run", "checksec PIE, ELF Type DYN"],
              ["Stack canary", "Detects stack corruption", "fs:0x28 reference, __stack_chk_fail import"],
              ["RELRO", "Makes call tables such as GOT read-only", "checksec RELRO Full/Partial"],
              ["CFG / Control Flow Guard", "Validates indirect calls", "Visible in the PE Load Config directory"],
              ["Code signing", "Verifies the binary was not modified", "Check with Authenticode / codesign / GPG"]
            ]
          ),
          p(
            `Assembly okumak kelime kelime çeviri yapmak değildir; desen tanımaktır. Karşılaştırmadan sonra gelen 'cmp'/'test' ve 'jz'/'jnz'/'je'/'jne' gibi dallanmalar if koşullarına karşılık gelir. 'call' bir fonksiyonu çağırır, 'lea' adres hesaplar (bazen sadece toplama/çarpma için), 'mov' veri taşır, 'xor eax, eax' çoğunlukla 0 döndürmek veya sıfırlamak içindir. Derleyici optimizasyonları ('-O2') kodu kısaltır ve kaynakla eşleştirmeyi zorlaştırır; öğrenirken kendi yazdığınız küçük C programlarını farklı optimizasyon seviyelerinde derleyip karşılaştırın.`,
            `Reading assembly is not word-by-word translation; it is pattern recognition. Comparisons followed by branches such as cmp/test and jz/jnz/je/jne correspond to if conditions. call invokes a function, lea computes an address (sometimes only for addition/multiplication), mov moves data, and xor eax, eax usually zeroes a register or returns 0. Compiler optimisations (-O2) shrink code and make source matching harder; while learning, compile small C programs you wrote yourself at different optimisation levels and compare them.`
          )
        ]
      ),
      section(
        "static",
        "search",
        "Statik analiz: çalıştırmadan önce anlamak",
        "Static analysis: understanding before running",
        [
          p(
            `Statik analiz, örneği çalıştırmadan yapı, sabitler, semboller ve çağrı grafiği üzerinden inceleme yapar. İlk dakikalarda amaç kodun tamamını okumak değil, “bu dosya ne tür, hangi kütüphaneleri kullanıyor, hangi ilginç metinler ve API'ler var, nereden başlamalı?” sorularına yanıt bulmaktır. Ghidra, rizin/radare2 ve objdump gibi araçlar bu aşamada birlikte kullanılır.`,
            `Static analysis inspects structure, constants, symbols and the call graph without running the sample. In the first minutes the goal is not reading all the code but answering “what kind of file is this, which libraries does it use, which interesting strings and APIs exist, where should I start?” Tools such as Ghidra, rizin/radare2 and objdump are used together at this stage.`
          ),
          code(
            "ELF örneği üzerinde hızlı statik triyaj",
            "Quick static triage on an ELF sample",
            `# Headers, sections, segments, symbols and dynamic dependencies
readelf -h sample.elf
readelf -S sample.elf
readelf -l sample.elf
readelf -s sample.elf | head -n 60
readelf -d sample.elf

# Disassemble with Intel syntax (easier for many beginners)
objdump -d -M intel sample.elf | head -n 120
objdump -d -M intel --disassemble=main sample.elf

# Strings and interesting constants
strings -a -t x -n 6 sample.elf | head -n 100
grep -aE "pass|key|http|token|flag|error|success" sample.elf | head

# Rizin / radare2 quick overview
rizin -q -c "iI;iS;iz;ii;ie" sample.elf
rabin2 -I -S -z -i -E sample.elf

# Ghidra headless import and auto-analysis (optional automation)
$GHIDRA_HOME/support/analyzeHeadless /tmp/ghidra-project MyProject \\
  -import sample.elf -postScript PrintFunctions.py`,
            `Ghidra'da analiz ederken önce entry point'ten başlayıp 'main' veya 'entry' fonksiyonunu bulun; import tablosundan ilginç API'leri (strcmp, memcmp, fopen, socket) seçip çapraz referanslara (XREF) bakın. Şüpheli sabitleri yorumlayın ve anlamlı isimler verin.`,
            `In Ghidra start from the entry point and find main or entry; pick interesting APIs from the import table (strcmp, memcmp, fopen, socket) and follow cross-references (XREF). Annotate suspicious constants and give meaningful names.`
          ),
          steps([
            [`Hash ve türü doğrulayın; aynı örneğin farklı bir sürümü olmadığından emin olun.`, `Verify hash and type; ensure the sample is not a different version.`],
            [`Strings ve sabitlerden dil, protokol, hata mesajları ve olası kimlik bilgilerini çıkarın.`, `Extract language, protocol, error messages and possible credentials from strings and constants.`],
            [`Sembolleri ve içe aktarmaları listeleyin; hangi kütüphane ve API aileleri kullanılıyor?`, `List symbols and imports; which libraries and API families are used?`],
            [`Giriş noktasından başlayarak fonksiyon çağrı grafiğini çıkarın ve kritik dallanmaları işaretleyin.`, `Starting from the entry point, sketch the call graph and mark critical branches.`],
            [`Ghidra'da decompiler çıktısını değişkenleri yeniden adlandırarak okuyun; kod ile assembly arasındaki bağı koruyun.`, `Read the decompiler output in Ghidra while renaming variables; keep the link between code and assembly.`],
            [`Bulgularınızı ekran görüntüsü, adres ve hash ile not edin; sizden sonra okuyacak kişi için tekrar üretilebilir olun.`, `Record findings with screenshots, addresses and hashes so they are reproducible for the next reader.`]
          ]),
          callout(
            "tip",
            "Ghidra'da gürültüyü azaltın",
            "Reduce noise in Ghidra",
            `Analize başlamadan önce kütüphane fonksiyonlarını tanıyın (symbol server/import), yinelenen printf/malloc çağrılarını işaretleyip ana mantığa odaklanın. main yoksa entry fonksiyonundan __libc_start_main çağrısındaki ilk argümana bakın.`,
            `Before diving in, identify library functions (symbol server/import) and flag repeated printf/malloc calls to focus on core logic. If main is missing, look at the first argument of the __libc_start_main call from entry.`
          )
        ]
      ),
      section(
        "dynamic",
        "activity",
        "Dinamik analiz: debugger, bellek ve sistem çağrıları",
        "Dynamic analysis: debugger, memory and system calls",
        [
          p(
            `Statik analiz kodun ne yapabileceğini gösterir; dinamik analiz gerçekte ne yaptığını. GDB (Linux/ELF), x64dbg (Windows/PE), lldb (macOS/ELF) ve WinDbg (Windows çekirdek/kullanıcı) adım adım yürütme, kayıtçı ve bellek inceleme, kesme noktaları (breakpoint) ve yama denemeleri sağlar. strace/ltrace sistem ve kütüphane çağrılarını, Wireshark ağ trafiğini, Frida ise çalışan uygulamalara dinamik enstrümantasyon uygulamayı sağlar.`,
            `Static analysis shows what code could do; dynamic analysis shows what it actually does. GDB (Linux/ELF), x64dbg (Windows/PE), lldb (macOS/ELF) and WinDbg (Windows kernel/user) provide step-by-step execution, register and memory inspection, breakpoints and patch attempts. strace/ltrace trace system and library calls, Wireshark captures network traffic, and Frida instruments running apps dynamically.`
          ),
          code(
            "GDB ile adım adım inceleme",
            "Step-by-step inspection with GDB",
            `# Start the program and stop at main
gdb -q ./crackme
(gdb) set disassembly-flavor intel
(gdb) break main
(gdb) run

# Inspect registers, disassembly and stack
(gdb) info registers
(gdb) x/20i $pc
(gdb) x/16gx $rsp
(gdb) disassemble /m main

# Step over/into and continue
(gdb) nexti
(gdb) stepi
(gdb) continue

# Break on a library call, inspect arguments, print a string
(gdb) break strcmp
(gdb) run
(gdb) x/s $rdi
(gdb) x/s $rsi
(gdb) finish

# Examine memory and change a value at runtime (test only)
(gdb) set $eax = 1
(gdb) info registers eax`,
            `GDB'de adresler ASLR açıkken her çalışmada değişir; tekrarlanabilir analiz için 'set disable-randomization on' kullanın. Yama yaptığınız binary'yi önce yedekleyin.`,
            `With ASLR enabled GDB addresses change every run; use set disable-randomization on for reproducible analysis. Back up the binary before patching.`
          ),
          code(
            "strace, ltrace ve Frida ile davranış izleme",
            "Observing behaviour with strace, ltrace and Frida",
            `# Follow file, process and network syscalls (Linux)
strace -f -s 200 -o trace.log ./sample
strace -f -e trace=file,network ./sample 2>&1 | head -n 100

# Library calls (if the binary is dynamically linked)
ltrace -f -s 200 ./sample 2>&1 | head -n 100

# List loaded libraries and opened files during run
cat /proc/$(pidof sample)/maps 2>/dev/null | head
lsof -p $(pidof sample) 2>/dev/null | head

# Frida: trace common file and crypto APIs on a connected Android app
# (only on apps you own or are authorised to test)
frida-trace -U -f com.example.app -i "open*" -i "fopen*"
frida-trace -U -f com.example.app -i "strcmp" -i "memcmp"

# Frida script: print arguments of a Java method (Android)
# frida -U -f com.example.app -l hook.js --no-pause
# Java.perform(function () {
#   var Target = Java.use("com.example.app.LicenseCheck");
#   Target.check.implementation = function (key) {
#     console.log("check called with: " + key);
#     var result = this.check(key);
#     console.log("result: " + result);
#     return result;
#   };
# });`,
            `Frida ve debugger kullanımı uygulamanın hizmet şartlarına ve yerel yasalara tabidir. Üretim uygulamalarında anti-hata ayıklama algılandığında davranış değişebilir; testleri kendi kopyanızda yapın.`,
            `Using Frida and debuggers is subject to the app's terms and local law. Behaviour may change when anti-debugging detects you; test on your own copies.`
          ),
          table(
            ["Araç", "Platform", "Ne için?"],
            ["Tool", "Platform", "What for?"],
            [
              ["GDB / pwndbg", "Linux, ELF", "Kayıtçı, bellek, adım adım yürütme, exploit geliştirme"],
              ["x64dbg", "Windows, PE", "Görsel debugger, bellek haritası, yama, anti-debug eklentileri"],
              ["strace / ltrace", "Linux", "Sistem ve kütüphane çağrıları; dosya/ağ erişimi"],
              ["Process Monitor", "Windows", "Dosya, kayıt defteri, süreç ve ağ olayları"],
              ["Wireshark", "Her platform", "Ağ protokollerini ve sızan veriyi görmek"],
              ["Frida", "Android, iOS, Windows, Linux", "Çalışan sürece kanca (hook), API izleme, fonksiyon değiştirme"],
              ["Cheat Engine", "Windows", "Oyunlarda bellek taraması ve değişken bulma (öğrenme)"]
            ],
            [
              ["GDB / pwndbg", "Linux, ELF", "Registers, memory, stepping, exploit development"],
              ["x64dbg", "Windows, PE", "Visual debugger, memory map, patching, anti-debug plugins"],
              ["strace / ltrace", "Linux", "System and library calls; file/network access"],
              ["Process Monitor", "Windows", "File, registry, process and network events"],
              ["Wireshark", "Any platform", "Seeing network protocols and exfiltrated data"],
              ["Frida", "Android, iOS, Windows, Linux", "Hooking running processes, API tracing, function replacement"],
              ["Cheat Engine", "Windows", "Memory scanning and variable finding in games (learning)"]
            ]
          )
        ]
      ),
      section(
        "embedded",
        "cpu",
        "Gömülü ve firmware tersine mühendisliği",
        "Embedded and firmware reverse engineering",
        [
          p(
            `Router, IP kamera, akıllı ev cihazı veya bir mikrodenetleyici kartı gibi ürünlerde yazılım genellikle flash çipinde saklanır. İlk adım cihazın üzerindeki UART, SWD/JTAG veya SPI flash pinlerini bulmak, seri konsoldan önyükleme mesajlarını okumak ve mümkünse firmware imajını çıkarmaktır. Bu işlem donanıma zarar verebilir; yalnızca kendi cihazınızda veya izinli kapsamda yapın.`,
            `Products such as routers, IP cameras, smart-home devices or microcontroller boards usually store software in flash memory. The first step is finding UART, SWD/JTAG or SPI flash pins on the board, reading boot messages on the serial console and extracting the firmware image if possible. This can damage hardware; do it only on devices you own or within an authorised scope.`
          ),
          code(
            "Firmware imajı çıkarma ve ilk inceleme",
            "Extracting and triaging a firmware image",
            `# Identify the flash chip or UART pads with a multimeter/logic analyser first.
# UART console example (115200 8N1 is common):
picocom -b 115200 /dev/ttyUSB0

# ESP32 flash dump (own device only)
esptool.py --port /dev/ttyUSB0 chip_id
esptool.py --port /dev/ttyUSB0 read_flash 0x0 0x400000 router-backup.bin

# STM32 SWD read with OpenOCD (address/size depend on the MCU)
openocd -f interface/stlink.cfg -f target/stm32f4x.cfg \\
  -c "init; reset halt; flash read_bank 0 firmware.bin 0 0x100000; shutdown"

# Identify container formats and entropy; extract readable parts
binwalk router-backup.bin
binwalk -e router-backup.bin
file router-backup.bin
strings -a -n 8 router-backup.bin | grep -Ei "password|admin|token|http|ssh|key" | head -n 50

# Inspect a SquashFS/JFFS2/UBI image extracted by binwalk
unsquashfs -l _router-backup.bin.extracted/*.squashfs | head`,
            `binwalk çıktısı her zaman dosya sistemini otomatik çözmez; SquashFS, JFFS2, UBI ve şifreli bölümler için ek araçlar gerekebilir. Okuma korumalı (RDP) STM32 veya güvenli önyüklemeli ESP32'lerde okuma başarısız olabilir.`,
            `binwalk does not always unpack every filesystem; SquashFS, JFFS2, UBI and encrypted partitions may need extra tools. Reads on read-protected (RDP) STM32 or secure-boot ESP32 devices may fail.`
          ),
          p(
            `Firmware analizinde sık bulunan sorunlar: sabit kodlanmış parolalar ve API anahtarları, güncelleme imzası olmaması veya doğrulanmaması, varsayılan olarak açık Telnet/SSH, hata ayıklama konsolu, kullanılmayan servisler, eski kütüphaneler ve bilinen CVE'ler. Ghidra'da firmware'i doğru yükleme adresiyle (base address) açmak kritik önemdedir; yanlış adres tüm çağrıları ve veri referanslarını bozar.`,
            `Common findings in firmware analysis: hard-coded passwords and API keys, missing or unverified update signatures, Telnet/SSH open by default, debug consoles, unused services, outdated libraries and known CVEs. Loading firmware at the correct base address in Ghidra is critical; the wrong address breaks every call and data reference.`
          )
        ]
      ),
      section(
        "malware",
        "alert-circle",
        "Kötü amaçlı yazılım analizine giriş",
        "Introduction to malware analysis",
        [
          p(
            `Kötü amaçlı yazılım analizi, tersine mühendisliğin en hassas alanıdır; çünkü analiz edilen kodun amacı bilinçli olarak zarar vermektir. Tüm çalışma izole VM'de, anlık görüntüyle ve tercihen internet olmadan yapılır. Önce statik triyaj (hash, tür, strings, import, packer tespiti), sonra kontrollü dinamik analiz (süreç, dosya, kayıt defteri, ağ) ve en sonunda bulguların raporlanması gelir.`,
            `Malware analysis is the most sensitive area of reverse engineering because the code being analysed is deliberately harmful. All work happens in an isolated VM with a snapshot and preferably no Internet. First static triage (hash, type, strings, imports, packer detection), then controlled dynamic analysis (processes, files, registry, network) and finally reporting findings.`
          ),
          table(
            ["Aşama", "Yapılanlar", "Çıktı"],
            ["Phase", "Activities", "Output"],
            [
              ["Statik triyaj", "Hash, dosya türü, paketleme (UPX), strings, import/export, YARA taraması", "Ön değerlendirme ve IOC adayları"],
              ["Unpacking", "UPX veya özel unpacker ile paketi açma, OEP bulma", "Gerçek kod ve daha okunabilir binary"],
              ["Davranış analizi", "Süreç ağacı, dosya/kayıt defteri değişiklikleri, servis ve zamanlanmış görevler", "Kalıcılık ve yürütme zinciri"],
              ["Ağ analizi", "DNS, HTTP/TLS, C2 adresleri, JA3, beacon aralıkları", "Ağ IOC ve iletişim protokolü"],
              ["Kod analizi", "Ghidra/IDA/x64dbg ile kritik fonksiyonları çözme", "Şifreleme, komut akışı, sınırlamalar"],
              ["Rapor", "Zaman çizelgesi, IOC, MITRE ATT&CK eşlemesi, öneriler", "Tespit ve müdahale için kullanılabilir belge"]
            ],
            [
              ["Static triage", "Hash, file type, packing (UPX), strings, imports/exports, YARA scan", "Initial assessment and candidate IOCs"],
              ["Unpacking", "Unpack with UPX or a custom unpacker, find OEP", "Real code and a more readable binary"],
              ["Behaviour analysis", "Process tree, file/registry changes, services and scheduled tasks", "Persistence and execution chain"],
              ["Network analysis", "DNS, HTTP/TLS, C2 addresses, JA3, beacon intervals", "Network IOCs and communication protocol"],
              ["Code analysis", "Resolve key functions with Ghidra/IDA/x64dbg", "Encryption, command flow, limitations"],
              ["Report", "Timeline, IOCs, MITRE ATT&CK mapping, recommendations", "Document usable for detection and response"]
            ]
          ),
          code(
            "Kötü amaçlı yazılım örneği için güvenli ilk adımlar (izole VM)",
            "Safe first steps for a malware sample (isolated VM)",
            `# Never run these on your host. Work inside the isolated VM only.
mkdir -p ~/malware-lab && cd ~/malware-lab
sha256sum sample.exe | tee sample.sha256
file sample.exe

# Check whether the sample is packed with UPX
upx -t sample.exe || true
# If packed and you accept the risk, unpack a copy
cp sample.exe sample-unpacked.exe
upx -d sample-unpacked.exe || true

# YARA rule scan example
yara -r rules/suspicious.yar sample.exe

# Inspect PE imports and sections without executing (pefile)
python3 - <<'PY'
import pefile, sys
pe = pefile.PE("sample.exe")
print("Entry point:", hex(pe.OPTIONAL_HEADER.AddressOfEntryPoint))
for section in pe.sections:
    print(section.Name.decode(errors="ignore").strip("\\x00"), hex(section.SizeOfRawData))
for entry in getattr(pe, "DIRECTORY_ENTRY_IMPORT", []):
    print(entry.dll.decode(errors="ignore"))
    for imp in entry.imports[:20]:
        print("  ", imp.name)
PY

# Start dynamic analysis only after snapshotting the VM.
# Capture traffic on the host-only interface with tcpdump/Wireshark.
sudo tcpdump -i eth0 -w capture.pcap`,
            `Zararlı yazılım örneklerini açık platformlara (VirusTotal dahil) yüklemek örneğin paylaşılmasına ve gizli bilgilerin sızmasına yol açabilir. Kurumsal veya gizli bir örnekse iç politikanızı uygulayın.`,
            `Uploading malware samples to public platforms (including VirusTotal) may share the sample and leak confidential data. For corporate or confidential samples follow your internal policy.`
          )
        ]
      ),
      section(
        "advanced",
        "layers",
        "İleri seviye konular: Android, .NET/Java, paketleme, anti-debug ve sembolik analiz",
        "Advanced topics: Android, .NET/Java, packing, anti-debug and symbolic analysis",
        [
          p(
            `Birçok modern hedef tek bir ham binary değildir: Android uygulamaları APK içinde DEX kodudur, .NET uygulamaları IL bayt kodudur, Java uygulamaları JAR/class dosyalarıdır, web uygulamaları JavaScript'tir. Bu ortamlarda önce uygun decompiler kullanılır (jadx/apktool, dnSpy/ILSpy, decompyle/cfr, browser devtools), ardından gerekiyorsa yerel kütüphanelere (JNI, P/Invoke) geçilir.`,
            `Many modern targets are not a single raw binary: Android apps are DEX code inside an APK, .NET apps are IL bytecode, Java apps are JAR/class files and web apps are JavaScript. Use the right decompiler first (jadx/apktool, dnSpy/ILSpy, decompyle/cfr, browser devtools), then move to native libraries (JNI, P/Invoke) if needed.`
          ),
          code(
            "Android APK ve .NET/Java örneklerini açma (kendi uygulamanızda)",
            "Unpacking Android APK and .NET/Java samples (your own apps)",
            `# Android: pull an installed APK and unpack it
adb shell pm path com.example.app
adb pull /data/app/.../base.apk ./base.apk
apktool d base.apk -o apk-out
jadx -d jadx-out base.apk

# Inspect manifest permissions and exported components
grep -E "uses-permission|exported" apk-out/AndroidManifest.xml | head -n 40

# .NET: decompile IL to C# with ilspycmd (install with dotnet tool)
ilspycmd sample.dll -o decompiled/

# Java: decompile a JAR with a decompiler such as cfr
java -jar cfr.jar sample.jar --outputdir cfr-out

# WebAssembly: inspect sections and imports
wasm-objdump -x sample.wasm | head -n 80

# Anti-debug / VM detection strings often reveal analysis awareness
strings -a sample.bin | grep -Ei "debugger|virtualbox|vmware|sandbox|ptrace|isdebuggerpresent" | head`,
            `Decompile edilen kod her zaman orijinal kaynakla aynı değildir; obfuscation, dinamik yükleme ve yerel kütüphaneler bazı mantığı gizler. Mobil uygulamalarda SSL pinning, root tespiti ve Play Integrity gibi kontroller ek adım gerektirir.`,
            `Decompiled code is never identical to the original source; obfuscation, dynamic loading and native libraries hide some logic. Mobile apps add SSL pinning, root detection and Play Integrity checks that need extra steps.`
          ),
          p(
            `İleri seviye teknikler arasında paketleme ve unpacking (UPX, Themida benzeri koruyucular), anti-debug ve anti-VM teknikleri, kod sanallaştırma, kontrol akışı bozma (control-flow flattening), sembolik yürütme (angr), fuzzing (AFL++), yama farkı analizi (patch diffing), protokol tersine mühendisliği ve ROP/exploit geliştirme sayılabilir. Bu teknikler puzzle parçaları gibidir: önce temel statik/dinamik analizi sağlam yapın, sonra ihtiyaca göre derinleşin.`,
            `Advanced techniques include packing and unpacking (UPX and commercial protectors), anti-debug and anti-VM tricks, code virtualisation, control-flow flattening, symbolic execution (angr), fuzzing (AFL++), patch diffing, protocol reverse engineering and ROP/exploit development. Think of these as puzzle pieces: first become solid at basic static/dynamic analysis, then deepen as needed.`
          ),
          callout(
            "warn",
            "Anti-analiz tuzaklarına hazır olun",
            "Be ready for anti-analysis traps",
            `Anti-debug kontrolleri (ptrace, IsDebuggerPresent, zamanlama ölçümü) debugger altında farklı davranışa yol açabilir. Önce bu kontrolleri tespit edip devre dışı bırakmayı veya doğru koşulları taklit etmeyi öğrenin. Yama yapmadan önce orijinal dosyanın hash'ini ve yedeklerini koruyun.`,
            `Anti-debug checks (ptrace, IsDebuggerPresent, timing measurement) can change behaviour under a debugger. First learn to find and bypass them or emulate the expected conditions. Keep the original hash and backups before patching.`
          )
        ]
      ),
      section(
        "automation",
        "terminal",
        "Python ile otomasyon: tekrarlayan analizi hızlandırmak",
        "Automation with Python: speeding up repetitive analysis",
        [
          p(
            `Manuel inceleme öğrenmek için şarttır, ancak gerçek işlerde yüzlerce fonksiyonu veya dosyayı taramak gerekir. Python; pefile/lief ile binary başlıklarını okumak, capstone ile disassembly parçalarını çözmek, r2pipe ile rizin/radare2'yi komutla yönetmek, yara-python ile kural taramak ve angr ile sembolik yürütme yapmak için yaygın kullanılır. Kod örneklerini kendi örneklerinizde ve izole ortamda çalıştırın.`,
            `Manual inspection is essential for learning, but real work often requires scanning hundreds of functions or files. Python is widely used with pefile/lief to read binary headers, capstone to disassemble code snippets, r2pipe to drive rizin/radare2, yara-python for rule scanning and angr for symbolic execution. Run examples on your own samples in an isolated environment.`
          ),
          code(
            "Python: PE import listesi ve şüpheli string taraması",
            "Python: PE import listing and suspicious string scan",
            `# pip install pefile capstone r2pipe yara-python
import pefile
import re

pe = pefile.PE("sample.exe")
print("Machine:", hex(pe.FILE_HEADER.Machine))
print("Entry point:", hex(pe.OPTIONAL_HEADER.AddressOfEntryPoint))

suspicious = re.compile(r"(http|cmd\\.exe|powershell|CreateRemoteThread|VirtualAlloc|socket|CryptEncrypt)", re.I)
for entry in getattr(pe, "DIRECTORY_ENTRY_IMPORT", []):
    dll = entry.dll.decode(errors="ignore")
    names = [imp.name.decode(errors="ignore") for imp in entry.imports if imp.name]
    hits = [n for n in names if suspicious.search(n)]
    if hits:
        print(dll, "->", hits)

# Extract printable strings from any binary
data = open("sample.bin", "rb").read()
for match in re.finditer(rb"[ -~]{6,}", data):
    text = match.group().decode("ascii", errors="ignore")
    if suspicious.search(text):
        print(hex(match.start()), text[:120])`,
            `Otomatik tarama sonuçları yanlış pozitif üretebilir; her ilginç bulguyu manuel olarak doğrulayın. Analiz betiklerinizde örnek dosyayı çalıştırmayın, yalnızca okuyun.`,
            `Automated scans produce false positives; verify every interesting finding manually. Analyse samples without executing them in your scripts; only read them.`
          )
        ]
      ),
      section(
        "practice",
        "list",
        "Pratik yol haritası, alıştırmalar ve sorun giderme",
        "Practical roadmap, exercises and troubleshooting",
        [
          p(
            `Tersine mühendislik öğrenmenin en etkili yolu küçük ve yasal hedeflerle başlamaktır. Kendi yazdığınız bir C programını derleyip tersine çevirin; ardından crackmes.one gibi platformlardaki başlangıç seviyesi crackme'leri, picoCTF'nin reverse kategorisini, Flare-On'un geçmiş yarışma sorularını ve OWASP MASTG'yi deneyin. Her hedefte amaç “flag'i bulmak” değil, kullandığınız yöntemi not etmek ve tekrar edilebilir hale getirmektir.`,
            `The most effective way to learn reverse engineering is to start with small, legal targets. Compile and reverse a C program you wrote; then try beginner crackmes on crackmes.one, the picoCTF reverse category, past Flare-On challenges and OWASP MASTG. In every target the goal is not just finding the flag but recording and making your method repeatable.`
          ),
          steps([
            [`Kendi C programınızı yazın: bir parola kontrolü, basit bir hesaplama ve dosya okuma içersin; -O0 ve -O2 ile derleyip karşılaştırın.`, `Write your own C program: a password check, a simple calculation and a file read; compile with -O0 and -O2 and compare.`],
            [`Statik araçlarla sembolleri, strings ve importları çıkarın; kritik fonksiyonu Ghidra'da bulup yeniden adlandırın.`, `Use static tools to extract symbols, strings and imports; find and rename the critical function in Ghidra.`],
            [`GDB/x64dbg ile kesme noktası koyun, kayıtçıları ve belleği inceleyin, koşulun nasıl oluştuğunu adım adım izleyin.`, `Set a breakpoint in GDB/x64dbg, inspect registers and memory, and trace step by step how the condition is formed.`],
            [`Bir baytı yamayı deneyin, yedeği geri yükleyin ve yamanın etkisini doğrulayın; hash'i not edin.`, `Try patching one byte, restore the backup and verify the effect; record the hash.`],
            [`Bulduğunuz her ipucunu (adres, fonksiyon, string) not dosyanıza yazın; 30 günlük düzenli pratik planı yapın.`, `Write every clue (address, function, string) to your notes file; keep a regular 30-day practice plan.`]
          ]),
          table(
            ["Sorun", "Olası neden", "Çözüm"],
            ["Problem", "Likely cause", "Fix"],
            [
              ["Ghidra yanlış fonksiyonları gösteriyor", "Yanlış base address veya analiz tamamlanmadı", "Binary'yi doğru adresle yeniden içe aktarın, Auto Analyze çalıştırın"],
              ["Debugger altında farklı davranış", "Anti-debug / zamanlama kontrolü", "ptrace/IsDebuggerPresent kontrollerini arayın, eklenti veya yama ile atlatın"],
              ["Program çöküyor", "Eksik DLL/kütüphane veya yanlış ortam", "Bağımlılıkları yükleyin, doğru VM/platform mimarisini kullanın"],
              ["Decompile çıktısı okunmuyor", "Stripped binary, obfuscation veya optimizasyon", "Sembolleri/desenleri tanıyın, dinamik izleme ve yama farkı ile karşılaştırın"],
              ["Firmware açılmıyor", "Şifreli/özel dosya sistemi veya yanlış çıkarım", "binwalk çıktısını ve entropiyi inceleyin, doğru dosya sistemi aracını kullanın"],
              ["Örnek zararlı çalıştı", "İzolasyon ihlali", "VM anlık görüntüsüne dönün, ağı kesin, ana makineyi tarayın"]
            ],
            [
              ["Ghidra shows wrong functions", "Wrong base address or unfinished analysis", "Reimport at the correct address, run Auto Analyze"],
              ["Different behaviour under debugger", "Anti-debug / timing check", "Look for ptrace/IsDebuggerPresent checks, bypass with a plugin or patch"],
              ["Program crashes", "Missing DLL/library or wrong environment", "Install dependencies, use the correct VM/platform architecture"],
              ["Decompiler output unreadable", "Stripped binary, obfuscation or optimisation", "Recognise symbols/patterns, compare with dynamic tracing and patch diffing"],
              ["Firmware will not open", "Encrypted/custom filesystem or wrong extraction", "Inspect binwalk output and entropy, use the right filesystem tool"],
              ["Sample executed on host", "Isolation failure", "Roll back the VM snapshot, disconnect the network, scan the host"]
            ]
          ),
          code(
            "Bir örneği analiz ederken kullandığınız komutları kaydetme",
            "Recording commands while analysing a sample",
            `# Keep a per-sample analysis journal in the isolated VM
mkdir -p ~/re-lab/samples/sample01
cd ~/re-lab/samples/sample01
printf "%s\\n" "# Sample 01" "Source: own test binary" "Date: $(date -I)" "SHA256: $(sha256sum ../sample.bin | cut -d' ' -f1)" > notes.md

# Append every important command and observation
echo 'file sample.bin' >> commands.txt
file ../sample.bin >> observations.txt
strings -a -n 6 ../sample.bin | grep -Ei "pass|flag|error" >> observations.txt

# Export a quick report skeleton
cat notes.md observations.txt`,
            `Not tutmak isteğe bağlı bir alışkanlık değildir; aynı örneğe bir hafta sonra döndüğünüzde zaman kazandırır. Kurumsal işlerde her adımın kanıtı ve tarihi önemlidir.`,
            `Keeping notes is not optional; it saves time when you return to the same sample a week later. In professional work, the evidence and timestamp of every step matters.`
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
            `Aşağıdaki iki ana video tersine mühendisliğe girişi iki dilde sunar: ilki İngilizce olarak temel kavramları, araçları ve öğrenme yolunu anlatır; ikincisi Türkçe olarak tersine mühendisliğin ne olduğunu ve mühendislik yaklaşımını ele alır. Ek videolarda İngilizce olarak debugger ile pratik bir örnek, Türkçe olarak ise siber eğitim serisinde tersine mühendislik temelleri ve araçları anlatılır.`,
            `The two main videos introduce reverse engineering in two languages: the first covers basic concepts, tools and a learning path in English; the second discusses what reverse engineering is and its engineering approach in Turkish. The extras show a practical debugger example in English and reverse engineering fundamentals and tools in a Turkish cybersecurity series.`
          ),
          videos("", "", "", "", [
            video(
              "U4k5Upct680",
              "Reverse Engineering: A Beginner's Guide",
              "Reverse Engineering: A Beginner's Guide",
              "Zilox (İngilizce)",
              "Zilox (English)",
              "Tersine mühendisliğin ne olduğunu, Ghidra gibi araçları, assembly ve debugger temellerini ve öğrenme aşamalarını anlatır.",
              "Explains what reverse engineering is, tools such as Ghidra, assembly and debugger basics and learning stages."
            ),
            video(
              "CSpaOv_2kzQ",
              "Tersine Mühendislik Nedir? | Tersine Mühendisliğe Giriş Serisi #1",
              "Tersine Mühendislik Nedir? | Tersine Mühendisliğe Giriş Serisi #1",
              "ARMADA YAZILIM (Türkçe)",
              "ARMADA YAZILIM (Turkish)",
              "Tersine mühendisliğin tanımını, tasarım/imalat ve yazılım alanlarındaki kullanımını Türkçe olarak ele alır.",
              "Discusses the definition of reverse engineering and its use in design/manufacturing and software in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak koşullu atlamaları ve debugger kullanımını pratik bir C örneği üzerinden gösterir; ikincisi Türkçe olarak siber eğitim serisinde tersine mühendisliğin temellerini ve kullanılan uygulamaları tanıtır.`,
            `Two extras: the first demonstrates conditional jumps and debugger use with a practical C example in English; the second introduces reverse engineering fundamentals and tools in a Turkish cybersecurity series.`,
            [
              video(
                "95aTDECt-1Q",
                "Reverse Engineering Tutorial - from zero to advance",
                "Reverse Engineering Tutorial - from zero to advance",
                "Fixbyte (İngilizce)",
                "Fixbyte (English)",
                "Basit bir C programında JE/JNE gibi koşullu atlamaları, Zero Flag mantığını ve x64dbg ile yama yapmayı gösterir.",
                "Shows conditional jumps such as JE/JNE, Zero Flag logic and patching with x64dbg in a simple C program."
              ),
              video(
                "MRLd17MEFwk",
                "DÜSİBER: Siber Eğitim Serisi II – Tamer Burak Telseren ile Tersine Mühendislik",
                "DÜSİBER: Siber Eğitim Serisi II – Tamer Burak Telseren ile Tersine Mühendislik",
                "DÜSİBER (Türkçe)",
                "DÜSİBER (Turkish)",
                "Tersine mühendislik nedir, yazılımda nasıl başlanır, hangi araçlar kullanılır sorularını eğitim formatında ele alır.",
                "Covers what reverse engineering is, how to start in software and which tools are used in a training format."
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
            `Aşağıdaki sekiz resmi kaynak; Ghidra, x64dbg, rizin, ELF/PE belgeleri, Frida ve yasal pratik platformu hakkında birincil başvuru kaynağınızdır. Araçları yalnızca resmi sitelerinden veya güvenilir paket depolarından indirin; rastgele üçüncü taraf paketlerinden kaçının.`,
            `The eight official resources below are your primary references for Ghidra, x64dbg, rizin, ELF/PE documentation, Frida and a legal practice platform. Download tools only from their official sites or trusted package repositories, and avoid random third-party builds.`
          ),
          links("", "", [
            ext("https://ghidra-sre.org/", "Ghidra", "NSA tarafından geliştirilen açık kaynak tersine mühendislik aracının resmi sitesi.", "Official site of the open-source reverse engineering tool developed by the NSA."),
            ext("https://github.com/NationalSecurityAgency/ghidra", "Ghidra (GitHub)", "Kaynak kodu, sürüm notları, eklentiler ve sorun takibi.", "Source code, release notes, extensions and issue tracker."),
            ext("https://x64dbg.com/", "x64dbg", "Windows için açık kaynak x64/x32 debugger ve eklenti ekosistemi.", "Open-source x64/x32 debugger and plugin ecosystem for Windows."),
            ext("https://rizin.re/", "Rizin", "radare2 tabanlı açık kaynak binary analiz çerçevesi ve komut satırı araçları.", "Open-source binary analysis framework and CLI tools based on radare2."),
            ext("https://learn.microsoft.com/en-us/windows/win32/debug/pe-format", "Microsoft — PE Format", "Windows yürütülebilir dosya biçiminin resmi yapı belgesi.", "Official structure specification of the Windows executable format."),
            ext("https://man7.org/linux/man-pages/man5/elf.5.html", "Linux man-pages — ELF(5)", "ELF başlıkları, bölümler ve segmentler için referans.", "Reference for ELF headers, sections and segments."),
            ext("https://frida.re/docs/home/", "Frida Documentation", "Dinamik enstrümantasyon, kanca (hook) ve script API belgeleri.", "Dynamic instrumentation, hooking and scripting API documentation."),
            ext("https://crackmes.one/", "crackmes.one", "Yasal tersine mühendislik alıştırmaları ve crackme arşivi.", "Legal reverse engineering exercises and a crackme archive.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideReverseEngineering]);
})();
