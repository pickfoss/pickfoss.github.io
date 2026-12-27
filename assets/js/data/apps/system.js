window.LP.data.addApps([
  {
    "id": "btop",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "btop++",
    "license": "Apache-2.0",
    "url": "https://github.com/aristocratos/btop",
    "tags": [
      "Terminal",
      "Monitor",
      "CPU/RAM"
    ],
    "summary": {
      "tr": "CPU, bellek, disk, ağ ve süreçleri modern grafiklerle gösteren terminal sistem izleyicisi.",
      "en": "Feature-rich terminal resource monitor displaying CPU, memory, disks, network, and processes."
    },
    "description": {
      "tr": "btop++, uçbirim içinde fare desteğiyle çalışan, işlemci çekirdeklerini, bellek kullanımını, ağ trafiğini ve çalışan süreçleri okunaklı grafiklerle sunan hızlı bir sistem izleme aracıdır.",
      "en": "btop++ provides a responsive, mouse-enabled terminal dashboard for inspecting per-core CPU load, memory allocation, disk I/O, network bandwidth, and process trees."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install btop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install btop",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "usage": {
      "tr": {
        "steps": [
          "Uçbirimde `btop` komutunu çalıştırarak canlı sistem panosunu açın.",
          "CPU, bellek, disk ve ağ panellerini fare veya ok tuşlarıyla inceleyin.",
          "Süreç listesinde bir uygulamayı seçip `k` tuşuyla sonlandırabilir, `Esc` ile ayarlara girebilirsiniz."
        ],
        "tips": [
          {
            "cmd": "btop",
            "desc": "Tam ekran sistem ve süreç izleme arayüzünü başlatır"
          },
          {
            "cmd": "btop -p 1",
            "desc": "Önceden tanımlı 1 numaralı minimalist görünümle başlar"
          },
          {
            "cmd": "btop --utf-force",
            "desc": "Karakter sorunlarında UTF-8 grafik çizimini zorlar"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `btop` in any terminal to open the live resource dashboard.",
          "Inspect CPU cores, memory, disk I/O, and network graphs with mouse or arrow keys.",
          "Select any process to inspect or terminate (`k`), or press `Esc` for themes and options."
        ],
        "tips": [
          {
            "cmd": "btop",
            "desc": "Launch the full-screen interactive system monitor"
          },
          {
            "cmd": "btop -p 1",
            "desc": "Start with preset layout #1"
          },
          {
            "cmd": "btop --utf-force",
            "desc": "Force UTF-8 box-drawing characters if needed"
          }
        ]
      }
    }
  },
  {
    "id": "htop",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "htop",
    "icon": "htop",
    "license": "GPL-2.0",
    "url": "https://htop.dev/",
    "tags": [
      "Terminal",
      "Processes",
      "Lightweight"
    ],
    "summary": {
      "tr": "Klasik top komutuna renkli, etkileşimli ve klavye/fare dostu bir alternatif sunan süreç izleyicisi.",
      "en": "Interactive process viewer and system monitor offering an intuitive upgrade over top."
    },
    "description": {
      "tr": "htop, sunucular ve masaüstü sistemlerde çalışan süreçleri ağaç görünümünde incelemek, öncelik (nice) değerini değiştirmek ve takılan uygulamaları sonlandırmak için standart araçtır.",
      "en": "htop lets administrators scroll vertically and horizontally through processes, view process trees, adjust nice values, and send signals effortlessly."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install htop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install htop",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "usage": {
      "tr": {
        "steps": [
          "Uçbirime `htop` yazarak çalışan tüm süreçleri ve kaynak tüketimini görün.",
          "`F6` ile CPU veya bellek kullanımına göre sıralayın, `F3` ile süreç adı arayın.",
          "Sorunlu bir süreci seçip `F9` tuşuna basarak uygun sinyalle (SIGTERM/SIGKILL) kapatın."
        ],
        "tips": [
          {
            "cmd": "htop",
            "desc": "Tüm kullanıcıların süreçlerini canlı izler"
          },
          {
            "cmd": "htop -u $USER",
            "desc": "Yalnızca kendi kullanıcınıza ait süreçleri listeler"
          },
          {
            "cmd": "htop -t",
            "desc": "Süreçleri ebeveyn-çocuk ağaç görünümünde açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `htop` in your terminal to view CPU, RAM, and running processes.",
          "Press `F6` to sort by CPU or memory, and `F3` to search by process name.",
          "Select a hung process and press `F9` to send a termination signal."
        ],
        "tips": [
          {
            "cmd": "htop",
            "desc": "Monitor all running system processes interactively"
          },
          {
            "cmd": "htop -u $USER",
            "desc": "Filter processes owned by your current user"
          },
          {
            "cmd": "htop -t",
            "desc": "Start directly in process tree view"
          }
        ]
      }
    }
  },
  {
    "id": "mission-center",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Mission Center",
    "license": "GPL-3.0",
    "url": "https://missioncenter.io/",
    "tags": [
      "GUI",
      "GPU",
      "GTK4"
    ],
    "summary": {
      "tr": "CPU, bellek, disk, ağ ve GPU kullanımını modern grafik arayüzle takip eden sistem izleyicisi.",
      "en": "Modern graphical desktop monitor tracking CPU, memory, disk, network, and GPU metrics."
    },
    "description": {
      "tr": "Mission Center, GTK4 ve Rust tabanlı arayüzüyle donanım kaynaklarını, fan hızlarını ve uygulama/hizmet tüketimlerini anlaşılır grafiklerle görselleştirir.",
      "en": "Mission Center monitors CPU, memory, disk, network, and GPU utilization with clean real-time graphs and a built-in process and service manager."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "flatpak install flathub io.missioncenter.MissionCenter",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub io.missioncenter.MissionCenter",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.missioncenter.MissionCenter",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "usage": {
      "tr": {
        "steps": [
          "Uygulama menüsünden Mission Center'ı başlatın.",
          "Performans sekmesinde CPU, RAM, Disk, Ağ ve GPU grafiklerini canlı izleyin.",
          "Uygulamalar sekmesinden yüksek kaynak tüketen programları kapatın."
        ],
        "tips": [
          {
            "cmd": "Performans",
            "desc": "Sol kenar çubuğundan GPU ve VRAM kullanımını seçebilirsiniz"
          },
          {
            "cmd": "Hizmetler",
            "desc": "Arka plan systemd servislerinin durumunu görüntüler"
          },
          {
            "cmd": "Tercihler",
            "desc": "Grafik güncelleme hızını 0.5 sn ile 5 sn arasında ayarlayın"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Mission Center from your application menu.",
          "Switch between CPU, Memory, Disk, Network, and GPU graphs in Performance.",
          "Inspect or stop resource-heavy apps and services from the Apps tab."
        ],
        "tips": [
          {
            "cmd": "Performance Tab",
            "desc": "Click GPU in the sidebar to track utilization and VRAM"
          },
          {
            "cmd": "Services Tab",
            "desc": "Inspect running systemd background services"
          },
          {
            "cmd": "Preferences",
            "desc": "Adjust graph refresh interval to your preference"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-disks",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "GNOME Disks",
    "license": "GPL-2.0+",
    "url": "https://apps.gnome.org/DiskUtility/",
    "tags": [
      "SMART",
      "ISO",
      "Disks"
    ],
    "summary": {
      "tr": "Sürücü sağlığını (SMART) denetleme, ISO yazdırma ve bağlama seçeneklerini yöneten GUI aracı.",
      "en": "Straightforward GUI utility for managing drives, SMART health diagnostics, and disk images."
    },
    "description": {
      "tr": "GNOME Disks (gnome-disk-utility), USB belleklere ISO yazdırma, disk okuma/yazma hız testi yapma ve SSD/HDD SMART sağlık verilerini görüntüleme işlemlerini basitleştirir.",
      "en": "GNOME Disks simplifies formatting drives, benchmarking storage performance, inspecting SMART health data, and writing bootable ISO images."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnome-disk-utility",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gnome-disk-utility",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "usage": {
      "tr": {
        "steps": [
          "Diskler uygulamasını açın ve sol listeden diski veya USB belleği seçin.",
          "Sağ üst menüden SMART Verileri ve Kendi Kendine Testler ile disk sağlığını ölçün.",
          "USB belleğe ISO yazdırmak için sağ üst menüden Disk Kalıbı Geri Yükle'yi seçin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + S",
            "desc": "Seçili sürücünün SMART sağlık durumunu ve sıcaklığını gösterir"
          },
          {
            "cmd": "Dişli Simgesi",
            "desc": "Bölüm biçimlendirme ve otomatik bağlama seçeneklerini açar"
          },
          {
            "cmd": "Karşılaştırma",
            "desc": "Sürücü okuma/yazma hızını ölçmek için Benchmark aracını kullanın"
          }
        ]
      },
      "en": {
        "steps": [
          "Open Disks and select a drive or USB stick from the left sidebar.",
          "Check drive health via the top-right menu > SMART Data & Self-Tests.",
          "Flash bootable ISOs using Restore Disk Image from the top-right menu."
        ],
        "tips": [
          {
            "cmd": "Ctrl + S",
            "desc": "Inspect SMART health metrics and drive temperature"
          },
          {
            "cmd": "Gear Icon",
            "desc": "Format partitions or configure auto-mount options"
          },
          {
            "cmd": "Benchmark",
            "desc": "Measure sequential read/write speeds of any drive"
          }
        ]
      }
    }
  },
  {
    "id": "gparted",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "GParted",
    "license": "GPL-2.0+",
    "url": "https://gparted.org/",
    "tags": [
      "Partitions",
      "Disk",
      "GUI"
    ],
    "summary": {
      "tr": "Disk bölümlerini veri kaybı olmadan oluşturma, yeniden boyutlandırma ve biçimlendirme aracı.",
      "en": "Graphical partition editor for creating, resizing, moving, and checking disk partitions."
    },
    "description": {
      "tr": "GParted; ext4, Btrfs, NTFS ve FAT32 gibi dosya sistemlerini destekleyen, disk bölümleme tablolarını güvenle yönetmenizi sağlayan klasik grafik arayüzlü disk aracıdır.",
      "en": "GParted supports ext4, Btrfs, NTFS, FAT32, and more, allowing safe partition resizing, moving, labeling, and filesystem checks."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gparted",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gparted",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gparted.org/display-doc.php?name=help-manual",
    "usage": {
      "tr": {
        "steps": [
          "GParted'ı yönetici yetkisiyle açın ve sağ üstten hedef diski seçin.",
          "İşlem yapacağınız bölüm bağlıysa sağ tıklayıp Ayır (Unmount) seçeneğini kullanın.",
          "Yeniden boyutlandırma veya biçimlendirme işlemlerini kuyruğa ekleyin.",
          "Üstteki yeşil Onay (Apply) düğmesine basarak değişiklikleri diske yazın."
        ],
        "tips": [
          {
            "cmd": "Önemli Uyarı",
            "desc": "Bölüm değişikliklerinden önce mutlaka önemli verileri yedekleyin"
          },
          {
            "cmd": "Sağ Tık > Ayır",
            "desc": "Bağlı (mounted) bölümler üzerinde düzenleme yapılamaz"
          },
          {
            "cmd": "Alt + Return",
            "desc": "Seçili disk bölümünün ayrıntılı bilgilerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GParted with administrator privileges and pick the target drive.",
          "Right-click and Unmount any partition you plan to resize or format.",
          "Queue your partition edits (resize, move, format).",
          "Click the green Apply checkmark to write pending operations to disk."
        ],
        "tips": [
          {
            "cmd": "Backup First",
            "desc": "Always back up critical files before altering partition tables"
          },
          {
            "cmd": "Right-click > Unmount",
            "desc": "Partitions must be unmounted before resizing"
          },
          {
            "cmd": "Alt + Return",
            "desc": "View detailed properties of the selected partition"
          }
        ]
      }
    }
  },
  {
    "id": "ncdu",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "ncdu",
    "license": "MIT",
    "url": "https://dev.yorhel.nl/ncdu",
    "tags": [
      "Disk Usage",
      "Terminal",
      "Fast"
    ],
    "summary": {
      "tr": "Diskte en çok yer kaplayan klasör ve dosyaları hızla bulan terminal tabanlı disk analiz aracı.",
      "en": "Fast terminal disk usage analyzer designed to locate large files and folders quickly."
    },
    "description": {
      "tr": "ncdu (NCurses Disk Usage), özellikle SSH üzerinden veya masaüstünde dolan diskleri analiz edip gereksiz büyük dosyaları hızla tespit etmek için kullanılır.",
      "en": "ncdu scans directories rapidly and presents an interactive, keyboard-navigable breakdown of disk space usage—ideal for both desktops and remote servers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ncdu",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ncdu",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "usage": {
      "tr": {
        "steps": [
          "Analiz etmek istediğiniz dizinde `ncdu` komutunu çalıştırın.",
          "Tarama bitince ok tuşlarıyla en çok yer kaplayan klasörlerin içine girin.",
          "Gereksiz büyük dosyaları `d` tuşuyla silebilir veya `q` ile çıkabilirsiniz."
        ],
        "tips": [
          {
            "cmd": "ncdu ~",
            "desc": "Kişisel ev dizininizin disk kullanımını analiz eder"
          },
          {
            "cmd": "sudo ncdu -x /",
            "desc": "Kök dosya sistemini harici diskleri hariç tutarak tarar"
          },
          {
            "cmd": "ncdu --exclude node_modules",
            "desc": "Belirli klasörleri tarama dışında bırakır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `ncdu` inside any directory you want to inspect.",
          "Navigate into the largest folders using arrow keys or Enter.",
          "Press `d` to delete unneeded files or `q` to quit."
        ],
        "tips": [
          {
            "cmd": "ncdu ~",
            "desc": "Analyze disk usage across your home directory"
          },
          {
            "cmd": "sudo ncdu -x /",
            "desc": "Scan root filesystem without crossing mount points"
          },
          {
            "cmd": "ncdu --exclude node_modules",
            "desc": "Skip specified folders during scan"
          }
        ]
      }
    }
  },
  {
    "id": "borgbackup",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "BorgBackup",
    "license": "BSD-3-Clause",
    "url": "https://www.borgbackup.org/",
    "tags": [
      "Encrypted",
      "Deduplication",
      "CLI"
    ],
    "summary": {
      "tr": "Veri tekilleştirme ve kimlik doğrulamalı şifreleme sunan yüksek verimli yedekleme programı.",
      "en": "Deduplicating backup program offering strong compression and authenticated encryption."
    },
    "description": {
      "tr": "BorgBackup, yalnızca değişen veri bloklarını saklayarak disk alanı ve ağ bant genişliğinden tasarruf sağlar; yedeklerinizi güçlü şifreleme ile korur.",
      "en": "BorgBackup uses content-defined chunking for fast, space-efficient deduplicated backups with authenticated encryption and mountable archives."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install borgbackup",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install borgbackup",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://borgbackup.readthedocs.io/",
    "usage": {
      "tr": {
        "steps": [
          "Önce `borg init` ile şifreli bir yedekleme deposu oluşturun.",
          "`borg create` komutuyla yedeklemek istediğiniz klasörlerin anlık arşivini alın.",
          "`borg list` ile arşivleri görün ve gerekirse `borg extract` ile geri yükleyin."
        ],
        "tips": [
          {
            "cmd": "borg init --encryption=repokey /yedek/depo",
            "desc": "Şifreli yeni bir Borg yedek deposu başlatır"
          },
          {
            "cmd": "borg create /yedek/depo::arsiv-{now} ~/Belgeler",
            "desc": "Belgeler klasörünü tekilleştirerek yedekler"
          },
          {
            "cmd": "borg list /yedek/depo",
            "desc": "Depodaki tüm yedek arşivlerini listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Initialize an encrypted backup repository with `borg init`.",
          "Create deduplicated snapshots of your folders using `borg create`.",
          "Inspect archives with `borg list` or restore files via `borg extract`."
        ],
        "tips": [
          {
            "cmd": "borg init --encryption=repokey /backup/repo",
            "desc": "Initialize a new encrypted Borg repository"
          },
          {
            "cmd": "borg create /backup/repo::doc-{now} ~/Documents",
            "desc": "Create a timestamped deduplicated archive"
          },
          {
            "cmd": "borg list /backup/repo",
            "desc": "List all stored archives in the repository"
          }
        ]
      }
    }
  },
  {
    "id": "syncthing",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Syncthing",
    "icon": "syncthing",
    "license": "MPL-2.0",
    "url": "https://syncthing.net/",
    "tags": [
      "P2P",
      "Sync",
      "Encrypted"
    ],
    "summary": {
      "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
      "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
    },
    "description": {
      "tr": "Syncthing, bilgisayarlarınız ve telefonlarınız arasında dosyaları doğrudan yerel ağ veya internet üzerinden şifreli biçimde eşitleyerek verilerinizin kontrolünü sizde tutar.",
      "en": "Syncthing synchronizes folders directly between your devices over TLS without relying on third-party cloud storage."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install syncthing",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install syncthing",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.syncthing.net/",
    "usage": {
      "tr": {
        "steps": [
          "Syncthing servisini başlatın ve tarayıcıdan `http://127.0.0.1:8384` arayüzünü açın.",
          "İki cihazın Cihaz Kimliklerini (Device ID) birbirine ekleyerek eşleştirin.",
          "Paylaşmak istediğiniz klasörü seçip karşı cihazla eşitlemeyi onaylayın."
        ],
        "tips": [
          {
            "cmd": "127.0.0.1:8384",
            "desc": "Yerel web yönetim arayüzüne tarayıcıdan erişim adresi"
          },
          {
            "cmd": "systemctl --user enable --now syncthing",
            "desc": "Oturum açılışında otomatik başlatmayı etkinleştirir"
          },
          {
            "cmd": "Dosya Sürümleme",
            "desc": "Yanlışlıkla silmelere karşı Basit Dosya Sürümleme'yi açın"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the Syncthing service and open `http://127.0.0.1:8384` in your browser.",
          "Pair your devices by exchanging Device IDs.",
          "Add a folder and share it with the paired device to sync automatically."
        ],
        "tips": [
          {
            "cmd": "127.0.0.1:8384",
            "desc": "Local web dashboard URL for managing folders and peers"
          },
          {
            "cmd": "systemctl --user enable --now syncthing",
            "desc": "Enable automatic startup on user login"
          },
          {
            "cmd": "File Versioning",
            "desc": "Enable Simple File Versioning to guard against accidental deletes"
          }
        ]
      }
    }
  },
  {
    "id": "timeshift",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Timeshift",
    "license": "GPL-3.0",
    "url": "https://github.com/linuxmint/timeshift",
    "tags": [
      "Snapshots",
      "Restore",
      "Btrfs"
    ],
    "summary": {
      "tr": "Sistem dosyalarının anlık görüntülerini alarak olası sorunlarda sistemi geri döndüren yedekleme aracı.",
      "en": "System restore utility creating incremental filesystem snapshots via rsync or BTRFS."
    },
    "description": {
      "tr": "Timeshift, güncelleme veya yapılandırma değişikliklerinden önce sistemin anlık görüntüsünü (snapshot) alır; bir sorun yaşandığında sistemi çalışan durumuna dakikalar içinde geri yükler.",
      "en": "Timeshift protects your Linux installation by taking scheduled rsync or BTRFS snapshots, letting you roll back system changes cleanly if an update breaks."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install timeshift",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install timeshift",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "usage": {
      "tr": {
        "steps": [
          "Timeshift'i açın ve kurulum sihirbazından RSYNC veya BTRFS yöntemini seçin.",
          "Anlık görüntülerin (snapshot) kaydedileceği diski ve zamanlama sıklığını belirleyin.",
          "Büyük sistem güncellemelerinden önce Create düğmesiyle manuel yedek alın."
        ],
        "tips": [
          {
            "cmd": "RSYNC vs BTRFS",
            "desc": "ext4 dosya sisteminde RSYNC, Btrfs'te BTRFS modunu seçin"
          },
          {
            "cmd": "Create",
            "desc": "Sistem değişikliği öncesi tek tıkla anlık görüntü alır"
          },
          {
            "cmd": "Restore",
            "desc": "Sistem açılmazsa Live USB üzerinden Timeshift ile geri dönün"
          }
        ]
      },
      "en": {
        "steps": [
          "Open Timeshift and choose RSYNC or BTRFS in the setup wizard.",
          "Select the target backup drive and scheduled snapshot frequency.",
          "Click Create before major upgrades to take a manual restore point."
        ],
        "tips": [
          {
            "cmd": "RSYNC vs BTRFS",
            "desc": "Use RSYNC on ext4 partitions and BTRFS on Btrfs volumes"
          },
          {
            "cmd": "Create",
            "desc": "Take an instant snapshot before risky system changes"
          },
          {
            "cmd": "Restore",
            "desc": "Boot from a Live USB to roll back if your system won't boot"
          }
        ]
      }
    }
  },
  {
    "id": "flatpak",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Flatpak",
    "icon": "flatpak",
    "license": "LGPL-2.1",
    "url": "https://flatpak.org/",
    "tags": [
      "Sandbox",
      "Packages",
      "Flathub"
    ],
    "summary": {
      "tr": "Dağıtımdan bağımsız, yalıtılmış (sandbox) masaüstü uygulamaları çalıştırmak için evrensel paket sistemi.",
      "en": "Sandboxed desktop application framework enabling consistent software delivery across Linux."
    },
    "description": {
      "tr": "Flatpak, Pardus ve diğer Linux dağıtımlarında en güncel masaüstü yazılımlarını sistem kütüphanelerini bozmadan güvenli bir yalıtım katmanında çalıştırmanızı sağlar.",
      "en": "Flatpak lets you install up-to-date desktop apps from Flathub on Pardus and other distributions inside isolated application sandboxes."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install flatpak",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install flatpak",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.flatpak.org/",
    "usage": {
      "tr": {
        "steps": [
          "Flatpak kurulumundan sonra Flathub deposunu sisteme ekleyin.",
          "`flatpak search` ile uygulama arayın ve `flatpak install` ile kurun.",
          "Tüm Flatpak uygulamalarını tek komutla güncellemek için `flatpak update` kullanın."
        ],
        "tips": [
          {
            "cmd": "flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo",
            "desc": "Resmi Flathub uygulama deposunu sisteme ekler"
          },
          {
            "cmd": "flatpak update",
            "desc": "Kurulu tüm Flatpak uygulamalarını günceller"
          },
          {
            "cmd": "flatpak uninstall --unused",
            "desc": "Artık kullanılmayan eski çalışma zamanlarını temizler"
          }
        ]
      },
      "en": {
        "steps": [
          "Add the Flathub remote repository right after installing Flatpak.",
          "Search with `flatpak search` and install apps with `flatpak install`.",
          "Keep all sandboxed apps current using `flatpak update`."
        ],
        "tips": [
          {
            "cmd": "flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo",
            "desc": "Add the official Flathub repository"
          },
          {
            "cmd": "flatpak update",
            "desc": "Update all installed Flatpak apps and runtimes"
          },
          {
            "cmd": "flatpak uninstall --unused",
            "desc": "Remove unused runtime dependencies to free disk space"
          }
        ]
      }
    }
  },
  {
    "id": "kde-connect",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "KDE Connect",
    "icon": "kde",
    "license": "GPL-2.0+",
    "url": "https://kdeconnect.kde.org/",
    "tags": [
      "Mobile",
      "Clipboard",
      "File Share"
    ],
    "summary": {
      "tr": "Linux masaüstü ile telefonunuz arasında pano paylaşımı, bildirim ve dosya aktarımı köprüsü.",
      "en": "Links Linux desktops and mobile devices for shared clipboards, notifications, and file transfers."
    },
    "description": {
      "tr": "KDE Connect; telefon bildirimlerini bilgisayarınızda görmenizi, tek tıkla dosya göndermenizi, telefonunuzu sunum kumandası olarak kullanmanızı ve ortak pano paylaşımını sağlar.",
      "en": "KDE Connect bridges your phone and Linux desktop over local Wi-Fi for instant file sharing, synchronized clipboards, remote media control, and notifications."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kdeconnect",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kde-connect",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://userbase.kde.org/KDEConnect",
    "usage": {
      "tr": {
        "steps": [
          "Telefonunuza F-Droid veya Play Store üzerinden KDE Connect uygulamasını kurun.",
          "Bilgisayar ve telefonun aynı yerel Wi-Fi ağına bağlı olduğundan emin olun.",
          "Uygulamadan eşleştirme isteği gönderip iki cihazda da onaylayın."
        ],
        "tips": [
          {
            "cmd": "Dosya Gönder",
            "desc": "Dosya yöneticisinde sağ tıklayıp doğrudan telefona dosya yollayın"
          },
          {
            "cmd": "Ortak Pano",
            "desc": "Bilgisayarda kopyaladığınız metni telefona otomatik aktarır"
          },
          {
            "cmd": "Sunum Kumandası",
            "desc": "Telefonunuzu slayt ilerletme ve fare dokunmatik yüzeyi olarak kullanın"
          }
        ]
      },
      "en": {
        "steps": [
          "Install KDE Connect on your phone from F-Droid or Google Play.",
          "Ensure both your Linux desktop and phone are on the same Wi-Fi network.",
          "Send a pairing request from either device and accept it on both."
        ],
        "tips": [
          {
            "cmd": "Share File",
            "desc": "Right-click any file in your file manager to send it to your phone"
          },
          {
            "cmd": "Clipboard Sync",
            "desc": "Copy text on desktop and paste immediately on mobile"
          },
          {
            "cmd": "Remote Input",
            "desc": "Use your phone screen as a wireless touchpad and presentation clicker"
          }
        ]
      }
    }
  },
  {
    "id": "ventoy",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Ventoy",
    "license": "GPL-3.0",
    "url": "https://www.ventoy.net/",
    "tags": [
      "USB",
      "ISO",
      "Önyükleme"
    ],
    "summary": {
      "tr": "Birden fazla ISO dosyasını tek USB bellekte tutup açılış menüsünden seçmenizi sağlar.",
      "en": "Keep multiple ISO images on a single USB drive and pick one from the boot menu."
    },
    "description": {
      "tr": "Ventoy, hazırlanan USB belleğe ISO dosyalarını doğrudan kopyalamanızı ve açılışta hangisinin yükleneceğini seçmenizi sağlar. Her yeni dağıtım denemesi için belleği yeniden yazmanız gerekmez; aynı aygıtta Pardus, Ubuntu ve kurtarma imajlarını birlikte taşıyabilirsiniz.",
      "en": "Ventoy lets you copy ISO images straight onto a prepared USB drive and choose one at boot time. You no longer rewrite the drive for every distribution you try; Pardus, Ubuntu, and rescue images can live side by side."
    },
    "install": [
      {
        "label": "Resmî arşiv",
        "cmd": "curl -LO https://github.com/ventoy/Ventoy/releases/download/v1.1.19/ventoy-1.1.19-linux.tar.gz && tar xf ventoy-1.1.19-linux.tar.gz && sudo sh ventoy-1.1.19/Ventoy2Disk.sh -i /dev/sdX",
        "hint": "script",
        "note": {
          "tr": "Komuttaki /dev/sdX ifadesini hedef USB aygıtıyla değiştirin. Önce lsblk ile doğru aygıtı kontrol edin; yanlış aygıt veri kaybına yol açar.",
          "en": "Replace /dev/sdX with the target USB device. Check the device with lsblk first; selecting the wrong disk will destroy data."
        }
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.ventoy.net/en/doc_start.html",
    "usage": {
      "tr": {
        "steps": [
          "lsblk çıktısından USB belleğin aygıt adını belirleyin.",
          "Ventoy2Disk.sh betiğini -i seçeneğiyle çalıştırıp belleği hazırlayın.",
          "ISO dosyalarını belleğin veri bölümüne kopyalayın.",
          "Açılışta USB'yi seçin ve Ventoy menüsünden imajı başlatın."
        ],
        "tips": [
          {
            "cmd": "lsblk",
            "desc": "Takılı diskleri ve bağlama noktalarını listeler"
          },
          {
            "cmd": "sudo sh Ventoy2Disk.sh -u /dev/sdX",
            "desc": "Ventoy'u yeniden yazmadan günceller"
          }
        ]
      },
      "en": {
        "steps": [
          "Identify the USB device name from the lsblk output.",
          "Run Ventoy2Disk.sh with the -i option to prepare the drive.",
          "Copy the ISO files onto the drive's data partition.",
          "Boot from the USB device and pick an image from the Ventoy menu."
        ],
        "tips": [
          {
            "cmd": "lsblk",
            "desc": "List attached disks and mount points"
          },
          {
            "cmd": "sudo sh Ventoy2Disk.sh -u /dev/sdX",
            "desc": "Update Ventoy without rewriting the drive"
          }
        ]
      }
    }
  },
  {
    "id": "gsmartcontrol",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "GSmartControl",
    "license": "GPL-2.0",
    "url": "https://gsmartcontrol.shaduri.dev/",
    "tags": [
      "SMART",
      "Disk sağlığı",
      "GTK"
    ],
    "summary": {
      "tr": "Disklerin SMART verilerini okuyup arıza belirtilerini erken görmenizi sağlayan grafik araç.",
      "en": "A graphical tool for reading SMART data and spotting failing drives early."
    },
    "description": {
      "tr": "GSmartControl, sabit disk ve SSD'lerin SMART özniteliklerini okunabilir biçimde gösterir. Kısa ve uzun kendi kendine testler çalıştırabilir, sıcaklık ve yeniden atanan sektör gibi değerleri izleyerek olası arızaları önceden fark etmenizi sağlar.",
      "en": "GSmartControl presents SMART attributes from hard drives and SSDs in a readable form. It can run short and long self-tests and track values such as temperature and reallocated sectors so failures are noticed early."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gsmartcontrol",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gsmartcontrol",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gsmartcontrol.shaduri.dev/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı yönetici yetkisiyle açın ve listeden diski seçin.",
          "Attributes sekmesinden sıcaklık ve hata sayaçlarını inceleyin.",
          "Self-Tests bölümünden kısa testi başlatıp sonucu bekleyin."
        ],
        "tips": [
          {
            "cmd": "sudo smartctl -a /dev/sda",
            "desc": "Tüm SMART değerlerini uçbirimde gösterir"
          },
          {
            "cmd": "sudo smartctl -t short /dev/sda",
            "desc": "Kısa kendi kendine testi başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the application with administrative rights and select a drive.",
          "Review temperature and error counters on the Attributes tab.",
          "Run a short self-test from the Self-Tests section and wait for the result."
        ],
        "tips": [
          {
            "cmd": "sudo smartctl -a /dev/sda",
            "desc": "Print all SMART values in the terminal"
          },
          {
            "cmd": "sudo smartctl -t short /dev/sda",
            "desc": "Start a short self-test"
          }
        ]
      }
    }
  },
  {
    "id": "deja-dup",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Déjà Dup",
    "license": "GPL-3.0",
    "url": "https://apps.gnome.org/DejaDup/",
    "tags": [
      "Yedekleme",
      "GNOME",
      "Duplicity"
    ],
    "summary": {
      "tr": "Yerel diske veya ağ konumuna zamanlanmış, şifreli yedek almayı kolaylaştıran GNOME aracı.",
      "en": "A GNOME backup tool for scheduled, encrypted backups to local or network locations."
    },
    "description": {
      "tr": "Déjà Dup, arka planda Duplicity kullanarak artımlı ve şifreli yedekler oluşturur. Yedeklenecek klasörleri, hedef konumu ve zamanlamayı tek bir arayüzden yönetir; geri yükleme adımlarını da basitleştirir.",
      "en": "Déjà Dup uses Duplicity under the hood to create incremental, encrypted backups. It manages folders, destinations, and schedules from one interface and keeps restoring straightforward."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install deja-dup",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install deja-dup",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.DejaDup",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/deja-dup/stable/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yedeklenecek klasörleri seçin.",
          "Hedef olarak yerel disk, harici disk veya ağ konumu belirleyin.",
          "Zamanlamayı ayarlayıp ilk yedeği başlatın.",
          "Geri yükleme için ana penceredeki Restore düğmesini kullanın."
        ],
        "tips": [
          {
            "cmd": "İlk yedek",
            "desc": "Tam yedek alınır; sonraki çalışmalar artımlıdır"
          },
          {
            "cmd": "Şifreleme",
            "desc": "Yedek parolasını güvenli bir yerde saklayın"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose the folders to back up.",
          "Pick a local disk, external drive, or network location as the destination.",
          "Set a schedule and start the first backup.",
          "Use the Restore button in the main window to recover files."
        ],
        "tips": [
          {
            "cmd": "First backup",
            "desc": "A full backup is taken; later runs are incremental"
          },
          {
            "cmd": "Encryption",
            "desc": "Store the backup passphrase somewhere safe"
          }
        ]
      }
    }
  },
  {
    "id": "glances",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Glances",
    "license": "LGPL-3.0",
    "url": "https://nicolargo.github.io/glances/",
    "tags": [
      "İzleme",
      "CPU",
      "Ağ"
    ],
    "summary": {
      "tr": "CPU, bellek, disk, ağ ve sensör verilerini tek ekranda birleştiren çapraz platform izleyici.",
      "en": "A cross-platform monitoring tool that unifies CPU, memory, disk, network, and sensor metrics in one view."
    },
    "description": {
      "tr": "Glances uçbirimde renkli bir pano sunar; ayrıca web arayüzü, istemci/sunucu modu ve REST API üzerinden uzak sistemleri izleyebilir. Eşik değerlerine göre uyarı renkleriyle dikkat çeker.",
      "en": "Glances provides a colour-coded terminal dashboard and can also run a web UI, client/server mode, or REST API for remote monitoring. It highlights thresholds with warning colours."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install glances",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install glances",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://nicolargo.github.io/glances/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `glances` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "glances -w",
            "desc": "Web arayüzünü 61208 portunda açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `glances` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "glances -w",
            "desc": "Serve the web UI on port 61208"
          }
        ]
      }
    }
  },
  {
    "id": "nvtop",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "NVTOP",
    "license": "GPL-3.0",
    "url": "https://github.com/Syllo/nvtop",
    "tags": [
      "GPU",
      "NVIDIA",
      "AMD"
    ],
    "summary": {
      "tr": "NVIDIA, AMD ve Intel GPU'lar için htop benzeri görev izleyici.",
      "en": "An htop-like task monitor for NVIDIA, AMD, and Intel GPUs."
    },
    "description": {
      "tr": "nvtop, GPU kullanım oranını, bellek doluluğunu, sıcaklık ve güç tüketimini gerçek zamanlı grafiklerle gösterir; GPU üzerinde çalışan süreçleri listeler. Yapay zekâ ve oyun iş yüklerinde darboğazı görmek için pratiktir.",
      "en": "nvtop visualises GPU utilization, memory usage, temperature, and power draw with live graphs, and lists processes running on the GPU. It is handy for spotting bottlenecks in AI and gaming workloads."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nvtop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nvtop",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/Syllo/nvtop",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `nvtop` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "nvtop -i 1",
            "desc": "Saniyelik yenileme aralığıyla başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `nvtop` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "nvtop -i 1",
            "desc": "Start with a one-second refresh interval"
          }
        ]
      }
    }
  },
  {
    "id": "testdisk",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "TestDisk",
    "license": "GPL-2.0",
    "url": "https://www.cgsecurity.org/wiki/TestDisk",
    "tags": [
      "Veri kurtarma",
      "Bölüm",
      "Disk"
    ],
    "summary": {
      "tr": "Silinmiş bölümleri ve önyükleme kayıtlarını kurtarmaya yarayan disk onarım aracı.",
      "en": "A powerful disk repair utility for recovering lost partitions and boot sectors."
    },
    "description": {
      "tr": "TestDisk bölüm tablolarını analiz eder, silinmiş veya bozulmuş bölümleri geri getirebilir ve NTFS önyükleme sektörünü onarabilir. Aynı pakette yer alan PhotoRec ise dosya sisteminden bağımsız olarak silinmiş dosyaları kurtarır.",
      "en": "TestDisk analyses partition tables, recovers deleted or damaged partitions, and repairs NTFS boot sectors. Its companion PhotoRec can recover deleted files regardless of the underlying filesystem."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install testdisk",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install testdisk",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.cgsecurity.org/wiki/TestDisk",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `testdisk` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sudo testdisk",
            "desc": "Disk seçim ekranıyla aracı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `testdisk` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sudo testdisk",
            "desc": "Start the tool with the disk selection screen"
          }
        ]
      }
    }
  },
  {
    "id": "smartmontools",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "smartmontools",
    "license": "GPL-2.0",
    "url": "https://www.smartmontools.org/",
    "tags": [
      "SMART",
      "Disk sağlığı",
      "SSD"
    ],
    "summary": {
      "tr": "Disklerin SMART sağlık durumunu ve sıcaklığını izleyen denetim araçları.",
      "en": "Disk monitoring utilities that read SMART health data and temperature from drives."
    },
    "description": {
      "tr": "smartctl, sabit disk ve SSD'lerin SMART özniteliklerini, hata günlüklerini ve bekleyen sektör sayılarını raporlar. smartd servisi ise arıza belirtilerinde otomatik uyarı üretir.",
      "en": "smartctl reports SMART attributes, error logs, and pending sector counts for HDDs and SSDs. The smartd daemon can send automatic alerts when failure signs appear."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install smartmontools",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install smartmontools",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.smartmontools.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `sudo smartctl -a /dev/sda` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl enable --now smartd",
            "desc": "Sağlık izleme servisini etkinleştirir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `sudo smartctl -a /dev/sda` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl enable --now smartd",
            "desc": "Enable the health monitoring daemon"
          }
        ]
      }
    }
  },
  {
    "id": "baobab",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Baobab",
    "license": "GPL-2.0",
    "url": "https://apps.gnome.org/Baobab/",
    "tags": [
      "Disk alanı",
      "Analiz",
      "GNOME"
    ],
    "summary": {
      "tr": "Disk kullanımını halka grafiklerle görselleştiren GNOME disk alanı çözümleyicisi.",
      "en": "A GNOME disk usage analyser that visualises storage consumption with ring charts."
    },
    "description": {
      "tr": "Baobab, bir dizini tarayarak hangi klasörlerin en çok yer kapladığını halka grafik ve ağaç görünümüyle gösterir. Yer açmadan önce büyük dosyaları hızla bulmak için kullanışlıdır.",
      "en": "Baobab scans a directory and shows which folders take up the most space using ring charts and a tree view. It is useful for quickly finding large files before freeing up storage."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install baobab",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install baobab",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/Baobab/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `baobab` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "baobab",
            "desc": "Baobab uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `baobab` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "baobab",
            "desc": "Launch Baobab from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "restic",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Restic",
    "license": "BSD-2-Clause",
    "url": "https://restic.net/",
    "tags": [
      "Yedekleme",
      "Şifreleme",
      "Deduplication"
    ],
    "summary": {
      "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
      "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
    },
    "description": {
      "tr": "Restic yedekleri parça düzeyinde tekilleştirir ve AES-256 ile şifreleyerek yerel disk, SFTP veya S3 uyumlu depolara yazar. Her yedekleme anlık görüntü gibi erişilebilir; eski sürümleri seçerek geri yükleyebilirsiniz.",
      "en": "Restic deduplicates data at the chunk level, encrypts backups with AES-256, and writes to local disks, SFTP, or S3-compatible storage. Snapshots remain browsable and restorable individually."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install restic",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install restic",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://restic.net/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `restic` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "restic -r /yedek init",
            "desc": "Yeni bir depo başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `restic` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "restic -r /yedek init",
            "desc": "Initialise a new repository"
          }
        ]
      }
    }
  },
  {
    "id": "rsync",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "rsync",
    "license": "GPL-3.0",
    "url": "https://rsync.samba.org/",
    "tags": [
      "Yedekleme",
      "Eşitleme",
      "Delta"
    ],
    "summary": {
      "tr": "Yalnızca değişen parçaları kopyalayarak hızlı yerel ve uzak yedekleme yapan klasik araç.",
      "en": "The classic tool for fast local and remote backups by copying only changed chunks."
    },
    "description": {
      "tr": "rsync, iki konum arasındaki farkları hesaplayarak ağ ve disk kullanımını en aza indirir. Yansıtma, silme, dışlama kalıpları ve SSH üzerinden uzak kopyalama seçenekleriyle sistem yöneticilerinin vazgeçilmezidir.",
      "en": "rsync computes differences between two locations to minimise network and disk usage. Mirroring, deletions, exclude patterns, and transfers over SSH make it essential for system administrators."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rsync",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install rsync",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://rsync.samba.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `rsync` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "rsync -av --delete kaynak/ hedef/",
            "desc": "Kaynağı hedefe yansıtır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `rsync` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "rsync -av --delete kaynak/ hedef/",
            "desc": "Mirror source to destination"
          }
        ]
      }
    }
  },
  {
    "id": "duplicity",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Duplicity",
    "license": "GPL-3.0",
    "url": "http://duplicity.nongnu.org/",
    "tags": [
      "Yedekleme",
      "Şifreli",
      "Artımlı"
    ],
    "summary": {
      "tr": "GPG ile şifrelenmiş artımlı yedekleri basit depolama alanlarına yazan araç.",
      "en": "Creates encrypted incremental backups to simple storage backends using GnuPG."
    },
    "description": {
      "tr": "Duplicity, tam yedekler ve belirli aralıklarla alınan artımlı yedekler oluşturur; verileri GPG anahtarıyla şifreleyerek SFTP, WebDAV veya bulut depolamaya gönderir. Déjà Dup grafik arayüzünün arkasındaki motor olarak da bilinir.",
      "en": "Duplicity creates full backups followed by periodic incremental ones, encrypting data with a GnuPG key and sending it to SFTP, WebDAV, or cloud storage. It also powers the Déjà Dup graphical backup tool."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install duplicity",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install duplicity",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "http://duplicity.nongnu.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `duplicity` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "duplicity --help",
            "desc": "Komut seçeneklerini listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `duplicity` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "duplicity --help",
            "desc": "List available command options"
          }
        ]
      }
    }
  },
  {
    "id": "rclone",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Rclone",
    "license": "MIT",
    "url": "https://rclone.org/",
    "tags": [
      "Bulut",
      "Eşitleme",
      "Depolama"
    ],
    "summary": {
      "tr": "70'ten fazla bulut depolama servisi arasında eşitleme ve taşıma yapan komut satırı aracı.",
      "en": "A command-line tool for syncing and transferring files across more than 70 cloud storage providers."
    },
    "description": {
      "tr": "rclone bulut depolamayı yerel bir dizin gibi yönetmenizi sağlar; S3, Google Drive, Nextcloud, SFTP ve daha birçok servisi destekler. Özel şifreli uzak depolama (crypt) ve birleştirme özellikleriyle güçlüdür.",
      "en": "rclone lets you manage cloud storage like a local directory, supporting S3, Google Drive, Nextcloud, SFTP, and many more. Its encrypted remotes (crypt) and mounting features add extra flexibility."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rclone",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install rclone",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://rclone.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `rclone` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "rclone config",
            "desc": "Yeni uzak depolama bağlantısı tanımlar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `rclone` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "rclone config",
            "desc": "Configure a new remote"
          }
        ]
      }
    }
  },
  {
    "id": "distrobox",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Distrobox",
    "license": "GPL-3.0",
    "url": "https://distrobox.it/",
    "tags": [
      "Konteyner",
      "Uyumluluk",
      "Podman"
    ],
    "summary": {
      "tr": "Herhangi bir Linux dağıtımının araçlarını ana sistemle bütünleşik biçimde çalıştırmanıza yardımcı konteyner sarmalayıcısı.",
      "en": "A container wrapper that runs tools from any Linux distribution seamlessly integrated with your host."
    },
    "description": {
      "tr": "Distrobox, Podman veya Docker üzerinde farklı bir dağıtımın ortamını oluşturur; ana dizininizi, grafik ekranı, ses ve USB aygıtlarını paylaşır. Pardus'ta bir Fedora ya da Arch deposundaki uygulamayı konteyner karmaşası olmadan çalıştırmak için idealdir.",
      "en": "Distrobox creates an environment of another distribution on Podman or Docker while sharing your home directory, display, audio, and USB devices. It is ideal for running an app from a Fedora or Arch repository on Pardus without container hassle."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install distrobox",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install distrobox",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://distrobox.it/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `distrobox` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "distrobox create -n ubuntu",
            "desc": "Ubuntu tabanlı yeni bir ortam oluşturur"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `distrobox` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "distrobox create -n ubuntu",
            "desc": "Create a new Ubuntu-based environment"
          }
        ]
      }
    }
  },
  {
    "id": "fwupd",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "fwupd",
    "license": "LGPL-2.1",
    "url": "https://fwupd.org/",
    "tags": [
      "Firmware",
      "BIOS",
      "Güncelleme"
    ],
    "summary": {
      "tr": "Linux'ta aygıt yazılımlarını (BIOS, SSD, dock) güvenle güncellemeyi sağlayan servis.",
      "en": "A service and command-line tool for safely updating device firmware such as BIOS, SSDs, and docks on Linux."
    },
    "description": {
      "tr": "fwupd, üreticilerin yayınladığı kabuk dosyalarını (CAB) kullanarak donanım yazılımı güncellemelerini denetler ve uygular. GNOME Yazılımlar ve KDE Discover ile entegre çalışır; fwupdmgr komutu ile aygıtları listeleyebilir ve güncelleyebilirsiniz.",
      "en": "fwupd checks for and applies firmware updates from vendor-supplied CAB files. It integrates with GNOME Software and KDE Discover, and the fwupdmgr command lists devices and applies updates."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fwupd",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fwupd",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://fwupd.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `fwupdmgr get-devices` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "fwupdmgr refresh && fwupdmgr get-updates",
            "desc": "Güncellemeleri denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `fwupdmgr get-devices` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "fwupdmgr refresh && fwupdmgr get-updates",
            "desc": "Check for firmware updates"
          }
        ]
      }
    }
  },
  {
    "id": "flatseal",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Flatseal",
    "license": "GPL-3.0",
    "url": "https://github.com/tchx84/Flatseal",
    "tags": [
      "Flatpak",
      "İzinler",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Flatpak uygulamalarının dosya, ağ ve aygıt izinlerini grafik arayüzden yönetmeyi sağlayan araç.",
      "en": "A graphical utility to review and modify permissions for Flatpak applications."
    },
    "description": {
      "tr": "Flatseal, yüklü Flatpak uygulamalarının sandbox izinlerini görüntüler; erişim izinlerini kapatıp açmanıza, ortam değişkenleri ve dosya yolu bağlamaları eklemenize olanak tanır. Gizliliği sıkılaştırmak için kullanışlıdır.",
      "en": "Flatseal displays the sandbox permissions of installed Flatpak apps, letting you toggle access, add environment variables, and bind filesystem paths. It is a handy tool for tightening privacy."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.tchx84.Flatseal",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/tchx84/Flatseal",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `flatseal` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "flatseal",
            "desc": "Flatseal uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `flatseal` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "flatseal",
            "desc": "Launch Flatseal from the command line"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "bottom",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "bottom",
    "license": "MIT",
    "url": "https://github.com/ClementTsang/bottom",
    "tags": [
      "Sistem izleme",
      "Terminal",
      "Rust"
    ],
    "summary": {
      "tr": "CPU, bellek, disk, ağ ve süreçleri tek ekranda grafiklerle gösteren modern terminal izleyicisi.",
      "en": "A modern terminal monitor that shows CPU, memory, disk, network, and processes with graphs on one screen."
    },
    "description": {
      "tr": "bottom (btm); özelleştirilebilir widget'lar, renkli grafikler ve süreç ağacıyla btop benzeri bir deneyim sunar. Yapılandırma dosyasıyla düzen ve renk şeması kişiselleştirilebilir.",
      "en": "bottom (btm) offers a btop-like experience with customisable widgets, colourful graphs, and a process tree. Its layout and colour scheme can be personalised through a config file."
    },
    "install": [
      {
        "label": "Cargo",
        "cmd": "cargo install bottom",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/ClementTsang/bottom",
    "usage": {
      "tr": {
        "steps": [
          "bottom aracını uçbirimde `btm --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "btm --version",
            "desc": "bottom uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the bottom tool in a terminal with the `btm --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "btm --version",
            "desc": "Starts bottom"
          }
        ]
      }
    }
  },
  {
    "id": "fastfetch",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Fastfetch",
    "license": "MIT",
    "url": "https://github.com/fastfetch-cli/fastfetch",
    "tags": [
      "Sistem bilgisi",
      "Terminal",
      "C"
    ],
    "summary": {
      "tr": "İşletim sistemi, donanım ve masaüstü bilgilerini hızlı ve görsel biçimde özetleyen araç.",
      "en": "A fast tool that summarises operating system, hardware, and desktop information in a visual layout."
    },
    "description": {
      "tr": "Fastfetch; neofetch benzeri bir düzenle ASCII logo ve sistem bilgilerini gösterir; C ile yazıldığı için hızlı başlar. Modüller ve temalar seçilerek çıktı istenen bilgilere göre özelleştirilebilir.",
      "en": "Fastfetch displays a neofetch-like layout with an ASCII logo and system details, starting quickly because it is written in C. Modules and themes let you customise the output."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fastfetch",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fastfetch",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/fastfetch-cli/fastfetch",
    "usage": {
      "tr": {
        "steps": [
          "Fastfetch aracını uçbirimde `fastfetch --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "fastfetch --version",
            "desc": "Fastfetch uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Fastfetch tool in a terminal with the `fastfetch --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "fastfetch --version",
            "desc": "Starts Fastfetch"
          }
        ]
      }
    }
  },
  {
    "id": "iotop",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "iotop",
    "license": "GPL-2.0",
    "url": "http://guichaz.free.fr/iotop/",
    "tags": [
      "Disk G/Ç",
      "Süreç",
      "İzleme"
    ],
    "summary": {
      "tr": "Disk okuma-yazma etkinliğini süreç bazında canlı gösteren terminal izleyicisi.",
      "en": "A terminal monitor that shows disk read and write activity live on a per-process basis."
    },
    "description": {
      "tr": "iotop; hangi sürecin diski ne kadar meşgul ettiğini, toplam G/Ç hızını ve birikmiş baytları gösterir. Yavaşlayan sistemlerde disk darboğazının kaynağını bulmayı kolaylaştırır.",
      "en": "iotop shows how much each process uses the disk, along with total I/O rates and accumulated bytes. It helps identify disk bottlenecks on slow systems."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install iotop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install iotop",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "http://guichaz.free.fr/iotop/",
    "usage": {
      "tr": {
        "steps": [
          "iotop aracını uçbirimde `sudo iotop` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "sudo iotop",
            "desc": "iotop uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the iotop tool in a terminal with the `sudo iotop` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "sudo iotop",
            "desc": "Starts iotop"
          }
        ]
      }
    }
  },
  {
    "id": "partitionmanager",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "KDE Partition Manager",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/partitionmanager/",
    "tags": [
      "Bölümleme",
      "Disk",
      "KDE"
    ],
    "summary": {
      "tr": "Diskleri bölümlere ayırmak, yeniden boyutlandırmak ve dosya sistemlerini yönetmek için KDE aracı.",
      "en": "A KDE tool for partitioning disks, resizing partitions, and managing file systems."
    },
    "description": {
      "tr": "KDE Partition Manager; MBR ve GPT diskleri oluşturup düzenleyebilir, bölümleri kopyalayabilir, yedekleyebilir ve ext4, Btrfs, NTFS gibi dosya sistemlerini yönetebilir. İşlemleri önizleyip uygulamadan önce kontrol edebilirsiniz.",
      "en": "KDE Partition Manager creates and edits MBR and GPT disks, copies and backs up partitions, and manages file systems such as ext4, Btrfs, and NTFS. Operations can be previewed before applying."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install partitionmanager",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install partitionmanager",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/partitionmanager/",
    "usage": {
      "tr": {
        "steps": [
          "KDE Partition Manager uygulamasını uygulama menüsünden veya `partitionmanager` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "partitionmanager",
            "desc": "KDE Partition Manager uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KDE Partition Manager from your application menu or with the `partitionmanager` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "partitionmanager",
            "desc": "Starts KDE Partition Manager"
          }
        ]
      }
    }
  },
  {
    "id": "ddrescue",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "GNU ddrescue",
    "license": "GPL-3.0",
    "url": "https://www.gnu.org/software/ddrescue/",
    "tags": [
      "Veri kurtarma",
      "Disk imajı",
      "CLI"
    ],
    "summary": {
      "tr": "Arızalı disklerden veri kurtarmak için okuma hatalarını atlayıp yeniden deneyen imaj aracı.",
      "en": "A data-recovery imaging tool that skips and retries read errors on failing disks."
    },
    "description": {
      "tr": "ddrescue; bozuk sektörleri atlayarak diskten mümkün olduğunca veri kopyalar, harita dosyasıyla ilerlemeyi kaydeder ve kesilen işlemlere kaldığı yerden devam eder. Kurtarma çalışmalarında dd'ye göre çok daha güvenlidir.",
      "en": "ddrescue copies as much data as possible from a failing disk by skipping bad sectors, saves progress in a map file, and resumes interrupted runs. It is far safer than dd in recovery work."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gddrescue",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gddrescue",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.gnu.org/software/ddrescue/",
    "usage": {
      "tr": {
        "steps": [
          "GNU ddrescue aracını uçbirimde `ddrescue --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "ddrescue --version",
            "desc": "GNU ddrescue uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the GNU ddrescue tool in a terminal with the `ddrescue --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "ddrescue --version",
            "desc": "Starts GNU ddrescue"
          }
        ]
      }
    }
  },
  {
    "id": "fsarchiver",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "FSArchiver",
    "license": "GPL-2.0",
    "url": "https://www.fsarchiver.org/",
    "tags": [
      "Yedekleme",
      "Dosya sistemi",
      "CLI"
    ],
    "summary": {
      "tr": "Çalışan dosya sistemlerini sıkıştırarak yedekleyip yeni disk veya bölümlere geri yükleyen araç.",
      "en": "A tool for backing up live file systems with compression and restoring them to new disks or partitions."
    },
    "description": {
      "tr": "FSArchiver; dosya sistemini seviyorum yedekler, birden fazla iş parçacığıyla sıkıştırır ve farklı bölüm boyutlarına geri yükleyebilir. Bozuk arşivlere karşı sağlama toplamı doğrulaması sunar.",
      "en": "FSArchiver backs up file-system contents, compresses them with multiple threads, and can restore to different partition sizes. It provides checksum verification against corrupted archives."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fsarchiver",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fsarchiver",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.fsarchiver.org/",
    "usage": {
      "tr": {
        "steps": [
          "FSArchiver aracını uçbirimde `fsarchiver --help` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "fsarchiver --help",
            "desc": "FSArchiver uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the FSArchiver tool in a terminal with the `fsarchiver --help` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "fsarchiver --help",
            "desc": "Starts FSArchiver"
          }
        ]
      }
    }
  },
  {
    "id": "qdirstat",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "QDirStat",
    "license": "GPL-2.0",
    "url": "https://github.com/shundhammer/qdirstat",
    "tags": [
      "Disk kullanımı",
      "Treemap",
      "Qt"
    ],
    "summary": {
      "tr": "Dizinleri ağaç ve renkli treemap grafiğiyle görüntüleyerek disk kullanımını analiz eden uygulama.",
      "en": "An application that analyses disk usage by displaying directories as a tree and colour-coded treemap."
    },
    "description": {
      "tr": "QDirStat; büyük dosya ve klasörleri görsel olarak ortaya çıkarır, temizleme işlemlerini kolaylaştırır ve Qt tabanlı hızlı bir arayüz sunar. KDE ve diğer masaüstlerinde bağımsız çalışır.",
      "en": "QDirStat visually reveals large files and folders, makes cleanup easy, and offers a fast Qt-based interface. It runs independently on KDE and other desktops."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qdirstat",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qdirstat",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/shundhammer/qdirstat",
    "usage": {
      "tr": {
        "steps": [
          "QDirStat uygulamasını uygulama menüsünden veya `qdirstat` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "qdirstat",
            "desc": "QDirStat uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch QDirStat from your application menu or with the `qdirstat` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "qdirstat",
            "desc": "Starts QDirStat"
          }
        ]
      }
    }
  },
  {
    "id": "vorta",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Vorta",
    "license": "GPL-3.0",
    "url": "https://vorta.borgbase.com/",
    "tags": [
      "Yedekleme",
      "Borg",
      "Arayüz"
    ],
    "summary": {
      "tr": "BorgBackup için yedekleme deposu, zamanlama ve geri yüklemeyi yöneten masaüstü arayüzü.",
      "en": "A desktop interface for managing BorgBackup repositories, schedules, and restores."
    },
    "description": {
      "tr": "Vorta; Borg depolarını oluşturup yedekleme profilleri tanımlamanızı, zamanlanmış yedekler almanızı ve dosyaları sürüm geçmişiyle geri yüklemenizi sağlar. Şifreleme ve uzak SSH depolarını destekler.",
      "en": "Vorta creates Borg repositories, defines backup profiles, runs scheduled backups, and restores files with version history. It supports encryption and remote SSH repositories."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install vorta",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install vorta",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://vorta.borgbase.com/",
    "usage": {
      "tr": {
        "steps": [
          "Vorta uygulamasını uygulama menüsünden veya `vorta` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "vorta",
            "desc": "Vorta uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Vorta from your application menu or with the `vorta` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "vorta",
            "desc": "Starts Vorta"
          }
        ]
      }
    }
  },
  {
    "id": "pika-backup",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Pika Backup",
    "license": "GPL-3.0",
    "url": "https://apps.gnome.org/PikaBackup/",
    "tags": [
      "Yedekleme",
      "Borg",
      "GNOME"
    ],
    "summary": {
      "tr": "Borg tabanlı, zamanlanmış ve artımlı yedekleri yönetmek için sade GNOME uygulaması.",
      "en": "A simple GNOME application for managing scheduled, incremental Borg-based backups."
    },
    "description": {
      "tr": "Pika Backup; yedeklenen klasörleri, depolama konumlarını ve sıklığı grafik arayüzden seçmenizi sağlar. Artımlı yedekleme sayesinde disk alanını verimli kullanır ve geri yüklemeyi kolaylaştırır.",
      "en": "Pika Backup lets you choose folders, storage locations, and frequency from a graphical interface. Incremental backups use disk space efficiently and make restoring easy."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.World.PikaBackup",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/PikaBackup/",
    "usage": {
      "tr": {
        "steps": [
          "Pika Backup uygulamasını uygulama menüsünden veya `pika-backup` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "pika-backup",
            "desc": "Pika Backup uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Pika Backup from your application menu or with the `pika-backup` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "pika-backup",
            "desc": "Starts Pika Backup"
          }
        ]
      }
    }
  },
  {
    "id": "backintime",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Back In Time",
    "license": "GPL-2.0",
    "url": "https://github.com/bit-team/backintime",
    "tags": [
      "Yedekleme",
      "Anlık görüntü",
      "Qt"
    ],
    "summary": {
      "tr": "rsync tabanlı, anlık görüntülerle dosya geçmişine dönmeyi sağlayan yedekleme aracı.",
      "en": "An rsync-based backup tool that uses snapshots to restore previous versions of files."
    },
    "description": {
      "tr": "Back In Time; seçilen klasörlerin zaman damgalı anlık görüntülerini alır, yerel veya uzak hedeflere yedekler. Grafik arayüzünde dosyaları eski sürümleriyle karşılaştırıp geri yükleyebilirsiniz.",
      "en": "Back In Time takes timestamped snapshots of selected folders and stores them on local or remote targets. Its GUI lets you compare files with older versions and restore them."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install backintime-qt",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install backintime-qt",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/bit-team/backintime",
    "usage": {
      "tr": {
        "steps": [
          "Back In Time uygulamasını uygulama menüsünden veya `backintime-qt` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "backintime-qt",
            "desc": "Back In Time uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Back In Time from your application menu or with the `backintime-qt` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "backintime-qt",
            "desc": "Starts Back In Time"
          }
        ]
      }
    }
  },
  {
    "id": "borgmatic",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "borgmatic",
    "license": "GPL-3.0",
    "url": "https://torsion.org/borgmatic/",
    "tags": [
      "Yedekleme",
      "Borg",
      "Otomasyon"
    ],
    "summary": {
      "tr": "BorgBackup yedeklerini YAML yapılandırmasıyla düzenli ve betiklenebilir biçimde çalıştıran araç.",
      "en": "A tool that runs BorgBackup jobs regularly and reproducibly from a YAML configuration."
    },
    "description": {
      "tr": "borgmatic; birden fazla depo için yedekleme, budama, doğrulama ve veritabanı dökümü işlemlerini tek yapılandırmadan yönetir. systemd zamanlayıcıları veya cron ile sunucularda güvenilir yedekleme sağlar.",
      "en": "borgmatic manages backup, pruning, verification, and database dumps for multiple repositories from one configuration. It pairs with systemd timers or cron for reliable server backups."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install borgmatic",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install borgmatic",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://torsion.org/borgmatic/",
    "usage": {
      "tr": {
        "steps": [
          "borgmatic aracını uçbirimde `borgmatic --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "borgmatic --version",
            "desc": "borgmatic uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the borgmatic tool in a terminal with the `borgmatic --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "borgmatic --version",
            "desc": "Starts borgmatic"
          }
        ]
      }
    }
  },
  {
    "id": "gear-lever",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Gear Lever",
    "license": "GPL-3.0",
    "url": "https://github.com/mijorus/gearlever",
    "tags": [
      "AppImage",
      "Entegrasyon",
      "GTK"
    ],
    "summary": {
      "tr": "AppImage dosyalarını uygulama menüsüne ekleyip güncellemelerini yönetmeyi kolaylaştıran araç.",
      "en": "A tool that integrates AppImage files into the application menu and manages their updates."
    },
    "description": {
      "tr": "Gear Lever; indirilen AppImage dosyalarını sisteme kaydeder, masaüstü kısayolları oluşturur ve yeni sürümleri kontrol eder. Böylece tek dosyalı uygulamalar normal kurulu uygulamalar gibi çalışır.",
      "en": "Gear Lever registers downloaded AppImage files with the system, creates desktop shortcuts, and checks for new versions. Single-file applications then behave like normally installed apps."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub it.mijorus.gearlever",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/mijorus/gearlever",
    "usage": {
      "tr": {
        "steps": [
          "Gear Lever uygulamasını uygulama menüsünden veya `gearlever` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gearlever",
            "desc": "Gear Lever uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gear Lever from your application menu or with the `gearlever` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "gearlever",
            "desc": "Starts Gear Lever"
          }
        ]
      }
    }
  },
  {
    "id": "topgrade",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Topgrade",
    "license": "GPL-3.0",
    "url": "https://github.com/topgrade-rs/topgrade",
    "tags": [
      "Güncelleme",
      "Paket yöneticisi",
      "CLI"
    ],
    "summary": {
      "tr": "Sistem, paket yöneticileri, geliştirme araçları ve eklentileri güncellemek için tek komut sunan araç.",
      "en": "A single command for updating the system, package managers, development tools, and plugins."
    },
    "description": {
      "tr": "Topgrade; APT, DNF, Flatpak, Snap, Cargo, pip ve benzeri araçların güncellemelerini algılayıp sırayla çalıştırır. Hangi adımların yapılacağını yapılandırmayla seçebilir ve işlemleri tek raporda toplayabilirsiniz.",
      "en": "Topgrade detects and runs updates for APT, DNF, Flatpak, Snap, Cargo, pip, and similar tools. You can choose which steps run and collect the work into one report."
    },
    "install": [
      {
        "label": "Cargo",
        "cmd": "cargo install topgrade",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/topgrade-rs/topgrade",
    "usage": {
      "tr": {
        "steps": [
          "Topgrade aracını uçbirimde `topgrade --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "topgrade --version",
            "desc": "Topgrade uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Topgrade tool in a terminal with the `topgrade --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "topgrade --version",
            "desc": "Starts Topgrade"
          }
        ]
      }
    }
  },
  {
    "id": "localsend",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "LocalSend",
    "license": "MIT",
    "url": "https://localsend.org/",
    "tags": [
      "Dosya paylaşımı",
      "Yerel ağ",
      "Flutter"
    ],
    "summary": {
      "tr": "Aynı yerel ağdaki cihazlar arasında internet olmadan dosya ve metin paylaşmayı sağlayan uygulama.",
      "en": "An application for sharing files and text between devices on the same local network without internet."
    },
    "description": {
      "tr": "LocalSend; telefon, bilgisayar ve tabletler arasında doğrudan keşif yaparak şifreli dosya transferi gerçekleştirir. Hesap veya sunucu gerektirmediği için gizli ve hızlı yerel paylaşım sunar.",
      "en": "LocalSend discovers nearby phones, computers, and tablets and transfers files directly with encryption. It needs no account or server, making local sharing private and fast."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.localsend.localsend_app",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://localsend.org/",
    "usage": {
      "tr": {
        "steps": [
          "LocalSend uygulamasını uygulama menüsünden veya `localsend` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "localsend",
            "desc": "LocalSend uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch LocalSend from your application menu or with the `localsend` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "localsend",
            "desc": "Starts LocalSend"
          }
        ]
      }
    }
  },
  {
    "id": "solaar",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Solaar",
    "license": "GPL-2.0",
    "url": "https://pwr-solaar.github.io/Solaar/",
    "tags": [
      "Logitech",
      "Unifying",
      "Cihaz"
    ],
    "summary": {
      "tr": "Logitech Unifying, Bolt ve Lightspeed alıcılarına bağlı cihazları yönetmek için araç.",
      "en": "A tool for managing devices connected to Logitech Unifying, Bolt, and Lightspeed receivers."
    },
    "description": {
      "tr": "Solaar; fare, klavye ve sunucu gibi cihazların pil durumunu, DPI ayarlarını, düğme eşlemelerini ve LED davranışını görüntüleyip değiştirebilir. Birden fazla alıcıyı tek arayüzden yönetmeyi kolaylaştırır.",
      "en": "Solaar displays and changes battery status, DPI settings, button mappings, and LED behaviour for mice, keyboards, and presenters. It makes managing multiple receivers from one interface easy."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install solaar",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install solaar",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://pwr-solaar.github.io/Solaar/",
    "usage": {
      "tr": {
        "steps": [
          "Solaar uygulamasını uygulama menüsünden veya `solaar --version` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "solaar --version",
            "desc": "Solaar uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Solaar from your application menu or with the `solaar --version` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "solaar --version",
            "desc": "Starts Solaar"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "bazaar",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Bazaar",
    "icon": "bazaar",
    "license": "GPL-3.0",
    "url": "https://github.com/kolunmi/bazaar",
    "tags": [
      "Flatpak",
      "Mağaza",
      "GNOME"
    ],
    "summary": {
      "tr": "Kolunmi tarafından geliştirilen, Flatpak uygulamalarını keşfetmek ve yönetmek için modern mağaza.",
      "en": "A modern Flatpak store for discovering and managing applications, developed by Kolunmi."
    },
    "description": {
      "tr": "Bazaar, Kolunmi'nin geliştirdiği GNOME odaklı bir Flatpak uygulama mağazasıdır. Uygulamaları kategorilere ve seçilmiş listelere göre gezinmenizi, ekran görüntüleriyle incelemenizi ve tek tıkla kurmanızı sağlar. Flatpak tabanlı dağıtımlarda sistem yazılım merkezine hafif bir alternatif sunar.",
      "en": "Bazaar is a GNOME-oriented Flatpak app store developed by Kolunmi. It lets you browse applications by category and curated lists, inspect screenshots, and install them with a single click. It offers a lightweight alternative to system software centres on Flatpak-based distributions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.kolunmi.Bazaar",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/kolunmi/bazaar",
    "usage": {
      "tr": {
        "steps": [
          "Bazaar'ı uygulama menüsünden veya `bazaar` komutuyla açın.",
          "Ana sayfadaki kategorilerden veya arama kutusundan bir uygulama seçin.",
          "Uygulama sayfasındaki Kur düğmesiyle Flatpak paketini tek tıkla yükleyin.",
          "Yüklü uygulamalarınızı Kitaplık bölümünden güncelleyin veya kaldırın."
        ],
        "tips": [
          {
            "cmd": "bazaar",
            "desc": "Bazaar mağazasını komut satırından başlatır"
          },
          {
            "cmd": "flatpak update",
            "desc": "Kurulu Flatpak uygulamalarının tümünü günceller"
          }
        ]
      },
      "en": {
        "steps": [
          "Open Bazaar from your application menu or with the `bazaar` command.",
          "Pick an application from the home categories or the search box.",
          "Click Install on the app page to add the Flatpak package in one click.",
          "Update or remove installed apps from the Library section."
        ],
        "tips": [
          {
            "cmd": "bazaar",
            "desc": "Launch the Bazaar store from the command line"
          },
          {
            "cmd": "flatpak update",
            "desc": "Update all installed Flatpak applications"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-system-monitor",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "GNOME System Monitor",
    "license": "GPL-2.0-or-later",
    "url": "https://gitlab.gnome.org/GNOME/gnome-system-monitor",
    "tags": [
      "Sistem monitörü",
      "GNOME",
      "Süreçler"
    ],
    "summary": {
      "tr": "GNOME için süreç, kaynak kullanımı, disk ve ağ etkinliğini izleyen grafik sistem monitörü.",
      "en": "The GNOME graphical system monitor for processes, resource usage, disks and network activity."
    },
    "description": {
      "tr": "GNOME System Monitor; çalışan süreçleri, CPU, bellek, disk ve ağ grafiklerini tek pencerede gösterir. Süreçleri sonlandırabilir, önceliklerini değiştirebilir ve dosya sistemlerini izleyebilirsiniz.",
      "en": "GNOME System Monitor shows running processes plus CPU, memory, disk and network graphs in one window. You can end processes, change priorities and monitor file systems."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnome-system-monitor",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-system-monitor",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı menüden veya `gnome-system-monitor` komutuyla açın.",
          "Süreçler sekmesinde arama yapıp kaynak kullanan uygulamaları inceleyin."
        ],
        "tips": [
          {
            "cmd": "gnome-system-monitor",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app from the menu or with `gnome-system-monitor`.",
          "Search in the Processes tab to inspect applications consuming resources."
        ],
        "tips": [
          {
            "cmd": "gnome-system-monitor",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "plasma-systemmonitor",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Plasma System Monitor",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/plasma-systemmonitor/",
    "tags": [
      "Sistem monitörü",
      "KDE",
      "Grafikler"
    ],
    "summary": {
      "tr": "KDE Plasma için özelleştirilebilir sayfalar ve grafiklerle sistem etkinliğini izleyen araç.",
      "en": "A KDE Plasma system monitor with customisable pages and graphs for system activity."
    },
    "description": {
      "tr": "Plasma System Monitor, süreçleri ve donanım sensörlerini izlemek için düzenlenebilir sayfalar sunar. CPU, bellek, disk ve ağ kullanımını grafik bileşenlerle görselleştirir.",
      "en": "Plasma System Monitor offers editable pages for tracking processes and hardware sensors. It visualises CPU, memory, disk and network usage with graphical widgets."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install plasma-systemmonitor",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/plasma-systemmonitor/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı menüden veya `plasma-systemmonitor` komutuyla açın.",
          "Yeni sayfalar ekleyerek izlemek istediğiniz sensörleri ve grafikleri düzenleyin."
        ],
        "tips": [
          {
            "cmd": "Ctrl+Esc",
            "desc": "KDE'de sistem monitörünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app from the menu or with `plasma-systemmonitor`.",
          "Add new pages to arrange the sensors and graphs you want to monitor."
        ],
        "tips": [
          {
            "cmd": "Ctrl+Esc",
            "desc": "Open System Monitor in KDE"
          }
        ]
      }
    }
  },
  {
    "id": "cpu-x",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "CPU-X",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/X0rg/CPU-X",
    "tags": [
      "Donanım bilgisi",
      "CPU",
      "GTK"
    ],
    "summary": {
      "tr": "İşlemci, anakart, bellek ve grafik kartı bilgilerini gösteren CPU-Z benzeri araç.",
      "en": "A CPU-Z-style tool that displays processor, motherboard, memory and graphics information."
    },
    "description": {
      "tr": "CPU-X; CPU modelini, önbelleklerini, saat hızlarını, anakart ve bellek ayrıntılarını okur. GTK, Qt ve terminal arayüzleriyle sistem donanımını hızlıca incelemenizi sağlar.",
      "en": "CPU-X reads processor model, caches, clock speeds, motherboard and memory details. It lets you inspect system hardware quickly through GTK, Qt or terminal interfaces."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cpu-x",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/X0rg/CPU-X",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı menüden veya `cpu-x` komutuyla başlatın.",
          "Sekmeler arasında geçiş yaparak işlemci, ana kart ve bellek bilgilerini inceleyin."
        ],
        "tips": [
          {
            "cmd": "cpu-x --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from the menu or with `cpu-x`.",
          "Switch between tabs to review processor, motherboard and memory information."
        ],
        "tips": [
          {
            "cmd": "cpu-x --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "inxi",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "inxi",
    "license": "GPL-3.0-or-later",
    "url": "https://codeberg.org/smxi/inxi",
    "tags": [
      "Donanım bilgisi",
      "CLI",
      "Teşhis"
    ],
    "summary": {
      "tr": "Sistem donanımı, sürücüler ve yapılandırma hakkında ayrıntılı rapor üreten komut satırı aracı.",
      "en": "A command-line tool that produces detailed reports on system hardware, drivers and configuration."
    },
    "description": {
      "tr": "inxi, çeşitli sistem dosyalarını okuyarak CPU, GPU, ağ, bellek, ses ve depolama bilgilerini düzenli bir özet halinde sunar. Destek taleplerinde hızlı teşhis için yaygın kullanılır.",
      "en": "inxi reads system sources and presents CPU, GPU, network, memory, audio and storage details in an organised summary. It is widely used for quick diagnostics in support requests."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install inxi",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://codeberg.org/smxi/inxi",
    "usage": {
      "tr": {
        "steps": [
          "`inxi -Fxz` komutuyla kapsamlı bir sistem özeti alın.",
          "Belirli bir bölüm için `inxi -G` gibi kısa seçenekler kullanın."
        ],
        "tips": [
          {
            "cmd": "inxi -Fxz",
            "desc": "Ayrıntılı sistem özetini gösterir"
          },
          {
            "cmd": "inxi -G",
            "desc": "Grafik bilgisini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Get a full system summary with `inxi -Fxz`.",
          "Use short options such as `inxi -G` for a specific section."
        ],
        "tips": [
          {
            "cmd": "inxi -Fxz",
            "desc": "Show a detailed system summary"
          },
          {
            "cmd": "inxi -G",
            "desc": "Show graphics information"
          }
        ]
      }
    }
  },
  {
    "id": "nautilus",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Nautilus (GNOME Files)",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Nautilus/",
    "tags": [
      "Dosya yöneticisi",
      "GNOME",
      "GTK"
    ],
    "summary": {
      "tr": "GNOME masaüstünün sezgisel dosya yöneticisi.",
      "en": "The intuitive file manager of the GNOME desktop."
    },
    "description": {
      "tr": "Nautilus; sekmeler, sanal konumlar, dosya önizleme ve uzak bağlantılar desteğiyle dosyaları düzenlemenizi sağlar. GNOME Files adıyla da bilinir.",
      "en": "Nautilus lets you manage files with tabs, virtual locations, file previews and remote connection support. It is also known as GNOME Files."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nautilus",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/Nautilus/",
    "usage": {
      "tr": {
        "steps": [
          "Dosya yöneticisini menüden veya `nautilus` komutuyla açın.",
          "Adres çubuğuna yol yazarak klasörlere hızlıca gidin ve sağ tık menüsüyle dosya işlemleri yapın."
        ],
        "tips": [
          {
            "cmd": "Ctrl+L",
            "desc": "Konum çubuğuna odaklanır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the file manager from the menu or with `nautilus`.",
          "Type a path in the location bar to navigate quickly and use the context menu for file actions."
        ],
        "tips": [
          {
            "cmd": "Ctrl+L",
            "desc": "Focus the location bar"
          }
        ]
      }
    }
  },
  {
    "id": "dolphin",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Dolphin",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/dolphin/",
    "tags": [
      "Dosya yöneticisi",
      "KDE",
      "Çift panel"
    ],
    "summary": {
      "tr": "KDE Plasma'nın güçlü, çift panelli dosya yöneticisi.",
      "en": "The powerful dual-pane file manager of KDE Plasma."
    },
    "description": {
      "tr": "Dolphin; bölünmüş görünüm, sekme desteği, dosya etiketleri ve gömülü terminal paneli gibi gelişmiş özellikler sunar. KDE'nin varsayılan dosya yöneticisidir.",
      "en": "Dolphin offers advanced features such as split view, tabs, file tags and an embedded terminal panel. It is the default file manager of KDE."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install dolphin",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/stable5/en/dolphin/dolphin/",
    "usage": {
      "tr": {
        "steps": [
          "Dolphin'i menüden veya `dolphin` komutuyla başlatın.",
          "Bölünmüş görünüm ve sekmelerle dosyaları iki konum arasında kolayca taşıyın."
        ],
        "tips": [
          {
            "cmd": "F4",
            "desc": "Gömülü terminal panelini açar"
          },
          {
            "cmd": "Ctrl+L",
            "desc": "Konum çubuğunu açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Dolphin from the menu or with `dolphin`.",
          "Move files between two locations easily with split view and tabs."
        ],
        "tips": [
          {
            "cmd": "F4",
            "desc": "Open the embedded terminal panel"
          },
          {
            "cmd": "Ctrl+L",
            "desc": "Open the location bar"
          }
        ]
      }
    }
  },
  {
    "id": "thunar",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Thunar",
    "license": "GPL-2.0-or-later",
    "url": "https://docs.xfce.org/xfce/thunar/start",
    "tags": [
      "Dosya yöneticisi",
      "Xfce",
      "Hafif"
    ],
    "summary": {
      "tr": "Xfce masaüstünün hızlı ve hafif dosya yöneticisi.",
      "en": "The fast and lightweight file manager of the Xfce desktop."
    },
    "description": {
      "tr": "Thunar, düşük kaynak kullanımıyla öne çıkan sekmeli bir dosya yöneticisidir. Toplu yeniden adlandırma, özel eylemler ve eklentilerle genişletilebilir.",
      "en": "Thunar is a tabbed file manager known for its low resource usage. It supports bulk rename, custom actions and extensions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install thunar",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.xfce.org/xfce/thunar/start",
    "usage": {
      "tr": {
        "steps": [
          "Thunar'ı menüden veya `thunar` komutuyla başlatın.",
          "Dosyaları sağ tık menüsü ve özel eylemlerle hızlıca yönetin."
        ],
        "tips": [
          {
            "cmd": "Ctrl+L",
            "desc": "Konum çubuğunu açar"
          },
          {
            "cmd": "F2",
            "desc": "Seçili öğeyi yeniden adlandırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Thunar from the menu or with `thunar`.",
          "Manage files quickly with the context menu and custom actions."
        ],
        "tips": [
          {
            "cmd": "Ctrl+L",
            "desc": "Open the location bar"
          },
          {
            "cmd": "F2",
            "desc": "Rename the selected item"
          }
        ]
      }
    }
  }
]);
