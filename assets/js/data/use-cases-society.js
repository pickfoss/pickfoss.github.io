window.LP = window.LP || {};

LP.data.addUseCases([
  {
    "id": "finance",
    "icon": "calculator",
    "tone": "teal",
    "group": "society",
    "readMinutes": 108,
    "title": {
      "tr": "Muhasebe ve Finans",
      "en": "Accounting & Finance"
    },
    "subtitle": {
      "tr": "Defter, fatura, bütçe ve denetlenebilir kayıt",
      "en": "Ledgers, invoices, budgets, and auditable records"
    },
    "summary": {
      "tr": "GnuCash, LibreOffice Calc ve güvenli arşivleme araçlarıyla muhasebe süreçlerini özgür yazılıma taşıma paketi.",
      "en": "A pack for moving accounting workflows to free software with GnuCash, LibreOffice Calc, and secure archiving."
    },
    "overview": {
      "tr": [
        "Finans süreçlerinde en kritik gereksinim kayıtların doğruluğu, dönem sonu mutabakatı, yasal saklama ve denetim izidir. Elektronik tablolar, muhasebe programları, banka ekstreleri ve e-fatura dosyaları birbirine bağlı çalışır; geçiş sırasında tek bir formül hatası bile raporların güvenilirliğini etkileyebilir.",
        "Bu paket önce paralel çalışma ve mutabakat testini şart koşar: eski sistemden dönem verileri dışa aktarılır, açılış bakiyeleri kontrol edilir ve raporlar karşılaştırılır. Açık kaynak araçlar, verinin nerede durduğunu ve nasıl yedeklendiğini görünür kılarak hem maliyet hem de bağımsızlık kazandırır.",
        "Muhasebede asıl hedef yalnızca rakamları kaydetmek değil, her kaydın kaynağını ve onay zincirini kanıtlayabilmektir. Banka hareketleri, e-fatura dosyaları ve fişlerin defter kayıtlarıyla eşleştirilmesi, dönem sonu mutabakatı ve değiştirilemez denetim izi; vergi incelemesi veya iç denetimde en kritik unsurlardır.",
        "İkinci katmanda veri sahipliği ve iş sürekliliği öne çıkar. Muhasebe verileri kişisel bulut hesaplarında değil, erişimi rol bazlı sınırlandırılmış şifreli bir alanda tutulmalı; yedeklerin geri yüklenebilirliği düzenli test edilmeli ve yasal saklama süresi dolan kayıtlar güvenli biçimde imha edilmelidir. E-fatura entegrasyonu ve banka API'leri için tedarikçi bağımsızlığı da değerlendirilmelidir."
      ],
      "en": [
        "The most critical requirements in finance are record accuracy, period-end reconciliation, legal retention, and an audit trail. Spreadsheets, accounting programs, bank statements, and e-invoice files work together; a single formula error during migration can affect the credibility of reports.",
        "This pack requires parallel running and reconciliation testing first: period data is exported from the old system, opening balances are checked, and reports are compared. Open-source tools make where data lives and how it is backed up visible, delivering both cost savings and independence.",
        "In accounting the goal is not merely to record numbers but to prove the source and approval chain of every entry. Matching bank transactions, e-invoice files, and receipts to ledger records, period-end reconciliation, and an immutable audit trail are the most critical elements in a tax audit or internal review.",
        "At the second layer, data ownership and business continuity come forward. Accounting data should live not in personal cloud accounts but in an encrypted area with role-based access; backup restorability should be tested regularly, and records whose legal retention period has expired should be destroyed securely. Vendor independence for e-invoicing integrations and bank APIs must also be evaluated."
      ]
    },
    "outcomes": {
      "tr": [
        "Açılış bakiyelerini ve raporları karşılaştırarak doğrulamak",
        "Banka ve e-fatura dosyalarını güvenli biçimde arşivlemek",
        "Lisans maliyetini düşürüp kayıt sahipliğini korumak",
        "Her kaydı kaynak belge ve onay zinciriyle izlenebilir hale getirmek",
        "Banka ve e-fatura mutabakatını yarı otomatik bir akışa bağlamak",
        "Yasal saklama süresi boyunca şifreli ve geri yüklenebilir arşiv tutmak"
      ],
      "en": [
        "Verify opening balances and reports against the old system",
        "Archive bank and e-invoice files securely",
        "Lower licence costs while keeping ownership of records",
        "Make every entry traceable to a source document and approval chain",
        "Connect bank and e-invoice reconciliation to a semi-automated workflow",
        "Maintain an encrypted, restorable archive for the legal retention period"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Uzun destekli LTS ve geniş donanım uyumuyla muhasebe istasyonlarında öngörülebilir bakım sağlar.",
          "en": "Provides predictable maintenance on accounting workstations with long-supported LTS and broad hardware compatibility."
        }
      },
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Alıştığı masaüstü düzeni sayesinde muhasebe personelinin uyumu hızlanır; yazıcı ve tarayıcı kurulumu kolaydır.",
          "en": "Accelerates accountant adoption through a familiar desktop layout and easy printer/scanner setup."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı paketler ve uzun güvenlik ömrüyle arşiv ve dosya sunucusu tarafını güvenle taşır.",
          "en": "Safely handles the archive and file-server side with stable packages and long security life."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel güvenlik yamaları, güçlü şifreleme desteği ve modern donanım uyumuyla yoğun muhasebe iş istasyonlarına uygundur.",
          "en": "Fits busy accounting workstations with current security patches, strong encryption support, and modern hardware compatibility."
        }
      },
      {
        "id": "mx-linux",
        "reason": {
          "tr": "Kararlı Debian tabanı ve hafif masaüstüyle eski ofis bilgisayarlarında düşük bakım maliyeti sunar.",
          "en": "Offers low maintenance cost on older office computers with a stable Debian base and lightweight desktop."
        }
      },
      {
        "id": "zorin-os",
        "reason": {
          "tr": "Windows alışkanlığı olan mali müşavir ve sekreterya personelinin geçişini hızlı ve tanıdık bir arayüzle kolaylaştırır.",
          "en": "Makes the switch easier for accountants and secretarial staff used to Windows with a fast, familiar interface."
        }
      }
    ],
    "apps": [
      {
        "id": "gnucash",
        "role": {
          "tr": "Çift kayıtlı muhasebe, cari hesap takibi ve finansal raporlar için masaüstü uygulaması.",
          "en": "Desktop app for double-entry bookkeeping, accounts receivable/payable tracking, and financial reports."
        }
      },
      {
        "id": "libreoffice",
        "role": {
          "tr": "Bütçe modelleri, mutabakat tabloları ve yönetim raporları için Calc ve Writer.",
          "en": "Calc and Writer for budget models, reconciliation tables, and management reports."
        }
      },
      {
        "id": "kmymoney",
        "role": {
          "tr": "Kişisel ve küçük işletme bütçesi, banka hesabı takibi ve nakit akışı için.",
          "en": "Personal and small-business budgeting, bank account tracking, and cash flow."
        }
      },
      {
        "id": "homebank",
        "role": {
          "tr": "Harcama kategorileri, tekrarlayan işlemler ve grafik raporlarla nakit yönetimi için.",
          "en": "Cash management with spending categories, recurring transactions, and charts."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Banka, e-fatura ve muhasebe sistemi parolalarını şifreli kasada tutmak için.",
          "en": "Keep bank, e-invoice, and accounting system passwords in an encrypted vault."
        }
      },
      {
        "id": "okular",
        "role": {
          "tr": "Ekstreleri, faturaları ve sözleşmeleri görüntülemek ve not eklemek için.",
          "en": "View and annotate statements, invoices, and contracts."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Dosyaları sürüm geçmişiyle saklamak ve yetkili kişilerle paylaşmak için.",
          "en": "Store files with version history and share them with authorised people."
        }
      },
      {
        "id": "actual-budget",
        "role": {
          "tr": "Zarf yöntemiyle bütçe takibi ve senkronize hane/işletme planlaması için.",
          "en": "Envelope-method budgeting and synced household or business planning."
        }
      },
      {
        "id": "hledger",
        "role": {
          "tr": "Çok platformlu, düz metin tabanlı çift kayıtlı muhasebe aracı.",
          "en": "A cross-platform, plain-text double-entry accounting tool."
        }
      },
      {
        "id": "ledger",
        "role": {
          "tr": "Düz metin dosyalarıyla çift kayıtlı muhasebe tutan komut satırı aracı.",
          "en": "A command-line double-entry accounting tool that works with plain-text files."
        }
      },
      {
        "id": "beancount",
        "role": {
          "tr": "Python ile betiklenebilen düz metin çift kayıtlı muhasebe sistemi.",
          "en": "A scriptable plain-text double-entry accounting system built with Python."
        }
      },
      {
        "id": "skrooge",
        "role": {
          "tr": "Ev kullanımı için tek girişli muhasebe yönetimi",
          "en": "Single-entry bookkeeping for home use"
        }
      },
      {
        "id": "mmex-money-manager",
        "role": {
          "tr": "Finansmanı organize edin ve nakit akışını takip edin",
          "en": "Organize finances and track cash flow"
        }
      },
      {
        "id": "onlyoffice",
        "role": {
          "tr": "DOCX, XLSX ve PPTX biçimleriyle yüksek uyumluluk hedefleyen masaüstü ofis paketi.",
          "en": "A desktop office suite aiming for high compatibility with DOCX, XLSX, and PPTX files."
        }
      },
      {
        "id": "pdf-arranger",
        "role": {
          "tr": "PDF sayfalarını sürükleyip bırakarak birleştirme, bölme ve yeniden sıralama aracı.",
          "en": "A drag-and-drop tool for merging, splitting, and reordering PDF pages."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "E-posta, takvim ve kişileri tek yerde toplayan açık kaynak masaüstü istemcisi.",
          "en": "An open-source desktop client that brings email, calendar, and contacts together."
        }
      }
    ],
    "extras": [
      {
        "id": "syncthing",
        "role": {
          "tr": "Şube ve ev ofis arasında şifreli olmayan yerel eşitleme yerine kontrollü paylaşım."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Sistem güncellemesi öncesi anlık geri dönüş noktası."
        }
      },
      {
        "id": "mat2",
        "role": {
          "tr": "Paylaşılacak belgelerden gizli meta verilerini temizlemek için."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Şifreli sanal disk kasaları oluşturmak ve USB/disk sürücülerini korumak için şifreleme aracı.",
          "en": "Free disk encryption utility for creating encrypted virtual volumes or securing drives."
        }
      },
      {
        "id": "gnupg",
        "role": {
          "tr": "Dosya, yazılım paketi ve e-posta imzalama/şifreleme için OpenPGP standardı uygulaması.",
          "en": "Complete free implementation of the OpenPGP standard for encrypting and signing data."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Dönem ve hesap planını dondurun",
          "en": "Freeze the period and chart of accounts"
        },
        "text": {
          "tr": "Geçiş tarihini bir dönem kapanışına denk getirin; mevcut hesap planı, vergi kodları, cari listesi ve açılış bakiyelerini dışa aktarıp yedekleyin.",
          "en": "Align the migration date with a period close; export and back up the chart of accounts, tax codes, customer list, and opening balances."
        }
      },
      {
        "title": {
          "tr": "Paralel çalışma kurgulayın",
          "en": "Set up parallel running"
        },
        "text": {
          "tr": "Bir sonraki dönemde eski sistem ve yeni araç aynı işlemlerle yan yana çalışsın; günlük ve aylık rapor farklarını not edin.",
          "en": "For the next period, run the old system and new tools side by side on the same transactions; record daily and monthly report differences."
        }
      },
      {
        "title": {
          "tr": "Formül ve rapor testleri yapın",
          "en": "Test formulas and reports"
        },
        "text": {
          "tr": "Bütçe tablolarını LibreOffice Calc ile açın; KDV, stopaj ve mutabakat formüllerini örnek verilerle kontrol edin, yuvarlama farklarını belgeleyin.",
          "en": "Open budget workbooks in LibreOffice Calc; check VAT, withholding, and reconciliation formulas with sample data and document rounding differences."
        }
      },
      {
        "title": {
          "tr": "Arşiv ve saklama kuralı kurun",
          "en": "Establish archive and retention rules"
        },
        "text": {
          "tr": "Fatura ve ekstreleri yasal süre boyunca saklayacak dizin yapısını, adlandırma kuralını ve 3-2-1 yedek planını yazılı hale getirin.",
          "en": "Document the directory structure, naming convention, and 3-2-1 backup plan for retaining invoices and statements for the legal period."
        }
      },
      {
        "title": {
          "tr": "Yetki ayrımı ve denetim izi",
          "en": "Segregation of duties and audit trail"
        },
        "text": {
          "tr": "Veri girişi, onay ve ödeme yetkilerini ayrı hesaplara bölün; değişikliklerin kaydını tutun ve parola kasasını yalnızca yetkililere verin.",
          "en": "Separate data-entry, approval, and payment permissions across accounts; log changes and give the password vault only to authorised staff."
        }
      },
      {
        "title": {
          "tr": "Kapanış ve devir kontrolü",
          "en": "Close and transfer check"
        },
        "text": {
          "tr": "Bir dönem sonu kapanışını yeni sistemde tamamlayın; denetçi veya mali müşavirle raporları paylaşıp onay alın, eski veriyi salt okunur arşivde saklayın.",
          "en": "Complete one period-end close in the new system; share reports with the auditor or accountant for sign-off and keep legacy data in a read-only archive."
        }
      },
      {
        "title": {
          "tr": "Banka ve e-fatura içe aktarma akışını kurun",
          "en": "Set up bank and e-invoice import"
        },
        "text": {
          "tr": "Banka ekstrelerini CSV/OFX olarak içe aktarın, e-fatura XML/PDF dosyalarını düzenli klasörlere alın ve her hareketi cari hesap ya da masraf kategorisiyle eşleştirme kuralı yazın.",
          "en": "Import bank statements as CSV/OFX, file e-invoice XML/PDF documents into consistent folders, and write a rule for matching each transaction to an account or expense category."
        }
      },
      {
        "title": {
          "tr": "Dönem sonu mutabakat kontrol listesi oluşturun",
          "en": "Create a period-end reconciliation checklist"
        },
        "text": {
          "tr": "Kasa, banka, alacak, borç ve stok hesaplarını ayrı ayrı mutabık hale getirin; kapanıştan önce bilanço ve gelir tablosunu önceki dönemle karşılaştırıp açıklanamayan farkları belgeleyin.",
          "en": "Reconcile cash, bank, receivables, payables, and inventory accounts separately; before closing, compare the balance sheet and income statement with the prior period and document unexplained differences."
        }
      },
      {
        "title": {
          "tr": "Görevler ayrılığı ve onay kurallarını uygulayın",
          "en": "Apply segregation of duties and approval rules"
        },
        "text": {
          "tr": "Ödeme talimatı veren, kaydı giren ve onaylayan kişileri ayırın; küçük ekiplerde bu ayrımı zaman damgalı onay kaydı ve ikinci göz kontrolüyle telafi edin.",
          "en": "Separate the people who initiate payments, enter records, and approve them; in small teams compensate with timestamped approvals and a second-person check."
        }
      },
      {
        "title": {
          "tr": "Şifreli yedek ve geri yükleme testi yapın",
          "en": "Run an encrypted backup and restore test"
        },
        "text": {
          "tr": "Muhasebe verisini şifreli bir depoya yedekleyin, yedek parolasını ayrı bir kasada saklayın ve başka bir makinede dönem sonu raporunu geri yükleyip açarak test edin.",
          "en": "Back up accounting data to an encrypted store, keep the backup passphrase in a separate vault, and test by restoring and opening a period-end report on another machine."
        }
      },
      {
        "title": {
          "tr": "Fatura ve teklif şablonlarını standartlaştırın",
          "en": "Standardise invoice and quote templates"
        },
        "text": {
          "tr": "Kurumsal antet, vergi bilgileri, KDV oranları ve ödeme koşullarını içeren şablonları sürümleyin; PDF çıktısının e-fatura formatına dönüşümünü ve müşteriye ulaştığını doğrulayın.",
          "en": "Version templates containing company letterhead, tax details, VAT rates, and payment terms; verify conversion of the PDF output to e-invoice format and successful delivery to the customer."
        }
      },
      {
        "title": {
          "tr": "Saklama, arşiv ve felaket planını yazın",
          "en": "Write the retention, archive, and disaster plan"
        },
        "text": {
          "tr": "Hangi kaydın ne kadar süre saklanacağını, arşivden nasıl geri alınacağını ve ofis kullanılamazsa işlemlerin hangi cihazdan sürdürüleceğini yazılı hale getirin.",
          "en": "Document how long each record is retained, how it is retrieved from archive, and from which device operations will continue if the office becomes unavailable."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Mint",
          "en": "Ubuntu / Mint"
        },
        "cmd": "sudo apt install gnucash libreoffice keepassxc okular",
        "note": {
          "tr": "Muhasebe ve ofis araçlarını kurar.",
          "en": "Installs accounting and office tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.gnucash.GnuCash org.keepassxc.KeePassXC",
        "note": {
          "tr": "Güncel sürümlerle kurulum.",
          "en": "Install with current versions."
        }
      },
      {
        "label": {
          "tr": "Yedekleme",
          "en": "Backup"
        },
        "cmd": "rsync -a --delete /home/user/finans/ /mnt/yedek/finans/",
        "note": {
          "tr": "Yerel arşiv dizinini ikinci diske eşitler; düzenli test edin.",
          "en": "Mirrors the local archive directory to a second disk; test regularly."
        }
      },
      {
        "label": {
          "tr": "hledger — APT (Debian/Ubuntu)",
          "en": "hledger — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install hledger",
        "note": {
          "tr": "hledger için doğrulanmış kurulum komutu.",
          "en": "Verified install command for hledger."
        }
      },
      {
        "label": {
          "tr": "Ledger — APT (Debian/Ubuntu)",
          "en": "Ledger — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install ledger",
        "note": {
          "tr": "Ledger için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Ledger."
        }
      },
      {
        "label": {
          "tr": "Beancount — APT (Debian/Ubuntu)",
          "en": "Beancount — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install beancount",
        "note": {
          "tr": "Beancount için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Beancount."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Açılış bakiyeleri doğrulandı",
        "Paralel dönem raporları karşılaştırıldı",
        "Yedekten geri yükleme test edildi",
        "Yetki ayrımı ve denetim izi tanımlandı",
        "Eski veri salt okunur arşivde saklandı",
        "Banka ve e-fatura içe aktarma kuralları test edildi",
        "Dönem sonu mutabakat listesi ve fark açıklamaları hazır",
        "Görevler ayrılığı ve onay kaydı tanımlandı",
        "Şifreli yedek başka makinede geri yüklenerek doğrulandı",
        "Fatura/teklif şablonları ve e-fatura çıktısı onaylandı"
      ],
      "en": [
        "Opening balances verified",
        "Parallel period reports compared",
        "Restore from backup tested",
        "Segregation of duties and audit trail defined",
        "Legacy data kept in a read-only archive",
        "Bank and e-invoice import rules tested",
        "Period-end reconciliation checklist and variance notes ready",
        "Segregation of duties and approval records defined",
        "Encrypted backup verified by restoring on another machine",
        "Invoice/quote templates and e-invoice output approved"
      ]
    },
    "pitfalls": {
      "tr": [
        "Formül içeren eski tabloları dönüştürmeden kullanmak hesaplama hatalarına yol açar.",
        "Yedeklerin sadece aynı diskte tutulması disk arızasında tüm kaydı siler.",
        "Muhasebe verisini kişisel bulut hesabına yüklemek denetim ve gizlilik sorunu yaratır.",
        "Yedek parolasını yedekle aynı diskte saklamak şifreli yedeği işe yaramaz hale getirir.",
        "Aynı kişinin hem kaydı girip hem ödemeyi onaylaması iç kontrolü zayıflatır.",
        "Saklama süresi dolan kayıtları yedeklerden silmemek gereksiz veri riski ve denetim bulgusu yaratır."
      ],
      "en": [
        "Using legacy workbooks without converting formulas causes calculation errors.",
        "Keeping backups only on the same disk wipes all records on drive failure.",
        "Uploading accounting data to a personal cloud account creates audit and privacy problems.",
        "Storing the backup passphrase on the same disk as the backup makes encryption useless.",
        "Letting the same person both enter records and approve payments weakens internal control.",
        "Not deleting records from backups after their retention period creates unnecessary data risk and audit findings."
      ]
    },
    "articles": [
      "microsoft-office-to-libreoffice-migration",
      "linux-backup-and-data-recovery",
      "privacy-and-security-guide",
      "open-source-office-productivity-guide",
      "linux-storage-filesystems-disk-management",
      "self-hosted-cloud-photos-nextcloud-immich",
      "digital-forensics-incident-response-guide",
      "linux-firewall-and-networking-basics"
    ],
    "categories": [
      "office",
      "privacy",
      "system",
      "networking",
      "internet",
      "desktop"
    ],
    "related": [
      "smallbusiness",
      "legal",
      "office",
      "government",
      "remote",
      "privacy"
    ]
  },
  {
    "id": "ngo",
    "icon": "megaphone",
    "tone": "amber",
    "group": "society",
    "readMinutes": 110,
    "title": {
      "tr": "STK'lar ve Savunuculuk",
      "en": "NGOs & Advocacy"
    },
    "subtitle": {
      "tr": "Güvenli iletişim, kampanya yönetimi ve bağışçı verisi",
      "en": "Secure communication, campaign management, and donor data"
    },
    "summary": {
      "tr": "Sivil toplum kuruluşları için uçtan uca şifreli iletişim, gönüllü koordinasyonu ve bağışçı gizliliği paketi.",
      "en": "A pack for civil society with end-to-end encrypted communication, volunteer coordination, and donor privacy."
    },
    "overview": {
      "tr": [
        "STK'lar baskı altında çalışabilir; iletişimlerinin gizliliği, gönüllü ve bağışçı verilerinin korunması ile kesintisiz çalışma kapasitesi hayati önem taşır. Ücretsiz veya düşük maliyetli kapalı platformlar veriyi dışarıda tutarken, açık kaynak araçlar kendi altyapınızı kurmanıza ve kaynağı denetlemenize imkân verir.",
        "Bu paket; güvenli mesajlaşma ve toplantı araçları, kendi barındırdığınız dosya ve iletişim platformları, şifreli notlar, bağış ve üye kayıtlarının korunması ve saha güvenliği için pratik adımlar sunar. Kriz anında erişilebilirlik kadar hesap devri ve yedeklerin güvenliği de planlanmalıdır.",
        "Sivil toplum kuruluşlarında tehdit modeli kampanya dönemlerine, seçimlere ve hassas bağışçı profillerine göre değişir. Gönüllülerin sık değişmesi, kişisel cihazların kullanılması ve düşük bütçe; hesap devri, erişim iptali ve yedek erişiminin kurumsal olarak güvenceye alınmasını zorunlu kılar.",
        "İkinci katmanda düşük bant genişliği, saha güvenliği ve şeffaflık öne çıkar. İnternetin kısıtlı veya izlendiği ortamlarda çevrimdışı çalışabilen araçlar, Tor köprüleri ve acil iletişim planı gerekir. Bağış ve harcama kayıtları da denetlenebilir, dışa aktarılabilir ve gönüllü değişiminde kaybolmayacak biçimde tutulmalıdır."
      ],
      "en": [
        "NGOs may operate under pressure; the confidentiality of their communications, protection of volunteer and donor data, and uninterrupted ability to work are vital. While free or low-cost closed platforms keep data outside, open-source tools let you host your own infrastructure and inspect the code.",
        "This pack offers practical steps for secure messaging and meetings, self-hosted file and communication platforms, encrypted notes, protection of donation and membership records, and field safety. Availability during a crisis, as well as account handover and backup security, must be planned.",
        "In civil society the threat model shifts with campaign periods, elections, and sensitive donor profiles. Frequent volunteer turnover, use of personal devices, and tight budgets make formal account handover, access revocation, and backup access mandatory.",
        "At the second layer, low bandwidth, field safety, and transparency come forward. Environments with restricted or monitored internet require offline-capable tools, Tor bridges, and an emergency communication plan. Donation and expense records must also be auditable, exportable, and safe from being lost when a volunteer leaves."
      ]
    },
    "outcomes": {
      "tr": [
        "Ekip ve gönüllü iletişimini uçtan uca şifrelemek",
        "Bağışçı ve üye verilerini kendi sunucunuzda korumak",
        "Kriz anında erişilebilir, devredilebilir hesaplar oluşturmak",
        "Bağışçı ve üye verilerini asgari toplama ve şifreleme ilkesiyle korumak",
        "Kısıtlı veya izlenen ağlarda çalışabilen dayanıklı iletişim kurmak",
        "Gönüllü giriş-çıkışında hesap ve veri devrini güvenli yapmak"
      ],
      "en": [
        "Encrypt team and volunteer communication end to end",
        "Protect donor and member data on your own server",
        "Create accessible, transferable accounts for crises",
        "Protect donor and member data with data minimisation and encryption",
        "Maintain resilient communication that works on restricted or monitored networks",
        "Hand over accounts and data securely when volunteers join or leave"
      ]
    },
    "distros": [
      {
        "id": "tails",
        "reason": {
          "tr": "Yüksek riskli saha çalışması ve güvenli yazışma için USB'den çalışan, iz bırakmayan ortam.",
          "en": "An amnesic USB environment for high-risk field work and secure correspondence."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Gönüllüler için kolay kurulum ve geniş uygulama desteğiyle küçük ekiplerin yönetmesi kolaydır.",
          "en": "Easy for small teams to manage with simple installation and broad app support for volunteers."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kendi barındırdığınız Matrix, Nextcloud ve e-posta servisleri için uzun ömürlü sunucu tabanı.",
          "en": "A long-lived server base for self-hosted Matrix, Nextcloud, and email services."
        }
      },
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Kararlı yapısı ve tanıdık masaüstüyle ofis gönüllülerinin az teknik destekle çalışmasını sağlar.",
          "en": "Lets office volunteers work with little technical support thanks to its stable base and familiar desktop."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel güvenlik özellikleri ve geniş araç deposuyla iletişim ve yayıncılık işlerini tek makinede toplar.",
          "en": "Brings communication and publishing work onto one machine with current security features and a broad tool repository."
        }
      },
      {
        "id": "qubes",
        "reason": {
          "tr": "Yüksek riskli kampanya ve araştırma işlerini izole sanal alanlarda ayırarak olası bir ihlalin yayılmasını engeller.",
          "en": "Separates high-risk campaign and research work into isolated compartments, limiting the spread of a potential breach."
        }
      }
    ],
    "apps": [
      {
        "id": "signal-desktop",
        "role": {
          "tr": "Ekip ve gönüllü haberleşmesini uçtan uca şifreli tutmak, kaybolan mesajları sınırlamak için.",
          "en": "Keep team and volunteer messaging end-to-end encrypted and limit disappearing messages."
        }
      },
      {
        "id": "element",
        "role": {
          "tr": "Kendi Matrix sunucunuz üzerinden kanal, grup ve topluluk iletişimini barındırmak için.",
          "en": "Host channels, groups, and community communication on your own Matrix server."
        }
      },
      {
        "id": "jitsi-meet",
        "role": {
          "tr": "Güvenli çevrimiçi toplantı ve basın açıklaması yayınları için kendi barındırabileceğiniz görüntülü görüşme.",
          "en": "Self-hostable video meetings for secure online gatherings and press briefings."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Kampanya belgeleri, gönüllü formları ve fotoğraf arşivini kendi sunucunuzda saklamak için.",
          "en": "Store campaign documents, volunteer forms, and photo archives on your own server."
        }
      },
      {
        "id": "cryptpad",
        "role": {
          "tr": "Basın bülteni, metin ve anket taslaklarını uçtan uca şifreli ortak düzenlemek için.",
          "en": "Collaboratively edit press releases, texts, and polls end to end encrypted."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Ekip hesaplarının parolalarını rol bazlı paylaşmak ve devir teslimi güvenli yapmak için.",
          "en": "Share team account passwords by role and hand over securely."
        }
      },
      {
        "id": "tor-browser",
        "role": {
          "tr": "Sansür veya izleme riski olan bölgelerde anonim araştırma ve yayın erişimi için.",
          "en": "Anonymous research and publishing access in regions with censorship or surveillance risk."
        }
      },
      {
        "id": "mattermost-desktop",
        "role": {
          "tr": "Daha büyük ekiplerde özelleştirilebilir, kendi sunucunuzda çalışan iş kanalları için.",
          "en": "Customisable work channels running on your own server for larger teams."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "E-posta, takvim ve kişileri tek yerde toplayan açık kaynak masaüstü istemcisi.",
          "en": "An open-source desktop client that brings email, calendar, and contacts together."
        }
      },
      {
        "id": "mumble",
        "role": {
          "tr": "Oyunlar ve topluluklar için düşük gecikmeli açık kaynak sesli sohbet istemcisi.",
          "en": "A low-latency open-source voice chat client for gaming and communities."
        }
      },
      {
        "id": "simplex-chat",
        "role": {
          "tr": "Telefon numarası veya kalıcı kullanıcı kimliği gerektirmeyen, gizlilik odaklı merkeziyetsiz sohbet uygulaması.",
          "en": "A privacy-focused decentralised messenger that requires no phone number or permanent user identity."
        }
      },
      {
        "id": "briar",
        "role": {
          "tr": "Tor ve çevrimdışı eşler arası ağ üzerinden güvenli mesajlaşma.",
          "en": "Secure messaging, anywhere"
        }
      },
      {
        "id": "libreoffice",
        "role": {
          "tr": "Belge, tablo, sunum ve çizim için eksiksiz açık kaynak ofis paketi.",
          "en": "A complete open-source office suite for documents, spreadsheets, presentations, and drawings."
        }
      },
      {
        "id": "joplin",
        "role": {
          "tr": "Markdown tabanlı notları uçtan uca şifreli eşitlemeyle cihazlar arasında tutan not uygulaması.",
          "en": "A Markdown note-taking app that syncs end-to-end encrypted notes across devices."
        }
      },
      {
        "id": "onlyoffice",
        "role": {
          "tr": "DOCX, XLSX ve PPTX biçimleriyle yüksek uyumluluk hedefleyen masaüstü ofis paketi.",
          "en": "A desktop office suite aiming for high compatibility with DOCX, XLSX, and PPTX files."
        }
      },
      {
        "id": "pdf-arranger",
        "role": {
          "tr": "PDF sayfalarını sürükleyip bırakarak birleştirme, bölme ve yeniden sıralama aracı.",
          "en": "A drag-and-drop tool for merging, splitting, and reordering PDF pages."
        }
      }
    ],
    "extras": [
      {
        "id": "onionshare",
        "role": {
          "tr": "Büyük dosyaları anonim ve şifreli paylaşmak için."
        }
      },
      {
        "id": "mullvad-vpn",
        "role": {
          "tr": "Güvenilmeyen ağlarda trafiği maskelemek için."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Saha disklerinde hassas dosya kasası."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "proton-vpn",
        "role": {
          "tr": "Bağımsız denetimden geçmiş, açık kaynaklı ve yerel Linux istemcisine sahip VPN hizmeti.",
          "en": "Open-source, independently audited VPN offering a native Linux client and strict no-logs policy."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Tehdit modeli ve veri envanteri",
          "en": "Threat model and data inventory"
        },
        "text": {
          "tr": "Hangi grupların izlendiğini, hangi verilerin (bağışçı, üye, saha) ifşa olursa zarar vereceğini ve hangi cihazların kaybolabileceğini değerlendirin; risk seviyesine göre araç seçin.",
          "en": "Assess who might be watched, which data (donors, members, field contacts) would cause harm if exposed, and which devices may be lost; choose tools by risk level."
        }
      },
      {
        "title": {
          "tr": "İletişimi güvenli kanala taşıyın",
          "en": "Move communication to a secure channel"
        },
        "text": {
          "tr": "Ekip için Signal ve gerekirse kendi Matrix sunucunuzu kurun; doğrulama numaralarını paylaşın, grup davetlerini sınırlayın ve kaybolan mesaj süresini belirleyin.",
          "en": "Set up Signal for the team and, if needed, your own Matrix server; verify safety numbers, limit group invites, and set disappearing-message timers."
        }
      },
      {
        "title": {
          "tr": "Hesap ve parola devrini düzenleyin",
          "en": "Organise account and password handover"
        },
        "text": {
          "tr": "Kurumsal hesapları kişisel telefon numaralarına bağlamayın; parola kasasında rol tabanlı paylaşım ve ayrılan gönüllü için erişim iptal prosedürü oluşturun.",
          "en": "Do not tie organisational accounts to personal phone numbers; set up role-based sharing in the password vault and a revocation procedure for departing volunteers."
        }
      },
      {
        "title": {
          "tr": "Kendi servislerinizi barındırın",
          "en": "Host your own services"
        },
        "text": {
          "tr": "Nextcloud ve CryptPad gibi servisleri şifreli disk, otomatik yedek ve güncelleme takvimiyle kurun; alan adı ve TLS sertifikasını doğru yapılandırın.",
          "en": "Deploy services such as Nextcloud and CryptPad with encrypted disks, automatic backups, and an update schedule; configure domains and TLS correctly."
        }
      },
      {
        "title": {
          "tr": "Saha ve cihaz güvenliği",
          "en": "Field and device safety"
        },
        "text": {
          "tr": "Yüksek riskli bölgelerde Tails veya tam disk şifreli cihaz kullanın; ekran kilidi, uzaktan silme ve buluşma öncesi cihaz temizliği kurallarını yazın.",
          "en": "Use Tails or full-disk-encrypted devices in high-risk areas; write rules for screen locks, remote wipe, and device hygiene before meetings."
        }
      },
      {
        "title": {
          "tr": "Yedek ve kriz tatbikatı",
          "en": "Backup and crisis drill"
        },
        "text": {
          "tr": "Yedekleri farklı şehirlerde ve şifreli olarak tutun; anahtar kaybında erişim prosedürünü ve ekip üyelerinin kriz iletişim ağacını test edin.",
          "en": "Keep encrypted backups in different cities and test the key-recovery procedure and the team's crisis communication tree."
        }
      },
      {
        "title": {
          "tr": "Bağışçı verisinde asgari toplama uygulayın",
          "en": "Apply data minimisation to donor data"
        },
        "text": {
          "tr": "Hangi alanların gerçekten gerekli olduğunu gözden geçirin, hassas kimlik ve sağlık bilgisini ayrı tutun; açık rıza metnini ve silme talebi sürecini yazılı hale getirin.",
          "en": "Review which fields are genuinely required, keep sensitive identity and health data separate, and document the consent text and deletion-request process."
        }
      },
      {
        "title": {
          "tr": "Gönüllü giriş-çıkış kontrol listesi hazırlayın",
          "en": "Prepare a volunteer onboarding and offboarding checklist"
        },
        "text": {
          "tr": "Yeni gönüllüye hangi hesapların açılacağını, hangi cihazın kullanılacağını ve gizlilik taahhüdünü; ayrılırken hangi erişimlerin iptal edileceğini ve dosyaların nasıl devredileceğini kaydedin.",
          "en": "Record which accounts and devices a new volunteer receives and what confidentiality agreement they sign; on departure, record which access is revoked and how files are handed over."
        }
      },
      {
        "title": {
          "tr": "Saha ve çevrimdışı iletişim seti hazırlayın",
          "en": "Prepare a field and offline communication kit"
        },
        "text": {
          "tr": "İnternet kesildiğinde kullanılacak çevrimdışı harita/not kopyası, acil irtibat listesi ve Tor köprüsü ayarlarını test edin; cihazlarda ekran kilidi ve uzaktan silme etkin olsun.",
          "en": "Test offline maps/notes, an emergency contact list, and Tor bridge settings for when internet drops; enable screen locks and remote wipe on devices."
        }
      },
      {
        "title": {
          "tr": "Alan adı, web sitesi ve DNS güvenliğini sağlamlaştırın",
          "en": "Harden domain, website, and DNS security"
        },
        "text": {
          "tr": "Alan adı kayıt bilgilerini kurumsal kasada tutun, iki faktörlü doğrulamayı ve DNSSEC'i açın; site yönetim paneline yalnızca gerekli kişilerin erişmesini sağlayın.",
          "en": "Keep domain registration credentials in the organisational vault, enable two-factor authentication and DNSSEC, and restrict site admin access to essential people only."
        }
      },
      {
        "title": {
          "tr": "Hibe ve bağış raporlamasını şeffaf yapın",
          "en": "Make grant and donation reporting transparent"
        },
        "text": {
          "tr": "Gelir-gider kayıtlarını dışa aktarılabilir ve denetlenebilir tutun; hibe raporlarında harcama kalemlerini belgeleyin ve yedek yetkiliyi belirleyin.",
          "en": "Keep income and expense records exportable and auditable; document expense lines in grant reports and name a backup authorised person."
        }
      },
      {
        "title": {
          "tr": "Seçim/kampanya yoğunluk planı oluşturun",
          "en": "Create an election/campaign surge plan"
        },
        "text": {
          "tr": "Yoğun dönemde hesap kilitleme, DDoS veya cihaz kaybı durumunda kriz iletişimi ve veri yedeğine erişim sorumlularını önceden belirleyin; tatbikat yapın.",
          "en": "In advance, name who handles crisis communication and backup access during account lockouts, DDoS, or device loss in peak periods; run a tabletop drill."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install signal-desktop keepassxc thunderbird",
        "note": {
          "tr": "Güvenli iletişim ve parola kasası.",
          "en": "Secure communication and password vault."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub im.riot.Riot org.cryptpad.CryptPad app.tor.browser",
        "note": {
          "tr": "Matrix istemcisi, CryptPad ve Tor Browser.",
          "en": "Matrix client, CryptPad, and Tor Browser."
        }
      },
      {
        "label": {
          "tr": "Matrix sunucusu",
          "en": "Matrix server"
        },
        "cmd": "docker run -d --name synapse -v /srv/synapse:/data -p 8008:8008 matrixdotorg/synapse:latest",
        "note": {
          "tr": "Örnek Synapse konteyneri; üretimde TLS ve yedek yapılandırması ekleyin.",
          "en": "Sample Synapse container; add TLS and backup configuration for production."
        }
      },
      {
        "label": {
          "tr": "Thunderbird — APT (Debian/Ubuntu)",
          "en": "Thunderbird — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install thunderbird",
        "note": {
          "tr": "Thunderbird için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Thunderbird."
        }
      },
      {
        "label": {
          "tr": "Mumble — APT (Debian/Ubuntu)",
          "en": "Mumble — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install mumble",
        "note": {
          "tr": "Mumble için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Mumble."
        }
      },
      {
        "label": {
          "tr": "SimpleX Chat — Flatpak",
          "en": "SimpleX Chat — Flatpak"
        },
        "cmd": "flatpak install flathub chat.simplex.simplex",
        "note": {
          "tr": "SimpleX Chat için doğrulanmış kurulum komutu.",
          "en": "Verified install command for SimpleX Chat."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Ekip iletişimi doğrulandı",
        "Parola kasası ve rol paylaşımı kuruldu",
        "Kendi servisler yedeklendi",
        "Ayrılan gönüllü erişim iptali yazıldı",
        "Kriz iletişim planı test edildi",
        "Bağışçı verisi asgari alanlara indirildi ve rıza metni hazır",
        "Gönüllü giriş-çıkış ve erişim iptali listesi uygulanıyor",
        "Çevrimdışı saha kiti ve acil irtibat planı test edildi",
        "Alan adı/DNS ve site yönetimi iki faktörlü korumada",
        "Hibe raporları dışa aktarılabilir ve denetlenebilir durumda"
      ],
      "en": [
        "Team communication verified",
        "Password vault and role sharing set up",
        "Self-hosted services backed up",
        "Departing-volunteer revocation documented",
        "Crisis communication plan tested",
        "Donor data minimised and consent text ready",
        "Volunteer onboarding/offboarding and access-revocation list in use",
        "Offline field kit and emergency contact plan tested",
        "Domain/DNS and site admin protected with two-factor authentication",
        "Grant reports exportable and auditable"
      ]
    },
    "pitfalls": {
      "tr": [
        "Kurumsal hesapları kişisel cihazlara bağlamak ayrılışlarda erişim sorunu yaratır.",
        "Yedek şifresini tek kişide tutmak kriz anında erişimi engeller.",
        "Düşük riskli işlerde aşırı karmaşık sistem kurmak gönüllüleri yorar.",
        "Kurumsal hesapları gönüllünün kişisel telefon numarasına bağlamak ayrıldığında erişimi geri almayı zorlaştırır.",
        "Bağışçı listesini şifresiz bir elektronik tabloda e-posta eki olarak göndermek veri ihlali doğurur.",
        "Aynı yedek parolasını yalnızca tek kişinin bilmesi kriz anında arşive erişimi engeller."
      ],
      "en": [
        "Tying organisational accounts to personal devices creates access problems when people leave.",
        "Holding the backup passphrase with one person blocks access during a crisis.",
        "Over-engineering low-risk work exhausts volunteers.",
        "Binding organisational accounts to a volunteer's personal phone number makes access recovery difficult after they leave.",
        "Emailing a donor list as an unencrypted spreadsheet attachment creates a data breach.",
        "Letting only one person know the backup passphrase blocks archive access during a crisis."
      ]
    },
    "articles": [
      "opsec-and-digital-privacy-guide",
      "privacy-and-security-guide",
      "digital-censorship-bypass-guide",
      "open-source-communication-community-tools",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-backup-and-data-recovery",
      "build-your-own-vpn-server",
      "self-hosted-email-server",
      "linux-firewall-and-networking-basics",
      "windows-macos-privacy-hardening-guide"
    ],
    "categories": [
      "privacy",
      "internet",
      "virtualization",
      "system",
      "networking",
      "office"
    ],
    "related": [
      "privacy",
      "remote",
      "government",
      "smallbusiness",
      "legal",
      "writer"
    ]
  },
  {
    "id": "smallbusiness",
    "icon": "store",
    "tone": "teal",
    "group": "society",
    "readMinutes": 106,
    "title": {
      "tr": "KOBİ'ler ve Girişimciler",
      "en": "SMEs & Entrepreneurs"
    },
    "subtitle": {
      "tr": "Düşük maliyet, temel operasyon ve müşteri verisi güvenliği",
      "en": "Low cost, core operations, and customer data security"
    },
    "summary": {
      "tr": "Küçük işletmeler için muhasebe, belge, e-posta, tasarım ve yedekleme araçlarını tek bütçede toplayan başlangıç paketi.",
      "en": "A starter pack that bundles accounting, documents, email, design, and backup tools for small businesses on one budget."
    },
    "overview": {
      "tr": [
        "Küçük işletmeler için her lisans ücreti doğrudan kârdan düşer; buna karşılık müşteri kayıtları, faturalar ve iletişim de profesyonel görünmek zorundadır. Açık kaynak ofis, tasarım, muhasebe ve dosya paylaşımı araçları, tekrar eden abonelikleri azaltırken verinin işletmenin kendi kontrolünde kalmasını sağlar.",
        "Bu paket; teklif ve fatura şablonları, basit muhasebe, e-posta, logo ve sosyal medya görselleri, müşteri dosyalarının yedeklenmesi ve çalışan bilgisayarlarının güvenliği gibi günlük ihtiyaçlara odaklanır. Büyüdükçe kendi sunucunuza taşınabilecek bir yapıyla başlamak ölçeklenmeyi kolaylaştırır.",
        "Küçük işletmelerde dijital düzenin amacı yalnızca maliyet düşürmek değil; teklif, sipariş, fatura ve tahsilat akışını müşteriye güven verecek biçimde standartlaştırmaktır. Kurumsal e-posta, alan adı, profesyonel şablonlar ve düzenli yedekleme; tek kişilik işletmelerde bile işin ciddiyetini gösterir.",
        "İkinci katmanda müşteri verisi, tedarikçi bağımlılığı ve iş sürekliliği öne çıkar. Müşteri listeleri ve sözleşmeler erişim kontrollü şifreli alanda tutulmalı, çalışan hesapları ayrılmalı ve işletme sahibi olmadığında işlemlerin nasıl yürüyeceği yazılı olmalıdır. Hazır SaaS araçlarına bağımlı kalmadan verilerin dışa aktarılabilmesi de önemlidir."
      ],
      "en": [
        "For small businesses, every licence fee comes straight out of profit, yet customer records, invoices, and communications still have to look professional. Open-source office, design, accounting, and file-sharing tools cut recurring subscriptions while keeping data under the business's control.",
        "This pack focuses on daily needs such as quote and invoice templates, simple accounting, email, logo and social media graphics, backing up client files, and securing staff computers. Starting with a structure that can move to your own server as you grow makes scaling easier.",
        "For small businesses the point of digital organisation is not only cutting costs but standardising the flow of quotes, orders, invoices, and collections in a way that builds customer trust. A proper business email, domain, professional templates, and regular backups signal seriousness even in a one-person company.",
        "At the second layer, customer data, vendor dependency, and business continuity come forward. Customer lists and contracts should be kept in an encrypted, access-controlled area, staff accounts separated, and the steps for running operations when the owner is unavailable written down. It also matters that data can be exported without being locked into ready-made SaaS tools."
      ]
    },
    "outcomes": {
      "tr": [
        "Yazılım abonelik maliyetlerini azaltmak",
        "Teklif, fatura ve müşteri dosyalarını düzenli yönetmek",
        "Müşteri verisini yedekli ve erişim kontrollü tutmak",
        "Teklif, sipariş ve fatura akışını profesyonel ve tekrarlanabilir hale getirmek",
        "Müşteri verilerini erişim kontrollü ve yedekli tutmak",
        "Çalışan giriş-çıkışında hesap ve görev devrini güvenceye almak"
      ],
      "en": [
        "Reduce software subscription costs",
        "Manage quotes, invoices, and client files tidily",
        "Keep customer data backed up and access-controlled",
        "Make the quote, order, and invoice flow professional and repeatable",
        "Keep customer data access-controlled and backed up",
        "Secure account and task handover when staff join or leave"
      ]
    },
    "distros": [
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Tek kişilik ofislerde kurulumu ve bakımı en kolay, tanıdık masaüstü deneyimi sunar.",
          "en": "Offers the easiest install and maintenance for solo offices with a familiar desktop experience."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Yazıcı, tarayıcı ve muhasebe çevre birimlerinde geniş uyumluluk ve uzun destek sağlar.",
          "en": "Provides broad compatibility with printers, scanners, and accounting peripherals plus long support."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel araçlar ve düzenli sürümlerle tasarım ve geliştirme işlerini de aynı makinede yürütmeye uygun.",
          "en": "Suitable for running design and development work on the same machine with current tools and regular releases."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı deposu ve düşük bakım yüküyle az sayıda bilgisayarla çalışan işletmelerde güvenilir bir taban sunar.",
          "en": "Provides a reliable base for businesses with few computers thanks to its stable repositories and low maintenance."
        }
      },
      {
        "id": "zorin-os",
        "reason": {
          "tr": "Windows benzeri düzeni ve hazır ofis/grafik araçlarıyla çalışanların kısa sürede alışmasını sağlar.",
          "en": "Lets staff get comfortable quickly with a Windows-like layout and ready office/graphics tools."
        }
      },
      {
        "id": "mx-linux",
        "reason": {
          "tr": "Hafif masaüstü ve kurtarma araçlarıyla eski mağaza/ofis bilgisayarlarını yeniden kullanılabilir hale getirir.",
          "en": "Makes older shop/office computers usable again with a lightweight desktop and recovery tools."
        }
      }
    ],
    "apps": [
      {
        "id": "libreoffice",
        "role": {
          "tr": "Teklif, fatura, sözleşme ve müşteri raporlarını hazırlamak için şablonlu ofis paketi.",
          "en": "Office suite with templates for quotes, invoices, contracts, and client reports."
        }
      },
      {
        "id": "onlyoffice",
        "role": {
          "tr": "Müşteriden gelen karmaşık Office dosyalarını düzenlemek için ikincil araç.",
          "en": "Secondary tool for editing complex Office files received from clients."
        }
      },
      {
        "id": "gnucash",
        "role": {
          "tr": "Gelir-gider, cari hesap ve nakit akışını basit çift kayıtla takip etmek için.",
          "en": "Track income, expenses, accounts, and cash flow with simple double-entry bookkeeping."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "Kurumsal e-posta, teklif yazışmaları ve müşteri kişilerini yönetmek için.",
          "en": "Manage business email, quote correspondence, and client contacts."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Müşteri dosyalarını paylaşmak ve çalışanlar arasında sürüm geçmişiyle saklamak için.",
          "en": "Share client files and store them with version history across staff."
        }
      },
      {
        "id": "gimp",
        "role": {
          "tr": "Sosyal medya görselleri, ürün fotoğrafları ve basit banner düzenlemeleri için.",
          "en": "Edit social media graphics, product photos, and simple banners."
        }
      },
      {
        "id": "inkscape",
        "role": {
          "tr": "Logo, kartvizit ve vektörel etiket tasarımı için.",
          "en": "Design logos, business cards, and vector labels."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Müşteri portalları, pazaryeri ve banka parolalarını güvenli tutmak için.",
          "en": "Keep customer portals, marketplaces, and bank passwords secure."
        }
      },
      {
        "id": "krita",
        "role": {
          "tr": "Dijital boyama, illüstrasyon ve 2B animasyon sanatçıları için geliştirilmiş çizim stüdyosu.",
          "en": "Complete digital painting and illustration studio designed for artists and 2D animators."
        }
      },
      {
        "id": "scribus",
        "role": {
          "tr": "Broşür, dergi ve kitap düzeni için profesyonel açık kaynak masaüstü yayıncılık yazılımı.",
          "en": "Professional open-source desktop publishing software for brochures, magazines and books."
        }
      },
      {
        "id": "pdf-arranger",
        "role": {
          "tr": "PDF sayfalarını sürükleyip bırakarak birleştirme, bölme ve yeniden sıralama aracı.",
          "en": "A drag-and-drop tool for merging, splitting, and reordering PDF pages."
        }
      },
      {
        "id": "tesseract-ocr",
        "role": {
          "tr": "Taranmış belgeleri ve fotoğrafları aranabilir metne dönüştüren OCR motoru.",
          "en": "An optical character recognition engine that turns scanned documents and photos into searchable text."
        }
      },
      {
        "id": "cryptpad",
        "role": {
          "tr": "Belgeleri, tabloları ve görev panolarını uçtan uca şifreli olarak paylaşmayı sağlayan web platformu.",
          "en": "A web platform for sharing documents, spreadsheets, and task boards with end-to-end encryption."
        }
      },
      {
        "id": "element",
        "role": {
          "tr": "Matrix protokolü üzerinde çalışan, uçtan uca şifreli mesajlaşma istemcisi.",
          "en": "An end-to-end encrypted messaging client built on the Matrix protocol."
        }
      },
      {
        "id": "homebank",
        "role": {
          "tr": "Kişisel hesapları, bütçeleri ve harcama grafiklerini yönetmek için sade finans uygulaması.",
          "en": "A friendly personal finance application for tracking accounts, budgets, and spending charts."
        }
      },
      {
        "id": "draw-io",
        "role": {
          "tr": "Diyagram ve akış şemaları oluşturmak için açık kaynak masaüstü uygulaması.",
          "en": "Create and share diagrams"
        }
      }
    ],
    "extras": [
      {
        "id": "localsend",
        "role": {
          "tr": "Dükkan ve ofis cihazları arasında hızlı dosya aktarımı."
        }
      },
      {
        "id": "pika-backup",
        "role": {
          "tr": "Müşteri klasörlerini zamanlanmış biçimde yedeklemek için."
        }
      },
      {
        "id": "flameshot",
        "role": {
          "tr": "Sipariş ve ürün ekran görüntülerini hızlıca müşteriye iletmek için."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Şifreli sanal disk kasaları oluşturmak ve USB/disk sürücülerini korumak için şifreleme aracı.",
          "en": "Free disk encryption utility for creating encrypted virtual volumes or securing drives."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Abonelik ve araç listesini çıkarın",
          "en": "List subscriptions and tools"
        },
        "text": {
          "tr": "Aylık yazılım giderlerini, hangi işler için hangi aracı kullandığınızı ve müşteri dosyalarının nerede durduğunu yazın; ilk geçişte en pahalı ve en basit iki aracı seçin.",
          "en": "Write down monthly software costs, which tool serves which task, and where client files live; for the first migration pick the two most expensive and simplest tools."
        }
      },
      {
        "title": {
          "tr": "Marka ve şablonları oluşturun",
          "en": "Create brand assets and templates"
        },
        "text": {
          "tr": "LibreOffice ile fatura, teklif ve sözleşme şablonları hazırlayın; logo ve renk dosyalarını tek klasörde toplayın.",
          "en": "Prepare invoice, quote, and contract templates in LibreOffice; keep logo and colour files in one folder."
        }
      },
      {
        "title": {
          "tr": "E-posta ve alan adını doğrulayın",
          "en": "Verify email and domain"
        },
        "text": {
          "tr": "Thunderbird'de kurumsal hesabı yapılandırın, SPF/DKIM kayıtlarının doğru olduğundan emin olun ve imza şablonunu güncelleyin.",
          "en": "Configure the business account in Thunderbird, confirm SPF/DKIM records are correct, and update the signature template."
        }
      },
      {
        "title": {
          "tr": "Müşteri dosyalarını yedekleyin",
          "en": "Back up client files"
        },
        "text": {
          "tr": "Müşteri klasörlerini harici diske ve mümkünse ikinci bir konuma şifreli olarak yedekleyin; geri yükleme testi yapın.",
          "en": "Back up client folders encrypted to an external drive and, if possible, a second location; test a restore."
        }
      },
      {
        "title": {
          "tr": "Temel güvenlik ayarlarını yapın",
          "en": "Apply basic security settings"
        },
        "text": {
          "tr": "Disk şifreleme, ekran kilidi, otomatik güncelleme ve parola kasası kullanın; çalışan bilgisayarlarında ayrı kullanıcı hesapları açın.",
          "en": "Enable disk encryption, screen lock, automatic updates, and a password vault; create separate user accounts on staff computers."
        }
      },
      {
        "title": {
          "tr": "Müşteriye geçişi bildirin",
          "en": "Tell clients about the change"
        },
        "text": {
          "tr": "Gönderilen belgelerin PDF ve Office biçimlerini test edin; müşterilerden gelen dosyaların açılabildiğinden emin olun ve aşamalı geçişi duyurun.",
          "en": "Test PDF and Office outputs of sent documents, confirm inbound client files open correctly, and announce the phased change."
        }
      },
      {
        "title": {
          "tr": "Teklif-fatura-sipariş numaralandırmasını standartlaştırın",
          "en": "Standardise quote, invoice, and order numbering"
        },
        "text": {
          "tr": "Yıl/seri bazlı numaralandırma, teklif geçerlilik süresi ve sipariş onay adımlarını belirleyin; her belgenin PDF kopyasını müşteri klasöründe saklayın.",
          "en": "Define year/series numbering, quote validity periods, and order approval steps; keep a PDF copy of every document in the customer folder."
        }
      },
      {
        "title": {
          "tr": "Müşteri ve tedarikçi kayıtlarını tek yerde tutun",
          "en": "Keep customer and supplier records in one place"
        },
        "text": {
          "tr": "Basit bir tablo veya Nextcloud klasör yapısıyla iletişim bilgileri, sözleşmeler ve ödeme geçmişini tek yerde toplayın; hassas alanları şifreli klasörde saklayın.",
          "en": "Gather contact details, contracts, and payment history in one place using a simple spreadsheet or Nextcloud folder structure; keep sensitive fields in an encrypted folder."
        }
      },
      {
        "title": {
          "tr": "Çalışan hesaplarını ayırın ve çıkışta kapatın",
          "en": "Separate staff accounts and disable them on departure"
        },
        "text": {
          "tr": "Her çalışana ayrı hesap açın, hangi klasöre erişeceğini yazın ve ayrıldığında parola değişimi, oturum kapatma ve dosya devrini içeren bir çıkış listesi uygulayın.",
          "en": "Give each employee a separate account, record which folders they can access, and apply an offboarding list covering password changes, session revocation, and file handover when they leave."
        }
      },
      {
        "title": {
          "tr": "Marka şablonları ve sosyal medya akışını hazırlayın",
          "en": "Prepare brand templates and a social media flow"
        },
        "text": {
          "tr": "Logo, renk, yazı tipi ve belge şablonlarını tek klasörde toplayın; sosyal medya görselleri için Inkscape/Krita şablonları oluşturun ve yayın onayını kimin verdiğini belirleyin.",
          "en": "Collect logo, colours, fonts, and document templates in one folder; create Inkscape/Krita templates for social media graphics and decide who approves posts."
        }
      },
      {
        "title": {
          "tr": "Stok ve nakit akışı takibini kurun",
          "en": "Set up stock and cash-flow tracking"
        },
        "text": {
          "tr": "Stok kalemlerini ürün koduyla kaydedin, kritik seviye uyarısı koyun ve aylık nakit akışı tablosunu gelir-gider gerçekleşmeleriyle karşılaştırın.",
          "en": "Record stock items by product code, set critical-level alerts, and compare the monthly cash-flow table with actual income and expenses."
        }
      },
      {
        "title": {
          "tr": "İş sürekliliği ve kriz planı yazın",
          "en": "Write a business continuity and crisis plan"
        },
        "text": {
          "tr": "İşletme sahibi veya tek çalışan hasta olduğunda sipariş/fatura akışının nasıl süreceğini, yedeklerin nereden geri yükleneceğini ve müşterilere nasıl bilgi verileceğini yazın.",
          "en": "Write how orders and invoices will continue if the owner or sole employee is ill, where backups are restored from, and how customers will be informed."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Mint",
          "en": "Ubuntu / Mint"
        },
        "cmd": "sudo apt install libreoffice gnucash thunderbird gimp inkscape",
        "note": {
          "tr": "Ofis, muhasebe, e-posta ve tasarım araçları.",
          "en": "Office, accounting, email, and design tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.onlyoffice.desktopeditors com.nextcloud.desktopclient.nextcloud",
        "note": {
          "tr": "İkincil ofis ve dosya eşitleme.",
          "en": "Secondary office and file sync."
        }
      },
      {
        "label": {
          "tr": "Yedek",
          "en": "Backup"
        },
        "cmd": "rsync -a --delete /home/user/musteriler/ /mnt/yedek/musteriler/",
        "note": {
          "tr": "Müşteri klasörünü ikinci diske yansıtır.",
          "en": "Mirrors the client folder to a second disk."
        }
      },
      {
        "label": {
          "tr": "Krita — APT (Debian/Ubuntu)",
          "en": "Krita — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install krita",
        "note": {
          "tr": "Krita için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Krita."
        }
      },
      {
        "label": {
          "tr": "Scribus — APT (Debian/Ubuntu)",
          "en": "Scribus — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install scribus",
        "note": {
          "tr": "Scribus için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Scribus."
        }
      },
      {
        "label": {
          "tr": "PDF Arranger — APT (Debian/Ubuntu)",
          "en": "PDF Arranger — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install pdfarranger",
        "note": {
          "tr": "PDF Arranger için doğrulanmış kurulum komutu.",
          "en": "Verified install command for PDF Arranger."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Fatura ve teklif şablonları hazır",
        "E-posta ve alan adı kayıtları doğrulandı",
        "Müşteri dosyaları yedeklendi",
        "Çalışan hesapları ayrıldı",
        "Giden belgeler müşteride test edildi",
        "Teklif/sipariş/fatura numaralandırma ve onay akışı standart",
        "Müşteri kayıtları tek yerde ve şifreli klasörde korunuyor",
        "Çalışan hesapları ayrı ve çıkış listesi hazır",
        "Marka şablonları ve sosyal medya onay sorumlusu belirlendi",
        "Nakit akışı, stok takibi ve iş sürekliliği planı hazır"
      ],
      "en": [
        "Invoice and quote templates ready",
        "Email and domain records verified",
        "Client files backed up",
        "Staff accounts separated",
        "Outgoing documents tested with a client",
        "Quote/order/invoice numbering and approval flow standardised",
        "Customer records in one place and protected in an encrypted folder",
        "Staff accounts separated and offboarding list ready",
        "Brand templates and social media approver defined",
        "Cash-flow, stock tracking, and business continuity plan ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "Müşteri dosyalarını tek bilgisayarda tutmak işletmeyi tek arızaya bağımlı kılar.",
        "Kişisel e-posta ile kurumsal yazışma yapmak marka güvenini zedeler.",
        "Tüm araçları aynı anda değiştirmek günlük operasyonu durdurur.",
        "Müşteri sözleşmelerini yalnızca e-posta kutusunda aramak, personel değişiminde belge kaybına yol açar.",
        "Aynı sosyal medya hesabını tüm çalışanlarla paylaşmak hesap ele geçirilmesini kolaylaştırır.",
        "İşletme sahibinin cihazına bağlı lisans ve hesaplar, o cihaz arızalandığında fatura kesmeyi durdurur."
      ],
      "en": [
        "Keeping client files on one computer makes the business depend on a single failure.",
        "Using personal email for business correspondence undermines brand trust.",
        "Changing every tool at once halts daily operations.",
        "Searching for customer contracts only in an email inbox leads to lost documents when staff change.",
        "Sharing one social media account among all employees makes account takeover easier.",
        "Licences and accounts tied to the owner's device stop invoicing when that device fails."
      ]
    },
    "articles": [
      "open-source-office-productivity-guide",
      "microsoft-office-to-libreoffice-migration",
      "linux-backup-and-data-recovery",
      "privacy-and-security-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "open-source-communication-community-tools",
      "linux-storage-filesystems-disk-management",
      "self-hosted-email-server",
      "linux-firewall-and-networking-basics",
      "desktop-customization-personalization-guide"
    ],
    "categories": [
      "office",
      "multimedia",
      "system",
      "privacy",
      "internet",
      "networking"
    ],
    "related": [
      "finance",
      "office",
      "ngo",
      "legal",
      "remote",
      "developers"
    ]
  },
  {
    "id": "remote",
    "icon": "wifi",
    "tone": "amber",
    "group": "society",
    "readMinutes": 106,
    "title": {
      "tr": "Uzaktan Çalışanlar",
      "en": "Remote Workers"
    },
    "subtitle": {
      "tr": "Güvenli bağlantı, toplantı ve dağınık ekip düzeni",
      "en": "Secure connectivity, meetings, and distributed team workflows"
    },
    "summary": {
      "tr": "Uzaktan çalışanlar için VPN, şifreli iletişim, ekran paylaşımı, dosya eşitleme ve güvenli ortak çalışma paketi.",
      "en": "A pack for remote workers with VPN, encrypted communication, screen sharing, file sync, and secure collaboration."
    },
    "overview": {
      "tr": [
        "Uzaktan çalışmada riskler ofis dışına taşınır: güvenilmeyen Wi-Fi ağları, karışan kişisel ve kurumsal hesaplar, kaybolan dizüstüler ve ekran paylaşımı sırasında yanlışlıkla açılan pencereler. Güvenli bir uzaktan çalışma düzeni, güçlü kimlik doğrulama, şifreli tüneller ve uygulama bazlı erişim sınırlarıyla kurulur.",
        "Bu paket; iş ve kişisel hesapları ayırmayı, kurumsal VPN veya kendi WireGuard sunucunuza güvenli bağlanmayı, şifreli mesajlaşma ve toplantı araçlarını, dosya senkronizasyonunu ve uptime/bağlantı sorunlarında hızlı teşhis adımlarını içerir. Ev ağınızı da güçlü parola ve güncel yönlendirici yazılımıyla korumak gerekir.",
        "Uzaktan çalışan için güvenlik yalnızca VPN açmakla bitmez; işverenin cihaz politikası, ekran kilidi, otomatik güncelleme, parola yöneticisi ve kayıp cihaz prosedürü aynı bütünün parçalarıdır. Kurumsal verilerle kişisel hesapların aynı tarayıcı profilinde karışması, veri sızıntısının en yaygın kaynağıdır.",
        "İkinci katmanda ev ağı, ergonomi ve iş birliği dayanıklılığı öne çıkar. Ev yönlendiricisinde misafir ağı, güncel bellenim ve güçlü yönetim parolası; çalışma alanında ise doğru sandalye, monitör yüksekliği ve mola hatırlatmaları uzun vadeli verimliliği korur. Farklı saat dilimlerinde çalışırken toplantı kaydı, altyazı ve eşzamansız notlar erişilebilirliği artırır."
      ],
      "en": [
        "Risks move outside the office when working remotely: untrusted Wi-Fi, mixed personal and corporate accounts, lost laptops, and windows accidentally shown during screen sharing. A secure remote-work setup is built on strong authentication, encrypted tunnels, and application-level access boundaries.",
        "This pack covers separating work and personal accounts, connecting securely to a corporate VPN or your own WireGuard server, encrypted messaging and meeting tools, file sync, and quick diagnostics for uptime or connection problems. Protect your home network with strong passwords and updated router firmware too.",
        "For a remote worker, security does not end with turning on a VPN: the employer's device policy, screen lock, automatic updates, password manager, and lost-device procedure are all part of the same whole. Mixing corporate data with personal accounts in one browser profile is the most common source of leaks.",
        "At the second layer, home networking, ergonomics, and collaboration resilience come forward. A guest network, updated firmware, and a strong admin password on the home router; a proper chair, monitor height, and break reminders at the desk protect long-term productivity. When working across time zones, meeting recordings, captions, and asynchronous notes improve accessibility."
      ]
    },
    "outcomes": {
      "tr": [
        "Güvenilmeyen ağlarda güvenli bağlantı kurmak",
        "İş ve kişisel hesapları net biçimde ayırmak",
        "Toplantı, dosya ve ekip iletişimini şifreli araçlarla yürütmek",
        "Cihaz kaybı veya hırsızlığında iş verisini koruyacak prosedürü kurmak",
        "Düşük bant genişliğinde toplantı ve dosya erişimini kesintisiz sürdürmek",
        "Ev ağını kurumsal ağdan izole edip saldırı yüzeyini küçültmek"
      ],
      "en": [
        "Build secure connections on untrusted networks",
        "Separate work and personal accounts clearly",
        "Run meetings, files, and team communication on encrypted tools",
        "Establish a procedure that protects work data if a device is lost or stolen",
        "Keep meetings and file access running on low bandwidth",
        "Isolate the home network from corporate resources and reduce attack surface"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Kurumsal VPN istemcileri, video konferans ve çevre birimleriyle en geniş uyumluluğu sunar.",
          "en": "Offers the broadest compatibility with corporate VPN clients, video conferencing, and peripherals."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel güvenlik yamaları ve modern masaüstüyle geliştiriciler ve teknik ekipler için iyi bir seçim.",
          "en": "A good pick for developers and technical teams with current security patches and a modern desktop."
        }
      },
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Düşük bakımlı, tanıdık arayüzüyle günlük ofis ve iletişim işleri için rahat kullanım sağlar.",
          "en": "Provides comfortable daily office and communication use with a low-maintenance, familiar interface."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı yapısı ve uzun destek süresiyle iş istasyonunu sürekli güncelleme baskısı olmadan güvenle çalıştırır.",
          "en": "Runs the workstation reliably without constant upgrade pressure thanks to its stable base and long support."
        }
      },
      {
        "id": "pop-os",
        "reason": {
          "tr": "Dizüstü bilgisayarlarda iyi güç yönetimi, sade arayüz ve hazır uzaktan çalışma araçlarıyla günlük kullanıma uygundur.",
          "en": "Suited to daily use on laptops with good power management, a clean interface, and ready remote-work tools."
        }
      },
      {
        "id": "opensuse-tumbleweed",
        "reason": {
          "tr": "Güncel çekirdek ve sürücülerle yeni dizüstü donanımlarında Wi-Fi, uyku ve harici ekran sorunlarını azaltır.",
          "en": "Reduces Wi-Fi, suspend, and external-display issues on new laptop hardware with current kernels and drivers."
        }
      }
    ],
    "apps": [
      {
        "id": "wireguard",
        "role": {
          "tr": "Kendi VPN sunucunuza veya kurumsal ağınıza hafif, hızlı ve modern şifreli tünel kurmak için.",
          "en": "Build a lightweight, fast, modern encrypted tunnel to your own VPN server or corporate network."
        }
      },
      {
        "id": "signal-desktop",
        "role": {
          "tr": "Ekip içi hızlı ve uçtan uca şifreli mesajlaşma için.",
          "en": "Fast, end-to-end encrypted messaging within the team."
        }
      },
      {
        "id": "element",
        "role": {
          "tr": "Kurumsal sohbet kanalları ve dosya paylaşımını Matrix üzerinden yönetmek için.",
          "en": "Manage corporate chat channels and file sharing over Matrix."
        }
      },
      {
        "id": "jitsi-meet",
        "role": {
          "tr": "Tarayıcıdan katılım kolaylığı olan güvenli görüntülü toplantılar için.",
          "en": "Secure video meetings with easy browser participation."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Kurumsal dosyaları şifreli olarak eşitlemek ve paylaşmak için.",
          "en": "Sync and share corporate files encrypted."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "İş hesaplarının parolalarını kişisel kasalardan ayırmak için.",
          "en": "Keep work account passwords separate from personal vaults."
        }
      },
      {
        "id": "libreoffice",
        "role": {
          "tr": "Teklif, rapor ve toplantı notlarını çevrimdışı da düzenleyebilmek için.",
          "en": "Edit proposals, reports, and meeting notes even offline."
        }
      },
      {
        "id": "rustdesk",
        "role": {
          "tr": "Ofisteki bilgisayara güvenli uzaktan destek bağlantısı kurmak için.",
          "en": "Connect securely to an office computer for remote support."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "E-posta, takvim ve kişileri tek yerde toplayan açık kaynak masaüstü istemcisi.",
          "en": "An open-source desktop client that brings email, calendar, and contacts together."
        }
      },
      {
        "id": "mumble",
        "role": {
          "tr": "Oyunlar ve topluluklar için düşük gecikmeli açık kaynak sesli sohbet istemcisi.",
          "en": "A low-latency open-source voice chat client for gaming and communities."
        }
      },
      {
        "id": "mattermost-desktop",
        "role": {
          "tr": "Kendi sunucunuzda barındırabileceğiniz açık kaynak ekip mesajlaşma ve iş birliği platformunun masaüstü istemcisi.",
          "en": "Desktop client for the open-source team messaging and collaboration platform you can self-host."
        }
      },
      {
        "id": "joplin",
        "role": {
          "tr": "Markdown tabanlı notları uçtan uca şifreli eşitlemeyle cihazlar arasında tutan not uygulaması.",
          "en": "A Markdown note-taking app that syncs end-to-end encrypted notes across devices."
        }
      },
      {
        "id": "cryptpad",
        "role": {
          "tr": "Belgeleri, tabloları ve görev panolarını uçtan uca şifreli olarak paylaşmayı sağlayan web platformu.",
          "en": "A web platform for sharing documents, spreadsheets, and task boards with end-to-end encryption."
        }
      },
      {
        "id": "onlyoffice",
        "role": {
          "tr": "DOCX, XLSX ve PPTX biçimleriyle yüksek uyumluluk hedefleyen masaüstü ofis paketi.",
          "en": "A desktop office suite aiming for high compatibility with DOCX, XLSX, and PPTX files."
        }
      },
      {
        "id": "draw-io",
        "role": {
          "tr": "Diyagram ve akış şemaları oluşturmak için açık kaynak masaüstü uygulaması.",
          "en": "Create and share diagrams"
        }
      },
      {
        "id": "remmina",
        "role": {
          "tr": "RDP, VNC, SSH ve SPICE protokollerini tek arayüzde toplayan uzak masaüstü istemcisi.",
          "en": "A remote desktop client supporting RDP, VNC, SSH, SPICE, and other protocols in one place."
        }
      }
    ],
    "extras": [
      {
        "id": "tailscale",
        "role": {
          "tr": "Karmaşık VPN yapılandırması olmadan cihazlar arası özel ağ."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Kendi cihazlarınız arasında bulut gerektirmeyen dosya eşitleme."
        }
      },
      {
        "id": "mullvad-browser",
        "role": {
          "tr": "Müşteri ve araştırma işlerini izleme riskini azaltmak için."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Şifreli sanal disk kasaları oluşturmak ve USB/disk sürücülerini korumak için şifreleme aracı.",
          "en": "Free disk encryption utility for creating encrypted virtual volumes or securing drives."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Sistem dosyalarının anlık görüntülerini alarak olası sorunlarda sistemi geri döndüren yedekleme aracı.",
          "en": "System restore utility creating incremental filesystem snapshots via rsync or BTRFS."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Cihaz ve hesap ayrımını yapın",
          "en": "Separate devices and accounts"
        },
        "text": {
          "tr": "İş için ayrı kullanıcı hesabı veya ayrı profil kullanın; kişisel ve kurumsal bulut hesaplarını karıştırmayın, kurumsal parolaları ayrı kasada tutun.",
          "en": "Use a separate work user account or profile; do not mix personal and corporate cloud accounts, and keep corporate passwords in a separate vault."
        }
      },
      {
        "title": {
          "tr": "VPN ve çok faktörlü doğrulamayı doğrulayın",
          "en": "Verify VPN and multi-factor authentication"
        },
        "text": {
          "tr": "Kurumsal VPN istemcisini veya kendi WireGuard profilinizi kurun; MFA uygulamasıyla oturum açmayı ve bağlantı kesildiğinde ne olacağını test edin.",
          "en": "Install the corporate VPN client or your own WireGuard profile; test signing in with an MFA app and what happens when the tunnel drops."
        }
      },
      {
        "title": {
          "tr": "Toplantı ve ekran paylaşımı ayarları",
          "en": "Meeting and screen-sharing settings"
        },
        "text": {
          "tr": "Jitsi veya kurumsal toplantı aracında ekran paylaşımı, bekleme odası, kayıt izni ve bildirim gizleme ayarlarını yapın; yanlış pencere paylaşımını önlemek için temiz masaüstü kullanın.",
          "en": "Configure screen sharing, waiting rooms, recording consent, and notification hiding in Jitsi or your corporate meeting tool; use a clean desktop to avoid sharing the wrong window."
        }
      },
      {
        "title": {
          "tr": "Dosya eşitleme ve çevrimdışı erişim",
          "en": "File sync and offline access"
        },
        "text": {
          "tr": "Nextcloud veya Syncthing ile kritik dosyaları seçerek eşitleyin; çakışma kurallarını ve yerel disk alanını kontrol edin.",
          "en": "Selectively sync critical files with Nextcloud or Syncthing; check conflict rules and local disk space."
        }
      },
      {
        "title": {
          "tr": "Ev ağı ve fiziksel güvenlik",
          "en": "Home network and physical security"
        },
        "text": {
          "tr": "Yönlendirici yönetici parolasını değiştirin, WPA3/WPA2 kullanın, dizüstü ekran kilidini kısaltın ve cihaz kaybolursa erişim iptal adımlarını yazın.",
          "en": "Change the router admin password, use WPA3/WPA2, shorten the laptop screen-lock timeout, and document access revocation if a device is lost."
        }
      },
      {
        "title": {
          "tr": "Bağlantı sorunları için teşhis kutusu",
          "en": "Diagnostics kit for connection problems"
        },
        "text": {
          "tr": "Toplantı öncesi bağlantı testi için hız, gecikme ve DNS kontrol komutlarını öğrenin; yedek internet (mobil erişim noktası) planınız olsun.",
          "en": "Learn speed, latency, and DNS check commands for pre-meeting tests; keep a backup internet plan such as a mobile hotspot."
        }
      },
      {
        "title": {
          "tr": "Uç nokta disk şifrelemesi ve otomatik güncellemeyi doğrulayın",
          "en": "Verify endpoint disk encryption and automatic updates"
        },
        "text": {
          "tr": "Dizüstü diskinde şifrelemenin açık olduğunu, güvenlik güncellemelerinin otomatik yüklendiğini ve ekran kilidinin kısa sürede devreye girdiğini kontrol edin.",
          "en": "Check that laptop disk encryption is on, security updates install automatically, and the screen locks after a short idle period."
        }
      },
      {
        "title": {
          "tr": "Kurumsal cihaz yönetimi uyumluluğunu test edin",
          "en": "Test corporate device-management compatibility"
        },
        "text": {
          "tr": "İşverenin MDM, EDR veya sertifika tabanlı VPN istemcisinin Linux'ta çalışıp çalışmadığını BT ekibiyle doğrulayın; çalışmıyorsa sanal makine veya ayrılmış cihaz seçeneğini yazılı hale getirin.",
          "en": "Confirm with IT whether the employer's MDM, EDR, or certificate-based VPN client runs on Linux; if not, document the virtual-machine or dedicated-device option."
        }
      },
      {
        "title": {
          "tr": "Ev yönlendiricisini ve çalışma ağını sertleştirin",
          "en": "Harden the home router and work network"
        },
        "text": {
          "tr": "Yönlendirici yönetim parolasını değiştirin, bellenimi güncelleyin, WPA3/WPA2 kullanın ve akıllı ev cihazlarını misafir ağına alarak iş bilgisayarından ayırın.",
          "en": "Change the router admin password, update firmware, use WPA3/WPA2, and move smart-home devices to a guest network separated from the work computer."
        }
      },
      {
        "title": {
          "tr": "İş verisinin yedeğini ve geri yüklemeyi test edin",
          "en": "Test work-data backup and restore"
        },
        "text": {
          "tr": "Kurumsal bulut dışında şifreli yerel yedek alın, geri yükleme parolasını güvenli kasada saklayın ve kritik bir dosyayı başka cihazda geri yükleyerek doğrulayın.",
          "en": "Keep an encrypted local backup in addition to corporate cloud storage, store the restore passphrase in a secure vault, and verify by restoring a critical file on another device."
        }
      },
      {
        "title": {
          "tr": "Ev ofis ergonomisi ve erişilebilirliği düzenleyin",
          "en": "Arrange home-office ergonomics and accessibility"
        },
        "text": {
          "tr": "Monitör üst kenarını göz hizasına getirin, klavye ve fareyi rahat konumlandırın; mola hatırlatıcısı kurun ve gerekirse ekran büyütme/yüksek karşıtlık ayarlarını etkinleştirin.",
          "en": "Place the top of the monitor at eye level, position keyboard and mouse comfortably, set break reminders, and enable magnification or high contrast if needed."
        }
      },
      {
        "title": {
          "tr": "Seyahat ve sınır ötesi çalışma kurallarını netleştirin",
          "en": "Clarify travel and cross-border work rules"
        },
        "text": {
          "tr": "Halka açık ağlarda VPN zorunluluğu, yurt dışından kurumsal sisteme erişim kısıtları ve cihaz kaybında bildirim adresini öğrenin; yedek çevrimdışı erişim için kritik dosyaları şifreli tutun.",
          "en": "Learn the VPN requirement on public networks, restrictions on accessing corporate systems from abroad, and the incident contact for a lost device; keep critical offline files encrypted."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install wireguard keepassxc thunderbird",
        "note": {
          "tr": "VPN, parola kasası ve e-posta istemcisi.",
          "en": "VPN, password vault, and email client."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.signal.Signal im.riot.Riot org.jitsi.jitsi-meet",
        "note": {
          "tr": "Şifreli mesajlaşma ve toplantı.",
          "en": "Encrypted messaging and meetings."
        }
      },
      {
        "label": {
          "tr": "Bağlantı testi",
          "en": "Connection test"
        },
        "cmd": "ping -c 4 1.1.1.1 && resolvectl status",
        "note": {
          "tr": "Gecikme ve DNS çözümlemesini kontrol eder.",
          "en": "Checks latency and DNS resolution."
        }
      },
      {
        "label": {
          "tr": "Thunderbird — APT (Debian/Ubuntu)",
          "en": "Thunderbird — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install thunderbird",
        "note": {
          "tr": "Thunderbird için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Thunderbird."
        }
      },
      {
        "label": {
          "tr": "Mumble — APT (Debian/Ubuntu)",
          "en": "Mumble — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install mumble",
        "note": {
          "tr": "Mumble için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Mumble."
        }
      },
      {
        "label": {
          "tr": "Mattermost — Flatpak",
          "en": "Mattermost — Flatpak"
        },
        "cmd": "flatpak install flathub com.mattermost.Desktop",
        "note": {
          "tr": "Mattermost için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Mattermost."
        }
      }
    ],
    "checklist": {
      "tr": [
        "İş ve kişisel hesaplar ayrıldı",
        "VPN ve MFA test edildi",
        "Ekran paylaşımı ve bildirim gizleme ayarlandı",
        "Kritik dosyalar çevrimdışı erişilebilir",
        "Kayıp cihaz erişim iptali yazıldı",
        "Disk şifrelemesi, ekran kilidi ve otomatik güncelleme etkin",
        "MDM/EDR/VPN istemci uyumluluğu BT ile doğrulandı",
        "Ev yönlendiricisi güncel ve misafir ağı ayrılmış",
        "Şifreli yerel yedek başka cihazda geri yüklendi",
        "Kayıp cihaz bildirim ve oturum iptali adımları yazılı"
      ],
      "en": [
        "Work and personal accounts separated",
        "VPN and MFA tested",
        "Screen sharing and notification hiding configured",
        "Critical files available offline",
        "Lost-device revocation documented",
        "Disk encryption, screen lock, and automatic updates enabled",
        "MDM/EDR/VPN client compatibility confirmed with IT",
        "Home router updated and guest network separated",
        "Encrypted local backup restored on another device",
        "Lost-device reporting and session revocation steps documented"
      ]
    },
    "pitfalls": {
      "tr": [
        "Toplantıda tüm masaüstünü paylaşmak özel veya gizli pencereleri ifşa eder.",
        "Kurumsal parolayı kişisel tarayıcıda kaydetmek cihaz kaybında riski büyütür.",
        "Halka açık Wi-Fi'da VPN olmadan kurumsal sisteme girmek trafiği açar.",
        "İş bilgisayarında kişisel tarayıcı profili ve kişisel bulut hesabı kullanmak kurumsal veriyi dışarı sızdırır.",
        "Ev yönlendiricisinin varsayılan yönetici parolasıyla kalması tüm ev ağını savunmasız bırakır.",
        "Şifreli yedek parolasını cihazın kendisinde saklamak cihaz kaybında yedeği de erişilemez kılar."
      ],
      "en": [
        "Sharing the whole desktop in a meeting exposes private or confidential windows.",
        "Saving corporate passwords in a personal browser increases risk if the device is lost.",
        "Signing into corporate systems on public Wi-Fi without a VPN exposes traffic.",
        "Using a personal browser profile and cloud account on the work computer leaks corporate data.",
        "Leaving the home router on its default admin password exposes the entire home network.",
        "Storing the encrypted-backup passphrase on the device itself makes the backup inaccessible if the device is lost."
      ]
    },
    "articles": [
      "opsec-and-digital-privacy-guide",
      "privacy-and-security-guide",
      "build-your-own-vpn-server",
      "open-source-communication-community-tools",
      "digital-censorship-bypass-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "self-hosted-email-server",
      "linux-firewall-and-networking-basics",
      "linux-terminal-guide",
      "software-supply-chain-security-provenance-guide"
    ],
    "categories": [
      "privacy",
      "internet",
      "networking",
      "system",
      "office",
      "virtualization"
    ],
    "related": [
      "office",
      "ngo",
      "developers",
      "smallbusiness",
      "accessibility",
      "security"
    ]
  },
  {
    "id": "family",
    "icon": "baby",
    "tone": "teal",
    "group": "society",
    "readMinutes": 104,
    "title": {
      "tr": "Aileler ve Çocuklar",
      "en": "Families & Children"
    },
    "subtitle": {
      "tr": "Güvenli çocuk profili, eğitim oyunları ve aile içi ekran dengesi",
      "en": "Safe child profiles, educational games, and healthy screen balance at home"
    },
    "summary": {
      "tr": "Çocuklar için güvenli ve reklamsız öğrenme araçları, ebeveyn kontrolleri, aile medya merkezi ve ortak cihaz düzeni.",
      "en": "Safe, ad-free learning tools for children, parental controls, a family media centre, and shared-device rules."
    },
    "overview": {
      "tr": [
        "Çocukların ekran başında geçirdiği süre arttıkça reklam, veri toplama ve uygunsuz içerik riskleri de büyür. Açık kaynak eğitim oyunları ve medya araçları reklam takibi içermez, içerik üzerinde ebeveyn denetimi sağlar ve çocuğun yaşına uygun bir ortam kurmayı kolaylaştırır.",
        "Bu paket; çocuk hesabı ve ebeveyn denetimi, okul öncesi öğrenme oyunları, çevrimdışı ansiklopedi ve kütüphane, aile film arşivi ve ekran süresi kurallarını birlikte ele alır. Amaç yasaklarla değil, güvenli sınırlar ve birlikte kullanılan içeriklerle sağlıklı bir dijital düzen kurmaktır.",
        "Ailelerde teknoloji kullanımı yasaklardan çok alışkanlıklarla şekillenir. Çocukların yaşına uygun içerik, ekran süresi ve cihaz kullanımı; ebeveynlerin de aynı kurallara uyması ve çocukla açıkça konuşulmasıyla sürdürülebilir. Aile takvimi, ödev düzeni ve ortak film/book saati gibi olumlu alışkanlıklar denetimden daha etkilidir.",
        "İkinci katmanda aile verisi, fotoğraf arşivi ve çevrimiçi güvenlik öne çıkar. Çocuk fotoğrafları ve sağlık bilgileri erişimi sınırlı bir arşivde yedeklenmeli; aile üyeleri arasında basit bir parola ve dolandırıcılık farkındalığı oluşturulmalıdır. Akıllı TV, oyun konsolu ve öğrenci hesaplarındaki gereksiz izinler düzenli gözden geçirilmelidir."
      ],
      "en": [
        "As children spend more time on screens, risks from advertising, data collection, and inappropriate content grow. Open-source educational games and media tools carry no ad tracking, let parents supervise content, and make it easier to create an age-appropriate environment.",
        "This pack combines child accounts and parental controls, early-learning games, offline encyclopedias and libraries, a family movie archive, and screen-time rules. The goal is not bans but healthy digital habits built on safe boundaries and shared content.",
        "In families, technology use is shaped by habits more than bans. Age-appropriate content, screen time, and device use become sustainable when parents follow the same rules and discuss them openly with children. Positive routines such as family calendars, homework time, and shared movie or reading time work better than surveillance.",
        "At the second layer, family data, photo archives, and online safety come forward. Children's photos and health information should be backed up in an access-restricted archive, and simple password and scam awareness should be built among family members. Unnecessary permissions on smart TVs, game consoles, and school accounts should be reviewed regularly."
      ]
    },
    "outcomes": {
      "tr": [
        "Çocuklar için reklamsız ve yaşa uygun bir ortam kurmak",
        "Ekran süresi ve uygulama erişimini denetlemek",
        "Aile medya ve öğrenme arşivini güvenle yönetmek",
        "Çocukla birlikte belirlenen şeffaf ekran süresi ve cihaz kuralları oluşturmak",
        "Aile fotoğraf ve belge arşivini yedekli ve özel tutmak",
        "Aile üyelerini kimlik avı ve dolandırıcılık girişimlerine karşı bilinçlendirmek"
      ],
      "en": [
        "Create an ad-free, age-appropriate environment for children",
        "Supervise screen time and app access",
        "Manage a family media and learning archive safely",
        "Create transparent screen-time and device rules agreed together with the child",
        "Keep the family photo and document archive backed up and private",
        "Make family members aware of phishing and scam attempts"
      ]
    },
    "distros": [
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Tanıdık ve renkli masaüstü, kolay kullanıcı hesapları ve ebeveyn denetimi araçlarıyla aile bilgisayarına uygundur.",
          "en": "Suitable for a family computer with a familiar, colourful desktop, easy user accounts, and parental control tools."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Geniş donanım ve ebeveyn denetimi desteğiyle oturum açma, zaman sınırı ve web filtreleme araçlarını kolayca kurar.",
          "en": "Easily sets up sign-in, time limits, and web-filtering tools with broad hardware and parental-control support."
        }
      },
      {
        "id": "raspberry-pi-os",
        "reason": {
          "tr": "Düşük maliyetli Raspberry Pi üzerinde çocuklar için öğrenme ve medya merkezi kurmaya uygundur.",
          "en": "Well-suited to building a learning and media centre for children on a low-cost Raspberry Pi."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı yapısı ve düşük bakım yüküyle aile bilgisayarında yıllarca güvenli güncelleme alarak çalışır.",
          "en": "Runs for years on the family computer with stable security updates and low maintenance."
        }
      },
      {
        "id": "zorin-os",
        "reason": {
          "tr": "Çocuk ve ebeveynler için tanıdık arayüz, ebeveyn kontrolü araçları ve hazır eğitim uygulamalarıyla kolay kullanım sunar.",
          "en": "Offers easy use for children and parents with a familiar interface, parental-control tools, and ready educational apps."
        }
      },
      {
        "id": "mx-linux",
        "reason": {
          "tr": "Hafif masaüstü ve kurtarma araçlarıyla eski aile bilgisayarlarını yeniden günlük kullanıma kazandırır.",
          "en": "Brings older family computers back into daily use with a lightweight desktop and recovery tools."
        }
      }
    ],
    "apps": [
      {
        "id": "gcompris-qt",
        "role": {
          "tr": "Okul öncesi ve ilkokul çocukları için matematik, okuma ve mantık etkinlikleri içeren reklamsız oyun paketi.",
          "en": "Ad-free activity suite with maths, reading, and logic games for preschool and primary children."
        }
      },
      {
        "id": "tuxpaint",
        "role": {
          "tr": "Küçük çocukların yaratıcı resim yapmasını ve ses efektleriyle oynamasını sağlayan basit boyama aracı.",
          "en": "Simple drawing tool that lets young children paint creatively and play with sound effects."
        }
      },
      {
        "id": "scratch",
        "role": {
          "tr": "Çocukların bloklarla hikâye, oyun ve animasyon tasarlayarak kodlamayı öğrenmesi için.",
          "en": "Lets children learn coding by designing stories, games, and animations with blocks."
        }
      },
      {
        "id": "kiwix",
        "role": {
          "tr": "İnternet olmadan çalışan çocuk ansiklopedisi ve eğitim içerikleri için.",
          "en": "Offline children's encyclopedia and educational content."
        }
      },
      {
        "id": "calibre",
        "role": {
          "tr": "Çocuk e-kitaplarını düzenlemek ve okuma listeleri oluşturmak için.",
          "en": "Organise children's e-books and create reading lists."
        }
      },
      {
        "id": "kodi",
        "role": {
          "tr": "Aile filmlerini ve çizgi filmleri TV'de düzenli bir kütüphaneden oynatmak için.",
          "en": "Play family films and cartoons from an organised library on the TV."
        }
      },
      {
        "id": "firefox",
        "role": {
          "tr": "Ebeveyn denetimi eklentileriyle çocuklar için filtrelenmiş web erişimi sağlamak için.",
          "en": "Offer filtered web access for children with parental-control extensions."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Çocukların yanlışlıkla bozduğu sistemi hızlıca geri almak için.",
          "en": "Quickly restore the system after accidental damage by children."
        }
      },
      {
        "id": "kturtle",
        "role": {
          "tr": "Kaplumbağa grafiğiyle programlama mantığını eğlenceli biçimde öğreten KDE uygulaması.",
          "en": "A KDE app that teaches programming logic playfully through turtle graphics."
        }
      },
      {
        "id": "kgeography",
        "role": {
          "tr": "Ülke, başkent, bayrak ve bölge bilgilerini interaktif haritalarla öğreten coğrafya aracı.",
          "en": "A geography tool that teaches countries, capitals, flags, and regions with interactive maps."
        }
      },
      {
        "id": "klettres",
        "role": {
          "tr": "Abece Öğreticisi",
          "en": "Learn The Alphabet"
        }
      },
      {
        "id": "tuxtype",
        "role": {
          "tr": "Çocuklara klavye kullanımını oyunlarla öğreten eğlenceli yazma oyunu.",
          "en": "A fun typing game that teaches keyboarding to children through games."
        }
      },
      {
        "id": "stellarium",
        "role": {
          "tr": "Gökyüzünü gerçek konumunuza göre 3B gezegenlikte canlandıran astronomi programı.",
          "en": "A planetarium that renders the night sky in 3D for your real location and time."
        }
      },
      {
        "id": "vlc",
        "role": {
          "tr": "Neredeyse tüm video, ses ve ağ akışı formatlarını ek kodek gerektirmeden oynatan klasik oynatıcı.",
          "en": "Versatile open-source media player handling virtually every video, audio, and stream format."
        }
      },
      {
        "id": "gimp",
        "role": {
          "tr": "Fotoğraf rötuşu, katmanlı görsel düzenleme ve grafik tasarım için güçlü piksel editörü.",
          "en": "GNU Image Manipulation Program for photo retouching, compositing, and raster graphics."
        }
      },
      {
        "id": "anki",
        "role": {
          "tr": "Aralıklı tekrar yöntemini kullanarak kelime ve bilgi ezberlemeyi kolaylaştıran kart uygulaması.",
          "en": "A spaced-repetition flashcard application that makes memorising vocabulary and facts efficient."
        }
      }
    ],
    "extras": [
      {
        "id": "gnome-clocks",
        "role": {
          "tr": "Ekran süresi ve yatma saati hatırlatıcıları için."
        }
      },
      {
        "id": "paper-clip",
        "role": {
          "tr": "Çocukların yazdığı kısa notları saklamak için."
        }
      },
      {
        "id": "localsend",
        "role": {
          "tr": "Aile cihazları arasında fotoğraf ve ödev göndermek için."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Parolalarınızı bulut yerine yerel .kdbx kasalarında şifreli saklayan çevrimdışı yönetici.",
          "en": "Offline, local-first password manager storing vaults in strongly encrypted .kdbx files."
        }
      },
      {
        "id": "pika-backup",
        "role": {
          "tr": "Borg tabanlı, zamanlanmış ve artımlı yedekleri yönetmek için sade GNOME uygulaması.",
          "en": "A simple GNOME application for managing scheduled, incremental Borg-based backups."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Çocuk hesabı ve yaş sınırı tanımlayın",
          "en": "Create child accounts and age limits"
        },
        "text": {
          "tr": "Her çocuk için standart kullanıcı olmayan ayrı hesap açın; uygulama mağazası erişimini sınırlayın ve yaşa uygun ekran süresi kurallarını belirleyin.",
          "en": "Create a separate non-admin account for each child; restrict app-store access and agree on age-appropriate screen-time rules."
        }
      },
      {
        "title": {
          "tr": "Eğitim oyunlarını kurun",
          "en": "Install educational games"
        },
        "text": {
          "tr": "Gcompris, Tux Paint ve Scratch'i çocuk hesabına kurun; internet bağlantısı gerektirmeden çalıştıklarını doğrulayın.",
          "en": "Install Gcompris, Tux Paint, and Scratch for the child account; verify they work without an internet connection."
        }
      },
      {
        "title": {
          "tr": "Çevrimdışı kütüphane ve medya oluşturun",
          "en": "Build an offline library and media archive"
        },
        "text": {
          "tr": "Kiwix ve Calibre ile yaşa uygun içerikleri indirin; Kodi'de aile filtreli bir medya kütüphanesi kurun.",
          "en": "Download age-appropriate content with Kiwix and Calibre; set up a family-filtered media library in Kodi."
        }
      },
      {
        "title": {
          "tr": "Web ve reklam engelleme ayarları",
          "en": "Configure web and ad blocking"
        },
        "text": {
          "tr": "Çocuk hesabında tarayıcıyı açılış sayfası ve eklentilerle sınırlayın; ağ düzeyinde DNS filtreleme kullanmayı değerlendirin.",
          "en": "Restrict the browser with a home page and extensions in the child account; consider network-level DNS filtering."
        }
      },
      {
        "title": {
          "tr": "Ortak cihaz ve yedekleme düzeni",
          "en": "Shared-device and backup routine"
        },
        "text": {
          "tr": "Çocukların ödev ve fotoğraflarını düzenli yedekleyin; sistem değişikliklerinden önce Timeshift anlık görüntüsü alın.",
          "en": "Regularly back up children's homework and photos; take a Timeshift snapshot before system changes."
        }
      },
      {
        "title": {
          "tr": "Birlikte kullanım kuralları koyun",
          "en": "Agree on shared-use rules"
        },
        "text": {
          "tr": "Ekran süresini ödül veya ceza yerine aile takvimiyle planlayın; çocuğun yaşına göre içerik seçimine dahil edin ve ebeveyn denetimini şeffaf biçimde açıklayın.",
          "en": "Plan screen time with a family calendar rather than rewards or punishments; involve the child in content choices by age and explain parental controls transparently."
        }
      },
      {
        "title": {
          "tr": "Yaşa uygun ekran süresi ve cihaz kurallarını birlikte yazın",
          "en": "Write age-appropriate screen-time and device rules together"
        },
        "text": {
          "tr": "Hangi saatlerde, hangi odada ve ne kadar süreyle kullanılacağını; ödev, uyku ve aile zamanı istisnalarını çocukla birlikte belirleyin ve görünür bir yere asın.",
          "en": "Agree with the child on when, where, and for how long devices are used, including homework, sleep, and family-time exceptions, and post the rules somewhere visible."
        }
      },
      {
        "title": {
          "tr": "Aile parola ve dolandırıcılık farkındalığı oluşturun",
          "en": "Build family password and scam awareness"
        },
        "text": {
          "tr": "Aile üyelerine ortak bir parola kasası kullanmayı öğretin, şüpheli mesajlarda tıklamadan önce sorulacak bir aile kuralı belirleyin ve banka/kimlik bilgilerini asla mesajla paylaşmamalarını vurgulayın.",
          "en": "Teach family members to use a shared password vault, set a family rule to ask before clicking suspicious messages, and stress never sharing bank or identity details by message."
        }
      },
      {
        "title": {
          "tr": "Fotoğraf ve belge arşivini özel biçimde yedekleyin",
          "en": "Back up photos and documents privately"
        },
        "text": {
          "tr": "Telefon ve kamera fotoğraflarını şifreli harici disk ile ayrı bir çevrimdışı kopyaya aktarın; yalnızca aileyle paylaşılan bağlantılar için süreli ve parola korumalı paylaşım kullanın.",
          "en": "Copy phone and camera photos to an encrypted external disk and a separate offline copy; use expiring, password-protected links for family-only sharing."
        }
      },
      {
        "title": {
          "tr": "TV, konsol ve akıllı cihaz izinlerini gözden geçirin",
          "en": "Review TV, console, and smart-device permissions"
        },
        "text": {
          "tr": "Akıllı TV'de izleme/veri toplama izinlerini kapatın, çocuk profili oluşturun ve oyun konsollarında ödeme bilgisi kaydetmeyin; gereksiz uygulamaları kaldırın.",
          "en": "Turn off viewing/data-collection permissions on the smart TV, create a child profile, and avoid saving payment details on game consoles; remove unnecessary apps."
        }
      },
      {
        "title": {
          "tr": "Ödev ve ekransız zaman dengesini kurun",
          "en": "Balance homework and screen-free time"
        },
        "text": {
          "tr": "Ödev için belirli bir çalışma alanı ve süre belirleyin, molalarda ekranı kapatın; haftada bir akşamı ortak oyun/kitap/yürüyüş zamanı olarak planlayın.",
          "en": "Set a dedicated homework space and time, switch screens off during breaks, and plan one evening a week as shared game, reading, or walking time."
        }
      },
      {
        "title": {
          "tr": "Cihaz kaybı ve acil durum planı yapın",
          "en": "Make a device-loss and emergency plan"
        },
        "text": {
          "tr": "Telefon ve tabletlerde ekran kilidi, konum bulma ve uzaktan silmeyi açın; aile üyelerinin acil durumda ulaşacağı kişi listesini ve hesap kurtarma bilgilerini güvenli yerde saklayın.",
          "en": "Enable screen lock, find-my-device, and remote wipe on phones and tablets; store the family emergency contact list and account recovery details in a safe place."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Mint",
          "en": "Ubuntu / Mint"
        },
        "cmd": "sudo apt install gcompris-qt tuxpaint calibre",
        "note": {
          "tr": "Çocuklara yönelik eğitim ve okuma araçları.",
          "en": "Educational and reading tools for children."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.kiwix.desktop org.kde.kdenlive org.gnome.clocks",
        "note": {
          "tr": "Kiwix ve ek aile araçları.",
          "en": "Kiwix and additional family tools."
        }
      },
      {
        "label": {
          "tr": "Ebeveyn denetimi",
          "en": "Parental controls"
        },
        "cmd": "sudo apt install malcontent",
        "note": {
          "tr": "GNOME ebeveyn denetimi aracı; uygulama ve süre sınırları için.",
          "en": "GNOME parental control tool for app and time limits."
        }
      },
      {
        "label": {
          "tr": "KTurtle — APT (Debian/Ubuntu)",
          "en": "KTurtle — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install kturtle",
        "note": {
          "tr": "KTurtle için doğrulanmış kurulum komutu.",
          "en": "Verified install command for KTurtle."
        }
      },
      {
        "label": {
          "tr": "KGeography — APT (Debian/Ubuntu)",
          "en": "KGeography — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install kgeography",
        "note": {
          "tr": "KGeography için doğrulanmış kurulum komutu.",
          "en": "Verified install command for KGeography."
        }
      },
      {
        "label": {
          "tr": "KLettres — Flatpak",
          "en": "KLettres — Flatpak"
        },
        "cmd": "flatpak install flathub org.kde.klettres.desktop",
        "note": {
          "tr": "KLettres için doğrulanmış kurulum komutu.",
          "en": "Verified install command for KLettres."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Çocuk hesapları ayrıldı",
        "Eğitim oyunları çevrimdışı çalışıyor",
        "Çevrimdışı kütüphane kuruldu",
        "Web filtreleme ve ekran süresi ayarlandı",
        "Aile yedekleme düzeni kuruldu",
        "Ekran süresi ve cihaz kuralları çocukla birlikte yazıldı",
        "Aile parola kasası ve dolandırıcılık kuralı belirlendi",
        "Fotoğraf/belge arşivi şifreli ve çevrimdışı yedekli",
        "TV/konsol çocuk profili ve gereksiz izinler kapatıldı",
        "Cihaz kaybı, uzaktan silme ve acil durum listesi hazır"
      ],
      "en": [
        "Child accounts separated",
        "Educational games work offline",
        "Offline library installed",
        "Web filtering and screen time configured",
        "Family backup routine set up",
        "Screen-time and device rules written together with the child",
        "Family password vault and scam rule established",
        "Photo/document archive encrypted and backed up offline",
        "TV/console child profile set and unnecessary permissions disabled",
        "Device-loss, remote-wipe, and emergency contact plan ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "Ebeveyn denetimini çocuğa haber vermeden katı biçimde uygulamak güveni zedeler.",
        "Çocuk hesabına yönetici yetkisi vermek güvenlik ayarlarını anlamsız kılar.",
        "İnternetsiz çalışma testi yapmamak kırsal veya kesintili bağlantıda sorun çıkarır.",
        "Çocuğun yaşına uygun olmayan içerikleri yalnızca teknik filtreyle engellemeye çalışmak yeterli olmaz; açık konuşma ve birlikte izleme gerekir.",
        "Aile fotoğraflarını herkese açık bulut bağlantısıyla paylaşmak çocuk mahremiyetini riske atar.",
        "Ebeveyn hesabının parolasını çocukla paylaşmak ebeveyn kontrolü ayarlarını işlevsiz kılar."
      ],
      "en": [
        "Enforcing strict parental controls without telling the child undermines trust.",
        "Giving admin rights to a child account defeats security settings.",
        "Not testing offline operation causes problems on rural or intermittent connections.",
        "Trying to block inappropriate content for a child's age with technical filters alone is not enough; open conversation and co-viewing are needed.",
        "Sharing family photos through public cloud links risks children's privacy.",
        "Sharing the parent account password with the child makes parental-control settings ineffective."
      ]
    },
    "articles": [
      "privacy-and-security-guide",
      "opsec-and-digital-privacy-guide",
      "linux-installation-guide",
      "windows-macos-privacy-hardening-guide",
      "digital-forensics-incident-response-guide",
      "linux-backup-and-data-recovery",
      "linux-firewall-and-networking-basics",
      "linux-gaming-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-hardware-drivers-troubleshooting"
    ],
    "categories": [
      "education",
      "gaming",
      "privacy",
      "system",
      "multimedia",
      "internet"
    ],
    "related": [
      "home",
      "students",
      "lowspec",
      "accessibility",
      "writer",
      "gamer"
    ]
  },
  {
    "id": "accessibility",
    "icon": "accessibility",
    "tone": "amber",
    "group": "society",
    "readMinutes": 112,
    "title": {
      "tr": "Erişilebilirlik İhtiyacı Olanlar",
      "en": "People with Accessibility Needs"
    },
    "subtitle": {
      "tr": "Ekran okuyucu, kontrast, büyütme ve klavye odaklı kullanım",
      "en": "Screen reader, contrast, magnification, and keyboard-first use"
    },
    "summary": {
      "tr": "Görme, işitme ve motor erişilebilirlik ihtiyaçları için ekran okuyucu, yüksek kontrast, büyütme, konuşma ve uyarlanabilir girdi araçları.",
      "en": "Screen reader, high contrast, magnification, speech, and adaptive input tools for visual, hearing, and motor accessibility needs."
    },
    "overview": {
      "tr": [
        "Erişilebilirlik yalnızca bir ayar değil, bilgisayarı kullanabilmenin ön koşuludur. Görme engeli olan kullanıcılar için ekran okuyucu ve Braille desteği, az gören kullanıcılar için büyütme ve yüksek kontrast, motor güçlüğü için klavye yapışkan tuşları ve alternatif işaretçi araçları, işitme engeli için görsel bildirimler ve altyazı kritik önemdedir.",
        "Bu paket, erişilebilirlik tercihlerini kalıcı hale getirmeyi, ekran okuyucu ve metin okuma araçlarını test etmeyi, uyarlanabilir klavye/fare ayarlarını yapmayı ve web sitelerinde erişilebilir içerik üretmeyi kapsar. Linux masaüstleri bu konuda güçlü seçenekler sunar; ancak her uygulamanın erişilebilirlik kalitesi farklıdır, bu yüzden günlük kullandığınız uygulamaları önceden deneyin.",
        "Erişilebilirlik yalnızca ekran okuyucu açmak değildir; büyütme, yüksek karşıtlık, renk körlüğü paletleri, altyazı, klavye ile tam gezinme, ekran klavyesi, anahtar (switch) erişimi ve braille ekran gibi araçların günlük kullanılan uygulamalarla birlikte çalışması gerekir. Bu nedenle testler gerçek görevler üzerinden yapılmalıdır.",
        "İkinci katmanda ayarların kalıcılığı, destek ağı ve olağan durum planı öne çıkar. Güncelleme veya yeni oturum açılışında erişilebilirlik tercihlerinin kaybolmaması, acil durumda güvenilir kişiye ulaşma ve cihaz arızalandığında yedek cihazda aynı düzeni kurma adımları yazılı olmalıdır. Donanım uyumluluğu ve garanti/servis erişimi de satın alma öncesi kontrol edilmelidir."
      ],
      "en": [
        "Accessibility is not just a setting; it is a precondition for using a computer. Screen readers and Braille support for blind users, magnification and high contrast for low-vision users, sticky keys and alternative pointer tools for motor difficulties, and visual notifications and captions for hearing loss are all critical.",
        "This pack covers making accessibility preferences persistent, testing screen readers and text-to-speech tools, configuring adaptive keyboard and mouse settings, and producing accessible content. Linux desktops offer strong options here, but accessibility quality varies by app, so test the applications you rely on beforehand.",
        "Accessibility is not just turning on a screen reader: magnification, high contrast, colour-blind palettes, captions, full keyboard navigation, on-screen keyboard, switch access, and braille displays must work together with the apps used daily. Tests should therefore be built around real tasks.",
        "At the second layer, persistence of settings, support networks, and contingency planning come forward. Preferences must survive updates and new logins; reaching a trusted contact in an emergency and recreating the same setup on a backup device must be written down. Hardware compatibility and warranty/service access should also be checked before purchase."
      ]
    },
    "outcomes": {
      "tr": [
        "Ekran okuyucu ve konuşma araçlarını güvenle kullanmak",
        "Kontrast, yazı boyutu ve büyütme tercihlerini kalıcı yapmak",
        "Klavye ve alternatif girdilerle bilgisayarı bağımsız kullanmak",
        "Erişilebilirlik tercihlerini oturumlar ve güncellemeler arasında kalıcı kılmak",
        "Günlük uygulamalarda ekran okuyucu, büyütme ve klavye akışını doğrulamak",
        "Acil durum, yedek cihaz ve destek ağı planını hazır tutmak"
      ],
      "en": [
        "Use screen readers and speech tools confidently",
        "Make contrast, font size, and magnification preferences persistent",
        "Use the computer independently with keyboard and alternative input",
        "Keep accessibility preferences persistent across sessions and updates",
        "Verify screen-reader, magnification, and keyboard flows in daily apps",
        "Keep an emergency, backup-device, and support-network plan ready"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "GNOME erişilebilirlik araçları, Orca ekran okuyucu ve geniş sürücü desteğiyle en olgun masaüstü deneyimini sunar.",
          "en": "Offers the most mature desktop experience with GNOME accessibility tools, the Orca screen reader, and broad driver support."
        }
      },
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Cinnamon'da yüksek kontrast, büyük yazı tipleri ve klavye ayarlarına kolay erişim sağlar.",
          "en": "Provides easy access to high contrast, large fonts, and keyboard settings in Cinnamon."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı yapısı ve uzun destek süresiyle kurumsal veya bakım gerektiren kişisel kullanım için güvenilir.",
          "en": "Reliable for institutional or care-dependent personal use with a stable base and long support."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel GNOME erişilebilirlik araçları ve aktif ekran okuyucu geliştirmeleriyle yeni donanımda iyi uyum sunar.",
          "en": "Offers good compatibility on new hardware with current GNOME accessibility tools and active screen-reader development."
        }
      },
      {
        "id": "zorin-os",
        "reason": {
          "tr": "Büyük simge, yüksek karşıtlık ve basit masaüstü seçenekleriyle az gören veya yeni başlayan kullanıcılar için rahattır.",
          "en": "Comfortable for low-vision or novice users with large icons, high contrast, and simple desktop options."
        }
      },
      {
        "id": "mx-linux",
        "reason": {
          "tr": "Hafif Xfce masaüstü ve düşük kaynak kullanımıyla eski erişilebilirlik donanımlarında akıcı çalışır.",
          "en": "Runs smoothly on older accessibility hardware thanks to the lightweight Xfce desktop and low resource use."
        }
      }
    ],
    "apps": [
      {
        "id": "gnome-contrast",
        "role": {
          "tr": "Düşük görüş için yüksek kontrastlı renk paletlerini hızlıca açıp kapatmak için.",
          "en": "Quickly toggle high-contrast colour palettes for low vision."
        }
      },
      {
        "id": "gnome-fonts",
        "role": {
          "tr": "Yazı boyutu ve arayüz ölçeğini ihtiyaca göre büyütmek için.",
          "en": "Increase font size and interface scale to match your needs."
        }
      },
      {
        "id": "piper",
        "role": {
          "tr": "Ekrandaki metni yerel olarak seslendirmek için çevrimdışı metin okuma motoru.",
          "en": "Offline text-to-speech engine that reads on-screen text locally."
        }
      },
      {
        "id": "firefox",
        "role": {
          "tr": "Okuma modu, sayfa yakınlaştırma ve erişilebilirlik eklentileriyle konforlu web kullanımı için.",
          "en": "Comfortable web use with reading mode, page zoom, and accessibility extensions."
        }
      },
      {
        "id": "libreoffice",
        "role": {
          "tr": "Belge yazımı, ekran okuyucu uyumluluğu ve büyük ölçekli arayüzle çalışmak için.",
          "en": "Work with documents using screen-reader compatibility and a scalable interface."
        }
      },
      {
        "id": "workrave",
        "role": {
          "tr": "Tekrarlayan zorlanma ve yorgunluğu azaltmak için mola hatırlatıcıları.",
          "en": "Break reminders to reduce repetitive strain and fatigue."
        }
      },
      {
        "id": "xournalpp",
        "role": {
          "tr": "Dokunmatik ekran veya grafik tabletle el yazısı ve çizim yapmak için.",
          "en": "Handwriting and drawing with a touchscreen or graphics tablet."
        }
      },
      {
        "id": "foliate",
        "role": {
          "tr": "Yazı tipi ve satır aralığı ayarlanabilen erişilebilir e-kitap okuyucu.",
          "en": "Accessible e-book reader with adjustable font and line spacing."
        }
      },
      {
        "id": "gnome-characters",
        "role": {
          "tr": "Karakter eşlem uygulaması",
          "en": "Character map application"
        }
      },
      {
        "id": "gnome-calculator",
        "role": {
          "tr": "Aritmetik, bilimsel ve finansal hesaplamalar gerçekleştirir",
          "en": "Perform arithmetic, scientific or financial calculations"
        }
      },
      {
        "id": "redshift",
        "role": {
          "tr": "Günün saatine göre ekran renk sıcaklığını ayarlayan göz yorgunluğu aracı.",
          "en": "An eye-strain tool that adjusts screen colour temperature according to the time of day."
        }
      },
      {
        "id": "safeeyes",
        "role": {
          "tr": "Göz yorgunluğunu azaltmak için akıllı molalar planlayan açık kaynak uygulama.",
          "en": "An open-source app that schedules smart breaks to reduce eye strain."
        }
      },
      {
        "id": "rsibreak",
        "role": {
          "tr": "KDE masaüstünde düzenli kısa ve uzun molalar planlayan hatırlatıcı.",
          "en": "A reminder for KDE that schedules regular short and long breaks."
        }
      },
      {
        "id": "ksnip",
        "role": {
          "tr": "Ekran görüntüsü alıp üzerine çizim, ok ve metin eklemeyi sağlayan hafif Qt uygulaması.",
          "en": "A lightweight Qt app for taking screenshots and adding drawings, arrows, and text annotations."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "E-posta, takvim ve kişileri tek yerde toplayan açık kaynak masaüstü istemcisi.",
          "en": "An open-source desktop client that brings email, calendar, and contacts together."
        }
      },
      {
        "id": "audacious",
        "role": {
          "tr": "Winamp benzeri sade arayüzü ve düşük kaynak kullanımıyla öne çıkan hafif müzik çalar.",
          "en": "A lightweight music player with a simple Winamp-like interface and low resource use."
        }
      }
    ],
    "extras": [
      {
        "id": "freetube",
        "role": {
          "tr": "Altyazı ve oynatma hızı ayarlarıyla dikkat dağıtmayan video izleme."
        }
      },
      {
        "id": "shortwave",
        "role": {
          "tr": "İnternet radyo ve podcast dinlemek için erişilebilir arayüz."
        }
      },
      {
        "id": "gnome-clocks",
        "role": {
          "tr": "İlaç ve randevu hatırlatıcıları için."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Sistem dosyalarının anlık görüntülerini alarak olası sorunlarda sistemi geri döndüren yedekleme aracı.",
          "en": "System restore utility creating incremental filesystem snapshots via rsync or BTRFS."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Parolalarınızı bulut yerine yerel .kdbx kasalarında şifreli saklayan çevrimdışı yönetici.",
          "en": "Offline, local-first password manager storing vaults in strongly encrypted .kdbx files."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "İhtiyaç ve mevcut araçları belirleyin",
          "en": "Identify needs and current tools"
        },
        "text": {
          "tr": "Görme, işitme, motor veya bilişsel desteğe hangi durumlarda ihtiyaç duyduğunuzu ve şu an kullandığınız ekran okuyucu, büyütücü veya girdi cihazlarını yazın.",
          "en": "Describe when you need visual, hearing, motor, or cognitive support and which screen reader, magnifier, or input devices you currently use."
        }
      },
      {
        "title": {
          "tr": "Canlı USB'de erişilebilirlik oturumunu açın",
          "en": "Start an accessibility session from a live USB"
        },
        "text": {
          "tr": "Kurulumdan önce canlı oturumda ekran okuyucuyu, yüksek kontrastı ve klavye gezinmesini deneyin; ses çıkışı ve ekran okuyucu kısayollarını doğrulayın.",
          "en": "Before installing, test the screen reader, high contrast, and keyboard navigation in a live session; verify audio output and screen-reader shortcuts."
        }
      },
      {
        "title": {
          "tr": "Tercihleri kalıcı yapın",
          "en": "Make preferences persistent"
        },
        "text": {
          "tr": "Erişilebilirlik ayarlarını kullanıcı profiline kaydedin; büyük yazı tipi, yapışkan tuşlar, yavaş tuşlar, titreşimli uyarılar ve ekran okuyucu otomatik başlatmasını açın.",
          "en": "Save accessibility settings to the user profile; enable large fonts, sticky keys, slow keys, visual alerts, and automatic screen-reader startup."
        }
      },
      {
        "title": {
          "tr": "Günlük uygulamaları test edin",
          "en": "Test daily applications"
        },
        "text": {
          "tr": "Tarayıcı, e-posta, ofis ve PDF okuyucuyu ekran okuyucu veya klavye ile kullanmayı deneyin; erişilebilir olmayan uygulamalar için alternatif belirleyin.",
          "en": "Try the browser, email, office, and PDF reader with the screen reader or keyboard; choose alternatives for inaccessible apps."
        }
      },
      {
        "title": {
          "tr": "Girdi cihazlarını uyarlayın",
          "en": "Adapt input devices"
        },
        "text": {
          "tr": "Klavye tekrarını, işaretçi hızını, tıklama kilidini ve dokunmatik ekran hareketlerini ayarlayın; gerekiyorsa alternatif fare veya göz/baş izleme cihazını test edin.",
          "en": "Adjust key repeat, pointer speed, click lock, and touch gestures; test an alternative mouse or eye/head tracking device if needed."
        }
      },
      {
        "title": {
          "tr": "Destek ve yedek planı yapın",
          "en": "Plan support and backups"
        },
        "text": {
          "tr": "Ayarların yedeğini alın, gerektiğinde yardım çağırabileceğiniz kişiyi ve acil durumda sistemi sıfırlama adımını belirleyin; erişilebilirlik ayarlarını başka cihazlara taşıyın.",
          "en": "Back up settings, identify someone you can call for help, document how to reset the system in an emergency, and carry settings to other devices."
        }
      },
      {
        "title": {
          "tr": "Ekran okuyucuyu gerçek görevlerle test edin",
          "en": "Test the screen reader with real tasks"
        },
        "text": {
          "tr": "Orca ile e-posta okuma, tarayıcıda form doldurma, belge düzenleme ve dosya yöneticisinde gezinmeyi deneyin; odak sırası ve okunmayan öğeleri not edin.",
          "en": "Try reading email, filling web forms, editing documents, and navigating the file manager with Orca; note focus order and unlabelled controls."
        }
      },
      {
        "title": {
          "tr": "Büyütme, karşıtlık ve renk ayarlarını kalıcı yapın",
          "en": "Persist magnification, contrast, and colour settings"
        },
        "text": {
          "tr": "Yüksek karşıtlık, büyük metin, imleç boyutu ve renk körlüğü filtresini kullanıcı hesabına uygulayın; dconf ile yedekleyip yeni oturumda geri yükleyin.",
          "en": "Apply high contrast, large text, cursor size, and colour-blind filters to the user account; back them up with dconf and restore them in a fresh session."
        }
      },
      {
        "title": {
          "tr": "Alternatif giriş cihazlarını yapılandırın",
          "en": "Configure alternative input devices"
        },
        "text": {
          "tr": "Ekran klavyesi, yavaş tuşlar, yapışkan tuşlar ve anahtar erişimini deneyin; braille ekran veya göz izleme cihazı varsa sürücü ve kısayol uyumluluğunu doğrulayın.",
          "en": "Test the on-screen keyboard, slow keys, sticky keys, and switch access; if a braille display or eye tracker is used, verify driver and shortcut compatibility."
        }
      },
      {
        "title": {
          "tr": "Tarayıcı ve günlük uygulamalarda erişilebilirlik denetimi yapın",
          "en": "Audit accessibility in browser and daily apps"
        },
        "text": {
          "tr": "Sık kullanılan sitelerde klavye ile gezinme, odak halkası, altyazı ve metin alternatiflerini kontrol edin; sorunlu site için alternatif tarayıcı veya okuyucu kipi planlayın.",
          "en": "Check keyboard navigation, focus rings, captions, and text alternatives on frequently used sites; plan an alternative browser or reader mode for problematic sites."
        }
      },
      {
        "title": {
          "tr": "Acil durum ve güvenilir kişi bilgisini hazır tutun",
          "en": "Keep emergency and trusted-contact details ready"
        },
        "text": {
          "tr": "Kilit ekranında erişilebilen acil durum kartına tıbbi not ve güvenilir kişi ekleyin; cihaz açılamazsa kullanılacak yedek iletişim yöntemini belirleyin.",
          "en": "Add medical notes and a trusted contact to the emergency card reachable from the lock screen; define the backup communication method if the device cannot be unlocked."
        }
      },
      {
        "title": {
          "tr": "Yedek cihazda aynı düzeni kurma planı yapın",
          "en": "Plan how to recreate the same setup on a backup device"
        },
        "text": {
          "tr": "Erişilebilirlik profili, kısayollar, konuşma sentezi sesi ve uygulama listesini dışa aktarın; yedek cihazda kurulumun ne kadar süreceğini not edin.",
          "en": "Export the accessibility profile, shortcuts, speech-synthesis voice, and app list; note how long restoration on a backup device takes."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install orca speech-dispatcher workrave",
        "note": {
          "tr": "Ekran okuyucu, konuşma ve mola araçlarını kurar.",
          "en": "Installs screen reader, speech, and break tools."
        }
      },
      {
        "label": {
          "tr": "Metin okuma",
          "en": "Text to speech"
        },
        "cmd": "flatpak install flathub net.ankiweb.Anki org.gnome.clocks",
        "note": {
          "tr": "Ek araçlar; Piper için dağıtım paketlerini tercih edin.",
          "en": "Extra tools; prefer distro packages for Piper."
        }
      },
      {
        "label": {
          "tr": "Ayarları yedekle",
          "en": "Back up settings"
        },
        "cmd": "dconf dump / > ~/erisilebilirlik-ayarlari.bak",
        "note": {
          "tr": "GNOME erişilebilirlik ve masaüstü tercihlerini yedekler.",
          "en": "Backs up GNOME accessibility and desktop preferences."
        }
      },
      {
        "label": {
          "tr": "GNOME Characters — Flatpak",
          "en": "GNOME Characters — Flatpak"
        },
        "cmd": "flatpak install flathub org.gnome.Characters",
        "note": {
          "tr": "GNOME Characters için doğrulanmış kurulum komutu.",
          "en": "Verified install command for GNOME Characters."
        }
      },
      {
        "label": {
          "tr": "GNOME Calculator — Flatpak",
          "en": "GNOME Calculator — Flatpak"
        },
        "cmd": "flatpak install flathub org.gnome.Calculator",
        "note": {
          "tr": "GNOME Calculator için doğrulanmış kurulum komutu.",
          "en": "Verified install command for GNOME Calculator."
        }
      },
      {
        "label": {
          "tr": "Redshift — APT (Debian/Ubuntu)",
          "en": "Redshift — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install redshift",
        "note": {
          "tr": "Redshift için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Redshift."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Canlı oturumda erişilebilirlik test edildi",
        "Ekran okuyucu ve ses çıkışı çalışıyor",
        "Kontrast ve yazı boyutu kalıcı ayarlandı",
        "Klavye ve alternatif girdi test edildi",
        "Günlük uygulamalar erişilebilirlik açısından denendi",
        "Ekran okuyucu ile e-posta, tarayıcı ve belge görevleri test edildi",
        "Büyütme, karşıtlık ve renk ayarları dconf ile yedeklendi",
        "Ekran klavyesi/anahtar erişimi ve alternatif giriş çalışıyor",
        "Acil durum kartı ve güvenilir kişi bilgisi eklendi",
        "Yedek cihazda erişilebilirlik profili geri yükleme provası yapıldı"
      ],
      "en": [
        "Accessibility tested in a live session",
        "Screen reader and audio output working",
        "Contrast and font size set persistently",
        "Keyboard and alternative input tested",
        "Daily apps tried for accessibility",
        "Email, browser, and document tasks tested with the screen reader",
        "Magnification, contrast, and colour settings backed up with dconf",
        "On-screen keyboard/switch access and alternative input working",
        "Emergency card and trusted-contact details added",
        "Accessibility profile restore rehearsed on a backup device"
      ]
    },
    "pitfalls": {
      "tr": [
        "Erişilebilirlik ayarlarını yalnızca oturumluk yapmak yeniden başlatmada kaybettirir.",
        "Ekran okuyucu uyumluluğu düşük bir uygulamada ısrar etmek günlük işi engeller.",
        "Klavye odak halkasını gizleyen veya düşük kontrastlı temalar kullanmak gezinmeyi zorlaştırır.",
        "Yalnızca fareyle kullanılabilen uygulamalara bağımlı kalmak klavye/switch kullanıcılarını dışarıda bırakır.",
        "Erişilebilirlik ayarlarını yalnızca canlı oturumda değiştirip kalıcılaştırmamak yeniden başlatmada tüm düzeni sıfırlar.",
        "Güncelleme sonrası ekran okuyucu eklentilerini test etmemek kritik görevleri aniden engelleyebilir."
      ],
      "en": [
        "Applying accessibility settings only for one session loses them on reboot.",
        "Insisting on an app with poor screen-reader support blocks daily tasks.",
        "Themes that hide focus rings or offer low contrast make navigation difficult.",
        "Depending on apps usable only with a mouse excludes keyboard and switch users.",
        "Changing accessibility settings only in a live session without persisting them resets everything on reboot.",
        "Not testing screen-reader add-ons after an update can suddenly block critical tasks."
      ]
    },
    "articles": [
      "privacy-and-security-guide",
      "linux-post-install-first-10-steps",
      "desktop-customization-personalization-guide",
      "linux-installation-guide",
      "reviving-old-low-spec-pcs",
      "linux-backup-and-data-recovery",
      "opsec-and-digital-privacy-guide",
      "linux-terminal-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-hardware-drivers-troubleshooting"
    ],
    "categories": [
      "system",
      "desktop",
      "education",
      "privacy",
      "internet",
      "multimedia"
    ],
    "related": [
      "lowspec",
      "family",
      "remote",
      "students",
      "educators",
      "privacy"
    ]
  },
  {
    "id": "privacy",
    "icon": "lock",
    "tone": "amber",
    "group": "society",
    "readMinutes": 116,
    "title": {
      "tr": "Gizlilik Odaklı Kullanıcılar",
      "en": "Privacy-Focused Users"
    },
    "subtitle": {
      "tr": "İzlemeyi azaltmak, veriyi şifrelemek ve anonimleşmek",
      "en": "Reducing tracking, encrypting data, and anonymising"
    },
    "summary": {
      "tr": "Tehdit modeli, tarayıcı sertleştirme, VPN, Tor, şifreli depolama ve günlük iletişimde gizlilik için kapsamlı paket.",
      "en": "A comprehensive pack for threat modelling, browser hardening, VPN, Tor, encrypted storage, and privacy in daily communication."
    },
    "overview": {
      "tr": [
        "Gizlilik mutlak bir durum değil, risk azaltma pratiğidir. Hangi tehditlerden korunmak istediğiniz (reklam takibi, veri simsarları, ağ gözlemcisi, işveren veya hedefli saldırı) kullanacağınız araçları belirler. Herkes için aynı araç seti gerekmez; aşırı önlemler kullanılabilirliği düşürebilir.",
        "Bu paket önce tehdit modeli çıkarmayı, ardından tarayıcı ve arama motorunu sertleştirmeyi, şifreli parola ve dosya kasalarını kurmayı, DNS ve VPN/Tor seçeneklerini anlamayı, meta veri temizlemeyi ve yedeklerin de şifreli olmasını kapsar. Gizlilik alışkanlıklarını sürdürülebilir kılmak, en güçlü araçtan daha önemlidir.",
        "Gizlilik araçları tek seferde kurulan bir paket değil, sürekli bakım isteyen bir yaşam biçimidir. Kimliklerin ayrılması (iş/kişi/anonim), e-posta takma adları, telefon izinlerinin denetimi, ödeme yöntemlerinin ayrılması ve veri simsarlarından silme talepleri; tehdit modeline göre katman katman uygulanmalıdır.",
        "İkinci katmanda kurtarma ve süreklilik öne çıkar. İki faktörlü doğrulama yedeği, şifreli yedeklerin geri yüklenebilirliği, cihaz kaybında uzaktan silme ve hesap kurtarma kodları güvenli ama erişilebilir bir yerde tutulmalıdır. Aşırı önlemler günlük işi kilitleyebileceği için her adımın bir geri dönüş yolu planlanmalıdır."
      ],
      "en": [
        "Privacy is not an absolute state but a practice of risk reduction. What you are protecting against (ad tracking, data brokers, network observers, employers, or targeted attacks) determines the tools you need. One toolset does not fit all; excessive measures can hurt usability.",
        "This pack starts with threat modelling, then covers browser and search-engine hardening, encrypted password and file vaults, understanding DNS and VPN/Tor options, stripping metadata, and encrypting backups. Keeping privacy habits sustainable matters more than the strongest single tool.",
        "Privacy tools are not a one-time install but a practice that needs ongoing maintenance. Separating identities (work/personal/anonymous), email aliases, auditing phone permissions, separating payment methods, and filing deletion requests with data brokers should be applied layer by layer according to the threat model.",
        "At the second layer, recovery and continuity come forward. Two-factor authentication backups, restorability of encrypted backups, remote wipe for lost devices, and account recovery codes should be stored securely yet accessibly. Because excessive measures can lock you out of daily work, every step needs a planned rollback."
      ]
    },
    "outcomes": {
      "tr": [
        "Kendi tehdit modelinize uygun araç seti seçmek",
        "Tarayıcı, DNS ve iletişimde izlemeyi azaltmak",
        "Parola, disk ve yedeklerde uçtan uca şifreleme kullanmak",
        "Kimlikleri ve hesapları birbirinden ayırarak tek ihlalin yayılmasını engellemek",
        "Meta veri, izleme ve veri simsarı sızıntısını azaltmak",
        "2FA yedeği ve şifreli yedekle kilitlenmeye karşı hazır olmak"
      ],
      "en": [
        "Choose a toolset that matches your threat model",
        "Reduce tracking in browser, DNS, and communication",
        "Use end-to-end encryption for passwords, disks, and backups",
        "Separate identities and accounts so one breach cannot spread",
        "Reduce metadata, tracking, and data-broker leakage",
        "Be ready against lockout with 2FA backups and encrypted backups"
      ]
    },
    "distros": [
      {
        "id": "qubes",
        "reason": {
          "tr": "Uygulamaları ayrı sanal makinelerde izole ederek hedefli saldırılara karşı güçlü bölümleme sağlar; ileri düzey donanım ve öğrenme eğrisi gerektirir.",
          "en": "Provides strong compartmentalisation against targeted attacks by isolating apps in separate VMs; requires advanced hardware and a learning curve."
        }
      },
      {
        "id": "tails",
        "reason": {
          "tr": "İz bırakmadan çalışmak ve Tor üzerinden güvenli tarama için USB'den başlatılan amnezik ortam.",
          "en": "Amnesic USB environment for leaving no trace and browsing securely over Tor."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel güvenlik yamaları, SELinux ve güçlü donanım desteğiyle günlük kullanımda gizlilik dostu masaüstü.",
          "en": "A privacy-friendly daily desktop with current security patches, SELinux, and strong hardware support."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı tabanı ve geniş gizlilik aracı deposuyla günlük kullanımda güvenilir, öngörülebilir bir sistem sunar.",
          "en": "Offers a reliable, predictable daily system with a stable base and a broad repository of privacy tools."
        }
      },
      {
        "id": "whonix",
        "reason": {
          "tr": "Gateway ve Workstation ayrımıyla tüm trafiği Tor üzerinden izole eder; yüksek riskli anonim araştırma için uygundur.",
          "en": "Isolates all traffic through Tor with separate Gateway and Workstation VMs, suiting high-risk anonymous research."
        }
      },
      {
        "id": "pureos",
        "reason": {
          "tr": "Özgür yazılım ilkelerine bağlı yapısı ve varsayılan gizlilik araçlarıyla günlük kullanımda temiz bir taban sağlar.",
          "en": "Provides a clean daily-use base committed to free-software principles and default privacy tools."
        }
      }
    ],
    "apps": [
      {
        "id": "bitwarden",
        "role": {
          "tr": "Benzersiz parolaları bulut senkronizasyonu veya kendi sunucunuzla yönetmek için parola yöneticisi.",
          "en": "Password manager for unique passwords synced via cloud or your own server."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Tamamen yerel, şifreli veritabanında parola ve anahtar saklamak için.",
          "en": "Store passwords and keys in a fully local encrypted database."
        }
      },
      {
        "id": "tor-browser",
        "role": {
          "tr": "İnternet erişiminin izlendiği ortamlarda anonim tarama ve sansür aşma için.",
          "en": "Anonymous browsing and censorship circumvention where internet access is monitored."
        }
      },
      {
        "id": "mullvad-vpn",
        "role": {
          "tr": "Hesap gerektirmeyen, denetlenebilir VPN ile IP ve trafik gizliliği için.",
          "en": "IP and traffic privacy with an account-free, auditable VPN."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Harici disklerde ve gizli hacimlerde güçlü disk şifreleme için.",
          "en": "Strong disk encryption for removable drives and hidden volumes."
        }
      },
      {
        "id": "signal-desktop",
        "role": {
          "tr": "Günlük mesajlaşma ve sesli görüşmelerde uçtan uca şifreleme için.",
          "en": "End-to-end encryption for daily messaging and voice calls."
        }
      },
      {
        "id": "mullvad-browser",
        "role": {
          "tr": "İzleyicileri ve parmak izini azaltmak için önceden sertleştirilmiş tarayıcı.",
          "en": "Pre-hardened browser that reduces trackers and fingerprinting."
        }
      },
      {
        "id": "metadata-cleaner",
        "role": {
          "tr": "Paylaşmadan önce fotoğraf ve belgelerden konum, cihaz ve yazar bilgisini silmek için.",
          "en": "Remove location, device, and author metadata from photos and documents before sharing."
        }
      },
      {
        "id": "librewolf",
        "role": {
          "tr": "Firefox'tan türetilen, telemetriyi kaldıran ve gizlilik ayarlarını sıkılaştıran bağımsız tarayıcı.",
          "en": "An independent Firefox derivative that removes telemetry and tightens privacy defaults."
        }
      },
      {
        "id": "proton-vpn",
        "role": {
          "tr": "Bağımsız denetimden geçmiş, açık kaynaklı ve yerel Linux istemcisine sahip VPN hizmeti.",
          "en": "Open-source, independently audited VPN offering a native Linux client and strict no-logs policy."
        }
      },
      {
        "id": "proton-mail",
        "role": {
          "tr": "Proton'un uçtan uca şifreli e-posta hizmetine masaüstünden erişim sağlayan resmî istemci.",
          "en": "Official desktop client for Proton's end-to-end encrypted email service."
        }
      },
      {
        "id": "cryptomator",
        "role": {
          "tr": "Bulut klasörlerindeki dosyaları cihazınızda şifreleyen kasa tabanlı dosya koruma aracı.",
          "en": "Vault-based file protection that encrypts files before they reach cloud storage."
        }
      },
      {
        "id": "age",
        "role": {
          "tr": "Basit komutları ve modern kriptografisiyle dosya şifrelemeyi kolaylaştıran araç.",
          "en": "A simple, modern file encryption tool with intentionally small and composable commands."
        }
      },
      {
        "id": "picocrypt",
        "role": {
          "tr": "Basit arayüzlü, güçlü ve denetlenebilir dosya şifreleme aracı.",
          "en": "A simple, strong and auditable file encryption tool."
        }
      },
      {
        "id": "adguard-home",
        "role": {
          "tr": "Ağ genelinde DNS reklam ve izleyici engelleme sunan açık kaynak, kendi kendine barındırılan DNS sunucusu.",
          "en": "Self-hosted open-source DNS server that provides network-wide ad and tracker blocking."
        }
      },
      {
        "id": "firejail",
        "role": {
          "tr": "Uygulamaları dosya sistemi ve ağ erişimi kısıtlanmış sandbox ortamlarında çalıştıran araç.",
          "en": "A tool that runs applications in sandboxed environments with restricted file-system and network access."
        }
      }
    ],
    "extras": [
      {
        "id": "onionshare",
        "role": {
          "tr": "Tor üzerinden anonim dosya paylaşımı."
        }
      },
      {
        "id": "gnupg",
        "role": {
          "tr": "Dosya ve e-posta imzalama/şifreleme için."
        }
      },
      {
        "id": "bleachbit",
        "role": {
          "tr": "Diskte kalan geçici ve hassas dosyaları temizlemek için."
        }
      },
      {
        "id": "proton-pass",
        "role": {
          "tr": "Parolaları, geçiş anahtarlarını ve hassas bilgileri uçtan uca şifreleyen Proton'un açık kaynak parola yöneticisi.",
          "en": "Proton's open-source password manager with end-to-end encryption for passwords, passkeys and sensitive data."
        }
      },
      {
        "id": "ente-auth",
        "role": {
          "tr": "Uçtan uca şifreli yedekleme ve çok cihaz eşitleme sunan açık kaynak iki adımlı doğrulama uygulaması.",
          "en": "An open-source two-factor authenticator with end-to-end encrypted backup and multi-device sync."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Tehdit modelinizi yazın",
          "en": "Write your threat model"
        },
        "text": {
          "tr": "Neyi koruyorsunuz, kimden koruyorsunuz, korunmazsa ne kaybedersiniz ve ne kadar zahmete katlanabilirsiniz? Dört soruya yazılı yanıt verin; araçları buna göre seçin.",
          "en": "What are you protecting, from whom, what would you lose if it failed, and how much friction can you tolerate? Answer these four questions in writing and choose tools accordingly."
        }
      },
      {
        "title": {
          "tr": "Parola ve iki adımlı doğrulamayı düzeltin",
          "en": "Fix passwords and two-factor authentication"
        },
        "text": {
          "tr": "Parola yöneticisinde her site için benzersiz parola üretin, kritik hesaplarda uygulama tabanlı 2FA veya güvenlik anahtarı kullanın ve kurtarma kodlarını çevrimdışı saklayın.",
          "en": "Generate unique passwords for every site in a manager, enable app-based 2FA or security keys on critical accounts, and store recovery codes offline."
        }
      },
      {
        "title": {
          "tr": "Tarayıcı ve DNS'i sertleştirin",
          "en": "Harden browser and DNS"
        },
        "text": {
          "tr": "Mullvad Browser veya sertleştirilmiş Firefox kullanın, izleme korumasını sıkı yapın, şifreli DNS (DoH/DoT) seçin ve gereksiz eklentileri kaldırın.",
          "en": "Use Mullvad Browser or hardened Firefox, set tracking protection to strict, enable encrypted DNS (DoH/DoT), and remove unnecessary extensions."
        }
      },
      {
        "title": {
          "tr": "Veriyi şifreleyin",
          "en": "Encrypt your data"
        },
        "text": {
          "tr": "Dizüstü ve harici disklerde tam disk şifreleme açın, bulut senkronizasyonu öncesi dosyaları şifreleyin ve yedekleri de şifreli tutun.",
          "en": "Enable full-disk encryption on laptops and external drives, encrypt files before cloud sync, and keep backups encrypted too."
        }
      },
      {
        "title": {
          "tr": "İletişim ve meta veriyi temizleyin",
          "en": "Clean communication and metadata"
        },
        "text": {
          "tr": "Hassas mesajlarda Signal veya uçtan uca şifreli araçlar kullanın, paylaşılacak fotoğraf ve belgelerden meta veriyi temizleyin, pikselleştirme kullanın.",
          "en": "Use Signal or end-to-end encrypted tools for sensitive messages, strip metadata from shared photos and documents, and use redaction."
        }
      },
      {
        "title": {
          "tr": "Test edin ve sürdürün",
          "en": "Test and sustain"
        },
        "text": {
          "tr": "Tarayıcı sızıntı testlerini yapın, cihaz kayıp senaryosunu ve hesap kurtarmayı deneyin; üç ayda bir erişim ve güncellemeleri gözden geçirin.",
          "en": "Run browser leak tests, rehearse device loss and account recovery, and review access and updates every three months."
        }
      },
      {
        "title": {
          "tr": "Kimlikleri ve e-posta adreslerini ayırın",
          "en": "Separate identities and email addresses"
        },
        "text": {
          "tr": "İş, kişisel ve anonim kullanım için ayrı tarayıcı profilleri ve e-posta takma adları oluşturun; her hesapta farklı kullanıcı adı ve parola kullanın.",
          "en": "Create separate browser profiles and email aliases for work, personal, and anonymous use; use a different username and password for every account."
        }
      },
      {
        "title": {
          "tr": "Telefon izinlerini ve izleyicileri denetleyin",
          "en": "Audit phone permissions and trackers"
        },
        "text": {
          "tr": "Konum, mikrofon, kamera ve kişiler izinlerini uygulama bazında gözden geçirin; gereksiz izinleri kaldırın, reklam kimliğini sıfırlayın ve bilinmeyen uygulamaları kaldırın.",
          "en": "Review location, microphone, camera, and contacts permissions per app; remove unnecessary permissions, reset the advertising ID, and uninstall unknown apps."
        }
      },
      {
        "title": {
          "tr": "Şifreli yedek ve kurtarma setini test edin",
          "en": "Test the encrypted backup and recovery kit"
        },
        "text": {
          "tr": "Önemli dosyaların şifreli yedeğini alın, parola yöneticisi acil durum kitini yazdırın ve iki faktörlü doğrulama yedek kodlarını çevrimdışı güvenli yerde saklayın.",
          "en": "Take encrypted backups of important files, print the password-manager emergency kit, and store two-factor authentication backup codes offline in a safe place."
        }
      },
      {
        "title": {
          "tr": "Ödeme ve aboneliklerde izi azaltın",
          "en": "Reduce the trail in payments and subscriptions"
        },
        "text": {
          "tr": "Abonelik ödemelerini ayrı bir sanal kartla yapın, gereksiz e-posta bültenlerinden çıkın ve hesap kapatma/silme taleplerini takip edin.",
          "en": "Use a separate virtual card for subscription payments, unsubscribe from unnecessary newsletters, and track account closure/deletion requests."
        }
      },
      {
        "title": {
          "tr": "Güvenli silme ve üst veri temizliğini alışkanlık yapın",
          "en": "Make secure deletion and metadata cleaning a habit"
        },
        "text": {
          "tr": "Paylaşmadan önce belgelerden konum, yazar ve düzenleme geçmişini temizleyin; eski diskleri güvenli silme aracıyla temizleyin veya şifreleyip anahtarını yok edin.",
          "en": "Before sharing, strip location, author, and edit history from documents; wipe old disks with a secure deletion tool or encrypt them and destroy the key."
        }
      },
      {
        "title": {
          "tr": "Kilitlenmeye karşı kurtarma planı yazın",
          "en": "Write an anti-lockout recovery plan"
        },
        "text": {
          "tr": "Telefon kaybı, e-posta erişim kaybı ve yedek parola unutulması durumunda hangi adımların izleneceğini ve güvenilir ikinci erişim yolunu yazılı hale getirin.",
          "en": "Document what to do if a phone is lost, email access disappears, or a backup passphrase is forgotten, and name a trusted secondary access route."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install keepassxc gnome-secrets signal-desktop",
        "note": {
          "tr": "Parola kasası ve iletişim araçları.",
          "en": "Password vault and communication tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.torproject.torbrowser-launcher org.mullvad.MullvadBrowser org.keepassxc.KeePassXC",
        "note": {
          "tr": "Tor ve sertleştirilmiş tarayıcı.",
          "en": "Tor and hardened browser."
        }
      },
      {
        "label": {
          "tr": "Dosya şifreleme",
          "en": "File encryption"
        },
        "cmd": "gpg --symmetric --cipher-algo AES256 gizli-belge.pdf",
        "note": {
          "tr": "Dosyayı parola tabanlı simetrik şifreler.",
          "en": "Encrypts the file symmetrically with a passphrase."
        }
      },
      {
        "label": {
          "tr": "LibreWolf — Flatpak",
          "en": "LibreWolf — Flatpak"
        },
        "cmd": "flatpak install flathub io.gitlab.librewolf-community",
        "note": {
          "tr": "LibreWolf için doğrulanmış kurulum komutu.",
          "en": "Verified install command for LibreWolf."
        }
      },
      {
        "label": {
          "tr": "Proton VPN — APT (Debian/Ubuntu)",
          "en": "Proton VPN — APT (Debian/Ubuntu)"
        },
        "cmd": "# Resmi Proton deposu (.deb) veya Flatpak ile kurun:\nflatpak install flathub com.protonvpn.www",
        "note": {
          "tr": "Proton VPN için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Proton VPN."
        }
      },
      {
        "label": {
          "tr": "Proton Mail — Flatpak",
          "en": "Proton Mail — Flatpak"
        },
        "cmd": "flatpak install flathub me.proton.Mail",
        "note": {
          "tr": "Proton Mail için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Proton Mail."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Tehdit modeli yazıldı",
        "Benzersiz parolalar ve 2FA açıldı",
        "Tarayıcı ve DNS sertleştirildi",
        "Disk ve yedek şifrelemesi açıldı",
        "Meta veri temizleme ve iletişim planı uygulandı",
        "İş/kişisel/anonim kimlikler ve e-posta takma adları ayrıldı",
        "Telefon uygulama izinleri ve reklam kimliği denetlendi",
        "Şifreli yedek ve 2FA yedek kodları test edildi",
        "Ödeme yöntemleri ve abonelik takibi ayrıştırıldı",
        "Kilitlenme/kurtarma planı yazılı ve erişilebilir"
      ],
      "en": [
        "Threat model written",
        "Unique passwords and 2FA enabled",
        "Browser and DNS hardened",
        "Disk and backup encryption enabled",
        "Metadata cleaning and communication plan applied",
        "Work/personal/anonymous identities and email aliases separated",
        "Phone app permissions and advertising ID audited",
        "Encrypted backup and 2FA backup codes tested",
        "Payment methods and subscription tracking separated",
        "Anti-lockout recovery plan written and accessible"
      ]
    },
    "pitfalls": {
      "tr": [
        "Tehdit modeline göre değil moda göre araç seçmek kullanılabilirliği düşürür.",
        "Tüm gizlilik önlemlerini tek cihazda toplamak cihaz kaybında hepsini riske atar.",
        "Şifreli DNS'i VPN sanmak yalnızca DNS sorgusunu korur, trafiğin tamamını değil.",
        "Tüm gizlilik araçlarını ve yedek kodlarını tek telefonda tutmak cihaz kaybında hepsini kaybettirir.",
        "Kullandığınız VPN veya e-posta sağlayıcısının gizlilik politikasını okumadan güvenmek yanlış güven verir.",
        "Şifreli arşivin parolasını unutmak veriyi kalıcı olarak erişilemez kılar; kurtarma kopyası olmadan şifreleme yapmayın."
      ],
      "en": [
        "Choosing tools by fashion rather than threat model hurts usability.",
        "Putting every privacy measure on one device risks all of them if it is lost.",
        "Mistaking encrypted DNS for a VPN protects only DNS queries, not all traffic.",
        "Keeping all privacy tools and backup codes on one phone loses them all if that device is lost.",
        "Trusting a VPN or email provider without reading its privacy policy gives false confidence.",
        "Forgetting an encrypted archive's passphrase makes the data permanently inaccessible; do not encrypt without a recovery copy."
      ]
    },
    "articles": [
      "privacy-and-security-guide",
      "opsec-and-digital-privacy-guide",
      "digital-censorship-bypass-guide",
      "windows-macos-privacy-hardening-guide",
      "linux-firewall-and-networking-basics",
      "linux-backup-and-data-recovery",
      "self-hosted-email-server",
      "build-your-own-vpn-server",
      "open-source-communication-community-tools",
      "software-supply-chain-security-provenance-guide"
    ],
    "categories": [
      "privacy",
      "internet",
      "system",
      "networking",
      "virtualization",
      "desktop"
    ],
    "related": [
      "remote",
      "ngo",
      "lowspec",
      "government",
      "legal",
      "family"
    ]
  },
  {
    "id": "lowspec",
    "icon": "battery",
    "tone": "teal",
    "group": "society",
    "readMinutes": 104,
    "title": {
      "tr": "Eski ve Düşük Donanımlar",
      "en": "Old & Low-Spec Hardware"
    },
    "subtitle": {
      "tr": "Hafif dağıtımlar, düşük RAM ve canlandırma teknikleri",
      "en": "Lightweight distributions, low RAM, and revival techniques"
    },
    "summary": {
      "tr": "Eski dizüstü ve masaüstüleri güvenli biçimde günlük kullanıma geri kazandırmak için hafif dağıtım, uygulama ve ayar paketi.",
      "en": "A pack of lightweight distributions, apps, and tweaks to bring old laptops and desktops back to safe daily use."
    },
    "overview": {
      "tr": [
        "Eski donanım, yavaş RAM ve eski disklerle mücadele ederken modern işletim sistemleri ağırlaşır. Hafif masaüstü ortamları, düşük bellekli tarayıcılar ve gereksiz hizmetlerin kapatılması, bir cihazı yeniden günlük işlere ve internete açık hale getirebilir. Ancak güvenlik güncellemeleri kesilmiş sistemleri kullanmak risklidir.",
        "Bu paket; cihazın gerçek sınırlarını ölçmeyi, yaşayan ve desteklenen hafif bir dağıtım seçmeyi, tarayıcı ve ofis uygulamalarını hafifletmeyi, disk durumunu kontrol etmeyi ve gerekirse donanım yükseltmesinin (SSD, RAM) en yüksek getiriyi sağlayacağını planlamayı içerir. Güvenlik desteği bitmiş bir dağıtımda ısrar etmek tasarruf değil risktir.",
        "Eski bir bilgisayarı hızlandırmak yalnızca hafif bir masaüstü kurmakla olmaz; fiziksel bakım, depolama ve termal sınırlar da belirleyicidir. Tozdan tıkanmış fan, kuruyan termal macun, yavaşlayan sabit disk ve yetersiz RAM; yazılım optimizasyonundan önce ele alınması gereken darboğazlardır.",
        "İkinci katmanda güvenlik ile hafiflik arasındaki denge öne çıkar. Desteklenen bir dağıtımda güvenlik yamalarını almak, gereksiz servisleri kapatırken güncelleme ve yedekleme yolunu açık tutmak gerekir. Tarayıcı sekme yönetimi, çevrimdışı belge arşivi ve ZRAM/swap ayarları sınırlı kaynakla günlük işi sürdürmenin pratik yollarıdır."
      ],
      "en": [
        "Old hardware struggles with slow RAM and ageing disks while modern operating systems grow heavier. Lightweight desktop environments, low-memory browsers, and disabling unnecessary services can bring a machine back to daily work and safe internet use. But running systems without security updates is risky.",
        "This pack covers measuring the device's real limits, choosing a living, supported lightweight distribution, lightening browser and office apps, checking disk health, and planning hardware upgrades (SSD, RAM) where they give the best return. Sticking with an unsupported distro is a risk, not a saving.",
        "Speeding up an old computer is not just about installing a lightweight desktop; physical care, storage, and thermal limits matter too. A dust-clogged fan, dried thermal paste, a slowing hard disk, and insufficient RAM are bottlenecks to address before software tuning.",
        "At the second layer, the balance between security and lightness comes forward. You need security updates from a supported distribution while disabling unneeded services without closing off updates and backups. Browser tab management, an offline document archive, and ZRAM/swap settings are practical ways to keep daily work going on limited resources."
      ]
    },
    "outcomes": {
      "tr": [
        "Eski cihazı güvenli ve akıcı biçimde kullanmak",
        "RAM ve disk yükünü ölçüp gereksiz hizmetleri kapatmak",
        "Yükseltme mi yoksa hafif sistem mi kararını doğru vermek",
        "Fiziksel bakım ve depolama yükseltmesiyle ölçülebilir hızlanma sağlamak",
        "RAM, açılış süresi ve sıcaklık yükünü ölçüp azaltmak",
        "Hafif sistemde güvenlik güncellemelerini ve geri dönüşü korumak"
      ],
      "en": [
        "Use an old device safely and responsively",
        "Measure RAM and disk load and disable unnecessary services",
        "Decide correctly between upgrading and switching to a light system",
        "Achieve measurable speed-up through physical care and storage upgrades",
        "Measure and reduce RAM, boot-time, and thermal load",
        "Keep security updates and rollback available on a lightweight system"
      ]
    },
    "distros": [
      {
        "id": "antix",
        "reason": {
          "tr": "Çok düşük kaynak kullanımı ve eski donanımda çalışan araçlarıyla 15 yıllık makineleri bile ayağa kaldırır.",
          "en": "Revives even 15-year-old machines with very low resource use and tools built for old hardware."
        }
      },
      {
        "id": "lubuntu",
        "reason": {
          "tr": "LXQt masaüstü ve Ubuntu tabanıyla hafif ama güncel, tanıdık bir kullanım sunar.",
          "en": "Offers a light yet current, familiar experience with the LXQt desktop and Ubuntu base."
        }
      },
      {
        "id": "mx-linux",
        "reason": {
          "tr": "Xfce ile hafif, kararlı ve donanım algılaması güçlü; düşük bellekli makinelerde dengeli seçim.",
          "en": "Light, stable, and strong at hardware detection with Xfce; a balanced choice for low-memory machines."
        }
      },
      {
        "id": "puppy-linux",
        "reason": {
          "tr": "RAM içinde çalışabilen küçük imajı ve USB'den başlatılabilmesiyle çok eski makineleri hayata döndürür.",
          "en": "Revives very old machines with a small image that can run in RAM and boot from USB."
        }
      },
      {
        "id": "xubuntu",
        "reason": {
          "tr": "Ubuntu güvenlik yamalarını hafif Xfce masaüstüyle birleştirerek desteklenen ve tanıdık bir seçenek sunar.",
          "en": "Combines Ubuntu security updates with the lightweight Xfce desktop, offering a supported and familiar option."
        }
      },
      {
        "id": "void",
        "reason": {
          "tr": "runit init sistemi ve sade XBPS deposuyla düşük bellek kullanımı ve hızlı açılış arayan deneyimli kullanıcılara uygundur.",
          "en": "Suited to experienced users seeking low memory use and fast boot with the runit init system and lean XBPS repository."
        }
      }
    ],
    "apps": [
      {
        "id": "xfce",
        "role": {
          "tr": "Düşük RAM kullanımıyla eski bilgisayarlara tam masaüstü deneyimi kazandırmak için.",
          "en": "Give old computers a full desktop experience with low RAM use."
        }
      },
      {
        "id": "lxqt",
        "role": {
          "tr": "Daha da hafif bir masaüstü arayüzü arayanlar için alternatif.",
          "en": "An alternative for those seeking an even lighter desktop interface."
        }
      },
      {
        "id": "falkon",
        "role": {
          "tr": "Düşük bellekli cihazlarda hafif bir web tarayıcısı olarak.",
          "en": "A lightweight web browser on low-memory devices."
        }
      },
      {
        "id": "abiword",
        "role": {
          "tr": "Basit belge yazımı için hafif ofis kelime işlemcisi.",
          "en": "Lightweight word processor for simple document writing."
        }
      },
      {
        "id": "gnumeric",
        "role": {
          "tr": "Tablolar ve temel hesaplamalar için hafif elektronik tablo.",
          "en": "Lightweight spreadsheet for tables and basic calculations."
        }
      },
      {
        "id": "mpv",
        "role": {
          "tr": "Eski donanımda bile düşük kaynakla video oynatmak için.",
          "en": "Play video with few resources even on old hardware."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Deneme ve güncellemelerden önce sistem anlık görüntüsü almak için.",
          "en": "Take system snapshots before experiments and updates."
        }
      },
      {
        "id": "bleachbit",
        "role": {
          "tr": "Disk alanı açmak ve gereksiz önbellekleri temizlemek için.",
          "en": "Free disk space and clear unnecessary caches."
        }
      },
      {
        "id": "epiphany",
        "role": {
          "tr": "GNOME masaüstünün WebKit tabanlı, sade ve gizlilik dostu tarayıcısı.",
          "en": "The GNOME desktop's clean, WebKit-based browser with a privacy-friendly design."
        }
      },
      {
        "id": "qutebrowser",
        "role": {
          "tr": "Vim tarzı klavye kısayollarıyla tamamen klavyeden kullanılabilen hafif Qt tabanlı tarayıcı.",
          "en": "A lightweight Qt-based browser designed to be used entirely from the keyboard with Vim-style shortcuts."
        }
      },
      {
        "id": "mousepad",
        "role": {
          "tr": "Mousepad, Xfce masaüstü ortamı için basit bir metin düzenleyicidir",
          "en": "Mousepad is a simple text editor for the Xfce desktop environment"
        }
      },
      {
        "id": "vim",
        "role": {
          "tr": "Modlu düzenleme ve güçlü klavye komutlarıyla terminalde çalışan efsanevi metin düzenleyici.",
          "en": "The legendary terminal text editor with modal editing and powerful keyboard commands."
        }
      },
      {
        "id": "midnight-commander",
        "role": {
          "tr": "Çift panelli görünümüyle dosyaları kopyalayıp taşımayı hızlandıran klasik terminal dosya yöneticisi.",
          "en": "A classic terminal file manager with a two-panel view that speeds up copying and moving files."
        }
      },
      {
        "id": "ranger",
        "role": {
          "tr": "Vim benzeri tuş bağları ve üç sütunlu görünümle çalışan terminal dosya yöneticisi.",
          "en": "A terminal file manager with Vim-like key bindings and a three-column layout."
        }
      },
      {
        "id": "gparted",
        "role": {
          "tr": "Disk bölümlerini veri kaybı olmadan oluşturma, yeniden boyutlandırma ve biçimlendirme aracı.",
          "en": "Graphical partition editor for creating, resizing, moving, and checking disk partitions."
        }
      },
      {
        "id": "btop",
        "role": {
          "tr": "CPU, bellek, disk, ağ ve süreçleri modern grafiklerle gösteren terminal sistem izleyicisi.",
          "en": "Feature-rich terminal resource monitor displaying CPU, memory, disks, network, and processes."
        }
      }
    ],
    "extras": [
      {
        "id": "strawberry",
        "role": {
          "tr": "Hafif müzik çalar."
        }
      },
      {
        "id": "smplayer",
        "role": {
          "tr": "Hafif video ve ses oynatıcı."
        }
      },
      {
        "id": "gnome-disks",
        "role": {
          "tr": "Disk sağlığı ve SMART durumunu kontrol etmek için."
        }
      },
      {
        "id": "rclone",
        "role": {
          "tr": "70'ten fazla bulut depolama servisi arasında eşitleme ve taşıma yapan komut satırı aracı.",
          "en": "A command-line tool for syncing and transferring files across more than 70 cloud storage providers."
        }
      },
      {
        "id": "pika-backup",
        "role": {
          "tr": "Borg tabanlı, zamanlanmış ve artımlı yedekleri yönetmek için sade GNOME uygulaması.",
          "en": "A simple GNOME application for managing scheduled, incremental Borg-based backups."
        }
      },
      {
        "id": "ark",
        "role": {
          "tr": "Arşivleme Aracı",
          "en": "Archiving Tool"
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Donanım sınırlarını ölçün",
          "en": "Measure hardware limits"
        },
        "text": {
          "tr": "RAM miktarı, işlemci modeli, disk türü (HDD/SSD) ve pil sağlığını öğrenin; hangi işlerin cihazı zorladığını not edin.",
          "en": "Find out the RAM amount, CPU model, disk type (HDD/SSD), and battery health; note which tasks strain the device."
        }
      },
      {
        "title": {
          "tr": "Verileri yedekleyin ve test başlatın",
          "en": "Back up data and boot a test system"
        },
        "text": {
          "tr": "Önemli dosyaları yedekleyin, canlı USB ile hafif dağıtımı açıp Wi-Fi, ses ve ekran kartını test edin; kurulumu ancak sonrasında düşünün.",
          "en": "Back up important files, boot the lightweight distro from a live USB, and test Wi-Fi, audio, and graphics; consider installing only afterwards."
        }
      },
      {
        "title": {
          "tr": "Hafif masaüstü ve uygulamaları seçin",
          "en": "Choose a light desktop and apps"
        },
        "text": {
          "tr": "Xfce veya LXQt ile başlayın; tarayıcıda hafif sekmeler, ofis yerine basit belgeler için Abiword/Gnumeric, medya için mpv kullanın.",
          "en": "Start with Xfce or LXQt; use fewer browser tabs, Abiword/Gnumeric for simple documents, and mpv for media."
        }
      },
      {
        "title": {
          "tr": "Disk ve başlangıç hizmetlerini düzenleyin",
          "en": "Tidy disk and startup services"
        },
        "text": {
          "tr": "Smartmontools ile disk sağlığını kontrol edin, açılışta çalışan gereksiz uygulamaları kapatın ve önbellekleri temizleyin.",
          "en": "Check disk health with smartmontools, disable unnecessary startup apps, and clear caches."
        }
      },
      {
        "title": {
          "tr": "Donanım yükseltmesini değerlendirin",
          "en": "Evaluate a hardware upgrade"
        },
        "text": {
          "tr": "HDD'den SSD'ye geçiş ve RAM artışı çoğu eski cihazda en büyük hız artışını sağlar; maliyetle yeni cihaz fiyatını karşılaştırın.",
          "en": "Switching from HDD to SSD and adding RAM brings the biggest speed-up on most old machines; compare cost with a new device."
        }
      },
      {
        "title": {
          "tr": "Güvenlik ve geri dönüş planı",
          "en": "Security and rollback plan"
        },
        "text": {
          "tr": "Güncellemeleri düzenli yapın, Timeshift anlık görüntüsü alın ve kritik işler için ikinci bir güncel cihaz veya bulut yedeği bulundurun.",
          "en": "Keep updates regular, take Timeshift snapshots, and keep a second current device or cloud backup for critical work."
        }
      },
      {
        "title": {
          "tr": "Fan, termal macun ve tozu temizleyin",
          "en": "Clean the fan, thermal paste, and dust"
        },
        "text": {
          "tr": "Cihazı açmadan önce garanti durumunu kontrol edin; fan ve havalandırma kanallarını temizleyin, termal macun kurumuşsa yenileyin ve sıcaklıkları yük altında ölçün.",
          "en": "Check warranty status before opening the device; clean the fan and vents, renew dried thermal paste, and measure temperatures under load."
        }
      },
      {
        "title": {
          "tr": "Depolama ve RAM yükseltmesini değerlendirin",
          "en": "Evaluate storage and RAM upgrades"
        },
        "text": {
          "tr": "Sabit diski SSD ile değiştirmek çoğu eski makinede en büyük hızlanmayı sağlar; RAM yuvası ve desteklenen azami bellek miktarını kontrol edip maliyet/fayda karşılaştırması yapın.",
          "en": "Replacing a hard disk with an SSD gives the biggest speed-up on most old machines; check RAM slots and maximum supported memory, then compare cost and benefit."
        }
      },
      {
        "title": {
          "tr": "ZRAM ve takas alanını yapılandırın",
          "en": "Configure ZRAM and swap"
        },
        "text": {
          "tr": "Düşük RAM'li sistemlerde zram-tools veya systemd-zram ile sıkıştırılmış bellek kullanın; disk üzerindeki swap boyutunu ve swappiness değerini ölçümlere göre ayarlayın.",
          "en": "On low-RAM systems use compressed memory via zram-tools or systemd-zram; tune on-disk swap size and swappiness based on measurements."
        }
      },
      {
        "title": {
          "tr": "Açılış servislerini ve arka plan süreçlerini kısın",
          "en": "Trim startup services and background processes"
        },
        "text": {
          "tr": "systemd-analyze ve btop ile açılışı yavaşlatan servisleri bulun; kullanmadığınız Bluetooth, yazıcı veya konum servislerini kapatın, başlangıç uygulamalarını sınırlandırın.",
          "en": "Use systemd-analyze and btop to find services slowing boot; disable unused Bluetooth, printing, or location services and limit startup applications."
        }
      },
      {
        "title": {
          "tr": "Tarayıcı ve çevrimdışı çalışma stratejisi kurun",
          "en": "Set a browser and offline working strategy"
        },
        "text": {
          "tr": "Sekme uyutma/askıya alma ayarlarını açın, ağır eklentileri kaldırın ve belgeleri çevrimdışı okumak için hafif bir PDF/e-kitap arşivi hazırlayın.",
          "en": "Enable tab sleeping/suspension, remove heavy extensions, and prepare a lightweight PDF/e-book archive for reading documents offline."
        }
      },
      {
        "title": {
          "tr": "Desteklenen taban ve yedek planı oluşturun",
          "en": "Establish a supported base and backup plan"
        },
        "text": {
          "tr": "Kullandığınız dağıtımın güvenlik destek süresini kontrol edin; süresi dolmuşsa desteklenen hafif bir dağıtıma geçiş planı ve geri dönüş için yedek alın.",
          "en": "Check the security-support end date of your distribution; if expired, plan a move to a supported lightweight distro and take a backup for rollback."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Hafif araçlar",
          "en": "Lightweight tools"
        },
        "cmd": "sudo apt install xfce4 falkon abiword gnumeric mpv",
        "note": {
          "tr": "Hafif masaüstü ve uygulamaları kurar.",
          "en": "Installs a light desktop and applications."
        }
      },
      {
        "label": {
          "tr": "Disk sağlığı",
          "en": "Disk health"
        },
        "cmd": "sudo smartctl -a /dev/sda | less",
        "note": {
          "tr": "Disk SMART değerlerini görüntüler.",
          "en": "Displays disk SMART values."
        }
      },
      {
        "label": {
          "tr": "Bellek kullanımı",
          "en": "Memory usage"
        },
        "cmd": "free -h && ps aux --sort=-%mem | head",
        "note": {
          "tr": "RAM ve en çok bellek kullanan süreçleri gösterir.",
          "en": "Shows RAM and top memory-consuming processes."
        }
      },
      {
        "label": {
          "tr": "Web (Epiphany) — APT (Debian/Ubuntu)",
          "en": "Web (Epiphany) — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install epiphany-browser",
        "note": {
          "tr": "Web (Epiphany) için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Web (Epiphany)."
        }
      },
      {
        "label": {
          "tr": "qutebrowser — APT (Debian/Ubuntu)",
          "en": "qutebrowser — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install qutebrowser",
        "note": {
          "tr": "qutebrowser için doğrulanmış kurulum komutu.",
          "en": "Verified install command for qutebrowser."
        }
      },
      {
        "label": {
          "tr": "Mousepad — Flatpak",
          "en": "Mousepad — Flatpak"
        },
        "cmd": "flatpak install flathub org.xfce.mousepad",
        "note": {
          "tr": "Mousepad için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Mousepad."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Donanım ve disk sağlığı ölçüldü",
        "Canlı USB testi yapıldı",
        "Hafif masaüstü ve uygulamalar kuruldu",
        "Başlangıç hizmetleri gözden geçirildi",
        "Yedek ve geri dönüş noktası alındı",
        "Fan/temizlik ve sıcaklık ölçümü tamamlandı",
        "SSD/RAM yükseltme fizibilitesi değerlendirildi",
        "ZRAM/swap ayarları ölçümle doğrulandı",
        "Gereksiz açılış servisleri kapatıldı",
        "Güvenlik destek süresi ve yedek/geri dönüş planı hazır"
      ],
      "en": [
        "Hardware and disk health measured",
        "Live USB test completed",
        "Light desktop and apps installed",
        "Startup services reviewed",
        "Backup and restore point taken",
        "Fan cleaning and temperature measurements completed",
        "SSD/RAM upgrade feasibility evaluated",
        "ZRAM/swap settings verified by measurement",
        "Unnecessary startup services disabled",
        "Security support end date and backup/rollback plan ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "Güncelleme almayan dağıtımda ısrar etmek güvenlik açıklarını büyütür.",
        "Ağır tarayıcı ve çok sayıda sekme RAM'i anında tüketir.",
        "Disk sağlığını kontrol etmeden kurulum yapmak veri kaybı riskini artırır.",
        "Güvenlik yaması almayan eski bir dağıtımı yalnızca hafif olduğu için kullanmak cihazı ağ saldırılarına açar.",
        "Termal macunu yenilemeden yalnızca yazılım ayarı yapmak sıcaklık kaynaklı yavaşlamayı çözmez.",
        "Kaynak kodundan derleme veya deneysel ayarlarla eski donanımda kararsız bir sistem yaratmak veri kaybına yol açar."
      ],
      "en": [
        "Staying on an unsupported distro widens security gaps.",
        "A heavy browser with many tabs exhausts RAM instantly.",
        "Installing without checking disk health increases data-loss risk.",
        "Using an old distro without security patches just because it is light exposes the device to network attacks.",
        "Tuning software without renewing thermal paste does not fix heat-related slowdown.",
        "Building from source or using experimental tweaks on old hardware can create an unstable system and lead to data loss."
      ]
    },
    "articles": [
      "reviving-old-low-spec-pcs",
      "revive-old-laptop-linux-guide",
      "linux-installation-guide",
      "linux-post-install-first-10-steps",
      "linux-storage-filesystems-disk-management",
      "linux-hardware-drivers-troubleshooting",
      "privacy-and-security-guide",
      "linux-backup-and-data-recovery",
      "linux-terminal-guide",
      "linux-firewall-and-networking-basics"
    ],
    "categories": [
      "system",
      "desktop",
      "office",
      "privacy",
      "internet",
      "multimedia"
    ],
    "related": [
      "home",
      "students",
      "accessibility",
      "family",
      "privacy",
      "remote"
    ]
  }
]);
