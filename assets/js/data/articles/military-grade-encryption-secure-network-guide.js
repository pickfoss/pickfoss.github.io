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


  var guideEncryption = {
    id: "military-grade-encryption-secure-network-guide",
    category: "privacy-security",
    order: 21.5,
    icon: "lock",
    tone: "ink",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 82,
    level: L("İleri", "Advanced"),
    title: L(
      "Askeri Seviye Veri Şifreleme ve Güvenli Ağ Kurma: LUKS2, VeraCrypt, GnuPG, Tor ve WireGuard Üzerine Derinlemesine Rehber",
      "Military-Grade Data Encryption and Secure Networking: An In-Depth Guide to LUKS2, VeraCrypt, GnuPG, Tor and WireGuard"
    ),
    summary: L(
      "Veri ve ağ güvenliğini uçtan uca kurun: tehdit modeli, kriptografik temeller, LUKS2 disk şifreleme, VeraCrypt konteynerleri, GnuPG anahtar yönetimi, dosya düzeyi şifreleme, Tor, WireGuard, katmanlı ağ mimarisi, adli dayanıklılık ve olay müdahalesi.",
      "Build end-to-end data and network security: threat modelling, cryptographic foundations, LUKS2 disk encryption, VeraCrypt containers, GnuPG key management, file-level encryption, Tor, WireGuard, layered network architecture, forensic resilience and incident response."
    ),
    highlights: L(
      [
        "Tehdit modeli, kriptografi temelleri, anahtar hiyerarşisi ve güven sınırları",
        "LUKS2 başlığı, keyslot yönetimi, donanım anahtarı, güvenli açılış ve ek birimler",
        "VeraCrypt, GnuPG alt anahtarları, akıllı kart, gocryptfs, age ve güvenli imha",
        "Tor köprüleri, onion servisleri, WireGuard, katmanlı tünel ve ağ segmentasyonu",
        "Anahtar yedekleme, adli dayanıklılık, olay müdahalesi ve uygulama kontrol listesi"
      ],
      [
        "Threat model, cryptography foundations, key hierarchy and trust boundaries",
        "LUKS2 header, keyslot management, hardware keys, secure boot and extra volumes",
        "VeraCrypt, GnuPG subkeys, smartcards, gocryptfs, age and secure disposal",
        "Tor bridges, onion services, WireGuard, layered tunnels and network segmentation",
        "Key backup, forensic resilience, incident response and an implementation checklist"
      ]
    ),
    tags: L(
      ["Şifreleme", "LUKS2", "VeraCrypt", "GnuPG", "Tor", "WireGuard", "Güvenlik"],
      ["Encryption", "LUKS2", "VeraCrypt", "GnuPG", "Tor", "WireGuard", "Security"]
    ),
    sections: [
      section(
        "threat-model",
        "circle-help",
        "Askeri seviye ne demek? Tehdit modeli, varlıklar ve güven sınırları",
        "What does military-grade mean? Threat model, assets and trust boundaries",
        [
          p(
            `Askeri seviye şifreleme ifadesi pazarlama dilinde sıklıkla abartılır. Gerçekte belirli bir ürünün değil, güvenlik hedefinin ve tehdit modelinin konuşulması gerekir. Bir kuruluş için askeri seviye, yetkisiz erişim, veri sızıntısı, cihaz ele geçirme, ağ dinleme ve fiziksel müdahale gibi tehditlere karşı kanıtlanmış kriptografik standartların doğru anahtar yönetimiyle birleştirilmesi anlamına gelir. AES-256 veya ChaCha20-Poly1305 gibi algoritmalar güçlüdür; zayıf halka çoğunlukla parola, anahtar saklama, uç nokta güvenliği ve kullanım hatasıdır.`,
            `The phrase military-grade encryption is often exaggerated in marketing. In reality one must discuss a specific security objective and threat model, not a product label. For an organisation military-grade means combining proven cryptographic standards with correct key management against threats such as unauthorised access, data leakage, device seizure, network interception and physical tampering. Algorithms such as AES-256 or ChaCha20-Poly1305 are strong; the weak link is usually the passphrase, key storage, endpoint security and human error.`
          ),
          table(
            ["Varlık", "Tehdit", "Birincil kontrol", "İkincil kontrol"],
            ["Asset", "Threat", "Primary control", "Secondary control"],
            [
              ["Dizüstü diski", "Cihazın çalınması veya kaybolması", "LUKS2 tam disk şifreleme", "Secure Boot, güvenli çalışma alanı"],
              ["Yedek disk", "Fiziksel ele geçirme", "LUKS2 veya şifreli arşiv", "Ayrı konum ve anahtar"],
              ["Hassas dosyalar", "Yetkisiz okuma", "GnuPG veya age", "Dosya izinleri, erişim kontrolü"],
              ["E-posta ve mesajlar", "Dinleme ve kimlik taklidi", "GnuPG veya Signal", "İmza doğrulama, anahtar doğrulama"],
              ["Ağ trafiği", "ISS veya yerel dinleme", "WireGuard, Tor", "DNS şifreleme, ağ segmentasyonu"],
              ["Kimlik bilgileri", "Çalınma ve kötüye kullanım", "Donanım token, parola yöneticisi", "2FA, en az yetki"],
              ["Anahtar ve parolalar", "Kayıp veya ifşa", "Şifreli yedek, Shamir bölme", "Erişim günlüğü, prosedür"]
            ],
            [
              ["Laptop disk", "Device theft or loss", "LUKS2 full disk encryption", "Secure Boot, secure workspace"],
              ["Backup disk", "Physical seizure", "LUKS2 or encrypted archive", "Separate location and key"],
              ["Sensitive files", "Unauthorised reading", "GnuPG or age", "File permissions, access control"],
              ["Email and messages", "Interception and impersonation", "GnuPG or Signal", "Signature verification, key verification"],
              ["Network traffic", "ISP or local interception", "WireGuard, Tor", "DNS encryption, network segmentation"],
              ["Credentials", "Theft and misuse", "Hardware token, password manager", "2FA, least privilege"],
              ["Keys and passphrases", "Loss or disclosure", "Encrypted backup, Shamir splitting", "Access logging, procedure"]
            ]
          ),
          callout(
            "warn",
            "Şifreleme açık veriyi kurtarmaz",
            "Encryption does not rescue plaintext",
            "Şifreleme yalnızca verinin depolama veya aktarım sırasında okunmasını zorlaştırır. Cihaz açıkken veya oturum açıkken kötü amaçlı yazılım, ekran görüntüsü, bellek incelemesi ya da bulut senkronizasyonu veriyi açığa çıkarabilir. Şifreleme bir katmandır; işletim sistemi sertleştirmesi, en az yetki, güncelleme ve kullanıcı farkındalığıyla birlikte çalışır.",
            "Encryption only makes data harder to read at rest or in transit. While the device is unlocked or a session is active, malware, screenshots, memory inspection or cloud synchronisation can expose data. Encryption is one layer; it works together with operating system hardening, least privilege, updates and user awareness."
          )
        ]
      ),
      section(
        "crypto-foundations",
        "key",
        "Kriptografik temeller: simetrik, asimetrik, AEAD ve anahtar türetme",
        "Cryptographic foundations: symmetric, asymmetric, AEAD and key derivation",
        [
          p(
            `Simetrik şifreleme aynı anahtarı hem şifreleme hem deşifreleme için kullanır ve büyük veri hacimlerinde hızlıdır. AES-256 ve ChaCha20 bu alanda yaygın standartlardır. Asimetrik şifreleme ise açık ve özel anahtar çiftiyle çalışır; anahtar değişimi, dijital imza ve kimlik doğrulama için kullanılır. Modern protokoller ikisini birleştirir: asimetrik yöntemle oturum anahtarı kurulur, ardından veri AEAD modunda simetrik olarak şifrelenir.`,
            `Symmetric encryption uses the same key for encryption and decryption and is fast on large data volumes. AES-256 and ChaCha20 are common standards in this area. Asymmetric encryption works with a public and private key pair and is used for key exchange, digital signatures and authentication. Modern protocols combine both: an asymmetric method establishes a session key, then data is encrypted symmetrically in AEAD mode.`
          ),
          table(
            ["Kavram", "Ne yapar?", "Tipik algoritma", "Nerede kullanılır?"],
            ["Concept", "What does it do?", "Typical algorithm", "Where is it used?"],
            [
              ["Simetrik şifreleme", "Aynı anahtarla şifreleme ve deşifreleme", "AES-256-GCM, XChaCha20-Poly1305", "Disk, dosya, tünel"],
              ["Asimetrik şifreleme", "Açık anahtarla şifreleme, özel anahtarla açma", "X25519, RSA", "Anahtar değişimi, kimlik"],
              ["Dijital imza", "Verinin kaynağını ve bütünlüğünü kanıtlama", "Ed25519, ECDSA", "GnuPG, Secure Boot, SSH"],
              ["AEAD", "Şifreleme ve bütünlük birlikte", "AES-GCM, ChaCha20-Poly1305", "LUKS2, WireGuard, TLS"],
              ["Hash", "Tek yönlü özet", "SHA-256, BLAKE2", "Bütünlük, parola depolama"],
              ["KDF", "Paroladan anahtar türetme", "Argon2id, PBKDF2", "LUKS2, parola yöneticisi"],
              ["Entropi", "Tahmin edilemeyen rastgelelik", "Çekirdek CSPRNG", "Anahtar üretimi"]
            ],
            [
              ["Symmetric encryption", "Encrypts and decrypts with the same key", "AES-256-GCM, XChaCha20-Poly1305", "Disk, file, tunnel"],
              ["Asymmetric encryption", "Encrypts with public key, opens with private key", "X25519, RSA", "Key exchange, identity"],
              ["Digital signature", "Proves origin and integrity of data", "Ed25519, ECDSA", "GnuPG, Secure Boot, SSH"],
              ["AEAD", "Encryption and integrity together", "AES-GCM, ChaCha20-Poly1305", "LUKS2, WireGuard, TLS"],
              ["Hash", "One-way digest", "SHA-256, BLAKE2", "Integrity, password storage"],
              ["KDF", "Derives a key from a passphrase", "Argon2id, PBKDF2", "LUKS2, password manager"],
              ["Entropy", "Unpredictable randomness", "Kernel CSPRNG", "Key generation"]
            ]
          ),
          p(
            `Parola tabanlı şifrelemede güvenlik, parolanın uzunluğu ve KDF maliyetiyle doğru orantılıdır. LUKS2 varsayılan olarak Argon2id kullanır ve bellek ile yineleme maliyetini ayarlanabilir tutar. Yüksek entropili bir parola cümlesi seçmek, kısa ve karmaşık görünen bir paroladan daha güvenlidir. Aynı parolayı birden fazla yerde kullanmak, bir sızıntının tüm sistemlere yayılmasına yol açar. Donanım anahtarı veya TPM gibi ek faktörler tek başına parola yerine geçmez; katmanlı koruma sağlar.`,
            `In passphrase-based encryption security is proportional to passphrase length and KDF cost. LUKS2 uses Argon2id by default and keeps memory and iteration cost configurable. Choosing a high-entropy passphrase is stronger than a short complex-looking password. Reusing the same passphrase in multiple places lets one leak spread to all systems. Extra factors such as a hardware key or TPM do not replace a passphrase alone; they add layered protection.`
          )
        ]
      ),
      section(
        "luks2-architecture",
        "hard-drive",
        "LUKS2 mimarisi: dm-crypt, başlık, keyslot ve token",
        "LUKS2 architecture: dm-crypt, header, keyslots and tokens",
        [
          p(
            `LUKS2, Linux çekirdeğindeki dm-crypt alt sistemi üzerinde çalışan bir disk şifreleme biçimidir. Diskin başında şifreleme parametrelerini, anahtar yuvalarını ve meta verileri taşıyan bir başlık bulunur. Bu başlık silinirse veri fiziksel olarak diskte durmaya devam etse bile şifre çözülemez; bu nedenle başlık yedeği kritik öneme sahiptir. LUKS2, LUKS1'e göre daha esnek başlık yapısı, birden fazla anahtar yuvası, Argon2id desteği ve entegrasyon eklentileri sunar.`,
            `LUKS2 is a disk encryption format running on the dm-crypt subsystem in the Linux kernel. At the start of the disk is a header carrying encryption parameters, key slots and metadata. If this header is destroyed the data cannot be decrypted even though it physically remains on disk; therefore a header backup is critical. Compared with LUKS1, LUKS2 offers a more flexible header structure, multiple key slots, Argon2id support and integration plugins.`
          ),
          table(
            ["Bileşen", "Görevi", "Risk", "Kontrol"],
            ["Component", "Role", "Risk", "Control"],
            [
              ["Başlık", "Anahtar yuvaları ve parametreler", "Bozulursa veri açılamaz", "luksHeaderBackup, ayrı yedek"],
              ["Keyslot", "Ana parolayı koruyan anahtar yuvası", "Zayıf parola kırılabilir", "Güçlü parola, Argon2id"],
              ["Master key", "Veriyi fiilen şifreleyen anahtar", "Diskteki tüm veriyi açar", "Bellekte kalır, dışarı sızmamalı"],
              ["Token", "Harici sistem entegrasyonu", "Yanlış yapılandırma açığa çıkarır", "TPM/FIDO2 politikası"],
              ["dm-crypt", "Sektör düzeyinde şifreleme", "Çekirdek sürüm hatası", "Güncel çekirdek, test"],
              ["Header backup", "Kurtarma kopyası", "Yetkisiz erişim", "Şifreli ayrı ortamda saklama"]
            ],
            [
              ["Header", "Key slots and parameters", "Corruption makes data unrecoverable", "luksHeaderBackup, separate backup"],
              ["Keyslot", "Protects the master key with a passphrase", "Weak passphrase can be cracked", "Strong passphrase, Argon2id"],
              ["Master key", "Actually encrypts the data", "Unlocks all data on disk", "Stays in memory, must not leak"],
              ["Token", "External system integration", "Misconfiguration exposes keys", "TPM/FIDO2 policy"],
              ["dm-crypt", "Sector-level encryption", "Kernel version bug", "Updated kernel, testing"],
              ["Header backup", "Recovery copy", "Unauthorised access", "Store encrypted in separate media"]
            ]
          ),
          code(
            "Disk ve LUKS başlığı inceleme",
            "Inspecting a disk and LUKS header",
            `lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
sudo cryptsetup luksDump /dev/nvme0n1p3
sudo cryptsetup luksDump --dump-json-metadata /dev/nvme0n1p3
sudo cryptsetup isLuks --type luks2 /dev/nvme0n1p3
sudo blkid /dev/nvme0n1p3
sudo fdisk -l /dev/nvme0n1`,
            "luksDump çıktısı sürüm, cipher, key size, keyslot türü, PBKDF parametreleri ve token bilgisini gösterir. Herhangi bir işlem yapmadan önce doğru aygıtı seçtiğinizden emin olun; yanlış disk üzerinde luksFormat veya luksErase geri dönüşsüz veri kaybına yol açar. lsblk ve blkid çıktısını not alın.",
            "luksDump output shows version, cipher, key size, keyslot type, PBKDF parameters and token information. Before any operation confirm you selected the right device; luksFormat or luksErase on the wrong disk causes irreversible data loss. Record the lsblk and blkid output."
          )
        ]
      ),
      section(
        "luks2-operations",
        "terminal",
        "LUKS2 oluşturma, açma, bağlama ve anahtar yönetimi",
        "Creating, opening, mounting LUKS2 and managing keys",
        [
          p(
            `Yeni bir LUKS2 birimi oluşturmak için önce hedef disk veya bölümü belirleyin, varsa eski dosya sistemini yedekleyin ve luksFormat komutunu çalıştırın. Biçimlendirmeden sonra birim luksOpen ile açılır, üzerine dosya sistemi oluşturulur ve mount edilir. Kalıcı açılış için /etc/crypttab ve /etc/fstab dosyalarına doğru UUID değerleriyle kayıt eklenir. Yanlış UUID veya eksik nofail seçeneği açılışı kilitleyebilir; bu nedenle değişikliklerden önce her zaman bir kurtarma ortamı ve başlık yedeği bulundurun.`,
            `To create a new LUKS2 volume identify the target disk or partition, back up any existing filesystem and run luksFormat. After formatting open the volume with luksOpen, create a filesystem on it and mount it. For persistent unlocking add the correct UUID entries to /etc/crypttab and /etc/fstab. A wrong UUID or a missing nofail option can block boot, so always keep a rescue environment and a header backup before changes.`
          ),
          code(
            "LUKS2 birimi oluşturma ve bağlama",
            "Creating and mounting a LUKS2 volume",
            `sudo cryptsetup luksFormat --type luks2 --cipher aes-xts-plain64 --key-size 512 --hash sha256 --pbkdf argon2id /dev/sdb1
sudo cryptsetup luksOpen /dev/sdb1 secure_data
sudo mkfs.ext4 -L secure_data /dev/mapper/secure_data
sudo mkdir -p /mnt/secure_data
sudo mount /dev/mapper/secure_data /mnt/secure_data
df -hT /mnt/secure_data
sudo umount /mnt/secure_data
sudo cryptsetup luksClose secure_data`,
            "aes-xts-plain64 seçeneğinde 512 bit anahtar boyutu iki adet 256 bit anahtarın birleşimidir; AES-256-XTS güvenliği sağlar. Sisteme bağlı çalışırken mkfs komutunun hedefinin /dev/mapper/secure_data olduğundan emin olun; ham disk üzerine mkfs çalıştırmak şifrelemeyi bozar. Test amaçlı bir USB veya boş disk kullanarak önce tüm adımları prova edin.",
            "With aes-xts-plain64 a 512-bit key size combines two 256-bit keys and provides AES-256-XTS security. While working connected to the system make sure mkfs targets /dev/mapper/secure_data; running mkfs on the raw disk destroys encryption. Rehearse all steps on a test USB or empty disk first."
          ),
          code(
            "Kalıcı crypttab ve fstab kaydı",
            "Persistent crypttab and fstab entries",
            `sudo blkid /dev/sdb1
sudo blkid /dev/mapper/secure_data
sudo tee /etc/crypttab >/dev/null <<'EOF'
secure_data UUID=11111111-2222-3333-4444-555555555555 none luks,discard
EOF
sudo tee -a /etc/fstab >/dev/null <<'EOF'
UUID=aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee /mnt/secure_data ext4 defaults,nofail 0 2
EOF
sudo cryptdisks_start secure_data
sudo mount -a
findmnt /mnt/secure_data`,
            "crypttab alanları sırasıyla birim adı, kaynak UUID, anahtar dosyası ve seçeneklerdir. none parola sorulacağını belirtir. discard seçeneği SSD'lerde TRIM desteği sağlar ancak verinin silindiği blokların açığa çıkmasına yol açabilir; tehdit modelinize göre değerlendirin. fstab içindeki UUID luksOpen sonrasında oluşan dosya sistemine aittir, ham bölümün UUID'si değildir.",
            "The crypttab fields are volume name, source UUID, key file and options. none means the passphrase will be prompted. The discard option enables TRIM on SSDs but can reveal which blocks were deleted; evaluate it against your threat model. The UUID in fstab belongs to the filesystem created after luksOpen, not the raw partition UUID."
          ),
          code(
            "Anahtarlama ve kurtarma işlemleri",
            "Key management and recovery operations",
            `sudo cryptsetup luksAddKey /dev/sdb1
sudo cryptsetup luksChangeKey /dev/sdb1
sudo cryptsetup luksRemoveKey /dev/sdb1
sudo cryptsetup luksKillSlot /dev/sdb1 1
sudo cryptsetup luksHeaderBackup /dev/sdb1 --header-backup-file luks-header-sdb1.img
sudo cryptsetup luksHeaderRestore /dev/sdb1 --header-backup-file luks-header-sdb1.img
sudo cryptsetup luksDump /dev/sdb1 | grep -E "Keyslots|Key Slot|Created|Argon"`,
            "Başlık yedeği tüm anahtar yuvalarını içerir; bu dosya çalınırsa saldırgan disk başlığını değiştirip parola kırmayı deneyebilir. Yedeği şifreli bir ortamda saklayın. Yeni parola eklerken mevcut bir anahtar yuvalı parolayı doğrulamak gerekir. Yedek parola veya kurtarma anahtarını güvenli bir kasada tutmak, tek parola kaybında veri kaybını önler.",
            "A header backup contains all key slots; if stolen an attacker can restore the header and attempt to crack the passphrase. Store the backup in an encrypted location. Adding a new passphrase requires an existing valid keyslot passphrase. Keep a backup passphrase or recovery key in a secure safe to avoid data loss if the only passphrase is lost."
          )
        ]
      ),
      section(
        "luks2-hardening",
        "lock",
        "LUKS2 sertleştirme: PBKDF, donanım anahtarı, Secure Boot ve ek önlemler",
        "LUKS2 hardening: PBKDF, hardware keys, Secure Boot and extra measures",
        [
          p(
            `Varsayılan LUKS2 ayarları çoğu kullanıcı için yeterlidir; ileri düzey güvenlik için PBKDF parametrelerini donanıma göre ayarlamak, anahtar yuvalarını düzenli olarak gözden geçirmek ve mümkünse ikinci bir faktör eklemek gerekir. FIDO2 veya TPM2 tabanlı açılış, parola ile birlikte kullanıldığında cihazın çalınması veya disk çıkarılması senaryolarına karşı ek koruma sağlar. Ancak TPM ölçümleri çekirdek veya initramfs güncellemesiyle değişebilir; bu durumda açılış sırasında kurtarma parolası istenir.`,
            `Default LUKS2 settings are sufficient for most users; for advanced security tune PBKDF parameters to the hardware, review key slots regularly and add a second factor where possible. FIDO2 or TPM2 based unlocking used together with a passphrase adds protection against device theft or disk removal. However TPM measurements change with kernel or initramfs updates, in which case a recovery passphrase is requested at boot.`
          ),
          code(
            "LUKS2 keyslot ve PBKDF durumu",
            "LUKS2 keyslot and PBKDF status",
            `sudo cryptsetup luksDump /dev/sdb1
sudo cryptsetup luksConvertKey --pbkdf argon2id --pbkdf-memory 1048576 --pbkdf-time 3000 /dev/sdb1
sudo cryptsetup luksAddKey --pbkdf argon2id --pbkdf-memory 1048576 --pbkdf-time 3000 /dev/sdb1
sudo systemd-cryptenroll --fido2-device list /dev/sdb1
sudo systemd-cryptenroll --fido2-device auto /dev/sdb1
sudo systemd-cryptenroll --tpm2-device auto --tpm2-pcrs 0+2+7+15 /dev/sdb1
cat /etc/crypttab`,
            "Bellek ve süre değerlerini kendi cihazınızda ölçün; çok yüksek maliyet eski bir makinede açılışı uzatır. FIDO2 ve TPM2 enrollment işlemleri ek keyslot oluşturur; mutlaka mevcut parolalı bir keyslot ve kurtarma anahtarı bırakın. systemd-cryptenroll kullandıktan sonra crypttab seçeneklerine tpm2-device veya fido2-device eklenmelidir. Diski başka bir sisteme taktığınızda TPM anahtarı dokunun donanımına bağlı olduğu için açılmayabilir.",
            "Measure memory and time values on your own device; excessively high cost slows boot on old machines. FIDO2 and TPM2 enrollment create additional key slots; always keep an existing passphrase keyslot and a recovery key. After using systemd-cryptenroll add tpm2-device or fido2-device options to crypttab. If you move the disk to another system the TPM key is bound to the original hardware and may not unlock."
          ),
          p(
            `Takas alanı, hazırda bekletme ve çekirdek dökümleri şifreli disk korumasını atlatabilir. Swap dosyası veya bölümü şifrelenmemişse bellekte geçici olarak bulunan parola ve anahtarlar diskte açık yazılabilir. Hibernation kullanılıyorsa swap alanı mutlaka şifreli olmalıdır. Ayrıca güvenli önyükleme zinciri, initramfs bütünlüğü ve BIOS parolası fiziksel saldırganı engellemeye yardımcı olur. Güvenlik düzeyi arttıkça kullanılabilirlik maliyeti de artar; her ek önlemin tehdit modelinizdeki karşılığını değerlendirin.`,
            `Swap space, hibernation and kernel crash dumps can bypass disk encryption. If the swap file or partition is unencrypted passphrases and keys temporarily held in memory can be written to disk in plaintext. If hibernation is used the swap area must be encrypted. A secure boot chain, initramfs integrity and a BIOS password also help against a physical attacker. As security increases usability cost rises; evaluate every extra measure against your threat model.`
          )
        ]
      ),
      section(
        "veracrypt",
        "box",
        "VeraCrypt: platformlar arası konteynerler ve gizli birimler",
        "VeraCrypt: cross-platform containers and hidden volumes",
        [
          p(
            `VeraCrypt, Windows, macOS ve Linux arasında taşınabilir şifreli konteynerler oluşturmak için kullanılan açık kaynak bir araçtır. LUKS2'nin yerine geçmez; farklı bir kullanım amacı vardır. Bir dosya konteyneri oluşturup içine dosya sistemi yerleştirdiğinizde bu dosyayı bir USB bellekte veya bulut depolamada taşıyabilir, Linux'ta veracrypt veya cryptsetup ile bağlayabilirsiniz. Gizli birim özelliği, dış birim içinde ayrı parolayla açılan ikinci bir birim oluşturur; ancak bunun yanlış anlaşılan bir koruma sağladığı unutulmamalıdır.`,
            `VeraCrypt is an open-source tool used to create portable encrypted containers across Windows, macOS and Linux. It does not replace LUKS2; it serves a different purpose. If you create a file container and put a filesystem inside, you can carry that file on a USB drive or cloud storage and mount it on Linux with veracrypt or cryptsetup. Its hidden volume feature creates a second volume inside the outer one opened with a separate passphrase, but it is often misunderstood as stronger protection than it is.`
          ),
          code(
            "VeraCrypt konteynerini komut satırından oluşturma",
            "Creating a VeraCrypt container from the command line",
            `sudo apt install veracrypt
veracrypt --version
veracrypt -t -c /home/user/vault.hc --volume-type=normal --size=1073741824 --encryption=AES --hash=SHA-512 --filesystem=ext4 --pim=0 --keyfiles="" --random-source=/dev/urandom
veracrypt -t /home/user/vault.hc /mnt/vault
veracrypt -t -l
veracrypt -t -d /mnt/vault
cryptsetup --veracrypt --type tcrypt --test-passphrase /dev/sdb1`,
            "Konteyner boyutu bayt cinsindendir. -t terminal modunu, -c oluşturmayı, -l listeyi, -d ayırmayı belirtir. Parola istendiğinde uzun bir cümle girin. VeraCrypt birimini Linux'ta yerel olarak bağlamak için veracrypt paketi veya cryptsetup --veracrypt kullanılabilir; bazı dağıtımlarda FUSE desteği gerekir. Parolayı ve PIM değerini kaybetmek veri kaybı demektir.",
            "Container size is in bytes. -t selects terminal mode, -c create, -l list and -d dismount. Enter a long passphrase when prompted. To mount a VeraCrypt volume natively on Linux use the veracrypt package or cryptsetup --veracrypt; some distributions require FUSE support. Losing the passphrase and PIM value means data loss."
          ),
          p(
            `Gizli birimler, casus yazılım veya güvenilir olmayan ortamda zorlama altında makul inkar sağlamayı amaçlar. Dış birime yazı yapıldığında gizli birimin hasar görmemesi için VeraCrypt gizli birimi koruma seçeneğini kullanmak gerekir. Ancak adli inceleme, dosya sistemi günlükleri, yazma zamanları veya yedekler gizli birimin varlığını ele verebilir. Bu nedenle gizli birimi tek başına güvenlik gerekçesi olarak değil, iyi tanımlanmış bir senaryonun parçası olarak kullanın.`,
            `Hidden volumes aim to provide plausible deniability under coercion in hostile or untrusted environments. To avoid damaging the hidden volume when writing to the outer volume enable VeraCrypt's hidden volume protection. However forensic examination, filesystem journals, write timestamps or backups can reveal the existence of the hidden volume. Use a hidden volume not as a standalone security argument but as part of a well-defined scenario.`
          )
        ]
      ),
      section(
        "gnupg",
        "mail",
        "GnuPG: anahtar üretimi, alt anahtarlar, şifreleme, imza ve güven ağı",
        "GnuPG: key generation, subkeys, encryption, signing and the web of trust",
        [
          p(
            `GnuPG, OpenPGP standardının özgür yazılım uygulamasıdır; dosya şifreleme, e-posta şifreleme ve dijital imza için kullanılır. Güvenli bir kurulumda ana anahtar yalnızca sertifika ve anahtar yönetimi için kullanılır; günlük şifreleme ve imzalama işlemleri ayrı alt anahtarlarla yapılır. Özel anahtarlar güçlü bir parolayla korunur ve mümkünse akıllı kart veya donanım token içinde tutulur. Açık anahtarı doğru kişiye ait olduğunu kanıtlamak için parmak izini güvenilir bir kanaldan karşılaştırmak gerekir.`,
            `GnuPG is the free software implementation of the OpenPGP standard used for file encryption, email encryption and digital signatures. In a secure setup the primary key is used only for certification and key management; daily encryption and signing use separate subkeys. Private keys are protected with a strong passphrase and stored inside a smartcard or hardware token where possible. To trust that a public key belongs to the right person compare its fingerprint through a trusted channel.`
          ),
          code(
            "GnuPG anahtarı üretme ve inceleme",
            "Generating and inspecting a GnuPG key",
            `gpg --version
gpg --full-generate-key
gpg --list-secret-keys --keyid-format=long
gpg --list-keys --keyid-format=long
gpg --fingerprint user@example.com
gpg --edit-key user@example.com
gpg --output revoke.asc --gen-revoke user@example.com
gpg --armor --export user@example.com > public.asc`,
            "Etkileşimli sihirbazda ECC (ed25519/cv25519) veya RSA 4096 seçilebilir; modern kurulumlarda Ed25519 önerilir. Anahtarın son kullanma tarihini belirlemek ve düzenli olarak uzatmak iyi uygulamadır. İptal sertifikasını hemen üretip şifreli bir yerde saklamak, özel anahtarın kaybolması durumunda anahtarı geçersiz kılmayı sağlar. Anahtar kimliğini ve parmak izini not edin.",
            "In the interactive wizard choose ECC (ed25519/cv25519) or RSA 4096; Ed25519 is recommended for modern setups. Setting an expiry date and extending it regularly is good practice. Generate the revocation certificate immediately and store it encrypted so the key can be invalidated if the private key is lost. Record the key id and fingerprint."
          ),
          code(
            "Şifreleme, deşifreleme ve imza",
            "Encryption, decryption and signing",
            `gpg --encrypt --recipient user@example.com --output secret.gpg secret.txt
gpg --decrypt --output secret.txt secret.gpg
gpg --symmetric --cipher-algo AES256 --output archive.gpg archive.tar
gpg --decrypt --output archive.tar archive.gpg
gpg --sign --armor --output document.sig.asc document.pdf
gpg --verify document.sig.asc document.pdf
gpg --detach-sign --armor --output document.pdf.asc document.pdf
gpg --verify document.pdf.asc document.pdf
gpg --decrypt --list-only secret.gpg`,
            "Simetrik şifreleme aynı parolayla açılır ve alıcı anahtarı gerektirmez; dosyayı başka bir kanaldan paylaşacaksanız parolayı ayrı kanaldan iletin. İmza doğrulama, dosyanın değiştirilmediğini ve imzalayan anahtarın sahibi tarafından imzalandığını gösterir; anahtarın gerçekten o kişiye ait olduğunu doğrulamak ayrı bir adımdır. Çıktı dosyalarının izinlerini kısıtlayın.",
            "Symmetric encryption opens with the same passphrase and needs no recipient key; if you share the file through another channel send the passphrase separately. Signature verification shows the file was not altered and was signed by the key owner; verifying that the key belongs to that person is a separate step. Restrict permissions on output files."
          ),
          p(
            `Güven ağı modeli, kullanıcıların birbirlerinin anahtarlarını imzalamasına dayanır. Bugün pratikte çoğu kullanıcı birkaç güvendiği kişinin anahtarını doğrudan imzalar veya kurumsal bir anahtar politikası kullanır. Anahtar sunucusuna yüklenen açık anahtarın doğruluğu otomatik garanti değildir; saldırganlar sahte anahtar yükleyebilir. Bu nedenle parmak izi doğrulaması, anahtar değişiminde imza kontrolü ve mümkünse kurumsal sertifika altyapısı birlikte kullanılmalıdır.`,
            `The web of trust model relies on users signing each other's keys. In practice most users directly sign a few trusted people's keys or use an organisational key policy. A public key uploaded to a keyserver is not automatically authentic; attackers can upload fake keys. Therefore fingerprint verification, signature checks on key changes and, where possible, enterprise certificate infrastructure should be used together.`
          )
        ]
      ),
      section(
        "gpg-advanced",
        "shield-check",
        "GnuPG ileri düzey: akıllı kart, gpg-agent, SSH anahtarı ve hava boşluklu makine",
        "Advanced GnuPG: smartcards, gpg-agent, SSH keys and air-gapped machines",
        [
          p(
            `Özel anahtarları dizüstü diskinde tutmak, makinenin ele geçirilmesi durumunda ciddi risktir. OpenPGP akıllı kartlar veya YubiKey gibi donanım tokenları özel anahtarı cihaz içinde tutar ve imzalama işlemini kartta yapar. GnuPG, gpg-agent aracılığıyla bu kartı kullanır. Ayrıca gpg-agent SSH kimlik doğrulaması için de kullanılabilir; böylece SSH anahtarları da diske yazılmadan token içinde kalır.`,
            `Keeping private keys on a laptop disk is a serious risk if the machine is compromised. OpenPGP smartcards or hardware tokens such as YubiKey keep the private key inside the device and perform signing on the card. GnuPG uses the card through gpg-agent. gpg-agent can also be used for SSH authentication so SSH keys stay inside the token without being written to disk.`
          ),
          code(
            "Akıllı kart ve ajans durumu",
            "Smartcard and agent status",
            `gpg --card-status
gpg --card-edit
gpgconf --list-dirs
gpg-connect-agent "SCD SERIALNO" /bye
echo "enable-ssh-support" >> ~/.gnupg/gpg-agent.conf
gpg-connect-agent reloadagent /bye
ssh-add -L
gpg --export-ssh-key user@example.com`,
            "gpg --card-status kartın seri numarasını, slotları ve kalan deneme sayısını gösterir. Kart üzerindeki anahtarları değiştirmek için admin komutuyla yönetim moduna girilir. SSH için enable-ssh-support satırı eklenip ajan yeniden yüklenir; SSH_AUTH_SOCK ortam değişkeninin gpg-agent soketine yönlendirilmesi gerekir. PIN ve admin PIN değerlerini varsayılan bırakmayın.",
            "gpg --card-status shows the card serial, slots and remaining attempts. To change keys on the card enter admin mode with the admin command. For SSH add the enable-ssh-support line and reload the agent; the SSH_AUTH_SOCK environment variable must point to the gpg-agent socket. Do not leave PIN and admin PIN at default values."
          ),
          p(
            `Hava boşluklu bir makine, özel anahtar üretimi ve imzalama için güçlü bir izolasyon sağlar. Çevrimdışı bilgisayarda anahtar üretilir, yalnızca açık anahtar ve imzalı belgeler USB ile taşınır. Bu yöntem özellikle yüksek değerli kod imzalama ve kök sertifika yönetimi için kullanılır. Ancak USB taşıma ortamı da kötü amaçlı yazılım için vektör olabilir; yazma korumalı medya, temiz önyükleme ve dosya imza doğrulaması gerekir.`,
            `An air-gapped machine provides strong isolation for private key generation and signing. Generate keys on an offline computer and transfer only public keys and signed documents by USB. This method is used especially for high-value code signing and root certificate management. However the USB transfer medium can itself be a malware vector; write-protected media, clean boot and file signature verification are required.`
          )
        ]
      ),
      section(
        "file-level",
        "folder",
        "Dosya düzeyi şifreleme, şifreli arşivler ve güvenli imha",
        "File-level encryption, encrypted archives and secure disposal",
        [
          p(
            `Tam disk şifreleme cihazın tamamını korur; ancak bulut senkronizasyonu, paylaşılan klasörler veya tek tek dosya taşıma gibi senaryolarda dosya düzeyi şifreleme gerekir. gocryptfs, FUSE tabanlı şifreli bir dosya sistemi sunar ve dosyaları bağlı klasörde açık gösterir. age, modern ve sade bir dosya şifreleme aracıdır. fscrypt ise ext4 ve F2FS üzerinde dizin düzeyinde şifreleme sağlar. Hangi aracı seçerseniz seçin anahtar yedeğini ayrı tutun.`,
            `Full disk encryption protects the whole device, but cloud synchronisation, shared folders or moving individual files require file-level encryption. gocryptfs provides a FUSE-based encrypted filesystem that shows files as plaintext in a mounted folder. age is a modern, simple file encryption tool. fscrypt provides directory-level encryption on ext4 and F2FS. Whichever tool you choose, keep the key backup separately.`
          ),
          code(
            "Dosya düzeyi şifreleme araçları",
            "File-level encryption tools",
            `sudo apt install gocryptfs age
mkdir -p ~/vault-cipher ~/vault-plain
gocryptfs -init ~/vault-cipher
gocryptfs ~/vault-cipher ~/vault-plain
fusermount -u ~/vault-plain
age -r age1examplepublickey -o secret.age secret.txt
age -d -i key.txt secret.age
age-keygen -o key.txt
gpg --symmetric --cipher-algo AES256 --output backup.tar.gz.gpg backup.tar.gz
shred -u -z -n 3 secret.txt
fstrim -av`,
            "gocryptfs şifreli metin dizinini açık dizine bağlar; açık dizine yazılan dosyalar otomatik şifrelenir. age komutunda -r alıcı açık anahtarını, -i özel anahtar dosyasını belirtir. shred SSD'lerde ve kopya-on-write dosya sistemlerinde her zaman fiziksel silme garantisi vermez; SSD'lerde şifreleme ve fstrim daha güvenilir sonuç verir. Önemli verilerde dosyayı silmek yerine şifreli konteyneri yok etmek daha güvenlidir.",
            "gocryptfs mounts the encrypted cipher directory onto the plain directory; files written to the plain directory are encrypted automatically. In age, -r specifies the recipient public key and -i the identity file. shred does not always guarantee physical erasure on SSDs and copy-on-write filesystems; on SSDs encryption and fstrim are more reliable. For important data destroying the encrypted container is safer than deleting individual files."
          ),
          callout(
            "warn",
            "Silinen dosya her zaman gitmez",
            "A deleted file does not always leave",
            `Bir dosyayı silmek yalnızca dizin kaydını kaldırır; veri blokları yeni veri yazılana kadar diskte kalabilir. SSD'lerde TRIM ve aşınma dengeleme nedeniyle fiziksel konum belirsizdir. Yedekler, bulut senkronizasyonu ve dosya sistemi günlükleri de kopyalar tutabilir. Gerçekten gizli kalması gereken veriler için baştan şifreli depolama kullanın ve imha gerektiğinde tüm anahtarı yok edin.`,
            `Deleting a file only removes the directory entry; data blocks can remain on disk until overwritten. On SSDs TRIM and wear levelling make the physical location uncertain. Backups, cloud sync and filesystem journals can also retain copies. For data that must truly remain secret use encrypted storage from the start and destroy the entire key when disposal is required.`
          )
        ]
      ),
      section(
        "tor",
        "globe",
        "Tor: onion yönlendirme, onion servisleri, köprüler ve doğru kullanım",
        "Tor: onion routing, onion services, bridges and correct use",
        [
          p(
            `Tor, trafiği üç röle üzerinden şifreli katmanlar halinde yönlendirerek kullanıcının IP adresi ile hedef sunucu arasındaki doğrudan bağlantıyı koparır. Gönüllü çıkış düğümü hedefe giden trafiği görür; bu nedenle yalnızca HTTPS kullanmak ve Tor Browser'ın sağladığı parmak izi korumalarına güvenmek gerekir. Tor anonimlik sağlar ancak kullanıcı oturum açtığı hesaplar, indirdiği dosyalar veya tarayıcı parmak izi üzerinden kimliğini ele verebilir.`,
            `Tor breaks the direct connection between a user's IP address and the destination server by routing traffic through three relays in encrypted layers. The volunteer exit node sees traffic to the destination, so use only HTTPS and rely on the fingerprinting protections of Tor Browser. Tor provides anonymity, but accounts you log into, files you download or browser fingerprints can still reveal your identity.`
          ),
          table(
            ["Özellik", "Tor", "VPN", "Tor + VPN"],
            ["Feature", "Tor", "VPN", "Tor over VPN"],
            [
              ["Kimden gizler?", "Hedef ve yerel ağ dahil çoğu gözlemci", "Yerel ağ ve ISS", "ISS ve giriş düğümü ayrılır"],
              ["Kime güvenir?", "Üç röle, dağıtık", "VPN sağlayıcısı", "VPN sağlayıcısı ve röleler"],
              ["Hız", "Düşük-orta", "Yüksek", "Düşük"],
              ["Hedef görür mü?", "Çıkış düğümü görür", "Hedef gerçek IP'yi görür", "Çıkış düğümü görür"],
              ["Kullanım", "Anonim gezinme, sansür aşma", "Güvenilmeyen ağ, uzak erişim", "Daha güçlü gizlilik, daha yavaş"]
            ],
            [
              ["Hides from", "Most observers including destination and local network", "Local network and ISP", "ISP and entry guard are separated"],
              ["Trusts whom?", "Three relays, distributed", "VPN provider", "VPN provider and relays"],
              ["Speed", "Low-medium", "High", "Low"],
              ["Does destination see you?", "Exit relay sees traffic", "Destination sees real IP", "Exit relay sees traffic"],
              ["Use", "Anonymous browsing, circumvention", "Untrusted network, remote access", "Stronger privacy, slower"]
            ]
          ),
          code(
            "Tor servisi ve köprü yapılandırması",
            "Configuring the Tor service and bridges",
            `sudo apt install tor torsocks
sudo systemctl status tor --no-pager
torsocks curl https://check.torproject.org/api/ip
sudo tee -a /etc/tor/torrc >/dev/null <<'EOF'
UseBridges 1
ClientTransportPlugin obfs4 exec /usr/bin/obfs4proxy
Bridge obfs4 192.0.2.10:443 0000000000000000000000000000000000000000 cert=example iat-mode=0
EOF
sudo systemctl restart tor
sudo journalctl -u tor -n 50 --no-pager`,
            "Köprü adreslerini doğrudan Tor Projesi'nin köprü sayfasından veya Tor Browser üzerinden alın; örnekteki köprü sahte değerlerdir. obfs4 köprüleri trafiği rastgele görünümlü hale getirir; Snowflake ve meek gibi taşıma yöntemleri farklı engelleme türlerinde işe yarar. Tor Browser'da köprü ayarı ayrıca Güvenlik Düzeyi ve JavaScript kısıtlamalarıyla birlikte kullanılmalıdır.",
            "Get bridge addresses from the Tor Project bridge page or through Tor Browser; the bridge in the example is a dummy. obfs4 bridges make traffic look random; transports such as Snowflake and meek help against different blocking types. Bridge settings in Tor Browser should be used together with Security Level and JavaScript restrictions."
          ),
          p(
            `Onion servisleri, sunucunun kendi kimliğini bir .onion adresiyle sunduğu ve istemcinin sunucuya doğrudan Tor ağı üzerinden bağlandığı yapılardır. Sunucunun gerçek IP adresi gizlenir ve trafik uçtan uca Tor devreleri içinde kalır. Hassas yönetim arayüzlerini onion servisi olarak yayınlamak güçlü bir gizlilik sağlar; ancak servis anahtarını yedeklemek, erişim yetkisini sınırlamak ve güncellemeleri takip etmek gerekir.`,
            `Onion services let a server present its own identity at a .onion address while the client connects directly through the Tor network. The server's real IP is hidden and traffic stays end-to-end inside Tor circuits. Publishing sensitive administration interfaces as an onion service provides strong privacy, but you must back up the service key, limit access and track updates.`
          )
        ]
      ),
      section(
        "wireguard",
        "network",
        "WireGuard: modern tünel, anahtar yönetimi ve güvenli sunucu yapılandırması",
        "WireGuard: modern tunnel, key management and secure server configuration",
        [
          p(
            `WireGuard, küçük kod tabanı, modern kriptografi ve yüksek performansıyla öne çıkan bir VPN protokolüdür. Curve25519 anahtar değişimi, ChaCha20-Poly1305 şifreleme ve BLAKE2 özetleme kullanır. Linux çekirdeğine entegre çalışır ve wg-quick aracıyla basit yapılandırma dosyaları oluşturulur. Her uçta bir özel ve açık anahtar çifti bulunur; yalnızca açık anahtarlar karşılıklı olarak paylaşılır.`,
            `WireGuard is a VPN protocol known for its small codebase, modern cryptography and high performance. It uses Curve25519 key exchange, ChaCha20-Poly1305 encryption and BLAKE2 hashing. It runs integrated in the Linux kernel and wg-quick creates simple configuration files. Each endpoint has a private and public key pair; only public keys are exchanged between peers.`
          ),
          code(
            "Sunucu ve istemci anahtarlarını üretme",
            "Generating server and client keys",
            `sudo apt install wireguard
umask 077
wg genkey | tee server-private.key | wg pubkey > server-public.key
wg genkey | tee client-private.key | wg pubkey > client-public.key
cat server-public.key
cat client-public.key
sudo mkdir -p /etc/wireguard
sudo cp server-private.key /etc/wireguard/server.key`,
            "Özel anahtar dosyalarının izinleri yalnızca sahibine okuma yazma hakkı vermelidir; umask 077 bunu sağlar. İstemci özel anahtarı sunucuda saklamayın. Anahtarları bir parola yöneticisinde veya şifreli yedekte saklayın; anahtar sızıntısı tünelin güvenliğini tamamen ortadan kaldırır.",
            "Private key files must be readable and writable only by the owner; umask 077 ensures this. Do not store the client private key on the server. Keep keys in a password manager or encrypted backup; key leakage completely defeats tunnel security."
          ),
          code(
            "Sunucu wg0.conf dosyası",
            "Server wg0.conf file",
            `sudo tee /etc/wireguard/wg0.conf >/dev/null <<'EOF'
[Interface]
Address = 10.8.0.1/24
ListenPort = 51820
PrivateKey = SERVER_PRIVATE_KEY
PostUp = iptables -A FORWARD -i wg0 -j ACCEPT
PostUp = iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT
PostDown = iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE

[Peer]
PublicKey = CLIENT_PUBLIC_KEY
AllowedIPs = 10.8.0.2/32
EOF
sudo sysctl -w net.ipv4.ip_forward=1
sudo tee -a /etc/sysctl.d/99-wireguard.conf >/dev/null <<'EOF'
net.ipv4.ip_forward=1
EOF
sudo systemctl enable --now wg-quick@wg0
sudo wg show`,
            "SERVER_PRIVATE_KEY, CLIENT_PUBLIC_KEY ve eth0 değerlerini kendi ortamınıza göre değiştirin. eth0 dış ağ arayüzüdür; bazı sistemlerde enp0s3 veya ens3 olabilir. iptables yerine nftables veya firewalld kullanıyorsanız NAT ve yönlendirme kurallarını buna göre yazın. Sunucuda 51820/UDP portunu güvenlik duvarında açın ve SSH erişimini sınırlayın.",
            "Replace SERVER_PRIVATE_KEY, CLIENT_PUBLIC_KEY and eth0 with your environment. eth0 is the external interface; on some systems it may be enp0s3 or ens3. If you use nftables or firewalld instead of iptables write the NAT and forwarding rules accordingly. Open port 51820/UDP in the server firewall and restrict SSH access."
          ),
          p(
            `İstemci yapılandırmasında AllowedIPs 0.0.0.0/0, ::/0 tüm trafiği tünele yönlendirir; yalnızca belirli bir ağa erişim için ilgili alt ağı yazmak split tunnelling sağlar. DNS sunucusunu tünel içindeki güvenilir bir çözümleyiciye ayarlamak DNS sızıntısını azaltır. WireGuard'ın kendi başına kill switch'i yoktur; sistem kapanırken trafik sızmasını önlemek için firewall veya wg-quick seçenekleriyle önlem alın. MTU değeri bazı ağlarda 1280-1420 arasında düşürülmelidir.`,
            `In the client configuration AllowedIPs 0.0.0.0/0, ::/0 routes all traffic through the tunnel; writing only a specific subnet provides split tunnelling. Setting DNS to a trusted resolver inside the tunnel reduces DNS leaks. WireGuard has no built-in kill switch; prevent traffic leaks during disconnection with firewall rules or wg-quick options. MTU may need to be lowered to 1280-1420 on some networks.`
          )
        ]
      ),
      section(
        "layered-network",
        "server",
        "Katmanlı ağ güvenliği: Tor, VPN, SSH tünelleri, DNS ve izolasyon",
        "Layered network security: Tor, VPN, SSH tunnels, DNS and isolation",
        [
          p(
            `Tek bir gizlilik aracı her tehdide karşı yeterli değildir. Tehdit modeline göre katmanlar birleştirilir: kurumsal erişim için WireGuard, anonim gezinme için Tor Browser, güvenilmeyen ağda DNS sızıntısını önlemek için şifreli DNS, yönetim için yalnızca anahtar tabanlı SSH ve ayrıcalıklı işlemler için ayrı kullanıcı hesapları. Katmanların sırası ve birbirini etkileme biçimi önemlidir; örneğin Tor üzerinden VPN kullanmak gecikmeyi artırırken ISS'nin Tor kullanımını görmesini engellemez.`,
            `A single privacy tool is not sufficient against every threat. Combine layers according to the threat model: WireGuard for organisational access, Tor Browser for anonymous browsing, encrypted DNS to prevent leaks on untrusted networks, key-only SSH for administration and separate user accounts for privileged work. The order of layers and how they interact matters; for example using a VPN over Tor increases latency but does not hide Tor usage from the ISP.`
          ),
          table(
            ["İhtiyaç", "Önerilen kombinasyon", "Kaçınılması gereken"],
            ["Need", "Recommended combination", "Avoid"],
            [
              ["Kurumsal uzak erişim", "WireGuard + anahtar tabanlı SSH + MFA", "Yönetim portunu internete açmak"],
              ["Anonim araştırma", "Tor Browser + ayrı kimlik + indirme izolasyonu", "Tor içinde kişisel hesaplara girmek"],
              ["Halka açık Wi-Fi", "WireGuard + şifreli DNS + firewall", "Doğrulama yapmadan ağa güvenmek"],
              ["Dosya paylaşımı", "GnuPG veya age + imza doğrulama", "Şifresiz bulut bağlantısı"],
              ["Sunucu yönetimi", "VPN veya onion servisi + anahtar + denetim", "Parola ile SSH"],
              ["Yedek taşıma", "LUKS2 veya VeraCrypt + ayrı anahtar", "Şifresiz harici disk"]
            ],
            [
              ["Corporate remote access", "WireGuard + key-based SSH + MFA", "Exposing management ports to the internet"],
              ["Anonymous research", "Tor Browser + separate identity + download isolation", "Logging into personal accounts over Tor"],
              ["Public Wi-Fi", "WireGuard + encrypted DNS + firewall", "Trusting the network without verification"],
              ["File sharing", "GnuPG or age + signature verification", "Unencrypted cloud links"],
              ["Server administration", "VPN or onion service + key + auditing", "Password SSH"],
              ["Backup transport", "LUKS2 or VeraCrypt + separate key", "Unencrypted external disk"]
            ]
          ),
          code(
            "Şifreli DNS, güvenlik duvarı ve SSH sertleştirme",
            "Encrypted DNS, firewall and SSH hardening",
            `resolvectl status
resolvectl dns eth0 9.9.9.9 149.112.112.112
resolvectl dnssec eth0 yes
resolvectl flush-caches
sudo tee /etc/ssh/sshd_config.d/99-hardening.conf >/dev/null <<'EOF'
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
KbdInteractiveAuthentication no
X11Forwarding no
MaxAuthTries 3
AllowUsers admin
EOF
sudo sshd -t
sudo systemctl reload ssh
sudo nft list ruleset`,
            "DNS ayarlarını kendi ağ arayüzünüz ve güvenilir çözümleyicinizle değiştirin. DNS over TLS veya HTTPS kullanmak yerel ağdaki dinlemeyi azaltır ancak çözümleyiciye yine güvenmek gerekir. SSH'ta parola doğrulamasını kapatmadan önce anahtar girişinin çalıştığını ayrı bir oturumda test edin. nftables veya ufw ile yalnızca gerekli portları açın.",
            "Replace DNS settings with your network interface and trusted resolver. DNS over TLS or HTTPS reduces local network interception but you still trust the resolver. Before disabling SSH password authentication verify key login works in a separate session. Open only required ports with nftables or ufw."
          )
        ]
      ),
      section(
        "network-architecture",
        "layers",
        "Güvenli ağ mimarisi: segmentasyon, VLAN, izleme ve fiziksel güvenlik",
        "Secure network architecture: segmentation, VLANs, monitoring and physical security",
        [
          p(
            `Kurumsal veya ev laboratuvarı düzeyinde güvenli ağ, tek bir güvenlik duvarı kuralından çok mimari bir tasarımdır. Yönetim ağı, kullanıcı ağı, IoT cihazları, sunucular ve konuk ağı ayrı VLAN veya ayrı fiziksel arayüzlere ayrılmalıdır. IoT cihazları genellikle güvenlik güncellemesi almadığı için internete ve diğer segmentlere sınırlı erişimle çalıştırılmalıdır. Yönetim düzlemi yalnızca VPN veya yönetim segmentinden erişilebilir olmalıdır.`,
            `At organisational or home-lab level a secure network is an architectural design rather than a single firewall rule. Management, user, IoT devices, servers and guest networks should be separated into separate VLANs or physical interfaces. IoT devices often receive no security updates and should run with restricted access to the internet and other segments. The management plane should be reachable only from a VPN or management segment.`
          ),
          table(
            ["Segment", "Tipik cihazlar", "İnternet erişimi", "Segmentler arası"],
            ["Segment", "Typical devices", "Internet access", "Cross-segment"],
            [
              ["Yönetim", "Router, switch, hypervisor, BMC", "Sınırlı, yalnızca güncelleme", "Yalnızca VPN"],
              ["Sunucu", "Web, veritabanı, dosya sunucusu", "Gerekli portlar", "Kural tabanlı"],
              ["Kullanıcı", "Masaüstü, dizüstü, yazıcı", "Normal", "Sunucuya sınırlı"],
              ["IoT", "Kamera, priz, sensör, TV", "Yalnızca gerekli bulut", "İzole"],
              ["Konuk", "Ziyaretçi cihazları", "İnternet only", "Tümüyle izole"],
              ["Yedek", "NAS, yedek sunucu", "Yok veya çok sınırlı", "Yalnızca yedekleme portları"]
            ],
            [
              ["Management", "Router, switch, hypervisor, BMC", "Limited, updates only", "VPN only"],
              ["Server", "Web, database, file server", "Required ports", "Rule based"],
              ["User", "Desktop, laptop, printer", "Normal", "Limited to servers"],
              ["IoT", "Camera, plug, sensor, TV", "Only required cloud", "Isolated"],
              ["Guest", "Visitor devices", "Internet only", "Fully isolated"],
              ["Backup", "NAS, backup server", "None or very limited", "Backup ports only"]
            ]
          ),
          p(
            `İzleme ve günlük kaydı, şifreli trafiğin içeriğini görmek anlamına gelmez; bağlantı zamanları, hacimler, başarısız girişler ve yapılandırma değişiklikleri bile saldırı tespiti için değerlidir. Merkezi bir günlük sunucusu ve IDS/IPS kullanmak, tek bir cihazın ele geçirilmesinin fark edilmesini kolaylaştırır. Fiziksel güvenlik ise ağ güvenliğinin ön koşuludur: yönetim portları, USB portları, BIOS parolası, güvenli önyükleme ve cihaz kasası açılmadığından emin olmak gerekir.`,
            `Monitoring and logging do not mean reading encrypted traffic; connection times, volumes, failed logins and configuration changes are still valuable for intrusion detection. A central log server and IDS/IPS make it easier to notice compromise of a single device. Physical security is a prerequisite for network security: management ports, USB ports, BIOS password, secure boot and the device chassis must be protected.`
          )
        ]
      ),
      section(
        "key-management",
        "key",
        "Anahtar yönetimi, yedekleme ve kurtarma planı",
        "Key management, backup and recovery planning",
        [
          p(
            `Şifreleme gücü ne kadar yüksek olursa olsun anahtar kaybı veri kaybıdır, anahtar sızıntısı ise tüm şifrelemenin çökmesidir. Her anahtar için sahibi, amacı, saklama yeri, yedek kopyası, kullanım süresi ve imha prosedürü tanımlanmalıdır. Yedeklerde en az iki bağımsız kopya, birinin farklı bir fiziksel konumda olması ve kurtarma prosedürünün düzenli olarak test edilmesi gerekir. Parola yöneticisi, donanım token ve kağıt kurtarma kodu farklı risklere karşı farklı korumalar sunar.`,
            `No matter how strong encryption is, key loss is data loss and key leakage collapses the entire encryption. For every key define the owner, purpose, storage location, backup copy, lifetime and destruction procedure. Backups need at least two independent copies, one in a different physical location, and the recovery procedure must be tested regularly. A password manager, hardware token and paper recovery code provide different protections against different risks.`
          ),
          code(
            "Anahtar yedeklerini şifreli saklama",
            "Storing key backups encrypted",
            `tar -czf gnupg-backup.tar.gz ~/.gnupg
gpg --symmetric --cipher-algo AES256 --output gnupg-backup.tar.gz.gpg gnupg-backup.tar.gz
shred -u gnupg-backup.tar.gz
gpg --decrypt gnupg-backup.tar.gz.gpg | tar -xzf - -C /tmp/restore-gnupg
ls -la /tmp/restore-gnupg
gpg --import /tmp/restore-gnupg/pubring.kbx
gpg --list-secret-keys --keyid-format=long`,
            "GnuPG dizinini yedeklerken özel anahtarlar, güven veritabanı ve ajan yapılandırması birlikte korunur. Yedek arşivini şifreledikten sonra geçici dosyayı güvenli biçimde silin. Yedeği başka bir makinede gerçekten geri yükleyip imza ve deşifreleme testi yapmak, kurtarma planının çalıştığını kanıtlar. Yedek parolasını aynı makinede saklamayın.",
            "Backing up the GnuPG directory preserves private keys, trust database and agent configuration together. After encrypting the backup archive delete the temporary file securely. Actually restoring the backup on another machine and testing signing and decryption proves the recovery plan works. Do not store the backup passphrase on the same machine."
          ),
          p(
            `Kurumsal ortamda anahtar yaşam döngüsü bir politika dosyasına bağlanmalıdır. Çalışan ayrıldığında erişim anahtarları iptal edilmeli, paylaşılan hesaplar kaldırılmalı ve şifreli yedeklerin erişim listesi güncellenmelidir. Shamir gizli paylaşımı veya eşik şeması, kritik kök anahtarların tek kişide bulunmamasını sağlar. Yedek anahtarların ne sıklıkla test edildiği ve hangi olaylarda döndürüldüğü kayıt altına alınmalıdır.`,
            `In organisations the key lifecycle must be tied to a policy document. When an employee leaves, revoke access keys, remove shared accounts and update the access list of encrypted backups. Shamir secret sharing or a threshold scheme prevents critical root keys from residing with one person. Record how often backup keys are tested and under which events they are rotated.`
          )
        ]
      ),
      section(
        "forensics-resilience",
        "search",
        "Adli dayanıklılık, fiziksel güvenlik ve makul inkar sınırları",
        "Forensic resilience, physical security and the limits of plausible deniability",
        [
          p(
            `Adli inceleme perspektifinden bakıldığında şifreleme, bellekten anahtar çıkarma, soğuk önyükleme saldırıları, DMA saldırıları ve çevre birimleri gibi başka yollarla aşılabilir. Cihaz açıkken bellekte bulunan anahtarlar swap veya çekirdek dökümü yoluyla diske yazılabilir. Thunderbolt veya PCIe DMA saldırılarına karşı IOMMU ve BIOS ayarları önemlidir. Cihazın BIOS/UEFI parolası, Secure Boot ve kaldırma algılama vidaları fiziksel müdahaleyi zorlaştırır.`,
            `From a forensic perspective encryption can be bypassed through key extraction from memory, cold boot attacks, DMA attacks and peripherals. Keys in memory while the device is unlocked can be written to disk through swap or kernel dumps. IOMMU and BIOS settings matter against Thunderbolt or PCIe DMA attacks. A BIOS/UEFI password, Secure Boot and tamper-evident screws make physical tampering harder.`
          ),
          table(
            ["Saldırı", "Hedef", "Önlem", "Sınır"],
            ["Attack", "Target", "Countermeasure", "Limit"],
            [
              ["Çalınan cihaz", "Kapalı disk", "LUKS2, güçlü parola", "Açık cihazda etkisiz"],
              ["Soğuk önyükleme", "RAM'deki anahtar", "Hazırda bekletmede şifreli swap, güç kesme", "Tam koruma zor"],
              ["DMA saldırısı", "Bellek ve cihazlar", "IOMMU, Thunderbolt güvenliği", "Eski donanım"],
              ["Kötü amaçlı yazılım", "Açık oturum", "İzolasyon, en az yetki, güncelleme", "Kullanıcı etkileşimi"],
              ["Ekran görüntüsü", "Görünen veri", "Ekran kilidi, kamera kapağı", "Fiziksel gözlem"],
              ["Yedek sızıntısı", "Tüm veri", "Şifreli yedek, anahtar ayrımı", "Anahtarın da korunması"],
              ["Zorlama", "Parola", "Gizli birim, makul inkar", "Adli izler"]
            ],
            [
              ["Stolen device", "Powered-off disk", "LUKS2, strong passphrase", "Ineffective on unlocked device"],
              ["Cold boot", "Key in RAM", "Encrypted swap on hibernation, power removal", "Full protection is hard"],
              ["DMA attack", "Memory and devices", "IOMMU, Thunderbolt security", "Older hardware"],
              ["Malware", "Open session", "Isolation, least privilege, updates", "User interaction"],
              ["Screenshot", "Visible data", "Screen lock, camera cover", "Physical observation"],
              ["Backup leak", "All data", "Encrypted backup, key separation", "Protecting the key too"],
              ["Coercion", "Passphrase", "Hidden volume, plausible deniability", "Forensic traces"]
            ]
          ),
          callout(
            "warn",
            "Makul inkar bir garanti değildir",
            "Plausible deniability is not a guarantee",
            "Gizli birim, farklı parola ve yedek kopyaları makul inkarı zayıflatabilir. Adli araçlar dosya sistemi meta verileri, günlükler ve boş alan analiziyle ikinci bir birimin izini bulabilir. Yüksek riskli senaryolarda tehdit modelinizi, hukuki bağlamı ve fiziksel güvenliği birlikte değerlendirin; tek bir teknik özelliğe güvenmeyin.",
            "Hidden volumes, different passphrases and backup copies can weaken plausible deniability. Forensic tools can find traces of a second volume through filesystem metadata, logs and free-space analysis. In high-risk scenarios evaluate your threat model, legal context and physical security together; do not rely on a single technical feature."
          )
        ]
      ),
      section(
        "incident-response",
        "alert-circle",
        "Şüpheli durumda olay müdahalesi ve kurtarma",
        "Incident response and recovery when compromise is suspected",
        [
          p(
            `Cihazın veya anahtarın ele geçirildiğinden şüpheleniyorsanız önce kanıtları koruyun, sonra sistemleri ağdan ayırın. Aynı parolaları kullanan diğer hesapları belirleyin ve öncelikli hesapların parolalarını değiştirin. GnuPG anahtarını iptal sertifikasıyla iptal edin, yeni anahtar üretin ve güvenilir kişilere parmak izini doğrulayarak duyurun. LUKS parolası sızdıysa yeni bir parola ekleyip eski anahtar yuvasını kaldırın; mümkünse tüm veriyi yeni anahtarla yeniden şifreleyin.`,
            `If you suspect a device or key is compromised, preserve evidence first and then isolate systems from the network. Identify other accounts sharing the same passphrases and change credentials for priority accounts. Revoke the GnuPG key with the revocation certificate, generate a new key and announce the fingerprint to trusted contacts through a verified channel. If the LUKS passphrase leaked add a new passphrase and remove the old keyslot; if possible re-encrypt all data with a new key.`
          ),
          code(
            "Anahtar iptali ve yeniden şifreleme doğrulaması",
            "Key revocation and re-encryption verification",
            `gpg --import revoke.asc
gpg --list-keys user@example.com
sudo cryptsetup luksKillSlot /dev/sdb1 SLOT_NUMBER
sudo cryptsetup luksAddKey /dev/sdb1
sudo cryptsetup luksDump /dev/sdb1
sudo cryptsetup luksHeaderBackup /dev/sdb1 --header-backup-file new-header.img
sudo ssh-keygen -R old-host.example.com
sudo rm -f ~/.ssh/id_ed25519 ~/.ssh/id_ed25519.pub
ssh-keygen -t ed25519 -C new-identity`,
            "SLOT_NUMBER değerini luksDump çıktısındaki etkilenen yuvayla değiştirin. Eski anahtar yuvasını kaldırmak tek başına veriyi yeniden şifrelemez; master key değişmedikçe eski parolayla erişilmiş bir kopya hâlâ okunabilir. Tam yeniden şifreleme için veriyi yeni bir LUKS2 birimine kopyalayın veya luksReencrypt kullanın. Tüm adımları olay kaydına yazın.",
            "Replace SLOT_NUMBER with the affected slot from luksDump output. Removing the old keyslot alone does not re-encrypt data; as long as the master key is unchanged a copy accessed with the old passphrase remains readable. For full re-encryption copy data to a new LUKS2 volume or use luksReencrypt. Record every step in the incident log."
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
            ["Tehdit modelini, korunacak varlıkları ve kabul edilebilir riskleri yazılı hale getirdim", "I documented the threat model, assets to protect and acceptable risks"],
            ["Dizüstü ve yedek disklerde LUKS2 kullandım ve başlık yedeğini şifreli sakladım", "I used LUKS2 on laptop and backup disks and stored the header backup encrypted"],
            ["Swap ve hazırda bekletme alanının şifreli olduğunu doğruladım", "I verified that swap and hibernation space are encrypted"],
            ["Güçlü ve benzersiz parola cümleleri kullandım, gerekirse FIDO2 veya TPM ekledim", "I used strong unique passphrases and added FIDO2 or TPM where appropriate"],
            ["VeraCrypt konteynerlerini yalnızca gerekli senaryoda kullandım", "I used VeraCrypt containers only for the intended scenario"],
            ["GnuPG anahtarımı alt anahtarlarla kurdum, iptal sertifikasını sakladım", "I set up my GnuPG key with subkeys and stored the revocation certificate"],
            ["Hassas dosyalar için gocryptfs veya age gibi dosya düzeyi şifreleme kullandım", "I used file-level encryption such as gocryptfs or age for sensitive files"],
            ["Tor ve WireGuard'ı tehdit modelime uygun katmanlarla yapılandırdım", "I configured Tor and WireGuard with layers suited to my threat model"],
            ["Ağ segmentasyonu, güvenlik duvarı ve günlük kaydını denetledim", "I reviewed network segmentation, firewall and logging"],
            ["Anahtar yedekleme ve kurtarma prosedürünü test ettim", "I tested the key backup and recovery procedure"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Linux'ta LUKS tam disk şifrelemeyi uygulamalı gösterir; ikincisi Türkçe olarak VeraCrypt ile tüm diski şifrelemeyi anlatır. Ek videolar İngilizce olarak VeraCrypt şifreleme eğitimini, Türkçe olarak Tor Tarayıcısı ile VPN arasındaki farkı ve kullanım önerilerini ele alır.`,
            `The two main videos cover the topic in two languages: the first practically demonstrates LUKS full disk encryption on Linux in English; the second explains encrypting an entire disk with VeraCrypt in Turkish. The extras cover a VeraCrypt encryption tutorial in English and the difference between Tor Browser and VPNs in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "5rlZtasM-Pk",
              "How To Use Linux LUKS Full Disk Encryption For Internal / External / Boot Drives",
              "How To Use Linux LUKS Full Disk Encryption For Internal / External / Boot Drives",
              "Lawrence Systems (İngilizce)",
              "Lawrence Systems (English)",
              "Linux'ta LUKS ile dahili, harici ve önyükleme disklerinde şifreleme oluşturmayı, açmayı ve yönetmeyi uygulamalı gösterir.",
              "Practically demonstrates creating, opening and managing LUKS encryption on internal, external and boot drives on Linux."
            ),
            video(
              "8ZL-81Gn9Nk",
              "VeraCrypt Nasıl Kullanılır? Tüm Diski Şifreleme (Türkçe Anlatım)",
              "VeraCrypt Nasıl Kullanılır? Tüm Diski Şifreleme (Türkçe Anlatım)",
              "Dijital Güvenlik (Türkçe)",
              "Dijital Güvenlik (Turkish)",
              "VeraCrypt kullanımını ve tüm diski şifrelemeyi Türkçe olarak adım adım anlatır.",
              "Explains using VeraCrypt and encrypting an entire disk step by step in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak VeraCrypt konteynerleri ve şifreleme ayarlarını kapsamlı biçimde gösterir; ikincisi Türkçe olarak Tor Tarayıcısı, VPN ve anonimlik arasındaki farkı ele alır.`,
            `Two extras: the first comprehensively covers VeraCrypt containers and encryption settings in English; the second discusses Tor Browser, VPNs and anonymity in Turkish.`,
            [
              video(
                "cxo8xosH_TI",
                "The Complete VeraCrypt Encryption Tutorial",
                "The Complete VeraCrypt Encryption Tutorial",
                "HackerSploit (İngilizce)",
                "HackerSploit (English)",
                "VeraCrypt ile konteyner oluşturma, şifreleme algoritmaları, birim bağlama ve güvenlik ilkelerini kapsamlı anlatır.",
                "Comprehensively covers creating containers, encryption algorithms, mounting volumes and security principles with VeraCrypt."
              ),
              video(
                "5MdWGj302z4",
                "Tor Tarayıcısı Nedir? Nasıl Çalışır? VPN ile Tor arasındaki fark",
                "Tor Tarayıcısı Nedir? Nasıl Çalışır? VPN ile Tor arasındaki fark",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Tor'un nasıl çalıştığını, VPN ile farkını ve hangi durumda hangisinin tercih edilmesi gerektiğini Türkçe anlatır.",
                "Explains in Turkish how Tor works, how it differs from a VPN and when to prefer which."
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
            `Aşağıdaki sekiz resmî kaynak LUKS2, dm-crypt, VeraCrypt, GnuPG, Tor, WireGuard, Tails ve Qubes OS konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve komut ayrıntılarını kendi dağıtımınızda doğrulayın.`,
            `The eight official resources below are primary references for LUKS2, dm-crypt, VeraCrypt, GnuPG, Tor, WireGuard, Tails and Qubes OS. Verify version differences and command details in your own distribution.`
          ),
          links("", "", [
            ext("https://gitlab.com/cryptsetup/cryptsetup/-/wikis/home", "cryptsetup Wiki", "LUKS2, dm-crypt ve cryptsetup komutları için resmî belgeler ve SSS.", "Official documentation and FAQ for LUKS2, dm-crypt and cryptsetup commands."),
            ext("https://docs.kernel.org/admin-guide/device-mapper/dm-crypt.html", "Kernel dm-crypt", "Linux çekirdeği dm-crypt şifreleme katmanı belgeleri.", "Linux kernel dm-crypt encryption layer documentation."),
            ext("https://www.veracrypt.fr/en/Documentation.html", "VeraCrypt Documentation", "VeraCrypt kullanım kılavuzu, komut satırı ve güvenlik notları.", "VeraCrypt user guide, command line and security notes."),
            ext("https://gnupg.org/documentation/", "GnuPG Documentation", "GnuPG el kitabı, anahtar yönetimi ve geliştirici belgeleri.", "GnuPG handbook, key management and developer documentation."),
            ext("https://www.torproject.org/", "Tor Project", "Tor ağı, Tor Browser, köprüler ve onion servisleri hakkında resmî kaynak.", "Official resource on the Tor network, Tor Browser, bridges and onion services."),
            ext("https://www.wireguard.com/", "WireGuard", "WireGuard protokolü, kurulum ve yapılandırma belgeleri.", "WireGuard protocol, installation and configuration documentation."),
            ext("https://tails.net/", "Tails", "Tor üzerinden çalışan, amnezik ve güvenlik odaklı canlı işletim sistemi.", "Amnesic security-focused live operating system that routes through Tor."),
            ext("https://www.qubes-os.org/", "Qubes OS", "Şifreleme ve izolasyonu güvenlik temeli olarak kullanan işletim sistemi.", "Operating system that uses encryption and isolation as its security foundation.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideEncryption]);

})();
