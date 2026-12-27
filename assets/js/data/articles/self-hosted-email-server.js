window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "self-hosted-email-server",
    "category": "network-server",
    "order": 14,
    "icon": "mail",
    "tone": "teal",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 51,
    "level": {
      "tr": "İleri",
      "en": "Advanced"
    },
    "title": {
      "tr": "Kendi E-posta Sunucunuzu Kurun: Postfix, Dovecot, DNS, DKIM/DMARC ve Spam Koruması",
      "en": "Run Your Own Email Server: Postfix, Dovecot, DNS, DKIM/DMARC, and Spam Protection"
    },
    "summary": {
      "tr": "Kolaydan zora bir e-posta sunucusu rehberi: barındırma gerçekleri ve itibar yönetimi, VPS ve alan adı hazırlığı, DNS (A/MX/SPF/DKIM/DMARC) kayıtları, sunucu sıkılaştırma, Postfix ile SMTP, Dovecot ile IMAP/LMTP ve kullanıcılar, Let's Encrypt TLS, Rspamd ile DKIM ve spam filtresi, webmail, gelen kutusuna düşme, kuyruk yönetimi, yedekleme, sorun giderme ve kontrol listesi.",
      "en": "A complete email server guide from beginner to expert: hosting realities and reputation management, VPS and domain preparation, DNS (A/MX/SPF/DKIM/DMARC) records, server hardening, SMTP with Postfix, IMAP/LMTP and users with Dovecot, Let's Encrypt TLS, DKIM signing and spam filtering with Rspamd, webmail, inbox deliverability, queue management, backups, troubleshooting, and a pre-launch checklist."
    },
    "highlights": {
      "tr": [
        "Kendi e-posta sunucunuzu kurmadan önce bilmeniz gereken itibar, port 25 ve barındırma gerçekleri",
        "Postfix, Dovecot ve Rspamd için çalışan yapılandırma dosyaları ve İngilizce yorumlu komutlar",
        "SPF, DKIM, DMARC, PTR, MTA-STS ve TLS-RPT kayıtlarının doğru kurulumu ve doğrulanması",
        "Kuyruk yönetimi, yedekleme, güvenlik, sorun giderme ve yayın öncesi ayrıntılı kontrol listesi"
      ],
      "en": [
        "Reputation, port 25, and hosting realities you must know before running your own email server",
        "Working configuration files and English-commented commands for Postfix, Dovecot, and Rspamd",
        "Correct setup and verification of SPF, DKIM, DMARC, PTR, MTA-STS, and TLS-RPT records",
        "Queue management, backups, security, troubleshooting, and a detailed pre-launch checklist"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "E-posta",
        "Postfix",
        "Dovecot",
        "Rspamd",
        "DKIM",
        "DMARC",
        "Sunucu",
        "İleri Seviye"
      ],
      "en": [
        "Linux",
        "Email",
        "Postfix",
        "Dovecot",
        "Rspamd",
        "DKIM",
        "DMARC",
        "Server",
        "Advanced"
      ]
    },
    "sections": [
      {
        "id": "reality-check",
        "icon": "mail",
        "title": {
          "tr": "Başlamadan önce: kendi e-posta sunucunuzu kurmak gerçekten mantıklı mı?",
          "en": "Before you start: is running your own email server really a good idea?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "E-posta, açık standartlara dayanan en eski internet hizmetlerinden biridir; bu yüzden kendi sunucunuzu kurmak teknik olarak mümkündür. Ancak işin zor kısmı Postfix ve Dovecot'u ayağa kaldırmak değil, gelen kutusuna düşmek ve orada kalmaktır. Gmail, Outlook ve diğer büyük sağlayıcılar gönderen IP'nin itibarına, PTR kaydına, SPF/DKIM/DMARC uyumuna ve şikâyet oranına bakar. Yeni bir VPS IP'si genellikle sıfır itibarla başlar; yavaş ısıtma ve temiz yapılandırma gerekir.",
              "en": "Email is one of the oldest internet services built on open standards, so running your own server is technically possible. But the hard part is not getting Postfix and Dovecot running; it is landing in the inbox and staying there. Gmail, Outlook, and other large providers look at the sending IP's reputation, PTR record, SPF/DKIM/DMARC alignment, and complaint rate. A fresh VPS IP usually starts with zero reputation; slow warming and clean configuration are required."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "İkinci gerçek: birçok ev bağlantısı ve bazı ucuz VPS sağlayıcıları 25 numaralı porta giden trafiği engeller. Giden e-posta için 25/tcp'nin açık olması zorunludur; sağlayıcınızla önceden görüşün veya port 25'e izin veren bir VPS seçin. Ayrıca e-posta sunucusu 7/24 bakım ister: güvenlik güncellemeleri, kara liste takibi, sertifika yenileme, disk alanı, yedekler ve kullanıcı destekleri. Yalnızca birkaç kişisel adres için uğraşmaya değmez; kurumsal kontrol, gizlilik veya öğrenme amacı varsa mantıklıdır. İsterseniz Mailcow gibi paketli çözümlerle başlangıç yapabilirsiniz; bu rehber elle kurulumu ve her katmanın mantığını öğretir.",
              "en": "The second reality: many home connections and some cheap VPS providers block traffic to port 25. Outbound email requires 25/tcp to be open; talk to your provider in advance or choose a VPS that allows it. An email server also needs 24/7 care: security updates, blocklist monitoring, certificate renewal, disk space, backups, and user support. For just a few personal addresses it is rarely worth the effort; it makes sense for organizational control, privacy, or learning. You can start with packaged solutions such as Mailcow if you prefer; this guide teaches the manual setup and the logic of every layer."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Seçenek",
                "Kurulum",
                "Kontrol / Gizlilik",
                "Bakım yükü"
              ],
              "en": [
                "Option",
                "Setup",
                "Control / Privacy",
                "Maintenance effort"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Elle Postfix + Dovecot",
                  "Yüksek; her bileşeni siz anlarsınız.",
                  "Tam kontrol, veri sizde.",
                  "Yüksek: güncelleme, itibar, spam, kuyruk."
                ],
                [
                  "Mailcow (Docker)",
                  "Orta; resmî kurulum betiği ve arayüz.",
                  "Tam kontrol, veri sizde.",
                  "Orta: konteyner güncellemeleri ve yedekler."
                ],
                [
                  "iRedMail",
                  "Orta; otomatik kurulum.",
                  "Tam kontrol, veri sizde.",
                  "Orta-yüksek."
                ],
                [
                  "Yönetilen e-posta",
                  "Düşük; birkaç ayar.",
                  "Veri sağlayıcıda.",
                  "Düşük."
                ]
              ],
              "en": [
                [
                  "Manual Postfix + Dovecot",
                  "High; you understand every component.",
                  "Full control, data stays with you.",
                  "High: updates, reputation, spam, queue."
                ],
                [
                  "Mailcow (Docker)",
                  "Medium; official installer and web UI.",
                  "Full control, data stays with you.",
                  "Medium: container updates and backups."
                ],
                [
                  "iRedMail",
                  "Medium; automated installer.",
                  "Full control, data stays with you.",
                  "Medium-high."
                ],
                [
                  "Managed email",
                  "Low; a few settings.",
                  "Data at the provider.",
                  "Low."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Alan adı, temiz IP ve sabır olmadan başlamayın",
              "en": "Do not start without a domain, a clean IP, and patience"
            },
            "text": {
              "tr": "Kendi e-posta sunucunuz için kendi alan adınız, PTR kaydı ayarlanabilen bir IP ve temiz bir itibar gerekir. Dinamik ev IP'si, CGNAT veya 25 portu kapalı bir VPS ile başlamak saatler kaybettirir. Ayrıca yeni IP'den ilk gün yüzlerce e-posta göndermeyin; ısınma sürecine saygı gösterin.",
              "en": "Your own email server needs your own domain, an IP where you can set the PTR record, and a clean reputation. Starting with a dynamic home IP, CGNAT, or a VPS with port 25 blocked wastes hours. Also do not send hundreds of emails from a fresh IP on day one; respect the warm-up process."
            }
          }
        ]
      },
      {
        "id": "architecture-and-prerequisites",
        "icon": "globe",
        "title": {
          "tr": "Mimari ve ön koşullar: VPS, alan adı, PTR ve portlar",
          "en": "Architecture and prerequisites: VPS, domain, PTR, and ports"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Hedef mimariyi netleştirelim: Postfix gelen ve giden SMTP trafiğini yönetir, Dovecot kullanıcı posta kutularını (IMAP/POP3) sunar ve Postfix'ten gelen postayı LMTP ile teslim eder, Rspamd ise spam kontrolü ve DKIM imzalama yapar. Kullanıcı hesapları sanal (virtual) olarak tutulur; her kullanıcının posta kutusu /var/vmail altında ayrı bir dizindedir. Sertifikalar Let's Encrypt'ten alınır, DNS kayıtları alan adı sağlayıcınızda yönetilir.",
              "en": "Let us clarify the target architecture: Postfix handles inbound and outbound SMTP, Dovecot serves user mailboxes (IMAP/POP3) and delivers mail from Postfix over LMTP, while Rspamd performs spam checks and DKIM signing. User accounts are virtual; each user's mailbox is a separate directory under /var/vmail. Certificates come from Let's Encrypt and DNS records are managed at your domain provider."
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "Alan adınızı seçin ve bir VPS kiralayın: 1-2 vCPU, 2 GB RAM, 40 GB SSD başlangıç için yeterlidir; IPv4 ve tercihen IPv6 olsun.",
                "en": "Choose your domain and rent a VPS: 1-2 vCPU, 2 GB RAM, 40 GB SSD is enough to start; include IPv4 and preferably IPv6."
              },
              {
                "tr": "VPS sağlayıcısının paneline IP adresiniz için PTR (reverse DNS) kaydını mail.alanadiniz.com olarak ayarlayın.",
                "en": "In the VPS provider's panel, set the PTR (reverse DNS) record for your IP to mail.yourdomain.com."
              },
              {
                "tr": "Alan adı DNS panelinde mail.alanadiniz.com için A (ve varsa AAAA) kaydını VPS IP'sine yönlendirin.",
                "en": "In your domain DNS panel, point the A (and AAAA if used) record for mail.yourdomain.com to the VPS IP."
              },
              {
                "tr": "MX kaydını mail.alanadiniz.com'a, öncelik 10 olacak şekilde ekleyin.",
                "en": "Add an MX record for mail.yourdomain.com with priority 10."
              },
              {
                "tr": "Sunucuda hostname'i mail.alanadiniz.com yapın ve /etc/hosts dosyasına FQDN ile IP'yi yazın.",
                "en": "Set the hostname on the server to mail.yourdomain.com and add the FQDN and IP to /etc/hosts."
              },
              {
                "tr": "Port 25'in dışarıdan erişilebilir olduğunu başka bir makineden doğrulayın; değilse sağlayıcıya destek talebi açın.",
                "en": "Verify from another machine that port 25 is reachable from outside; if not, open a support ticket with your provider."
              },
              {
                "tr": "IP'nin kara listelerde olmadığını kontrol edin; yeni IP'de temiz itibar için ısınma planı yapın.",
                "en": "Check that the IP is not on blocklists; plan IP warming for a clean reputation."
              }
            ]
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Kayıt / Ayar",
                "Değer",
                "Not"
              ],
              "en": [
                "Record / Setting",
                "Value",
                "Note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "A",
                  "mail.example.com → 203.0.113.10",
                  "Posta sunucusunun IPv4 adresi."
                ],
                [
                  "AAAA",
                  "mail.example.com → 2001:db8::10",
                  "IPv6 kullanıyorsanız; yoksa eklemeyin veya dikkatli test edin."
                ],
                [
                  "MX",
                  "example.com → mail.example.com (öncelik 10)",
                  "Gelen posta bu sunucuya yönlenir."
                ],
                [
                  "PTR",
                  "203.0.113.10 → mail.example.com",
                  "VPS panelinden ayarlanır; SPF ve itibar için önemlidir."
                ],
                [
                  "SPF (TXT)",
                  "v=spf1 mx -all",
                  "Yalnızca MX'teki sunucu gönderim yapabilir; ek gönderenler varsa include ekleyin."
                ],
                [
                  "DKIM (TXT)",
                  "mail._domainkey.example.com → v=DKIM1; k=rsa; p=...",
                  "Rspamd anahtar ürettikten sonra eklenecek."
                ],
                [
                  "DMARC (TXT)",
                  "_dmarc.example.com → v=DMARC1; p=none; rua=...",
                  "Önce p=none ile rapor toplayıp sonra sıkılaştırın."
                ],
                [
                  "CAA",
                  "example.com → 0 issue \"letsencrypt.org\"",
                  "Sertifika veren kuruluşu sınırlar."
                ]
              ],
              "en": [
                [
                  "A",
                  "mail.example.com → 203.0.113.10",
                  "IPv4 address of the mail server."
                ],
                [
                  "AAAA",
                  "mail.example.com → 2001:db8::10",
                  "Only if you use IPv6; otherwise omit or test carefully."
                ],
                [
                  "MX",
                  "example.com → mail.example.com (priority 10)",
                  "Inbound mail is routed to this server."
                ],
                [
                  "PTR",
                  "203.0.113.10 → mail.example.com",
                  "Set in the VPS panel; important for SPF and reputation."
                ],
                [
                  "SPF (TXT)",
                  "v=spf1 mx -all",
                  "Only the MX host may send; add include entries for other senders."
                ],
                [
                  "DKIM (TXT)",
                  "mail._domainkey.example.com → v=DKIM1; k=rsa; p=...",
                  "Added after Rspamd generates the key."
                ],
                [
                  "DMARC (TXT)",
                  "_dmarc.example.com → v=DMARC1; p=none; rua=...",
                  "Collect reports with p=none first, then tighten."
                ],
                [
                  "CAA",
                  "example.com → 0 issue \"letsencrypt.org\"",
                  "Restricts which CA can issue certificates."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sunucu ve DNS ön kontrolleri",
              "en": "Server and DNS pre-flight checks"
            },
            "text": "# Set the hostname and verify the kernel sees it\nsudo hostnamectl set-hostname mail.example.com\nhostnamectl --static\ncat /etc/hostname\n\n# Debian/Ubuntu: make sure the FQDN resolves to the public IP in /etc/hosts\n# 203.0.113.10 mail.example.com mail\nsudo tee -a /etc/hosts <<'EOF'\n203.0.113.10 mail.example.com mail\nEOF\n\n# Check time synchronization (TLS and SPF/DKIM need accurate time)\ntimedatectl status\n\n# From your workstation: verify DNS, MX, PTR, and port 25 reachability\ndig +short A mail.example.com\ndig +short MX example.com\ndig +short -x 203.0.113.10\nnc -zv mail.example.com 25\n\n# Check whether the IP appears on major DNS blocklists (example service)\ncurl -s \"https://api.blocklist.de/api.php?ip=203.0.113.10\" || true",
            "note": {
              "tr": "Örneklerdeki example.com ve 203.0.113.10 değerlerini kendi alan adınız ve IP'nizle değiştirin. DNS kayıtlarının yayılması birkaç dakika ile birkaç saat sürebilir; TTL değerini geçiş öncesinde düşük tutmak yararlıdır.",
              "en": "Replace example.com and 203.0.113.10 in the examples with your own domain and IP. DNS propagation can take minutes to hours; keeping the TTL low before migration helps."
            }
          }
        ]
      },
      {
        "id": "dns-records",
        "icon": "network",
        "title": {
          "tr": "DNS kayıtları: MX, SPF, DKIM, DMARC ve zone dosyası örneği",
          "en": "DNS records: MX, SPF, DKIM, DMARC, and an example zone file"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "E-posta teslimi neredeyse tamamen DNS'e bağlıdır. MX kaydı gelen postanın hangi sunucuya gideceğini söyler. SPF, alan adınız adına hangi sunucuların posta gönderebileceğini listeler. DKIM, giden postayı özel anahtarla imzalar ve alıcı sunucu açık anahtarla doğrular. DMARC ise SPF ve DKIM sonuçlarına göre doğrulama başarısız olduğunda ne yapılacağını (hiçbir şey, karantina veya reddetme) ve raporların nereye gideceğini tanımlar. Bu dördü birlikte çalışmadığında e-postalarınız spam'e düşer veya sessizce kaybolur.",
              "en": "Email delivery depends almost entirely on DNS. The MX record tells senders which server receives mail. SPF lists which servers may send mail on behalf of your domain. DKIM signs outbound mail with a private key and the recipient verifies it with the public key. DMARC defines what happens when SPF and DKIM fail (nothing, quarantine, or reject) and where reports go. When these four do not work together, your messages land in spam or disappear silently."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Örnek DNS zone parçası (BIND biçimi)",
              "en": "Example DNS zone snippet (BIND format)"
            },
            "text": "; Replace example.com with your domain and 203.0.113.10 with your IP\n$TTL 3600\n@       IN  SOA ns1.example.com. admin.example.com. (\n            2026122601 ; serial - increase after every change\n            3600       ; refresh\n            900        ; retry\n            1209600    ; expire\n            300 )      ; minimum TTL\n\n@       IN  NS      ns1.example.com.\n@       IN  NS      ns2.example.com.\n@       IN  A       203.0.113.10\nmail    IN  A       203.0.113.10\n\n; Optional IPv6 record (only add if IPv6 works end-to-end)\n; mail  IN  AAAA    2001:db8::10\n\n@       IN  MX      10 mail.example.com.\n\n; SPF: only the hosts in the MX record may send for this domain\n@       IN  TXT     \"v=spf1 mx -all\"\n\n; DKIM public key (generated later by rspamadm dkim_keygen)\nmail._domainkey IN TXT \"v=DKIM1; k=rsa; p=REPLACE_WITH_PUBLIC_KEY\"\n\n; DMARC: start with monitoring, then move to quarantine and reject\n_dmarc  IN  TXT     \"v=DMARC1; p=none; rua=mailto:dmarc@example.com; ruf=mailto:dmarc@example.com; fo=1; adkim=s; aspf=s\"\n\n; Optional TLS reporting and MTA-STS\n_smtp._tls IN TXT   \"v=TLSRPTv1; rua=mailto:tlsrpt@example.com\"\n\n; Restrict certificate issuance to Let's Encrypt\n@       IN  CAA     0 issue \"letsencrypt.org\"\n\n; Common aliases (forward to the real mailbox)\npostmaster IN CNAME example.com.\n",
            "note": {
              "tr": "Cloudflare gibi panellerde kayıt adları alan adına göre otomatik tamamlanır (mail, _dmarc, mail._domainkey). Posta trafiği için turuncu bulut (proxy) kapalı olmalıdır. Zone dosyasını sağlayıcınızın arayüzünden de girebilirsiniz; biçim farklıdır ama değerler aynıdır.",
              "en": "In panels such as Cloudflare, record names are completed relative to the domain (mail, _dmarc, mail._domainkey). The orange cloud (proxy) must be off for mail traffic. You can enter the same values through your provider's UI; the format differs but the values are the same."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "SPF'te 10 DNS sorgu sınırı vardır; include, a, mx, ptr ve exists mekanizmaları bu sınıra dâhildir. Gereksiz include eklemek veya birden fazla SPF kaydı bırakmak doğrulamayı bozar. Geçiş döneminde ~all (softfail) kullanılabilir ama yayına çıktıktan sonra -all (hardfail) ile yalnızca yetkili sunucuları bırakmak daha güvenlidir. DMARC'ı doğrudan p=reject ile başlatmayın; önce p=none ile raporları toplayın, alan adınızı kullanan meşru gönderenleri (fatura servisi, pazarlama aracı, form bildirimleri) tespit edip SPF/DKIM'e ekleyin, ardından p=quarantine ve p=reject aşamalarına geçin.",
              "en": "SPF has a 10-DNS-lookup limit; include, a, mx, ptr, and exists mechanisms count toward it. Unnecessary includes or multiple SPF records break validation. Using ~all (softfail) during migration is fine, but after launch -all (hardfail) is safer because it leaves only authorized servers. Do not start DMARC with p=reject; collect reports with p=none first, find legitimate senders using your domain (billing service, marketing tool, form notifications), add them to SPF/DKIM, then move to p=quarantine and p=reject."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "SPF ve DMARC'ta en sık yapılan hatalar",
              "en": "The most common SPF and DMARC mistakes"
            },
            "text": {
              "tr": "Aynı alan adında iki farklı SPF TXT kaydı bırakmak, +all kullanmak, DMARC'ı rapor adresi olmadan hemen reject yapmak ve Cloudflare'de mail kaydının proxied açık kalması en sık görülen hatalardır. Her değişiklikten sonra dig ile TXT kayıtlarını doğrulayın ve eski kayıtları temizleyin.",
              "en": "Leaving two different SPF TXT records on the same domain, using +all, jumping straight to DMARC reject without a reporting address, and leaving the mail record proxied in Cloudflare are the most common mistakes. After every change verify TXT records with dig and clean up old records."
            }
          }
        ]
      },
      {
        "id": "server-hardening",
        "icon": "shield-check",
        "title": {
          "tr": "Sunucuyu hazırlamak: işletim sistemi, SSH, güvenlik duvarı ve güncellemeler",
          "en": "Preparing the server: operating system, SSH, firewall, and updates"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Debian 12/13 veya Ubuntu 24.04 LTS gibi güncel destekli bir sürüm kullanın. İlk iş olarak root ile parola girişini kapatıp SSH anahtarıyla girişe geçin, güncellemeleri yükleyin ve yalnızca gerekli portları açın. E-posta sunucusu internete açık bir servistir; SSH'ta parola doğrulaması ve root girişi açık bırakmak gereksiz risktir. Ayrıca zaman dilimini UTC yapmak, günlüklerde ve kuyruk yönetiminde karışıklığı önler.",
              "en": "Use a current supported release such as Debian 12/13 or Ubuntu 24.04 LTS. The first job is to disable root and password SSH login in favour of SSH keys, install updates, and open only the required ports. An email server is an internet-facing service; leaving password authentication and root login enabled on SSH is unnecessary risk. Setting the timezone to UTC also avoids confusion in logs and queue management."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Temel sunucu sıkılaştırma ve portlar",
              "en": "Basic server hardening and ports"
            },
            "text": "# Update the system first\nsudo apt update && sudo apt full-upgrade -y\n\n# Create a sudo user for administration (run from root only once)\nadduser deploy\nusermod -aG sudo deploy\nrsync --archive --chown=deploy:deploy ~/.ssh /home/deploy/\n\n# On your workstation: copy your public key, then test login BEFORE disabling passwords\nssh-copy-id deploy@203.0.113.10\nssh deploy@203.0.113.10\n\n# Harden SSH: key-only login, no root login (test in a second terminal!)\nsudo tee /etc/ssh/sshd_config.d/99-hardening.conf <<'EOF'\nPermitRootLogin no\nPasswordAuthentication no\nKbdInteractiveAuthentication no\nPubkeyAuthentication yes\nMaxAuthTries 3\nAllowUsers deploy\nEOF\nsudo sshd -t && sudo systemctl reload ssh\n\n# Firewall: allow SSH and the mail/submission ports only\nsudo apt install -y ufw\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow 22/tcp\nsudo ufw allow 25/tcp\nsudo ufw allow 587/tcp\nsudo ufw allow 465/tcp\nsudo ufw allow 993/tcp\nsudo ufw allow 143/tcp\nsudo ufw allow 80/tcp\nsudo ufw enable\nsudo ufw status numbered\n\n# Automatic security updates and accurate time\nsudo apt install -y unattended-upgrades chrony\nsudo timedatectl set-timezone UTC\nsudo dpkg-reconfigure -plow unattended-upgrades",
            "note": {
              "tr": "SSH ayarlarını değiştirdikten sonra mevcut oturumu kapatmadan ikinci bir terminalde yeni girişi test edin. 25/465/587 giden trafik için de açık olmalıdır; ufw varsayılan olarak giden trafiğe izin verir. 80 portu yalnızca Let's Encrypt doğrulaması ve isteğe bağlı webmail için gereklidir; kullanmıyorsanız kapatın.",
              "en": "After changing SSH settings, test a new login in a second terminal without closing the current session. Outbound traffic on 25/465/587 must also be allowed; ufw allows outgoing traffic by default. Port 80 is needed only for Let's Encrypt validation and optional webmail; close it if unused."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "İsteğe bağlı olarak fail2ban kurup SSH ve posta servislerine başarısız giriş denemelerini sınırlayabilirsiniz. Ancak dikkat: yanlış fail2ban ayarı kendi IP'nizi veya meşru istemcileri engelleyebilir. Önce beyaz liste (ignoreip) tanımlayın, jail ayarlarını günlüklerde gözlemleyerek yapın. E-posta istemcileri sık sık yeniden bağlandığı için IMAP/SMTP jail'lerini agresif yapmayın; önce yalnızca SSH için sshd jail'ini etkinleştirmek iyi bir başlangıçtır.",
              "en": "Optionally install fail2ban to rate-limit failed logins on SSH and mail services. Be careful: a bad fail2ban configuration can block your own IP or legitimate clients. Define ignoreip first and observe the logs before tightening jails. Mail clients reconnect often, so do not make IMAP/SMTP jails aggressive; enabling only the sshd jail is a good start."
            }
          }
        ]
      },
      {
        "id": "postfix",
        "icon": "server",
        "title": {
          "tr": "Postfix: alan adınız için SMTP, sanal posta kutuları ve submission",
          "en": "Postfix: SMTP for your domain, virtual mailboxes, and submission"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Postfix'i kurarken kurulum sihirbazında 'Internet Site' seçin ve sistem posta adı olarak mail.alanadiniz.com yazın. Kurulumdan sonra sanal posta kutusu altyapısını hazırlayın: vmail kullanıcısını 5000 kimliğiyle oluşturun, /var/vmail dizinini yaratın, alan adınızı virtual_mailbox_domains'e ekleyin ve teslimi Dovecot'un LMTP soketine yönlendirin. Bu yapıda Linux sistem kullanıcısı açmanız gerekmez; her e-posta adresi Dovecot tarafından yönetilen sanal bir kullanıcıdır.",
              "en": "When installing Postfix choose 'Internet Site' in the wizard and enter mail.yourdomain.com as the system mail name. After installation prepare the virtual mailbox infrastructure: create the vmail user with ID 5000, create /var/vmail, add your domain to virtual_mailbox_domains, and route delivery to Dovecot's LMTP socket. In this design you do not create Linux system users; every email address is a virtual user managed by Dovecot."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sanal posta kutusu kullanıcısı ve haritaları",
              "en": "Virtual mailbox user and maps"
            },
            "text": "# Install Postfix without starting the interactive wizard\nsudo DEBIAN_FRONTEND=noninteractive apt install -y postfix\n\n# Create the vmail system user with a fixed UID/GID (5000:5000)\nsudo groupadd -g 5000 vmail\nsudo useradd -g vmail -u 5000 -d /var/vmail -m -s /usr/sbin/nologin vmail\n\n# Store the domains, mailboxes, and aliases\nsudo tee /etc/postfix/vmailbox >/dev/null <<'EOF'\nuser@example.com    example.com/user/\nadmin@example.com   example.com/admin/\nEOF\n\nsudo tee /etc/postfix/virtual >/dev/null <<'EOF'\npostmaster@example.com  user@example.com\nabuse@example.com       user@example.com\ndmarc@example.com       user@example.com\nEOF\n\n# Build the indexed map files that Postfix reads\nsudo postmap /etc/postfix/vmailbox\nsudo postmap /etc/postfix/virtual\n\n# Fix permissions on the virtual mail directory\nsudo chown -R vmail:vmail /var/vmail",
            "note": {
              "tr": "vmailbox dosyasındaki adreslerde alan adınızı kullanın. Haritaları değiştirdikten sonra mutlaka postmap çalıştırın ve Postfix'i yeniden yükleyin; aksi hâlde eski .db dosyası kullanılmaya devam eder.",
              "en": "Use your own domain in the addresses in the vmailbox file. After editing the maps always run postmap and reload Postfix; otherwise the old .db file keeps being used."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Postfix ana yapılandırması (/etc/postfix/main.cf)",
              "en": "Postfix main configuration (/etc/postfix/main.cf)"
            },
            "text": "# Hide the exact Postfix version and identify this server\nsmtpd_banner = $myhostname ESMTP\nbiff = no\nappend_dot_mydomain = no\ncompatibility_level = 3.6\n\n# Identity of this mail server\nmyhostname = mail.example.com\nmydomain = example.com\nmyorigin = $mydomain\nmydestination = $myhostname, localhost.$mydomain, localhost\n\n# Listen on all interfaces; disable IPv6 if your AAAA/PTR setup is not ready\ninet_interfaces = all\ninet_protocols = ipv4\n\n# Only localhost is trusted to relay without authentication\nmynetworks = 127.0.0.0/8\n\n# TLS certificates (obtained later with certbot)\nsmtpd_tls_cert_file = /etc/letsencrypt/live/mail.example.com/fullchain.pem\nsmtpd_tls_key_file = /etc/letsencrypt/live/mail.example.com/privkey.pem\nsmtpd_tls_security_level = may\nsmtpd_tls_auth_only = yes\nsmtpd_tls_protocols = >=TLSv1.2\nsmtpd_tls_mandatory_protocols = >=TLSv1.2\nsmtpd_tls_mandatory_ciphers = high\nsmtpd_tls_loglevel = 1\nsmtpd_tls_received_header = yes\nsmtp_tls_security_level = may\nsmtp_tls_loglevel = 1\n\n# SASL authentication is delegated to Dovecot\nsmtpd_sasl_type = dovecot\nsmtpd_sasl_path = private/auth\nsmtpd_sasl_auth_enable = yes\nsmtpd_sasl_security_options = noanonymous\nsmtpd_sasl_local_domain = $myhostname\nbroken_sasl_auth_clients = yes\n\n# Reject open relay: authenticated users and localhost only\nsmtpd_relay_restrictions = permit_mynetworks, permit_sasl_authenticated, reject_unauth_destination\nsmtpd_recipient_restrictions = permit_sasl_authenticated, reject_unauth_destination\n\n# Virtual mailboxes delivered to Dovecot over LMTP\nvirtual_mailbox_domains = example.com\nvirtual_mailbox_base = /var/vmail\nvirtual_mailbox_maps = hash:/etc/postfix/vmailbox\nvirtual_alias_maps = hash:/etc/postfix/virtual\nvirtual_uid_maps = static:5000\nvirtual_gid_maps = static:5000\nvirtual_transport = lmtp:unix:private/dovecot-lmtp\n\n# Reasonable message size limits\nmessage_size_limit = 52428800\nmailbox_size_limit = 0\n\n# Rspamd milter (enabled after Rspamd is configured)\nsmtpd_milters = inet:127.0.0.1:11332\nnon_smtpd_milters = inet:127.0.0.1:11332\nmilter_protocol = 6\nmilter_default_action = accept",
            "note": {
              "tr": "Yukarıdaki blok main.cf dosyasının tamamı değil, değiştirilecek/eklenecek satırlardır; mevcut satırların üzerine yazmayın. certbot sertifikaları henüz yoksa Postfix başlamayabilir: önce bir sonraki bölümdeki sertifika adımını yapın veya geçici olarak smtpd_tls_security_level = none kullanın.",
              "en": "The block above is not the whole main.cf but the lines to change or add; do not overwrite existing lines. If the certbot certificates do not exist yet, Postfix may fail to start: do the certificate step in the next section first or temporarily set smtpd_tls_security_level = none."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Postfix submission (587) ve SMTPS (465) ayarları (/etc/postfix/master.cf)",
              "en": "Postfix submission (587) and SMTPS (465) settings (/etc/postfix/master.cf)"
            },
            "text": "# Add or uncomment these service definitions (keep existing indentation rules)\nsubmission inet n       -       y       -       -       smtpd\n  -o syslog_name=postfix/submission\n  -o smtpd_tls_security_level=encrypt\n  -o smtpd_sasl_auth_enable=yes\n  -o smtpd_relay_restrictions=permit_sasl_authenticated,reject\n  -o smtpd_recipient_restrictions=permit_sasl_authenticated,reject\n  -o milter_macro_daemon_name=ORIGINATING\n\nsmtps     inet n       -       y       -       -       smtpd\n  -o syslog_name=postfix/smtps\n  -o smtpd_tls_wrappermode=yes\n  -o smtpd_tls_security_level=encrypt\n  -o smtpd_sasl_auth_enable=yes\n  -o smtpd_relay_restrictions=permit_sasl_authenticated,reject\n  -o smtpd_recipient_restrictions=permit_sasl_authenticated,reject\n  -o milter_macro_daemon_name=ORIGINATING\n\n# After editing, validate and reload\nsudo postfix check\nsudo systemctl restart postfix\nsudo systemctl status postfix --no-pager",
            "note": {
              "tr": "587 portu STARTTLS kullanır (istemciler önce düz bağlanıp TLS'e yükseltir); 465 portu ise baştan SMTPS/TLS'tir. Modern istemcilerde 587 + STARTTLS önerilir; 465'i de desteklemek uyumluluk sağlar. Dovecot ve Rspamd hazır olmadan Postfix'i test etmek için auth/milter satırlarını geçici olarak kapatabilirsiniz.",
              "en": "Port 587 uses STARTTLS (clients connect plain and upgrade to TLS); port 465 is SMTPS/TLS from the start. Port 587 with STARTTLS is recommended for modern clients; supporting 465 as well improves compatibility. To test Postfix before Dovecot and Rspamd are ready, temporarily disable the auth/milter lines."
            }
          }
        ]
      },
      {
        "id": "dovecot",
        "icon": "mail",
        "title": {
          "tr": "Dovecot: sanal kullanıcılar, IMAP/POP3, LMTP teslimi ve SASL",
          "en": "Dovecot: virtual users, IMAP/POP3, LMTP delivery, and SASL"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Dovecot, kullanıcıların posta kutularına IMAP veya POP3 ile erişmesini sağlar, Postfix'ten gelen postayı LMTP ile teslim eder ve submission portunda kullanıcı adı/parola doğrulaması için Postfix'e SASL hizmeti verir. Sanal kullanıcılar /etc/dovecot/users dosyasında kullanıcı adı ve şifreli parola olarak tutulur; her kullanıcının posta kutusu /var/vmail/alanadi/kullanici altında Maildir biçiminde saklanır. Şifreler asla düz metin olarak tutulmaz; doveadm pw ile SHA512-CRYPT özeti üretilir.",
              "en": "Dovecot lets users access their mailboxes over IMAP or POP3, delivers mail from Postfix over LMTP, and provides SASL authentication to Postfix on the submission port. Virtual users are stored in /etc/dovecot/users as usernames and hashed passwords; each user's mailbox lives under /var/vmail/domain/user in Maildir format. Passwords are never stored in plain text; generate a SHA512-CRYPT hash with doveadm pw."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Dovecot temel yapılandırması (/etc/dovecot/conf.d/)",
              "en": "Dovecot base configuration (/etc/dovecot/conf.d/)"
            },
            "text": "# Install the required Dovecot modules\nsudo apt install -y dovecot-core dovecot-imapd dovecot-pop3d dovecot-lmtpd\n\n# /etc/dovecot/dovecot.conf\nprotocols = imap pop3 lmtp\n!include conf.d/*.conf\n\n# /etc/dovecot/conf.d/10-mail.conf\nmail_location = maildir:/var/vmail/%d/%n/Maildir\nmail_privileged_group = vmail\nfirst_valid_uid = 5000\nlast_valid_uid = 5000\nmail_uid = vmail\nmail_gid = vmail\n\n# /etc/dovecot/conf.d/10-auth.conf\ndisable_plaintext_auth = yes\nauth_mechanisms = plain login\n!include auth-passwdfile.conf.ext\n\n# /etc/dovecot/conf.d/auth-passwdfile.conf.ext\npassdb {\n  driver = passwd-file\n  args = username_format=%u /etc/dovecot/users\n}\nuserdb {\n  driver = static\n  args = uid=vmail gid=vmail home=/var/vmail/%d/%n\n}",
            "note": {
              "tr": "Dovecot 2.4'te bazı yapılandırma dosyaları ve sözdizimi farklıdır; kurduğunuz sürümü dovecot --version ile kontrol edin ve resmî belgelerdeki sürüm notlarına bakın. Aşağıdaki 10-master.conf bloğu 2.3 ailesi içindir.",
              "en": "Some configuration files and syntax differ in Dovecot 2.4; check your installed version with dovecot --version and consult the version notes in the official documentation. The 10-master.conf block below is for the 2.3 family."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Dovecot servisleri, LMTP ve Postfix için SASL soketi",
              "en": "Dovecot services, LMTP, and the SASL socket for Postfix"
            },
            "text": "# /etc/dovecot/conf.d/10-master.conf (merge with existing file)\nservice imap-login {\n  inet_listener imap {\n    port = 143\n  }\n  inet_listener imaps {\n    port = 993\n    ssl = yes\n  }\n}\nservice pop3-login {\n  inet_listener pop3 {\n    port = 110\n  }\n  inet_listener pop3s {\n    port = 995\n    ssl = yes\n  }\n}\nservice lmtp {\n  unix_listener /var/spool/postfix/private/dovecot-lmtp {\n    mode = 0600\n    user = postfix\n    group = postfix\n  }\n}\nservice auth {\n  # SASL authentication socket used by Postfix submission/smtpd\n  unix_listener /var/spool/postfix/private/auth {\n    mode = 0660\n    user = postfix\n    group = postfix\n  }\n  unix_listener auth-userdb {\n    mode = 0600\n    user = vmail\n  }\n}\nservice auth-worker {\n  user = vmail\n}\n\n# /etc/dovecot/conf.d/10-ssl.conf (certificates from Let's Encrypt)\nssl = required\nssl_cert = </etc/letsencrypt/live/mail.example.com/fullchain.pem\nssl_key = </etc/letsencrypt/live/mail.example.com/privkey.pem\nssl_min_protocol = TLSv1.2",
            "note": {
              "tr": "Soket yolları Postfix'in chroot'u nedeniyle /var/spool/postfix/private/ altındadır; Postfix tarafında private/auth ve private/dovecot-lmtp olarak görünür. Dovecot başlamadan Postfix'teki SASL ve LMTP çalışmaz; her iki servisi birlikte test edin.",
              "en": "The socket paths live under /var/spool/postfix/private/ because of Postfix's chroot; from Postfix they appear as private/auth and private/dovecot-lmtp. SASL and LMTP in Postfix do not work until Dovecot is running; test both services together."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "İlk kullanıcıyı oluşturma ve Dovecot'u doğrulama",
              "en": "Creating the first user and verifying Dovecot"
            },
            "text": "# Generate a hashed password (never store the plain password in the file)\nHASH=$(doveadm pw -s SHA512-CRYPT -p 'REPLACE_WITH_STRONG_PASSWORD')\necho \"$HASH\"\n\n# Add the user: username:hash:uid:gid:gecos:home:shell\nsudo tee /etc/dovecot/users >/dev/null <<EOF\nuser@example.com:${HASH}:5000:5000::/var/vmail/example.com/user::\nEOF\nsudo chown root:dovecot /etc/dovecot/users\nsudo chmod 640 /etc/dovecot/users\n\n# Match the directory ownership and validate the configuration\nsudo mkdir -p /var/vmail/example.com\nsudo chown -R vmail:vmail /var/vmail\nsudo doveconf -n >/dev/null && echo \"Dovecot configuration OK\"\nsudo systemctl restart dovecot dovecot-lmtpd\nsudo systemctl status dovecot --no-pager\n\n# Test authentication and list mailboxes\ndoveadm auth test user@example.com 'REPLACE_WITH_STRONG_PASSWORD'\ndoveadm mailbox list -u user@example.com\n\n# Check that the sockets exist\nls -l /var/spool/postfix/private/auth /var/spool/postfix/private/dovecot-lmtp",
            "note": {
              "tr": "Parola örneğini gerçek güçlü bir parolayla değiştirin ve kabuk geçmişine düz parola yazmamak için doveadm pw -s SHA512-CRYPT komutunu etkileşimli kullanın. Kullanıcı ekledikten sonra Postfix'teki vmailbox haritasına da aynı adresi eklemeyi unutmayın.",
              "en": "Replace the example password with a real strong one, and run doveadm pw -s SHA512-CRYPT interactively so the plain password does not enter shell history. After adding a user, do not forget to add the same address to Postfix's vmailbox map."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Dovecot'ta kullanıcı başına kota, otomatik oluşturulan klasörler (Sent, Drafts, Trash, Junk) ve Sieve filtreleri ayrıca yapılandırılabilir. Kota için 10-quota.conf içinde quota = maildir:User quota ve quota_rule = *:storage=5G gibi kurallar tanımlanır; 20-imap.conf içinde imap_quota eklentisi etkinleştirilir. Sieve için dovecot-pigeonhole paketi ve managesieve servisi gerekir; istemci tarafında filtre kuralı yazmak isteyen kullanıcılar için yararlıdır ama zorunlu değildir.",
              "en": "Dovecot can also be configured with per-user quotas, auto-created folders (Sent, Drafts, Trash, Junk), and Sieve filters. For quotas set rules such as quota = maildir:User quota and quota_rule = *:storage=5G in 10-quota.conf, and enable the imap_quota plugin in 20-imap.conf. Sieve needs the dovecot-pigeonhole package and the managesieve service; it is useful for users who want server-side filter rules but not mandatory."
            }
          }
        ]
      },
      {
        "id": "tls-certificates",
        "icon": "key",
        "title": {
          "tr": "Let's Encrypt ile TLS sertifikaları ve otomatik yenileme",
          "en": "TLS certificates with Let's Encrypt and automatic renewal"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Posta sunucuları arasında şifreleme artık isteğe bağlı değil, beklenen bir standarttır. Let's Encrypt'ten mail.alanadiniz.com için ücretsiz sertifika alın; 80 portu boşsa standalone doğrulama en basitidir, web sunucusu çalışıyorsa webroot yöntemini kullanın. Sertifika yenilendiğinde Postfix ve Dovecot'un yeni dosyaları okuması için bir deploy hook ile servisleri yeniden yükleyin. Aksi hâlde sertifika süresi dolduğunda istemciler bağlantıyı reddeder.",
              "en": "Encryption between mail servers is no longer optional; it is expected. Get a free certificate for mail.yourdomain.com from Let's Encrypt; standalone validation is simplest when port 80 is free, and use the webroot method if a web server is running. When the certificate renews, reload the services through a deploy hook so Postfix and Dovecot read the new files. Otherwise clients reject connections once the certificate expires."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Certbot ile sertifika alma ve yenileme",
              "en": "Obtaining and renewing certificates with Certbot"
            },
            "text": "# Install Certbot (Debian/Ubuntu)\nsudo apt install -y certbot\n\n# Port 80 must be free for standalone validation; stop any web server first\nsudo certbot certonly --standalone   -d mail.example.com   --preferred-challenges http   --deploy-hook \"systemctl reload postfix; systemctl restart dovecot\"\n\n# Verify the certificate files exist and inspect the expiry date\nsudo ls -l /etc/letsencrypt/live/mail.example.com/\nsudo openssl x509 -in /etc/letsencrypt/live/mail.example.com/fullchain.pem -noout -dates -subject\n\n# Test the renewal process without actually renewing\nsudo certbot renew --dry-run\n\n# Check the timer that runs renewal twice a day\nsystemctl list-timers | grep certbot\n\n# Test TLS on IMAP and submission ports from your workstation\nopenssl s_client -connect mail.example.com:993 -servername mail.example.com </dev/null 2>/dev/null | openssl x509 -noout -dates\nopenssl s_client -starttls smtp -connect mail.example.com:587 -servername mail.example.com </dev/null 2>/dev/null | openssl x509 -noout -subject",
            "note": {
              "tr": "Postfix ve Dovecot sertifika dosyalarını okumadan önce sertifikanın gerçekten var olması gerekir. certbot başarısız olursa Let's Encrypt'in aynı alan adı için haftalık deneme sınırlarına dikkat edin; test için --dry-run veya staging ortamını kullanın.",
              "en": "The certificate must exist before Postfix and Dovecot can read the certificate files. If certbot fails, watch Let's Encrypt's weekly rate limits for the same domain; use --dry-run or the staging environment for testing."
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Sertifika sonrası servisleri yeniden başlatın",
              "en": "Reload the services after the certificate"
            },
            "text": {
              "tr": "TLS ayarlarını main.cf ve 10-ssl.conf içine yazdıktan sonra systemctl restart postfix dovecot çalıştırın. Servisler başlamıyorsa journalctl -u postfix veya journalctl -u dovecot çıktısında sertifika dosyası izinlerini ve yollarını kontrol edin; Let's Encrypt dizinine yalnızca root erişebilir, postfix kullanıcısı ise dosyaları okumak için gerekli gruba dâhil olmalıdır.",
              "en": "After adding the TLS settings to main.cf and 10-ssl.conf, run systemctl restart postfix dovecot. If the services fail to start, check certificate file permissions and paths in journalctl -u postfix or journalctl -u dovecot; only root can traverse the Let's Encrypt directory, and the postfix user must belong to the group that can read the files."
            }
          }
        ]
      },
      {
        "id": "dkim-and-dmarc",
        "icon": "shield-check",
        "title": {
          "tr": "DKIM imzalama ve DMARC: Rspamd ile anahtar üretimi ve politikayı sıkılaştırma",
          "en": "DKIM signing and DMARC: generating keys and tightening policy with Rspamd"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Giden postaların DKIM ile imzalanması için Rspamd'i kullanacağız; aynı Rspamd süreci spam filtresini de yapacak, böylece iki ayrı milter çalıştırmaya gerek kalmayacak. Önce Rspamd'i kurun, DKIM anahtarını üretin, local.d/dkim_signing.conf dosyasında alan adınızı ve seçici adını (selector, örnekte mail) tanımlayın, ardından açık anahtarı DNS'teki mail._domainkey kaydına ekleyin. DMARC'ı p=none ile başlatıp raporları okuduktan sonra kademeli olarak sıkılaştırın.",
              "en": "We will use Rspamd to DKIM-sign outbound mail; the same Rspamd process performs spam filtering, so there is no need to run two separate milters. Install Rspamd first, generate the DKIM key, define your domain and selector (selector name mail in the example) in local.d/dkim_signing.conf, then publish the public key in the mail._domainkey DNS record. Start DMARC at p=none, read the reports, and then tighten it step by step."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Rspamd: DKIM anahtarı ve imzalama yapılandırması",
              "en": "Rspamd: DKIM key and signing configuration"
            },
            "text": "# Install Rspamd and its admin tools\nsudo apt install -y rspamd rspamadm\n\n# Generate a 2048-bit DKIM key; keep the private key readable by rspamd only\nsudo mkdir -p /var/lib/rspamd/dkim\nsudo rspamadm dkim_keygen -s mail -d example.com -b 2048   -k /var/lib/rspamd/dkim/example.com.mail.key   > /var/lib/rspamd/dkim/example.com.mail.txt\nsudo chown -R _rspamd:_rspamd /var/lib/rspamd/dkim\nsudo chmod 600 /var/lib/rspamd/dkim/example.com.mail.key\n\n# Show the DNS TXT record to publish (name: mail._domainkey.example.com)\ncat /var/lib/rspamd/dkim/example.com.mail.txt\n\n# /etc/rspamd/local.d/dkim_signing.conf\n# enabled = true;\n# selector = \"mail\";\n# path = \"/var/lib/rspamd/dkim/$domain.$selector.key\";\n# sign_authenticated = true;\n# sign_local = true;\n\n# /etc/rspamd/local.d/options.inc (optional but recommended for a mail server)\n# DNS servers are taken from /etc/resolv.conf by default\n\n# Restart Rspamd and check that the milter port is listening\nsudo systemctl enable --now rspamd\nsudo systemctl restart rspamd\nsudo ss -lntp | grep -E '11332|11333|11334'\nsudo rspamadm configtest",
            "note": {
              "tr": "Anahtar üretimi çıktısındaki p=... değerini DNS TXT kaydına eksiksiz kopyalayın; satır sonlarını ve parantezleri eklemeyin, çoğu DNS paneli değeri tek parça kabul eder. Özel anahtarı yedeklemeyi unutmayın: anahtarı kaybederseniz mevcut DKIM imzaları doğrulanamaz, yeni bir seçici (selector) ile yeni anahtar üretmeniz gerekir.",
              "en": "Copy the p=... value from the key generation output completely into the DNS TXT record; do not add line breaks or parentheses, most DNS panels expect one string. Remember to back up the private key: if you lose it, existing DKIM signatures cannot be verified and you must generate a new key with a new selector."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Postfix'i Rspamd milter'ine bağlama ve DKIM testi",
              "en": "Connecting Postfix to the Rspamd milter and testing DKIM"
            },
            "text": "# Ensure the milter lines are present in /etc/postfix/main.cf\nsudo postconf -e 'smtpd_milters = inet:127.0.0.1:11332'\nsudo postconf -e 'non_smtpd_milters = inet:127.0.0.1:11332'\nsudo postconf -e 'milter_protocol = 6'\nsudo postconf -e 'milter_default_action = accept'\n\n# Validate and restart Postfix\nsudo postfix check\nsudo systemctl restart postfix\n\n# Verify the DNS records again from outside the server\ndig +short TXT mail._domainkey.example.com\ndig +short TXT _dmarc.example.com\ndig +short TXT example.com | grep spf\n\n# Send a test message and inspect the DKIM-Signature header\nsudo apt install -y swaks\nswaks --to you@example.org --from user@example.com   --server 127.0.0.1:587 --auth LOGIN --auth-user user@example.com   --tls --header 'Subject: DKIM test' --body 'Test message from my mail server'\n# Inspect the received message headers in your test mailbox for DKIM-Signature",
            "note": {
              "tr": "Rspamd milter'i çalışmıyorsa Postfix 11332 portuna bağlanamaz ve milter_default_action = accept sayesinde posta yine de iletilir; bu yüzden milterin çalıştığını ss ve journalctl -u rspamd ile doğrulayın. Test mesajını harici bir adrese (Gmail vb.) gönderip ham başlıklarda 'dkim=pass' ve 'spf=pass' sonuçlarını görün.",
              "en": "If the Rspamd milter is down, Postfix cannot connect to port 11332 and, thanks to milter_default_action = accept, mail is still delivered; verify the milter with ss and journalctl -u rspamd. Send the test message to an external address (Gmail, etc.) and check the raw headers for 'dkim=pass' and 'spf=pass'."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "DMARC politikasını sıkılaştırırken raporları gerçekten okuyun: rua adresine gelen XML raporları (veya dmdmarc gibi araçların özetleri) hangi IP'lerin alan adınız adına posta gönderdiğini gösterir. Meşru gönderenlerin SPF ve DKIM imzalarını ekledikten sonra p=none → p=quarantine (pct=25, 50, 100) → p=reject adımlarını izleyin. Kritik iş e-postası için reject aşamasına geçmeden önce en az iki hafta rapor toplamanız önerilir. DMARC'ı tüm alt alan adlarını kapsayacak şekilde sp=reject ile de tanımlayabilirsiniz.",
              "en": "When tightening the DMARC policy actually read the reports: XML reports arriving at the rua address (or summaries from tools such as dmarcian) show which IPs send mail on behalf of your domain. After adding SPF and DKIM for legitimate senders, follow p=none → p=quarantine (pct=25, 50, 100) → p=reject. For critical business email, collect reports for at least two weeks before moving to reject. You can also cover all subdomains with sp=reject."
            }
          }
        ]
      },
      {
        "id": "spam-and-antivirus",
        "icon": "shield-check",
        "title": {
          "tr": "Spam, antivirüs ve ek korumalar: Rspamd, ClamAV, hız sınırı ve Sieve",
          "en": "Spam, antivirus, and extra protections: Rspamd, ClamAV, rate limits, and Sieve"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Rspamd, gelen postaları SPF, DKIM, DMARC, DNS kara listeleri, itibar ve içerik kurallarına göre puanlar; yüksek puanlı iletileri reddeder, şüphelileri Junk klasörüne yönlendirebilir. Varsayılan ayarlar makul bir başlangıçtır; ancak ilk günlerde yanlış pozitifleri görmek için postaları doğrudan reddetmek yerine önce başlıklara Rspamd puanını ekleyip gözlem yapmak daha güvenlidir. Zararlı ekler için isteğe bağlı olarak ClamAV daemon'ı Rspamd'e bağlanabilir; bu ek bellek ve CPU tüketir, küçük VPS'lerde dikkatli olun.",
              "en": "Rspamd scores incoming mail using SPF, DKIM, DMARC, DNS blocklists, reputation, and content rules; it rejects high-score messages and can route suspicious ones to Junk. Default settings are a reasonable start, but in the first days it is safer to add the Rspamd score to headers and observe false positives instead of rejecting outright. For malicious attachments you can optionally connect the ClamAV daemon to Rspamd; this uses extra memory and CPU, so be careful on small VPS instances."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Rspamd: spam eylemleri, ClamAV ve kullanıcı bazlı filtre",
              "en": "Rspamd: spam actions, ClamAV, and per-user filtering"
            },
            "text": "# /etc/rspamd/local.d/actions.conf - tune reject/add-header thresholds\n# reject = 15; add_header = 6; greylist = 4;\n# Important: keep a copy of the defaults; only override values you need.\n\n# Optional: connect ClamAV to Rspamd (install clamav-daemon first)\nsudo apt install -y clamav-daemon\n# /etc/rspamd/local.d/antivirus.conf\n# clamav {\n#   action = \"reject\";\n#   servers = \"127.0.0.1:3310\";\n#   scan_mime_parts = true;\n#   scan_text_mime = false;\n# }\n\n# Enable and test the spam filter\nsudo systemctl restart rspamd\nsudo journalctl -u rspamd -n 50 --no-pager\n\n# Check which rules matched a test message (spam score breakdown)\n# Optionally use the Rspamd web interface on 127.0.0.1:11334 (never expose it publicly)\n# Set a controller password first: rspamadm pw\n# /etc/rspamd/local.d/worker-controller.inc\n# password = \"$2$...\";  # output of rspamadm pw\n\n# Rate-limit outbound mail per user in Postfix (basic protection)\nsudo postconf -e 'smtpd_client_connection_rate_limit = 30'\nsudo postconf -e 'anvil_rate_time_unit = 60s'\nsudo systemctl reload postfix\n\n# Dovecot quota example (add to 10-quota.conf and enable imap_quota)\n# quota = maildir:User quota\n# quota_rule = *:storage=5G\n# quota_rule2 = Trash:storage=+200M",
            "note": {
              "tr": "Rspamd'in web arayüzünü (11334) asla doğrudan internete açmayın; yalnızca SSH tüneliyle erişin: ssh -L 11334:127.0.0.1:11334 deploy@mail.example.com. ClamAV veritabanı ilk güncellemesini indirene kadar başlamayabilir; clamav-freshclam servisinin durumunu kontrol edin.",
              "en": "Never expose the Rspamd web interface (11334) directly to the internet; reach it only through an SSH tunnel: ssh -L 11334:127.0.0.1:11334 deploy@mail.example.com. ClamAV may not start until it downloads its first database update; check the clamav-freshclam service status."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "İstenmeyen postaları kullanıcı tarafında azaltmak için Sieve kuralları, gelen kutusu kurallarını sunucuda çalıştırır. Örneğin belirli bir gönderenden gelen iletileri otomatik olarak bir klasöre taşıyabilir veya konu başlığına göre etiketleyebilirsiniz. Sunucu tarafında kural yazmak, istemci kapalıyken de çalışır ve mobil cihazlarda tutarlı davranış sağlar. Ancak kullanıcılara kural yazma yetkisi verirken yanlış kuralların postaları kaybetmesine yol açabileceğini hatırlatın; önemli postalar için yalnızca taşıma/etiketleme kullanın, silme kuralı yazmayın.",
              "en": "To reduce unwanted mail on the user side, Sieve rules run inbox rules on the server. For example, messages from a specific sender can be moved to a folder automatically or labelled by subject. Server-side rules work even when the client is off and behave consistently across mobile devices. But remind users that wrong rules can lose mail; use move/label actions for important mail and avoid delete rules."
            }
          }
        ]
      },
      {
        "id": "webmail-and-users",
        "icon": "layout-dashboard",
        "title": {
          "tr": "Webmail, istemci ayarları ve kullanıcı yönetimi",
          "en": "Webmail, client settings, and user management"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "E-posta sunucusunu kullanmaya başlamak için mutlaka webmail kurmanız gerekmez; Thunderbird, Evolution, K-9 Mail veya telefonun yerleşik istemcisi IMAP/SMTP ile bağlanabilir. Yine de tarayıcıdan erişim istiyorsanız Roundcube veya SnappyMail gibi açık kaynak webmail'ler Dovecot'unuzla çalışır. Webmail'i aynı sunucuda barındıracaksanız arkasına bir web sunucusu (Caddy veya nginx + PHP-FPM) koyun, HTTPS'i zorunlu kılın ve yönetici paneline erişimi kısıtlayın. Webmail, e-posta parolanızı doğrudan kullanacağı için ayrı bir yönetici hesabı ve güçlü parolalar şarttır.",
              "en": "You do not have to install webmail to start using the mail server; Thunderbird, Evolution, K-9 Mail, or your phone's built-in client can connect over IMAP/SMTP. Still, if you want browser access, open-source webmails such as Roundcube or SnappyMail work with your Dovecot. If you host webmail on the same server, put it behind a web server (Caddy or nginx + PHP-FPM), force HTTPS, and restrict access to admin panels. Webmail uses the email password directly, so a separate admin account and strong passwords are essential."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ayar",
                "Değer",
                "Not"
              ],
              "en": [
                "Setting",
                "Value",
                "Note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Gelen posta (IMAP)",
                  "mail.example.com, port 993, SSL/TLS",
                  "Kullanıcı adı tam e-posta adresi (user@example.com)."
                ],
                [
                  "Giden posta (SMTP)",
                  "mail.example.com, port 587, STARTTLS",
                  "Kimlik doğrulama açık; kullanıcı adı tam e-posta adresi."
                ],
                [
                  "Alternatif SMTP",
                  "mail.example.com, port 465, SSL/TLS",
                  "Bazı istemciler için yedek seçenek."
                ],
                [
                  "POP3 (isteğe bağlı)",
                  "mail.example.com, port 995, SSL/TLS",
                  "Varsayılan olarak kapalı tutun; IMAP tercih edin."
                ],
                [
                  "Webmail",
                  "https://webmail.example.com",
                  "Yalnızca HTTPS; yönetici paneli ayrı erişim."
                ],
                [
                  "Kullanıcı adı biçimi",
                  "user@example.com",
                  "Dovecot username_format=%u ile tam adres beklenir."
                ]
              ],
              "en": [
                [
                  "Incoming mail (IMAP)",
                  "mail.example.com, port 993, SSL/TLS",
                  "Username is the full email address (user@example.com)."
                ],
                [
                  "Outgoing mail (SMTP)",
                  "mail.example.com, port 587, STARTTLS",
                  "Authentication enabled; username is the full email address."
                ],
                [
                  "Alternative SMTP",
                  "mail.example.com, port 465, SSL/TLS",
                  "Fallback option for some clients."
                ],
                [
                  "POP3 (optional)",
                  "mail.example.com, port 995, SSL/TLS",
                  "Keep off by default; prefer IMAP."
                ],
                [
                  "Webmail",
                  "https://webmail.example.com",
                  "HTTPS only; separate admin access."
                ],
                [
                  "Username format",
                  "user@example.com",
                  "Dovecot expects the full address with username_format=%u."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Kullanıcı ekleme, parola değiştirme ve kullanıcı silme",
              "en": "Adding a user, changing a password, and removing a user"
            },
            "text": "# Add a new virtual user (run interactively; no plain password in history)\nHASH=$(doveadm pw -s SHA512-CRYPT -p \"$(read -rs -p 'New password: ' PW; echo \"$PW\")\")\necho \"user2@example.com:${HASH}:5000:5000::/var/vmail/example.com/user2::\" | sudo tee -a /etc/dovecot/users\necho \"user2@example.com    example.com/user2/\" | sudo tee -a /etc/postfix/vmailbox\nsudo postmap /etc/postfix/vmailbox\nsudo systemctl reload postfix\n\n# Create the home directory so LMTP delivery succeeds immediately\nsudo mkdir -p /var/vmail/example.com/user2\nsudo chown -R vmail:vmail /var/vmail/example.com\n\n# Test login and delivery\ndoveadm auth test user2@example.com\nswaks --to user2@example.com --from user@example.com --server 127.0.0.1 --body 'Local delivery test'\nsudo tail -n 20 /var/log/mail.log\n\n# Change a password: edit only the hash in /etc/dovecot/users, then reload Dovecot\nsudo systemctl reload dovecot\n\n# Remove a user: delete the lines from both maps, postmap, and archive the mail directory\n# sudo mv /var/vmail/example.com/user2 /var/vmail/example.com/user2-archived-$(date +%F)\n# sudo postmap /etc/postfix/vmailbox && sudo systemctl reload postfix dovecot",
            "note": {
              "tr": "Kullanıcı adreslerini Postfix vmailbox haritasına eklemeyi unutmayın; yalnızca Dovecot kullanıcısı oluşturmak gelen postanın kullanıcıyı bulamamasına neden olur. Kullanıcı silerken mail dizinini hemen silmeyin, önce arşivleyin; yanlışlıkla silinen hesabı geri almak mümkün olur.",
              "en": "Remember to add user addresses to the Postfix vmailbox map; creating only the Dovecot user means incoming mail cannot find the recipient. When removing a user do not delete the mail directory immediately, archive it first so an accidentally removed account can be restored."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Mevcut bir e-posta sunucusundan taşınıyorsanız imapsync veya dovecot'un kendi araçlarıyla posta kutularını kopyalayabilirsiniz. Taşınma sırasında MX kaydını düşük TTL ile yeni sunucuya yönlendirmek, eski ve yeni sunucular arasında senkronizasyon yapmak ve DNS değişiminden sonra bir süre eski sunucuyu açık tutmak gerekir. Kullanıcıları yeni sunucuya geçiş hakkında önceden bilgilendirin ve istemci ayarlarını güncellemeleri için hazır bir kılavuz paylaşın.",
              "en": "If you are migrating from an existing email server, you can copy mailboxes with imapsync or Dovecot's own tools. During migration, point the MX record to the new server with a low TTL, synchronize between old and new servers, and keep the old server online for a while after the DNS change. Inform users about the migration in advance and share a ready guide for updating their client settings."
            }
          }
        ]
      },
      {
        "id": "deliverability-and-reputation",
        "icon": "star",
        "title": {
          "tr": "Gelen kutusuna düşmek: PTR, itibar, kara listeler ve test araçları",
          "en": "Landing in the inbox: PTR, reputation, blocklists, and test tools"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Teknik olarak her şey doğru olsa bile yeni bir IP'nin itibarı düşüktür. Gmail ve Microsoft gibi sağlayıcılar yeni IP'lerden gelen postaları önce şüpheyle karşılar; bu yüzden ilk haftalarda düşük hacimle başlayıp kademeli olarak artırın. PTR kaydının A kaydıyla ve SMTP banner'ındaki hostname ile aynı olması gerekir. Toplu gönderim yapıyorsanız aynı alan adını kullanan ama farklı içerikli kampanyaları ayrı alt alan adlarına taşımak itibarı korur. Gerçek kullanıcı şikâyetleri itibarı en hızlı bozan etkendir; abonelikten çıkma bağlantıları ve makul gönderim sıklığı şarttır.",
              "en": "Even when everything is technically correct, a new IP has low reputation. Providers such as Gmail and Microsoft treat mail from new IPs with suspicion at first; start with low volume in the first weeks and ramp up gradually. The PTR record must match the A record and the hostname in the SMTP banner. If you send bulk mail, moving campaigns with different content to separate subdomains protects reputation. Real user complaints damage reputation fastest; unsubscribe links and reasonable sending frequency are mandatory."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Kontrol",
                "Komut / Araç",
                "Beklenen sonuç"
              ],
              "en": [
                "Check",
                "Command / Tool",
                "Expected result"
              ]
            },
            "rows": {
              "tr": [
                [
                  "PTR / rDNS",
                  "dig +short -x 203.0.113.10",
                  "mail.example.com"
                ],
                [
                  "SPF",
                  "dig +short TXT example.com",
                  "Tek SPF kaydı, -all ile bitiyor"
                ],
                [
                  "DKIM",
                  "dig +short TXT mail._domainkey.example.com",
                  "v=DKIM1; k=rsa; p=... ve imza doğrulanıyor"
                ],
                [
                  "DMARC",
                  "dig +short TXT _dmarc.example.com",
                  "v=DMARC1; p=none/quarantine/reject; rua=..."
                ],
                [
                  "Port 25 giden",
                  "Başka bir sunucudan nc -zv mail.example.com 25",
                  "Bağlantı açık; sağlayıcı engellemiyor"
                ],
                [
                  "Giden test",
                  "swaks ile Gmail/Outlook adresine gönderim",
                  "Ham başlıklarda spf=pass, dkim=pass, dmarc=pass"
                ],
                [
                  "Kara liste",
                  "Spamhaus, Barracuda, MXToolbox kontrolleri",
                  "IP ve alan adı listelerde değil"
                ],
                [
                  "Puan testi",
                  "mail-tester.com veya learndmarc.com",
                  "Yüksek puan; eksik kayıt yok"
                ]
              ],
              "en": [
                [
                  "PTR / rDNS",
                  "dig +short -x 203.0.113.10",
                  "mail.example.com"
                ],
                [
                  "SPF",
                  "dig +short TXT example.com",
                  "Single SPF record ending with -all"
                ],
                [
                  "DKIM",
                  "dig +short TXT mail._domainkey.example.com",
                  "v=DKIM1; k=rsa; p=... and signature verifies"
                ],
                [
                  "DMARC",
                  "dig +short TXT _dmarc.example.com",
                  "v=DMARC1; p=none/quarantine/reject; rua=..."
                ],
                [
                  "Outbound port 25",
                  "nc -zv mail.example.com 25 from another server",
                  "Connection open; provider is not blocking"
                ],
                [
                  "Outbound test",
                  "Send with swaks to a Gmail/Outlook address",
                  "Raw headers show spf=pass, dkim=pass, dmarc=pass"
                ],
                [
                  "Blocklist",
                  "Spamhaus, Barracuda, MXToolbox checks",
                  "IP and domain are not listed"
                ],
                [
                  "Score test",
                  "mail-tester.com or learndmarc.com",
                  "High score; no missing records"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "İtibar izleme tek seferlik bir iş değildir. Google Postmaster Tools ve Microsoft SNDS gibi ücretsiz paneller alan adınızın itibarını, spam oranını ve teslim hatalarını gösterir. DMARC rapor adresinize gelen raporları düzenli okuyun; beklenmeyen gönderenler varsa SPF/DKIM'e ekleyin veya engelleyin. Kara listeye düşerseniz önce nedeni çözün (spam gönderimi, açık relay, ele geçirilmiş hesap), sonra kaldırma talebi gönderin. MTA-STS ve TLS-RPT gibi ek protokoller teslim güvenilirliğini artırır ama önce temel SPF/DKIM/DMARC'ın kusursuz çalışması gerekir.",
              "en": "Reputation monitoring is not a one-time task. Free dashboards such as Google Postmaster Tools and Microsoft SNDS show your domain's reputation, spam rate, and delivery errors. Read the reports arriving at your DMARC reporting address regularly; add unexpected senders to SPF/DKIM or block them. If you are blocklisted, first fix the cause (spam sending, open relay, compromised account), then request removal. Extra protocols such as MTA-STS and TLS-RPT improve delivery reliability, but first the core SPF/DKIM/DMARC must work flawlessly."
            }
          }
        ]
      },
      {
        "id": "operations-and-backup",
        "icon": "archive",
        "title": {
          "tr": "İşletim: kuyruk yönetimi, günlükler, yedekleme ve olay müdahalesi",
          "en": "Operations: queue management, logs, backups, and incident response"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "E-posta sunucusunda günlük işlerin başında kuyruk kontrolü gelir. postqueue -p komutu bekleyen iletileri listeler; iletinin neden beklemediğini postcat -q ID ile görebilirsiniz. Geçici bir ağ sorunu nedeniyle biriken kuyruğu postqueue -f ile yeniden denemeye zorlayabilirsiniz. Var olan bir iletiyi silmek için postsuper -d ID, tüm ertelenmiş iletileri temizlemek için postsuper -d ALL deferred kullanılır. Kuyrukta görünen alıcı ve gönderen bilgileri hassas olabileceği için bu komutların çıktısını paylaşırken dikkatli olun.",
              "en": "Daily work on an email server starts with watching the queue. postqueue -p lists pending messages; you can see why a message is waiting with postcat -q ID. A queue built up due to a temporary network issue can be retried with postqueue -f. Delete a specific message with postsuper -d ID, or clear all deferred mail with postsuper -d ALL deferred. Queue output can contain sensitive recipient and sender information, so be careful when sharing it."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Kuyruk, günlük ve yedekleme komutları",
              "en": "Queue, log, and backup commands"
            },
            "text": "# Inspect and manage the mail queue\nsudo postqueue -p\nsudo postqueue -f\nsudo postcat -q MESSAGE_ID | head -50\nsudo postsuper -d MESSAGE_ID\nsudo postsuper -d ALL deferred\n\n# Live logs for Postfix, Dovecot, and Rspamd\nsudo journalctl -u postfix@- -f\nsudo journalctl -u dovecot -n 100 --no-pager\nsudo journalctl -u rspamd -n 100 --no-pager\nsudo journalctl -u certbot -n 50 --no-pager\n\n# Quick health checks\nsudo postfix check\nsudo doveconf -n >/dev/null && echo \"Dovecot config OK\"\nsudo postqueue -j | head -c 500\nsudo ss -lntp | grep -E ':(25|465|587|993|143|11332)'\n\n# Encrypted backup of the whole mail service (run from a separate backup host)\n# /usr/local/sbin/backup-mail.sh\n#!/bin/bash\nset -euo pipefail\nexport RESTIC_REPOSITORY=\"sftp:backup@backup.example.net:/srv/restic/mail\"\nexport RESTIC_PASSWORD_FILE=\"/root/.config/restic/password\"\nrestic backup /var/vmail /etc/postfix /etc/dovecot /etc/rspamd /etc/letsencrypt   --exclude '/var/vmail/**/tmp' --tag mail\nrestic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune\nrestic check\n\n# For Maildir consistency, stop Dovecot briefly or use doveadm backup for live mailboxes\n# doveadm backup -u user@example.com ssh://backup@backup.example.net/var/vmail/example.com/user",
            "note": {
              "tr": "Yedekte yalnızca /var/vmail'i değil, /etc/postfix, /etc/dovecot, Rspamd DKIM anahtarlarını ve TLS sertifikalarını da alın; aksi hâlde geri yüklemede kullanıcılar ve ayarlar olmadan posta kutuları işe yaramaz. Yedekleri şifreli ve ayrı bir hedefte tutun; bu konuda sitedeki yedekleme rehberindeki ilkeler geçerlidir.",
              "en": "In backups include not only /var/vmail but also /etc/postfix, /etc/dovecot, the Rspamd DKIM keys, and TLS certificates; otherwise restored mailboxes are useless without users and settings. Keep backups encrypted on a separate target; the principles in the site's backup guide apply here too."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bir hesap ele geçirildiyse veya sunucudan izinsiz toplu posta gönderildiyse hızlı hareket edin: hesabın parolasını değiştirin, aktif oturumları kesin, postfix kuyruğunu ve günlükleri inceleyin, gerekirse giden postayı geçici olarak durdurun. Sunucunun açık relay olmadığından emin olmak için harici bir adresten test yapın. Ayrıca günlük saklama süresini ve erişim yetkilerini KVKK/GDPR gibi gizlilik yükümlülüklerinize göre belirleyin; e-posta içerikleri kişisel veri içerebilir.",
              "en": "If an account is compromised or unauthorized bulk mail leaves the server, act fast: change the account password, terminate active sessions, inspect the Postfix queue and logs, and if needed temporarily pause outbound mail. To confirm the server is not an open relay, test from an external address. Also define log retention and access rights according to your privacy obligations (GDPR/KVKK); email contents can contain personal data."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: posta gitmiyor, gelmiyor veya spam'e düşüyorsa",
          "en": "Troubleshooting: when mail is not sent, not received, or lands in spam"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Posta sorunlarını çözerken her zaman günlüklerden başlayın: /var/log/mail.log veya journalctl -u postfix@- gelen/giden bağlantıyı, kimlik doğrulamayı ve teslim sonucunu gösterir. Aşağıdaki tablo belirtileri ve ilk kontrolleri listeler. DNS değişikliklerinin yayılmasını beklemek gerektiğini unutmayın; hemen sonuç alamamak her zaman sunucu hatası anlamına gelmez.",
              "en": "Always start with logs when solving mail problems: /var/log/mail.log or journalctl -u postfix@- shows the inbound/outbound connection, authentication, and delivery result. The table below lists symptoms and first checks. Remember that DNS changes need time to propagate; not seeing an immediate result does not always mean a server fault."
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
                  "İstemci 587/465'te bağlanamıyor",
                  "Güvenlik duvarı portu kapalı veya servis çalışmıyor.",
                  "ufw status ve ss -lntp ile kontrol edin; postfix servisini yeniden başlatın."
                ],
                [
                  "SASL kimlik doğrulama başarısız",
                  "Dovecot auth soketi yok veya kullanıcı adı biçimi yanlış.",
                  "private/auth soketini, doveadm auth test sonucunu ve tam e-posta adresi kullanımını kontrol edin."
                ],
                [
                  "Posta gelmiyor",
                  "MX/PTR yanlış, port 25 kapalı veya LMTP teslimi başarısız.",
                  "dig MX/PTR, dışarıdan nc -zv :25, /var/log/mail.log ve doveadm mailbox list çıktılarına bakın."
                ],
                [
                  "Posta gitmiyor / kuyrukta bekliyor",
                  "Giden 25 engelli, alıcı sunucu bağlantıyı reddediyor veya kara listedesiniz.",
                  "postqueue -p ve postcat -q ID çıktısını okuyun; sağlayıcınızın 25 portu politikasını kontrol edin."
                ],
                [
                  "Gmail spam'e atıyor",
                  "SPF/DKIM/DMARC eksik veya hizalı değil, PTR yok, içerik şüpheli.",
                  "Ham başlıklarda spf/dkim/dmarc sonuçlarını ve mail-tester puanını kontrol edin."
                ],
                [
                  "DKIM imzası doğrulanmıyor",
                  "DNS TXT kaydı eksik/yanlış veya seçici adı uyuşmuyor.",
                  "dig TXT mail._domainkey.example.com ve rspamd dkim_signing.conf ayarlarını karşılaştırın."
                ],
                [
                  "TLS hatası",
                  "Sertifika süresi dolmuş, yanlış dosya yolu veya izin sorunu.",
                  "openssl s_client ile sertifikayı kontrol edin; certbot renew --dry-run ve servis günlüklerine bakın."
                ],
                [
                  "Açık relay uyarısı",
                  "mynetworks çok geniş veya relay kısıtları yanlış.",
                  "mynetworks değerini 127.0.0.0/8 yapın; harici bir adresten relay testi yapın."
                ]
              ],
              "en": [
                [
                  "Client cannot connect on 587/465",
                  "Firewall port closed or service not running.",
                  "Check ufw status and ss -lntp; restart the postfix service."
                ],
                [
                  "SASL authentication fails",
                  "Dovecot auth socket missing or wrong username format.",
                  "Check the private/auth socket, doveadm auth test output, and use the full email address."
                ],
                [
                  "Mail is not received",
                  "Wrong MX/PTR, port 25 closed, or LMTP delivery failing.",
                  "Check dig MX/PTR, nc -zv :25 from outside, /var/log/mail.log, and doveadm mailbox list."
                ],
                [
                  "Mail is not sent / stuck in queue",
                  "Outbound 25 blocked, recipient server rejecting, or you are blocklisted.",
                  "Read postqueue -p and postcat -q ID; check your provider's port 25 policy."
                ],
                [
                  "Gmail puts it in spam",
                  "SPF/DKIM/DMARC missing or not aligned, no PTR, suspicious content.",
                  "Check spf/dkim/dmarc results in raw headers and the mail-tester score."
                ],
                [
                  "DKIM signature does not verify",
                  "DNS TXT record missing/wrong or selector mismatch.",
                  "Compare dig TXT mail._domainkey.example.com with rspamd dkim_signing.conf."
                ],
                [
                  "TLS error",
                  "Certificate expired, wrong file path, or permission issue.",
                  "Check the certificate with openssl s_client; run certbot renew --dry-run and read service logs."
                ],
                [
                  "Open relay warning",
                  "mynetworks too wide or relay restrictions wrong.",
                  "Set mynetworks to 127.0.0.0/8; test relay from an external address."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "E-posta tanılama komutları",
              "en": "Email diagnostic commands"
            },
            "text": "# Listen on the SMTP submissions and verify banner/TLS locally\nopenssl s_client -starttls smtp -connect 127.0.0.1:587 -servername mail.example.com\n\n# Manual SMTP conversation to an external recipient (look for 250/354/550 responses)\nswaks --to test@example.org --from user@example.com   --server mail.example.com:587 --auth LOGIN --auth-user user@example.com --tls\n\n# Check whether the server is an open relay (must fail with 554 Relay access denied)\n# Run from an external machine without authentication:\n# swaks --to test@example.org --from spoof@example.com --server mail.example.com:25\n\n# Verify DNS and mail-related records\ndig +short MX example.com\ndig +short TXT example.com\ndig +short TXT mail._domainkey.example.com\ndig +short TXT _dmarc.example.com\ndig +short -x 203.0.113.10\n\n# Follow the logs while sending a test message\nsudo journalctl -u postfix@- -f\nsudo journalctl -u dovecot -f",
            "note": {
              "tr": "'Relay access denied' hatası normal bir kullanıcı auth olmadan gönderirken beklenen davranıştır; asıl tehlike bu hatanın alıcı adresini kabul etmeden önce oluşmasıdır. 'Connection timed out' görürseniz büyük olasılıkla giden 25 portu engelli veya hedef sunucu sizi kara listeden reddediyordur.",
              "en": "'Relay access denied' is the expected response when an unauthenticated user tries to send; the real danger is if RCPT TO is accepted before that. If you see 'Connection timed out', outbound port 25 is probably blocked or the destination refuses you because of a blocklist."
            }
          }
        ]
      },
      {
        "id": "checklist-and-next-steps",
        "icon": "check",
        "title": {
          "tr": "Yayın öncesi kontrol listesi ve sonraki adımlar",
          "en": "Pre-launch checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Alan adı, MX, A/AAAA, PTR ve CAA kayıtları doğru; DNS yayılmış durumda.",
                "en": "Domain, MX, A/AAAA, PTR, and CAA records are correct; DNS has propagated."
              },
              {
                "tr": "SPF kaydı tek ve doğru; DKIM açık anahtarı yayınlandı; DMARC en az p=none ile aktif.",
                "en": "There is a single correct SPF record; the DKIM public key is published; DMARC is active at least with p=none."
              },
              {
                "tr": "Sunucu güncel; SSH anahtar tabanlı, root girişi kapalı, güvenlik duvarı yalnızca gerekli portları açıyor.",
                "en": "The server is updated; SSH is key-based with root login disabled, and the firewall allows only required ports."
              },
              {
                "tr": "Postfix açık relay değil; test dışından 'Relay access denied' alınıyor.",
                "en": "Postfix is not an open relay; an external test returns 'Relay access denied'."
              },
              {
                "tr": "Dovecot IMAP/POP3/LMTP/SASL çalışıyor; kullanıcı oluşturma ve parola değiştirme test edildi.",
                "en": "Dovecot IMAP/POP3/LMTP/SASL is working; user creation and password change were tested."
              },
              {
                "tr": "Let's Encrypt sertifikası alındı, yenileme zamanlayıcısı çalışıyor ve servisler yeni sertifikayı alıyor.",
                "en": "The Let's Encrypt certificate is issued, renewal timer works, and services pick up the new certificate."
              },
              {
                "tr": "Rspamd milter'i çalışıyor; DKIM imzası harici bir alıcıda dkim=pass veriyor.",
                "en": "The Rspamd milter is running; the DKIM signature returns dkim=pass at an external recipient."
              },
              {
                "tr": "587 ve 465 portları istemci testleriyle doğrulandı; yanlış parola denemeleri sınırlandı.",
                "en": "Ports 587 and 465 are verified with client tests; failed password attempts are rate-limited."
              },
              {
                "tr": "Giden 25 portu açık; IP kara listelerde değil; PTR ile SMTP banner aynı.",
                "en": "Outbound port 25 is open; the IP is not blocklisted; PTR matches the SMTP banner."
              },
              {
                "tr": "Yedekleme ve geri yükleme planı hazır; /var/vmail, yapılandırmalar, DKIM ve sertifikalar yedekleniyor.",
                "en": "The backup and restore plan is ready; /var/vmail, configurations, DKIM, and certificates are backed up."
              },
              {
                "tr": "Günlük kuyruk kontrolü, kara liste takibi ve güncelleme rutini tanımlandı.",
                "en": "A routine for daily queue checks, blocklist monitoring, and updates is defined."
              },
              {
                "tr": "Kullanıcılar IMAP/SMTP ayarları ve webmail erişimi hakkında bilgilendirildi.",
                "en": "Users are informed about IMAP/SMTP settings and webmail access."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Sunucu yayına alındıktan sonra ilk hafta boyunca günlükleri ve kuyruğu yakından izleyin, test hesaplarına düzenli posta gönderip teslim sonuçlarını kontrol edin. Güvenlik duvarı ve yedekleme rehberleriyle birlikte bu sunucuyu güvenli ve yedekli bir hizmete dönüştürün. Daha kolay bir yol arıyorsanız Mailcow veya benzeri paketli çözümleri değerlendirebilirsiniz; ancak bu rehberde öğrendiğiniz Postfix, Dovecot, DNS ve Rspamd bilgisi her iki durumda da sorun çözmenizi kolaylaştırır.",
              "en": "After going live, watch logs and queue closely for the first week, send regular test mail to test accounts, and check delivery results. Combine this server with the firewall and backup guides to make it secure and backed up. If you want an easier path, evaluate packaged solutions such as Mailcow; the Postfix, Dovecot, DNS, and Rspamd knowledge from this guide makes troubleshooting easier either way."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "page": "article",
                "id": "linux-firewall-and-networking-basics",
                "label": {
                  "tr": "Linux Güvenlik Duvarı ve Ağ Temelleri",
                  "en": "Linux Firewall and Networking Basics"
                },
                "text": {
                  "tr": "Yalnızca gerekli portları açın ve sunucuyu nftables/UFW ile koruyun.",
                  "en": "Open only the required ports and protect the server with nftables/UFW."
                }
              },
              {
                "page": "article",
                "id": "linux-backup-and-data-recovery",
                "label": {
                  "tr": "Linux'ta Yedekleme ve Veri Kurtarma",
                  "en": "Linux Backup and Data Recovery"
                },
                "text": {
                  "tr": "Posta kutularını, yapılandırmaları ve DKIM anahtarlarını şifreli yedekleyin.",
                  "en": "Back up mailboxes, configurations, and DKIM keys with encryption."
                }
              },
              {
                "page": "article",
                "id": "privacy-and-security-guide",
                "label": {
                  "tr": "Gizlilik ve Güvenlik Rehberi",
                  "en": "Privacy and Security Guide"
                },
                "text": {
                  "tr": "E-posta gizliliği, hesap güvenliği ve olay müdahalesi ilkelerini uygulayın.",
                  "en": "Apply email privacy, account security, and incident response principles."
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
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak Ubuntu Server üzerinde temel bir e-posta sunucusu kurulumunu gösterir; ikinci video Türkçe olarak kendi mail sunucunuzu kurmayı uygulamalı anlatır. Ek videolarda ise İngilizce ve Türkçe SPF, DKIM ve DMARC anlatımları bulunur.",
              "en": "Use the two videos below if you want to follow the steps visually. The first shows setting up a basic email server on Ubuntu Server in English; the second walks through running your own mail server in Turkish. The extra videos explain SPF, DKIM, and DMARC in English and Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "28VZ-AE2t2I",
                "url": "https://www.youtube.com/watch?v=28VZ-AE2t2I",
                "title": {
                  "tr": "How To Set Up a Basic Email Server on Ubuntu Server",
                  "en": "How To Set Up a Basic Email Server on Ubuntu Server"
                },
                "source": {
                  "tr": "Drew Howden Tech (İngilizce)",
                  "en": "Drew Howden Tech (English)"
                },
                "description": {
                  "tr": "Ubuntu Server üzerinde Postfix ve Dovecot ile temel bir e-posta sunucusu kurulumunu adım adım gösterir.",
                  "en": "A step-by-step walkthrough of setting up a basic email server with Postfix and Dovecot on Ubuntu Server."
                }
              },
              {
                "id": "05-n3XJbKoA",
                "url": "https://www.youtube.com/watch?v=05-n3XJbKoA",
                "title": {
                  "tr": "G-Mail'i Bırak Kendi Mail Sunucunu Kur!",
                  "en": "G-Mail'i Bırak Kendi Mail Sunucunu Kur!"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Kendi e-posta sunucunuzu kurma sürecini Türkçe olarak uygulamalı anlatır; barındırma ve DNS adımlarına da değinir.",
                  "en": "A hands-on Turkish walkthrough of setting up your own email server, including hosting and DNS steps."
                }
              }
            ]
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "Yg3QL8To6uQ",
                "url": "https://www.youtube.com/watch?v=Yg3QL8To6uQ",
                "title": {
                  "tr": "SPF, DKIM, DMARC was never so simple! // EasyDMARC",
                  "en": "SPF, DKIM, DMARC was never so simple! // EasyDMARC"
                },
                "source": {
                  "tr": "Christian Lempa (İngilizce)",
                  "en": "Christian Lempa (English)"
                },
                "description": {
                  "tr": "SPF, DKIM ve DMARC kayıtlarının ne işe yaradığını ve nasıl doğru yapılandırılacağını sade örneklerle anlatır.",
                  "en": "Explains what SPF, DKIM, and DMARC records do and how to configure them correctly with simple examples."
                }
              },
              {
                "id": "TEGP2Xzhfng",
                "url": "https://www.youtube.com/watch?v=TEGP2Xzhfng",
                "title": {
                  "tr": "SPF, DKIM ve DMARC, E-posta Sahtekarlığını Önlemek İçin Nasıl Çalışır?",
                  "en": "SPF, DKIM ve DMARC, E-posta Sahtekarlığını Önlemek İçin Nasıl Çalışır?"
                },
                "source": {
                  "tr": "linuxdata.net (Türkçe)",
                  "en": "linuxdata.net (Turkish)"
                },
                "description": {
                  "tr": "E-posta sahtekarlığını önleyen SPF, DKIM ve DMARC mekanizmalarını Türkçe ve ayrıntılı biçimde açıklar.",
                  "en": "Explains the SPF, DKIM, and DMARC mechanisms that prevent email spoofing in detail in Turkish."
                }
              }
            ],
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "İlk video kuruluma, ikinci video ise teslim edilebilirlik ve kimlik doğrulama ayarlarına odaklanır. Kendi alan adınızla denemeden önce videolardaki örnekleri not alın.",
              "en": "The first video focuses on installation, while the second covers deliverability and authentication settings. Take notes from the examples before trying them with your own domain."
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
              "tr": "Yapılandırma seçenekleri, sürüme özel davranışlar ve standartların ayrıntıları için aşağıdaki sekiz güvenilir kaynağı kullanın. Postfix, Dovecot ve Rspamd resmî belgeleri ile RFC standartları, bu rehberdeki ayarların arkasındaki temel kaynaklardır.",
              "en": "Use the eight trusted resources below for configuration options, version-specific behaviour, and standard details. The official Postfix, Dovecot, and Rspamd documentation plus the RFC standards are the primary sources behind the settings in this guide."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://www.postfix.org/documentation.html",
                "external": true,
                "label": "Postfix Documentation",
                "text": {
                  "tr": "Postfix'in resmî belgeleri: main.cf parametreleri, restriction sınıfları ve sorun giderme.",
                  "en": "Official Postfix documentation: main.cf parameters, restriction classes, and troubleshooting."
                }
              },
              {
                "href": "https://doc.dovecot.org/",
                "external": true,
                "label": "Dovecot Documentation",
                "text": {
                  "tr": "Dovecot resmî kılavuzu: sanal kullanıcılar, LMTP, SASL, SSL ve Sieve.",
                  "en": "Official Dovecot manual: virtual users, LMTP, SASL, SSL, and Sieve."
                }
              },
              {
                "href": "https://wiki.archlinux.org/title/Mail_server",
                "external": true,
                "label": "Arch Wiki — Mail server",
                "text": {
                  "tr": "Postfix ve Dovecot'u birlikte çalıştırmak için kapsamlı topluluk notları.",
                  "en": "Comprehensive community notes on running Postfix and Dovecot together."
                }
              },
              {
                "href": "https://rspamd.com/doc/",
                "external": true,
                "label": "Rspamd Documentation",
                "text": {
                  "tr": "Rspamd modülleri, DKIM imzalama, milter ve spam kuralları.",
                  "en": "Rspamd modules, DKIM signing, milter, and spam rules."
                }
              },
              {
                "href": "https://www.rfc-editor.org/rfc/rfc7208",
                "external": true,
                "label": "RFC 7208 — SPF",
                "text": {
                  "tr": "SPF standardı: mekanizmalar, lookup sınırı ve doğrulama kuralları.",
                  "en": "The SPF standard: mechanisms, lookup limits, and validation rules."
                }
              },
              {
                "href": "https://www.rfc-editor.org/rfc/rfc7489",
                "external": true,
                "label": "RFC 7489 — DMARC",
                "text": {
                  "tr": "DMARC politikaları, hizalama (alignment) ve raporlama standardı.",
                  "en": "The DMARC policy, alignment, and reporting standard."
                }
              },
              {
                "href": "https://docs.mailcow.email/",
                "external": true,
                "label": "Mailcow Documentation",
                "text": {
                  "tr": "Konteyner tabanlı paketli e-posta çözümünün resmî belgeleri.",
                  "en": "Official documentation for the container-based packaged email solution."
                }
              },
              {
                "href": "https://letsencrypt.org/docs/",
                "external": true,
                "label": "Let's Encrypt Documentation",
                "text": {
                  "tr": "Sertifika alma, otomatik yenileme ve sınırlar hakkında resmî belgeler.",
                  "en": "Official documentation on issuing certificates, automatic renewal, and rate limits."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
