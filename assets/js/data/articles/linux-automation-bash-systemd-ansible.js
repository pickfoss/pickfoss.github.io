window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "linux-automation-bash-systemd-ansible",
    "category": "terminal-containers",
    "order": 30,
    "icon": "code",
    "tone": "teal",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 37,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "Linux Otomasyonu ve Yapılandırma Yönetimi: Bash, systemd, Zamanlayıcılar ve Ansible",
      "en": "Linux Automation and Configuration Management: Bash, systemd, Timers, and Ansible"
    },
    "summary": {
      "tr": "Orta seviye, uygulamalı bir Linux otomasyon rehberi: güvenli Bash betikleri, hata yönetimi ve kilitler, systemd servisleri ve zamanlayıcıları, günlükler ve sorun giderme, Ansible ile ajansız yapılandırma yönetimi, playbook'lar, roller, Vault ve gerçek dünya tarifleri.",
      "en": "An intermediate, hands-on Linux automation guide: safe Bash scripts, error handling and locks, systemd services and timers, logs and troubleshooting, agentless configuration management with Ansible, playbooks, roles, Vault, and real-world recipes."
    },
    "highlights": {
      "tr": [
        "Hata yakalama, kilit ve günlük kaydı içeren sağlam Bash betik şablonları",
        "systemd servisleri ve zamanlayıcılarıyla cron'un ötesinde güvenilir zamanlama",
        "Ansible ile idempotent playbook'lar, roller, şablonlar ve Vault ile sır yönetimi",
        "Yedekleme, kullanıcı yönetimi ve sunucu güncellemeleri için gerçek otomasyon tarifleri"
      ],
      "en": [
        "Robust Bash script templates with error handling, locking, and logging",
        "Reliable scheduling beyond cron with systemd services and timers",
        "Idempotent playbooks, roles, templates, and secret management with Ansible Vault",
        "Real automation recipes for backups, user management, and server updates"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Otomasyon",
        "Bash",
        "systemd",
        "Ansible",
        "Zamanlayıcılar",
        "Yapılandırma Yönetimi"
      ],
      "en": [
        "Linux",
        "Automation",
        "Bash",
        "systemd",
        "Ansible",
        "Timers",
        "Configuration Management"
      ]
    },
    "sections": [
      {
        "id": "why-automation",
        "icon": "zap",
        "title": {
          "tr": "Neden otomasyon? Doğru aracı seçmek ve güvenli başlamak",
          "en": "Why automation? Choosing the right tool and starting safely"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Otomasyon, tekrar eden işleri aynı şekilde, kayıt altına alınabilir ve denetlenebilir biçimde yapmaktır. Elle yapılan her işlem bir gün unutulur, yanlış kopyalanır veya farklı bir sırayla uygulanır. Ancak otomasyon sihir değildir: yanlış kurgulanmış bir betik hatayı da otomatikleştirir. Bu yüzden iyi otomasyonun üç özelliği vardır: idempotent olmak (aynı işlemi iki kez çalıştırmak aynı sonucu vermeli), denenebilir olmak (önce --dry-run/--check veya bir test sanal makinesi) ve geri alınabilir olmak (değişiklik öncesi anlık görüntü veya yedek).",
              "en": "Automation means doing repetitive work the same way, traceably and audibly. Any task done by hand is eventually forgotten, copied wrongly, or applied in a different order. But automation is not magic: a badly designed script automates the mistake too. Good automation has three properties: it is idempotent (running the same operation twice gives the same result), testable (first a --dry-run/--check or a test virtual machine), and reversible (a snapshot or backup before the change)."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "İhtiyaç",
                "Uygun araç",
                "Neden?"
              ],
              "en": [
                "Need",
                "Right tool",
                "Why?"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Tek makinede küçük, hızlı işlem",
                  "Bash betiği",
                  "Kurulum gerektirmez, sistem araçlarıyla doğrudan çalışır."
                ],
                [
                  "Periyodik veya olay tetiklemeli görev",
                  "systemd servisi + timer",
                  "Günlük, bağımlılık, kısıt ve yeniden deneme yönetimi sağlar."
                ],
                [
                  "Birden çok sunucuda aynı yapılandırma",
                  "Ansible playbook/rol",
                  "Ajansız, idempotent, okunabilir YAML ve denetlenebilir sonuç."
                ],
                [
                  "Hızlı tek seferlik sorgu",
                  "Ansible ad-hoc",
                  "Envanterdeki tüm sunucularda tek komutla bilgi toplar."
                ],
                [
                  "Karmaşık çok adımlı iş akışı",
                  "Bash + systemd veya Ansible",
                  "Adımları küçük, test edilebilir parçalara bölün."
                ]
              ],
              "en": [
                [
                  "Small, quick task on one machine",
                  "Bash script",
                  "No installation; works directly with system tools."
                ],
                [
                  "Periodic or event-triggered job",
                  "systemd service + timer",
                  "Provides logging, dependencies, limits, and retry management."
                ],
                [
                  "Same configuration across many servers",
                  "Ansible playbook/role",
                  "Agentless, idempotent, readable YAML, auditable results."
                ],
                [
                  "Quick one-off query",
                  "Ansible ad-hoc",
                  "Gathers information across inventory hosts with one command."
                ],
                [
                  "Complex multi-step workflow",
                  "Bash + systemd or Ansible",
                  "Split steps into small, testable pieces."
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Altın kural: önce tehlikeli komutları test ortamında çalıştırın. Sanal makine anlık görüntüsü almak veya bir test kullanıcısıyla denemek, üretim sunucusunda hata ayıklamaktan çok daha hızlıdır. Betikleri ve playbook'ları Git deposunda tutun; böylece kimin neyi ne zaman değiştirdiğini görebilir, geri dönebilir ve değişiklikleri gözden geçirebilirsiniz. Sırları (parola, API anahtarı, özel anahtar) asla koda yazmayın; Ansible Vault, ortam dosyaları veya bir sır yöneticisi kullanın.",
              "en": "The golden rule: run dangerous commands in a test environment first. Taking a virtual machine snapshot or testing with a trial user is much faster than debugging on a production server. Keep scripts and playbooks in a Git repository so you can see who changed what and when, roll back, and review changes. Never put secrets (passwords, API keys, private keys) in code; use Ansible Vault, environment files, or a secret manager."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "rm -rf, disk ve kullanıcı komutlarında önce deneme",
              "en": "Test first with rm -rf, disk, and user commands"
            },
            "text": {
              "tr": "Otomasyon betiklerinde değişken boş kaldığında 'rm -rf $DIR' gibi komutlar felakete yol açabilir. Betiklerde 'set -u' kullanın, değişkenleri tırnak içine alın ve silme işlemlerinden önce hedefi yazdırıp onay isteyin. Üretimde çalışacak her betiği önce bir test makinesinde veya anlık görüntüyle deneyin.",
              "en": "In automation scripts, a blank variable can turn 'rm -rf $DIR' into a disaster. Use 'set -u' in scripts, quote variables, and print the target before deletion. Test every script that will run in production on a test machine or with a snapshot first."
            }
          }
        ]
      },
      {
        "id": "bash-scripting",
        "icon": "terminal",
        "title": {
          "tr": "Güvenli Bash betikleri: katı mod, değişkenler, döngüler ve fonksiyonlar",
          "en": "Safe Bash scripts: strict mode, variables, loops, and functions"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bash betiği, kabukta yazdığınız komutların bir dosyada toplanmış hâlidir. İyi bir betik '#!/usr/bin/env bash' satırıyla başlar ve 'set -euo pipefail' katı moduyla hataları erken yakalar: -e bir komut başarısız olunca durur, -u tanımsız değişkeni hata sayar, -o pipefail boru hattındaki herhangi bir hatayı yakalar. Değişkenleri her zaman çift tırnak içine alın ('\"$degisken\"'); boşluk içeren dosya adları ve glob karakterleri ancak böyle güvenli olur. Karmaşık işleri küçük fonksiyonlara bölün ve betiği ShellCheck ile analiz edin.",
              "en": "A Bash script is a collection of the commands you type in the shell saved in a file. A good script starts with '#!/usr/bin/env bash' and catches errors early with the 'set -euo pipefail' strict mode: -e exits when a command fails, -u treats undefined variables as errors, and -o pipefail catches failures anywhere in a pipeline. Always put variables in double quotes ('\"$variable\"'); file names with spaces and glob characters are only safe that way. Split complex work into small functions and analyse the script with ShellCheck."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Güvenli Bash betik şablonu",
              "en": "Safe Bash script template"
            },
            "text": "#!/usr/bin/env bash\n# Strict mode: stop on errors, undefined variables, and pipeline failures\nset -euo pipefail\n\n# Print help text and exit\nusage() {\n  echo \"Usage: $0 [-d|--dry-run] [-v|--verbose] <target-directory>\"\n  exit 1\n}\n\nDRY_RUN=0\nVERBOSE=0\n\n# Parse arguments safely\nwhile [[ $# -gt 0 ]]; do\n  case \"$1\" in\n    -d|--dry-run) DRY_RUN=1; shift ;;\n    -v|--verbose) VERBOSE=1; shift ;;\n    -h|--help) usage ;;\n    --) shift; break ;;\n    -*) echo \"Unknown option: $1\" >&2; usage ;;\n    *) break ;;\n  esac\ndone\n\nTARGET=\"${1:-}\"\n[[ -n \"$TARGET\" ]] || usage\n\nlog() {\n  printf '[%s] %s\\n' \"$(date '+%Y-%m-%d %H:%M:%S')\" \"$*\"\n}\n\nrun() {\n  # Execute a command, or print it when --dry-run is active\n  if [[ \"$DRY_RUN\" -eq 1 ]]; then\n    log \"DRY-RUN: $*\"\n  else\n    [[ \"$VERBOSE\" -eq 1 ]] && log \"RUN: $*\"\n    \"$@\"\n  fi\n}\n\n# Validate the target before touching anything\nif [[ ! -d \"$TARGET\" ]]; then\n  echo \"Target directory does not exist: $TARGET\" >&2\n  exit 2\nfi\n\nlog \"Starting job for: $TARGET\"\n# Example: list large files and remove temporary files older than 7 days\nrun find \"$TARGET\" -type f -name '*.tmp' -mtime +7 -print\nlog \"Finished job successfully\"",
            "note": {
              "tr": "Bu şablonu kendi işinize uyarlayın. 'run' fonksiyonu sayesinde aynı betik hem --dry-run hem gerçek çalıştırma modunda test edilebilir. Betiği çalıştırmadan önce 'bash -n betik.sh' ile sözdizimini, 'shellcheck betik.sh' ile olası hataları kontrol edin.",
              "en": "Adapt this template to your own job. The 'run' helper lets the same script be tested both with --dry-run and for real. Before running the script check syntax with 'bash -n script.sh' and potential bugs with 'shellcheck script.sh'."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Döngülerde dosya adlarını satır satır okumak için 'for dosya in $(ls)' yerine 'while IFS= read -r satir' kullanın; boşluk ve yeni satır içeren isimlerde bu yöntem güvenlidir. Komut çıktısını değişkene almak için '$(...)' kullanın ama çıkış kodunu kontrol edin. Fonksiyonlar yerel değişkenlerle ('local degisken=...') yazılmalı ve hata durumunda anlamlı mesajlar üretmelidir. Kısa ve tek amaçlı betikler, yüzlerce satırlık tek parça betiklerden çok daha kolay bakım yapılır.",
              "en": "To read file names line by line in loops use 'while IFS= read -r line' instead of 'for file in $(ls)'; this is safe with spaces and newlines in names. Capture command output with '$(...)' but check the exit status. Functions should use local variables ('local var=...') and produce meaningful error messages. Short, single-purpose scripts are far easier to maintain than one monolithic script of hundreds of lines."
            }
          }
        ]
      },
      {
        "id": "bash-safety",
        "icon": "code",
        "title": {
          "tr": "Betik güvenliği: kilit, geçici dizin, tuzak (trap) ve gizli bilgiler",
          "en": "Script safety: locking, temporary directories, traps, and secrets"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Aynı betiğin iki kopyasının aynı anda çalışması veri bozulmasına veya yarış koşullarına (race condition) yol açabilir. Uzun süren işlerde 'flock' ile kilit dosyası kullanın: ikinci çalışma anında kilitliyse nazikçe çıkar. Geçici dosyalar için sabit /tmp/adi yolları yerine 'mktemp -d' ile benzersiz ve izinleri kısıtlı dizin oluşturun; 'trap' ile betik hata verse bile geçici dizini ve kilidi temizleyin. Parolaları komut satırı bağımsız değişkeni olarak geçirmeyin (ps çıktısında görünür); dosyadan okuyun ve dosya izinlerini 600 yapın. Ortam değişkenlerini sırlarla doldurmayın; mümkünse stdin üzerinden verin.",
              "en": "Two copies of the same script running at once can corrupt data or cause race conditions. For long-running jobs use a lock file with 'flock': if another run holds the lock, exit gracefully. For temporary files use 'mktemp -d' instead of fixed /tmp/name paths to create a unique directory with restricted permissions; use 'trap' to clean up the temp directory and lock even when the script fails. Do not pass passwords as command-line arguments (they appear in ps output); read them from a file with mode 600. Do not fill environment variables with secrets; pass them through stdin where possible."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Kilit, geçici dizin ve temizlik örneği",
              "en": "Locking, temp directory, and cleanup example"
            },
            "text": "#!/usr/bin/env bash\nset -euo pipefail\n\nLOCK_FILE=\"/run/lock/myjob.lock\"\nTMP_DIR=\"$(mktemp -d -t myjob.XXXXXX)\"\n\ncleanup() {\n  local exit_code=$?\n  rm -rf -- \"$TMP_DIR\"\n  [[ -n \"${LOCK_FD:-}\" ]] && flock -u \"$LOCK_FD\" 2>/dev/null || true\n  exit \"$exit_code\"\n}\ntrap cleanup EXIT INT TERM\n\n# Open a lock file descriptor and fail immediately if another run holds it\nexec {LOCK_FD}>\"$LOCK_FILE\"\nif ! flock -n \"$LOCK_FD\"; then\n  echo \"Another instance is already running; exiting.\" >&2\n  exit 0\nfi\n\n# Read a password from a root-only file, never from a command-line argument\nSECRET_FILE=\"/root/.config/myjob/password\"\n[[ -r \"$SECRET_FILE\" ]] || { echo \"Cannot read $SECRET_FILE\" >&2; exit 1; }\n\necho \"Working in $TMP_DIR\"\n# Example: process a list of hosts safely, including names with spaces\nwhile IFS= read -r host; do\n  [[ -z \"$host\" || \"$host\" =~ ^# ]] && continue\n  printf 'Processing host: %s\\n' \"$host\"\ndone < /etc/myhosts.txt\n\n# Use the secret without printing it to logs\n# curl -fsS -H \"Authorization: Bearer $(<\"$SECRET_FILE\")\" https://api.example.com/health",
            "note": {
              "tr": "Bu betik çalışırken 'exit' çağrılırsa bile trap devreye girer ve geçici dizin temizlenir. Kilit dosyası /run/lock altında root'a yazılabilir olmalıdır; normal kullanıcı için ~/.cache veya /tmp altında bir yol seçin. Gizli bilgi içeren dosyaların yalnızca gerekli kullanıcı tarafından okunabildiğinden emin olun.",
              "en": "Even if 'exit' is called while this script runs, the trap triggers and removes the temporary directory. The lock file must be writable under /run/lock as root; for a normal user choose a path under ~/.cache or /tmp. Make sure files containing secrets are readable only by the required user."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bash betiklerini test etmek için 'bash -n' sözdizimi kontrolü, 'shellcheck' statik analiz ve 'set -x' ayrıntılı çalışma izleme kullanın. Betiğin çıktısını log dosyasına ve gerekiyorsa syslog'a yazın; ancak loglara parola, jeton veya kişisel veri yazmamaya dikkat edin. Harici komutların varlığını 'command -v curl >/dev/null || exit 1' gibi kontrollerle doğrulayın. Kritik işleri tek bir dev betiğe tıkıştırmak yerine systemd servisi veya Ansible ile parçalara ayırmak, hata durumunda hangi adımın başarısız olduğunu görmeyi kolaylaştırır.",
              "en": "To test Bash scripts use 'bash -n' for syntax, 'shellcheck' for static analysis, and 'set -x' for verbose execution tracing. Write script output to a log file and to syslog if required, but never write passwords, tokens, or personal data to logs. Verify external commands exist with checks such as 'command -v curl >/dev/null || exit 1'. Splitting critical jobs into systemd services or Ansible roles instead of one giant script makes it easier to see which step failed."
            }
          }
        ]
      },
      {
        "id": "systemd-services",
        "icon": "server",
        "title": {
          "tr": "systemd servisleri: birim dosyaları, güvenlik sıkılaştırma ve yönetim",
          "en": "systemd services: unit files, security hardening, and management"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "systemd, Linux'ta servisleri, soketleri, zamanlayıcıları ve hedefleri yönetir. Bir servis birimi (unit) üç ana bölümden oluşur: [Unit] bağımlılıklar ve açıklama, [Service] nasıl çalıştırılacağı, [Install] hangi hedefe bağlanacağı. Birim dosyaları sistem genelinde /etc/systemd/system/ altında, dağıtımın kendi dosyaları ise /usr/lib/systemd/system/ altında tutulur; kendi dosyalarınızı /etc/systemd/system/ altına koyun. Birim dosyasını değiştirdikten sonra 'sudo systemctl daemon-reload' çalıştırın. Tek seferlik işler için Type=oneshot, sürekli çalışan servisler için Type=simple (gerekirse Type=notify) kullanın.",
              "en": "systemd manages services, sockets, timers, and targets on Linux. A service unit has three main sections: [Unit] for dependencies and description, [Service] for how it runs, and [Install] for which target it attaches to. Unit files live under /etc/systemd/system/ for the system and /usr/lib/systemd/system/ for distribution packages; place your own files under /etc/systemd/system/. After editing a unit run 'sudo systemctl daemon-reload'. Use Type=oneshot for one-off jobs and Type=simple (or Type=notify if supported) for long-running services."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sıkılaştırılmış bir systemd servis birimi",
              "en": "A hardened systemd service unit"
            },
            "text": "# /etc/systemd/system/mybackup.service\n[Unit]\nDescription=Encrypted backup job for user data\nDocumentation=man:restic(1)\nAfter=network-online.target\nWants=network-online.target\nConditionPathExists=/usr/local/sbin/mybackup.sh\n\n[Service]\nType=oneshot\nUser=backup\nGroup=backup\nWorkingDirectory=/var/lib/mybackup\n# Secrets live in a root-only environment file, not in the unit itself\nEnvironmentFile=/etc/mybackup/backup.env\nExecStart=/usr/local/sbin/mybackup.sh\n# Retry a few times if the network or remote is temporarily unavailable\nRestart=on-failure\nRestartSec=5min\nTimeoutStartSec=2h\nNice=10\nIOSchedulingClass=best-effort\nIOSchedulingPriority=7\n\n# Hardening: limit what the service can read, write, and escalate\nNoNewPrivileges=true\nPrivateTmp=true\nPrivateDevices=true\nProtectSystem=strict\nProtectHome=read-only\nReadWritePaths=/var/lib/mybackup /var/backups\nProtectKernelTunables=true\nProtectKernelModules=true\nProtectControlGroups=true\nRestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX\nLockPersonality=true\nMemoryDenyWriteExecute=true\nSystemCallArchitectures=native\n\n[Install]\nWantedBy=multi-user.target",
            "note": {
              "tr": "ProtectSystem=strict dosya sistemini salt okunur yapar; servisin yazması gereken yolları ReadWritePaths ile açıkça belirtin. Betiğin yolu, kullanıcı adı ve ortam dosyası sizde farklıysa uyarlayın. Bir servis hata verdiğinde 'systemctl status' ve 'journalctl -u' çıktılarını birlikte okuyun.",
              "en": "ProtectSystem=strict makes the filesystem read-only; explicitly list the paths the service must write in ReadWritePaths. Adapt the script path, username, and environment file to your setup. When a service fails, read 'systemctl status' and 'journalctl -u' together."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Servisleri test etmek ve yönetmek için 'systemctl start/stop/restart/status', 'systemctl cat' (birimin tüm parçalarını gösterir), 'systemctl show' (özellikleri) ve 'journalctl -u servisadi -f' kullanılır. Bir servisi başlamadan önce 'systemd-analyze verify /etc/systemd/system/servis.service' ile birim dosyasını doğrulayın. Sıkılaştırma ayarlarını test ederken 'systemd-analyze security servis.service' komutu servisin ne kadar açık olduğunu puanlar. Yanlış Restart ayarı, hatayı sonsuz döngüye sokabilir; bu yüzden Restart=on-failure ile birlikte RestartSec ve StartLimitBurst gibi sınırlar kullanın.",
              "en": "To test and manage services use 'systemctl start/stop/restart/status', 'systemctl cat' (shows all fragments of a unit), 'systemctl show' (properties), and 'journalctl -u servicename -f'. Validate a unit file before starting it with 'systemd-analyze verify /etc/systemd/system/service.service'. When testing hardening settings 'systemd-analyze security service.service' scores how exposed the service is. A bad Restart setting can turn an error into an infinite loop; combine Restart=on-failure with limits such as RestartSec and StartLimitBurst."
            }
          }
        ]
      },
      {
        "id": "systemd-timers",
        "icon": "calendar",
        "title": {
          "tr": "systemd zamanlayıcıları: cron'dan daha güvenilir zamanlama",
          "en": "systemd timers: more reliable scheduling than cron"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "systemd zamanlayıcıları (timer), bir servisi belirli bir takvime veya başlangıçtan sonraki bir süreye göre tetikler. cron'a göre avantajları: birim dosyası olarak sürüm kontrolüne girebilir, günlükler journalctl'de toplanır, bağımlılıkları ve kaynak kısıtlarını kullanabilir, kaçırılan çalışmayı Persistent=true ile telafi edebilir ve RandomizedDelaySec ile yoğun saatlerde yükü dağıtabilir. Timer birimi, aynı ada sahip .service birimini tetikler (örn. backup.timer → backup.service). OnCalendar sözdizimini 'systemd-analyze calendar' ile test edebilirsiniz.",
              "en": "systemd timer units trigger a service according to a calendar schedule or a delay after boot. Advantages over cron: the unit file can live in version control, logs go to journalctl, dependencies and resource limits work, missed runs can be caught up with Persistent=true, and RandomizedDelaySec spreads load at busy times. A timer unit triggers the service unit with the same name (e.g. backup.timer → backup.service). Test OnCalendar syntax with 'systemd-analyze calendar'."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Günlük yedekleme için timer birimi",
              "en": "Timer unit for a daily backup"
            },
            "text": "# /etc/systemd/system/mybackup.timer\n[Unit]\nDescription=Run the encrypted backup job daily\nDocumentation=man:systemd.timer(5)\n\n[Timer]\n# Every day at 03:30 local time; test the expression first!\nOnCalendar=*-*-* 03:30:00\n# Run a missed job at the next boot if the machine was off\nPersistent=true\n# Spread simultaneous jobs over up to 15 minutes\nRandomizedDelaySec=15m\nAccuracySec=1m\nUnit=mybackup.service\n\n[Install]\nWantedBy=timers.target\n\n# Validate the unit, reload, enable, and test immediately\nsudo systemd-analyze verify /etc/systemd/system/mybackup.timer\nsudo systemctl daemon-reload\nsudo systemctl enable --now mybackup.timer\nsudo systemctl list-timers --all | grep mybackup\nsudo systemctl start mybackup.service\njournalctl -u mybackup.service -n 50 --no-pager\n\n# Check calendar expressions before deploying\nsystemd-analyze calendar '*-*-* 03:30:00'\nsystemd-analyze calendar 'Mon *-*-* 04:00:00'",
            "note": {
              "tr": "OnCalendar ifadesinde * her değeri, .. aralığı, , listeyi, / ise adımı belirtir. 'Persistent=true' makine kapalıyken kaçırılan zamanlamayı bir sonraki açılışta çalıştırır. Timer'ı test etmek için saatini beklemek yerine doğrudan servisi 'sudo systemctl start mybackup.service' ile çalıştırın.",
              "en": "In OnCalendar expressions * means any value, .. a range, , a list, and / a step. 'Persistent=true' runs a schedule missed while the machine was off at the next boot. To test the timer, run the service directly with 'sudo systemctl start mybackup.service' instead of waiting for the clock."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "İhtiyaç",
                "cron",
                "systemd timer"
              ],
              "en": [
                "Need",
                "cron",
                "systemd timer"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Kurulum",
                  "crontab dosyası veya /etc/cron.d; kullanıcıya bağlı.",
                  "İki küçük birim dosyası; sistem genelinde yönetilir."
                ],
                [
                  "Günlükler",
                  "Genellikle e-posta veya yönlendirme gerekir.",
                  "journalctl -u ile otomatik ve ayrıntılı."
                ],
                [
                  "Kaçırılan çalışma",
                  "Anacron veya Persistent desteği sınırlı.",
                  "Persistent=true ile yerleşik."
                ],
                [
                  "Bağımlılık ve kaynak",
                  "Sınırlı; komut içine gizlenir.",
                  "After/Wants, CPU/IO/nice, MemoryMax gibi birim ayarları."
                ],
                [
                  "Test ve doğrulama",
                  "Dosyayı elle düzenleme.",
                  "systemd-analyze verify/calendar ile doğrulama."
                ]
              ],
              "en": [
                [
                  "Setup",
                  "crontab file or /etc/cron.d; tied to a user.",
                  "Two small unit files; managed system-wide."
                ],
                [
                  "Logs",
                  "Usually needs email or redirection.",
                  "Automatic and detailed via journalctl -u."
                ],
                [
                  "Missed runs",
                  "Limited support through anacron.",
                  "Built in with Persistent=true."
                ],
                [
                  "Dependencies and limits",
                  "Limited; hidden inside the command.",
                  "Unit settings such as After/Wants, CPU/IO/nice, MemoryMax."
                ],
                [
                  "Testing and validation",
                  "Manual file editing.",
                  "Validation with systemd-analyze verify/calendar."
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Timer'ları sadece kök kullanıcı için değil, kullanıcı bazında da kullanabilirsiniz: ~/.config/systemd/user/ altında birim dosyaları oluşturup 'systemctl --user enable --now backup.timer' çalıştırın. Kullanıcı oturumu kapalıyken de çalışması için 'loginctl enable-linger kullanici' gerekir. Kullanıcı timer'ları root gerektirmeyen işler için daha güvenlidir. Zamanlanmış işlerin çıktılarını izlemek için her çalışmanın sonucunu bir izleme servisine (Healthchecks.io, ntfy veya e-posta) bildirmek sessiz hataları ortaya çıkarır.",
              "en": "You can use timers not only for root but also per user: create unit files under ~/.config/systemd/user/ and run 'systemctl --user enable --now backup.timer'. To keep them running while the user is logged out, enable 'loginctl enable-linger username'. User timers are safer for jobs that do not need root. To monitor scheduled jobs, report each run's result to a monitoring service (Healthchecks.io, ntfy, or email) so silent failures become visible."
            }
          }
        ]
      },
      {
        "id": "logs-and-debugging",
        "icon": "bug",
        "title": {
          "tr": "Günlükler ve hata ayıklama: journalctl, systemctl cat ve doğrulama",
          "en": "Logs and debugging: journalctl, systemctl cat, and verification"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "systemd servislerinde sorun çözmek için önce 'systemctl status' çıkış kodunu ve son günlük satırlarını gösterir. Daha ayrıntılı bilgi için 'journalctl -u servisadi -b' (bu açılış), '-f' (canlı takip), '-p err' (yalnızca hatalar) ve '--since '10 minutes ago'' gibi seçenekler kullanın. Bir birimin gerçekte hangi dosyalardan oluştuğunu 'systemctl cat', etkin ayarlarını 'systemctl show -p ...' gösterir. 'systemd-analyze verify' birim dosyasındaki yazım ve bağımlılık hatalarını yakalar. Günlüklerin yeniden başlatmalardan sonra da kalmasını istiyorsanız /var/log/journal dizinini oluşturup 'systemd-journald' servisini yeniden başlatın.",
              "en": "To troubleshoot systemd services, first 'systemctl status' shows the exit code and last log lines. For more detail use 'journalctl -u servicename -b' (this boot), '-f' (follow live), '-p err' (errors only), and options such as '--since '10 minutes ago''. 'systemctl cat' shows which files make up a unit, and 'systemctl show -p ...' shows effective settings. 'systemd-analyze verify' catches syntax and dependency errors in unit files. If you want logs to survive reboots, create /var/log/journal and restart systemd-journald."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "systemd tanılama komutları",
              "en": "systemd diagnostic commands"
            },
            "text": "# Service state, exit code, and recent journal entries\nsystemctl status mybackup.service --no-pager\njournalctl -u mybackup.service -b --no-pager\njournalctl -u mybackup.service -f\n\n# All fragments and effective unit properties\nsystemctl cat mybackup.service\nsystemctl show mybackup.service -p ExecStart -p User -p Restart -p ActiveState\n\n# Validate units and list failed units\nsudo systemd-analyze verify /etc/systemd/system/mybackup.service\nsystemctl --failed --no-pager\n\n# Check persistent logs configuration\nls -ld /var/log/journal 2>/dev/null || echo \"Volatile journal only\"\n\n# Timer overview and next trigger times\nsystemctl list-timers --all --no-pager",
            "note": {
              "tr": "Bir servis 'status=203/EXEC' veya 'status=200/CHDIR' gibi kodlarla düşüyorsa betiğin yolu, çalıştırma izni veya WorkingDirectory yanlıştır. 'Permission denied' alıyorsanız ProtectSystem/ReadWritePaths ve User ayarlarını kontrol edin; günlükte 'Failed at step EXEC' satırı genellikle yanlış betik yolunu gösterir.",
              "en": "If a service fails with codes such as 'status=203/EXEC' or 'status=200/CHDIR', the script path, execute permission, or WorkingDirectory is wrong. If you see 'Permission denied', check ProtectSystem/ReadWritePaths and User settings; the 'Failed at step EXEC' line in the log usually points to a wrong script path."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Günlükleri merkezi bir yere toplamak ve üretimde izlemek için journald'un yerel kayıtları yeterli değildir; kritik servislerin hatalarını e-posta, ntfy veya bir izleme platformuna bildirmek gerekir. 'systemd-cgtop' veya 'systemd-cgls' ile servislerin kaynak kullanımını görebilirsiniz. Bir servis sürekli yeniden başlıyorsa 'journalctl -u servis -n 200' çıktısında aynı hatayı arayın; düzeltmeden önce servisi 'systemctl stop' ile durdurun ve döngünün nedeni ortadan kalkmadan tekrar başlatmayın. Test sırasında 'systemd-run --user --pty /bin/bash' komutu geçici bir birim içinde komut çalıştırmayı sağlar.",
              "en": "Local journald logs are not enough to collect and monitor logs in production; errors from critical services should be reported to email, ntfy, or a monitoring platform. You can see services' resource use with 'systemd-cgtop' or 'systemd-cgls'. If a service keeps restarting, look for the same error in 'journalctl -u service -n 200'; before fixing, stop the service with 'systemctl stop' and do not restart it until the cause of the loop is removed. For testing, 'systemd-run --user --pty /bin/bash' runs commands inside a transient unit."
            }
          }
        ]
      },
      {
        "id": "ansible-basics",
        "icon": "layers",
        "title": {
          "tr": "Ansible'a giriş: ajansız yönetim, envanter ve ilk playbook",
          "en": "Introduction to Ansible: agentless management, inventory, and the first playbook"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Ansible, hedef sunuculara bir ajan kurmadan SSH üzerinden bağlanıp görevleri çalıştıran bir yapılandırma yönetimi aracıdır. Görevler YAML biçimindeki playbook dosyalarında tanımlanır ve modüller idempotent çalışır: örneğin bir paketin kurulu olduğunu garanti eden modül, paket zaten kuruluysa hiçbir şey değiştirmez. Kontrol makinesinde yalnızca 'ansible-core' (veya dağıtımın ansible paketi) ve Python yeterlidir; hedefte SSH erişimi ve Python olmalıdır. Envanter dosyası hangi sunucuların hangi gruplarda olduğunu tanımlar.",
              "en": "Ansible is a configuration management tool that connects to target servers over SSH without installing an agent. Tasks are defined in YAML playbooks and modules are idempotent: for example, the module that ensures a package is installed changes nothing if the package is already present. Only 'ansible-core' (or the distribution's ansible package) and Python are needed on the control machine; targets need SSH access and Python. The inventory file defines which servers belong to which groups."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Kurulum, envanter ve ilk komutlar",
              "en": "Installation, inventory, and first commands"
            },
            "text": "# Install Ansible on the control node (Debian/Ubuntu)\nsudo apt update && sudo apt install -y ansible ansible-lint\n\n# Project layout\nmkdir -p ~/ansible-lab && cd ~/ansible-lab\ncat > inventory.ini <<'EOF'\n[web]\n192.0.2.10 ansible_user=deploy\n192.0.2.11 ansible_user=deploy\n\n[db]\n192.0.2.20 ansible_user=deploy\n\n[all:vars]\nansible_python_interpreter=/usr/bin/python3\nansible_ssh_common_args='-o StrictHostKeyChecking=accept-new'\nEOF\n\n# Test connectivity and facts gathering on all hosts\nansible all -i inventory.ini -m ping\nansible web -i inventory.ini -m setup -a 'filter=ansible_distribution*'\n\n# Ad-hoc package and service commands\nansible web -i inventory.ini -b -m ansible.builtin.apt -a 'name=curl state=present'\nansible web -i inventory.ini -b -m ansible.builtin.service -a 'name=ssh state=started enabled=yes'\n\n# Always test a playbook before applying it for real\n# ansible-playbook -i inventory.ini site.yml --check --diff --limit web",
            "note": {
              "tr": "inventory.ini içindeki IP ve kullanıcı adları örnektir; kendi test sunucularınızı yazın. İlk denemede '--check' ve '--diff' seçenekleri hiçbir değişiklik yapmadan ne değişeceğini gösterir. SSH anahtarıyla parolasız giriş kurulu değilse Ansible her seferinde parola sorar veya başarısız olur.",
              "en": "The IPs and usernames in inventory.ini are examples; use your own test servers. On the first run '--check' and '--diff' show what would change without making changes. If passwordless SSH key login is not set up, Ansible either prompts for a password every time or fails."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Kavram",
                "Anlamı",
                "Örnek"
              ],
              "en": [
                "Concept",
                "Meaning",
                "Example"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Envanter (inventory)",
                  "Yönetilecek sunucuların listesi ve grupları.",
                  "inventory.ini, inventory.yml"
                ],
                [
                  "Playbook",
                  "Bir veya daha fazla oyun (play) içeren YAML dosyası.",
                  "site.yml"
                ],
                [
                  "Task",
                  "Tek bir modül çağrısı ve parametreleri.",
                  "apt: name=nginx state=present"
                ],
                [
                  "Handler",
                  "Yalnız değişiklik olduğunda çalışan görev.",
                  "systemd: daemon_reload=yes"
                ],
                [
                  "Rol (role)",
                  "Görev, değişken, şablon ve handler'ların düzenli paketi.",
                  "roles/webserver/"
                ],
                [
                  "Facts",
                  "Hedef sunucudan toplanan sistem bilgileri.",
                  "ansible_distribution, ansible_memtotal_mb"
                ]
              ],
              "en": [
                [
                  "Inventory",
                  "List and groups of servers to manage.",
                  "inventory.ini, inventory.yml"
                ],
                [
                  "Playbook",
                  "A YAML file containing one or more plays.",
                  "site.yml"
                ],
                [
                  "Task",
                  "A single module call and its parameters.",
                  "apt: name=nginx state=present"
                ],
                [
                  "Handler",
                  "A task that runs only when something changed.",
                  "systemd: daemon_reload=yes"
                ],
                [
                  "Role",
                  "An organised bundle of tasks, variables, templates, and handlers.",
                  "roles/webserver/"
                ],
                [
                  "Facts",
                  "System information collected from the target.",
                  "ansible_distribution, ansible_memtotal_mb"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "ansible-playbooks",
        "icon": "code",
        "title": {
          "tr": "Playbook yazmak: idempotent görevler, şablonlar, handler'lar ve değişkenler",
          "en": "Writing playbooks: idempotent tasks, templates, handlers, and variables"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir playbook, hangi sunucu grubunda (hosts), hangi kullanıcı ve yetkiyle (become) çalışacağını ve hangi görevleri (tasks) uygulayacağını tanımlar. Görevlerde 'state: present', 'state: started', 'state: absent' gibi idempotent durumlar kullanın; 'shell' veya 'command' modüllerini yalnızca gerçekten gerekli olduğunda ve 'creates'/'removes' ile koruyarak kullanın. Değişkenleri group_vars ve host_vars altında tutun; şablon dosyalarında Jinja2 kullanın. Bir görev değişiklik yaptığında 'notify' ile handler tetikleyin; handler'lar yalnızca değişiklik olduğunda çalışır ve oyun sonunda bir kez çalıştırılır.",
              "en": "A playbook defines which host group it targets (hosts), which user and privilege it uses (become), and which tasks it applies. Use idempotent states such as 'state: present', 'state: started', 'state: absent' in tasks; use the 'shell' or 'command' modules only when truly needed and guard them with 'creates'/'removes'. Keep variables under group_vars and host_vars; use Jinja2 in template files. When a task makes a change, trigger a handler with 'notify'; handlers run only when something changed and run once at the end of the play."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Örnek playbook: kullanıcı, paket, servis ve zamanlayıcı",
              "en": "Example playbook: user, package, service, and timer"
            },
            "text": "---\n# site.yml - configure web servers idempotently\n- name: Configure web servers\n  hosts: web\n  become: true\n  vars:\n    app_user: deploy\n    app_dir: /opt/sampleapp\n\n  tasks:\n    - name: Ensure the application user exists\n      ansible.builtin.user:\n        name: \"{{ app_user }}\"\n        shell: /bin/bash\n        create_home: true\n        state: present\n\n    - name: Install required packages\n      ansible.builtin.apt:\n        name:\n          - nginx\n          - curl\n          - unattended-upgrades\n        state: present\n        update_cache: true\n      notify: Reload nginx\n\n    - name: Deploy the configuration template\n      ansible.builtin.template:\n        src: templates/nginx-site.conf.j2\n        dest: /etc/nginx/sites-available/sampleapp.conf\n        owner: root\n        group: root\n        mode: \"0644\"\n      notify: Reload nginx\n\n    - name: Enable the site configuration\n      ansible.builtin.file:\n        src: /etc/nginx/sites-available/sampleapp.conf\n        dest: /etc/nginx/sites-enabled/sampleapp.conf\n        state: link\n      notify: Reload nginx\n\n    - name: Ensure nginx is running and enabled\n      ansible.builtin.service:\n        name: nginx\n        state: started\n        enabled: true\n\n  handlers:\n    - name: Reload nginx\n      ansible.builtin.service:\n        name: nginx\n        state: reloaded",
            "note": {
              "tr": "Playbook'u çalıştırmadan önce 'ansible-playbook -i inventory.ini site.yml --syntax-check' ve '--check --diff' kullanın. İlk çalıştırmada değişen görevler sarı renkte görünür; ikinci çalıştırmada aynı playbook'u tekrar çalıştırdığınızda 'changed=0' görmelisiniz. Değişiklik görünmeye devam ediyorsa görev idempotent değildir.",
              "en": "Before running the playbook use 'ansible-playbook -i inventory.ini site.yml --syntax-check' and '--check --diff'. On the first run changed tasks appear in yellow; when you run the same playbook a second time you should see 'changed=0'. If changes still appear, the task is not idempotent."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Playbook'ları küçük tutun ve her biri tek bir işi yapsın. Bir playbook'u tüm sunuculara aynı anda uygulamak yerine '--limit' ile önce bir test sunucusunda, ardından 'serial: 1' veya 'serial: 25%' ile kademeli yayın. Hataları gördüğünüzde '--start-at-task' veya '--step' ile adım adım ilerleyin. Uzun süren görevleri arka planda çalıştırmak için 'async' ve 'poll' kullanılabilir; ancak sonuçlarını yine kontrol edin. Playbook'ların çıktısını günlüğe kaydetmek ve her çalıştırmayı bir değişiklik kaydıyla eşleştirmek denetim açısından önemlidir.",
              "en": "Keep playbooks small and single-purpose. Instead of applying a playbook to all servers at once, use '--limit' on one test server first, then roll out gradually with 'serial: 1' or 'serial: 25%'. When you see errors, step through with '--start-at-task' or '--step'. Long-running tasks can use 'async' and 'poll', but still check their results. Logging playbook output and linking each run to a change record is important for auditing."
            }
          }
        ]
      },
      {
        "id": "ansible-roles-and-vault",
        "icon": "key",
        "title": {
          "tr": "Ansible rolleri, değişken düzeni ve Vault ile sır yönetimi",
          "en": "Ansible roles, variable layout, and secret management with Vault"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Rol (role), bir playbook'un içindeki görevleri, değişkenleri, şablonları, dosyaları ve handler'ları standart bir dizin yapısında toplar. 'ansible-galaxy init roles/webserver' komutu boş bir rol iskeleti oluşturur: tasks/main.yml asıl görevler, handlers/main.yml tetikleyiciler, templates/ şablonlar, defaults/main.yml varsayılan değişkenler, vars/main.yml değiştirilmesi zor sabitler, meta/main.yml bağımlılıklar. Roller sayesinde aynı yapılandırmayı farklı projelerde ve sunucu gruplarında yeniden kullanabilirsiniz. Topluluk rollerini kullanmadan önce kaynağını ve son değişiklik tarihini inceleyin.",
              "en": "A role bundles tasks, variables, templates, files, and handlers into a standard directory structure. 'ansible-galaxy init roles/webserver' creates an empty role skeleton: tasks/main.yml holds the tasks, handlers/main.yml triggers, templates/ templates, defaults/main.yml default variables, vars/main.yml hard constants, and meta/main.yml dependencies. Roles let you reuse the same configuration across projects and host groups. Before using community roles inspect their source and last update date."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Rol yapısı ve Vault ile sır şifreleme",
              "en": "Role structure and encrypting secrets with Vault"
            },
            "text": "# Create a role skeleton and show its layout\nansible-galaxy init roles/webserver\nfind roles/webserver -maxdepth 2 -type f | sort\n\n# Encrypt a single secret value for use in a playbook/vars file\nansible-vault encrypt_string 'REPLACE_WITH_STRONG_PASSWORD' --name 'db_password'\n# Paste the resulting !vault | block into group_vars/web.yml\n# Run playbooks with: ansible-playbook ... --ask-vault-pass\n\n# Or store the vault password in a root-only file (never commit it)\nchmod 600 ~/.ansible/vault-pass\nansible-vault create group_vars/web/vault.yml\nansible-vault edit group_vars/web/vault.yml\nansible-playbook -i inventory.ini site.yml --vault-password-file ~/.ansible/vault-pass\n\n# Encrypt a whole file and rekey it later if needed\nansible-vault encrypt secrets.yml\nansible-vault rekey secrets.yml\n\n# Example group_vars/web.yml referencing a vaulted variable\n# db_user: appuser\n# db_password: !vault |\n#   $ANSIBLE_VAULT;1.1;AES256\n#   6333...",
            "note": {
              "tr": "Vault parolasını Git deposuna koymayın; CI/CD sisteminde korumalı bir değişken veya sır yöneticisi kullanın. Şifreli değişkenleri loglarda göstermemek için görevlerde 'no_log: true' ekleyin. Rollerin varsayılan değerlerini defaults/main.yml içine koyun; böylece kullanıcılar yalnızca değiştirmek istedikleri değerleri override edebilir.",
              "en": "Do not put the Vault password in the Git repository; use a protected CI/CD variable or a secret manager. Add 'no_log: true' to tasks to keep secret values out of logs. Put role defaults in defaults/main.yml so users only override the values they need to change."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Değişken önceliği Ansible'da önemlidir: rol varsayılanları (defaults) en düşük önceliklidir; group_vars/host_vars, play vars ve komut satırı değişkenleri giderek daha yüksek önceliğe sahiptir. Bu nedenle ortama özel değerleri group_vars/all veya group_vars/prod gibi dosyalarda tutmak ve sırları Vault ile şifrelemek iyi bir düzendir. Topluluk koleksiyonlarını ('ansible-galaxy collection install community.general') kullanmadan önce sürümü requirements.yml dosyasına sabitleyin. Rolleri test etmek için 'ansible-lint' ve mümkünse Molecule gibi araçlarla bir test kapsayıcısında çalıştırın.",
              "en": "Variable precedence matters in Ansible: role defaults are lowest; group_vars/host_vars, play vars, and command-line variables have progressively higher precedence. Therefore keeping environment-specific values in files such as group_vars/all or group_vars/prod and encrypting secrets with Vault is good practice. Before using community collections ('ansible-galaxy collection install community.general'), pin the version in a requirements.yml file. Test roles with 'ansible-lint' and, where possible, Molecule in a test container."
            }
          }
        ]
      },
      {
        "id": "real-world-recipes",
        "icon": "sparkles",
        "title": {
          "tr": "Gerçek dünya tarifleri: yedekleme, güncelleme ve kullanıcı yönetimi",
          "en": "Real-world recipes: backups, updates, and user management"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Öğrendiklerinizi birleştirmenin en iyi yolu, günlük hayatta gerçekten gereken üç işi otomatikleştirmektir: şifreli yedekleme, güvenlik güncellemeleri ve kullanıcı hesaplarının tutarlı yönetimi. Bu tariflerde her adımı önce test makinesinde çalıştırın; üretimde çalıştırmadan önce anlık görüntü alın ve geri alma planınız olsun. Yedekleme betiği için sitedeki yedekleme rehberindeki restic/borg düzenini kullanabilirsiniz.",
              "en": "The best way to combine what you learned is to automate three tasks you actually need: encrypted backups, security updates, and consistent user management. Run every step on a test machine first; before production take a snapshot and have a rollback plan. For the backup script you can use the restic/borg layout from the site's backup guide."
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "Yedekleme otomasyonu: restic yedeğini çalıştıran betiği /usr/local/sbin/backup.sh olarak yazın, ortam dosyasını 600 izinle koyun ve mybackup.service + mybackup.timer birimlerini etkinleştirin.",
                "en": "Backup automation: write the script that runs the restic backup as /usr/local/sbin/backup.sh, keep the environment file mode 600, and enable the mybackup.service + mybackup.timer units."
              },
              {
                "tr": "Güncelleme otomasyonu: Ansible ile apt/dnf güncellemelerini önce --check ile deneyin, sonra 'serial: 1' ile tek tek sunuculara uygulayın; yeniden başlatma gerekiyorsa bakım penceresinde yapın.",
                "en": "Update automation: test apt/dnf updates with Ansible --check first, then apply them one server at a time with 'serial: 1'; reboot in a maintenance window if required."
              },
              {
                "tr": "Kullanıcı yönetimi: playbook ile departman gruplarına göre kullanıcı ve SSH anahtarı ekleyin; ayrılan kullanıcıları 'state: absent' ve 'remove: true' ile kaldırın (ev dizinini arşivleyerek).",
                "en": "User management: add users and SSH keys per department group with a playbook; remove departing users with 'state: absent' and 'remove: true' (archiving their home directory)."
              },
              {
                "tr": "İzleme: her yedek ve güncelleme çalışmasının sonucunu bir izleme servisine bildirin; başarısızlıkta bildirim gelmezse iş sessizce durmuş olabilir.",
                "en": "Monitoring: report the result of every backup and update run to a monitoring service; if no failure notifications arrive, the job may have silently stopped."
              },
              {
                "tr": "Denetim ve geri alma: tüm betik ve playbook'ları Git'e koyun; değişiklik öncesi anlık görüntü alın ve her değişikliği bir kayda bağlayın.",
                "en": "Audit and rollback: keep all scripts and playbooks in Git; take a snapshot before changes and tie each change to a record."
              }
            ]
          },
          {
            "type": "code",
            "label": {
              "tr": "Ansible ile kademeli güncelleme playbook'u",
              "en": "Rolling update playbook with Ansible"
            },
            "text": "---\n# update.yml - rolling security updates, one host at a time\n- name: Apply security updates in a controlled way\n  hosts: all\n  become: true\n  serial: 1\n  max_fail_percentage: 0\n\n  tasks:\n    - name: Refresh package metadata (Debian/Ubuntu)\n      ansible.builtin.apt:\n        update_cache: true\n        cache_valid_time: 3600\n      when: ansible_os_family == \"Debian\"\n\n    - name: Install security updates only\n      ansible.builtin.apt:\n        upgrade: safe\n        only_upgrade: true\n      when: ansible_os_family == \"Debian\"\n      register: apt_result\n\n    - name: Check whether a reboot is required\n      ansible.builtin.stat:\n        path: /var/run/reboot-required\n      register: reboot_required\n\n    - name: Show reboot status\n      ansible.builtin.debug:\n        msg: \"Reboot required on {{ inventory_hostname }}\"\n      when: reboot_required.stat.exists\n\n    - name: Restart a service only if its package changed\n      ansible.builtin.service:\n        name: nginx\n        state: restarted\n      when: apt_result.changed and inventory_hostname in groups.get('web', [])\n      # In production, gate restarts behind a maintenance window",
            "note": {
              "tr": "Bu playbook 'serial: 1' sayesinde sunucuları tek tek günceller ve bir sunucuda hata olursa yayını durdurur. Gerçek ortamda yeniden başlatmayı otomatik yapmak yerine bakım penceresinde onaylı bir adım olarak planlayın. '--check' çıktısını okuyarak hangi paketlerin güncelleneceğini önceden görün.",
              "en": "With 'serial: 1' this playbook updates servers one at a time and stops the rollout if one fails. In real environments plan reboots as an approved step in a maintenance window rather than doing them automatically. Read the '--check' output to see which packages would be updated beforehand."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: betik hataları, çalışmayan birimler ve Ansible bağlantı sorunları",
          "en": "Troubleshooting: script errors, failing units, and Ansible connection problems"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Otomasyon sorunlarında ilk adım hata mesajını okumak ve hangi katmanda olduğunu bulmaktır: kabuk/betik, systemd birimi, SSH bağlantısı, Ansible görevi veya hedef sistemin kendisi. Aşağıdaki tablo sık görülen belirtileri özetler. Her düzeltmeden sonra aynı adımı tekrar çalıştırıp hatanın gerçekten giderildiğini doğrulayın; tek seferde birden fazla değişkeni değiştirmeyin.",
              "en": "The first step in automation problems is to read the error message and locate the layer: shell/script, systemd unit, SSH connection, Ansible task, or the target system itself. The table below summarizes common symptoms. After each fix rerun the same step to verify the error is really gone; do not change several variables at once."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Olası neden",
                "İlk çözüm"
              ],
              "en": [
                "Symptom",
                "Likely cause",
                "First fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Betik 'unbound variable' ile duruyor",
                  "set -u açık ve değişken atanmamış.",
                  "Değişkene varsayılan verin: ${VAR:-default}; yazım hatasını kontrol edin."
                ],
                [
                  "Betik 'Permission denied' veriyor",
                  "Dosyada çalıştırma izni yok veya yanlış shebang.",
                  "chmod +x betik.sh; dosya biçimini (CRLF) ve shebang satırını kontrol edin."
                ],
                [
                  "Servis 203/EXEC ile düşüyor",
                  "ExecStart yolu yanlış veya dosya çalıştırılamıyor.",
                  "systemctl cat ile yolu doğrulayın; systemd-analyze verify çalıştırın."
                ],
                [
                  "Timer çalışmıyor",
                  "Yanlış OnCalendar, timer etkin değil veya Persistent yok.",
                  "systemd-analyze calendar, systemctl list-timers ve journalctl -u kontrol edin."
                ],
                [
                  "Ansible 'UNREACHABLE'",
                  "SSH anahtarı yok, yanlış kullanıcı/port veya güvenlik duvarı.",
                  "ssh kullanici@sunucu ile elle deneyin; envanterdeki ansible_user/port değerlerini kontrol edin."
                ],
                [
                  "Ansible 'permission denied' (become)",
                  "sudo yetkisi yok veya parola gerekiyor.",
                  "Hedefte sudo yetkisini doğrulayın; --ask-become-pass kullanın veya NOPASSWD sudo yapılandırın."
                ],
                [
                  "Playbook her çalıştırmada 'changed' gösteriyor",
                  "Görev idempotent değil (shell/command kullanılıyor).",
                  "Uygun modüle geçin veya creates/changed_when ile koruyun."
                ],
                [
                  "Vault parolası kabul edilmiyor",
                  "Yanlış vault parola dosyası veya değişken.",
                  "--vault-password-file yolunu kontrol edin; vault parolasını sıfırlamayı denemeyin (dosya kurtarılamaz)."
                ]
              ],
              "en": [
                [
                  "Script stops with 'unbound variable'",
                  "set -u is enabled and the variable is unset.",
                  "Give the variable a default: ${VAR:-default}; check for typos."
                ],
                [
                  "Script says 'Permission denied'",
                  "No execute permission or wrong shebang.",
                  "chmod +x script.sh; check the file format (CRLF) and shebang line."
                ],
                [
                  "Service fails with 203/EXEC",
                  "ExecStart path wrong or file not executable.",
                  "Verify the path with systemctl cat; run systemd-analyze verify."
                ],
                [
                  "Timer does not run",
                  "Wrong OnCalendar, timer not enabled, or no Persistent.",
                  "Check systemd-analyze calendar, systemctl list-timers, and journalctl -u."
                ],
                [
                  "Ansible 'UNREACHABLE'",
                  "No SSH key, wrong user/port, or firewall.",
                  "Test manually with ssh user@server; check ansible_user/port in inventory."
                ],
                [
                  "Ansible 'permission denied' (become)",
                  "No sudo rights or password required.",
                  "Verify sudo on target; use --ask-become-pass or configure NOPASSWD sudo."
                ],
                [
                  "Playbook shows 'changed' on every run",
                  "Task is not idempotent (shell/command used).",
                  "Move to the proper module or guard with creates/changed_when."
                ],
                [
                  "Vault password rejected",
                  "Wrong vault password file or variable.",
                  "Check the --vault-password-file path; do not try to reset the vault password (the file cannot be recovered)."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Otomasyon tanılama komutları",
              "en": "Automation diagnostic commands"
            },
            "text": "# Bash script checks\nbash -n myscript.sh\nshellcheck myscript.sh\nbash -x myscript.sh 2>&1 | head -60\n\n# systemd checks\nsudo systemd-analyze verify /etc/systemd/system/mybackup.service\nsystemctl status mybackup.service --no-pager\njournalctl -u mybackup.service -b -n 80 --no-pager\nsystemd-analyze calendar '*-*-* 03:30:00'\n\n# Ansible checks\nansible all -i inventory.ini -m ping -vvv\nansible-playbook -i inventory.ini site.yml --syntax-check\nansible-playbook -i inventory.ini site.yml --check --diff --limit web\nansible-lint site.yml",
            "note": {
              "tr": "Ansible bağlantı hatalarında '-vvv' seçeneği SSH komutunu ve kimlik doğrulama denemesini ayrıntılı gösterir. Günlüklerde parola veya jeton görürseniz paylaşmadan önce maskeleyin.",
              "en": "For Ansible connection failures the '-vvv' option shows the SSH command and authentication attempt in detail. If you see passwords or tokens in logs, mask them before sharing."
            }
          }
        ]
      },
      {
        "id": "checklist-and-next-steps",
        "icon": "check",
        "title": {
          "tr": "Kontrol listesi ve sonraki adımlar",
          "en": "Checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Tüm betikler set -euo pipefail, tırnaklı değişkenler ve ShellCheck ile doğrulandı.",
                "en": "All scripts use set -euo pipefail, quoted variables, and pass ShellCheck."
              },
              {
                "tr": "Uzun süren betiklerde kilit, geçici dizin ve trap temizliği var; sırlar komut satırında değil.",
                "en": "Long-running scripts have locking, temp directories, and trap cleanup; secrets are not on the command line."
              },
              {
                "tr": "systemd servisleri systemd-analyze verify ve systemd-analyze security ile incelendi; sıkılaştırma ayarları uygulandı.",
                "en": "systemd services were checked with systemd-analyze verify/security; hardening settings applied."
              },
              {
                "tr": "Zamanlayıcılar OnCalendar ifadesi test edilerek etkinleştirildi; Persistent ve günlük izleme var.",
                "en": "Timers were enabled after testing OnCalendar; Persistent and log monitoring are in place."
              },
              {
                "tr": "Ansible envanteri, playbook'ları ve rolleri Git'te; sırlar Vault veya sır yöneticisinde.",
                "en": "Ansible inventory, playbooks, and roles are in Git; secrets are in Vault or a secret manager."
              },
              {
                "tr": "Playbook'lar önce --check --diff ve tek test sunucusunda denendi; kademeli yayın planlandı.",
                "en": "Playbooks were first tested with --check --diff on a single test server; rolling rollout is planned."
              },
              {
                "tr": "Her yedekleme ve güncelleme çalışması izlemeye raporlanıyor; başarısızlıkta bildirim geliyor.",
                "en": "Every backup and update run reports to monitoring; failures trigger notifications."
              },
              {
                "tr": "Değişikliklerden önce anlık görüntü/yedek alınıyor ve geri alma adımları yazılı.",
                "en": "Snapshots/backups are taken before changes and rollback steps are documented."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu rehberdeki araçlar bir arada güçlüdür: küçük işleri Bash ile hızlıca yazın, zamanlanmış ve sürekli işleri systemd'ye emanet edin, birden çok sunucudaki yapılandırmayı Ansible ile idempotent hâle getirin. Sitedeki yedekleme rehberindeki restic/borg düzenini buradaki systemd timer'larıyla, ev sunucusu rehberindeki servisleri Ansible rollerine taşıyarak birleştirebilirsiniz. Bir sonraki adım olarak Ansible ile k3s/Kubernetes kurulumunu veya konteyner yönetimini keşfedebilirsiniz.",
              "en": "The tools in this guide are powerful together: write small tasks quickly in Bash, hand scheduled and long-running jobs to systemd, and make multi-server configuration idempotent with Ansible. Combine the restic/borg layout from the site's backup guide with the systemd timers here, and move services from the home server guide into Ansible roles. As a next step you can explore installing k3s/Kubernetes or managing containers with Ansible."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "page": "article",
                "id": "linux-backup-and-data-recovery",
                "label": {
                  "tr": "Linux'ta Yedekleme ve Veri Kurtarma",
                  "en": "Linux Backup and Data Recovery"
                },
                "text": {
                  "tr": "Restic/borg yedeklerini systemd zamanlayıcılarıyla otomatikleştirin.",
                  "en": "Automate restic/borg backups with systemd timers."
                }
              },
              {
                "page": "article",
                "id": "build-your-own-home-server",
                "label": {
                  "tr": "Kendi Ev Sunucunu Kur",
                  "en": "Build Your Own Home Server"
                },
                "text": {
                  "tr": "Ev sunucusu servislerini Ansible ile yönetilebilir hâle getirin.",
                  "en": "Make home server services manageable with Ansible."
                }
              },
              {
                "page": "article",
                "id": "k3s-kubernetes-gitops-guide",
                "label": {
                  "tr": "k3s ve GitOps ile İleri Kubernetes",
                  "en": "Advanced Kubernetes with k3s and GitOps"
                },
                "text": {
                  "tr": "Konteyner iş yüklerini ileri seviye otomasyonla yönetin.",
                  "en": "Manage container workloads with advanced automation."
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
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak Bash betiklerinin temellerini kapsamlı biçimde anlatır; ikinci video Türkçe olarak sıfırdan Linux shell/Bash betiği yazmayı gösterir. Ek videolarda ise İngilizce Ansible'a başlangıç ve Türkçe systemd servis yönetimi bulunur.",
              "en": "Use the two videos below if you want to follow the steps visually. The first covers Bash scripting basics comprehensively in English; the second shows writing Linux shell/Bash scripts from scratch in Turkish. The extra videos cover Ansible for beginners in English and systemd service management in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "PNhq_4d-5ek",
                "url": "https://www.youtube.com/watch?v=PNhq_4d-5ek",
                "title": {
                  "tr": "Bash Scripting Tutorial for Beginners",
                  "en": "Bash Scripting Tutorial for Beginners"
                },
                "source": {
                  "tr": "TechWorld with Nana (İngilizce)",
                  "en": "TechWorld with Nana (English)"
                },
                "description": {
                  "tr": "Değişkenler, koşullar, döngüler, fonksiyonlar ve betik çalıştırma temellerini kapsamlı biçimde anlatır.",
                  "en": "Covers variables, conditions, loops, functions, and script execution basics in depth."
                }
              },
              {
                "id": "1IG7kRnKa2U",
                "url": "https://www.youtube.com/watch?v=1IG7kRnKa2U",
                "title": {
                  "tr": "09 - Linux Script Nedir ve Nasıl Yazılır? Sıfırdan Linux Shell/Bash Script Eğitimi",
                  "en": "09 - Linux Script Nedir ve Nasıl Yazılır? Sıfırdan Linux Shell/Bash Script Eğitimi"
                },
                "source": {
                  "tr": "Ali Doğan Aydın (Türkçe)",
                  "en": "Ali Doğan Aydın (Turkish)"
                },
                "description": {
                  "tr": "Linux shell/Bash betiğinin ne olduğunu ve sıfırdan nasıl yazılacağını Türkçe olarak gösterir.",
                  "en": "Explains what a Linux shell/Bash script is and how to write one from scratch in Turkish."
                }
              }
            ]
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "CMB5GCexb84",
                "url": "https://www.youtube.com/watch?v=CMB5GCexb84",
                "title": {
                  "tr": "Ansible for Complete Beginners: Creating Your First Playbook",
                  "en": "Ansible for Complete Beginners: Creating Your First Playbook"
                },
                "source": {
                  "tr": "Learn Linux TV (İngilizce)",
                  "en": "Learn Linux TV (English)"
                },
                "description": {
                  "tr": "Ansible envanteri, ilk playbook ve görevlerin nasıl yazılacağını adım adım gösterir.",
                  "en": "Shows Ansible inventory, writing your first playbook, and tasks step by step."
                }
              },
              {
                "id": "kBptk8ozSzk",
                "url": "https://www.youtube.com/watch?v=kBptk8ozSzk",
                "title": {
                  "tr": "Linux Servis Yönetimi | systemd - systemctl | linuxdersleri.net",
                  "en": "Linux Servis Yönetimi | systemd - systemctl | linuxdersleri.net"
                },
                "source": {
                  "tr": "Taylan Bildik (Türkçe)",
                  "en": "Taylan Bildik (Turkish)"
                },
                "description": {
                  "tr": "systemd ve systemctl ile servisleri yönetmeyi, birim dosyalarını ve durum kontrolünü Türkçe anlatır.",
                  "en": "Explains managing services with systemd and systemctl, unit files, and status checks in Turkish."
                }
              }
            ],
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "Bash ve Ansible tarafını pekiştirmek için ilk videoları, systemd birim dosyalarını anlamak için son videoyu izleyin. Tüm örnekleri kendi test sanal makinenizde çalıştırın.",
              "en": "Use the first pair to consolidate Bash and Ansible, and the last video to understand systemd unit files. Run all examples in your own test virtual machine."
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
              "tr": "Bash, systemd, zamanlayıcılar ve Ansible hakkında en güncel ve güvenilir bilgilere ulaşmak için aşağıdaki sekiz kaynağı kullanın. Birim dosyaları ve modül parametreleri için resmî kılavuz sayfaları, betik güvenliği için ShellCheck ve BashGuide, yapılandırma yönetimi için Ansible belgeleri temel başvurularınızdır.",
              "en": "Use the eight resources below for the most current and reliable information on Bash, systemd, timers, and Ansible. Official manual pages for unit files and module parameters, ShellCheck and BashGuide for script safety, and Ansible documentation for configuration management are your primary references."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://mywiki.wooledge.org/BashGuide",
                "external": true,
                "label": "BashGuide (Wooledge)",
                "text": {
                  "tr": "Bash dilinin temelleri, tuzaklar ve doğru betik yazma alışkanlıkları için kapsamlı rehber.",
                  "en": "Comprehensive guide to Bash fundamentals, pitfalls, and good scripting habits."
                }
              },
              {
                "href": "https://www.shellcheck.net/",
                "external": true,
                "label": "ShellCheck",
                "text": {
                  "tr": "Bash betiklerindeki yaygın hataları ve güvenlik sorunlarını bulan statik analiz aracı.",
                  "en": "Static analysis tool that finds common bugs and safety issues in Bash scripts."
                }
              },
              {
                "href": "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html",
                "external": true,
                "label": "systemd.service",
                "text": {
                  "tr": "Servis birimi seçenekleri: Type, ExecStart, Restart ve sıkılaştırma ayarları.",
                  "en": "Service unit options: Type, ExecStart, Restart, and hardening settings."
                }
              },
              {
                "href": "https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html",
                "external": true,
                "label": "systemd.timer",
                "text": {
                  "tr": "OnCalendar, Persistent, RandomizedDelaySec ve timer davranışı belgeleri.",
                  "en": "Documentation for OnCalendar, Persistent, RandomizedDelaySec, and timer behaviour."
                }
              },
              {
                "href": "https://docs.ansible.com/ansible/latest/getting_started/index.html",
                "external": true,
                "label": "Ansible — Getting Started",
                "text": {
                  "tr": "Ansible kurulumu, envanter, ilk playbook ve temel kavramlar.",
                  "en": "Ansible installation, inventory, first playbook, and core concepts."
                }
              },
              {
                "href": "https://docs.ansible.com/ansible/latest/playbook_guide/index.html",
                "external": true,
                "label": "Ansible — Playbook Guide",
                "text": {
                  "tr": "Playbook yazımı, roller, handler'lar, değişkenler ve döngüler.",
                  "en": "Writing playbooks, roles, handlers, variables, and loops."
                }
              },
              {
                "href": "https://wiki.archlinux.org/title/Systemd",
                "external": true,
                "label": "Arch Wiki — systemd",
                "text": {
                  "tr": "systemd birimleri, journald, zamanlayıcılar ve pratik sorun giderme notları.",
                  "en": "systemd units, journald, timers, and practical troubleshooting notes."
                }
              },
              {
                "href": "https://man7.org/linux/man-pages/man5/crontab.5.html",
                "external": true,
                "label": "crontab(5) man page",
                "text": {
                  "tr": "Geleneksel cron sözdizimi; systemd timer'a geçişte karşılaştırma için kaynak.",
                  "en": "Traditional cron syntax; a reference for comparing when moving to systemd timers."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
