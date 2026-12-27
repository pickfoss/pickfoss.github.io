window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "linux-backup-and-data-recovery",
    "category": "privacy-security",
    "order": 28,
    "icon": "hard-drive",
    "tone": "ink",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 44,
    "level": {
      "tr": "İleri",
      "en": "Advanced"
    },
    "title": {
      "tr": "Linux'ta Yedekleme ve Veri Kurtarma: Restic, Borg, Timeshift, SnapRAID ve LUKS",
      "en": "Backup and Data Recovery on Linux: Restic, Borg, Timeshift, SnapRAID, and LUKS"
    },
    "summary": {
      "tr": "Kolaydan zora profesyonel yedekleme ve kurtarma rehberi: 3-2-1 kuralı ve tehdit modeli, restic ve borg ile şifreli artımlı uzak yedekler, Timeshift ve Btrfs anlık görüntüleri, SnapRAID ile eşlik tabanlı depolama koruması, LUKS ile disk ve yedek şifreleme, TestDisk/PhotoRec/ddrescue ile veri kurtarma, otomasyon, izleme, geri yükleme tatbikatları ve sorun giderme.",
      "en": "A professional backup and recovery guide from beginner to expert: the 3-2-1 rule and threat modelling, encrypted incremental remote backups with restic and borg, Timeshift and Btrfs snapshots, parity-based storage protection with SnapRAID, disk and backup encryption with LUKS, data recovery with TestDisk, PhotoRec, and ddrescue, automation, monitoring, restore drills, and troubleshooting."
    },
    "highlights": {
      "tr": [
        "Restic ve Borg ile şifreli, deduplikasyonlu ve uzak hedefe otomatik yedekleme",
        "Timeshift, Btrfs anlık görüntüleri ve SnapRAID eşlik disklerinin dürüst karşılaştırması",
        "LUKS2, başlık yedeği, anahtar yuvaları ve kurtarma anahtarı yönetimi",
        "TestDisk, PhotoRec, ddrescue ve fsck ile gerçek veri kurtarma adımları",
        "systemd zamanlayıcıları, izleme, geri yükleme tatbikatı ve fidye yazılımına dayanıklı düzen"
      ],
      "en": [
        "Encrypted, deduplicated, automated remote backups with Restic and Borg",
        "An honest comparison of Timeshift, Btrfs snapshots, and SnapRAID parity disks",
        "LUKS2, header backups, key slots, and recovery key management",
        "Real data recovery steps with TestDisk, PhotoRec, ddrescue, and fsck",
        "systemd timers, monitoring, restore drills, and a ransomware-resistant setup"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Yedekleme",
        "Veri Kurtarma",
        "Restic",
        "Borg",
        "Timeshift",
        "SnapRAID",
        "LUKS",
        "İleri Seviye"
      ],
      "en": [
        "Linux",
        "Backup",
        "Data Recovery",
        "Restic",
        "Borg",
        "Timeshift",
        "SnapRAID",
        "LUKS",
        "Advanced"
      ]
    },
    "sections": [
      {
        "id": "why-backup",
        "icon": "archive",
        "title": {
          "tr": "Neden yedek? 3-2-1 kuralı, tehdit modeli ve araç seçimi",
          "en": "Why backup? The 3-2-1 rule, threat model, and choosing tools"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yedekleme, verinin bir kopyasını sizin kontrolünüzde tutmaktır. Eşitleme (sync) değildir: yanlışlıkla sildiğiniz veya fidye yazılımının şifrelediği bir dosya da eşitleme ile hedefe aynen taşınır. RAID veya SnapRAID eşliği de yedek değildir; disk arızasına karşı korur ama silme işlemini, bozulmayı veya yangını önlemez. Anlık görüntü (snapshot) ise aynı depolama üzerinde hızlı geri dönüş sağlar; depolama aygıtı tamamen bozulursa o da kaybolur. Bu rehberde bu yüzden farklı araçları birlikte kullanmayı öğreneceksiniz.",
              "en": "A backup keeps a copy of your data under your control. It is not synchronization: a file you deleted by mistake or that ransomware encrypted is copied to the target just the same. RAID or SnapRAID parity is not a backup either; it protects against disk failure but not against deletion, corruption, or fire. A snapshot gives fast rollback on the same storage; if the storage device fails completely, the snapshot is gone too. That is why this guide teaches you to combine different tools."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Araç / Yaklaşım",
                "Ne için iyi?",
                "Neyi çözmez?"
              ],
              "en": [
                "Tool / Approach",
                "Best for",
                "What it does not solve"
              ]
            },
            "rows": {
              "tr": [
                [
                  "rsync",
                  "Hızlı dosya eşitleme, sunucular arası kopya, ilk büyük aktarım.",
                  "Sürüm geçmişi, şifreleme, deduplikasyon, fidye yazılımına karşı koruma."
                ],
                [
                  "Restic",
                  "Şifreli, deduplikasyonlu, her hedefe (yerel, SFTP, S3, B2) yedek; tek dosya.",
                  "Canlı veritabanı tutarlılığı (uygulama düzeyi döküm gerekir)."
                ],
                [
                  "BorgBackup",
                  "Çok verimli artımlı yedek, uzak SSH deposu, append-only koruma.",
                  "Bazı bulut sağlayıcılarında doğrudan destek yok (rclone gerekir)."
                ],
                [
                  "Timeshift",
                  "Sistem dosyalarının hızlı geri dönüşü, güncelleme öncesi güvenlik ağı.",
                  "Kullanıcı verilerinin tam yedeği, çevrimdışı/uzak kopya değildir."
                ],
                [
                  "SnapRAID",
                  "Çok diskli medya/NAS arşivlerinde disk arızasına karşı eşlik koruması.",
                  "Silme, fidye yazılımı, ikinci disk arızası; gerçek zamanlı değildir."
                ],
                [
                  "LUKS",
                  "Diskin ve yedek diskinizin şifrelenmesi.",
                  "Yedeğin varlığı veya çevrimdışı kopyası; anahtarını kaybederseniz veri gider."
                ]
              ],
              "en": [
                [
                  "rsync",
                  "Fast file synchronization, server-to-server copies, the first large transfer.",
                  "Version history, encryption, deduplication, ransomware protection."
                ],
                [
                  "Restic",
                  "Encrypted, deduplicated backups to any target (local, SFTP, S3, B2) in one file.",
                  "Live database consistency (application-level dumps are required)."
                ],
                [
                  "BorgBackup",
                  "Highly efficient incremental backups, remote SSH repository, append-only protection.",
                  "Some cloud providers are not directly supported (rclone is needed)."
                ],
                [
                  "Timeshift",
                  "Fast rollback of system files, a safety net before updates.",
                  "A full backup of user data, nor an offline/remote copy."
                ],
                [
                  "SnapRAID",
                  "Parity protection against disk failure in multi-disk media/NAS archives.",
                  "Deletion, ransomware, a second disk failure; it is not real-time."
                ],
                [
                  "LUKS",
                  "Encrypting the disk and your backup drive.",
                  "The existence or off-site copy of a backup; lose the key and the data is gone."
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Profesyonel yaklaşım 3-2-1-1-0 kuralıdır: verinin en az 3 kopyası, 2 farklı ortam, 1 kopya başka bir konumda (off-site), 1 kopya çevrimdışı veya değiştirilemez (immutable/air-gap), ve geri yükleme testinde 0 hata. Ayrıca RPO (kabul edilebilir maksimum veri kaybı süresi) ve RTO (kabul edilebilir maksimum geri dönüş süresi) hedeflerinizi yazın: günlük 1 saatlik RPO mu, yoksa haftalık yedek yeterli mi? Bu hedefler hangi aracı, ne sıklıkta ve nereye çalıştıracağınızı belirler.",
              "en": "The professional approach is the 3-2-1-1-0 rule: at least 3 copies of the data, 2 different media, 1 copy off-site, 1 copy offline or immutable (air-gapped), and 0 errors in a restore test. Also write down your RPO (maximum acceptable data loss) and RTO (maximum acceptable recovery time) targets: is a one-hour RPO needed, or is a weekly backup enough? These targets determine which tool runs how often and where."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Yedeklenmemiş veri yok sayılır",
              "en": "Data that is not backed up is data you have agreed to lose"
            },
            "text": {
              "tr": "Bir dosyayı yedeklediğinizi düşünmek yetmez; geri yükleyebildiğinizi kanıtlamanız gerekir. Her yedek planının son adımı, rastgele seçilen bir dosyanın temiz bir dizine geri yüklenip açıldığını doğrulamaktır. Bu tatbikatı yapmayan ekipler, ihtiyaç anında yedeğin bozuk veya eksik olduğunu öğrenir.",
              "en": "Thinking a file is backed up is not enough; you must prove you can restore it. The last step of every backup plan is restoring a randomly chosen file into a clean directory and confirming it opens. Teams that skip this drill discover during an incident that the backup is corrupted or incomplete."
            }
          }
        ]
      },
      {
        "id": "backup-fundamentals",
        "icon": "layers",
        "title": {
          "tr": "Yedeklemenin temelleri: türler, şifreleme, deduplikasyon ve bütünlük",
          "en": "Backup fundamentals: types, encryption, deduplication, and integrity"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Tam yedek her seferinde tüm veriyi kopyalar; geri yüklemesi basittir ama yavaş ve pahalıdır. Artımlı yedek son yedekten sonra değişenleri, fark yedeği ise son tam yedekten sonra değişenleri alır. Restic ve Borg gibi araçlar dosyaları parçalara ayırıp içerik adresli depolama kullanır: aynı içerik ikinci kez yazılmaz (deduplikasyon), yalnızca değişen parçalar eklenir ve her anlık görüntü tam bir dosya ağacı gibi görünür. Bu sayede günlük yedekler ilk yedekten sonra çok küçük kalır ve geri yükleme 'tam + artımlı zincir' karmaşasına dönüşmez.",
              "en": "A full backup copies all data every time; it is simple to restore but slow and expensive. An incremental backup takes what changed since the last backup, while a differential backup takes what changed since the last full backup. Tools such as Restic and Borg split files into chunks and use content-addressed storage: the same content is never written twice (deduplication), only changed chunks are added, and every snapshot looks like a complete file tree. Daily backups therefore stay very small after the first one, and restoring does not become a full-plus-incremental chain puzzle."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Şifreleme, yedek hedefi çalındığında veya bulutta durduğunda verinizin okunmasını engeller. Restic ve Borg depoları istemci tarafında şifrelenir; parola veya anahtar dosyanızı yedekten ayrı bir yerde tutun, çünkü parolayı kaybederseniz veri kurtarılamaz. Bütünlük doğrulaması da aynı derecede önemlidir: her iki araç da şifreli parçaların sağlama toplamlarını doğrulayabilir. Ancak bit düzeyinde bozulmayı yakalamak için periyodik olarak tüm veriyi okuyan bir doğrulama (restic check --read-data veya borg check --verify-data) çalıştırmalısınız; bu işlem sık ve pahalı olduğundan genellikle aylık veya çeyreklik planlanır.",
              "en": "Encryption prevents your data from being read if the backup target is stolen or sits in the cloud. Restic and Borg repositories are encrypted on the client side; keep your password or key file in a safe place separate from the backup, because losing the password means losing the data. Integrity checking is just as important: both tools can verify checksums of encrypted chunks. But to catch bit-level corruption you must periodically run a verification that reads all data (restic check --read-data or borg check --verify-data); because this is slow and expensive it is usually scheduled monthly or quarterly."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Hangi veriler kritik? Belgeler, fotoğraflar, kod, parola yöneticisi veritabanı, tarayıcı profili, e-posta arşivi, sunucu yapılandırmaları ve veritabanı dökümleri gibi kategorilere ayırın.",
                "en": "Which data is critical? Group it into documents, photos, code, password-manager database, browser profile, mail archive, server configurations, and database dumps."
              },
              {
                "tr": "Değişim sıklığı ve RPO/RTO hedeflerini yazın; kritik veriler için günlük, arşiv için haftalık yeterli olabilir.",
                "en": "Write down the change frequency and RPO/RTO targets; daily may be right for critical data and weekly for archives."
              },
              {
                "tr": "Yedek hedeflerini belirleyin: harici disk, NAS, ikinci sunucu, bulut (S3/B2) ve çevrimdışı kopya.",
                "en": "Choose backup targets: external disk, NAS, second server, cloud (S3/B2), and an offline copy."
              },
              {
                "tr": "Parola ve anahtar yönetimini planlayın: parola yöneticisi, basılı kurtarma kodu, ayrı fiziksel kasa.",
                "en": "Plan password and key management: a password manager, a printed recovery code, a separate physical safe."
              },
              {
                "tr": "Geri yükleme tatbikatını kimin, ne zaman ve nasıl yapacağını yazılı hâle getirin.",
                "en": "Document who will run the restore drill, when, and how."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Sıkıştırma ve şifreleme sırası",
              "en": "Compression and encryption order"
            },
            "text": {
              "tr": "Restic ve Borg veriyi önce sıkıştırır, sonra şifreler; bu yüzden metin ve kaynak kodu yedekleri çok küçülür, zaten sıkıştırılmış video/JPEG dosyalarında kazanç sınırlıdır. Şifreli arşivleri tekrar sıkıştırmaya çalışmak boşuna zaman kaybıdır.",
              "en": "Restic and Borg compress data first and then encrypt it; text and source-code backups therefore shrink a lot, while gains on already compressed video/JPEG files are limited. Trying to recompress encrypted archives is wasted effort."
            }
          }
        ]
      },
      {
        "id": "restic",
        "icon": "package",
        "title": {
          "tr": "Restic: şifreli, deduplikasyonlu ve çoklu hedefe yedekleme",
          "en": "Restic: encrypted, deduplicated backups to any target"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Restic tek bir çalıştırılabilir dosyadır, depolarını şifreli parçalara böler ve yerel disk, SFTP, REST sunucusu, Amazon S3, Backblaze B2, Azure, Google Cloud ve rclone üzerinden desteklenen diğer hedeflerle çalışır. Kurulumu son derece kolaydır; asıl dikkat edilmesi gereken nokta parola dosyasının izinleri, dışlama listesi ve düzenli prune/check bakımıdır. Restic'te her komut depo adresini ve parolayı ister; bunları ortam değişkenleri veya bir yapılandırma dosyasıyla yönetin, komut geçmişine parola yazmayın.",
              "en": "Restic is a single executable, splits repositories into encrypted chunks, and works with a local disk, SFTP, a REST server, Amazon S3, Backblaze B2, Azure, Google Cloud, and other targets supported through rclone. Installation is very easy; the real care goes into password-file permissions, the exclusion list, and regular prune/check maintenance. Every Restic command needs the repository and the password; manage them through environment variables or a config file and never put the password in shell history."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Restic deposu oluşturma ve ilk yedek",
              "en": "Creating a Restic repository and the first backup"
            },
            "text": "# Install restic (Debian/Ubuntu; Fedora: sudo dnf install restic)\nsudo apt install -y restic\n\n# Store the repository password with tight permissions\ninstall -d -m 700 ~/.config/restic\nprintf 'REPLACE_WITH_A_LONG_RANDOM_PASSPHRASE\n' > ~/.config/restic/password\nchmod 600 ~/.config/restic/password\n\n# Local repository example (use an encrypted external disk mounted at /mnt/backup)\nexport RESTIC_REPOSITORY=/mnt/backup/restic\nexport RESTIC_PASSWORD_FILE=$HOME/.config/restic/password\nrestic init\n\n# Exclude caches and virtual machine images that are backed up separately\ncat > ~/.config/restic/excludes.txt <<'EOF'\n**/.cache\n**/node_modules\n**/Downloads/*.iso\n**/.local/share/Trash\nEOF\n\n# Back up home directories with tags and one parent snapshot\nrestic backup \"$HOME/Documents\" \"$HOME/Pictures\" \"$HOME/Projects\"   --exclude-file \"$HOME/.config/restic/excludes.txt\"   --tag daily --host \"$(hostname)\"\n\n# Show snapshots and repository statistics\nrestic snapshots\nrestic stats --mode raw-data\n\n# Remote example: SFTP repository on a server you control\n# export RESTIC_REPOSITORY=sftp:backup@192.168.1.20:/srv/restic",
            "note": {
              "tr": "Parola dosyasını yedek deposunun kendisine koymayın; ayrı bir parola yöneticisinde veya fiziksel kasada saklayın. İlk yedek uzun sürebilir; sonraki yedekler yalnızca değişen parçaları yükler. RESTIC_REPOSITORY ve RESTIC_PASSWORD_FILE değişkenlerini kabuk profilinize yazmak yerine yedek betiğinin içinde tanımlamak daha güvenlidir.",
              "en": "Do not store the password file on the backup repository itself; keep it in a separate password manager or a physical safe. The first backup can take a long time; later backups upload only changed chunks. Defining RESTIC_REPOSITORY and RESTIC_PASSWORD_FILE inside the backup script is safer than putting them in your shell profile."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Restic: geri yükleme, budama ve doğrulama",
              "en": "Restic: restore, prune, and verification"
            },
            "text": "# List files in the latest snapshot\nrestic snapshots --latest 1\nrestic ls latest\nrestic find \"important-report.pdf\"\n\n# Restore a single file or a whole snapshot to a clean directory\nrestic restore latest --target /tmp/restore --include /home/$USER/Documents/report.pdf\nrestic restore latest --target /tmp/restore-full\n\n# Show what changed between two snapshots\nrestic diff latest~1 latest\n\n# Retention policy: keep 7 daily, 4 weekly, 6 monthly, 2 yearly\nrestic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --keep-yearly 2 --prune\n\n# Verify repository structure and read a sample of data blocks\nrestic check\nrestic check --read-data-subset=10%\n\n# Browse backups read-only over FUSE (needs fuse3 installed)\nmkdir -p /mnt/restic\nrestic mount /mnt/restic\n# In another terminal: ls /mnt/restic/snapshots/latest/home\n# Press Ctrl+C in the mount terminal to unmount",
            "note": {
              "tr": "restic forget yalnızca anlık görüntüleri işaretler; asıl boşaltma işlemini --prune yapar ve bu işlem depoyu geçici olarak kilitler. Uzun süren prune sırasında başka bir yedek başlatmayın. Aylık bir kez check --read-data-subset=%10 çalıştırmak, yılda tüm verinin doğrulanması anlamına gelir.",
              "en": "restic forget only marks snapshots; the actual cleanup happens with --prune, which temporarily locks the repository. Do not start another backup during a long prune. Running check --read-data-subset=10% monthly verifies the entire dataset once a year."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Restic'i çalışan bir sunucuda kullanırken veritabanlarını (PostgreSQL, MySQL, SQLite) dosya olarak kopyalamak tutarsız yedek üretir. Önce pg_dump, mysqldump veya sqlite3 .backup ile tutarlı döküm alın, dökümü geçici bir dizine veya restic'in --stdin özelliğiyle doğrudan depoya gönderin; ardından dosya yedeklerini alın. Örneğin: pg_dump -Fc mydb | restic backup --stdin --stdin-filename mydb.dump. Uygulama verisiyle birlikte yapılandırma dosyalarının (/etc, systemd unit'leri, cron) da yedeklendiğinden emin olun.",
              "en": "Using Restic on a running server, copying databases (PostgreSQL, MySQL, SQLite) as files produces inconsistent backups. Take a consistent dump first with pg_dump, mysqldump, or sqlite3 .backup, then send it to a temporary directory or directly into the repository through restic's --stdin feature; after that back up the files. For example: pg_dump -Fc mydb | restic backup --stdin --stdin-filename mydb.dump. Make sure configuration files (/etc, systemd units, cron) are backed up alongside application data."
            }
          }
        ]
      },
      {
        "id": "borgbackup",
        "icon": "server",
        "title": {
          "tr": "BorgBackup: verimli artımlı yedekler ve append-only uzak depolar",
          "en": "BorgBackup: efficient incremental backups and append-only remote repositories"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "BorgBackup, Restic'e benzer şekilde içerik adresli parçalar ve deduplikasyon kullanır; ek olarak olgun bir ekosisteme, hızlı ve düşük bellek kullanımına ve uzak SSH depolarında append-only moduna sahiptir. Append-only mod, ele geçirilmiş bir istemcinin eski yedekleri silmesini veya değiştirmesini engeller; fidye yazılımına karşı güçlü bir savunmadır. Borg depoları her komutta kilit kullanır; işlem yarıda kalırsa borg break-lock gerekebilir. Vorta gibi grafik arayüzler veya systemd zamanlayıcıları ile günlük kullanıma uygundur.",
              "en": "BorgBackup, like Restic, uses content-addressed chunks and deduplication; in addition it has a mature ecosystem, high speed and low memory use, and an append-only mode for remote SSH repositories. Append-only mode prevents a compromised client from deleting or modifying old backups, a strong defence against ransomware. Borg repositories use a lock on every operation; if a job is interrupted, borg break-lock may be needed. Desktop GUIs such as Vorta or systemd timers make it suitable for daily use."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Borg deposu oluşturma, yedekleme ve budama",
              "en": "Creating a Borg repository, backing up, and pruning"
            },
            "text": "# Install borgbackup (Debian/Ubuntu; Fedora: sudo dnf install borgbackup)\nsudo apt install -y borgbackup\n\n# Encrypted repository with key material stored in the repository (repokey)\nexport BORG_REPO=/mnt/backup/borg\nexport BORG_PASSCOMMAND='cat /home/USER/.config/borg/passphrase'\nborg init --encryption=repokey-blake2 \"$BORG_REPO\"\n\n# Create a consistent, compressed, deduplicated archive\nborg create --stats --compression zstd,10   \"::$(hostname)-{now:%Y-%m-%d_%H:%M}\"   \"$HOME/Documents\" \"$HOME/Pictures\" \"$HOME/Projects\"   --exclude '**/.cache' --exclude '**/node_modules'\n\n# List archives and contents of the latest archive\nborg list\nborg list \"$(borg list --short | tail -n 1)\"\n\n# Keep 7 daily, 4 weekly, 6 monthly archives, then free space\nborg prune --list --keep-daily=7 --keep-weekly=4 --keep-monthly=6\nborg compact\n\n# Verify repository integrity (and optionally all data)\nborg check\nborg check --verify-data\n\n# Export the repository key to an offline location\nborg key export --paper \"$BORG_REPO\" ~/borg-key-backup.txt",
            "note": {
              "tr": "repokey modunda anahtar depo içinde şifreli olarak saklanır; passphrase'i ayrıca kaydedin. Anahtar dosyasını da çevrimdışı bir kasada tutmak, depo bozulduğunda veya yanlışlıkla silindiğinde kurtarma şansı verir. --paper çıktısını güvenli bir yerde saklayın.",
              "en": "In repokey mode the key is stored encrypted inside the repository; store the passphrase separately as well. Keeping an offline copy of the key gives you a recovery chance if the repository is damaged or accidentally deleted. Keep the --paper output in a safe place."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Borg: uzak SSH deposu, geri yükleme ve append-only koruma",
              "en": "Borg: remote SSH repository, restore, and append-only protection"
            },
            "text": "# Remote repository over SSH (key-based login recommended)\nexport BORG_REPO='ssh://backup@203.0.113.10:22/./srv/borg/$(hostname)'\nborg init --encryption=repokey-blake2 \"$BORG_REPO\"\n\n# Backup to the remote repository\nborg create --stats \"::manual-{now:%Y-%m-%d}\" \"$HOME/Documents\"\n\n# Restore the Documents folder from an archive into a clean directory\nmkdir -p /tmp/borg-restore\ncd /tmp/borg-restore\nborg extract --list ::manual-2026-12-26 home/USER/Documents\n\n# Mount an archive read-only and copy only the file you need\nmkdir -p /mnt/borg\nborg mount ::manual-2026-12-26 /mnt/borg\nls /mnt/borg/home/USER/Documents\nborg umount /mnt/borg\n\n# On the backup server: append-only SSH key for the client, e.g. in ~/.ssh/authorized_keys\n# command=\"borg serve --append-only --restrict-to-path /srv/borg\",restrict ssh-ed25519 AAAA...",
            "note": {
              "tr": "append-only modda istemci yeni arşiv ekleyebilir ve mevcut arşivleri okuyabilir ama silemez; budama işlemini güvenilir bir yönetim oturumunda ayrı bir anahtarla yapın. Uzak depo sunucusunda disk alanını izleyin, aksi hâlde yedekler sessizce başarısız olur.",
              "en": "In append-only mode the client can add new archives and read existing ones but cannot delete them; run pruning from a trusted administrative session with a separate key. Monitor disk space on the remote repository server, otherwise backups fail silently."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ölçüt",
                "Restic",
                "BorgBackup"
              ],
              "en": [
                "Criterion",
                "Restic",
                "BorgBackup"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Hedef çeşitliliği",
                  "Yerel, SFTP, S3, B2, Azure, GCP, rclone; çok geniş.",
                  "Yerel, SSH, rclone; bulut için rclone köprüsü gerekir."
                ],
                [
                  "Kurulum",
                  "Tek ikili dosya, çok basit.",
                  "Paket + Python bağımlılıkları; dağıtım paketleriyle gelir."
                ],
                [
                  "Hız / bellek",
                  "İyi; büyük veri kümelerinde bellek kullanımı artabilir.",
                  "Genellikle çok hızlı ve düşük bellek kullanımı."
                ],
                [
                  "Fidye koruması",
                  "Yalnızca depo erişimi ve harici önlemlerle.",
                  "Yerleşik append-only uzak depo modu."
                ],
                [
                  "Geri yükleme",
                  "restore, mount, dump komutları.",
                  "extract, mount, extract --stdout."
                ]
              ],
              "en": [
                [
                  "Target variety",
                  "Local, SFTP, S3, B2, Azure, GCP, rclone; very broad.",
                  "Local, SSH, rclone; cloud needs an rclone bridge."
                ],
                [
                  "Installation",
                  "Single binary, very simple.",
                  "Package plus Python dependencies; shipped by distros."
                ],
                [
                  "Speed / memory",
                  "Good; memory use can grow with very large datasets.",
                  "Usually very fast with low memory use."
                ],
                [
                  "Ransomware protection",
                  "Only through repository access controls and external measures.",
                  "Built-in append-only remote repository mode."
                ],
                [
                  "Restore",
                  "restore, mount, dump commands.",
                  "extract, mount, extract --stdout."
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "timeshift",
        "icon": "hard-drive",
        "title": {
          "tr": "Timeshift: sistem anlık görüntüleri ve güncelleme öncesi güvenlik ağı",
          "en": "Timeshift: system snapshots and a pre-upgrade safety net"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Timeshift, işletim sisteminin dosyalarını belirli aralıklarla anlık görüntüler; sürücü güncellemesi, yükseltme veya hatalı bir yapılandırmadan sonra sistemi birkaç dakikada geri almak için idealdir. İki modu vardır: Btrfs modu alt birim anlık görüntülerini kullanır ve anlıktır; RSYNC modu dosyaları sabit bağlantılarla (hardlink) kopyalar ve ext4 gibi dosya sistemlerinde de çalışır. Timeshift bir yedekleme aracı değildir: varsayılan olarak kullanıcı ana dizinini ve harici verileri korumaz, depolama aygıtı bozulursa anlık görüntüler de kaybolur.",
              "en": "Timeshift snapshots operating-system files at intervals; it is ideal for rolling the system back within minutes after a driver update, upgrade, or bad configuration. It has two modes: Btrfs mode uses subvolume snapshots and is instant; RSYNC mode copies files with hardlinks and works on filesystems such as ext4. Timeshift is not a backup tool: by default it does not protect the user home directory and external data, and if the storage device fails the snapshots disappear with it."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Timeshift kurulumu ve komut satırı kullanımı",
              "en": "Timeshift installation and command-line usage"
            },
            "text": "# Install Timeshift (Debian/Ubuntu; Fedora: sudo dnf install timeshift)\nsudo apt install -y timeshift\n\n# List existing snapshots and the current configuration\nsudo timeshift --list\nsudo timeshift --list-devices\n\n# Create a snapshot with a comment before a risky change\nsudo timeshift --create --comments \"Before GPU driver update\"\n\n# Restore a specific snapshot from the command line (use a live USB if the system will not boot)\nsudo timeshift --restore --snapshot '2026-12-26_10-00-00' --skip-grub\n\n# Exclude large directories in the GUI: Settings -> Filters -> + /home/USER/Videos\n# Schedule daily snapshots: Settings -> Schedule -> Daily, keep 5 snapshots",
            "note": {
              "tr": "RSYNC modu yeterli disk alanı ister ve her anlık görüntü ilk kopyaya göre fark içerir. Sistem açılmıyorsa Timeshift'i canlı USB'den başlatıp hedef bölümü seçerek geri yükleyin. Geri yükleme sırasında /home gibi ayrı bölümlerin seçimini dikkatlice kontrol edin.",
              "en": "RSYNC mode needs enough disk space and each snapshot stores differences relative to the first copy. If the system will not boot, start Timeshift from a live USB and choose the target partition to restore. Carefully check the selection of separate partitions such as /home during the restore."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Timeshift'i tek yedek sanmayın",
              "en": "Do not treat Timeshift as your only backup"
            },
            "text": {
              "tr": "Timeshift yalnızca sistem dosyalarını geri alır; belgeleriniz, fotoğraflarınız ve projeleriniz için restic, borg veya en azından düzenli çevrimdışı kopya şarttır. Ayrıca anlık görüntüleri ana diskte tuttuğu için disk arızasına, hırsızlığa veya fidye yazılımına karşı koruma sağlamaz.",
              "en": "Timeshift only rolls back system files; documents, photos, and projects still need restic, borg, or at least regular offline copies. Because it keeps snapshots on the main disk, it does not protect against disk failure, theft, or ransomware."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Btrfs kullanıyorsanız Timeshift'in anlık görüntüleri alt birim düzeyinde çalışır; /@ ve /@home gibi ayrı alt birimleriniz varsa @home'un yedeklenip yedeklenmeyeceğini ayarlardan seçin. Snapper veya Btrfs Assistant gibi araçlar daha ayrıntılı politika, otomatik temizleme ve GRUB snapshot menüsü sunar. Hangi aracı kullanırsanız kullanın, güncellemeden önce elle bir anlık görüntü alıp açıklama yazmak, sorun çıktığında doğru noktaya dönmeyi kolaylaştırır.",
              "en": "If you use Btrfs, Timeshift snapshots work at the subvolume level; if you have separate subvolumes such as /@ and /@home, choose in the settings whether @home is included. Tools such as Snapper or Btrfs Assistant offer finer policies, automatic cleanup, and a GRUB snapshot menu. Whichever tool you use, taking a manual snapshot with a comment before an upgrade makes it easy to return to the right point when something breaks."
            }
          }
        ]
      },
      {
        "id": "snapraid",
        "icon": "layers",
        "title": {
          "tr": "SnapRAID: çok diskli arşivler için eşlik tabanlı koruma",
          "en": "SnapRAID: parity-based protection for multi-disk archives"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "SnapRAID, bir veya iki eşlik diski kullanarak birden fazla veri diskinde eşlik bilgisi tutar. RAID'ten farkı gerçek zamanlı olmamasıdır: eşlik ancak snapraid sync komutu çalıştığında güncellenir ve bir disk arızalandığında snapraid fix ile veriler kurtarılabilir. Disklerin boyutu farklı olabilir; eşlik diski en büyük veri diskinden küçük olmamalıdır. Medya arşivleri ve değişimi az olan büyük dosya depoları için uygundur; veritabanları, sanal makine diskleri ve sürekli yazılan dosyalar için uygun değildir. Silme veya bozulma eşliğe de yansıdığı için SnapRAID yedek yerine geçmez.",
              "en": "SnapRAID uses one or two parity disks to keep parity information across several data disks. Unlike RAID it is not real-time: parity is updated only when snapraid sync runs, and when a disk fails the data can be recovered with snapraid fix. Disks can be different sizes; the parity disk must be at least as large as the largest data disk. It suits media archives and large, rarely changing file stores; it is not suitable for databases, virtual machine disks, or continuously written files. Deletions and corruption propagate to parity, so SnapRAID does not replace a backup."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "SnapRAID yapılandırması (/etc/snapraid.conf)",
              "en": "SnapRAID configuration (/etc/snapraid.conf)"
            },
            "text": "# /etc/snapraid.conf - example with two data disks and one parity disk\n# Install: sudo apt install snapraid (Debian/Ubuntu)\n# Data disks (labels d1, d2) and their mount points\ndata d1 /mnt/disk1\ndata d2 /mnt/disk2\n\n# Parity file must be on a separate disk, at least as large as the largest data disk\nparity /mnt/parity/snapraid.parity\n\n# Content files store the index; keep at least two copies on different disks\ncontent /mnt/disk1/.snapraid.content\ncontent /mnt/disk2/.snapraid.content\n\n# Exclude temporary and parity/index files\nexclude *.tmp\nexclude *.part\nexclude .snapraid.*\nexclude lost+found/\nexclude '*.unrecoverable'\n\n# Block size and automatic saving\nblocksize 256\nautosave 0\n\n# Use all CPU cores for sync/scrub\n# (set in snapraid.conf or via the -n option on the command line)",
            "note": {
              "tr": "Disk etiketlerini (d1, d2) siz tanımlarsınız; snapraid fix -d d1 komutunda bu etiketi kullanırsınız. Eşlik diskinin veri disklerinden biriyle aynı fiziksel diskte olmaması gerekir. MergerFS gibi bir katmanla diskleri tek klasörde birleştirebilirsiniz; ancak birleştirilmiş görünüm SnapRAID'in eşlik mantığını değiştirmez.",
              "en": "You define the disk labels (d1, d2) and use that label in snapraid fix -d d1. The parity disk must not be on the same physical disk as a data disk. You can pool the disks under one folder with a layer such as MergerFS, but the pooled view does not change SnapRAID's parity logic."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "SnapRAID: eşitleme, tarama, onarım ve izleme",
              "en": "SnapRAID: sync, scrub, repair, and monitoring"
            },
            "text": "# Show what changed since the last sync (no writes yet)\nsudo snapraid diff\n\n# Update parity; run after large writes or on a schedule\nsudo snapraid sync\n\n# Verify a percentage of the data against parity over several runs\nsudo snapraid scrub -p 10 -o 0\n\n# Check disk health and parity status\nsudo snapraid status\nsudo snapraid smart\ncat /proc/mdstat >/dev/null 2>&1 || true\n\n# Recover a failed or replaced data disk using the parity information\nsudo snapraid fix -d d1\n\n# Command-line equivalent of the main config options (for testing)\nsnapraid -c /etc/snapraid.conf status",
            "note": {
              "tr": "sync işlemi veri disklerindeki yeni/blok değişimlerini işler; silinen dosyalar da eşliğe işlenir. Bu yüzden yanlışlıkla silinen bir dosyayı SnapRAID'den kurtarmak mümkün değildir; bunun için ayrı bir yedek (restic/borg) gerekir. fix yalnızca arızalanan veya bozulan disk değiştirildikten sonra çalıştırılmalıdır; birden fazla disk arızalandıysa eşlik yetmez.",
              "en": "sync processes new or changed blocks on the data disks; deleted files are also written into parity. That is why SnapRAID cannot recover a file you deleted by mistake; a separate backup (restic/borg) is required for that. Run fix only after a failed or corrupted disk has been replaced; if more than one disk fails, parity is not enough."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ölçüt",
                "Klasik RAID (mdadm/ZFS)",
                "SnapRAID"
              ],
              "en": [
                "Criterion",
                "Classic RAID (mdadm/ZFS)",
                "SnapRAID"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Gerçek zamanlı",
                  "Evet; yazma anında eşlik güncellenir.",
                  "Hayır; sync ile toplu güncellenir."
                ],
                [
                  "Farklı disk boyutları",
                  "Sınırlı; kullanılmayan alan boşa gidebilir.",
                  "Evet; eşlik en büyük disk kadar olmalıdır."
                ],
                [
                  "Yazma performansı",
                  "Parite hesaplaması nedeniyle düşebilir.",
                  "Dosya yazma doğrudan diske gider, hızlıdır."
                ],
                [
                  "Anlık arıza güvenliği",
                  "Yüksek; tek disk arızasında veri erişilebilir kalır.",
                  "Arıza sonrası fix çalıştırılana kadar veri erişilemez."
                ],
                [
                  "Uygun olduğu senaryo",
                  "İşletim sistemi, veritabanı, sürekli yazma.",
                  "Medya arşivi, yedek deposu, nadir değişen dosyalar."
                ]
              ],
              "en": [
                [
                  "Real-time",
                  "Yes; parity is updated during writes.",
                  "No; updated in batches with sync."
                ],
                [
                  "Mixed disk sizes",
                  "Limited; unused space may be wasted.",
                  "Yes; parity must be as large as the largest disk."
                ],
                [
                  "Write performance",
                  "Can drop due to parity calculation.",
                  "File writes go straight to the disk and are fast."
                ],
                [
                  "Protection at failure",
                  "High; data remains accessible after one disk failure.",
                  "Data is unavailable until fix runs after a failure."
                ],
                [
                  "Best scenario",
                  "Operating system, databases, continuous writes.",
                  "Media archive, backup store, rarely changing files."
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "luks-encryption",
        "icon": "lock",
        "title": {
          "tr": "LUKS: diskleri ve yedek depolarını şifrelemek, başlığı korumak",
          "en": "LUKS: encrypting disks and backup stores and protecting the header"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "LUKS (Linux Unified Key Setup), disk bölümlerini ve dosya kapsayıcılarını şifrelemek için standarttır. LUKS2 varsayılan olarak Argon2id anahtar türetme kullanır ve birden fazla anahtar yuvası (keyslot) destekler. Şifreli bir aygıtı açmak için parola veya anahtar dosyası kullanılır; açıldıktan sonra üzerine ext4, Btrfs veya XFS gibi bir dosya sistemi kurulur. Yedek diskinizi de LUKS ile şifrelemek, disk çalındığında yedeklerinizin okunmasını engeller; ancak anahtar yönetimi artık hayati bir parçanızdır.",
              "en": "LUKS (Linux Unified Key Setup) is the standard for encrypting disk partitions and file containers. LUKS2 uses Argon2id key derivation by default and supports multiple key slots. Opening an encrypted device requires a password or key file; after opening, you put a filesystem such as ext4, Btrfs, or XFS on it. Encrypting your backup disk with LUKS also prevents backups from being read if the disk is stolen; however, key management now becomes a critical part of your plan."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "LUKS2 ile yedek diski oluşturma ve açma",
              "en": "Creating and opening a LUKS2 backup disk"
            },
            "text": "# Install cryptsetup (Debian/Ubuntu; Fedora: sudo dnf install cryptsetup)\nsudo apt install -y cryptsetup\n\n# WARNING: this erases the whole target partition/device. Check the device name twice!\nlsblk -f\nsudo cryptsetup luksFormat --type luks2 --pbkdf argon2id --label backup-crypt /dev/sdX1\n\n# Open the encrypted container under /dev/mapper/backup-crypt\nsudo cryptsetup open /dev/sdX1 backup-crypt\n\n# Create a filesystem and mount it (only on first use)\nsudo mkfs.ext4 -L backup-data /dev/mapper/backup-crypt\nsudo mkdir -p /mnt/backup\nsudo mount /dev/mapper/backup-crypt /mnt/backup\n\n# Add a second passphrase (for example a recovery key kept offline)\nsudo cryptsetup luksAddKey /dev/sdX1\n\n# Inspect keyslots and metadata\nsudo cryptsetup luksDump /dev/sdX1\n\n# Back up the LUKS header to a SEPARATE encrypted/offline location\nsudo cryptsetup luksHeaderBackup /dev/sdX1 --header-backup-file ~/luks-backup-header.img\nchmod 600 ~/luks-backup-header.img",
            "note": {
              "tr": "Başlık yedeği şifrelenmiş verinizin anahtarlarını içerir; bu dosyayı da başkasının erişemeyeceği bir yerde saklayın. Başlığı kaybederseniz parolanızı bilseniz bile veri kurtarılamaz. luksFormat komutunu çalıştırmadan önce lsblk çıktısından doğru aygıtı seçtiğinizden emin olun; yanlış aygıt geri dönüşü olmayan veri kaybına yol açar.",
              "en": "The header backup contains the keys to your encrypted data; keep this file where nobody else can access it too. If you lose the header, the data is unrecoverable even if you know the password. Before running luksFormat, confirm the correct device from lsblk; the wrong device causes irreversible data loss."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "LUKS: başlık geri yükleme, kapatma ve açılışta otomatik bağlama",
              "en": "LUKS: restoring the header, closing, and mounting at boot"
            },
            "text": "# Close the container cleanly when finished\nsudo umount /mnt/backup\nsudo cryptsetup close backup-crypt\n\n# Restore a damaged header from the backup copy (device must be closed)\nsudo cryptsetup luksHeaderRestore /dev/sdX1 --header-backup-file ~/luks-backup-header.img\n\n# /etc/crypttab entry for a secondary backup disk (UUID from blkid)\n# backup-crypt UUID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx none luks,discard\n\n# /etc/fstab entry (mount only when the key is available, e.g. with nofail)\n# /dev/mapper/backup-crypt /mnt/backup ext4 defaults,nofail 0 2\n\n# Check the filesystem and SMART health of the device\nsudo cryptsetup status backup-crypt\nsudo smartctl -a /dev/sdX | grep -Ei 'health|reallocated|pending'",
            "note": {
              "tr": "Sunucularda açılışta parola sorulmadan açılan diskler için systemd-cryptenroll ile TPM2 veya FIDO2 anahtarı eklenebilir; ancak TPM'e güveniyorsanız kurtarma parolasını yine ayrı bir yerde tutun. Otomatik açılan bir yedek diski, çalınan sunucuda verinin de açılması anlamına gelebilir; tehdit modelinize göre karar verin.",
              "en": "On servers, you can add a TPM2 or FIDO2 key with systemd-cryptenroll so disks open at boot without a password; but if you trust the TPM, still keep a recovery passphrase elsewhere. An automatically unlocked backup disk may mean the data unlocks on a stolen server too; decide according to your threat model."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Yedek parola kaybı = veri kaybı",
              "en": "Lost backup password = lost data"
            },
            "text": {
              "tr": "Şifreli yedeklerin parolasını yalnızca o bilgisayarda veya o yedek diskinde saklamayın. Parola yöneticinizin kurtarma kodu, kâğıda yazılmış bir kurtarma parolası veya fiziksel kasa gibi ikinci bir kanal olsun. Parola yöneticisini yedeklerken veritabanı dosyasını ve kurtarma kodunu ayrı ayrı koruyun.",
              "en": "Never keep the password of an encrypted backup only on that computer or that backup disk. Have a second channel such as your password manager's recovery code, a written recovery passphrase, or a physical safe. When backing up the password manager, protect the database file and the recovery code separately."
            }
          }
        ]
      },
      {
        "id": "data-recovery",
        "icon": "circle-help",
        "title": {
          "tr": "Veri kurtarma: silinen dosyalar, bozuk diskler ve kurtarma araçları",
          "en": "Data recovery: deleted files, failing disks, and recovery tools"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Veri kurtarmada ilk kural, hedef aygıta yazmayı hemen durdurmaktır: silinen dosyanın blokları yeni veriler tarafından ezilebilir. İkinci kural, mümkünse önce ham disk imajı almaktır; böylece orijinal aygıta dokunmadan birden fazla kurtarma denemesi yapabilirsiniz. Üçüncü kural, bozuk disklerde ddrescue kullanmaktır; okunamayan sektörlerde takılıp kalmadan harita dosyası tutarak kopyalama yapar. TestDisk bölüm tablolarını ve önyükleme kayıtlarını onarır, PhotoRec ise dosya sistemi yapısına bakmadan imzalardan dosya kurtarır.",
              "en": "In data recovery the first rule is to stop writing to the target device immediately: the blocks of a deleted file can be overwritten by new data. The second rule is to take a raw disk image first when possible, so you can attempt recovery several times without touching the original device. The third rule is to use ddrescue on failing disks; it copies with a map file instead of getting stuck on unreadable sectors. TestDisk repairs partition tables and boot records, while PhotoRec carves files from signatures without relying on filesystem structures."
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "Aygıtı salt okunur bağlayın veya yazmayı durdurun; mümkünse başka bir bilgisayardan canlı USB ile çalışın.",
                "en": "Mount the device read-only or stop writes; if possible work from another computer using a live USB."
              },
              {
                "tr": "Aygıtı ddrescue ile bir imaj dosyasına kopyalayın ve harita dosyasını saklayın.",
                "en": "Copy the device to an image file with ddrescue and keep the map file."
              },
              {
                "tr": "İmaj üzerinde testdisk çalıştırıp bölümleri analiz edin; gerekirse yedek bölüm tablosunu diske yazın.",
                "en": "Run testdisk on the image to analyse partitions; write a backup partition table if needed."
              },
              {
                "tr": "PhotoRec ile imajdan dosya türlerine göre kurtarma yapın; çıktıyı başka bir diske yazın.",
                "en": "Use PhotoRec on the image to recover by file type; write the output to another disk."
              },
              {
                "tr": "Şifreli disklerde önce LUKS başlığını ve anahtarları doğrulayın; başlık yoksa veri kurtarılamaz.",
                "en": "For encrypted disks verify the LUKS header and keys first; without the header the data cannot be recovered."
              },
              {
                "tr": "Kurtarılan dosyaları farklı bir diskte açıp bütünlüğünü doğrulayın; kurtarılan diski hemen yedekleyin.",
                "en": "Open the recovered files on a different disk to verify integrity; back up the recovered data immediately."
              }
            ]
          },
          {
            "type": "code",
            "label": {
              "tr": "ddrescue, TestDisk ve PhotoRec temelleri",
              "en": "ddrescue, TestDisk, and PhotoRec basics"
            },
            "text": "# Install the tools (Debian/Ubuntu)\nsudo apt install -y gddrescue testdisk smartmontools\n\n# Inspect the failing drive before touching it\nsudo smartctl -a /dev/sdX | less\n\n# Make a raw image, retrying bad areas; keep the map file\nsudo ddrescue -d -r3 /dev/sdX /mnt/rescue/disk.img /mnt/rescue/disk.map\n\n# Interactive partition recovery on the image (never write to the original first)\nsudo testdisk /mnt/rescue/disk.img\n# Inside TestDisk: Analyse -> Quick Search -> Deeper Search -> write table if correct\n\n# Carve files by signature from the image into a separate output directory\nsudo photorec /mnt/rescue/disk.img\n# Choose the output directory on another disk; do not recover onto the same device\n\n# Read-only filesystem check on a copy (never run fsck on a mounted RW filesystem)\nsudo fsck.ext4 -n /mnt/rescue/disk.img\n\n# Ext4 undelete tools for recently deleted files on a clean filesystem\n# sudo apt install extundelete ext4magic\n# sudo extundelete /dev/sdX1 --restore-all --output-dir /mnt/rescue/extundelete",
            "note": {
              "tr": "Kurtarma çıktısını her zaman başka bir diske yazın. SSD'lerde TRIM silinen blokları anında temizleyebilir; bu yüzden SSD'de silinen dosyaların kurtarma şansı HDD'ye göre çok daha düşüktür. Disk fiziksel ses çıkarıyor veya SMART değerleri kritikse (Reallocated/Pending Sectors) kendi başınıza zorlamayın; profesyonel laboratuvara başvurun.",
              "en": "Always write recovery output to a different disk. On SSDs TRIM can erase deleted blocks immediately, so the chance of recovering deleted files is much lower than on HDDs. If the disk makes physical noise or SMART values are critical (Reallocated/Pending Sectors), do not push it yourself; contact a professional lab."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Silinmiş dosyalar için adli kopya ve zamanında müdahale önemlidir; ancak çoğu 'veri kurtarma' ihtiyacı aslında yedekten geri yükleme, yanlış silinen dosyayı anlık görüntüden alma veya bozuk bir yapılandırmayı geri alma işidir. Düzenli restic/borg yedekleri ve Timeshift anlık görüntüleri, bu tür sorunların çoğunu veri kurtarma yazılımına başvurmadan çözer. Yine de kritik bir olayda panik yapmayın: önce olayı yazın, aygıtı çıkarın, güvenilir bir makineden imaj alın ve adımları sırayla uygulayın.",
              "en": "Forensic copies and acting fast matter for deleted files, but most 'data recovery' needs are really restoring from a backup, pulling a mistakenly deleted file from a snapshot, or rolling back a broken configuration. Regular restic/borg backups and Timeshift snapshots solve most of these without turning to recovery software. Still, in a critical incident do not panic: first write down what happened, remove the device, image it from a trusted machine, and follow the steps in order."
            }
          }
        ]
      },
      {
        "id": "strategy-and-policy",
        "icon": "shield-check",
        "title": {
          "tr": "Strateji: 3-2-1-1-0 kuralıyla kendi yedek planınızı kurun",
          "en": "Strategy: build your own backup plan with the 3-2-1-1-0 rule"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Herkesin ihtiyacı farklıdır ama iyi planların ortak noktası katmanlı olmasıdır. Kişisel bir dizüstü için günlük restic yedeği (harici şifreli disk) + haftalık uzak depo (SFTP veya S3) + aylık çevrimdışı kopya ve Timeshift sistemi güvenlik ağı yeterlidir. Küçük bir ev sunucusu için gecelik restic/borg yedeği, veritabanı dökümleri, SnapRAID ile medya arşivi koruması ve ayda bir çevrimdışı disk eklenebilir. Kurumsal ortamda ise yedeklerin şifrelenmesi, erişim ayrılığı (backup operatörü ile sistem yöneticisinin ayrılması), değiştirilemez depolama, denetim günlükleri ve düzenli tatbikatlar zorunludur.",
              "en": "Everyone's needs differ, but good plans share one thing: layers. For a personal laptop, daily restic backups to an encrypted external disk + a weekly remote store (SFTP or S3) + a monthly offline copy and Timeshift as a system safety net is enough. For a small home server you can add nightly restic/borg backups, database dumps, SnapRAID protection for the media archive, and an offline disk once a month. In an organization, encryption of backups, separation of duties (backup operators vs. system administrators), immutable storage, audit logs, and regular drills are mandatory."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Katman",
                "Araç",
                "Örnek sıklık",
                "Koruma"
              ],
              "en": [
                "Layer",
                "Tool",
                "Example schedule",
                "Protects against"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Sistem geri dönüşü",
                  "Timeshift / Btrfs snapshot",
                  "Güncellemeden önce + günlük",
                  "Hatalı güncelleme, yanlış yapılandırma"
                ],
                [
                  "Birincil yedek",
                  "Restic / Borg (yerel şifreli disk)",
                  "Günlük",
                  "Yanlış silme, dosya bozulması, disk arızası"
                ],
                [
                  "Uzak kopya",
                  "Restic (SFTP/S3) / Borg (SSH)",
                  "Haftalık",
                  "Hırsızlık, yangın, disk arızası"
                ],
                [
                  "Çevrimdışı kopya",
                  "Şifreli disk veya bant, kasada",
                  "Aylık",
                  "Fidye yazılımı, hesap ele geçirme, doğal afet"
                ],
                [
                  "Depolama koruması",
                  "SnapRAID / RAID",
                  "Sürekli / zamanlanmış sync",
                  "Tek disk arızası (medya arşivi)"
                ]
              ],
              "en": [
                [
                  "System rollback",
                  "Timeshift / Btrfs snapshot",
                  "Before updates + daily",
                  "Bad update, wrong configuration"
                ],
                [
                  "Primary backup",
                  "Restic / Borg (local encrypted disk)",
                  "Daily",
                  "Accidental deletion, file corruption, disk failure"
                ],
                [
                  "Remote copy",
                  "Restic (SFTP/S3) / Borg (SSH)",
                  "Weekly",
                  "Theft, fire, disk failure"
                ],
                [
                  "Offline copy",
                  "Encrypted disk or tape in a safe",
                  "Monthly",
                  "Ransomware, account takeover, natural disaster"
                ],
                [
                  "Storage protection",
                  "SnapRAID / RAID",
                  "Continuous / scheduled sync",
                  "Single disk failure (media archive)"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Fidye yazılımına karşı en etkili önlem, yedek deposunun istemciden ayrı ve değiştirilemez olmasıdır. Bunun için Borg'un append-only uzak deposu, S3 Object Lock / B2 Object Lock gibi özellikler veya fiziksel olarak çıkarılmış çevrimdışı disk kullanın. Yedekleme istemcisinin erişebildiği bir depo, aynı istemci ele geçirildiğinde silinebilir veya şifrelenebilir. Ayrıca parolaları, SSH anahtarlarını ve kurtarma kodlarını yedekten ayrı bir kanalda tutun; aksi hâlde felaket anında depoyu açamazsınız.",
              "en": "The most effective defence against ransomware is a backup store that is separate from the client and immutable. Use Borg's append-only remote repository, features such as S3 Object Lock / B2 Object Lock, or a physically removed offline disk. A store that the backup client can reach can be deleted or encrypted when that same client is compromised. Also keep passwords, SSH keys, and recovery codes on a channel separate from the backup; otherwise you cannot open the repository during a disaster."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Veri envanteri çıkarıldı ve her kategori için RPO/RTO hedefi yazıldı.",
                "en": "A data inventory exists and RPO/RTO targets are written for each category."
              },
              {
                "tr": "Kritik veriler için restic veya borg ile düzenli, şifreli yedek çalışıyor.",
                "en": "Regular encrypted backups with restic or borg are running for critical data."
              },
              {
                "tr": "En az bir kopya farklı ortamda, bir kopya başka konumda, bir kopya çevrimdışı.",
                "en": "At least one copy is on different media, one is off-site, and one is offline."
              },
              {
                "tr": "Uzak depo append-only veya Object Lock ile korunuyor.",
                "en": "The remote repository is protected with append-only mode or Object Lock."
              },
              {
                "tr": "Parolalar ve kurtarma anahtarları yedekten ayrı, güvenli bir kanalda.",
                "en": "Passwords and recovery keys are on a secure channel separate from the backup."
              },
              {
                "tr": "Her ay en az bir dosya gerçekten geri yüklenip açılarak doğrulandı.",
                "en": "Every month at least one file is actually restored and opened to verify it."
              },
              {
                "tr": "Yedek diskler LUKS ile şifreli ve başlık yedekleri alınmış durumda.",
                "en": "Backup disks are encrypted with LUKS and header backups have been taken."
              },
              {
                "tr": "Sunucu veritabanları uygulama düzeyinde tutarlı dökümlerle yedekleniyor.",
                "en": "Server databases are backed up with application-consistent dumps."
              }
            ]
          }
        ]
      },
      {
        "id": "automation-and-monitoring",
        "icon": "code",
        "title": {
          "tr": "Otomasyon, izleme ve geri yükleme tatbikatı",
          "en": "Automation, monitoring, and restore drills"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Elle çalıştırılan yedek, unutulmaya mahkûmdur. Restic veya Borg'u systemd servisi ve zamanlayıcısıyla düzenli çalıştırın; cron'dan farklı olarak systemd günlükleri, başarısızlık durumlarını ve kaynak kısıtlarını daha iyi yönetir. Betiğiniz yalnızca yedek almakla kalmamalı, çıkış kodunu kontrol etmeli ve başarısızlıkta size haber vermelidir (e-posta, ntfy, Healthchecks.io gibi bir izleme servisi veya yerel günlük). Parolaları betiğin içine gömmek yerine root izinli ayrı bir dosyadan okuyun.",
              "en": "A backup you run by hand is doomed to be forgotten. Run Restic or Borg on a schedule with a systemd service and timer; unlike cron, systemd handles logs, failure states, and resource limits better. Your script should not just take the backup, it should check the exit code and notify you on failure (email, ntfy, a monitoring service such as Healthchecks.io, or a local log). Read passwords from a separate root-only file instead of embedding them in the script."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "systemd servisi ve zamanlayıcısı ile günlük Restic yedeği",
              "en": "Daily Restic backup with a systemd service and timer"
            },
            "text": "# /usr/local/sbin/backup-home.sh (chmod 700, owned by root)\n#!/bin/bash\nset -euo pipefail\nexport RESTIC_REPOSITORY=\"sftp:backup@192.168.1.20:/srv/restic/$(hostname)\"\nexport RESTIC_PASSWORD_FILE=\"/root/.config/restic/password\"\nexport RESTIC_CACHE_DIR=\"/var/cache/restic\"\n\n# 1) Back up user data, 2) prune old snapshots, 3) verify repository structure\nrestic backup /home /etc /srv   --exclude-file /etc/restic/excludes.txt --tag systemd --host \"$(hostname)\"\nrestic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune\nrestic check\n# Notify an external monitor on success (optional)\ncurl -fsS -m 10 https://hc-ping.com/REPLACE-WITH-UUID >/dev/null || true\n\n# /etc/systemd/system/restic-home.service\n# [Unit]\n# Description=Encrypted home backup with restic\n# After=network-online.target\n# Wants=network-online.target\n# [Service]\n# Type=oneshot\n# ExecStart=/usr/local/sbin/backup-home.sh\n# Nice=10\n# IOSchedulingClass=best-effort\n# IOSchedulingPriority=7\n# [Install]\n# WantedBy=multi-user.target\n\n# /etc/systemd/system/restic-home.timer\n# [Unit]\n# Description=Run the restic backup daily\n# [Timer]\n# OnCalendar=*-*-* 03:30:00\n# Persistent=true\n# RandomizedDelaySec=15m\n# [Install]\n# WantedBy=timers.target\n\n# Enable and test the timer (logs go to the journal)\nsudo systemctl daemon-reload\nsudo systemctl enable --now restic-home.timer\nsystemctl list-timers --all | grep restic\nsudo systemctl status restic-home.service --no-pager",
            "note": {
              "tr": "Betiği ilk kez elle çalıştırıp çıktısını kontrol edin. Yedeklerin başarısız olduğunu en sık gösteren durum, disk dolu veya ağ yokken betiğin hata vermesidir; bu yüzden 'ExecStart' çıkış kodunu izleyen bir izleme kullanın. Root izinli dosyaları yedeklerken dosya izinlerini koruyun ve dışlama dosyasında hassas geçici dosyaları atlayın.",
              "en": "Run the script manually once and inspect its output. Backup failures most often show up when the disk is full or the network is down and the script fails; that is why you should use monitoring that tracks the ExecStart exit code. Preserve file permissions when backing up root-owned files and exclude sensitive temporary files in the exclude list."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Geri yükleme tatbikatı: yedeğin gerçekten çalıştığını kanıtlayın",
              "en": "Restore drill: prove the backup actually works"
            },
            "text": "# Restore the latest snapshot into a temporary directory (never overwrite live data)\nexport RESTIC_REPOSITORY=/mnt/backup/restic\nexport RESTIC_PASSWORD_FILE=$HOME/.config/restic/password\nrm -rf /tmp/restore-test && mkdir -p /tmp/restore-test\nrestic restore latest --target /tmp/restore-test --include /home/$USER/Documents\n\n# Compare a sample file against the live copy\ndiff -q \"$HOME/Documents/important.txt\" \"/tmp/restore-test/home/$USER/Documents/important.txt\"\n\n# Check repository integrity and list snapshots with sizes\nrestic check\nrestic snapshots --compact\n\n# Record the result: date, snapshot ID, restored file, elapsed time (RTO)\ndate -Iseconds > /tmp/restore-test/result.txt\necho \"Restore drill OK: $(date -Iseconds)\" | sudo tee -a /var/log/backup-drills.log",
            "note": {
              "tr": "Tatbikatı ayda bir veya planınızda belirlediğiniz sıklıkta yapın ve sonucu bir yere yazın. Geri yüklemenin süresini ölçmek, felaket anında RTO hedefinizin gerçekçi olup olmadığını gösterir. Yalnızca 'restic check' çalıştırmak yetmez; gerçek bir dosyanın açıldığını da doğrulayın.",
              "en": "Run the drill monthly or at the interval in your plan and write down the result. Measuring the restore time tells you whether your RTO target is realistic during a disaster. Running only 'restic check' is not enough; also confirm that a real file opens."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: kilitli depolar, yanlış parola, dolan diskler ve kurtarma hataları",
          "en": "Troubleshooting: locked repositories, wrong passwords, full disks, and recovery failures"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yedekleme sistemlerinde karşılaşılan sorunların çoğu parola/anahtar, izinler, disk alanı, ağ kesintisi veya yarıda kalan işlemlerle ilgilidir. Aşağıdaki tablo sık görülen durumları özetler; logları okumadan depoyu silmeye veya yeniden oluşturmaya karar vermeyin. Özellikle LUKS başlığı ve anahtar dosyaları kaybolduysa veri kurtarılamayabilir; bu durumda aygıta yazmadan önce uzman desteği alın.",
              "en": "Most problems with backup systems involve passwords/keys, permissions, disk space, network interruptions, or interrupted jobs. The table below summarizes common cases; do not delete or recreate a repository before reading the logs. In particular, if the LUKS header and key files are lost the data may be unrecoverable; in that case get expert help before writing to the device."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Olası neden",
                "Çözüm"
              ],
              "en": [
                "Symptom",
                "Likely cause",
                "Fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "restic: 'wrong password or no key found'",
                  "Parola dosyası yanlış veya satır sonu/boşluk sorunu.",
                  "Parola dosyasını hexdump ile kontrol edin; başka bir parola dosyasını deneyin."
                ],
                [
                  "restic: 'repository is already locked'",
                  "Önceki işlem çökmüş veya hâlâ çalışıyor.",
                  "Çalışan işlemi kontrol edin; emin olunca restic unlock --remove-all çalıştırın."
                ],
                [
                  "borg: 'Failed to create/acquire the lock'",
                  "Yarıda kalan işlem veya eşzamanlı çalışma.",
                  "İşlem bittiğinden emin olun; depoda borg break-lock çalıştırın."
                ],
                [
                  "Disk dolu / prune yavaş",
                  "Eski anlık görüntüler ve veri parçaları yer kaplıyor.",
                  "Boş alan açın, prune/compact çalıştırın; yedekleri ayrı diske taşıyın."
                ],
                [
                  "Timeshift: 'not enough disk space'",
                  "RSYNC modunda yeterli alan yok veya anlık görüntü sayısı fazla.",
                  "Eski anlık görüntüleri silin, filtreleri düzenleyin, Btrfs modunu değerlendirin."
                ],
                [
                  "SnapRAID sync hataları",
                  "Bir disk çevrimdışı veya dosya sistemi bozuk.",
                  "Disk bağlantısını ve smartctl sonuçlarını kontrol edin; scrubbing sonuçlarını inceleyin."
                ],
                [
                  "LUKS: 'Device does not exist' / açılmıyor",
                  "Yanlış aygıt, eksik başlık veya yanlış parola.",
                  "lsblk ve cryptsetup luksDump çalıştırın; başlık yedeğini geri yüklemeyi deneyin."
                ],
                [
                  "Geri yükleme dosyaları bozuk",
                  "Yedek sırasında disk/ağ hatası veya tutarsız canlı kopya.",
                  "check --read-data çalıştırın; veritabanı dökümlerini uygulama düzeyinde alın."
                ]
              ],
              "en": [
                [
                  "restic: 'wrong password or no key found'",
                  "Wrong password file or a newline/whitespace issue.",
                  "Inspect the password file with hexdump; try another password file."
                ],
                [
                  "restic: 'repository is already locked'",
                  "A previous job crashed or is still running.",
                  "Check running processes; once sure, run restic unlock --remove-all."
                ],
                [
                  "borg: 'Failed to create/acquire the lock'",
                  "Interrupted job or concurrent run.",
                  "Make sure no job is running; run borg break-lock in the repository."
                ],
                [
                  "Disk full / prune is slow",
                  "Old snapshots and data chunks take up space.",
                  "Free space, run prune/compact, and move backups to a separate disk."
                ],
                [
                  "Timeshift: 'not enough disk space'",
                  "Not enough space in RSYNC mode or too many snapshots.",
                  "Delete old snapshots, adjust filters, and evaluate Btrfs mode."
                ],
                [
                  "SnapRAID sync errors",
                  "A disk is offline or a filesystem is damaged.",
                  "Check disk connections and smartctl results; inspect scrub results."
                ],
                [
                  "LUKS: 'Device does not exist' / cannot open",
                  "Wrong device, missing header, or wrong password.",
                  "Run lsblk and cryptsetup luksDump; try restoring the header backup."
                ],
                [
                  "Restored files are corrupt",
                  "Disk/network error during backup or an inconsistent live copy.",
                  "Run check --read-data; take application-level database dumps."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Yedekleme tanılama komutları",
              "en": "Backup diagnostic commands"
            },
            "text": "# Inspect the password file for trailing spaces or CRLF\nxxd ~/.config/restic/password | tail -n 3\n\n# Restic: list locks, unlock a stale repository, inspect cache\nrestic list locks\nrestic unlock\nrestic cache --cleanup\ndu -sh ~/.cache/restic\n\n# Borg: repository info, archive list, consistency check\nexport BORG_REPO=/mnt/backup/borg\nexport BORG_PASSCOMMAND='cat /home/USER/.config/borg/passphrase'\nborg info\nborg list\nborg check --verify-data\n\n# Check disk health and free space before blaming the tools\ndf -h /mnt/backup /var/lib/libvirt/images\nsudo smartctl -H /dev/sdX\nsudo journalctl -u restic-home.service --no-pager -n 50",
            "note": {
              "tr": "Loglarda 'No space left on device' görürseniz önce df -h ve df -i (inode) çıktısına bakın. Ağ hatasında yedek yarıda kalabilir; sonraki çalıştırmada kaldığı yerden devam etmek yerine yeni bir anlık görüntü oluşturur, eski yarım parçalar prune sırasında temizlenir.",
              "en": "If the logs show 'No space left on device', check df -h and df -i (inodes) first. A network failure can leave a backup unfinished; the next run creates a new snapshot instead of resuming, and leftover partial chunks are cleaned up during prune."
            }
          }
        ]
      },
      {
        "id": "checklist-and-next-steps",
        "icon": "check",
        "title": {
          "tr": "Kontrol listesi ve ileri adımlar",
          "en": "Checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Kritik veriler listelendi; her biri için RPO/RTO ve saklama süresi belirlendi.",
                "en": "Critical data is listed; RPO/RTO and retention are defined for each."
              },
              {
                "tr": "Restic veya Borg deposu oluşturuldu; parola ayrı ve güvenli bir yerde saklanıyor.",
                "en": "A Restic or Borg repository exists; the password is stored separately and securely."
              },
              {
                "tr": "İlk yedek alındı ve en az bir dosya gerçekten geri yüklenip açıldı.",
                "en": "The first backup is complete and at least one file was actually restored and opened."
              },
              {
                "tr": "Yedekler 3-2-1-1-0 kuralına uygun: yerel, uzak, çevrimdışı ve doğrulanmış kopyalar var.",
                "en": "Backups follow the 3-2-1-1-0 rule: local, remote, offline, and verified copies exist."
              },
              {
                "tr": "Uzak depo append-only veya Object Lock gibi değiştirilemez korumaya sahip.",
                "en": "The remote repository has immutable protection such as append-only mode or Object Lock."
              },
              {
                "tr": "Timeshift veya Btrfs anlık görüntüleri sistem güncellemelerinden önce alınıyor.",
                "en": "Timeshift or Btrfs snapshots are taken before system updates."
              },
              {
                "tr": "Yedek diskler LUKS2 ile şifreli; başlık yedeği ve kurtarma anahtarı ayrı yerde.",
                "en": "Backup disks are encrypted with LUKS2; the header backup and recovery key are stored separately."
              },
              {
                "tr": "systemd zamanlayıcısı çalışıyor ve başarısızlıklar izleniyor.",
                "en": "The systemd timer is running and failures are monitored."
              },
              {
                "tr": "Aylık geri yükleme tatbikatı yapılıyor ve sonuçları kaydediliyor.",
                "en": "A monthly restore drill is performed and its results are recorded."
              },
              {
                "tr": "Veritabanları ve sanal makineler uygulama/tutarlılık kurallarına uygun yedekleniyor.",
                "en": "Databases and virtual machines are backed up according to application/consistency rules."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu rehberdeki araçları birleştirerek kendi ihtiyacınıza göre bir plan oluşturun: günlük restic veya borg yedeği, uzak ve çevrimdışı kopyalar, sistem için Timeshift, medya arşivi için SnapRAID ve tüm diskler için LUKS. Yedekleme, güvenlik duvarı ve gizlilik rehberleri birbirini tamamlar; aynı sunucuda birden fazlasını kullanıyorsanız erişim izinlerini ve yedek depolarının ayrı hesaplarda olduğundan emin olun.",
              "en": "Combine the tools in this guide into a plan that fits your needs: a daily restic or borg backup, remote and offline copies, Timeshift for the system, SnapRAID for the media archive, and LUKS for all disks. The backup, firewall, and privacy guides complement each other; if you use several on the same server, make sure access permissions and backup repositories live under separate accounts."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "page": "article",
                "id": "privacy-and-security-guide",
                "label": {
                  "tr": "Gizlilik ve Güvenlik Rehberi",
                  "en": "Privacy and Security Guide"
                },
                "text": {
                  "tr": "Tehdit modeli, şifreleme ve hesap güvenliğiyle yedek planınızı bütünleştirin.",
                  "en": "Integrate your backup plan with threat modelling, encryption, and account security."
                }
              },
              {
                "page": "article",
                "id": "linux-firewall-and-networking-basics",
                "label": {
                  "tr": "Linux Güvenlik Duvarı ve Ağ Temelleri",
                  "en": "Linux Firewall and Networking Basics"
                },
                "text": {
                  "tr": "Uzak yedek sunucunuzu ve yedek portlarını güvenlik duvarıyla koruyun.",
                  "en": "Protect your remote backup server and backup ports with a firewall."
                }
              },
              {
                "page": "article",
                "id": "virtual-machines-kvm-qemu-gpu-passthrough",
                "label": {
                  "tr": "KVM/QEMU ve GPU Passthrough Rehberi",
                  "en": "KVM/QEMU and GPU Passthrough Guide"
                },
                "text": {
                  "tr": "Sanal makinelerin disklerini ve tanımlarını tutarlı biçimde yedekleyin.",
                  "en": "Back up virtual machine disks and definitions consistently."
                }
              }
            ],
            "title": {
              "tr": "İlgili rehberler",
              "en": "Related guides"
            }
          }
        ]
      },
      {
        "id": "video-resources",
        "icon": "clapperboard",
        "title": {
          "tr": "Video kaynakları ve resmî belgeler",
          "en": "Video sources and official documentation"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak Linux'ta Restic ile yedeklemeyi anlatır; ikinci video Türkçe olarak Timeshift ile yedekleme ve geri yüklemeyi gösterir. Ek videolarda ise İngilizce BorgBackup eğitimi ve Türkçe TestDisk/PhotoRec veri kurtarma rehberi bulunur.",
              "en": "Use the two videos below if you want to follow the steps visually. The first covers backups with Restic on Linux in English; the second shows backup and restore with Timeshift in Turkish. The extra videos are a BorgBackup tutorial in English and a TestDisk/PhotoRec data recovery guide in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "MzJbSf7GQ1E",
                "url": "https://www.youtube.com/watch?v=MzJbSf7GQ1E",
                "title": {
                  "tr": "Restic Backup for Linux",
                  "en": "Restic Backup for Linux"
                },
                "source": {
                  "tr": "DeAndre Wilson (İngilizce)",
                  "en": "DeAndre Wilson (English)"
                },
                "description": {
                  "tr": "Linux'ta Restic deposu oluşturmayı, yedek almayı ve temel geri yükleme adımlarını gösterir.",
                  "en": "Shows creating a Restic repository, taking backups, and basic restore steps on Linux."
                }
              },
              {
                "id": "B2myuePDtg8",
                "url": "https://www.youtube.com/watch?v=B2myuePDtg8",
                "title": {
                  "tr": "Timeshift: Linuxta Yedekleme Almak",
                  "en": "Timeshift: Linuxta Yedekleme Almak"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Linux'ta Timeshift kurulumunu, anlık görüntü almayı ve yedekten geri dönmeyi Türkçe anlatır.",
                  "en": "Explains Timeshift installation, taking snapshots, and rolling back in Turkish."
                }
              }
            ]
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "lw4_jJsFUy8",
                "url": "https://www.youtube.com/watch?v=lw4_jJsFUy8",
                "title": {
                  "tr": "Master BorgBackup 1.4.0: Init, Create, Prune, Remote SSH, and More!",
                  "en": "Master BorgBackup 1.4.0: Init, Create, Prune, Remote SSH, and More!"
                },
                "source": {
                  "tr": "DJ Ware (İngilizce)",
                  "en": "DJ Ware (English)"
                },
                "description": {
                  "tr": "BorgBackup'ta depo başlatma, arşiv oluşturma, budama ve uzak SSH yedeklemeyi ayrıntılı gösterir.",
                  "en": "A detailed walkthrough of BorgBackup repository setup, archive creation, pruning, and remote SSH backups."
                }
              },
              {
                "id": "qxkcbZKBPJI",
                "url": "https://www.youtube.com/watch?v=qxkcbZKBPJI",
                "title": {
                  "tr": "TestDisk & PhotoRec ile Silinen Dosyaları Geri Getirme (2026) | %100 Ücretsiz Veri Kurtarma",
                  "en": "TestDisk & PhotoRec ile Silinen Dosyaları Geri Getirme (2026) | %100 Ücretsiz Veri Kurtarma"
                },
                "source": {
                  "tr": "Teknoloji Kafası (Türkçe)",
                  "en": "Teknoloji Kafası (Turkish)"
                },
                "description": {
                  "tr": "Silinen dosya ve bölümleri TestDisk ve PhotoRec ile kurtarma adımlarını Türkçe ve uygulamalı gösterir.",
                  "en": "A hands-on Turkish guide to recovering deleted files and partitions with TestDisk and PhotoRec."
                }
              }
            ],
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "Restic ve Borg tarafını derinleştirmek için ilk video, veri kurtarma tarafı için ikinci video faydalıdır. Kurtarma denemelerini her zaman bir kopya üzerinde yapın.",
              "en": "The first video deepens the Restic and Borg side, while the second helps with data recovery. Always run recovery attempts on a copy."
            }
          }
        ]
      },
      {
        "id": "additional-resources",
        "icon": "link",
        "title": {
          "tr": "Ek kaynaklar ve güvenilir bağlantılar",
          "en": "Additional resources and trusted links"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Komutların ayrıntıları, sürüme özel davranışlar ve kurtarma prosedürleri için aşağıdaki sekiz güvenilir kaynağı kullanın. Yedekleme ve şifreleme araçlarının resmî belgeleri ile topluluk kılavuzları, bu rehberdeki önerilerin arkasındaki temel kaynaklardır.",
              "en": "Use the eight trusted resources below for command details, version-specific behaviour, and recovery procedures. The official documentation of the backup and encryption tools plus community references are the sources behind the recommendations in this guide."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://restic.readthedocs.io/en/stable/",
                "external": true,
                "label": "Restic Documentation",
                "text": {
                  "tr": "Restic'in resmî kılavuzu: depolar, yedekleme, geri yükleme, budama ve API.",
                  "en": "Official Restic manual: repositories, backup, restore, pruning, and API."
                }
              },
              {
                "href": "https://borgbackup.readthedocs.io/en/stable/",
                "external": true,
                "label": "BorgBackup Documentation",
                "text": {
                  "tr": "Borg'un resmî belgeleri: şifreleme modları, append-only depolar ve kurtarma.",
                  "en": "Official Borg documentation: encryption modes, append-only repositories, and recovery."
                }
              },
              {
                "href": "https://github.com/linuxmint/timeshift",
                "external": true,
                "label": "Timeshift (GitHub)",
                "text": {
                  "tr": "Timeshift kaynak kodu, komut satırı seçenekleri ve sorun kayıtları.",
                  "en": "Timeshift source code, command-line options, and issue tracker."
                }
              },
              {
                "href": "https://www.snapraid.it/manual",
                "external": true,
                "label": "SnapRAID Manual",
                "text": {
                  "tr": "SnapRAID yapılandırması, sync/scrub/fix komutları ve eşlik mantığı.",
                  "en": "SnapRAID configuration, sync/scrub/fix commands, and parity logic."
                }
              },
              {
                "href": "https://gitlab.com/cryptsetup/cryptsetup/-/wikis/FrequentlyAskedQuestions",
                "external": true,
                "label": "cryptsetup FAQ",
                "text": {
                  "tr": "LUKS başlıkları, anahtar yönetimi, yedekleme ve kurtarma hakkında kapsamlı SSS.",
                  "en": "Comprehensive FAQ on LUKS headers, key management, backup, and recovery."
                }
              },
              {
                "href": "https://wiki.archlinux.org/title/Dm-crypt/Encrypting_an_entire_system",
                "external": true,
                "label": "Arch Wiki — Dm-crypt",
                "text": {
                  "tr": "Tam disk şifreleme, LUKS2, crypttab ve önyükleme entegrasyonu.",
                  "en": "Full-disk encryption, LUKS2, crypttab, and boot integration."
                }
              },
              {
                "href": "https://www.cgsecurity.org/wiki/TestDisk",
                "external": true,
                "label": "TestDisk",
                "text": {
                  "tr": "Bölüm tablosu ve önyükleme kaydı kurtarma aracının resmî belgeleri.",
                  "en": "Official documentation for the partition table and boot sector recovery tool."
                }
              },
              {
                "href": "https://www.cgsecurity.org/wiki/PhotoRec",
                "external": true,
                "label": "PhotoRec",
                "text": {
                  "tr": "Dosya imzalarından veri kurtarma aracının resmî belgeleri ve adım adım rehberi.",
                  "en": "Official documentation and step-by-step guide for the file-carving recovery tool."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
