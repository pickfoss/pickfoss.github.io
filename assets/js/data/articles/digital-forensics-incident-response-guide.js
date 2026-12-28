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

  var guideForensics = {
    id: "digital-forensics-incident-response-guide",
    category: "privacy-security",
    order: 16.5,
    icon: "hard-drive",
    tone: "plum",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 74,
    level: L("İleri", "Advanced"),
    title: L(
      "Dijital Adli İnceleme ve Olay Müdahalesi: Disk, Bellek, Ağ ve Zincir Kaydı",
      "Digital Forensics and Incident Response: Disk, Memory, Network and Chain of Custody"
    ),
    summary: L(
      "Olay müdahalesi ve adli bilişimin eksiksiz teknik rehberi: güvenli laboratuvar, delil bütünlüğü ve zincir kaydı, uçucu veri toplama, disk imajı ve write blocker, Autopsy/Sleuth Kit, LiME/Volatility ile bellek analizi, Suricata/Zeek ile ağ günlükleri, Windows ve Linux kalıcılık noktaları, Plaso zaman çizelgesi, mobil/bulut incelemesi, raporlama ve yasal sınırlar.",
      "A complete technical guide to incident response and digital forensics: a secure lab, evidence integrity and chain of custody, volatile data collection, disk imaging and write blockers, Autopsy/Sleuth Kit, memory analysis with LiME/Volatility, network logs with Suricata/Zeek, Windows and Linux persistence points, Plaso timelines, mobile/cloud examination, reporting and legal boundaries."
    ),
    highlights: L(
      [
        "Olay müdahalesi yaşam döngüsü ve adli inceleme süreci (NIST SP 800-61/86)",
        "Write blocker, hash, delil kopyası, read-only mount ve zincir kaydı formu",
        "Autopsy/Sleuth Kit, Volatility 3, Plaso ve canlı sistem yanıtı komutları",
        "Windows olay günlükleri, Sysmon, PowerShell, registry ve Linux denyelenleri",
        "Ağ günlükleri, PCAP, Zeek, raporlama, bilirkişi etiği ve mahkemeye uygunluk"
      ],
      [
        "Incident response lifecycle and forensic process (NIST SP 800-61/86)",
        "Write blocker, hashing, evidence copy, read-only mount and chain of custody",
        "Autopsy/Sleuth Kit, Volatility 3, Plaso and live-response commands",
        "Windows event logs, Sysmon, PowerShell, registry and Linux artefacts",
        "Network logs, PCAP, Zeek, reporting, expert ethics and court admissibility"
      ]
    ),
    tags: L(
      ["Adli bilişim", "DFIR", "Olay müdahalesi", "Autopsy", "Volatility", "Plaso", "Zeek", "Zincir kaydı", "Delil"],
      ["Digital forensics", "DFIR", "Incident response", "Autopsy", "Volatility", "Plaso", "Zeek", "Chain of custody", "Evidence"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "DFIR nedir, adli inceleme neyi kanıtlar ve yasal sınır nerede?",
        "What is DFIR, what does forensics prove and where is the legal line?",
        [
          p(
            `Dijital adli inceleme (digital forensics), bir olayı veya suç iddiasını teknik olarak yeniden kurmak için dijital veriyi bilimsel, tekrarlanabilir ve bütünlüğü korunmuş biçimde toplama, inceleme ve raporlama sürecidir. Olay müdahalesi (incident response) ise bir güvenlik ihlalinin etkisini sınırlamak, nedeni ortadan kaldırmak ve sistemi güvenle ayağa kaldırmak için yürütülen operasyonel süreçtir. DFIR, bu iki alanın kesişiminde çalışır: müdahale ederken kanıtı bozmamak, kanıtı incelerken operasyonu durdurmamak gerekir.`,
            `Digital forensics is the scientific, repeatable and integrity-preserving collection, examination and reporting of digital data to reconstruct an event or allegation. Incident response is the operational process of limiting the impact of a security breach, removing its cause and safely restoring systems. DFIR works where the two overlap: do not destroy evidence while responding, and do not stop operations unnecessarily while examining evidence.`
          ),
          p(
            `Adli inceleme şu sorulara yanıt arar: Ne oldu, ne zaman oldu, hangi sistem ve hesaplar etkilendi, saldırgan nasıl girdi, hangi veriler erişildi veya sızdırıldı, hangi kalıcılık mekanizmaları bırakıldı ve kanıt bunu nasıl destekliyor? İyi bir rapor yalnızca araç çıktısı değildir; kanıt zincirini, yöntemi, sınırlamaları ve alternatif açıklamaları açıkça belirtir.`,
            `A forensic investigation answers: what happened, when, which systems and accounts were affected, how the attacker got in, which data was accessed or exfiltrated, which persistence mechanisms were left and how the evidence supports this. A good report is not a tool dump; it clearly states the evidence chain, methodology, limitations and alternative explanations.`
          ),
          callout(
            "warn",
            "Yetki, gizlilik ve bütünlük",
            "Authorisation, privacy and integrity",
            `Yalnızca sahibi olduğunuz veya yazılı yetkiniz bulunan sistemleri inceleyin. Çalışan cihazlarda kişisel veriler (e-posta, tarayıcı geçmişi, sağlık, özel mesajlar) bulunur; KVKK/GDPR gibi düzenlemeler kapsamında veri minimizasyonu, saklama süresi ve erişim kontrolü uygulayın. Kanıtı değiştirme şüphesi doğuracak işlemlerden kaçının: orijinal diske yazmayın, kanıtı hash ile kaydedin ve her adımı zaman damgasıyla belgeleyin. Kötü amaçlı yazılım örneklerini ana makinede çalıştırmayın.`,
            `Investigate only systems you own or are authorised for in writing. Devices contain personal data (email, browser history, health, private messages); apply data minimisation, retention limits and access control under laws such as GDPR/KVKK. Avoid actions that raise doubt about evidence integrity: never write to the original disk, hash evidence and document every step with timestamps. Never run malware samples on your host machine.`
          ),
          p(
            `Bu rehber ileri seviye bir okuyucuya teknik yöntemleri öğretir; hukuki görüş vermez. Mahkemeye sunulacak bir incelemede yerel mevzuat, delil toplama yetkisi, bilirkişilik kuralları ve avukat yönlendirmesi gerekir. Teknik bulgu ile hukuki sonuç ayrı şeylerdir: “disk imajında silinmiş dosya kalıntısı var” teknik bir bulgudur; bunun kim tarafından ne zaman silindiği ayrı kanıt ve yorum gerektirir.`,
            `This guide teaches technical methods to an advanced reader; it is not legal advice. For investigations that may go to court, local law, collection authority, expert-witness rules and legal counsel are required. Technical findings and legal conclusions are different: "there are deleted-file remnants in the disk image" is a technical finding; who deleted them and when needs separate evidence and interpretation.`
          ),
          links("Sitedeki ilgili rehberler", "Related guides on the site", [
            pageLink(
              "article",
              "advanced-network-security-lab-guide",
              "İleri ağ güvenliği laboratuvarı",
              "Advanced network security lab",
              "Bu rehberde üretilen firewall/Suricata/Zeek günlüklerini analiz etmek için.",
              "For analysing the firewall/Suricata/Zeek logs produced in that guide."
            ),
            pageLink(
              "article",
              "reverse-engineering-guide",
              "Tersine mühendislik rehberi",
              "Reverse engineering guide",
              "Bellekten çıkarılan zararlı yazılımı statik/dinamik analiz etmek için.",
              "For static/dynamic analysis of malware extracted from memory."
            ),
            pageLink(
              "article",
              "privacy-and-security-guide",
              "Gizlilik ve güvenlik rehberi",
              "Privacy and security guide",
              "Olayların önlenmesi, izolasyon ve veri koruma temelleri.",
              "Prevention, isolation and data protection fundamentals."
            ),
            pageLink(
              "article",
              "network-security-and-pentest-basics",
              "Ağ güvenliği ve pentest temelleri",
              "Network security and pentest basics",
              "Saldırı yüzeyi, keşif ve savunma tarafının temelleri.",
              "Attack surface, discovery and defensive fundamentals."
            )
          ])
        ]
      ),
      section(
        "lab",
        "shield-check",
        "Adli inceleme laboratuvarı: donanım, yazılım, izolasyon ve kayıt",
        "The forensic lab: hardware, software, isolation and records",
        [
          p(
            `Adli inceleme laboratuvarı, kanıtın bütünlüğünü koruyacak fiziksel ve mantıksal kontrollerin bir arada olduğu ortamdır. Analiz makinenizde ağ erişimi sınırlı olmalı, örnekler yalnızca kopya üzerinden incelenmeli, kanıt diskleri yazma engelleyici (write blocker) veya salt okunur bağlantı ile erişilmeli ve her işlem bir olay günlüğüne yazılmalıdır. Analiz için ayrı bir çalışma alanı, yeterli depolama, yedekli RAID/NAS ve şifreli arşiv kullanın.`,
            `A forensic lab combines the physical and logical controls needed to preserve evidence integrity. Your analysis machine should have restricted network access, samples should be examined only from copies, evidence disks should be accessed through a write blocker or read-only connection and every action should be written to an activity log. Use a separate workspace, enough storage, redundant RAID/NAS and encrypted archives.`
          ),
          table(
            ["Bileşen", "Öneri", "Amaç / not"],
            ["Component", "Recommendation", "Purpose / note"],
            [
              ["Write blocker", "Donanımsal (Tableau, Kanguru) veya yazılımsal salt okunur bağlantı", "Orijinal diske yazmayı fiziksel olarak engeller"],
              ["Analiz iş istasyonu", "Ayrı, güncel, şifreli disk; ağ yalnızca gerekliyse", "Bulaşma ve dış sızıntı riskini azaltır"],
              ["Adli Linux", "REMnux, CAINE, Tsurugi veya temiz Debian + araçlar", "Bilinen araç setleri ve tekrarlanabilir ortam"],
              ["Windows analiz VM'i", "FLARE VM, temiz Windows + Sysinternals/FTK", "PE, registry, event log ve bellek analizi"],
              ["Delil deposu", "Kilitli dolap, şifreli NAS, erişim kaydı", "Zincir kaydı ve yetkisiz erişimin önlenmesi"],
              ["Araçlar", "Autopsy, Sleuth Kit, Volatility 3, Plaso, dc3dd, Zeek, Wireshark, Velociraptor", "Disk, bellek, zaman çizelgesi, ağ ve uç nokta incelemesi"],
              ["Kayıt", "Vaka klasörü, hash listesi, zincir kaydı formu, saat dilimi ve NTP", "Kanıtın tekrarlanabilirliği ve mahkemeye uygunluğu"]
            ],
            [
              ["Write blocker", "Hardware (Tableau, Kanguru) or software read-only connection", "Physically prevents writes to the original disk"],
              ["Analysis workstation", "Separate, up-to-date, encrypted disk; network only when needed", "Reduces contamination and exfiltration risk"],
              ["Forensic Linux", "REMnux, CAINE, Tsurugi or clean Debian + tools", "Known toolset and reproducible environment"],
              ["Windows analysis VM", "FLARE VM, clean Windows + Sysinternals/FTK", "PE, registry, event log and memory analysis"],
              ["Evidence storage", "Locked cabinet, encrypted NAS, access log", "Chain of custody and prevention of unauthorised access"],
              ["Tools", "Autopsy, Sleuth Kit, Volatility 3, Plaso, dc3dd, Zeek, Wireshark, Velociraptor", "Disk, memory, timeline, network and endpoint examination"],
              ["Records", "Case folder, hash list, chain-of-custody form, timezone and NTP", "Reproducibility and court admissibility"]
            ]
          ),
          code(
            "Vaka klasörü, hash kaydı ve kanıt bütünlüğü iskeleti",
            "Case folder, hash record and evidence integrity skeleton",
            `# Never work directly on the original evidence. Create a read-only case layout.
export CASE="2026-001"
sudo mkdir -p /cases/$CASE/{evidence,working,analysis,exports,reports,logs}
sudo chown -R "$USER":"$USER" /cases/$CASE
chmod -R u+rwX,go-rwx /cases/$CASE

# Record environment and tool versions at the start of the case
date -u +"%Y-%m-%dT%H:%M:%SZ" | tee /cases/$CASE/logs/case-start.txt
uname -a >> /cases/$CASE/logs/case-start.txt
python3 --version >> /cases/$CASE/logs/case-start.txt
vol --version 2>/dev/null >> /cases/$CASE/logs/case-start.txt || true
autopsy --version 2>/dev/null >> /cases/$CASE/logs/case-start.txt || true

# Hash every acquired evidence file and store a manifest
cd /cases/$CASE/evidence
sha256sum * > ../logs/evidence-sha256.txt
sha512sum * > ../logs/evidence-sha512.txt

# Verify again later and compare (no output means identical)
sha256sum -c ../logs/evidence-sha256.txt

# Check connected block devices BEFORE plugging the evidence disk
lsblk -o NAME,SIZE,MODEL,SERIAL,FSTYPE,MOUNTPOINTS
# After connecting, identify the exact device by serial number/model
sudo dmesg | tail -n 30`,
            `Blok aygıt adları (/dev/sdb gibi) makineye göre değişir ve yanlış diske yazmak felakete yol açar. Model, seri numarası ve boyutu üçlüsünü doğrulamadan tek bir yazma komutu çalıştırmayın.`,
            `Block device names (/dev/sdb and similar) change between machines and writing to the wrong disk is a disaster. Never run a write command without verifying the model, serial number and size together.`
          ),
          p(
            `Kanıt toplarken saat dilimi ve NTP durumunu kaydedin; farklı sistemlerin günlüklerini karşılaştırırken UTC kullanın. Olay günlüğü (case log) her komutu, komutu çalıştıran kişiyi, zamanı ve sonucu içermelidir. Bu disiplin, aylar sonra aynı bulgunun tekrar üretilebilmesini ve raporun savunulabilmesini sağlar.`,
            `Record timezone and NTP status when collecting evidence; use UTC when comparing logs from different systems. The case log should contain every command, who ran it, when and the result. This discipline makes the same finding reproducible months later and the report defensible.`
          )
        ]
      ),
      section(
        "response",
        "activity",
        "Olay müdahalesi yaşam döngüsü: hazırlık, tespit, sınırlama, iyileştirme",
        "Incident response lifecycle: preparation, detection, containment, recovery",
        [
          p(
            `NIST SP 800-61 olay müdahalesini dört ana aşamada ele alır: hazırlık; tespit ve analiz; sınırlama, kök nedenin giderilmesi ve kurtarma; olay sonrası etkinlikler. Uygulamada bu aşamalar sıralı değil döngüseldir: sınırlama sırasında yeni bir tespit olabilir, kurtarma sırasında yeniden bulaşma görülebilir. Her aşamada kanıtı korumak ve kararları kaydetmek esastır.`,
            `NIST SP 800-61 describes incident response in four main phases: preparation; detection and analysis; containment, eradication and recovery; and post-incident activity. In practice these phases loop rather than run linearly: containment can reveal new detection, and recovery can show reinfection. Preserving evidence and recording decisions is essential at every phase.`
          ),
          table(
            ["Aşama", "Amaç", "Teknik çıktı", "Adli not"],
            ["Phase", "Goal", "Technical output", "Forensic note"],
            [
              ["Hazırlık", "Playbook, iletişim listesi, yedek, izleme, tatbikat", "Olay müdahale planı, varlık envanteri, erişim matrisi", "Delil toplama kiti ve write blocker hazır"],
              ["Tespit ve analiz", "Alarmı doğrulamak, kapsamı belirlemek", "Zaman çizelgesi, etkilenen host/hesap listesi, IOC", "Uçucu veriyi kaydetmeden kapatma"],
              ["Sınırlama", "Yayılmayı durdurmak", "Ağ izolasyonu, hesap kilitleme, trafik engelleme", "İzolasyon öncesi bellek/bağlantı kaydı al"],
              ["Kök neden giderme", "Kalıcılığı kaldırmak, yamayı uygulamak", "Zararlı yazılım kaldırma, kimlik bilgisi değişimi, yama", "Silmeden önce imaj/kopya al"],
              ["Kurtarma", "Güvenli üretime dönüş", "Temiz imaj/geri yükleme, test, izleme", "Temiz olduğu doğrulanana kadar izleme"],
              ["Olay sonrası", "Öğrenmek, süreci iyileştirmek", "Ders çıkarılanlar, yeni tespit kuralları, rapor", "Rapor ve kanıt saklama süresi"]
            ],
            [
              ["Preparation", "Playbook, contact list, backup, monitoring, exercises", "Incident response plan, asset inventory, access matrix", "Evidence kit and write blocker ready"],
              ["Detection & analysis", "Verify the alert, determine scope", "Timeline, affected host/account list, IOCs", "Do not power off before capturing volatile data"],
              ["Containment", "Stop the spread", "Network isolation, account lockout, traffic blocking", "Capture memory/connections before isolation"],
              ["Eradication", "Remove persistence, apply fixes", "Malware removal, credential rotation, patch", "Take an image/copy before deleting"],
              ["Recovery", "Return to safe production", "Clean image/restore, testing, monitoring", "Monitor until clean state is verified"],
              ["Post-incident", "Learn and improve", "Lessons learned, new detection rules, report", "Report and evidence retention period"]
            ]
          ),
          p(
            `Uçucu veri (RAM, ağ bağlantıları, çalışan süreçler, oturumlar) makine kapatıldığında kaybolur. Bu yüzden olay müdahalesinde ilk kural “makineyi hemen kapatma”dır. Önce bellek ve bağlantı durumunu kaydedin, disk imajı için write blocker kullanın, sonra izole edin. Fidye yazılımı gibi aktif şifreleme varsa ağdan ayırma (kabloyu çekme) kapatmadan daha hızlı ve daha az veri kaybına yol açar.`,
            `Volatile data (RAM, network connections, running processes, sessions) disappears when a machine is powered off. The first rule of incident response is therefore “do not power off immediately”. Capture memory and connection state first, use a write blocker for disk imaging, then isolate. With active encryption such as ransomware, disconnecting from the network (pulling the cable) is faster and loses less data than shutting down.`
          ),
          callout(
            "tip",
            "Playbook olmadan müdahale edilmez",
            "Do not respond without a playbook",
            `Her olay türü için kısa bir playbook hazırlayın: fidyel yazılım, hesap ele geçirme, veri sızıntısı, web kabuğu, yetkisiz cihaz. Playbook; ilk 30 dakikada kimin ne yapacağını, hangi bilgilerin kaydedileceğini, kime haber verileceğini ve geri dönüş kriterlerini yazsın.`,
            `Prepare a short playbook for each incident type: ransomware, account takeover, data leak, web shell, unauthorised device. It should state who does what in the first 30 minutes, what information to record, who to notify and rollback criteria.`
          )
        ]
      ),
      section(
        "volatile-data",
        "terminal",
        "Uçucu veri toplama: canlı Linux ve Windows sistem yanıtı",
        "Volatile data collection: live Linux and Windows response",
        [
          p(
            `Canlı sistem yanıtı, sistemi kapatmadan önce kaybolacak veriyi toplamaktır. RFC 3227'nin “uçuculuk sırası” (order of volatility) yaklaşımına göre önce CPU kayıtçıları/önbellek, RAM ve ARP önbelleği, sonra ağ bağlantıları ve çalışan süreçler, ardından geçici dosya sistemleri, disk ve uzak günlükler gelir. Her komut sistemi bir miktar değiştirir; bu nedenle komutları önceden hazırlanmış bir betik veya güvenilir araçla çalıştırın ve çıktıyı harici bir kanıt diskine yazın.`,
            `Live response collects data that would disappear before shutdown. RFC 3227's order of volatility runs from CPU registers/cache, RAM and ARP cache to network connections and running processes, then temporary filesystems, disk and remote logs. Every command changes the system slightly; therefore run commands from a prepared script or trusted tool and write output to an external evidence disk.`
          ),
          code(
            "Linux canlı yanıt: salt okunur bilgi toplama betiği",
            "Linux live response: read-only information collection script",
            `#!/usr/bin/env bash
# live-response-linux.sh - run from a trusted USB tool on the suspect host if possible
# Usage: sudo ./live-response-linux.sh /mnt/evidence/USB123
set -u
OUT="\${1:-/mnt/evidence/live-$(hostname)-$(date -u +%Y%m%dT%H%M%SZ)}"
mkdir -p "$OUT"
exec > >(tee "$OUT/session.log") 2>&1

echo "=== CASE METADATA ==="
date -u +"%Y-%m-%dT%H:%M:%SZ"
hostname
uname -a
uptime
cat /etc/os-release

echo "=== USERS AND SESSIONS ==="
w
who -a
last -a | head -n 50
lastb -a 2>/dev/null | head -n 20

echo "=== PROCESSES ==="
ps -eo user,pid,ppid,lstart,stat,args --sort=start_time

echo "=== NETWORK ==="
ip -br addr
ip route
ip neigh
ss -tulpn
ss -tnp
lsof -nP -i 2>/dev/null | head -n 200

echo "=== MOUNTS AND DISK ==="
mount
df -h
lsblk -o NAME,SIZE,MODEL,SERIAL,FSTYPE,MOUNTPOINTS

echo "=== SERVICES AND TIMERS ==="
systemctl list-units --type=service --all --no-pager
systemctl list-timers --all --no-pager

echo "=== SCHEDULED TASKS ==="
for u in /var/spool/cron/crontabs/* /etc/crontab /etc/cron.d/*; do
  [ -f "$u" ] && echo "--- $u" && cat "$u"
done

echo "=== RECENT LOGS ==="
journalctl --no-pager -n 300
ls -la /var/log

echo "=== HASHES OF COLLECTED OUTPUT ==="
find "$OUT" -type f -exec sha256sum {} + > "$OUT/sha256sums.txt"
cat "$OUT/sha256sums.txt"`,
            `Canlı sistemde /proc, /sys ve komutların kendisi durumu biraz değiştirir. Betiği mümkünse salt okunur bir USB'den çalıştırın, çıktıyı harici diske yazın ve ilk satırda UTC zaman damgası tutun. Şüpheli sisteme araç kurmayın; kendi güvenilir USB'nizi kullanın.`,
            `On a live system /proc, /sys and the commands themselves change state slightly. Run the script from a read-only USB where possible, write output to an external disk and keep a UTC timestamp on the first line. Do not install tools on the suspect system; use your own trusted USB.`
          ),
          code(
            "Windows canlı yanıt: PowerShell ile uçucu bilgi ve olay günlükleri",
            "Windows live response: volatile information and event logs with PowerShell",
            `# Run PowerShell as Administrator. Prefer a trusted read-only USB toolkit.
$out = "E:\\evidence\\live-" + $env:COMPUTERNAME + "-" + (Get-Date -Format "yyyyMMddTHHmmssZ")
New-Item -ItemType Directory -Path $out | Out-Null

"=== SYSTEM ===" | Out-File "$out\\session.txt"
Get-Date -Format o | Out-File "$out\\session.txt" -Append
Get-ComputerInfo | Out-File "$out\\systeminfo.txt"
Get-CimInstance Win32_OperatingSystem | Out-File "$out\\os.txt"

"=== PROCESSES ===" | Out-File "$out\\processes.txt"
Get-CimInstance Win32_Process | Select-Object ProcessId,ParentProcessId,CreationDate,Name,ExecutablePath,CommandLine |
  Format-List | Out-File "$out\\processes.txt" -Append

"=== NETWORK ===" | Out-File "$out\\network.txt"
Get-NetTCPConnection -State Established,Listen | Sort-Object State,LocalPort |
  Out-File "$out\\network.txt" -Append
Get-NetUDPEndpoint | Out-File "$out\\network.txt" -Append
ipconfig /all | Out-File "$out\\network.txt" -Append
arp -a | Out-File "$out\\network.txt" -Append

"=== USERS AND LOGONS ===" | Out-File "$out\\users.txt"
Get-LocalUser | Out-File "$out\\users.txt" -Append
quser 2>$null | Out-File "$out\\users.txt" -Append
Get-CimInstance Win32_LoggedOnUser | Out-File "$out\\users.txt" -Append

"=== PERSISTENCE ===" | Out-File "$out\\persistence.txt"
Get-CimInstance Win32_StartupCommand | Out-File "$out\\persistence.txt" -Append
Get-ScheduledTask | Out-File "$out\\persistence.txt" -Append
Get-Service | Where-Object { $_.Status -eq "Running" } | Out-File "$out\\services.txt"

"=== LIVE EVENT LOG EXPORT ==="
wevtutil epl Security "$out\\Security.evtx"
wevtutil epl System "$out\\System.evtx"
wevtutil epl Application "$out\\Application.evtx"
wevtutil epl "Microsoft-Windows-PowerShell/Operational" "$out\\PowerShell-Operational.evtx" 2>$null
wevtutil epl "Microsoft-Windows-Sysmon/Operational" "$out\\Sysmon-Operational.evtx" 2>$null

# Hash the output folder contents for integrity
Get-ChildItem -Recurse -File $out | Get-FileHash -Algorithm SHA256 |
  Select-Object Hash,Path | Out-File "$out\\sha256sums.txt"`,
            `Windows'ta olay günlüklerini dışa aktarmak (wevtutil epl) orijinal günlükleri silmez; ancak olay günlüğü servisinin dolmasını önlemek için önce dışa aktarma yapın. Canlı sistemde çalışan her araç sisteme yeni süreçler ekler; bunu rapora yazın.`,
            `Exporting event logs on Windows with wevtutil epl does not delete the original logs, but export before the log service rolls over. Every tool run on a live system adds processes; document that in the report.`
          ),
          callout(
            "warn",
            "Canlı yanıt sistemi değiştirir",
            "Live response changes the system",
            `Canlı yanıt, delilin bir kısmını doğal olarak değiştirir (son erişim zamanları, çalışan süreçler, günlükler). Bu yüzden canlı yanıtı yalnızca kaybolacak veri için kullanın, mümkünse önce bellek imajı alın ve tüm komutları zaman damgasıyla kaydedin.`,
            `Live response inevitably changes some evidence (last access times, running processes, logs). Use it only for data that would otherwise be lost, capture a memory image first where possible and record every command with a timestamp.`
          )
        ]
      ),
      section(
        "disk-image",
        "hard-drive",
        "Disk imajı: write blocker, doğrulama, salt okunur bağlama ve Sleuth Kit",
        "Disk imaging: write blocker, verification, read-only mounting and Sleuth Kit",
        [
          p(
            `Adli disk imajı, bir depolama aygıtının sektör sektör bayt kopyasıdır; boş alan, silinmiş dosya kalıntıları ve dosya sistemi üst verisi dahil her şeyi içerir. Orijinal aygıt bir write blocker arkasından bağlanır veya '-o ro' ile salt okunur okunur. İmajlama aracı okuma sırasında SHA-256/SHA-512 özeti hesaplar; kaynak ve hedef özetleri eşleşmelidir. İmaj sıkıştırılmış ve parçalı (E01, AFF4) veya ham (dd/raw) olabilir; her iki durumda da hangi aracın hangi sürümle kullanıldığını kaydedin.`,
            `A forensic disk image is a sector-by-sector byte copy of a storage device; it contains everything including free space, deleted-file remnants and filesystem metadata. Connect the original device behind a write blocker or read it with -o ro. Imaging tools compute a SHA-256/SHA-512 digest while reading; the source and destination hashes must match. Images may be compressed and split (E01, AFF4) or raw (dd/raw); in both cases record which tool and version was used.`
          ),
          code(
            "Linux'ta imaj alma, doğrulama ve read-only bağlama",
            "Imaging, verification and read-only mounting on Linux",
            `# 1) Identify the source device by model/serial/size. NEVER guess.
lsblk -o NAME,SIZE,MODEL,SERIAL,FSTYPE,MOUNTPOINTS

# 2) Read-only raw image with built-in hashing (does not write to source)
sudo dc3dd if=/dev/sdb of=/cases/2026-001/evidence/disk.raw \\
  hash=sha256 hash=sha512 log=/cases/2026-001/logs/dc3dd.log

# 3) Or create a compressed E01 image (libewf)
sudo ewfacquire -t /cases/2026-001/evidence/disk -f encase6 -c deflate:fast \\
  -S 2GiB -u /dev/sdb

# 4) Verify source and image hashes match
sha256sum /cases/2026-001/evidence/disk.raw
cat /cases/2026-001/logs/dc3dd.log

# 5) Mount the raw image read-only. For a partitioned image, find partition offset.
sudo mmls /cases/2026-001/evidence/disk.raw
# Example: first partition starts at sector 2048; mount with offset 1048576
sudo mount -o ro,noatime,noload,loop,offset=1048576 \\
  /cases/2026-001/evidence/disk.raw /mnt/evidence
# If the filesystem is XFS, noload avoids replaying the log; for ext4 use ro,noload.

# 6) List filesystem and files with Sleuth Kit (does not need mounting)
fsstat /cases/2026-001/evidence/disk.raw
fls -r -p -o 2048 /cases/2026-001/evidence/disk.raw | head -n 100
istat /cases/2026-001/evidence/disk.raw 2048 | head -n 40`,
            `Offset değeri (2048 sektör = 1048576 bayt) her diskte farklıdır; mmls çıktısına göre hesaplayın. NTFS imajını Linux'ta salt okunur bağlarken ntfs-3g/ntfs3 kullanın; asla rw bağlamayın. E01 imajını ham forma çevirmek için ewfexport kullanılabilir.`,
            `The offset value (2048 sectors = 1048576 bytes) differs per disk; calculate it from mmls output. Use ntfs-3g/ntfs3 to mount NTFS read-only on Linux; never mount rw. Use ewfexport to convert an E01 image to raw.`
          ),
          table(
            ["Araç", "Kullanım", "Not"],
            ["Tool", "Use", "Note"],
            [
              ["dc3dd / dcfldd", "Ham imaj + hash + log", "dd'nin adli eklentili sürümü; hız ve ilerleme raporu"],
              ["ewfacquire", "E01/AFF4 sıkıştırılmış imaj", "Dosya boyutunu küçültür, parçalara böler"],
              ["Guymager", "Grafik arayüzlü imajlama", "Write blocker varsa bile doğrulama yapar"],
              ["FTK Imager", "Windows'ta disk/bellek imajı", "GUI; E01/raw destekler"],
              ["dcfldd", "Ham imaj + hash", "dc3dd'ye benzer"],
              ["mmls / fsstat", "Bölüm ve dosya sistemi inceleme", "Sleuth Kit araç seti"],
              ["fls / icat / istat", "Dosya listesi, içerik çıkarma, inode bilgisi", "Silinmiş dosya kurtarma ve kanıt çıkarma"],
              ["Autopsy", "Grafik adli analiz platformu", "Sleuth Kit üzerine kurulu, zaman çizelgesi ve rapor"]
            ],
            [
              ["dc3dd / dcfldd", "Raw image + hash + log", "dd with forensic extensions; speed and progress reporting"],
              ["ewfacquire", "E01/AFF4 compressed image", "Reduces file size and splits into chunks"],
              ["Guymager", "GUI imaging", "Verifies even with a write blocker"],
              ["FTK Imager", "Disk/memory imaging on Windows", "GUI; supports E01/raw"],
              ["dcfldd", "Raw image + hash", "Similar to dc3dd"],
              ["mmls / fsstat", "Partition and filesystem examination", "Sleuth Kit toolset"],
              ["fls / icat / istat", "File listing, content extraction, inode metadata", "Deleted-file recovery and evidence extraction"],
              ["Autopsy", "Graphical forensic platform", "Built on Sleuth Kit, timeline and reporting"]
            ]
          ),
          code(
            "Sleuth Kit ile silinmiş dosya ve dosya sistemi inceleme",
            "Examining deleted files and filesystems with Sleuth Kit",
            `# Work on the image, never on the original disk.
IMG=/cases/2026-001/evidence/disk.raw
OFF=2048   # from mmls output

# Partition table and filesystem summary
mmls "$IMG"
fsstat -o "$OFF" "$IMG"

# Recursive file listing (including deleted entries marked with *)
fls -r -p -o "$OFF" "$IMG" > /cases/2026-001/analysis/fls.txt
head -n 50 /cases/2026-001/analysis/fls.txt

# Show metadata for an inode, then extract its content to a working file
istat -o "$OFF" "$IMG" 12345
icat -o "$OFF" "$IMG" 12345 > /cases/2026-001/exports/inode-12345.bin
file /cases/2026-001/exports/inode-12345.bin

# Recover all deleted files to a separate folder (creates new files only)
tsk_recover -o "$OFF" "$IMG" /cases/2026-001/exports/recovered

# Verify hashes of extracted files
find /cases/2026-001/exports -type f -exec sha256sum {} + > /cases/2026-001/logs/exports-sha256.txt`,
            `Silinmiş dosya çıkarma işlemi orijinal imajı değiştirmez; çıktıları her zaman ayrı bir exports klasörüne yazın. İmajın kendisini değiştiren hiçbir komut (fsck, mount rw, ntfsfix) çalıştırmayın.`,
            `Extracting deleted files does not modify the original image; always write output to a separate exports folder. Never run any command that modifies the image itself (fsck, mount rw, ntfsfix).`
          )
        ]
      ),
      section(
        "memory",
        "cpu",
        "Bellek adli incelemesi: LiME, WinPmem ve Volatility 3",
        "Memory forensics: LiME, WinPmem and Volatility 3",
        [
          p(
            `RAM, çalışan süreçleri, ağ bağlantılarını, yüklü sürücüleri, açık dosyaları, oturum belirteçlerini ve bazen şifreleme anahtarlarını içerir. Yalnızca bellekte yaşayan zararlı yazılımlar (fileless malware) disk imajında görünmeyebilir; bu yüzden bellek imajı kritik önemdedir. Linux'ta LiME veya AVML, Windows'ta WinPmem veya FTK Imager ile RAM imajı alınır. İmajın boyutu RAM boyutuna yakındır; yeterli disk alanı ve zaman planlayın.`,
            `RAM contains running processes, network connections, loaded drivers, open files, session tokens and sometimes encryption keys. Malware that lives only in memory (fileless malware) may be invisible in a disk image, which makes a memory image critical. Acquire RAM with LiME or AVML on Linux and WinPmem or FTK Imager on Windows. The image size is close to RAM size; plan enough disk space and time.`
          ),
          code(
            "Linux bellek imajı: LiME ve AVML",
            "Linux memory image: LiME and AVML",
            `# Option A: LiME kernel module (compile matching the running kernel)
sudo apt install build-essential linux-headers-$(uname -r) git
git clone https://github.com/504ensicsLabs/LiME.git
cd LiME/src && make
sudo insmod lime.ko "path=/mnt/evidence/mem.lime format=lime"
# The module writes the image and unloads itself. Verify hash:
sha256sum /mnt/evidence/mem.lime

# Option B: AVML (no kernel module, works on many Linux systems)
sudo apt install avml 2>/dev/null || true
sudo avml /mnt/evidence/mem.avml
sha256sum /mnt/evidence/mem.avml

# Record acquisition metadata
uname -a > /mnt/evidence/mem-metadata.txt
date -u +"%Y-%m-%dT%H:%M:%SZ" >> /mnt/evidence/mem-metadata.txt`,
            `LiME çekirdek sürümüyle uyumlu derlenmelidir; uyumsuz modül yüklenmez veya sistemi kararsız bırakabilir. Mümkünse önceden hazırlanmış, hedef çekirdeğe uygun bir araç seti kullanın. Bellek imajı çok büyüktür; yeterli alan yoksa ham diske değil harici şifreli diske yazın.`,
            `LiME must be built for the exact running kernel; an incompatible module fails to load or can destabilise the system. Prefer a prepared toolkit matching the target kernel. Memory images are large; if space is short, write to an external encrypted disk rather than the root disk.`
          ),
          code(
            "Volatility 3: Windows ve Linux bellek imajı inceleme",
            "Volatility 3: examining Windows and Linux memory images",
            `# Install in a dedicated analysis VM (pipx or venv recommended)
python3 -m venv ~/.venvs/vol
source ~/.venvs/vol/bin/activate
pip install volatility3

# Windows image: start with OS identification, then process and network triage
vol -f /cases/2026-001/evidence/mem.raw windows.info
vol -f /cases/2026-001/evidence/mem.raw windows.pslist
vol -f /cases/2026-001/evidence/mem.raw windows.psscan
vol -f /cases/2026-001/evidence/mem.raw windows.pstree
vol -f /cases/2026-001/evidence/mem.raw windows.cmdline
vol -f /cases/2026-001/evidence/mem.raw windows.netscan
vol -f /cases/2026-001/evidence/mem.raw windows.malfind
vol -f /cases/2026-001/evidence/mem.raw windows.dlllist --pid 4321

# Dump a suspicious process memory and a file from memory
vol -f /cases/2026-001/evidence/mem.raw windows.procdump --pid 4321 --dump-dir /cases/2026-001/exports
vol -f /cases/2026-001/evidence/mem.raw windows.dumpfiles --pid 4321 --dump-dir /cases/2026-001/exports

# Linux image examples
vol -f /cases/2026-001/evidence/mem.lime linux.pslist
vol -f /cases/2026-001/evidence/mem.lime linux.sockstat
vol -f /cases/2026-001/evidence/mem.lime linux.bash

# Save outputs as text for the report
vol -f /cases/2026-001/evidence/mem.raw windows.pslist > /cases/2026-001/analysis/pslist.txt`,
            `Volatility 3 doğru sembol tablolarını otomatik indirmeye çalışır; internet yoksa sembolleri önceden indirip VOLATILITY_SYMBOLS_PATH ile gösterin. Çıktıyı CSV/JSON olarak da alıp (--renderer json) korelasyon için saklayın.`,
            `Volatility 3 tries to download the correct symbol tables automatically; without Internet pre-download symbols and point VOLATILITY_SYMBOLS_PATH to them. Also save output as CSV/JSON (--renderer json) for correlation.`
          ),
          table(
            ["Plugin", "Ne gösterir?", "Şüpheli işaret"],
            ["Plugin", "What it shows", "Suspicious sign"],
            [
              ["windows.pslist / psscan", "Süreç listesi ve bellek taraması", "pslist'te olmayıp psscan'de olan süreç (gizlenmiş)"],
              ["windows.pstree", "Ebeveyn-çocuk süreç ağacı", "Excel'in çocuğu PowerShell, sahipsiz süreç"],
              ["windows.cmdline", "Süreç komut satırları", "Encoded PowerShell, /c, tmp yolu, indirme komutu"],
              ["windows.netscan", "Ağ bağlantıları", "Bilinmeyen dış IP, yüksek port, kalıcı C2"],
              ["windows.malfind", "Çalıştırılabilir/özel bellek bölgeleri", "Dosyasız enjeksiyon, RWX bölgeler"],
              ["windows.dlllist / handles", "Yüklenen DLL'ler ve tutulan kaynaklar", "Garip yoldan DLL, bilinmeyen mutex"],
              ["linux.bash", "Bash geçmişi (bellekten)", "Silinmiş komut geçmişi, ters kabuk"],
              ["linux.sockstat", "Açık soketler ve süreçler", "Bilinmeyen dinleyici port"]
            ],
            [
              ["windows.pslist / psscan", "Process list and memory scan", "Process in psscan but not pslist (hidden)"],
              ["windows.pstree", "Parent-child process tree", "PowerShell child of Excel, orphan processes"],
              ["windows.cmdline", "Process command lines", "Encoded PowerShell, /c, tmp path, download command"],
              ["windows.netscan", "Network connections", "Unknown external IP, high port, persistent C2"],
              ["windows.malfind", "Executable/private memory regions", "Fileless injection, RWX regions"],
              ["windows.dlllist / handles", "Loaded DLLs and held resources", "DLL from odd path, unknown mutex"],
              ["linux.bash", "Bash history (from memory)", "Deleted command history, reverse shell"],
              ["linux.sockstat", "Open sockets and processes", "Unknown listening port"]
            ]
          ),
          callout(
            "warn",
            "Şifreli diskler ve anahtarlar",
            "Encrypted disks and keys",
            `Tam disk şifrelemesi açıksa disk imajı tek başına okunamaz; kurtarma anahtarı veya bellekten çıkarılabilecek anahtar gerekebilir. Bellek imajı hassas veri (oturum çerezleri, parolalar, anahtarlar) içerir; şifreli saklayın ve yalnızca yetkili kişilerle paylaşın.`,
            `If full-disk encryption is active, the disk image is unreadable on its own; a recovery key or a key extracted from memory may be required. Memory images contain sensitive data (session cookies, passwords, keys); store them encrypted and share only with authorised people.`
          )
        ]
      ),
      section(
        "disk-analysis",
        "search",
        "Disk analizi: Autopsy, zaman çizelgesi, anahtar kelime ve sanat eserleri",
        "Disk analysis: Autopsy, timelines, keywords and artefacts",
        [
          p(
            `Autopsy, Sleuth Kit üzerine kurulu açık kaynaklı bir adli analiz platformudur. Yeni vaka oluşturup disk imajını veri kaynağı olarak ekledikten sonra ingest modülleri dosya türlerini, silinmiş dosyaları, meta verileri, web geçmişini, kayıt defterini, anahtar kelime aramalarını ve zaman çizelgesini otomatik çıkarır. Autopsy'nin çıktısı başlangıç noktasıdır; her ilginç bulguyu komut satırı veya başka bir araçla doğrulayın.`,
            `Autopsy is an open-source forensic platform built on Sleuth Kit. After creating a case and adding the disk image as a data source, ingest modules extract file types, deleted files, metadata, web history, registry, keyword matches and a timeline automatically. Autopsy output is a starting point; verify every interesting finding with the command line or another tool.`
          ),
          steps([
            [`Yeni vaka oluşturun: vaka adı, numara, soruşturmacı, saat dilimi ve saklama yolu. Çalışma klasörünü kanıt diskinden ayrı bir diske koyun.`, `Create a new case: case name, number, examiner, timezone and storage path. Put the working folder on a different disk from the evidence.`],
            [`Veri kaynağı olarak disk imajını ekleyin; hash doğrulamasını etkinleştirin ve doğru saat dilimini seçin.`, `Add the disk image as a data source; enable hash verification and select the correct timezone.`],
            [`Ingest modüllerini seçin: File Type Identification, Extension Mismatch, Keyword Search, Email Parser, Web Artifacts, Registry, Timeline.`, `Select ingest modules: File Type Identification, Extension Mismatch, Keyword Search, Email Parser, Web Artifacts, Registry, Timeline.`],
            [`Öncelikli soruları belirleyin (örneğin “silinmiş muhasebe dosyaları”, “yabancı USB kullanımı”, “şüpheli PowerShell”). Anahtar kelime listesini buna göre hazırlayın.`, `Define priority questions (for example "deleted accounting files", "foreign USB use", "suspicious PowerShell"). Build the keyword list accordingly.`],
            [`Bulguları etiketleyin, ekran görüntüsü alın, inode/dosya yolu ve hash ile not edin; her bulguyu rapora bağlanabilir hale getirin.`, `Tag findings, take screenshots, record inode/file path and hash; make every finding linkable in the report.`],
            [`Vaka veritabanını yedekleyin ve raporu dışa aktarın; orijinal imajın hash'ini tekrar doğrulayın.`, `Back up the case database and export the report; re-verify the original image hash.`]
          ]),
          code(
            "Autopsy/Timeline'a alternatif komut satırı: dosya türü, hash ve web geçmişi özetleri",
            "Command-line alternative to Autopsy/timeline: file types, hashes and browser history summaries",
            `# These commands are read-only against the image/mount.
# Mounted read-only at /mnt/evidence (see previous section)
find /mnt/evidence -type f -printf "%TY-%Tm-%Td %TH:%TM %s %p\\n" 2>/dev/null \\
  | sort > /cases/2026-001/analysis/file-listing.txt

# Identify file types from content, not extension
find /mnt/evidence -type f -exec file -b {} \\; 2>/dev/null | sort | uniq -c | sort -rn | head -n 30

# Hash all files and look up known-good hashes (NSRL) in a separate tool
find /mnt/evidence -type f -exec sha256sum {} + 2>/dev/null > /cases/2026-001/analysis/all-files-sha256.txt
wc -l /cases/2026-001/analysis/all-files-sha256.txt

# Browser artifacts are usually SQLite databases; copy before opening them.
mkdir -p /cases/2026-001/working/chrome
cp "/mnt/evidence/Users/alice/AppData/Local/Google/Chrome/User Data/Default/History" \\
   /cases/2026-001/working/chrome/History
sqlite3 /cases/2026-001/working/chrome/History \\
  "SELECT datetime(last_visit_time/1000000-11644473600,'unixepoch') AS visited, url, title FROM urls ORDER BY last_visit_time DESC LIMIT 20;"

# Firefox places.sqlite (copy first, never open the live database on the image)
cp "/mnt/evidence/Users/alice/AppData/Roaming/Mozilla/Firefox/Profiles/..." \\
   /cases/2026-001/working/ 2>/dev/null || true`,
            `Canlı SQLite dosyalarını doğrudan imaj üzerinden açmak kilit dosyası veya -wal oluşturabilir; her zaman çalışma klasörüne kopyalayın. Dosya uzantısına güvenmeyin, içerik türünü file veya magic byte ile doğrulayın.`,
            `Opening live SQLite files directly from the image can create lock or -wal files; always copy to the working folder. Do not trust file extensions; verify content type with file or magic bytes.`
          ),
          p(
            `Zaman çizelgesi (timeline), farklı kaynaklardan gelen olayları tek eksende birleştirir: dosya oluşturma/değiştirme/erişme zamanları, günlükler, tarayıcı ziyaretleri, kayıt defteri anahtarları, program çalıştırmaları. Plaso (log2timeline), bu birleştirmeyi otomatikleştiren açık kaynaklı bir araçtır. Zaman çizelgesi tek başına kanıt değildir; saat kayması, zaman damgası değiştirme (timestomping) ve eksik günlükler yanıltıcı olabilir.`,
            `A timeline merges events from different sources into one axis: file creation/modification/access times, logs, browser visits, registry keys and program executions. Plaso (log2timeline) automates this merging. A timeline is not evidence by itself; clock skew, timestomping and missing logs can mislead.`
          ),
          code(
            "Plaso: süper zaman çizelgesi oluşturma ve filtreleme",
            "Plaso: creating and filtering a super timeline",
            `# Install Plaso in an isolated analysis VM (pipx or package)
pipx install plaso 2>/dev/null || pip install --user plaso

# Create a timeline storage from a disk image or a folder of logs
log2timeline.py --storage-file /cases/2026-001/analysis/timeline.plaso \\
  /cases/2026-001/evidence/disk.raw

# Show information about the storage
pinfo.py /cases/2026-001/analysis/timeline.plaso

# Export a sorted dynamic timeline for a time window of interest
psort.py -o dynamic -w /cases/2026-001/analysis/timeline.csv \\
  /cases/2026-001/analysis/timeline.plaso "date > '2026-12-20 00:00:00' AND date < '2026-12-27 23:59:59'"

# Narrow to specific hosts/users or keywords
psort.py -o dynamic /cases/2026-001/analysis/timeline.plaso \\
  "timestamp_desc CONTAINS 'Creation' AND message CONTAINS 'powershell'"

# Quick look at event sources
psort.py -o dynamic /cases/2026-001/analysis/timeline.plaso | awk -F, '{print $4}' | sort | uniq -c | sort -rn | head`,
            `Süper zaman çizelgesi büyük olabilir (GB'larca); önce dar bir zaman aralığı ve ilgili kaynaklarla başlayın. Farklı sistemlerin saatlerini NTP kayıtlarıyla doğrulayın; saat dilimi farkını UTC'ye çevirerek yazın.`,
            `Super timelines can be large (gigabytes); start with a narrow time window and relevant sources. Verify different systems' clocks with NTP records; convert timezone differences to UTC in the report.`
          )
        ]
      ),
      section(
        "windows",
        "monitor",
        "Windows adli analizi: olay günlükleri, Sysmon, kayıt defteri ve yürütme izleri",
        "Windows forensics: event logs, Sysmon, registry and execution artefacts",
        [
          p(
            `Windows'ta bir saldırının izleri çoğunlukla birkaç yerde toplanır: Güvenlik günlüğü (oturum açma, ayrıcalık kullanımı, süreç oluşturma), Sistem günlüğü (servis kurulumu, sürücü), PowerShell operasyonel günlüğü (komut blokları), Sysmon (süreç, ağ, dosya, kayıt defteri olayları) ve uygulama günlükleri. Disk üzerinde ise Prefetch, Amcache, Shimcache, UserAssist, LNK/Jump List, RecentDocs, MFT ve '$UsnJrnl' gibi sanat eserleri hangi programların çalıştığını ve hangi dosyalara erişildiğini gösterir.`,
            `On Windows evidence of an attack usually concentrates in several places: the Security log (logon, privilege use, process creation), System log (service installation, drivers), PowerShell operational log (script blocks), Sysmon (process, network, file, registry events) and application logs. On disk, artefacts such as Prefetch, Amcache, Shimcache, UserAssist, LNK/Jump Lists, RecentDocs, MFT and $UsnJrnl show which programs ran and which files were accessed.`
          ),
          table(
            ["Kaynak", "Ne gösterir?", "Kritik olay / not"],
            ["Source", "What it shows", "Key event / note"],
            [
              ["Security.evtx", "Oturum açma, yetki, süreç, hesap değişiklikleri", "4624, 4625, 4672, 4688, 4720, 4740"],
              ["System.evtx", "Servis kurulumu, sürücü, sistem başlangıcı", "7045 (yeni servis), 7036, 1074"],
              ["PowerShell Operational", "Komut blokları ve betik içeriği", "4103, 4104 (ScriptBlock), 400/403"],
              ["Sysmon Operational", "Süreç, ağ, dosya, kayıt defteri, DNS", "1, 3, 11, 12/13, 22 (DNS)"],
              ["Prefetch", "Çalıştırılan programlar ve sık kullanım", "C:\\Windows\\Prefetch\\*.pf (Win 10/11'de sınırlı)"],
              ["Amcache / Shimcache", "Çalıştırılan veya görülen çalıştırılabilirler", "Kayıt defteri kovanları ve .hve dosyaları"],
              ["UserAssist / LNK / Jump Lists", "Kullanıcı tarafından açılan program ve dosyalar", "ROT13 kodlu UserAssist, Recent klasörü"],
              ["MFT / $UsnJrnl", "Dosya oluşturma, silme, yeniden adlandırma", "Timestomping ve anti-forensics tespiti"]
            ],
            [
              ["Security.evtx", "Logon, privilege, process, account changes", "4624, 4625, 4672, 4688, 4720, 4740"],
              ["System.evtx", "Service installation, driver, boot", "7045 (new service), 7036, 1074"],
              ["PowerShell Operational", "Command blocks and script content", "4103, 4104 (ScriptBlock), 400/403"],
              ["Sysmon Operational", "Process, network, file, registry, DNS", "1, 3, 11, 12/13, 22 (DNS)"],
              ["Prefetch", "Programs executed and frequency", "C:\\Windows\\Prefetch\\*.pf (limited on Win 10/11)"],
              ["Amcache / Shimcache", "Executables run or seen", "Registry hives and .hve files"],
              ["UserAssist / LNK / Jump Lists", "Programs and files opened by the user", "ROT13-encoded UserAssist, Recent folder"],
              ["MFT / $UsnJrnl", "File creation, deletion, rename", "Timestomping and anti-forensics detection"]
            ]
          ),
          code(
            "Windows olay günlüklerinden hızlı sorgular (PowerShell)",
            "Quick queries from Windows event logs (PowerShell)",
            `# Run on an analysis copy or exported .evtx with Get-WinEvent -Path
$sec = "E:\\evidence\\live-HOST\\Security.evtx"
$sys = "E:\\evidence\\live-HOST\\System.evtx"
$ps  = "E:\\evidence\\live-HOST\\PowerShell-Operational.evtx"
$sysmon = "E:\\evidence\\live-HOST\\Sysmon-Operational.evtx"

# Failed and successful logons (4625 / 4624) with account and source IP
Get-WinEvent -FilterHashtable @{Path=$sec; Id=4625,4624} -MaxEvents 200 |
  Select-Object TimeCreated, Id, @{n='User';e={$_.Properties[5].Value}},
  @{n='IP';e={$_.Properties[18].Value}}, @{n='LogonType';e={$_.Properties[8].Value}} |
  Format-Table -AutoSize | Out-File E:\\evidence\\logons.txt

# Newly installed services (7045): classic persistence indicator
Get-WinEvent -FilterHashtable @{Path=$sys; Id=7045} -MaxEvents 100 |
  Select-Object TimeCreated, @{n='Service';e={$_.Properties[0].Value}},
  @{n='Image';e={$_.Properties[1].Value}} | Format-List

# PowerShell script blocks (4104) containing download or encoded commands
Get-WinEvent -FilterHashtable @{Path=$ps; Id=4104} -MaxEvents 500 |
  Where-Object { $_.Message -match "DownloadString|FromBase64String|IEX|Invoke-WebRequest|enc" } |
  Select-Object TimeCreated, Message | Format-List

# Sysmon process creation (1) and network connection (3) events
Get-WinEvent -FilterHashtable @{Path=$sysmon; Id=1,3} -MaxEvents 300 |
  Select-Object TimeCreated, Id, Message | Out-File E:\\evidence\\sysmon-summary.txt

# Process creation with command line from Security log (if 4688 auditing enabled)
Get-WinEvent -FilterHashtable @{Path=$sec; Id=4688} -MaxEvents 300 |
  Select-Object TimeCreated, @{n='NewProcess';e={$_.Properties[5].Value}},
  @{n='Parent';e={$_.Properties[13].Value}}, @{n='CmdLine';e={$_.Properties[8].Value}} |
  Format-List`,
            `4688 olayında komut satırı yalnızca "Process Creation" denetim ilkesi ve "Include command line" seçeneği açıksa bulunur. Sysmon kurulu değilse bu olaylar yoktur; olay günlüğü kapsamını rapora yazın.`,
            `Command line in event 4688 exists only if the "Process Creation" audit policy and "Include command line" option are enabled. If Sysmon was not installed those events do not exist; document log coverage in the report.`
          ),
          p(
            `Kayıt defteri kovanları (SAM, SYSTEM, SOFTWARE, SECURITY, NTUSER.DAT, UsrClass.dat) çevrimdışı kopyalanıp analiz edilmelidir; canlı sistemde RegEdit ile açmak değişiklik yaratabilir. Autopsy veya RegRipper gibi araçlarla çalışan programlar, USB geçmişi, ağ profilleri, run anahtarları, servisler ve kullanıcı aktiviteleri çıkarılabilir. Zaman damgası değiştirme (timestomping) tespiti için MFT'deki STANDARD_INFORMATION ile FILE_NAME zamanlarını karşılaştırın.`,
            `Copy registry hives (SAM, SYSTEM, SOFTWARE, SECURITY, NTUSER.DAT, UsrClass.dat) offline before analysis; opening them with RegEdit on a live system can modify them. Tools such as Autopsy or RegRipper extract executed programs, USB history, network profiles, Run keys, services and user activity. To detect timestomping, compare the $STANDARD_INFORMATION and $FILE_NAME timestamps in the MFT.`
          )
        ]
      ),
      section(
        "linux",
        "terminal",
        "Linux adli analizi: günlükler, kalıcılık noktaları ve kök neden izleri",
        "Linux forensics: logs, persistence points and root-cause traces",
        [
          p(
            `Linux'ta olay izleri dağınıktır ve saldırganlar tarafından kolayca değiştirilebilir: /var/log altındaki günlükler, systemd journal, auditd kayıtları, kullanıcı geçmişleri, SSH anahtarları, cron/timer tanımları, systemd servisleri, çekirdek modülleri ve paket yöneticisi kayıtları. Çalışan bir sistemde önce uçucu veriyi alın; disk imajından inceleme yaparken günlük dosyalarının dönüştürüldüğünü (rotated) ve saldırgan tarafından temizlenmiş olabileceğini unutmayın.`,
            `On Linux evidence is scattered and easy for attackers to alter: logs under /var/log, the systemd journal, auditd records, user histories, SSH keys, cron/timer definitions, systemd services, kernel modules and package-manager records. On a live system capture volatile data first; when examining a disk image remember that log files may be rotated or cleared by the attacker.`
          ),
          table(
            ["Sanat eseri", "Yol / komut", "Ne gösterir?"],
            ["Artefact", "Path / command", "What it shows"],
            [
              ["Kimlik doğrulama", "/var/log/auth.log, /var/log/secure, journalctl _COMM=sshd", "Başarılı/başarısız girişler, sudo kullanımı"],
              ["Komut geçmişi", "~/.bash_history, ~/.zsh_history", "Çalıştırılan komutlar (silinebilir, güvenilmez)"],
              ["SSH anahtarları", "~/.ssh/authorized_keys, /root/.ssh/", "Kalıcı erişim için eklenen anahtarlar"],
              ["Cron / timers", "crontab -l, /etc/cron.*, systemctl list-timers", "Zamanlanmış kalıcılık"],
              ["Systemd servisleri", "/etc/systemd/system/*.service", "Değiştirilmiş veya yeni servisler"],
              ["Çekirdek modülleri", "lsmod, /proc/modules, /etc/modules", "Şüpheli rootkit veya sürücü"],
              ["Dinamik bağlayıcı", "/etc/ld.so.preload", "Kütüphane enjeksiyonu"],
              ["Paket bütünlüğü", "rpm -Va, debsums, dpkg -V", "Değiştirilmiş sistem dosyaları"],
              ["SUID/SGID", "find / -perm -4000 -o -perm -2000 2>/dev/null", "Yetki yükseltme için bırakılan binary"],
              ["Konuk sistem", "systemd-nspawn, docker, lxc", "Konteyner içi kalıcılık veya kaçış"],
              ["Denetim kaydı", "ausearch -i -ts today, /var/log/audit/audit.log", "Dosya erişimi, execve, kullanıcı değişikliği"]
            ],
            [
              ["Authentication", "/var/log/auth.log, /var/log/secure, journalctl _COMM=sshd", "Successful/failed logins, sudo use"],
              ["Command history", "~/.bash_history, ~/.zsh_history", "Executed commands (may be cleared, unreliable)"],
              ["SSH keys", "~/.ssh/authorized_keys, /root/.ssh/", "Keys added for persistent access"],
              ["Cron / timers", "crontab -l, /etc/cron.*, systemctl list-timers", "Scheduled persistence"],
              ["Systemd services", "/etc/systemd/system/*.service", "Modified or new services"],
              ["Kernel modules", "lsmod, /proc/modules, /etc/modules", "Suspicious rootkit or driver"],
              ["Dynamic linker", "/etc/ld.so.preload", "Library injection"],
              ["Package integrity", "rpm -Va, debsums, dpkg -V", "Modified system files"],
              ["SUID/SGID", "find / -perm -4000 -o -perm -2000 2>/dev/null", "Binaries left for privilege escalation"],
              ["Guest systems", "systemd-nspawn, docker, lxc", "Persistence inside containers or escape"],
              ["Audit records", "ausearch -i -ts today, /var/log/audit/audit.log", "File access, execve, user changes"]
            ]
          ),
          code(
            "Linux imajında/çalışma kopyasında kalıcılık ve giriş izi arama",
            "Searching for persistence and access traces in a Linux image/working copy",
            `# Mount the image read-only at /mnt/evidence, or work on an extracted rootfs copy.
ROOT=/mnt/evidence

# 1) Authentication and sudo activity
grep -Ei "Accepted|Failed password|sudo:|session opened|new session" \\
  "$ROOT/var/log/auth.log" 2>/dev/null | tail -n 100
if [ -d "$ROOT/var/log/journal" ]; then
  journalctl --directory="$ROOT/var/log/journal" -p notice -n 200 --no-pager 2>/dev/null
fi

# 2) Cron, timers and systemd units added recently
find "$ROOT/etc/cron.d" "$ROOT/etc/cron.daily" "$ROOT/var/spool/cron" -type f \\
  -printf "%TY-%Tm-%Td %TH:%TM %p\\n" 2>/dev/null | sort
grep -RIn --include="*.service" --include="*.timer" "ExecStart=" "$ROOT/etc/systemd/system" 2>/dev/null

# 3) SSH authorised keys for every user
find "$ROOT/home" "$ROOT/root" -path "*/.ssh/authorized_keys" -type f \\
  -exec sh -c 'echo "--- $1"; cat "$1"' _ {} \\; 2>/dev/null

# 4) Suspicious preload, modules and SUID binaries
cat "$ROOT/etc/ld.so.preload" 2>/dev/null
find "$ROOT" -perm -4000 -type f -printf "%TY-%Tm-%Td %p\\n" 2>/dev/null | sort

# 5) Recently modified files under /etc, /usr/local, /tmp (exclude proc/sys)
find "$ROOT/etc" "$ROOT/usr/local" "$ROOT/tmp" -xdev -type f -mtime -30 \\
  -printf "%TY-%Tm-%Td %TH:%TM %p\\n" 2>/dev/null | sort | tail -n 100

# 6) Package integrity (if dpkg/rpm database is present)
chroot "$ROOT" dpkg -V 2>/dev/null | head -n 50 || true
chroot "$ROOT" rpm -Va 2>/dev/null | head -n 50 || true

# 7) User shell histories and sudoers
find "$ROOT/home" "$ROOT/root" -name ".*history" -type f -exec ls -l {} \\; 2>/dev/null
cat "$ROOT/etc/sudoers" 2>/dev/null | grep -v '^#' | grep -v '^$'`,
            `Bu komutlar imajı değiştirmez; ancak chroot komutları bazı dağıtımlarda geçici dosya oluşturabilir. Mümkünse chroot yerine çalışma kopyası üzerinde çalışın. Zaman damgaları güvenilmezse (timestomping) MFT'/inode ctime/birth time ile karşılaştırın.`,
            `These commands do not modify the image, but chroot commands can create temporary files on some distributions. Work on a copy where possible. If timestamps are untrustworthy (timestomping), compare with inode ctime/birth time.`
          ),
          callout(
            "warn",
            "Günlüklerin yokluğu kanıt değildir",
            "Absence of logs is not proof",
            `Bir günlükte kayıt olmaması “olay olmadı” anlamına gelmez; günlük döngüsü, saldırganın temizlemesi, auditd'nin kapalı olması veya saat kayması kaydı yok edebilir. Raporunuzda hangi günlüklerin mevcut olduğunu, hangi aralığı kapsadığını ve hangi verilerin eksik olduğunu açıkça yazın.`,
            `A missing log entry does not mean "nothing happened"; log rotation, attacker cleanup, disabled auditd or clock skew can remove records. The report must clearly state which logs exist, which period they cover and which data is missing.`
          )
        ]
      ),
      section(
        "network-analysis",
        "network",
        "Ağ adli incelemesi: PCAP, günlükler, DNS ve korelasyon",
        "Network forensics: PCAP, logs, DNS and correlation",
        [
          p(
            `Ağ incelemesi, uç nokta incelemesini destekler ve bazen tek görünürlük kaynağıdır: firewall/NAT logları, proxy erişim kayıtları, DNS sorguları, DHCP lease'leri, VPN oturumları, IDS alarmları ve paket yakalamaları. PCAP varsa Wireshark/tshark ile akışları, DNS/HTTP/TLS'yi ve dosya çıkarımını inceleyin; yoksa mevcut günlüklerden IP-MAC-kullanıcı-zaman korelasyonu kurun.`,
            `Network examination supports endpoint analysis and is sometimes the only source of visibility: firewall/NAT logs, proxy access records, DNS queries, DHCP leases, VPN sessions, IDS alerts and packet captures. If PCAP exists, inspect flows, DNS/HTTP/TLS and file extraction with Wireshark/tshark; if not, correlate IP-MAC-user-time from existing logs.`
          ),
          code(
            "PCAP ve ağ günlüklerini incelemek için temel komutlar",
            "Basic commands to examine PCAP and network logs",
            `# Capture metadata
capinfos capture.pcap
tshark -r capture.pcap -q -z io,phs | head -n 40
tshark -r capture.pcap -q -z conv,tcp | head -n 40

# HTTP requests and DNS queries
tshark -r capture.pcap -Y "http.request" -T fields \\
  -e frame.time_utc -e ip.src -e ip.dst -e http.host -e http.request.method -e http.request.uri | head -n 50
tshark -r capture.pcap -Y "dns.flags.response == 0" -T fields \\
  -e frame.time_utc -e ip.src -e dns.qry.name | head -n 50

# TLS SNI and DNS answers for IOC hunting
tshark -r capture.pcap -Y "tls.handshake.extensions_server_name" -T fields \\
  -e frame.time_utc -e ip.src -e ip.dst -e tls.handshake.extensions_server_name | sort -u | head -n 60

# Extract transferred files to a working folder (review before opening!)
mkdir -p /cases/2026-001/exports/http-objects
tshark -r capture.pcap --export-objects http,/cases/2026-001/exports/http-objects -q

# Zeek logs from the same PCAP
mkdir -p /cases/2026-001/analysis/zeek && cd /cases/2026-001/analysis/zeek
zeek -r /cases/2026-001/evidence/capture.pcap local
ls -lh *.log
cat dns.log | zeek-cut query answers | sort | uniq -c | sort -rn | head -n 30` ,
            `PCAP dosyaları kişisel veri ve parola içerebilir; şifreli olarak saklayın ve paylaşmadan önce gizlilik kontrolü yapın. HTTP çıkarımından elde edilen dosyaları ana makinede açmayın; izole VM'de ve gerekiyorsa tersine mühendislik laboratuvarında inceleyin.`,
            `PCAP files can contain personal data and passwords; store them encrypted and perform a privacy review before sharing. Never open files extracted from HTTP on the host; examine them in an isolated VM and, if needed, in a reverse engineering lab.`
          ),
          p(
            `IP-MAC-kullanıcı eşlemesi ağ incelemesinin bel kemiğidir: DHCP lease kaydı hangi MAC'e hangi IP'yi ne zaman verdiğini, switch MAC tablosu hangi porttan geldiğini, firewall/NAT logu iç IP'nin hangi dış bağlantıyı yaptığını, kimlik doğrulama logları hangi kullanıcının o MAC/IP'yi kullandığını gösterir. Saldırganlar MAC değiştirebilir, VPN/proxy kullanabilir veya saatleri kaydırabilir; bu yüzden tek bir kaynağa güvenmek yerine birden fazla kaynağı çapraz doğrulayın.`,
            `IP-MAC-user mapping is the backbone of network forensics: DHCP lease records show which MAC received which IP and when, the switch MAC table shows the port, firewall/NAT logs link an internal IP to external connections and authentication logs link a user to that MAC/IP. Attackers can spoof MACs, use VPNs/proxies or shift clocks, so cross-validate multiple sources instead of trusting one.`
          )
        ]
      ),
      section(
        "mobile-cloud",
        "smartphone",
        "Mobil, bulut ve e-posta incelemesi: sınırlar ve yetkiler",
        "Mobile, cloud and email examination: limits and authority",
        [
          p(
            `Telefon ve tabletlerde modern şifreleme, ekran kilidi ve uzaktan silme nedeniyle inceleme masaüstünden daha karmaşıktır. Android'de mantıksal yedek (adb backup, üretici araçları), dosya sistemi erişimi (root'lu cihaz), tam fiziksel imaj (özel araçlar) veya bulut hesabı yedeği seçenekleri vardır. iOS'ta şifreli iTunes/Finder yedeği ve kısıtlı araçlar kullanılır. Yetkisiz erişim, cihaz sahibinin rızası ve KVKK/GDPR uyumu belirleyicidir.`,
            `Phones and tablets are harder to examine than desktops due to modern encryption, screen locks and remote wipe. On Android there are logical backup (adb backup, vendor tools), filesystem access (rooted device), full physical image (specialist tools) or cloud account backup options. On iOS encrypted iTunes/Finder backups and limited tools are used. Unauthorised access, owner consent and GDPR/KVKK compliance are decisive.`
          ),
          table(
            ["Ortam", "Yaklaşım", "Sınırlama"],
            ["Environment", "Approach", "Limitation"],
            [
              ["Android (kilitli, root yok)", "Mantıksal yedek, hesap etkinliği, ekran görüntüsü", "Uygulama verileri şifreli, adb backup kısıtlı"],
              ["Android (root/organizasyon)", "Tam dosya sistemi veya fiziksel imaj", "Bootloader kilidi, şifreleme, araç uyumluluğu"],
              ["iOS", "Şifreli yerel yedek, iCloud yedeği, kısıtlı araçlar", "Passcode, Secure Enclave, iCloud 2FA"],
              ["E-posta", "Başlıklar, SPF/DKIM/DMARC, eklerin hash'i, alıcı listesi", "Sahte gönderici, ek şifreleme, silinmiş klasörler"],
              ["Bulut (M365/Workspace)", "Denetim günlükleri, oturum açma, paylaşım, eDiscovery", "Saklama süresi, yetki, silme, bölgesel yasa"],
              ["Sosyal medya / SaaS", "Dışa aktarma, API/denetim kaydı", "Platform saklama süresi ve işbirliği şartları"]
            ],
            [
              ["Android (locked, no root)", "Logical backup, account activity, screenshots", "App data encrypted, adb backup restricted"],
              ["Android (rooted/organisational)", "Full filesystem or physical image", "Bootloader lock, encryption, tool compatibility"],
              ["iOS", "Encrypted local backup, iCloud backup, limited tools", "Passcode, Secure Enclave, iCloud 2FA"],
              ["Email", "Headers, SPF/DKIM/DMARC, attachment hashes, recipient list", "Spoofed sender, encrypted attachments, deleted folders"],
              ["Cloud (M365/Workspace)", "Audit logs, sign-ins, sharing, eDiscovery", "Retention, authority, deletion, regional law"],
              ["Social media / SaaS", "Export, API/audit record", "Platform retention and cooperation terms"]
            ]
          ),
          code(
            "E-posta başlığı ve ek inceleme örneği",
            "Email header and attachment examination example",
            `# Save the raw email as .eml without altering it, then hash it.
sha256sum message.eml

# Show authentication and routing headers
grep -Ei "^(Received|Authentication-Results|DKIM-Signature|SPF|From|Reply-To|Return-Path|Message-ID|Date|Subject):" message.eml

# Extract attachments with munpack/ripmime (write to a working folder)
mkdir -p /cases/2026-001/working/mail
ripmime -i message.eml -d /cases/2026-001/working/mail 2>/dev/null || true
find /cases/2026-001/working/mail -type f -exec file {} \\;
find /cases/2026-001/working/mail -type f -exec sha256sum {} + > /cases/2026-001/logs/mail-attachments-sha256.txt

# Parse with Python's email library for a structured summary
python3 - <<'PY'
import email, hashlib
from email import policy
msg = email.message_from_binary_file(open("message.eml","rb"), policy=policy.default)
print("From:", msg["From"])
print("Reply-To:", msg["Reply-To"])
print("Subject:", msg["Subject"])
print("Message-ID:", msg["Message-ID"])
for part in msg.walk():
    if part.get_content_disposition() == "attachment":
        data = part.get_payload(decode=True) or b""
        print("Attachment:", part.get_filename(), len(data), hashlib.sha256(data).hexdigest())
PY`,
            `E-postadaki görünen "From" adresi sahtelenebilir; Return-Path, Received zinciri ve Authentication-Results başlıklarını birlikte değerlendirin. Ekleri açmadan önce izole VM'de tarayın.`,
            `The visible "From" address can be spoofed; evaluate Return-Path, the Received chain and Authentication-Results together. Scan attachments in an isolated VM before opening.`
          )
        ]
      ),
      section(
        "report",
        "file-text",
        "Zaman çizelgesi, bulgu doğrulama ve adli rapor",
        "Timeline, finding verification and the forensic report",
        [
          p(
            `İyi bir adli rapor, teknik kanıtı hukuki ve operasyonel karar vericilerin anlayacağı dile çevirir. Raporun yapısı genellikle şöyledir: yönetici özeti, yetki kapsamı ve sınırlamalar, metodoloji ve araçlar, olay zaman çizelgesi, bulgular (her biri kanıt referansı ve güven düzeyiyle), etkilenen varlıklar, IOC listesi, sonuç ve öneriler, ekler (hash listesi, zincir kaydı, komut günlüğü). Bulguları abartmayın; “kanıtlanmış”, “kuvvetle muhtemel”, “doğrulanamadı” gibi güven seviyeleri kullanın.`,
            `A good forensic report translates technical evidence into language legal and operational decision-makers understand. Its structure is usually: executive summary, authority/scope and limitations, methodology and tools, incident timeline, findings (each with an evidence reference and confidence level), affected assets, IOC list, conclusions and recommendations, appendices (hash list, chain of custody, command log). Do not overstate findings; use confidence levels such as "confirmed", "highly likely" and "unverified".`
          ),
          steps([
            [`Kapsam ve soruları yazın: hangi sistemler, hangi zaman aralığı, hangi yetkiyle?`, `Write scope and questions: which systems, which time window, under what authority?`],
            [`Kanıt bütünlüğünü belgeleyin: hash listesi, zincir kaydı, saat dilimi ve NTP durumu.`, `Document evidence integrity: hash list, chain of custody, timezone and NTP status.`],
            [`Zaman çizelgesini UTC olarak oluşturun; kilit olayları (ilk erişim, kalıcılık, yatay hareket, sızıntı) işaretleyin.`, `Build the timeline in UTC; mark key events (initial access, persistence, lateral movement, exfiltration).`],
            [`Her bulguyu en az bir bağımsız kaynakla doğrulayın (disk + günlük + ağ + bellek).`, `Verify each finding with at least one independent source (disk + log + network + memory).`],
            [`IOC'leri ve MITRE ATT&CK eşlemelerini ekleyin; tespit için hangi kuralların ekleneceğini yazın.`, `Add IOCs and MITRE ATT&CK mappings; state which detection rules should be added.`],
            [`Raporu ikinci bir uzman tarafından gözden geçirtin ve hassas verileri gereksiz paylaşmayın.`, `Have a second expert review the report and avoid sharing sensitive data unnecessarily.`]
          ]),
          table(
            ["Bölüm", "İçerik", "Hedef kitle"],
            ["Section", "Content", "Audience"],
            [
              ["Yönetici özeti", "Ne oldu, etki, öneri; 1 sayfa, teknik terim minimum", "Yönetim, hukuk"],
              ["Kapsam ve yetki", "İncelenen sistemler, sınırlamalar, izin belgesi", "Hukuk, denetim"],
              ["Metodoloji", "Araçlar/sürümler, imaj ve hash, analiz adımları", "Teknik ekip, karşı taraf"],
              ["Zaman çizelgesi", "UTC olay listesi, kaynak referansları", "Teknik ekip, hukuk"],
              ["Bulgular", "Kanıt, yorum, güven düzeyi, alternatif açıklama", "Karar vericiler"],
              ["Öneriler", "Kısa/orta/uzun vadeli düzeltmeler, tespit kuralları", "Operasyon, yönetim"],
              ["Ekler", "Hash listesi, zincir kaydı, komut günlüğü, ekran görüntüleri", "Denetim, mahkeme"]
            ],
            [
              ["Executive summary", "What happened, impact, recommendations; 1 page, minimal jargon", "Management, legal"],
              ["Scope and authority", "Systems examined, limitations, authorisation document", "Legal, audit"],
              ["Methodology", "Tools/versions, imaging and hashing, analysis steps", "Technical team, opposing party"],
              ["Timeline", "UTC event list with source references", "Technical team, legal"],
              ["Findings", "Evidence, interpretation, confidence, alternative explanation", "Decision makers"],
              ["Recommendations", "Short/medium/long-term fixes, detection rules", "Operations, management"],
              ["Appendices", "Hash list, chain of custody, command log, screenshots", "Audit, court"]
            ]
          ),
          callout(
            "warn",
            "Rapor gizliliği ve saklama",
            "Report confidentiality and retention",
            `Rapor ve ekleri kişisel/ticari sırlar içerir; yalnızca yetkili kişilerle paylaşın, şifreli saklayın ve saklama süresini önceden belirleyin. Bir davada delil olarak kullanılacaksa orijinal imajların ve hash kayıtlarının değiştirilemez biçimde saklanması gerekir.`,
            `The report and appendices contain personal/commercial secrets; share only with authorised people, store encrypted and define retention up front. If used as evidence in a case, the original images and hash records must be preserved tamper-evidently.`
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme, yaygın hatalar ve kalite kontrol listesi",
        "Troubleshooting, common mistakes and a quality checklist",
        [
          p(
            `Adli incelemede en pahalı hatalar teknik araç hatasından değil, süreç hatasından kaynaklanır: orijinal diske yazmak, hash almamak, yanlış saat dilimi kullanmak, kanıtı bir kez kopyalayıp yedeğini tutmamak, analiz makinesinde örnek çalıştırmak, bulguyu ikinci bir kaynakla doğrulamadan rapora yazmak. Aşağıdaki tablo sık karşılaşılan teknik sorunları ve kontrolleri özetler.`,
            `In forensic investigations the costliest mistakes come from process, not tool failure: writing to the original disk, not hashing, using the wrong timezone, keeping only one copy of evidence, running a sample on the analysis host, writing a finding into the report without a second-source verification. The table below summarises common technical problems and checks.`
          ),
          table(
            ["Belirti / hata", "Olası neden", "Çözüm / önlem"],
            ["Symptom / mistake", "Likely cause", "Fix / prevention"],
            [
              ["İmaj hash'i kaynakla uyuşmuyor", "Okuma hatası, write blocker arızası, disk bozulması", "İmajı tekrarlayın, kaynak diski write blocker ile tekrar okuyun, logları inceleyin"],
              ["Write blocker cihazı görmüyor", "Kablo, güç, sürücü veya uyumsuz adaptör", "Farklı port/kablo, write blocker durum LED'i, dmesg/lsblk"],
              ["İmaj bağlanmıyor", "Yanlış offset, bozuk dosya sistemi, LUKS/XFS", "mmls ile offset, fsstat, noload, şifreliyse kurtarma anahtarı"],
              ["Volatility plugin hata veriyor", "Sembol tablosu yok/yanlış sürüm", "Sembolleri indir, VOLATILITY_SYMBOLS_PATH ayarla, doğru OS profilini seç"],
              ["Plaso çok yavaş/çok büyük", "Tüm disk ve tüm modüller", "Zaman aralığı ve dosya türü filtresi, parçalı çalışma"],
              ["Günlüklerde boşluk", "Döngü, silme, NTP kayması, saat dilimi", "Diğer kaynaklarla korelasyon, UTC'ye çevirme, eksikliği raporda belirtme"],
              ["Şifreli disk okunamıyor", "BitLocker/LUKS/FileVault", "Kurtarma anahtarı, bellekten anahtar, sahip/IT ile yetkili iletişim"],
              ["Örnek analiz makinesini etkiledi", "İzolasyon eksikliği", "VM anlık görüntüsüne dön, ağı kes, makineyi yeniden kur, olayı raporla"]
            ],
            [
              ["Image hash does not match source", "Read error, write blocker fault, disk failure", "Repeat imaging, re-read source behind write blocker, inspect logs"],
              ["Write blocker does not detect device", "Cable, power, driver or incompatible adapter", "Different port/cable, write blocker LED, dmesg/lsblk"],
              ["Image will not mount", "Wrong offset, corrupt filesystem, LUKS/XFS", "mmls offset, fsstat, noload, recovery key if encrypted"],
              ["Volatility plugin fails", "Missing/wrong symbol table", "Download symbols, set VOLATILITY_SYMBOLS_PATH, select correct OS profile"],
              ["Plaso too slow/large", "Whole disk and all modules", "Time range and file-type filters, chunked processing"],
              ["Gaps in logs", "Rotation, deletion, NTP skew, timezone", "Correlate other sources, convert to UTC, state gaps in report"],
              ["Encrypted disk unreadable", "BitLocker/LUKS/FileVault", "Recovery key, key from memory, authorised contact with owner/IT"],
              ["Sample compromised analysis host", "Isolation failure", "Restore VM snapshot, disconnect network, rebuild host, report the incident"]
            ]
          ),
          checklist([
            [`Yetki belgesi, kapsam ve iletişim listesi vaka klasöründe.`, `Authorisation, scope and contact list are in the case folder.`],
            [`Orijinal kanıt write blocker arkasında; hash kaynak ve imaj için eşleşiyor.`, `Original evidence is behind a write blocker; source and image hashes match.`],
            [`En az iki kopya (çalışma + yedek) ve şifreli depolama mevcut.`, `At least two copies (working + backup) and encrypted storage exist.`],
            [`Saat dilimi, NTP durumu ve UTC dönüşümü kaydedildi.`, `Timezone, NTP status and UTC conversion are recorded.`],
            [`Uçucu veri (RAM, bağlantılar, süreçler) kapatmadan önce alındı.`, `Volatile data (RAM, connections, processes) was captured before shutdown.`],
            [`Her bulgu en az iki bağımsız kaynakla doğrulandı ve kanıt referansı verildi.`, `Every finding was verified by at least two independent sources and has an evidence reference.`],
            [`Rapor; kapsam, metodoloji, sınırlamalar, zaman çizelgesi, bulgular, IOC ve önerileri içeriyor.`, `The report contains scope, methodology, limitations, timeline, findings, IOCs and recommendations.`],
            [`Hassas veriler şifreli saklanıyor; paylaşım yetkili kişilerle sınırlı.`, `Sensitive data is stored encrypted; sharing is limited to authorised people.`]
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
            `Aşağıdaki iki ana video DFIR alanını iki dilde ele alır: ilki İngilizce olarak olay müdahalesi yaşam döngüsünü, delil toplamayı, disk ve bellek incelemesini uygulamalı gösterir; ikincisi Türkçe olarak adli bilişime giriş yapar. Ek videolarda İngilizce olarak Volatility 3 ile bellek analizi, Türkçe olarak Autopsy aracının temel bileşenleri anlatılır. Videolardaki araç sürümleri ve arayüzleri değişebilir; resmi belgeleri esas alın.`,
            `The two main videos cover DFIR in two languages: the first demonstrates the incident response lifecycle, evidence collection, disk and memory examination in English; the second introduces digital forensics in Turkish. The extras show memory analysis with Volatility 3 in English and the basic components of Autopsy in Turkish. Tool versions and UIs vary; rely on official documentation.`
          ),
          videos("", "", "", "", [
            video(
              "QEgcS4hheZA",
              "Introduction to DFIR | Digital Forensics & IR | Complete SOC Analyst | SOC Challenge | Day-15",
              "Introduction to DFIR | Digital Forensics & IR | Complete SOC Analyst | SOC Challenge | Day-15",
              "Rajneesh Gupta (İngilizce)",
              "Rajneesh Gupta (English)",
              "Olay müdahalesi yaşam döngüsü, delil toplama, Windows/Linux/bellek/ağ incelemesi ve raporlamayı FTK Imager ve Volatility laboratuvarlarıyla anlatır.",
              "Covers the incident response lifecycle, evidence collection, Windows/Linux/memory/network forensics and reporting with FTK Imager and Volatility labs."
            ),
            video(
              "tVHLU_sp4sM",
              "Adli Bilişim-Birinci Bölüm",
              "Adli Bilişim-Birinci Bölüm",
              "Murat YILDIRIMOGLU (Türkçe)",
              "Murat YILDIRIMOGLU (Turkish)",
              "Adli bilişimin temel kavramlarını, delil türlerini ve dijital inceleme sürecine girişi Türkçe olarak ele alır.",
              "Introduces core digital forensics concepts, evidence types and the investigation process in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Volatility 3 kurulumu, süreç listesi, ağ bağlantıları, bellekten dosya çıkarma ve kayıt defteri incelemesini gösterir; ikincisi Türkçe olarak Autopsy programının temel bileşenlerini ve adli analizde kullanımını anlatır.`,
            `Two extras: the first shows Volatility 3 setup, process listing, network connections, file extraction from memory and registry examination in English; the second explains the basic components of Autopsy and its use in forensic analysis in Turkish.`,
            [
              video(
                "Uk3DEgY5Ue8",
                "Introduction to Memory Forensics with Volatility 3",
                "Introduction to Memory Forensics with Volatility 3",
                "DFIRScience (İngilizce)",
                "DFIRScience (English)",
                "Volatility 3 kurulumu, windows.info, pslist, handles, dumpfile, cmdline ve temel kayıt defteri analizi komutlarını gösterir.",
                "Demonstrates Volatility 3 setup, windows.info, pslist, handles, dumpfile, cmdline and basic registry analysis."
              ),
              video(
                "QbPkYn5DKlI",
                "Autopsy Programının Araçları Nedir? Ne İşe Yarar? 3. video",
                "Autopsy Programının Araçları Nedir? Ne İşe Yarar? 3. video",
                "DeneyZeka (Türkçe)",
                "DeneyZeka (Turkish)",
                "Adli bilişimde kullanılan açık kaynak Autopsy programının temel bileşenlerini ve işlevlerini Türkçe anlatır.",
                "Explains the basic components and functions of the open-source Autopsy tool used in digital forensics in Turkish."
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
            `Aşağıdaki sekiz resmi kaynak; adli inceleme süreci, olay müdahalesi, disk/bellek analizi ve günlükleme konularında birincil başvuru kaynağınızdır. Araçları resmi kaynaklardan indirin, sürüm ve hash değerlerini doğrulayın; eski sürüm araçlarla üretilen çıktıların uyumluluğunu test edin.`,
            `The eight official resources below are your primary references for the forensic process, incident response, disk/memory analysis and logging. Download tools from official sources, verify versions and hashes, and test compatibility of outputs produced by older tool versions.`
          ),
          links("", "", [
            ext("https://csrc.nist.gov/pubs/sp/800/86/final", "NIST SP 800-86: Guide to Integrating Forensic Techniques", "Adli inceleme sürecinin resmi çerçevesi: toplama, inceleme, analiz, raporlama.", "Official framework for the forensic process: collection, examination, analysis and reporting."),
            ext("https://csrc.nist.gov/pubs/sp/800/61/r2/final", "NIST SP 800-61: Incident Handling Guide", "Olay müdahalesi yaşam döngüsü, hazırlık, tespit, sınırlama ve kurtarma.", "Incident response lifecycle, preparation, detection, containment and recovery."),
            ext("https://www.sleuthkit.org/", "The Sleuth Kit", "Disk ve dosya sistemi analizi için açık kaynak komut satırı araçları.", "Open-source command-line tools for disk and filesystem analysis."),
            ext("https://www.autopsy.com/", "Autopsy", "Sleuth Kit tabanlı grafik adli analiz platformu.", "Graphical forensic platform built on Sleuth Kit."),
            ext("https://github.com/volatilityfoundation/volatility3", "Volatility 3", "Bellek imajı analizi çerçevesi ve plugin deposu.", "Memory image analysis framework and plugin repository."),
            ext("https://plaso.readthedocs.io/en/latest/", "Plaso Documentation", "Süper zaman çizelgesi oluşturma ve filtreleme belgeleri.", "Super timeline creation and filtering documentation."),
            ext("https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon", "Microsoft Sysmon", "Windows süreç, ağ, dosya ve kayıt defteri olaylarını günlüğe yazan araç.", "Windows tool that logs process, network, file and registry events."),
            ext("https://docs.velociraptor.app/", "Velociraptor Documentation", "Uç nokta adli incelemesi ve olay müdahalesi için sorgulama/izleme platformu.", "Endpoint forensics and incident response query/monitoring platform.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideForensics]);
})();
