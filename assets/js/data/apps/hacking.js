window.LP.data.addApps([
  {
    "id": "gobuster",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "Gobuster",
    "license": "Apache-2.0",
    "url": "https://github.com/OJ/gobuster",
    "tags": [
      "Keşif",
      "Dizin tarama",
      "Go"
    ],
    "summary": {
      "tr": "Web sitelerindeki gizli dizinleri, sanal konakları ve DNS adlarını kaba kuvvetle keşfeden hızlı araç.",
      "en": "A fast tool for brute-forcing hidden web directories, virtual hosts, and DNS subdomains."
    },
    "description": {
      "tr": "Gobuster, Go ile yazıldığı için yüksek hızda çalışır; dir, vhost, dns ve fuzz modlarıyla web uygulamalarının saldırı yüzeyini haritalandırır. Yalnızca izinli testlerde ve CTF ortamlarında kullanılmalıdır.",
      "en": "Written in Go for high speed, Gobuster maps a web application's attack surface with dir, vhost, dns, and fuzz modes. Use it only in authorised tests and CTF environments."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gobuster",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gobuster",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/OJ/gobuster",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gobuster` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gobuster dir -u https://hedef -w liste.txt",
            "desc": "Dizin taraması başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `gobuster` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gobuster dir -u https://hedef -w liste.txt",
            "desc": "Start directory enumeration"
          }
        ]
      }
    }
  },
  {
    "id": "ffuf",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "ffuf",
    "license": "MIT",
    "url": "https://github.com/ffuf/ffuf",
    "tags": [
      "Fuzzing",
      "Web",
      "Keşif"
    ],
    "summary": {
      "tr": "Web uygulamalarında dizin, parametre ve değer keşfi için son derece hızlı fuzzing aracı.",
      "en": "A very fast web fuzzer for discovering directories, parameters, and values."
    },
    "description": {
      "tr": "ffuf, kelime listelerini FUZZ anahtar kelimesiyle isteklerin farklı bölümlerine yerleştirerek yanıtları durum kodu, uzunluk ve süreye göre filtrelemenizi sağlar. Esnek süzgeçleri ve çoklu iş parçacığı desteğiyle sızma testlerinde standarttır.",
      "en": "ffuf injects wordlist entries at the FUZZ keyword and filters responses by status code, length, or timing. Flexible matchers and multi-threading make it a standard in web penetration testing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ffuf",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ffuf",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/ffuf/ffuf",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `ffuf` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "ffuf -w liste.txt -u https://hedef/FUZZ",
            "desc": "Dizin keşfi yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `ffuf` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "ffuf -w liste.txt -u https://hedef/FUZZ",
            "desc": "Fuzz directories"
          }
        ]
      }
    }
  },
  {
    "id": "sqlmap",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "sqlmap",
    "license": "GPL-2.0",
    "url": "https://sqlmap.org/",
    "tags": [
      "SQL enjeksiyonu",
      "Veritabanı",
      "Test"
    ],
    "summary": {
      "tr": "SQL enjeksiyon zafiyetlerini otomatik tespit edip sömüren açık kaynak araç.",
      "en": "An open-source tool that automates the detection and exploitation of SQL injection flaws."
    },
    "description": {
      "tr": "sqlmap; GET/POST parametreleri, çerezler ve başlıklarda SQL enjeksiyonu arar, veritabanı türünü parmak iziyle belirler ve kanıt amaçlı veri çekme seçenekleri sunar. Yalnızca yazılı izinle test edilmelidir.",
      "en": "sqlmap detects SQL injection across GET/POST parameters, cookies, and headers, fingerprints the database engine, and supports proof-of-concept data extraction. Only use it with written authorisation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install sqlmap",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install sqlmap",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://sqlmap.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `sqlmap` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sqlmap -u \"https://hedef/?id=1\" --batch",
            "desc": "Temel tespit taraması yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `sqlmap` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sqlmap -u \"https://hedef/?id=1\" --batch",
            "desc": "Run a basic detection scan"
          }
        ]
      }
    }
  },
  {
    "id": "nikto",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "Nikto",
    "license": "GPL-2.0",
    "url": "https://cirt.net/Nikto2",
    "tags": [
      "Web sunucusu",
      "Zafiyet",
      "Tarama"
    ],
    "summary": {
      "tr": "Web sunucularındaki tehlikeli dosyaları, yapılandırma hatalarını ve eski yazılımları tarayan denetleyici.",
      "en": "A web server scanner that checks for dangerous files, misconfigurations, and outdated software."
    },
    "description": {
      "tr": "Nikto, 6.000'den fazla potansiyel tehlikeli dosya ve sürüme özgü zafiyet imzasını kullanarak web sunucularını tarar. Çıktı raporlarını HTML veya metin olarak kaydedebilirsiniz.",
      "en": "Nikto scans web servers against more than 6,000 potentially dangerous files and version-specific vulnerability signatures, and can save reports as HTML or text."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nikto",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nikto",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://cirt.net/Nikto2",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `nikto` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "nikto -h https://hedef",
            "desc": "Hedef sunucuyu tarar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `nikto` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "nikto -h https://hedef",
            "desc": "Scan the target server"
          }
        ]
      }
    }
  },
  {
    "id": "recon-ng",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "recon-ng",
    "license": "GPL-3.0",
    "url": "https://github.com/lanmaster53/recon-ng",
    "tags": [
      "OSINT",
      "Keşif",
      "Modüler"
    ],
    "summary": {
      "tr": "Modüler eklentilerle açık kaynak istihbarat (OSINT) toplayan keşif çerçevesi.",
      "en": "A modular open-source intelligence (OSINT) reconnaissance framework with a Metasploit-like console."
    },
    "description": {
      "tr": "recon-ng; alan adı, e-posta ve kişi bilgilerini açık kaynaklardan toplayan modüller sunar; sonuçları bir veritabanında saklar ve raporlayabilir. Modül pazarından yeni keşif eklentileri yüklenebilir.",
      "en": "recon-ng provides modules that gather domain, email, and person intelligence from public sources, stores findings in a database, and exports reports. Its module marketplace adds new recon plugins."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pipx install recon-ng",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/lanmaster53/recon-ng",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `recon-ng` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "marketplace search",
            "desc": "Kullanılabilir modülleri listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `recon-ng` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "marketplace search",
            "desc": "List available modules"
          }
        ]
      }
    }
  },
  {
    "id": "metasploit-framework",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "Metasploit Framework",
    "license": "BSD-3-Clause",
    "url": "https://www.metasploit.com/",
    "tags": [
      "Sızma testi",
      "Exploit",
      "Çerçeve"
    ],
    "summary": {
      "tr": "Zafiyet doğrulama ve sızma testleri için dünyanın en yaygın kullanılan exploit çerçevesi.",
      "en": "The world's most widely used exploitation framework for validating vulnerabilities and penetration testing."
    },
    "description": {
      "tr": "Metasploit Framework; exploit'ler, yükler (payload), tarayıcılar (scanner) ve oturum yönetimi araçlarını tek bir modüler yapıda birleştirir. msfconsole arayüzüyle hedef sistemlerde zafiyetlerin etkisini yetkili test kapsamında doğrulayabilirsiniz.",
      "en": "Metasploit Framework combines exploits, payloads, scanners, and session management in a modular platform. Through msfconsole you can validate how vulnerabilities affect targets within an authorised engagement."
    },
    "install": [
      {
        "label": "Resmî yükleyici",
        "cmd": "curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall && chmod 755 msfinstall && sudo ./msfinstall",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.metasploit.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `msfconsole` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "msfconsole",
            "desc": "Konsolu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `msfconsole` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "msfconsole",
            "desc": "Start the console"
          }
        ]
      }
    }
  },
  {
    "id": "zaproxy",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "OWASP ZAP",
    "license": "Apache-2.0",
    "url": "https://www.zaproxy.org/",
    "tags": [
      "Web güvenliği",
      "Vekil",
      "Sızma testi"
    ],
    "summary": {
      "tr": "Web uygulaması güvenlik testleri için sekmeli vekil, otomatik tarayıcı ve saldırı araçları.",
      "en": "A web application security testing tool with an intercepting proxy, automated scanner, and attack tools."
    },
    "description": {
      "tr": "OWASP ZAP, tarayıcı trafiğini vekil üzerinden yakalayıp düzenlemenize, pasif ve aktif taramalar çalıştırmanıza ve bulguları raporlamanıza olanak tanır. Yeni başlayanlar için sezgisel arayüzü, uzmanlar için API'si vardır.",
      "en": "OWASP ZAP captures and modifies browser traffic through its proxy, runs passive and active scans, and reports findings. It offers an approachable GUI for newcomers and an API for experts."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.zaproxy.ZAP",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.zaproxy.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `zaproxy` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "zaproxy",
            "desc": "OWASP ZAP uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `zaproxy` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "zaproxy",
            "desc": "Launch OWASP ZAP from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "hashcat",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "hashcat",
    "license": "MIT",
    "url": "https://hashcat.net/hashcat/",
    "tags": [
      "Parola",
      "GPU",
      "Hash"
    ],
    "summary": {
      "tr": "GPU ve CPU gücünü kullanarak parola hash'lerini kurtaran dünyanın en hızlı aracı.",
      "en": "The world's fastest password recovery tool, leveraging GPU and CPU acceleration."
    },
    "description": {
      "tr": "hashcat, 300'den fazla hash türünü sözlük saldırıları, kural tabanlı varyasyonlar ve maske tabanlı kaba kuvvetle dener. Kendi parolalarınızın veya yetkili denetimlerdeki hash'lerin gücünü ölçmek için kullanılır.",
      "en": "hashcat attacks more than 300 hash types with dictionary, rule-based, and mask brute-force strategies. It is used to audit the strength of your own passwords or hashes in authorised assessments."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install hashcat",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install hashcat",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://hashcat.net/hashcat/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `hashcat` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "hashcat -b",
            "desc": "Sistemdeki hızı ölçer"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `hashcat` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "hashcat -b",
            "desc": "Run a speed benchmark"
          }
        ]
      }
    }
  },
  {
    "id": "john",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "John the Ripper",
    "license": "GPL-2.0",
    "url": "https://www.openwall.com/john/",
    "tags": [
      "Parola",
      "Hash",
      "Denetim"
    ],
    "summary": {
      "tr": "Parola gücünü denetlemek ve hash'leri kırmak için klasik açık kaynak araç.",
      "en": "The classic open-source password security auditing and hash-cracking tool."
    },
    "description": {
      "tr": "John the Ripper, çok sayıda şifre hash biçimini destekler ve kelime listeleriyle kural tabanlı saldırılar yapar. jumbo sürümü GPU desteği, iki aşamalı saldırı ve zengin biçim kütüphanesiyle gelir.",
      "en": "John the Ripper supports many password hash formats and performs wordlist and rule-based attacks. Its jumbo edition adds GPU acceleration, two-stage attacks, and a rich format library."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install john",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install john",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.openwall.com/john/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `john` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "john --list=formats",
            "desc": "Desteklenen biçimleri listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `john` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "john --list=formats",
            "desc": "List supported hash formats"
          }
        ]
      }
    }
  },
  {
    "id": "aircrack-ng",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "Aircrack-ng",
    "license": "GPL-2.0",
    "url": "https://www.aircrack-ng.org/",
    "tags": [
      "Kablosuz",
      "Wi-Fi",
      "Denetim"
    ],
    "summary": {
      "tr": "Kablosuz ağ güvenliğini test etmek için izleme, yakalama ve analiz araçları seti.",
      "en": "A suite of tools for auditing wireless network security, from capture to analysis."
    },
    "description": {
      "tr": "Aircrack-ng; Wi-Fi adaptörünü izleme moduna almak, el sıkışma paketlerini yakalamak, WPA/WPA2 denemeleri yapmak ve trafiği analiz etmek için kullanılan araçları içerir. Yalnızca kendi ağınızda veya izinli denetimlerde kullanın.",
      "en": "Aircrack-ng includes tools to put Wi-Fi adapters into monitor mode, capture handshakes, test WPA/WPA2 passphrases, and analyse traffic. Use it only on your own networks or authorised audits."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install aircrack-ng",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install aircrack-ng",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.aircrack-ng.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `aircrack-ng` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "aircrack-ng --help",
            "desc": "Komut seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `aircrack-ng` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "aircrack-ng --help",
            "desc": "Show command options"
          }
        ]
      }
    }
  },
  {
    "id": "binwalk",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "Binwalk",
    "license": "MIT",
    "url": "https://github.com/ReFirmLabs/binwalk",
    "tags": [
      "Firmware",
      "Gömülü dosya",
      "Analiz"
    ],
    "summary": {
      "tr": "Bellenim ve ikili dosyaların içindeki gömülü dosya sistemlerini bulan analiz aracı.",
      "en": "A firmware analysis tool for identifying and extracting embedded files and filesystems inside binaries."
    },
    "description": {
      "tr": "Binwalk, yönlendirici ve IoT cihaz bellenimlerindeki sıkıştırılmış arşivleri, dosya sistemlerini ve imzaları otomatik tespit eder. Güvenlik araştırmacıları için bellenim tersine mühendisliğinin ilk adımıdır.",
      "en": "Binwalk automatically identifies compressed archives, filesystems, and signatures inside router and IoT firmware. It is a first step in firmware reverse engineering for security researchers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install binwalk",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install binwalk",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/ReFirmLabs/binwalk",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `binwalk` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "binwalk firmware.bin",
            "desc": "Bellenim içeriğini tarar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `binwalk` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "binwalk firmware.bin",
            "desc": "Scan a firmware image"
          }
        ]
      }
    }
  },
  {
    "id": "radare2",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "radare2",
    "license": "LGPL-3.0",
    "url": "https://rada.re/n/",
    "tags": [
      "Tersine mühendislik",
      "İkili analiz",
      "Hata ayıklama"
    ],
    "summary": {
      "tr": "İkili dosyaları analiz etmek, parçalamak ve hata ayıklamak için kapsamlı tersine mühendislik çerçevesi.",
      "en": "A comprehensive reverse engineering framework for disassembling, analysing, and debugging binaries."
    },
    "description": {
      "tr": "radare2; ikili dosya başlıklarını incelemek, işlevleri ayrıştırmak, akış grafikleri çıkarmak ve programları adım adım izlemek için zengin komut satırı araçları sunar. Eklentiler ve r2ghidra gibi projelerle genişletilebilir.",
      "en": "radare2 offers a rich command-line toolkit for inspecting binary headers, analysing functions, graphing control flow, and stepping through programs. Plugins and projects like r2ghidra extend it further."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install radare2",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install radare2",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://rada.re/n/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `r2` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "r2 -A program",
            "desc": "Analizle birlikte açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `r2` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "r2 -A program",
            "desc": "Open a binary with analysis"
          }
        ]
      }
    }
  },
  {
    "id": "sleuthkit",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "The Sleuth Kit",
    "license": "IPL-1.0",
    "url": "https://www.sleuthkit.org/",
    "tags": [
      "Adli bilişim",
      "Disk imajı",
      "Dosya sistemi"
    ],
    "summary": {
      "tr": "Disk imajlarını adli olarak incelemek için dosya sistemi analiz araçları seti.",
      "en": "A collection of file system and media management forensic analysis tools for disk images."
    },
    "description": {
      "tr": "The Sleuth Kit; disk imajlarındaki bölümleri, silinmiş dosyaları ve zaman çizelgelerini incelemek için fls, icat, mmstat gibi araçlar sunar. Autopsy grafik arayüzünün de arkasındaki motordur.",
      "en": "The Sleuth Kit provides commands like fls, icat, and mmstat for examining partitions, deleted files, and timelines in disk images. It also powers the Autopsy graphical forensic platform."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install sleuthkit",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install sleuthkit",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.sleuthkit.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `sleuthkit` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "fls -r disk.img",
            "desc": "Dosya ve dizinleri özyinelemeli listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `sleuthkit` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "fls -r disk.img",
            "desc": "Recursively list files and directories"
          }
        ]
      }
    }
  },
  {
    "id": "foremost",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "Foremost",
    "license": "GPL-2.0",
    "url": "https://foremost.sourceforge.net/",
    "tags": [
      "Veri kurtarma",
      "Dosya imzası",
      "Adli"
    ],
    "summary": {
      "tr": "Silinmiş dosyaları başlık ve altlık imzalarına göre disk imajından kurtaran adli araç.",
      "en": "A forensic data recovery tool that carves deleted files from disk images using file signatures."
    },
    "description": {
      "tr": "Foremost, dosya sisteminden bağımsız olarak JPEG, PDF, ZIP gibi dosya türlerini imza tabanlı kurtarır. Bozulmuş veya biçimlendirilmiş depolama ortamlarından veri çıkarmak için foremost.conf ile özelleştirilebilir.",
      "en": "Foremost recovers file types such as JPEG, PDF, and ZIP by signature regardless of the filesystem. A custom foremost.conf adapts it for damaged or reformatted media."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install foremost",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install foremost",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://foremost.sourceforge.net/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `foremost` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sudo foremost -i disk.img -o cikti",
            "desc": "Kurtarılan dosyaları çıktı klasörüne yazar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `foremost` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sudo foremost -i disk.img -o cikti",
            "desc": "Write recovered files to an output directory"
          }
        ]
      }
    }
  },
  {
    "id": "exiftool",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "ExifTool",
    "license": "Artistic-2.0",
    "url": "https://exiftool.org/",
    "tags": [
      "Meta veri",
      "EXIF",
      "Adli"
    ],
    "summary": {
      "tr": "Fotoğraf, video ve belgelerdeki meta verileri okuyup yazan kapsamlı araç.",
      "en": "A comprehensive command-line tool for reading and writing metadata in images, videos, and documents."
    },
    "description": {
      "tr": "ExifTool, 20.000'den fazla etiketi destekleyerek fotoğraflardaki kamera, GPS ve düzenleme geçmişi bilgilerini gösterir veya değiştirir. Adli incelemede delil bütünlüğünü anlamak için temel araçtır.",
      "en": "Supporting more than 20,000 tags, ExifTool reads and edits camera, GPS, and editing-history metadata in photos. It is a core tool for understanding evidence integrity in forensic examinations."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install libimage-exiftool-perl",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install libimage-exiftool-perl",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://exiftool.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `exiftool` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "exiftool foto.jpg",
            "desc": "Dosyanın tüm meta verilerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `exiftool` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "exiftool foto.jpg",
            "desc": "Show all metadata in a file"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "masscan",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "Masscan",
    "license": "AGPL-3.0",
    "url": "https://github.com/robertdavidgraham/masscan",
    "tags": [
      "Tarama",
      "Port",
      "Hız"
    ],
    "summary": {
      "tr": "Çok büyük IP aralıklarını yüksek hızda TCP portları için tarayan ağ keşif aracı.",
      "en": "A network reconnaissance tool that scans very large IP ranges for TCP ports at high speed."
    },
    "description": {
      "tr": "Masscan, kendi asenkron TCP yığınını kullanarak internet ölçeğinde port taraması yapar. Çıktıları XML veya JSON olarak kaydedebilir; yetkili ağ testlerinde geniş envanter çıkarmak için tercih edilir.",
      "en": "Masscan uses its own asynchronous TCP stack to scan at internet scale. It can save output as XML or JSON and is often used for broad inventory work in authorised network tests."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install masscan",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install masscan",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/robertdavidgraham/masscan",
    "usage": {
      "tr": {
        "steps": [
          "Masscan aracını uçbirimde `masscan --help` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "masscan --help",
            "desc": "Masscan uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Masscan tool in a terminal with the `masscan --help` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "masscan --help",
            "desc": "Starts Masscan"
          }
        ]
      }
    }
  },
  {
    "id": "amass",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "OWASP Amass",
    "license": "Apache-2.0",
    "url": "https://owasp.org/www-project-amass/",
    "tags": [
      "OSINT",
      "Alt alan adı",
      "Keşif"
    ],
    "summary": {
      "tr": "Açık kaynak istihbaratı kaynaklarını kullanarak alan adı ve alt alan adı envanteri çıkaran araç.",
      "en": "A tool that maps domain names and subdomains using open-source intelligence sources."
    },
    "description": {
      "tr": "Amass; pasif sorgular, DNS bölge aktarımı ve sertifika şeffaflığı gibi yöntemlerle kuruluşların internet varlıklarını haritalar. Sonuçları grafik veritabanına kaydedip görselleştirebilir.",
      "en": "Amass maps an organisation's internet assets through passive queries, DNS transfers, and certificate transparency. It can store results in a graph database for visualisation."
    },
    "install": [
      {
        "label": "Go ile kurulum",
        "cmd": "go install -v github.com/owasp-amass/amass/v4/cmd/amass@master",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://owasp.org/www-project-amass/",
    "usage": {
      "tr": {
        "steps": [
          "OWASP Amass aracını uçbirimde `amass enum -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "amass enum -h",
            "desc": "OWASP Amass uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the OWASP Amass tool in a terminal with the `amass enum -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "amass enum -h",
            "desc": "Starts OWASP Amass"
          }
        ]
      }
    }
  },
  {
    "id": "theharvester",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "theHarvester",
    "license": "GPL-2.0",
    "url": "https://github.com/laramies/theHarvester",
    "tags": [
      "OSINT",
      "E-posta",
      "Keşif"
    ],
    "summary": {
      "tr": "Alan adlarına ait e-posta adresleri, alt alan adları ve açık kaynak bilgilerini toplayan OSINT aracı.",
      "en": "An OSINT tool that gathers email addresses, subdomains, and public information for domains."
    },
    "description": {
      "tr": "theHarvester; arama motorları, sertifika kayıtları ve DNS kaynaklarını sorgulayarak kurum hakkında açık kaynak istihbaratı toplar. Pentest öncesi kapsam belirleme ve sosyal mühendislik yüzeyi analizi için kullanılır.",
      "en": "theHarvester collects open-source intelligence from search engines, certificate records, and DNS sources. It is used before pentests to scope targets and analyse social-engineering exposure."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install theHarvester",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/laramies/theHarvester",
    "usage": {
      "tr": {
        "steps": [
          "theHarvester aracını uçbirimde `theHarvester -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "theHarvester -h",
            "desc": "theHarvester uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the theHarvester tool in a terminal with the `theHarvester -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "theHarvester -h",
            "desc": "Starts theHarvester"
          }
        ]
      }
    }
  },
  {
    "id": "subfinder",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "Subfinder",
    "license": "MIT",
    "url": "https://github.com/projectdiscovery/subfinder",
    "tags": [
      "Alt alan adı",
      "Pasif keşif",
      "Go"
    ],
    "summary": {
      "tr": "Pasif kaynaklardan alt alan adlarını hızlıca keşfetmek için kullanılan komut satırı aracı.",
      "en": "A command-line tool for quickly discovering subdomains from passive sources."
    },
    "description": {
      "tr": "Subfinder; sertifika şeffaflığı, DNS veri kümeleri ve çeşitli çevrimiçi kaynakları kullanarak alt alan adı listeleri üretir. Çıktıyı diğer ProjectDiscovery araçlarına boru hattıyla aktarabilirsiniz.",
      "en": "Subfinder builds subdomain lists from certificate transparency, DNS datasets, and various online sources. Its output pipes cleanly into other ProjectDiscovery tools."
    },
    "install": [
      {
        "label": "Go ile kurulum",
        "cmd": "go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/projectdiscovery/subfinder",
    "usage": {
      "tr": {
        "steps": [
          "Subfinder aracını uçbirimde `subfinder -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "subfinder -h",
            "desc": "Subfinder uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Subfinder tool in a terminal with the `subfinder -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "subfinder -h",
            "desc": "Starts Subfinder"
          }
        ]
      }
    }
  },
  {
    "id": "nuclei",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "Nuclei",
    "license": "MIT",
    "url": "https://github.com/projectdiscovery/nuclei",
    "tags": [
      "Zafiyet taraması",
      "Şablon",
      "Keşif"
    ],
    "summary": {
      "tr": "YAML tabanlı şablonlarla web servislerinde bilinen zafiyet ve yapılandırma hatalarını tarayan araç.",
      "en": "A tool that scans web services for known vulnerabilities and misconfigurations using YAML-based templates."
    },
    "description": {
      "tr": "Nuclei; topluluk tarafından sürdürülen şablonlarla CVE, yanlış yapılandırma, bilgi sızıntısı ve varsayılan kimlik bilgileri gibi kontroller yapar. Hızlı ve düşük yanlış pozitif oranıyla sürekli güvenlik testlerine uygundur.",
      "en": "Nuclei runs community-maintained templates to check CVEs, misconfigurations, information leaks, and default credentials. It is fast, has a low false-positive rate, and suits continuous security testing."
    },
    "install": [
      {
        "label": "Go ile kurulum",
        "cmd": "go install -v github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/projectdiscovery/nuclei",
    "usage": {
      "tr": {
        "steps": [
          "Nuclei aracını uçbirimde `nuclei -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "nuclei -h",
            "desc": "Nuclei uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Nuclei tool in a terminal with the `nuclei -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "nuclei -h",
            "desc": "Starts Nuclei"
          }
        ]
      }
    }
  },
  {
    "id": "hydra",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "Hydra",
    "license": "AGPL-3.0",
    "url": "https://github.com/vanhauser-thc/thc-hydra",
    "tags": [
      "Parola",
      "Giriş",
      "Denetim"
    ],
    "summary": {
      "tr": "SSH, FTP, HTTP ve veritabanı gibi servislerde zayıf parolaları yetkili testlerde denetleyen araç.",
      "en": "A tool that audits weak passwords on services such as SSH, FTP, HTTP, and databases during authorised tests."
    },
    "description": {
      "tr": "Hydra; çok sayıda protokol için paralel giriş denemeleri yapar ve kullanıcı/parola listelerini destekler. Kendi sistemlerinizin parola dayanıklılığını ölçmek için laboratuvar ortamında kullanılmalıdır.",
      "en": "Hydra performs parallel login attempts across dozens of protocols and supports username/password lists. It should be used in lab environments to measure the password strength of your own systems."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install hydra",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install hydra",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/vanhauser-thc/thc-hydra",
    "usage": {
      "tr": {
        "steps": [
          "Hydra aracını uçbirimde `hydra -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "hydra -h",
            "desc": "Hydra uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Hydra tool in a terminal with the `hydra -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "hydra -h",
            "desc": "Starts Hydra"
          }
        ]
      }
    }
  },
  {
    "id": "impacket",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "Impacket",
    "license": "Apache-2.0",
    "url": "https://github.com/fortra/impacket",
    "tags": [
      "Active Directory",
      "SMB",
      "Python"
    ],
    "summary": {
      "tr": "Windows ağ protokollerini ve Active Directory yapılarını sınamak için Python araç ve kütüphane koleksiyonu.",
      "en": "A collection of Python tools and libraries for testing Windows network protocols and Active Directory."
    },
    "description": {
      "tr": "Impacket; SMB, Kerberos, LDAP ve Windows RPC protokollerini uygular; secretsdump, psexec ve smbclient gibi araçlarla kimlik doğrulama ve yapılandırma denetimleri yapar. Güvenlik araştırmacıları ve sızma testçileri tarafından yaygın kullanılır.",
      "en": "Impacket implements SMB, Kerberos, LDAP, and Windows RPC protocols, with tools such as secretsdump, psexec, and smbclient for authentication and configuration audits. It is widely used by security researchers and penetration testers."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install impacket",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/fortra/impacket",
    "usage": {
      "tr": {
        "steps": [
          "Impacket aracını uçbirimde `impacket-secretsdump -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "impacket-secretsdump -h",
            "desc": "Impacket uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Impacket tool in a terminal with the `impacket-secretsdump -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "impacket-secretsdump -h",
            "desc": "Starts Impacket"
          }
        ]
      }
    }
  },
  {
    "id": "netexec",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "NetExec",
    "license": "BSD-2-Clause",
    "url": "https://github.com/Pennyw0rth/NetExec",
    "tags": [
      "Active Directory",
      "SMB",
      "Denetim"
    ],
    "summary": {
      "tr": "Windows ve Active Directory ağlarında kimlik bilgilerini doğrulayıp servisleri denetleyen araç.",
      "en": "A tool for validating credentials and auditing services across Windows and Active Directory networks."
    },
    "description": {
      "tr": "NetExec, CrackMapExec projesinin devamı olarak SMB, WinRM, LDAP, MSSQL ve SSH gibi protokollerde modüler denetimler sunar. Yetkili ağ değerlendirmelerinde erişim yollarını ve yanlış yapılandırmaları raporlamak için kullanılır.",
      "en": "NetExec continues the CrackMapExec project with modular audits over SMB, WinRM, LDAP, MSSQL, and SSH. It is used in authorised network assessments to report access paths and misconfigurations."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install netexec",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/Pennyw0rth/NetExec",
    "usage": {
      "tr": {
        "steps": [
          "NetExec aracını uçbirimde `netexec -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "netexec -h",
            "desc": "NetExec uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the NetExec tool in a terminal with the `netexec -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "netexec -h",
            "desc": "Starts NetExec"
          }
        ]
      }
    }
  },
  {
    "id": "bettercap",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "Bettercap",
    "license": "GPL-3.0",
    "url": "https://www.bettercap.org/",
    "tags": [
      "Ağ saldırı",
      "MITM",
      "Keşif"
    ],
    "summary": {
      "tr": "Ağ keşfi, trafik analizi ve ortadaki adam testleri için modüler güvenlik aracı.",
      "en": "A modular security tool for network reconnaissance, traffic analysis, and man-in-the-middle testing."
    },
    "description": {
      "tr": "Bettercap; ARP, DNS, HTTP ve Bluetooth gibi katmanlarda saldırı ve izleme modülleri sunar; etkileşimli kabuk veya web arayüzüyle yönetilir. Yalnızca sahibi olduğunuz veya izin verilen ağlarda kullanılmalıdır.",
      "en": "Bettercap offers attack and monitoring modules for ARP, DNS, HTTP, Bluetooth, and more, managed from an interactive shell or web UI. It must only be used on networks you own or have permission to test."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install bettercap",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install bettercap",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.bettercap.org/",
    "usage": {
      "tr": {
        "steps": [
          "Bettercap uygulamasını uygulama menüsünden veya `bettercap` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "bettercap",
            "desc": "Bettercap uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Bettercap from your application menu or with the `bettercap` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "bettercap",
            "desc": "Starts Bettercap"
          }
        ]
      }
    }
  },
  {
    "id": "searchsploit",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "SearchSploit",
    "license": "GPL-2.0",
    "url": "https://www.exploit-db.com/searchsploit",
    "tags": [
      "Exploit-DB",
      "Arama",
      "Zafiyet"
    ],
    "summary": {
      "tr": "Exploit-DB arşivini yerel olarak aramak ve ilgili açık istismar kodlarını görüntülemek için araç.",
      "en": "A tool for locally searching the Exploit-DB archive and viewing the associated public exploit code."
    },
    "description": {
      "tr": "SearchSploit, indirdiğiniz Exploit-DB koleksiyonunu hızlıca tarayarak yazılım adı, sürüm veya CVE'ye göre eşleşmeleri listeler. Çevrimdışı çalışabilmesi sayesinde laboratuvar ortamlarında pratiktir.",
      "en": "SearchSploit scans your local Exploit-DB collection to list matches by software name, version, or CVE. Its offline operation makes it practical in lab environments."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install exploitdb",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install exploitdb",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.exploit-db.com/searchsploit",
    "usage": {
      "tr": {
        "steps": [
          "SearchSploit aracını uçbirimde `searchsploit` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "searchsploit",
            "desc": "SearchSploit uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the SearchSploit tool in a terminal with the `searchsploit` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "searchsploit",
            "desc": "Starts SearchSploit"
          }
        ]
      }
    }
  },
  {
    "id": "volatility3",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "Volatility 3",
    "license": "GPL-2.0",
    "url": "https://github.com/volatilityfoundation/volatility3",
    "tags": [
      "Bellek",
      "Adli analiz",
      "RAM"
    ],
    "summary": {
      "tr": "Bellek dökümlerinden süreç, bağlantı ve zararlı yazılım izlerini çıkaran adli analiz çerçevesi.",
      "en": "A forensics framework that extracts processes, connections, and malware traces from memory dumps."
    },
    "description": {
      "tr": "Volatility 3; Windows, Linux ve macOS bellek dökümlerini analiz ederek çalışan süreçleri, açık bağlantıları, yüklü modülleri ve şüpheli kalıntıları listeler. Eklentilerle olay müdahalesi ve zararlı yazılım incelemelerinde kullanılır.",
      "en": "Volatility 3 analyses Windows, Linux, and macOS memory dumps to list running processes, open connections, loaded modules, and suspicious artefacts. Plugins support incident response and malware investigations."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install volatility3",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/volatilityfoundation/volatility3",
    "usage": {
      "tr": {
        "steps": [
          "Volatility 3 aracını uçbirimde `vol -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "vol -h",
            "desc": "Volatility 3 uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Volatility 3 tool in a terminal with the `vol -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "vol -h",
            "desc": "Starts Volatility 3"
          }
        ]
      }
    }
  },
  {
    "id": "autopsy",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "Autopsy",
    "license": "Apache-2.0",
    "url": "https://www.autopsy.com/",
    "tags": [
      "Dijital adli",
      "İmaj",
      "Arayüz"
    ],
    "summary": {
      "tr": "Disk imajlarını incelemek ve dijital delilleri yönetmek için grafik adli analiz platformu.",
      "en": "A graphical digital forensics platform for examining disk images and managing evidence."
    },
    "description": {
      "tr": "Autopsy; disk imajlarını, dosya sistemlerini ve silinmiş dosyaları arar; zaman çizelgesi, anahtar kelime ve dosya türü filtreleri sunar. The Sleuth Kit altyapısını kullanarak vaka tabanlı inceleme yapmanızı sağlar.",
      "en": "Autopsy searches disk images, file systems, and deleted files, with timeline, keyword, and file-type filters. It uses The Sleuth Kit infrastructure to support case-based investigations."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install autopsy",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install autopsy",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.autopsy.com/",
    "usage": {
      "tr": {
        "steps": [
          "Autopsy uygulamasını uygulama menüsünden veya `autopsy` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "autopsy",
            "desc": "Autopsy uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Autopsy from your application menu or with the `autopsy` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "autopsy",
            "desc": "Starts Autopsy"
          }
        ]
      }
    }
  },
  {
    "id": "guymager",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "Guymager",
    "license": "GPL-2.0",
    "url": "https://guymager.sourceforge.io/",
    "tags": [
      "Disk imajı",
      "Adli kopyalama",
      "Doğrulama"
    ],
    "summary": {
      "tr": "Adli inceleme için disk ve aygıt imajlarını hızlı ve doğrulanabilir biçimde alan araç.",
      "en": "A tool for creating fast, verifiable forensic images of disks and devices."
    },
    "description": {
      "tr": "Guymager; AFF, EWF ve DD biçimlerinde imaj alabilir, ilerlemeyi paralel iş parçacıklarıyla hızlandırır ve MD5/SHA-256 özetleriyle bütünlüğü doğrular. Kanıt zincirini korumak için imaj meta verilerini kaydeder.",
      "en": "Guymager creates AFF, EWF, and DD images, accelerates progress with parallel threads, and verifies integrity with MD5/SHA-256 hashes. It records image metadata to preserve the chain of custody."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install guymager",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install guymager",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://guymager.sourceforge.io/",
    "usage": {
      "tr": {
        "steps": [
          "Guymager uygulamasını uygulama menüsünden veya `guymager` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "guymager",
            "desc": "Guymager uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Guymager from your application menu or with the `guymager` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "guymager",
            "desc": "Starts Guymager"
          }
        ]
      }
    }
  },
  {
    "id": "yara",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "YARA",
    "license": "BSD-3-Clause",
    "url": "https://virustotal.github.io/yara/",
    "tags": [
      "Zararlı yazılım",
      "Kural",
      "Tarama"
    ],
    "summary": {
      "tr": "Dosya ve bellek içeriğini desen tabanlı kurallarla eşleştirmek için zararlı yazılım analiz aracı.",
      "en": "A malware analysis tool that matches file and memory content against pattern-based rules."
    },
    "description": {
      "tr": "YARA; metin, bayt dizisi ve düzenli ifade kuralları yazarak zararlı yazılım ailelerini veya şüpheli dosyaları tanımlamanızı sağlar. Olay müdahalesi, dosya taraması ve tehdit avcılığında standart araçtır.",
      "en": "YARA lets you write rules from strings, byte sequences, and regular expressions to identify malware families or suspicious files. It is a standard tool in incident response, file scanning, and threat hunting."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install yara",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install yara",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://virustotal.github.io/yara/",
    "usage": {
      "tr": {
        "steps": [
          "YARA aracını uçbirimde `yara -v` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "yara -v",
            "desc": "YARA uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the YARA tool in a terminal with the `yara -v` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "yara -v",
            "desc": "Starts YARA"
          }
        ]
      }
    }
  },
  {
    "id": "bulk-extractor",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "bulk_extractor",
    "license": "Public Domain",
    "url": "https://github.com/simsong/bulk_extractor",
    "tags": [
      "Adli analiz",
      "Veri kurtarma",
      "Desen"
    ],
    "summary": {
      "tr": "Disk imajlarından e-posta, URL, kredi kartı ve diğer yapılandırılmış verileri hızla çıkaran adli araç.",
      "en": "A forensic tool that rapidly extracts emails, URLs, credit-card numbers, and other structured data from disk images."
    },
    "description": {
      "tr": "bulk_extractor, dosya sistemi yapısına bağlı kalmadan ham veri üzerinde paralel desen taraması yapar ve bulguları rapor dosyalarına yazar. Büyük imajlarda bile dakikalar içinde özet çıkarabilir.",
      "en": "bulk_extractor runs parallel pattern scans over raw data without relying on file-system structure and writes findings to report files. It can produce a summary in minutes even on large images."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install bulk-extractor",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install bulk-extractor",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/simsong/bulk_extractor",
    "usage": {
      "tr": {
        "steps": [
          "bulk_extractor aracını uçbirimde `bulk_extractor -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "bulk_extractor -h",
            "desc": "bulk_extractor uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the bulk_extractor tool in a terminal with the `bulk_extractor -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "bulk_extractor -h",
            "desc": "Starts bulk_extractor"
          }
        ]
      }
    }
  },
  {
    "id": "imhex",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "ImHex",
    "license": "GPL-2.0-only",
    "url": "https://imhex.werwolv.net/",
    "tags": [
      "Hex editörü",
      "Tersine mühendislik",
      "Desen dili"
    ],
    "summary": {
      "tr": "İkili dosyaları renkli desenler ve gelişmiş özelliklerle incelemek için modern hex editörü.",
      "en": "A modern hex editor for inspecting binary files with colourful patterns and advanced features."
    },
    "description": {
      "tr": "ImHex; özel desen diliyle dosya yapılarını görselleştirir, veri denetçisi ve betik desteği sunar. Tersine mühendislik ve dosya biçimi analizini hızlandırır.",
      "en": "ImHex visualises file structures with a custom pattern language and offers a data inspector and scripting. It speeds up reverse engineering and file format analysis."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.werwolv.ImHex",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.werwolv.net/imhex/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve incelemek istediğiniz ikili dosyayı yükleyin.",
          "Desen dilini kullanarak dosya yapısını çözümleyin veya baytları düzenleyin."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.werwolv.ImHex",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and load the binary file you want to inspect.",
          "Use the pattern language to parse the file structure or edit bytes."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.werwolv.ImHex",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "pwntools",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "pwntools",
    "license": "MIT",
    "url": "https://pwntools.com/",
    "tags": [
      "İkili sömürü",
      "Python",
      "CTF"
    ],
    "summary": {
      "tr": "İkili dosya sömürüsü ve CTF görevleri için Python tabanlı geliştirme kütüphanesi.",
      "en": "A Python development library for binary exploitation and CTF challenges."
    },
    "description": {
      "tr": "pwntools; uzak bağlantılar, ROP zinciri oluşturma, ELF analizi ve kabuk kodu yardımcıları sunar. Sömürü betiklerini hızlıca yazmayı ve test etmeyi kolaylaştırır.",
      "en": "pwntools offers remote connections, ROP chain building, ELF analysis and shellcode helpers. It makes writing and testing exploit scripts much faster."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user pwntools",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.pwntools.com/",
    "usage": {
      "tr": {
        "steps": [
          "Python betiğinizde `from pwn import *` ile kütüphaneyi içe aktarın.",
          "Hedef ikiliyi `ELF()` veya `process()` ile yükleyip etkileşimli olarak test edin."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import pwn; print(pwn.__version__)\"",
            "desc": "Kurulumu doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Import the library in your Python script with `from pwn import *`.",
          "Load the target binary with `ELF()` or `process()` and test interactively."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import pwn; print(pwn.__version__)\"",
            "desc": "Verify the installation"
          }
        ]
      }
    }
  },
  {
    "id": "dirsearch",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "dirsearch",
    "license": "MIT",
    "url": "https://github.com/maurosoria/dirsearch",
    "tags": [
      "Web",
      "Keşif",
      "Dizin tarama"
    ],
    "summary": {
      "tr": "Web sunucularında gizli dizin ve dosyaları kelime listeleriyle tarayan araç.",
      "en": "A tool that brute-forces hidden directories and files on web servers using wordlists."
    },
    "description": {
      "tr": "dirsearch; özyinelemeli tarama, özel uzantılar, durum kodu filtreleri ve oturum çerezleriyle web içeriği keşfi yapar. Yalnızca yetkili olduğunuz hedeflerde kullanılmalıdır.",
      "en": "dirsearch discovers web content with recursive scanning, custom extensions, status code filters and session cookies. Use it only on targets you are authorised to test."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user dirsearch",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/maurosoria/dirsearch",
    "usage": {
      "tr": {
        "steps": [
          "`dirsearch -u https://hedef.example -e php,html` komutuyla taramayı başlatın.",
          "Çıktıdaki durum kodlarını ve bulunan yolları inceleyip raporu kaydedin."
        ],
        "tips": [
          {
            "cmd": "dirsearch --help",
            "desc": "Kullanım seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start a scan with `dirsearch -u https://target.example -e php,html`.",
          "Review status codes and discovered paths and save the report."
        ],
        "tips": [
          {
            "cmd": "dirsearch --help",
            "desc": "Show usage options"
          }
        ]
      }
    }
  },
  {
    "id": "wifite",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "Wifite",
    "license": "GPL-2.0",
    "url": "https://github.com/kimocoder/wifite2",
    "tags": [
      "Kablosuz",
      "WPS",
      "Denetim"
    ],
    "summary": {
      "tr": "Kablosuz ağ güvenliğini test etmek için saldırı araçlarını otomatikleştiren betik.",
      "en": "A script that automates wireless security auditing tools for testing Wi-Fi networks."
    },
    "description": {
      "tr": "Wifite; hedef ağları tarayıp WPA/WPS saldırılarını uygun araçlarla otomatikleştirir. Yalnızca kendi ağınızda veya yetkili testlerde kullanılmalıdır.",
      "en": "Wifite scans target networks and automates WPA/WPS attacks using the appropriate tools. Use it only on your own network or in authorised tests."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wifite",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/kimocoder/wifite2/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Kablosuz arayüzünüzü izleme moduna geçirin.",
          "`sudo wifite` komutunu çalıştırıp listeden hedef ağı seçin."
        ],
        "tips": [
          {
            "cmd": "sudo wifite --help",
            "desc": "Seçenekleri gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Put your wireless interface into monitor mode.",
          "Run `sudo wifite` and select the target network from the list."
        ],
        "tips": [
          {
            "cmd": "sudo wifite --help",
            "desc": "Show options"
          }
        ]
      }
    }
  },
  {
    "id": "reaver",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "Reaver",
    "license": "GPL-2.0-or-later",
    "url": "https://github.com/t6x/reaver-wps-fork-t6x",
    "tags": [
      "WPS",
      "Kablosuz",
      "Denetim"
    ],
    "summary": {
      "tr": "WPS PIN açığı bulunan yönlendiricilere karşı brute-force denemesi yapan araç.",
      "en": "A tool that performs brute-force WPS PIN attacks against vulnerable routers."
    },
    "description": {
      "tr": "Reaver; WPS protokolündeki PIN denemelerini test ederek zayıf yapılandırılmış kablosuz ağların erişim anahtarını doğrulamanızı sağlar. Yalnızca yetkili testlerde kullanılmalıdır.",
      "en": "Reaver tests WPS PIN responses to validate access keys on weakly configured wireless networks. Use it only in authorised testing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install reaver",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/t6x/reaver-wps-fork-t6x",
    "usage": {
      "tr": {
        "steps": [
          "Kablosuz arayüzü izleme moduna alın.",
          "`sudo reaver -i arayuz` komutuyla hedef ağı bulup saldırıyı başlatın."
        ],
        "tips": [
          {
            "cmd": "reaver --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Put the wireless interface into monitor mode.",
          "Run `sudo reaver -i interface` to find the target and start the attack."
        ],
        "tips": [
          {
            "cmd": "reaver --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "testssl-sh",
    "categoryId": "hacking",
    "subcategoryId": "recon",
    "name": "testssl.sh",
    "license": "GPL-2.0-only",
    "url": "https://testssl.sh/",
    "tags": [
      "TLS",
      "SSL",
      "Denetim"
    ],
    "summary": {
      "tr": "Sunucuların TLS/SSL yapılandırmasını ve bilinen açıklara karşı durumunu denetleyen betik.",
      "en": "A script that checks TLS/SSL configurations and known vulnerabilities on servers."
    },
    "description": {
      "tr": "testssl.sh; desteklenen protokoller, şifre paketleri, sertifika zinciri ve Heartbleed gibi açıklar için ayrıntılı bir rapor üretir. Yalnızca yetkili hedeflerde kullanılmalıdır.",
      "en": "testssl.sh produces a detailed report on supported protocols, cipher suites, certificate chains and vulnerabilities such as Heartbleed. Use it only on authorised targets."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install testssl.sh",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://testssl.sh/",
    "usage": {
      "tr": {
        "steps": [
          "`testssl.sh https://example.com` komutuyla denetimi başlatın.",
          "Çıktıdaki kırmızı ve sarı uyarıları inceleyip yapılandırmayı düzeltin."
        ],
        "tips": [
          {
            "cmd": "testssl.sh --help",
            "desc": "Seçenekleri gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the audit with `testssl.sh https://example.com`.",
          "Review red and yellow findings and fix the configuration."
        ],
        "tips": [
          {
            "cmd": "testssl.sh --help",
            "desc": "Show options"
          }
        ]
      }
    }
  },
  {
    "id": "medusa",
    "categoryId": "hacking",
    "subcategoryId": "exploitation",
    "name": "Medusa",
    "license": "GPL-2.0",
    "url": "https://github.com/jmk-foofus/medusa",
    "tags": [
      "Parola denetimi",
      "Brute-force",
      "CLI"
    ],
    "summary": {
      "tr": "Çok sayıda protokolde hızlı ve paralel parola denemesi yapan denetim aracı.",
      "en": "A fast, parallel password auditing tool supporting many protocols."
    },
    "description": {
      "tr": "Medusa; SSH, FTP, HTTP, SMB, MySQL ve daha birçok protokol için modüler parola denemeleri yapar. Paralel görevlerle denetim süresini kısaltır; yetkili sistemlerde kullanılmalıdır.",
      "en": "Medusa performs modular password audits for SSH, FTP, HTTP, SMB, MySQL and many other protocols. Parallel tasks shorten audit time; use it only on authorised systems."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install medusa",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/jmk-foofus/medusa",
    "usage": {
      "tr": {
        "steps": [
          "Hedef ve kullanıcı listesini belirleyip `medusa -h hedef -u kullanici -P sozluk.txt -M ssh` komutunu çalıştırın.",
          "Sonuçları inceleyip bulunan geçerli kimlik bilgilerini raporlayın."
        ],
        "tips": []
      },
      "en": {
        "steps": [
          "Choose the target and user list, then run `medusa -h target -u user -P wordlist.txt -M ssh`.",
          "Review the results and report any valid credentials found."
        ],
        "tips": []
      }
    }
  },
  {
    "id": "ghidra",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "Ghidra",
    "icon": "org.ghidra_sre.Ghidra",
    "license": "Apache-2.0",
    "url": "https://ghidra-sre.org/",
    "tags": [
      "Hacking & Pentest",
      "Adli Analiz ve Tersine Mühendislik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "NSA tarafından geliştirilen açık kaynak tersine mühendislik ve ikili analiz paketi.",
      "en": "Ghidra Reverse Engineering Suite"
    },
    "description": {
      "tr": "NSA tarafından geliştirilen açık kaynak tersine mühendislik ve ikili analiz paketi. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Ghidra is a software reverse engineering (SRE) framework. This framework includes a suite of full-featured, high-end software analysis tools that enable users to analyze compiled code. Capabilities include disassembly, assembly, decompilation, graphing, and scripting, along with hundreds of other features. Ghidra supports a wide variety of processor instruction sets and executable formats and can be run in both user-interactive and automated modes. Users may also develop their own Ghidra plug-in components and/or scripts using Java or Python."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.ghidra_sre.Ghidra",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://htmlpreview.github.io/?https://github.com/NationalSecurityAgency/ghidra/blob/stable/GhidraDocs/CheatSheet.html",
    "usage": {
      "tr": {
        "steps": [
          "Ghidra uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.ghidra_sre.Ghidra",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.ghidra_sre.Ghidra",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ghidra from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.ghidra_sre.Ghidra",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.ghidra_sre.Ghidra",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "cutter",
    "categoryId": "hacking",
    "subcategoryId": "forensics",
    "name": "Cutter",
    "icon": "re.rizin.cutter",
    "license": "GPL-3.0",
    "url": "https://cutter.re/",
    "tags": [
      "Hacking & Pentest",
      "Adli Analiz ve Tersine Mühendislik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "radare2 tabanlı, açık kaynak tersine mühendislik ve ikili analiz arayüzü.",
      "en": "Free and Open Source Reverse Engineering Platform powered by Rizin and Qt"
    },
    "description": {
      "tr": "radare2 tabanlı, açık kaynak tersine mühendislik ve ikili analiz arayüzü. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Cutter is a free and open-source GUI for Rizin. Willing to create an advanced, customizable and free reverse engineering framework."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub re.rizin.cutter",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://cutter.re/docs",
    "usage": {
      "tr": {
        "steps": [
          "Cutter uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run re.rizin.cutter",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update re.rizin.cutter",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Cutter from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run re.rizin.cutter",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update re.rizin.cutter",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
