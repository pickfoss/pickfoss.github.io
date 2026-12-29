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
  },
  {
    "id": "elastic",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Elastic",
    "icon": "app.drey.Elastic",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/elastic",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Spring canlandırmaları tasarla",
      "en": "Design spring animations"
    },
    "description": {
      "tr": "Elastic, libadwaita ile kullanmak üzere yay fiziği tabanlı canlandırmalar tasarlamayı ve dışa aktarmayı sağlar. Özellikler: Çevirme, döndürme ve ölçeklendirme dönüşümlerini ön izleyin. Canlandırma eğrisini ve süresini grafik üzerinde görün. Yay fiziğiyle geri döndüğünü görmek için bir tutamacı sürükleyin. C, JavaScript, Python, Vala ya da Rust kodunu dışa aktarın.",
      "en": "Elastic allows to design and export spring physics-based animations to use with libadwaita. Features: Preview translation, rotation and scaling transformations. See the animation curve and duration on a graph. Drag a handle to see it return back with the spring physics. Export C, JavaScript, Python, Vala or Rust code."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub app.drey.Elastic",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/elastic",
    "usage": {
      "tr": {
        "steps": [
          "Elastic uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.Elastic",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update app.drey.Elastic",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Elastic from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.Elastic",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update app.drey.Elastic",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "warp",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Warp",
    "icon": "app.drey.Warp",
    "license": "GPL-3.0-only",
    "url": "https://apps.gnome.org/Warp/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Hızlı ve güvenli dosya aktarımı",
      "en": "Fast and secure file transfer"
    },
    "description": {
      "tr": "Warp, sözcük tabanlı kod değiş tokuşuyla internet veya yerel ağdan güvenle dosya göndermeyi sağlar. En iyi aktarım yöntemi, oluyorsa yerel ağ aktarımını da içeren “Magic Wormhole” (Büyülü Solucan Deliği) iletişim kuralını kullanılarak belirlenecektir. Özellikler Birden çok aygıt arasında dosya gönder Her dosya aktırımı şifrelenir Oluyorsa dosyaları doğrudan yerel ağdan aktar İnternet bağlantısı gereklidir QR Kod desteği Magic Wormhole komut satırı istemcisi ve diğer tüm uyumlu uygulamalarla uyumluluk",
      "en": "Warp allows you to securely send files to each other via the internet or local network by exchanging a word-based code. The best transfer method will be determined using the “Magic Wormhole” protocol which includes local network transfer if possible. Features Send files between multiple devices Every file transfer is encrypted Directly transfer files on the local network if possible An internet connection is required QR Code support Compatibility with the Magic Wormhole command line client and all other compatible apps"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub app.drey.Warp",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/warp/",
    "usage": {
      "tr": {
        "steps": [
          "Warp uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.Warp",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update app.drey.Warp",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Warp from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.Warp",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update app.drey.Warp",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "dconf-editor",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Dconf Editor",
    "icon": "ca.desrt.dconf-editor",
    "license": "GPL-3.0+",
    "url": "https://apps.gnome.org/DconfEditor/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Dconf veri tabanını düzenlemek için grafiksel bir araç",
      "en": "A graphical tool for editing the dconf database"
    },
    "description": {
      "tr": "Dconf Düzenleyici, dconf yapılandırma veri tabanının doğrudan düzenlenmesine olanak tanıyan bir araçtır; ve bu ayarları kullanan uygulamalar geliştirilirken kullanışlıdır. Yapılandırmanızı doğrudan düzenlemek ileri düzey bir özelliktir ve uygulamaların düzgün çalışmamasına neden olabilir.",
      "en": "Dconf Editor is a tool to allow direct editing of the dconf configuration database. This is useful when developing applications that use these settings. Editing your configuration directly is an advanced feature and may cause applications to not work correctly."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub ca.desrt.dconf-editor",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/dconf-editor",
    "usage": {
      "tr": {
        "steps": [
          "Dconf Editor uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run ca.desrt.dconf-editor",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update ca.desrt.dconf-editor",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Dconf Editor from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run ca.desrt.dconf-editor",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update ca.desrt.dconf-editor",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "metronome",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Metronome",
    "icon": "com.adrienplazas.Metronome",
    "license": "GPL-3.0+",
    "url": "https://gitlab.gnome.org/World/metronome",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Tempoyu koru",
      "en": "Keep the tempo"
    },
    "description": {
      "tr": "Metronom size ritim tutar, yalnızca gerekli zaman belirtecini ve dakikadaki vuruş sayısını söylemelisiniz. Ayrıca, uygulamanın dakikadaki gerekli vuruş sayısını öngörebilmesi için tıka dokunabilirsiniz.",
      "en": "Metronome beats the rhythm for you, you simply need to tell it the required time signature and beats per minutes. You can also tap to let the application guess the required beats per minute."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.adrienplazas.Metronome",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/metronome",
    "usage": {
      "tr": {
        "steps": [
          "Metronome uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.adrienplazas.Metronome",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.adrienplazas.Metronome",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Metronome from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.adrienplazas.Metronome",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.adrienplazas.Metronome",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "clairvoyant",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Clairvoyant",
    "icon": "com.cassidyjames.clairvoyant",
    "license": "GPL-3.0-or-later",
    "url": "https://cassidyjames.com/apps",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sorular sorun ve psişik cevaplar alın",
      "en": "Ask questions, get psychic answers"
    },
    "description": {
      "tr": "Seni seviyor mu? Akşam yemeğinde pizza yemeli misiniz? Aptalca soru diye bir şey var mı? Sihirli 8 topundan ilham alan falcı Clairvoyant ile bu soruların ve daha fazlasının cevaplarını keşfedin. Bir soru sorun, ardından cevap için Clairvoyant'ı açın. Tatmin edici değil? Tekrar sorun ve tekrar denemek için \"Tekrar Sor\" düğmesine basın. Cevaplarla ne isterseniz yapın - sadece haberciyi vurmayın!",
      "en": "Does he love you? Should you have pizza for dinner? Is there such thing as a stupid question? Discover the answers to these questions and more with Clairvoyant, the magic 8-ball inspired fortune teller. Ask a question, then open Clairvoyant for an answer. Not satisfied? Ask again, then hit \"Ask Again\" to try again. Do what you'd like with the answers—just don't shoot the messenger! Warning: it has been noted that “such a program can lead people away from God, as they are making an idol of an application and putting their faith into a virtual 8 ball.” Proceed at your own risk!"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.cassidyjames.clairvoyant",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://cassidyjames.com/support",
    "usage": {
      "tr": {
        "steps": [
          "Clairvoyant uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.cassidyjames.clairvoyant",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.cassidyjames.clairvoyant",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Clairvoyant from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.cassidyjames.clairvoyant",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.cassidyjames.clairvoyant",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "boatswain",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Boatswain",
    "icon": "com.feaneron.Boatswain",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/boatswain",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Elgato Stream Deck’lerini denetle",
      "en": "Control your Elgato Stream Decks"
    },
    "description": {
      "tr": "Boatswain, Elgato Stream Deck aygıtlarını denetlemenizi sağlar. Boatswain ile yapabilecekleriniz: Eylemlerini sayfalarda ve profillerde düzenle İşlemlere özel simgeler ekle Müzik çaları denetle Akışların sırasında ses efektleri oynat Stream Deck kullanarak OBS Studio’yu denetle (obs-websocket uzantısını gerektirir) Ağ istekleri gönder Oyun skorunu izle Dosyaları aç ve uygulamaları başlat",
      "en": "Boatswain allows you to control Elgato Stream Deck devices. With Boatswain you will be able to: Organize your actions in pages and profiles Set custom icons to actions Control your music player Play sound effects during your streams Control OBS Studio using Stream Deck (requires the obs-websocket extension) Send network requests Keep track of your gaming score Open files and launch applications"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.feaneron.Boatswain",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/boatswain",
    "usage": {
      "tr": {
        "steps": [
          "Boatswain uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.feaneron.Boatswain",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.feaneron.Boatswain",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Boatswain from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.feaneron.Boatswain",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.feaneron.Boatswain",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "spedread",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Spedread",
    "icon": "com.github.Darazaki.Spedread",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/Darazaki/Spedread",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GTK ile hazırlanmış hızlı okuma yazılımı: Koşar gibi okuyun!",
      "en": "GTK speed reading software: Read like a speedrunner!"
    },
    "description": {
      "tr": "Koşar gibi okuyun! Bu program, daha az göz hareketiyle, tek tek kelimeler yerine genel fikre odaklanmayı sağlamak için her seferinde bir kelimeyi hızlıca gösterecek.",
      "en": "Read like a speedrunner! This program will show one word at a time rapidly to allow focusing on the general idea rather than single words along with less eye movements."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.Darazaki.Spedread",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Darazaki/Spedread",
    "usage": {
      "tr": {
        "steps": [
          "Spedread uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.Darazaki.Spedread",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.Darazaki.Spedread",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Spedread from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.Darazaki.Spedread",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.Darazaki.Spedread",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "webarchives",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "WebArchives",
    "icon": "com.github.birros.WebArchives.desktop",
    "license": "GPL-3.0+",
    "url": "https://github.com/birros/web-archives",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Bir web arşivi görüntüleyici",
      "en": "A web archives viewer"
    },
    "description": {
      "tr": "Wikipedia veya WikiSource gibi ana topluluk projelerinden çevrimdışı milyonlarca makaleye göz atma fırsatı sunan bir web arşivi görüntüleyici. Özellikler: Son dönemlerde açılan web arşiv listesi Uygun yerel web arşivlerini listele İndirmek için uygun web arşiv listesi Sayfayı yazdır Gece Modu (GeceOkuyucu) Yakınlaştırma denetimleri Sayfa da Ara Tarih Yerimleri Sayfa ara Klavye kısayolları Çoklu-pencereler Çoklu-sekmeler Rastgele sayfa Korumalı sayfalar (Sayfalar web'den izole edilir) Harici bir bağlantı açarken onay isteyin Harici uygulamalardan zim dosyalarının açılmasını sağlayın (Nautilus...)",
      "en": "A web archives viewer offering the ability to browse offline millions of articles from large community projects such as Wikipedia or Wikisource. Features: List recently opened web archives List available local web archives List of web archives available to download Print a page Night mode (Darkreader) Zoom controls Search in page History Bookmarks Search a page Keyboard shortcuts Multi-windows Multi-tabs Random page Sandboxed pages (Pages are isolated from the web) Ask for confirmation when opening an external link Handle the opening of zim files from external applications (Nautilus...)"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.birros.WebArchives.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/birros/web-archives",
    "usage": {
      "tr": {
        "steps": [
          "WebArchives uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.birros.WebArchives.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.birros.WebArchives.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch WebArchives from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.birros.WebArchives.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.birros.WebArchives.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "appeditor",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "AppEditor",
    "icon": "com.github.donadigo.appeditor",
    "license": "GPL-3.0+",
    "url": "https://github.com/donadigo/appeditor",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Uygulama menülerini düzenle",
      "en": "Edit application menu"
    },
    "description": {
      "tr": "Uygulama menüsünde gösterilen uygulama girişlerini ve özelliklerini düzenleyin. Özellikler şunlardır: Uygulama menüsünden uygulamaları gizleme ve gösterme Yeni uygulama girişleri oluşturma Uygulamanın görünen adını, simgesini ve daha fazlasını değiştirin",
      "en": "Edit application entries shown in application menu and their properties. Features include: Hide and show applications from the application menu Create new application entries Change application's display name, icon and more"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.donadigo.appeditor",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/donadigo/appeditor",
    "usage": {
      "tr": {
        "steps": [
          "AppEditor uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.donadigo.appeditor",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.donadigo.appeditor",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch AppEditor from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.donadigo.appeditor",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.donadigo.appeditor",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "unlockr",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "unlockR",
    "icon": "com.github.jkotra.unlockr",
    "license": "GPL-3.0+",
    "url": "https://github.com/jkotra/unlockr",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "PDF Parola Kaldırıcı",
      "en": "PDF Password remover"
    },
    "description": {
      "tr": "unlockR, PDF dosyalarının kilidini açmak / şifrelerini çözmek için basit bir uygulamadır.",
      "en": "unlockR is a simple app to unlock / decrypt PDF files."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.jkotra.unlockr",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/jkotra/unlockr",
    "usage": {
      "tr": {
        "steps": [
          "unlockR uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.jkotra.unlockr",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.jkotra.unlockr",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch unlockR from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.jkotra.unlockr",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.jkotra.unlockr",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "konbucase",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "KonbuCase",
    "icon": "com.github.ryonakano.konbucase",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/ryonakano/konbucase",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Metinlerdeki büyük küçük harfleri düzenleyin",
      "en": "Convert case in your text"
    },
    "description": {
      "tr": "Metninizdeki harflerin düzenini değiştirmenize izin veren küçük bir metin aracı uygulaması. Özellikler: Metinleri seçmeden tüm metinleri kopyalamak için \"Panoya Kopyala\" düğmesini tıklayın Metninizi camelCase, PascalCase, Tümce düzeni, snake_case, kebab-case ve space-separated arasında dönüştürün",
      "en": "A small text tool app that allows you convert case in your text. Features include: Click \"Copy to Clipboard\" button to copy the all texts in the text view without selecting them Click \"Quick Swap\" button to swap case and text of input and output Convert your text between camelCase, PascalCase, Sentence case, snake_case, kebab-case, and space-separated"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.ryonakano.konbucase",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/ryonakano/konbucase/discussions",
    "usage": {
      "tr": {
        "steps": [
          "KonbuCase uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.ryonakano.konbucase",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.ryonakano.konbucase",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KonbuCase from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.ryonakano.konbucase",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.ryonakano.konbucase",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "pin-it",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Pin It!",
    "icon": "com.github.ryonakano.pinit",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/ryonakano/pinit",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Taşınabilir uygulamaları başlatıcıya sabitle",
      "en": "Pin portable apps to the launcher"
    },
    "description": {
      "tr": "Ham yürütülebilir dosyalar, AppImage dosyaları vb. gibi taşınabilir uygulamalar için kısayolları masaüstünüzdeki uygulama başlatıcıya sabitleyin. Diğer özellikler şunlardır: Dosya yöneticisini açmadan oluşturulan uygulama girdilerini düzenleyin ya da silin Seçtiğiniz dosyaya kendiliğinden yürütme izni ekleyin",
      "en": "Pin shortcuts for portable apps like raw executable files, AppImage files, etc. to the app launcher on your desktop. Other features include: Edit or delete created app entries without opening the file manager Automatically add the execute permission to the file you select"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.ryonakano.pinit",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/ryonakano/pinit/discussions",
    "usage": {
      "tr": {
        "steps": [
          "Pin It! uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.ryonakano.pinit",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.ryonakano.pinit",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Pin It! from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.ryonakano.pinit",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.ryonakano.pinit",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "lock",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Lock",
    "icon": "com.konstantintutsch.Lock",
    "license": "MIT",
    "url": "https://konstantintutsch.com/Lock",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GnuPG ile veri işleme",
      "en": "Process data with GnuPG"
    },
    "description": {
      "tr": "Lock, GnuPG (GPG) için güzel LibAdwaita ara yüzünü kullanan grafiksel bir ön uçtur. Metin ve dosyaları işle: Şifreleme Şifre Çözme İmzalama Doğrulama GnuPG anahtarlığınızı yönetin: Yeni anahtar çiftleri oluştur Anahtarları içe aktarın Genel anahtarları dışa aktarın Son geçerlilik tarihlerini görüntüle Geçerlilik süresi dolan anahtarların geçerlilik tarihlerini güncelle Anahtarları kaldır",
      "en": "Lock is a graphical front-end for GnuPG (GPG) making use of a beautiful LibAdwaita GUI. Process text and files: Encryption Decryption Signing Verification Manage your GnuPG keyring: Generate new key pairs Import keys Export public keys View expire dates Update expire dates of expired keys Remove keys"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.konstantintutsch.Lock",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/konstantintutsch/Lock",
    "usage": {
      "tr": {
        "steps": [
          "Lock uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.konstantintutsch.Lock",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.konstantintutsch.Lock",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Lock from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.konstantintutsch.Lock",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.konstantintutsch.Lock",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "extension-manager",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Extension Manager",
    "icon": "com.mattjakeman.ExtensionManager",
    "license": "GPL-3.0-or-later",
    "url": "https://mattjakeman.com/apps/extension-manager",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kurulu Uzantılarınız",
      "en": "Install GNOME Extensions"
    },
    "description": {
      "tr": "Masanüstünüzü özelleştirmek için GNOME Shell uzantılarına göz atın ve kurun. Özellikler: Doğrudan uygulamanın içinden extensions.gnome.org'a göz atın Zaten kurmuş olduğunuz uzantıları yönetin",
      "en": "Browse and install GNOME Shell extensions to customise your desktop. Features: Browse extensions.gnome.org right inside the app Manage the extensions you already have installed"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.mattjakeman.ExtensionManager",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/mjakeman/extension-manager/discussions",
    "usage": {
      "tr": {
        "steps": [
          "Extension Manager uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.mattjakeman.ExtensionManager",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.mattjakeman.ExtensionManager",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Extension Manager from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.mattjakeman.ExtensionManager",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.mattjakeman.ExtensionManager",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "share-preview",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Share Preview",
    "icon": "com.rafaelmardojai.SharePreview",
    "license": "GPL-3.0+",
    "url": "https://apps.gnome.org/SharePreview/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sosyal medya kartlarını yerel olarak sına",
      "en": "Test social media cards locally"
    },
    "description": {
      "tr": "Sosyal medya paylaşımı için web sitesi üst veri etiketlerini ön izle ve hatalarını ayıkla.",
      "en": "Preview and debug websites metadata tags for social media share."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.rafaelmardojai.SharePreview",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/rafaelmardojai/share-preview/",
    "usage": {
      "tr": {
        "steps": [
          "Share Preview uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.rafaelmardojai.SharePreview",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.rafaelmardojai.SharePreview",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Share Preview from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.rafaelmardojai.SharePreview",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.rafaelmardojai.SharePreview",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "sticky-notes",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Sticky Notes",
    "icon": "com.vixalien.sticky",
    "license": "MIT",
    "url": "https://github.com/vixalien/sticky",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Notları masaüstüne sabitleyin",
      "en": "Pin notes to your desktop"
    },
    "description": {
      "tr": "Yapışkan Notlar, GNOME için basit bir yapışkan not uygulamasıdır. Notlar oluşturmanıza ve bunları biçimlendirmenizi sağlar. Geçerli özellikleri: basit biçimlendirme (kalın, eğik, altı çizili, üstü çizili) notlar, uygulama kapatıldığında açıksa geri yüklenir not rengi değişimi koyu tema desteği",
      "en": "Sticky Notes is a simple sticky notes app for GNOME. It allows you to create notes and format them. Current features: simple formatting (bold, italic, underline and strikethrough) notes are restored if they were open when the application was closed changing color of notes dark theme support"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.vixalien.sticky",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/vixalien/sticky",
    "usage": {
      "tr": {
        "steps": [
          "Sticky Notes uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.vixalien.sticky",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.vixalien.sticky",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Sticky Notes from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.vixalien.sticky",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.vixalien.sticky",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "clapgrep",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Clapgrep",
    "icon": "de.leopoldluley.Clapgrep",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/luleyleo/clapgrep",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Tüm dosyalarınızı arayın",
      "en": "Search through all your files"
    },
    "description": {
      "tr": "Hiç, içinde aradığınız şeyin bir yerlerde olduğunu bildiğiniz, PDF dosyalarıyla dolu bir klasörünüz oldu mu? Ama hangi dosyada olduğunu bilmiyordunuz. Bu yüzden her birini tek tek aramak zorunda kaldınız... Clapgrep ile artık buna gerek yok! Clapgrep ile klasörü açın, arama terimini girin; Clapgrep, aradığınız bilginin hangi dosyada, hangi sayfada ve hangi satırda olduğunu bulmak için tüm zor işi sizin yerinize halledecektir! Clapgrep şu anda her türlü metin dosyasını, PDF'leri ve Office belgelerini arayabiliyor; bu özellikler yakında daha da genişletilecek.",
      "en": "Ever had a folder full of PDF files, where you knew, somewhere in there, is what you're looking for. But you did not know in which file. So you had to search each of them at a time... With Clapgrep this is no longer necessary! Simply open the folder with Clapgrep, enter the search term, and Clapgrep will do all the hard work of finding out on which page / line in which file the information is that you are looking for! Clapgrep can currently search all sorts of text files, PDFs and Office documents, with more to come."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub de.leopoldluley.Clapgrep",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/luleyleo/clapgrep",
    "usage": {
      "tr": {
        "steps": [
          "Clapgrep uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.leopoldluley.Clapgrep",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update de.leopoldluley.Clapgrep",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Clapgrep from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.leopoldluley.Clapgrep",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update de.leopoldluley.Clapgrep",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "stockpile",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Stockpile",
    "icon": "garden.turtle.Jellybean",
    "license": "AGPL-3.0-or-later",
    "url": "https://codeberg.org/turtle/stockpile",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yeniden alınabilir ögelerin sayısını tutun",
      "en": "Keep count of restockable items"
    },
    "description": {
      "tr": "Tekrar doldurmayı asla unutmayın! Stockpile ilaç, yiyecek, güzellik ürünleri ya da diğer envanterinizi yönetmenizi sağlar. Uygulama, eksiğiniz olduğunda sizi uyarır, böylece eksikliğini hissedeceğiniz ürünlerde eliniz boş kalmaz.",
      "en": "Never forget to refill again! Stockpile lets you manage your inventory of medication, food, beauty products, or anything else. The app will warn you whenever you are short on something, so you can obtain more and not have to go empty."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub garden.turtle.Jellybean",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeberg.org/turtle/stockpile",
    "usage": {
      "tr": {
        "steps": [
          "Stockpile uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run garden.turtle.Jellybean",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update garden.turtle.Jellybean",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Stockpile from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run garden.turtle.Jellybean",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update garden.turtle.Jellybean",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "aurynk",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Aurynk",
    "icon": "io.github.IshuSinghSE.aurynk",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/IshuSinghSE/aurynk",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Linux için Android Yansıtma Aracı",
      "en": "Android Mirroring Tool for Linux"
    },
    "description": {
      "tr": "Aurynk, Android cihazlarını yönetmek, ADB ile eşleştirmek ve scrcpy kullanarak ekranları yansıtmak için modern bir Linux uygulamasıdır. Yerel GTK4/libadwaita arayüzü, cihaz ayrıntıları, kablosuz eşleştirme, sistem tepsisi entegrasyonu ve ekran görüntüsü alma özelliklerine sahiptir. Aurynk ile bir QR kodu tarayarak Android cihazlarınıza kablosuz olarak kolayca bağlanabilir, ayrıntılı cihaz özelliklerini görüntüleyebilir ve ekranınızı düşük gecikmeyle yansıtabilirsiniz.",
      "en": "Aurynk is a modern Linux application for managing Android devices, pairing via ADB, and mirroring screens using scrcpy. It features a native GTK4/libadwaita interface, device details, wireless pairing, tray integration, and screenshot capture. With Aurynk, you can easily connect to your Android devices wirelessly by scanning a QR code, view detailed device specifications, and mirror your screen with low latency. Features: Wireless pairing via QR code Device information and specifications Screenshot capture Modern GTK4/libadwaita interface Easy device management Screen mirroring with scrcpy"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.IshuSinghSE.aurynk",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/IshuSinghSE/aurynk",
    "usage": {
      "tr": {
        "steps": [
          "Aurynk uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.IshuSinghSE.aurynk",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.IshuSinghSE.aurynk",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Aurynk from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.IshuSinghSE.aurynk",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.IshuSinghSE.aurynk",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "fsearch",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "FSearch",
    "icon": "io.github.cboxdoerfer.FSearch",
    "license": "GPL-2.0-or-later",
    "url": "https://github.com/cboxdoerfer/fsearch",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Grafiksel dosya arama uygulaması",
      "en": "A graphical file search application"
    },
    "description": {
      "tr": "FSearch, dosya ve klasörleri olabildiğince kolay ve hızlı bulmanıza yardımcı olur. Sadece birkaç harf yazın ve arama sonuçları neredeyse anında görünecektir. Aramayı olabildiğince verimli ve güçlü kılan birçok özellik vardır. Örneğin: Büyük/küçük harf durumunu yok say (örn. \"<code>fsearch</code>\" arandığında \"FSearch\" ile de eşleşecektir) Düzenli ifadeler Joker karakter desteği Filtreleme desteği (örn.",
      "en": "FSearch helps you to find files and folders as easy and fast as possible. Just type a few letters and search results will appear almost instantly. There are a lot of features which make searching as efficient and powerful as possible. Such as: Ignore case (e.g. searching for \"fsearch\" will match \"FSearch\" as well) Regular expressions Wildcard support Filter support (e.g. only search for audio files) Exclude certain files and folders Fast sort by name, path, size, modification time and extension Note: Due to Flatpak's sandboxing, FSearch can't find every file on your system."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.cboxdoerfer.FSearch",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/cboxdoerfer/fsearch/wiki",
    "usage": {
      "tr": {
        "steps": [
          "FSearch uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.cboxdoerfer.FSearch",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.cboxdoerfer.FSearch",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch FSearch from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.cboxdoerfer.FSearch",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.cboxdoerfer.FSearch",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "telegraph",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Telegraph",
    "icon": "io.github.fkinoshita.Telegraph",
    "license": "GPL-3.0-only",
    "url": "https://github.com/fkinoshita/Telegraph",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Morse kodu yazın ve çözümleyin",
      "en": "Write and decode morse"
    },
    "description": {
      "tr": "Telgraf, basit bir Morse çevirmenidir. Mesajınızı yazmaya başladığınızda kendiliğinden Morse koduna dönüştürür ve tersi için de geçerlidir.",
      "en": "Telegraph is a simple Morse translator, start typing your message to see the resulting Morse code and vice versa."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.fkinoshita.Telegraph",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/fkinoshita/Telegraph/",
    "usage": {
      "tr": {
        "steps": [
          "Telegraph uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.fkinoshita.Telegraph",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.fkinoshita.Telegraph",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Telegraph from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.fkinoshita.Telegraph",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.fkinoshita.Telegraph",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ignition",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Ignition",
    "icon": "io.github.flattool.Ignition",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/flattool/ignition/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Başlangıç uygulamalarını ve betiklerini yönet",
      "en": "Manage startup apps and scripts"
    },
    "description": {
      "tr": "Ignition, bilgisayarınızda başlangıç girişlerini eklemek, kaldırmak ve değiştirmek için basit arayüz sağlar. Ignition, oturum açıldığında çalıştırılacak uygulamalar, betikler ve komutlar ekleyebilir.",
      "en": "Ignition provides a simple UI to add, remove, and modify startup entries on your computer. Ignition can add apps, scripts, and arbitrary commands to run at login."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.flattool.Ignition",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/flattool/ignition/",
    "usage": {
      "tr": {
        "steps": [
          "Ignition uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.flattool.Ignition",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.flattool.Ignition",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ignition from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.flattool.Ignition",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.flattool.Ignition",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "warehouse",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Warehouse",
    "icon": "io.github.flattool.Warehouse.desktop",
    "license": "GPL-3.0-only",
    "url": "https://github.com/flattool/warehouse",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Flatpak ile ilgili her şeyi yönetin",
      "en": "Manage all things Flatpak"
    },
    "description": {
      "tr": "Warehouse, karmaşık Flatpak seçeneklerini komut satırına başvurmadan kontrol etmek için basit bir kullanıcı arayüzü sağlar. Özellikler: Yüklü Flatpak'ları yönetin ve herhangi bir paketin özelliklerini görüntüleyin İstenmeyen güncellemeleri geri almak için Flatpak sürümlerini değiştir Çalışma zamanlarını sabitleyin ve Flatpakları maskeleyin Herhangi bir şeyi kolayca bulmaya yardımcı olmak için paketleri süzgeçleyin ve verileri sıralayın Mevcut uygulama kullanıcı verilerini görün ve geride kalan kullanılmayan verileri temizleyin Birkaç tıklama ile popüler Flatpak uzaktan kumandaları ekleyin veya bunun yerine özel...",
      "en": "Warehouse provides a simple UI to control complex Flatpak options, all without resorting to the command line. Features: Manage installed Flatpaks and view properties of any package Change versions of a Flatpak to rollback any unwanted updates Pin runtimes and mask Flatpaks Filter packages and sort data, to help find anything easily See current app user data, and cleanup any unused data left behind Add popular Flatpak remotes with a few clicks or add custom remotes instead Take snapshots of your apps' user data, saving your data Install new packages from any remote, or from your system Responsive UI to fit large..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.flattool.Warehouse.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/flattool/warehouse",
    "usage": {
      "tr": {
        "steps": [
          "Warehouse uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.flattool.Warehouse.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.flattool.Warehouse.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Warehouse from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.flattool.Warehouse.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.flattool.Warehouse.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "flatsweep",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Flatsweep",
    "icon": "io.github.giantpinkrobots.flatsweep",
    "license": "MPL-2.0",
    "url": "https://github.com/giantpinkrobots/flatsweep",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Flatpak artık temizleyicisi",
      "en": "Flatpak leftover cleaner"
    },
    "description": {
      "tr": "Bir Flatpak programını kaldırdığınızda bilgisayarınızda artık dosyalar bırakabilir. Flatsweep, bu artık dosyaları temizlemenize yardımcı olur. Flatsweep, GTK4 ve Libadwaita kullanan ve GNOME ile güzel bir şekilde entegre olan kullanması kolay bir arayüze sahiptir, ama tabii ki başka masaüstü ortamlarında da kullanabilirsiniz. Dikkat: Flatsweep yalnızca varsayılan Flatpak kurulum dizinine bakar. Eğer özel bir Flatpak kurulum dizini oluşturduysanız halihazırda yüklü olan Flatpak programlarının verilerini de silme için işaretleyebilir. Eğer bunun ne olduğu hakkında bir fikriniz yoksa bir sorun yaşamayacaksınız.",
      "en": "When you uninstall a Flatpak, it can leave some files behind on your computer. Flatsweep helps you easily get rid of the residue left on your system by uninstalled Flatpaks. Flatsweep uses GTK4 and Libadwaita to provide a coherent user interface that integrates nicely with GNOME, but you can use it on any desktop environment of course. Caution: Flatsweep exclusively looks at the default Flatpak install directory. If you have set a custom install path, it might accidentally delete files that weren't supposed to be deleted. If you have no idea what a 'custom install path' is, you'll be fine."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.giantpinkrobots.flatsweep",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/giantpinkrobots/flatsweep",
    "usage": {
      "tr": {
        "steps": [
          "Flatsweep uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.giantpinkrobots.flatsweep",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.giantpinkrobots.flatsweep",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Flatsweep from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.giantpinkrobots.flatsweep",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.giantpinkrobots.flatsweep",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "monitorets",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Monitorets",
    "icon": "io.github.jorchube.monitorets",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/jorchube/monitorets/",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Bir gözünüz daima sistem kaynaklarının kullanımında olsun",
      "en": "Have always at a glance the usage of system resources"
    },
    "description": {
      "tr": "Bir gözünüz daima sistem kaynaklarının kullanımında olsun Monitorets, bilgisayar kaynaklarınızın kullanım değerlerine dair basit ve hızlı bir görünüm sunan küçük bir yardımcı uygulamadır. Neredeyse masaüstünüz için bir uygulamacık gibi davranır. Kullanılabilir izleyiciler: İşlemci Ekran Kartı (deneysel destek) Bellek Takas Ağ indirme trafiği Ağ yükleme trafiği Ev klasörü alanı Kök alanı İşlemci, Bellek ve G/Ç baskısı Sıcaklık sensörleri",
      "en": "Have always at a glance the usage of system resources Monitorets is a small utility application offering a simple and quick view at the usage of several of your computer resources. Almost like an applet or a widget for your desktop. Available monitors: CPU GPU (experimental support) Memory Swap Network downlink traffic Network uplink traffic Home folder space Root space CPU, Memory and I/O pressure Temperature sensors"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.jorchube.monitorets",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/jorchube/monitorets/",
    "usage": {
      "tr": {
        "steps": [
          "Monitorets uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.jorchube.monitorets",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.jorchube.monitorets",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Monitorets from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.jorchube.monitorets",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.jorchube.monitorets",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gauge",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Gauge",
    "icon": "io.github.josephmawa.Gauge",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/josephmawa/Gauge",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Birim dönüştürücü",
      "en": "Unit converter"
    },
    "description": {
      "tr": "Gauge, yüksek hassasiyetli bir birim dönüştürme aracıdır. Başlıca özellikleri şunlardır: Anında dönüştürme Hassasiyet kontrolü Kapsamlı birim kategorileri sunar Sezgisel ve kullanıcı dostu bir arayüze sahiptir Açık, koyu veya sistem moduna geçiş",
      "en": "Gauge is a high precision unit conversion tool. Below are the main features: Instant conversion Precision control Provides extensive unit categories It has intuitive and user-friendly interface Switch to light, dark, or system mode"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.josephmawa.Gauge",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/josephmawa/Gauge/issues",
    "usage": {
      "tr": {
        "steps": [
          "Gauge uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.josephmawa.Gauge",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.josephmawa.Gauge",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gauge from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.josephmawa.Gauge",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.josephmawa.Gauge",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "echo",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Echo",
    "icon": "io.github.lo2dev.Echo",
    "license": "GPL-3.0-or-later",
    "url": "https://lo2dev.github.io/portal/echo",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Web sitelerini pingle",
      "en": "Ping websites"
    },
    "description": {
      "tr": "Web sitelerini pinglemek için araç. Özellikler şunlar: Ping sayısı, zaman aşımı gibi gelişmiş ping parametreleri",
      "en": "Utility to ping websites. Features include: Advanced ping parameters like ping count, timeout, etc"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.lo2dev.Echo",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/lo2dev/Echo",
    "usage": {
      "tr": {
        "steps": [
          "Echo uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.lo2dev.Echo",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.lo2dev.Echo",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Echo from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.lo2dev.Echo",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.lo2dev.Echo",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "inspector",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Inspector",
    "icon": "io.github.nokse22.inspector.desktop",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/Nokse22/inspector",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sisteminiz hakkında bilgi edinin",
      "en": "View information about your system"
    },
    "description": {
      "tr": "USB aygıtlar, Disk, Bellek, RAM, PCI aygıtları, Ağ, İşlemci, Ana Kart ve BIOS, Sistem ve Dağıtım hakkında bilgileri görüntüle",
      "en": "View information about: Usb devices, Disk, Memory, PCI devices, Network, CPU, Motherboard and bios, System and distro"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.nokse22.inspector.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Nokse22/inspector",
    "usage": {
      "tr": {
        "steps": [
          "Inspector uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.nokse22.inspector.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.nokse22.inspector.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Inspector from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.nokse22.inspector.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.nokse22.inspector.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "packet",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Packet",
    "icon": "io.github.nozwock.Packet",
    "license": "GPL-3.0+",
    "url": "https://github.com/nozwock/packet",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kolayca dosya paylaşın",
      "en": "Share files easily"
    },
    "description": {
      "tr": "Android cihazlarla Quick Share kullanarak veya Packet yüklü diğer cihazlarla kablosuz şekilde dosya gönderin ve alın. Packet, Bluetooth'un etkinleştirilmesini ve cihazların mDNS destekleyen bir Wi-Fi ağına bağlanmasını gerektirir.",
      "en": "Send and receive files wirelessly with Android devices using Quick Share or another device with Packet installed. Packet requires Bluetooth to be enabled and the devices to be connected to a Wi-Fi network with mDNS."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.nozwock.Packet",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/nozwock/packet",
    "usage": {
      "tr": {
        "steps": [
          "Packet uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.nozwock.Packet",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.nozwock.Packet",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Packet from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.nozwock.Packet",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.nozwock.Packet",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "newelle",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Newelle",
    "icon": "io.github.qwersyk.Newelle",
    "license": "GPL-3.0-or-later",
    "url": "https://newelle.qsk.me",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yapay zeka sohbet robotu",
      "en": "AI chatbot"
    },
    "description": {
      "tr": "Newelle'i özel uzantılar ve yeni yapay zeka modülleriyle daha fazlasını yapması için eğitin, sohbet robotunuza sonsuz olanaklar sunar.",
      "en": "Train Newelle to do more with custom extensions and new AI modules, giving your chatbot endless possibilities."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.qwersyk.Newelle",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/qwersyk/Newelle",
    "usage": {
      "tr": {
        "steps": [
          "Newelle uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.qwersyk.Newelle",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.qwersyk.Newelle",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Newelle from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.qwersyk.Newelle",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.qwersyk.Newelle",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gdm-settings",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "GDM Settings",
    "icon": "io.github.realmazharhussain.GdmSettings",
    "license": "AGPL-3.0-or-later",
    "url": "https://gdm-settings.github.io",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Giriş ekranınızı özelleştirin",
      "en": "Customize your login screen"
    },
    "description": {
      "tr": "GDM Ayarlarını Değiştirin; diğer şeylerin yanında tema ve arka plan uygulayın, imleç temasını, simge temasını ve gece ışığı ayarlarını değiştirin.",
      "en": "Change GDM Settings; Apply theme and background, change cursor theme, icon theme and night light settings, among other things."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.realmazharhussain.GdmSettings",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/gdm-settings/gdm-settings/wiki",
    "usage": {
      "tr": {
        "steps": [
          "GDM Settings uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.realmazharhussain.GdmSettings",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.realmazharhussain.GdmSettings",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GDM Settings from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.realmazharhussain.GdmSettings",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.realmazharhussain.GdmSettings",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "louper",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Louper",
    "icon": "io.github.ryonakano.louper",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/ryonakano/louper",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Seçili metni büyüt",
      "en": "Magnify the selected text"
    },
    "description": {
      "tr": "Seçilen metni yakınlaştırmanıza yardımcı olan bir metin büyütme uygulaması. Büyütmek istediğiniz metni seçin ve uygulamayı başlatın! Uygulama, seçilen metni büyük boyutta gösterecektir. Diğer özellikler şunlardır: Büyütülen metnin bir kısmını seçin ve kopyalamak için Ctrl+C tuşlarına basın veya ikinci kez tıklayın",
      "en": "A text magnification app that helps you zoom the selected text. Select the text you want to magnify and just launch the app! The app shows the selected text in huge size. Other features include: Select some part of the magnified text and press Ctrl+C or perform secondary click to copy it Press Esc or Ctrl+Q to close the app"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.ryonakano.louper",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/ryonakano/louper/discussions",
    "usage": {
      "tr": {
        "steps": [
          "Louper uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.ryonakano.louper",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.ryonakano.louper",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Louper from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.ryonakano.louper",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.ryonakano.louper",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "breathing",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Breathing",
    "icon": "io.github.seadve.Breathing",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/SeaDve/Breathing",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Nefes alıp vermeniz üzerinde alıştırma yapın",
      "en": "Relax and meditate"
    },
    "description": {
      "tr": "Bu, nefes alma düzeninize rehberlik eden basit bir uygulamadır. Uzmanlar tarafından tavsiye edilen bu düzen, kaygılarınızı hafifletmenize yardımcı olacaktır. Nefes uygulamasının temel özellikleri şunlardır: 🌬️ Nefesinizi yönlendirin. 🌑 Kolaylıkla koyu moda geçin. 📱 Kullanımı kolay kullanıcı arayüzü. ⌨️ Kullanıcı dostu klavye kısayolları.",
      "en": "Breathing is a simple application that guides your breathing pattern. This pattern is recommended by experts that will help ease your anxiety. The main features of Breathing includes the following: 🌬️ Guide your breathing. 🌑 Change to a dark-mode with ease. 📱 Easy-to-use user interface. ⌨️ User-friendly keyboard shortcuts."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.seadve.Breathing",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/SeaDve/Breathing",
    "usage": {
      "tr": {
        "steps": [
          "Breathing uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.seadve.Breathing",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.seadve.Breathing",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Breathing from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.seadve.Breathing",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.seadve.Breathing",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "sitra",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Sitra",
    "icon": "io.github.sitraorg.sitra",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/sitraorg/sitra",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çevrimiçi kaynaklardan yazı tiplerini indirin",
      "en": "Get fonts from online sources"
    },
    "description": {
      "tr": "Çevrimiçi kaynaklardan yazı tiplerini şık ve kullanıcı dostu bir arayüzle edinin. Sitra, yazı tiplerini kurma, kaldırma ve önizleme için sorunsuz bir deneyim sunar. Google Fonts'ta bulunan yazı tiplerini listeler Gizlilik için Fontsource CDN kullanarak yazı tiplerini önizleyin Fontsource'dan CDN veya npm aracılığıyla projenizde kullanmak için kod alın Google'dan yazı tiplerini ttf formatında cihazınıza indirin Yazı tiplerini kategoriye göre geçiş düğmeleriyle veya aile ve alt kümeye göre arama kullanarak filtreleyin",
      "en": "Get your fonts from online sources with a sleek, friendly user interface. Sitra provides a seamless experience for installing, uninstalling and previewing fonts. List fonts available on Google Fonts Preview the fonts using Fontsource CDN for privacy Get code to use the font in your project, via CDN or npm from fontsource Download the fonts on your device in ttf format from google Filter font by category using the toggle buttons or by family and subset using search"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.sitraorg.sitra",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/sitraorg/sitra",
    "usage": {
      "tr": {
        "steps": [
          "Sitra uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.sitraorg.sitra",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.sitraorg.sitra",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Sitra from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.sitraorg.sitra",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.sitraorg.sitra",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "recent-filter",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Recent Filter",
    "icon": "io.github.unrud.RecentFilter.desktop",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/Unrud/recent-filter",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Dosyaları ve klasörleri son kullanılan dosyalardan hariç tut",
      "en": "Exclude files and folders from recently used files"
    },
    "description": {
      "tr": "Belirli dosyalar ve klasörler son kullanılan dosyalar listesinde göstermesin. Yollar, .gitignore dosyasında olduğu gibi joker karakterler kullanılarak belirtilebilir. \"*.txt\" gibi kalıpları kullanabilirsiniz.",
      "en": "﻿Exclude specific files and folders from appearing in the list of recently used files. Paths can be specified using wildcards, just like in a .gitignore file. This means you can use patterns such as \"*.txt\"."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.unrud.RecentFilter.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Unrud/recent-filter",
    "usage": {
      "tr": {
        "steps": [
          "Recent Filter uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.unrud.RecentFilter.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.unrud.RecentFilter.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Recent Filter from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.unrud.RecentFilter.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.unrud.RecentFilter.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "wattage",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Wattage",
    "icon": "io.github.v81d.Wattage",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/v81d/wattage",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Güç birimlerini takip edin",
      "en": "Monitor power devices"
    },
    "description": {
      "tr": "Wattage, güç aygıtlarınızın durumunu ve sağlığını takip etmeniz için tasarlanmış bir uygulamadır.",
      "en": "Wattage is an application designed for monitoring the health and status of your power devices."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.v81d.Wattage",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/v81d/wattage/blob/main/README.md",
    "usage": {
      "tr": {
        "steps": [
          "Wattage uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.v81d.Wattage",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.v81d.Wattage",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Wattage from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.v81d.Wattage",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.v81d.Wattage",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "save-desktop",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Save Desktop",
    "icon": "io.github.vikdevelop.SaveDesktop",
    "license": "GPL-3.0-or-later",
    "url": "https://vikdevelop.github.io/SaveDesktop",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Masaüstü yapılandırmanızı kaydedin",
      "en": "Save your desktop configuration"
    },
    "description": {
      "tr": "Save Desktop, tüm masaüstü ortamınızı kolaylıkla yedeklemenize, geri yüklemenize ve eşzamanlamanıza yardımcı olur. Temalarınızı, simgelerinizi, yazı tiplerinizi, duvar kağıtlarınızı, uzantılarınızı, masaüstü klasörünüzü, Flatpak uygulamalarınızı ve bunların verilerini, diğer masaüstü ayarlarınızı tek arşivde kaydeder ve içe aktarır. Neyi dahil edeceğinizi seçin ve kendiliğinden düzenli kaydetme ve eşzamanlama ile tüm aygıtlarınızda kurulumunuzu tutarlı tutun.",
      "en": "Save Desktop helps you back up, restore, and synchronize your entire desktop environment with ease. It saves and imports your themes, icons, fonts, wallpapers, extensions, desktop folder, Flatpak apps and their data, as well as other desktop settings — all in one archive. Choose what to include and keep your setup consistent across devices with automatic periodic saves and synchronization."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.vikdevelop.SaveDesktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/vikdevelop/SaveDesktop",
    "usage": {
      "tr": {
        "steps": [
          "Save Desktop uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.vikdevelop.SaveDesktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.vikdevelop.SaveDesktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Save Desktop from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.vikdevelop.SaveDesktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.vikdevelop.SaveDesktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "lenspect",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Lenspect",
    "icon": "io.github.vmkspv.lenspect",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/vmkspv/lenspect",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Dosyaları tehditlere karşı tara",
      "en": "Scan files for threats"
    },
    "description": {
      "tr": "Kötü amaçlı yazılım tespitini erişilebilir ve verimli kılmak için tasarlanmış hafif güvenlik tehdidi tarayıcısı.",
      "en": "A lightweight security threat scanner intended to make malware detection more accessible and efficient."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.vmkspv.lenspect",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/vmkspv/lenspect",
    "usage": {
      "tr": {
        "steps": [
          "Lenspect uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.vmkspv.lenspect",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.vmkspv.lenspect",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Lenspect from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.vmkspv.lenspect",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.vmkspv.lenspect",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "netsleuth",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Netsleuth",
    "icon": "io.github.vmkspv.netsleuth",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/vmkspv/netsleuth",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "IP alt ağlarını hesapla",
      "en": "Calculate IP subnets"
    },
    "description": {
      "tr": "Ağ yapılandırma görevlerini basitleştirmek için tasarlanmış, IP alt ağ değerlerinin hesaplanması ve incelemesi için yardımcı program.",
      "en": "A simple utility for the calculation and analysis of IP subnet values, designed to simplify network configuration tasks."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.vmkspv.netsleuth",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/vmkspv/netsleuth",
    "usage": {
      "tr": {
        "steps": [
          "Netsleuth uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.vmkspv.netsleuth",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.vmkspv.netsleuth",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Netsleuth from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.vmkspv.netsleuth",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.vmkspv.netsleuth",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "footage",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Footage",
    "icon": "io.gitlab.adhami3310.Footage",
    "license": "GPL-3.0-only",
    "url": "https://gitlab.com/adhami3310/Footage",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Videolarınıza ince ayar yapın",
      "en": "Polish your videos"
    },
    "description": {
      "tr": "Tek tek klipleri kırpın, çevirin, döndürün. Footage, kısa videoları ve ekran kayıtlarını hızlıca düzenlemek için kullanışlı bir araçtır. Ayrıca, herhangi bir videoyu seçtiğiniz bir biçimde dışa aktarabilir.",
      "en": "Trim, flip, rotate and crop individual clips. Footage is a useful tool for quickly editing short videos and screencasts. It's also capable of exporting any video into a format of your choice."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.gitlab.adhami3310.Footage",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/adhami3310/Footage/-/issues",
    "usage": {
      "tr": {
        "steps": [
          "Footage uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.adhami3310.Footage",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.gitlab.adhami3310.Footage",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Footage from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.adhami3310.Footage",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.gitlab.adhami3310.Footage",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "impression",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Impression",
    "icon": "io.gitlab.adhami3310.Impression",
    "license": "GPL-3.0",
    "url": "https://apps.gnome.org/Impression/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Önyüklenebilir USB sürücü oluştur",
      "en": "Create bootable drives"
    },
    "description": {
      "tr": "Disk görüntülerini sürücülerinize kolaylıkla yazın. Bir görüntü seçin, sürücünüzü takın ve işlem tamam! Impression, hem dağıtım denemeyi seven, hem de günlük bilgisayar kullanıcıları için kullanışlı bir araçtır.",
      "en": "Write disk images to your drives with ease. Select an image, insert your drive, and you're good to go! Impression is a useful tool for both avid distro-hoppers and casual computer users."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.gitlab.adhami3310.Impression",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/adhami3310/Impression/-/issues",
    "usage": {
      "tr": {
        "steps": [
          "Impression uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.adhami3310.Impression",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.gitlab.adhami3310.Impression",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Impression from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.adhami3310.Impression",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.gitlab.adhami3310.Impression",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "text-pieces",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Text Pieces",
    "icon": "io.gitlab.liferooter.TextPieces",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.com/liferooter/textpieces",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Geliştiricinin karalama defteri",
      "en": "Developer's scratchpad"
    },
    "description": {
      "tr": "Aşağıdakiler gibi pekçok metin dönüşümünü gerçekleştiren güçlü karalama defteri: Karmaları hesapla Metni kodla Metin kodlamasını çöz Sondaki gereksiz boşlukları ve satırları kaldır Satırları, sembolleri ve sözcükleri say JSON ve XML biçimlendir Dizgelere kaçış uygula ve kaçıştan çıkar JSON biçimiden YAML veya tersine dönüştür Satırları süz ve çok daha fazlası... Uygulama, betik tabanlı eylemlerinizle genişletilebilir.",
      "en": "Powerful scratchpad with ability to perform a lot of text transformations, such as: Calculate hashes Encode text Decode text Remove trailing spaces and lines Count lines, symbols and words Format JSON and XML Escape and unescape strings Convert JSON to YAML and vice versa Filter lines And so on. The application is extendable with your own script-based actions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.gitlab.liferooter.TextPieces",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/liferooter/textpieces",
    "usage": {
      "tr": {
        "steps": [
          "Text Pieces uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.liferooter.TextPieces",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.gitlab.liferooter.TextPieces",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Text Pieces from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.liferooter.TextPieces",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.gitlab.liferooter.TextPieces",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "nfo-viewer",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "NFO Viewer",
    "icon": "io.otsaloma.nfoview.desktop",
    "license": "GPL-3.0+",
    "url": "https://otsaloma.io/nfoview/",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "NFO dosyaları için görüntüleyici",
      "en": "Viewer for NFO files"
    },
    "description": {
      "tr": "NFO Viewer, kod sayfası 437 ile yapılmış \"ASCII\" sanatı olan NFO dosyaları için sade bir görüntüleyicidir. Bir metin düzenleyicisi yerine NFO Viewer'ı kullanmanın avantajları, önayarlı yazıtipi ile kodlama, otomatik pencere boyutlanması ve tıklanabilir bağlantılardır.",
      "en": "NFO Viewer is a simple viewer for NFO files, which are \"ASCII\" art in the CP437 codepage. The advantages of using NFO Viewer instead of a text editor are preset font and encoding settings, automatic window size and clickable hyperlinks."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.otsaloma.nfoview.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/otsaloma/nfoview",
    "usage": {
      "tr": {
        "steps": [
          "NFO Viewer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.otsaloma.nfoview.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.otsaloma.nfoview.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch NFO Viewer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.otsaloma.nfoview.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.otsaloma.nfoview.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "iplan",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "IPlan",
    "icon": "ir.imansalmani.IPlan",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/iman-salmani/iplan",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kişisel yaşamınızı ve iş akışınızı iyileştirme planınız",
      "en": "Your plan for improving personal life and workflow"
    },
    "description": {
      "tr": "Özellikler: Proje ve listelerle görev gruplama Görev zamanlayıcısı Alt görevler Görevleri tarihe göre keşfetme takvimi Genel arama Projeleri, listeleri ve görevleri sürükleyip bırakarak düzenleme",
      "en": "IPlan goal is to be a user-friendly tool for those who want to organize their ether personal life, jobs, or both. Features: Grouping tasks with project and list Timer for tasks Subtasks Calendar for Exploring tasks by date Global search Arranging projects, lists, and tasks by drag and drop"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub ir.imansalmani.IPlan",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/iman-salmani/iplan",
    "usage": {
      "tr": {
        "steps": [
          "IPlan uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run ir.imansalmani.IPlan",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update ir.imansalmani.IPlan",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch IPlan from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run ir.imansalmani.IPlan",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update ir.imansalmani.IPlan",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "resources",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Resources",
    "icon": "net.nokyan.Resources",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/app/net.nokyan.Resources/",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Bir gözünüz hep sistem kaynaklarında olsun",
      "en": "Keep an eye on system resources"
    },
    "description": {
      "tr": "Kaynaklar; sistem kaynaklarınızın kullanımını gözlemenizi, çalışan süreçleri ve uygulamaları denetlemenizi sağlar. GNOME libadwaita kullanılarak sizi evinizde hissettirecek ve kullanıcı dostu olacak biçimde tasarlanmıştır. Kaynaklar aşağıdaki bileşenlerin izlenmesini destekler: İşlemci Bellek Ekran Kartı Ağ Arayüzleri Depolama Aygıtları Piller",
      "en": "Resources allows you to check the utilization of your system resources and control your running processes and apps. It’s designed to be user-friendly and feel right at home on a modern desktop by using GNOME’s libadwaita. Resources supports monitoring the following components: CPU Memory GPU Network Interfaces Storage Devices Batteries"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.nokyan.Resources",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/nokyan/resources",
    "usage": {
      "tr": {
        "steps": [
          "Resources uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.nokyan.Resources",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update net.nokyan.Resources",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Resources from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.nokyan.Resources",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update net.nokyan.Resources",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "tuner",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Tuner",
    "icon": "org.altlinux.Tuner",
    "license": "GPL-3.0-or-later",
    "url": "https://altlinux.space/alt-gnome/Tuner",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Genişletilebilir denetim merkezi",
      "en": "Extensible control center"
    },
    "description": {
      "tr": "İnce Ayar, ek sistem ayarlarınız, bileşenleriniz, uygulamalarınız ve istediğiniz diğer her şey için tek kaynaktır! Eklentiler kullanarak arayüz ve işlevler üzerinde genişletilmiş denetim. Arayüz farklı aygıt boyutlarına uyarlanmıştır. Depodan kolay kurulum. Ana program kodunu etkilemeden kendi eklentilerinizi oluşturabilirsiniz. Dconf ile çalışan eklentilerin kolay oluşturulması ve libpeas sayesinde sınırsız eklenti işlevselliği.",
      "en": "Tuner is the home for your additional system settings, components, applications, and whatever else you want! Extended control over the interface and functions using plugins. The interface is adapted to different device sizes. Easy installation from the repository. You can create your own plugins without affecting the main program code. Easy creation of plugins working with dconf and unlimited plugin functionality thanks to libpeas."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.altlinux.Tuner",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://altlinux.space/alt-gnome/Tuner.git",
    "usage": {
      "tr": {
        "steps": [
          "Tuner uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.altlinux.Tuner",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.altlinux.Tuner",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Tuner from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.altlinux.Tuner",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.altlinux.Tuner",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "menulibre",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "MenuLibre",
    "icon": "org.bluesabre.MenuLibre",
    "license": "GPL-3.0+",
    "url": "https://github.com/bluesabre/menulibre",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "FreeDesktop.org uyumlu gelişmiş menü düzenleyici",
      "en": "An advanced FreeDesktop.org compliant menu editor"
    },
    "description": {
      "tr": "FreeDesktop.org Masaüstü Girişi ve Menü özelliklerinde belirtilen tüm alanlar hızlıca güncellenebilir. Ayrıca MenuLibre, Unity ve Plank gibi uygulamalar tarafından kullanılan başlatıcı eylemleri için de düzenleyici sağlar. GTK+'nın en son sürümüyle desteklenen güzel bir arayüz Yeni başlatıcı oluşturun veya var olan başlatıcıları düzenleyin. Ortak ayarlar üzerinde tam denetim ve gelişmiş ayarlara erişim sağlayın Masaüstü eylemleri ekleyin, kaldırın ve ayarlayın: Unity, Xfce ve Pantheon tarafından kullanılan güçlü kısayollar Menü öğelerini ihtiyaçlarınıza göre yeniden düzenleyin",
      "en": "All fields specified in the FreeDesktop.org Desktop Entry and Menu specifications are available to quickly update. Additionally, MenuLibre provides an editor for the launcher actions used by applications such as Unity and Plank."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.bluesabre.MenuLibre",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/bluesabre/menulibre/wiki",
    "usage": {
      "tr": {
        "steps": [
          "MenuLibre uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.bluesabre.MenuLibre",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.bluesabre.MenuLibre",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch MenuLibre from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.bluesabre.MenuLibre",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.bluesabre.MenuLibre",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "fedora-media-writer",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Fedora Media Writer",
    "icon": "org.fedoraproject.MediaWriter.desktop",
    "license": "GPL-2.0+",
    "url": "https://github.com/FedoraQt/MediaWriter",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Fedora canlı USB sürücüsü oluşturun",
      "en": "Create a Fedora live USB drive"
    },
    "description": {
      "tr": "Bir Fedora edisyonu içeren, önyüklenebilir canlı bir USB sürücü oluşturmak için bir araç. Fedora Ortam Yazıcısı, flaş sürücünüze bir kalıp yazmakla kalmaz, aynı zamanda onu sizin için indirebilir. Resmî edisyonları (Server, Workstation), Fedora Spin’lerini (KDE Plasma Masaüstü, Xfce Masaüstü, Cinnamon Masaüstü, …) ve Fedora Laboratuvarlarını (Design Suite, Security Lab, …) sunar. Doğru seçimi yapmanıza yardımcı olmak için her biri hakkındaki temel bilgileri de sağlar.",
      "en": "A tool to create a bootable live USB drive with an edition of Fedora. Not only can Fedora Media Writer write an image to your flash drive, it can also download it for you. It offers official editions (Server, Workstation), Fedora spins (KDE Plasma Desktop, Xfce Desktop, Cinnamon Desktop,...), and Fedora Labs (Design Suite, Security Lab,...). It provides basic information about each of them to help you make the right choice. Fedora Media Writer can also write other bootable ISOs loaded from your local disk, but keep in mind that it's only tested with Fedora images."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.fedoraproject.MediaWriter.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/FedoraQt/MediaWriter",
    "usage": {
      "tr": {
        "steps": [
          "Fedora Media Writer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.fedoraproject.MediaWriter.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.fedoraproject.MediaWriter.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Fedora Media Writer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.fedoraproject.MediaWriter.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.fedoraproject.MediaWriter.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-break-timer",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Break Timer",
    "icon": "org.gnome.BreakTimer",
    "license": "GPL-3.0-or-later",
    "url": "https://wiki.gnome.org/Apps/BreakTimer",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GNOME için mola anımsatıcı",
      "en": "Computer break reminders for GNOME"
    },
    "description": {
      "tr": "Mola Zamanlayıcı, bilgisayarı ne denli kullandığınızı izler ve düzenli molalar almanızı anımsatır. Göz ve dirsekleriniz için kısa mola karışımları ile vücudunuzu kımıldatacak, zihninizi işte tutacak uzun molalarla sağlıklı davranışı özendirmek için tasarlanmıştır. Mola Zamanlayıcının kurulumu kolaydır, böylece size uyan mola zamanını seçersiniz, o da arka planda çalışmayı sürdürür.",
      "en": "Break Timer keeps track of how much you are using the computer, and it reminds you to take regular breaks. It is designed to encourage healthy behaviour, with a mix of short breaks for your eyes and wrists, as well as longer breaks to keep your body moving and your mind on task. Break Timer is easy to set up, so you can pick a break schedule that works for you and it will carry on working in the background."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.BreakTimer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/BreakTimer",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Break Timer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.BreakTimer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.BreakTimer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Break Timer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.BreakTimer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.BreakTimer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-characters",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Characters",
    "icon": "org.gnome.Characters",
    "license": "BSD-3-Clause AND GPL-2.0-or-later",
    "url": "https://apps.gnome.org/Characters/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Karakter eşlem uygulaması",
      "en": "Character map application"
    },
    "description": {
      "tr": "Karakterler, alışılmadık karakterleri bulmak ve eklemek için yardımcı yalın bir araçtır. Anahtar sözcükler arayarak karakteri hızlıca bulmanızı sağlar. Ayrıca karakterlere kategorileri ile göz atabilirsiniz, örneğin Noktalama, Resimler vb.",
      "en": "Characters is a simple utility application to find and insert unusual characters. It allows you to quickly find the character you are looking for by searching for keywords. You can also browse characters by categories, such as Punctuation, Pictures, etc."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Characters",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-characters",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Characters uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Characters",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Characters",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Characters from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Characters",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Characters",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-file-roller",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "GNOME File Roller",
    "icon": "org.gnome.FileRoller",
    "license": "GPL-2.0+",
    "url": "https://gitlab.gnome.org/GNOME/file-roller/",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sıkıştırılmış arşiv dosyalarını aç, değiştir ve oluştur",
      "en": "Open, modify and create compressed archive files"
    },
    "description": {
      "tr": "File Roller arşiv ve sıkıştırılmış arşiv dosyalarını açmak, oluşturmak ve değiştirmek için bir GNOME uygulamasıdır. File Roller, şunlar gibi çok sayıda arşiv dosyasını destekler: gzip arşivleri (.tar.gz, .tgz) bzip arşivleri (.tar.bz, .tbz) zip arşivleri (.zip) xz arşivleri (.tar.xz)",
      "en": "File Roller is a GNOME application for opening, creating, and modifying archive and compressed archive files. File Roller supports a wide range of different archive files, including: gzip archives (.tar.gz, .tgz) bzip archives (.tar.bz, .tbz) zip archives (.zip) xz archives (.tar.xz)"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.FileRoller",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/file-roller/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME File Roller uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.FileRoller",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.FileRoller",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME File Roller from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.FileRoller",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.FileRoller",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-firmware",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Firmware",
    "icon": "org.gnome.Firmware",
    "license": "GPL-2.0+",
    "url": "https://gitlab.gnome.org/World/gnome-firmware",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Aygıtlara donanım yazılımı kur",
      "en": "Install firmware on devices"
    },
    "description": {
      "tr": "Fwupd’nin desteklediği aygıtlardaki donanım yazılımınını güncellemeyi, yeniden kurmayı ve sürümünü düşürmeyi sağlayan kullanıcı aracı.",
      "en": "A power-user tool that allows updating, reinstalling and downgrading of firmware on devices supported by fwupd."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Firmware",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/gnome-firmware",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Firmware uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Firmware",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Firmware",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Firmware from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Firmware",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Firmware",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-logs",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "GNOME Logs",
    "icon": "org.gnome.Logs",
    "license": "GPL-3.0+",
    "url": "https://apps.gnome.org/Logs/",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sistem için ayrıntılı olay günlüklerini görüntüle",
      "en": "View detailed event logs for the system"
    },
    "description": {
      "tr": "Günlükler, systemd günlüğünden olayları gösterir ve bunları donanım ve uygulamalar gibi kategoriler halinde sıralar. Günlükleri kullanarak, bir arama terimi yazarak günlüklerde arama yapabilir ve her olayın üzerine tıklayarak hakkındaki ayrıntılı bilgileri görüntüleyebilirsiniz.",
      "en": "Logs shows events from the systemd journal, and sorts them into categories, such as hardware and applications. Using Logs you can search your logs by typing a search term, and view detailed information about each event by clicking on it."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Logs",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/gnome-logs/stable/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Logs uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Logs",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Logs",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Logs from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Logs",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Logs",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-power-statistics",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "GNOME Power Statistics",
    "icon": "org.gnome.PowerStats.desktop",
    "license": "GPL-2.0+ and GFDL-1.3",
    "url": "https://gitlab.gnome.org/GNOME/gnome-power-manager/",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Güç yönetimini gözlemle",
      "en": "Observe power management"
    },
    "description": {
      "tr": "Güç İstatistikleri geçmiş ve şimdiki pil bilgilerini, uyandığında güç tüketen programları gösterebilir. Bu uygulamayı yalnızca dizüstü pilinizle sorun yaşıyorsanız ya da hangi programların önemli düzeyde enerji tükettiğini belirlemek istiyorsanız kurmanız gerekebilir.",
      "en": "Power Statistics can show historical and current battery information and programs waking up that use power. You probably only need to install this application if you are having problems with your laptop battery, or are trying to work out what programs are using significant amounts of power."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.PowerStats.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-power-manager/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Power Statistics uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.PowerStats.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.PowerStats.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Power Statistics from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.PowerStats.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.PowerStats.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-solanum",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Solanum",
    "icon": "org.gnome.Solanum",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Solanum",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çalışma ve mola zamanlarını dengele",
      "en": "Balance working time and break time"
    },
    "description": {
      "tr": "Solanum, pomodoro tekniğini kullanan zaman izleme uygulamasıdır. 4 oturumda çalışın, her oturum arasında ara verin ve 4 oturumdan sonra uzun ara verin.",
      "en": "Solanum is a time tracking app that uses the pomodoro technique. Work in 4 sessions, with breaks in between each session and one long break after all 4."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Solanum",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/Solanum/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Solanum uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Solanum",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Solanum",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Solanum from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Solanum",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Solanum",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-clocks",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Clocks",
    "icon": "org.gnome.clocks",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.gnome.org/Clocks/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Zaman takibi yap",
      "en": "Keep track of time"
    },
    "description": {
      "tr": "Basit ve şık saat uygulaması. Dünya saatleri, alarm, kronometre ve zamanlayıcı içerir. Dünya çapında farklı şehirlerdeki saati göstermek Sizi uyandırmak için alarm kurmak Doğru bir kronometre ile geçen zamanı ölçmek Düzgün yemek pişirmek için zamanlayıcı ayarlamak",
      "en": "A simple and elegant clock application. It includes world clocks, alarms, a stopwatch, and timers. Show the time in different cities around the world Set alarms to wake you up Measure elapsed time with an accurate stopwatch Set timers to properly cook your food"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.clocks",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/gnome-clocks/stable/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Clocks uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.clocks",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.clocks",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Clocks from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.clocks",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.clocks",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-app-icon-preview",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME App Icon Preview",
    "icon": "org.gnome.design.AppIconPreview",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/design/app-icon-preview",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Simge tasarım yardımcısı",
      "en": "Icon design helper"
    },
    "description": {
      "tr": "App Icon Preview, GNOME masaüstü ortamını hedefleyen simge tasarlama uygulamasıdır.",
      "en": "App Icon Preview is a tool for designing icons which target the GNOME desktop."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.design.AppIconPreview",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://l10n.gnome.org/module/app-icon-preview/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME App Icon Preview uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.AppIconPreview",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.design.AppIconPreview",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME App Icon Preview from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.AppIconPreview",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.design.AppIconPreview",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-contrast",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Contrast",
    "icon": "org.gnome.design.Contrast",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/design/contrast",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "İki renk arasındaki karşıtlığı gözden geçir",
      "en": "Check contrast between two colors"
    },
    "description": {
      "tr": "Contrast, iki renk arasındaki karşıtlığın WCAG gereksinimlerini karşılayıp karşılamadığını gözden geçirir.",
      "en": "Contrast checks whether the contrast between two colors meet the WCAG requirements."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.design.Contrast",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/design/contrast",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Contrast uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.Contrast",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.design.Contrast",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Contrast from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.Contrast",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.design.Contrast",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-emblem",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Emblem",
    "icon": "org.gnome.design.Emblem",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Emblem/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Proje profil resimleri oluştur",
      "en": "Generate project avatars"
    },
    "description": {
      "tr": "Matrix odaları ve git forge için sembolik simgelerden proje profil resimleri oluştur.",
      "en": "Generate projects avatars for your Matrix rooms and git forges from a symbolic icon."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.design.Emblem",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/design/emblem",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Emblem uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.Emblem",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.design.Emblem",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Emblem from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.Emblem",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.design.Emblem",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-color-palette",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Color Palette",
    "icon": "org.gnome.design.Palette",
    "license": "GPL-3.0",
    "url": "https://gitlab.gnome.org/World/design/palette",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GNOME renklerine bak",
      "en": "Look up GNOME colors"
    },
    "description": {
      "tr": "GNOME renk paletini tasarım yönergeleri tarafından tanımlandığı gibi görüntülemek için bir araç.",
      "en": "Tool for viewing the GNOME color palette as defined by the design guidelines."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.design.Palette",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/design/palette",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Color Palette uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.Palette",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.design.Palette",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Color Palette from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.Palette",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.design.Palette",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-symbolic-preview",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "GNOME Symbolic Preview",
    "icon": "org.gnome.design.SymbolicPreview",
    "license": "GPL-3.0+",
    "url": "https://gitlab.gnome.org/World/design/symbolic-preview/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sembolikler Kolaylaştı",
      "en": "Symbolics Made Easy"
    },
    "description": {
      "tr": "Sembolik Ön İzleme, sembolik simgelerinizi kolayca oluşturmanıza, ön izlemenize ve dışa aktarmanıza yardımcı olan yardımcı programdır.",
      "en": "Symbolic Preview is a utility that helps you create, preview and export your symbolic icons easily."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.design.SymbolicPreview",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/design/symbolic-preview/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Symbolic Preview uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.SymbolicPreview",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.design.SymbolicPreview",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Symbolic Preview from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.design.SymbolicPreview",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.design.SymbolicPreview",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-fonts",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "GNOME Fonts",
    "icon": "org.gnome.font-viewer",
    "license": "GPL-2.0+",
    "url": "https://apps.gnome.org/FontViewer/",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sisteminizdeki yazı tiplerini görüntüleyin",
      "en": "View fonts on your system"
    },
    "description": {
      "tr": "Yazı Tipleri, kullanımınız için bilgisayarınızda kurulu yazı tiplerini küçük resim olarak gösterir. Herhangi bir küçük resmi seçmek, yazı tipinin türlü boyutlarda nasıl görüneceğini gösterir. Yazı Tipleri ayrıca .ttf ve diğer biçimlerde indirilen yeni yazı tipi dosyalarının kurulumunu da sağlar. Yazı tipleri yalnızca kendi kullanımınız için kurulabilir ya da bilgisayardaki tüm kullanıcıların kullanımına sunulabilir.",
      "en": "Fonts shows you the fonts installed on your computer for your use as thumbnails. Selecting any thumbnails shows the full view of how the font would look under various sizes. Fonts also supports installing new font files downloaded in the .ttf and other formats. Fonts may be installed only for your use or made available to all users on the computer."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.font-viewer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-font-viewer/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Fonts uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.font-viewer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.font-viewer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Fonts from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.font-viewer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.font-viewer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ark",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Ark",
    "icon": "org.kde.ark.desktop",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/ark",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Arşivleme Aracı",
      "en": "Archiving Tool"
    },
    "description": {
      "tr": "Ark; tar, gzip, bzip2, rar ve zip dosyalarının yanında CD-ROM kalıplarını da destekleyen grafiksel bir dosya sıkıştırma/açma yardımcısıdır. Ark arşivlerde gezinmek, arşiv ayıklamak, oluşturmak ve değiştirmek için kullanılabilir. Özellikler: Çeşitli biçimler desteklenir: gzip, bzip2, zip, rar, 7z ve dahası Dosyaları ayıklamadan dosya içeriği önizlemesi",
      "en": "Ark is a graphical file compression/decompression utility with support for multiple formats, including tar, gzip, bzip2, rar and zip, as well as CD-ROM images. Ark can be used to browse, extract, create, and modify archives. Features: Several formats supported: gzip, bzip2, zip, rar, 7z and more Preview file contents without extracting files"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.ark.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=ark",
    "usage": {
      "tr": {
        "steps": [
          "Ark uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ark.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.ark.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ark from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ark.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.ark.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "filelight",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Filelight",
    "icon": "org.kde.filelight.desktop",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/filelight",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Disk kullanımına bakın ve kullanılmayan dosyaları silin",
      "en": "Show disk usage and delete unused files"
    },
    "description": {
      "tr": "Filelight, bilgisayarınızdaki disk kullanımını, anlaması kolay eşmerkezli halkalar görünümü kullanarak görselleştiren bir uygulamadır. Filelight ile, bilgisayarınızı kolaylıkla temizleyebilirsiniz! Özellikler: Yerel, uzak veya çıkarılabilir diskleri tarayın Dosyalar ve klasörler hakkında bilgi alın Çok fazla yer kaplayan dosyaları veya klasörleri silin Dolphin, Krusader ve Konqueror dosya yöneticileri tümleşimi Yapılandırılabilir renk şemaları",
      "en": "Filelight is an application to visualize the disk usage on your computer by showing folders using an easy-to-understand view of concentric rings. Filelight makes it simple to free up space! Features: Scan local, remote, or removable disks View detailed information about files and folders Delete files or folders that are taking up too much space Integration into the Dolphin, Konqueror, and Krusader file managers Configurable color schemes"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.filelight.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=filelight",
    "usage": {
      "tr": {
        "steps": [
          "Filelight uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.filelight.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.filelight.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Filelight from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.filelight.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.filelight.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "francis",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Francis",
    "icon": "org.kde.francis",
    "license": "GPL-3.0-or-later",
    "url": "http://apps.kde.org/francis",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Zamanınızı izleyin",
      "en": "Track your time"
    },
    "description": {
      "tr": "Francis, yaygın olarak bilinen pomodoro tekniğini kullanarak daha üretken olmanıza yardımcı olur.",
      "en": "Francis uses the well-known pomodoro technique to help you get more productive."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.francis",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/francis",
    "usage": {
      "tr": {
        "steps": [
          "Francis uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.francis",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.francis",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Francis from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.francis",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.francis",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "index",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "Index",
    "icon": "org.kde.index",
    "license": "LGPL-3.0",
    "url": "https://mauikit.org/",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Dosyalarınızı yönetin",
      "en": "Manage your files"
    },
    "description": {
      "tr": "İndeks, bilgisayarınızda dolaşmanıza ve çoklu ortam dosyalarını önizlemenize izin verir.",
      "en": "Index allows you to navigate your computer and preview multimedia files."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.index",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/maui/index-fm",
    "usage": {
      "tr": {
        "steps": [
          "Index uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.index",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.index",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Index from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.index",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.index",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kbackup",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "KBackup",
    "icon": "org.kde.kbackup",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/kbackup/",
    "tags": [
      "Sistem Araçları",
      "Yedekleme ve Eşitleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yerel bir klasöre veya uzak konum URL’sine .tar dosyalarında yedekler yapar",
      "en": "Create backups as .tar files to a local folder or remote URL"
    },
    "description": {
      "tr": "K Yedek, verinizi yalın ve kullanıcı dostu bir biçimde yedeklemenizi sağlayan bir uygulamadır Özellikler: Yedekte içerilecek veya yedekten dışlanacak dosyaları veya dizinleri kolayca belirlemeniz için profil dosyaları kullanır Yedekleme hedefi, yerel olarak takılmış bir ZIP sürücüsü, USB bellek vb. veya herhangi bir uzak konum URL’si olabilir Bir grafik kullanıcı arabirimine gerek olmadan otomatikleştirilmiş yedekler ayarlama olanağı",
      "en": "KBackup is an application which lets you back up your data in a simple, user friendly way Features: Using profile files with definitions for Folders and files to be included or excluded from the backup The backup target can be either a locally mounted device like a ZIP drive, USB stick, etc. or any remote URL Running automated backups without using a graphical user interface"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kbackup",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kbackup",
    "usage": {
      "tr": {
        "steps": [
          "KBackup uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kbackup",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kbackup",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KBackup from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kbackup",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kbackup",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kcharselect",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "KCharSelect",
    "icon": "org.kde.kcharselect",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/kcharselect",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Karakter seçicisi",
      "en": "Character Selector"
    },
    "description": {
      "tr": "KCharSelect, kurulu yazıtiplerinden karakter seçip panoya kopyalayan bir araçtır. Karakterlere kategoriye göre göz atabilir veya bir karakteri adıyla arayabilirsiniz. KCharSelect, seçili karakter hakkında çeşitli bilgiler verir. Bu yalnızca Unicode adı olmayıp karakter armaları, genel notlar ve benzer karakterlere referansları da içerir. Teknik kullanım için karakterlerin farklı simgelemleri de gösterilir. KCharSelect, aynı zamanda Uzak Asya karakterlerinin İngilizce tanımları ve değişik sesletimleri için Unihan verisi de içerir.",
      "en": "KCharSelect is a tool to select special characters from all installed fonts and copy them into the clipboard. You can browse characters by their category or quickly find a certain character by searching for its name. KCharSelect displays various information about the selected character. This includes not only the Unicode character name, but also aliases, general notes and cross references to similar characters. For technical use, different representations of the character are shown. KCharSelect also contains Unihan data for East Asian characters to display English definitions and different pronunciations."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kcharselect",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kcharselect",
    "usage": {
      "tr": {
        "steps": [
          "KCharSelect uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kcharselect",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kcharselect",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KCharSelect from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kcharselect",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kcharselect",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kclock",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "KClock",
    "icon": "org.kde.kclock",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/kclock/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Zaman Tutucusu ve Alarm Kurucusu",
      "en": "Keep time and set alarms"
    },
    "description": {
      "tr": "Masaüstü ve taşınabilir aygıtlar için evrensel bir saat uygulaması. Saat, bir kronometre ve dünya saati içerir ve birden çok alarm ve sayaç kurmanıza olanak tanır. Alarm, sayaç, kronometre ve zaman dilimi işlevlerini içerir. Alarmlar ve sayaçlar, aygıtı Plasma’da iken uykudan uyandırabilir.",
      "en": "A universal clock application for desktop and mobile. Clock includes a stopwatch and a world clock, and allows you to set multiple alarms and timers. It contains alarm, timer, stopwatch and timezone functionalities. Alarms and timers are able to wake the device from suspend on Plasma."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kclock",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/kclock",
    "usage": {
      "tr": {
        "steps": [
          "KClock uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kclock",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kclock",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KClock from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kclock",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kclock",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kdiskfree",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "KDiskFree",
    "icon": "org.kde.kdf",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/kdf",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Disk Kullanımı Görüntüleyicisi",
      "en": "View Disk Usage"
    },
    "description": {
      "tr": "K Boş Alan, kullanılabilir aygıtları (sabit disk bölüntüleri, disket ve CD sürücüler vb.) sığaları, boş alan, tür ve bağlanma noktaları gibi bilgiler ile listeler. Ayrıca sürücüleri bağlayıp çıkarmanızı ve bir dosya yöneticisinde görüntülemenizi sağlar.",
      "en": "KDiskFree displays the available file devices (hard drive partitions, floppy and CD drives, etc.) along with information on their capacity, free space, type and mount point. It also allows you to mount and unmount drives and view them in a file manager."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kdf",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kdf",
    "usage": {
      "tr": {
        "steps": [
          "KDiskFree uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kdf",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kdf",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KDiskFree from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kdf",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kdf",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "keysmith",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Keysmith",
    "icon": "org.kde.keysmith",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.kde.org/keysmith/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Plasma Cep ve Masaüstü için iki aşamalı kod üreteci",
      "en": "Two-factor code generator for Plasma Mobile and Desktop"
    },
    "description": {
      "tr": "Çilingir, iki aşamalı oturum açmalar (2FA) için jetonlar üretir Zaman ve Sağlama tabanlı tek kullanımlık parola",
      "en": "Keysmith generates tokens for your two-factor logins (2FA) Time and Hash-based OTP"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.keysmith",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/keysmith/",
    "usage": {
      "tr": {
        "steps": [
          "Keysmith uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.keysmith",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.keysmith",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Keysmith from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.keysmith",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.keysmith",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kfind",
    "categoryId": "system",
    "subcategoryId": "disks",
    "name": "KFind",
    "icon": "org.kde.kfind",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/kfind/",
    "tags": [
      "Sistem Araçları",
      "Disk ve Bölümleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Dosyaları ve klasörleri bulun",
      "en": "Find Files/Folders"
    },
    "description": {
      "tr": "KFind, K Çalıştır tarafından çalıştırılan bağımsız bir arama aracı olarak kullanılabildiği gibi menüden de çalıştırılabilir. Dolphin ile “Araçlar” menüsünde “KFind’ı Aç” olarak tümleşik haldedir. Dosyaları adlarıyla, türleriyle veya içeriğiyle bulmanıza olanak sağlar.",
      "en": "KFind can be used as a standalone search tool, launched by KRunner or from your menu. It is also integrated into Dolphin as \"Open KFind\" in the \"Tools\" menu. It allows you to find files by name, type or content."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kfind",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kfind",
    "usage": {
      "tr": {
        "steps": [
          "KFind uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kfind",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kfind",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KFind from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kfind",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kfind",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "journald-browser",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "Journald Browser",
    "icon": "org.kde.kjournaldbrowser",
    "license": "LGPL-2.1-or-later OR MIT",
    "url": "https://invent.kde.org/libraries/kjournald",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "journald veritabanları için tarayıcı",
      "en": "Browser for journald databases"
    },
    "description": {
      "tr": "Journald-browser, kjournald kitaplığının bir başvuru uygulamasıdır ve yerel, uzak ve çevrim dışı journald veritabanlarına göz atmak için esnek bir araç sağlar.",
      "en": "Journald-browser is a reference implementation of the kjournald library and provides a flexible tool to browse in local, remote and offline journald databases."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kjournaldbrowser",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/libraries/kjournald",
    "usage": {
      "tr": {
        "steps": [
          "Journald Browser uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kjournaldbrowser",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kjournaldbrowser",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Journald Browser from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kjournaldbrowser",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kjournaldbrowser",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kodaskanna",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Kodaskanna",
    "icon": "org.kde.kodaskanna",
    "license": "LGPL-2.1-or-later",
    "url": "https://apps.kde.org/kodaskanna",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çok Biçimli Bir 1B/2B Kod Tarayıcısı",
      "en": "A multi-format 1D/2D code scanner"
    },
    "description": {
      "tr": "Kodaskanna, 1B/2B kodlardan veri okumak için bir programdır (örn. kare kodlar veya barkodlar). Veri, işlemeyi sürdürmek için dışa aktarabilir.",
      "en": "Kodaskanna is a utility for reading data from 1D/2D codes (e.g. QR codes or bar codes) and making the data available for further processing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kodaskanna",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://commits.kde.org/kodaskanna",
    "usage": {
      "tr": {
        "steps": [
          "Kodaskanna uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kodaskanna",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kodaskanna",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kodaskanna from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kodaskanna",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kodaskanna",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "krename",
    "categoryId": "system",
    "subcategoryId": "monitors",
    "name": "KRename",
    "icon": "org.kde.krename",
    "license": "GPL-2.0",
    "url": "https://userbase.kde.org/KRename",
    "tags": [
      "Sistem Araçları",
      "Sistem İzleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Güçlü bir toplu iş dosyası yeniden adlandırıcı",
      "en": "A powerful batch file renamer"
    },
    "description": {
      "tr": "Krename, bir dizi ifadeye dayanan bir dosya listesini yeniden adlandırabilen çok güçlü bir toplu iş dosyası yeniden adlandırıcısıdır. Dosyaları başka bir dizine kopyalayabilir/taşıyabilir veya sadece giriş dosyalarını yeniden adlandırabilir. Krename birçok dönüşüm işlemini desteklemektedir.",
      "en": "Krename is a very powerful batch file renamer which can rename a list of files based on a set of expressions. It can copy/move the files to another directory or simply rename the input files. Krename supports many conversion operations."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.krename",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/krename",
    "usage": {
      "tr": {
        "steps": [
          "KRename uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.krename",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.krename",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KRename from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.krename",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.krename",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kronometer",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Kronometer",
    "icon": "org.kde.kronometer",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/kronometer",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kronometre",
      "en": "Chronometer"
    },
    "description": {
      "tr": "Kronometre, bir kronometre uygulamasıdır. Temel kronometre eylemlerini (duraklatma/sürdürme/sıfırlama/turlama), zaman kazanma ve bunları daha sonra yeniden başlatma becerisi sunar. Kronometre, Utils alt modülündeki KDE Extragear koleksiyonunun bir parçasıdır.",
      "en": "Kronometer is a stopwatch application. It features the basic stopwatch actions (pause/resume/reset/laps), as well as the ability to save the times and resume them later. Kronometer is part of the KDE Extragear collection, within the Utils sub-module."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kronometer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kronometer",
    "usage": {
      "tr": {
        "steps": [
          "Kronometer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kronometer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kronometer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kronometer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kronometer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kronometer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kteatime",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "KTeaTime",
    "icon": "org.kde.kteatime.desktop",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/kteatime/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çaycı",
      "en": "Tea Cooker"
    },
    "description": {
      "tr": "K Çay Saati, çay demlemek için bir araçtır. Artık çayınızın ne kadar zaman sonra hazır olacağını tahmin etmenize gerek yok. Basitçe çayınızı seçin ve içmeye hazır olduğunda KTeaTime sizi ikaz etsin.",
      "en": "KTeaTime is a handy timer for steeping tea. No longer will you have to guess at how long it takes for your tea to be ready. Simply select the type of tea you have, and it will alert you when the tea is ready to drink."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kteatime.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kteatime",
    "usage": {
      "tr": {
        "steps": [
          "KTeaTime uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kteatime.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kteatime.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KTeaTime from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kteatime.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kteatime.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "okteta",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Okteta",
    "icon": "org.kde.okteta.desktop",
    "license": "GPL-2.0 OR GPL-3.0",
    "url": "https://userbase.kde.org/Okteta/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Onaltılık Düzenleyicisi",
      "en": "Hex editor"
    },
    "description": {
      "tr": "Okteta ham veri dosyaları için basit bir düzenleyicidir. Özellikleri: Değerler ve karakterler ya iki sütunda (hex düzenleyicilerin geleneksel görünümü) ya da değer karakterin üzerinde olacak şekilde iki satırda görüntülenir Metin düzenleyicilere benzer düzenleme ve gezinme Yüklenebilir ve saklanabilir profillerle özelleştirilebilir veri görünümleri Kenarlara tutturulmuş veya kayan araçlar Sayısal kodlama: Onaltılık, Onluk, Sekizlik, İkilik Karakter kodlamaları: Qt tarafından verilen tüm 8-bit kodlamaları, EBCDIC Ekranda hızlı veri sunumu Çoklu dosya açılması Geri Al/Yinele desteği Kullanıcının oluşturabildiği...",
      "en": "Okteta is a simple editor for the raw data of files. Features: Values and characters shown either in two columns (the traditional display in hex editors) or in rows with the value on top of the character Editing and navigating similar to a text editor Customizable data views, with loadable and storable profiles Tools dockable on all sides or floating Numerical encodings: Hexadecimal, Decimal, Octal, Binary Character encodings: All 8-bit encodings as supplied by Qt, EBCDIC Fast data rendering on screen Multiple open files Undo/redo support Structures tool for analyzing and editing based on user-creatable..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.okteta.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=okteta",
    "usage": {
      "tr": {
        "steps": [
          "Okteta uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.okteta.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.okteta.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Okteta from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.okteta.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.okteta.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "qrca",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Qrca",
    "icon": "org.kde.qrca",
    "license": "GPL-3.0+",
    "url": "https://apps.kde.org/en/qrca",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kare kod tarayın ve oluşturun",
      "en": "Scan and create QR-Codes"
    },
    "description": {
      "tr": "Telefon veya dizüstünüzün kamerasıyla kare kodları tarayın ve aygıtlar arasında kolay veri aktarımı için kendi kodlarınızı oluşturun.",
      "en": "Scan QR-Codes with your camera on phones and laptops, and create your own for easily sharing data between devices."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.qrca",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/en/qrca",
    "usage": {
      "tr": {
        "steps": [
          "Qrca uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.qrca",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.qrca",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Qrca from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.qrca",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.qrca",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "speedcrunch",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "SpeedCrunch",
    "icon": "org.speedcrunch.SpeedCrunch",
    "license": "GPL-2.0+",
    "url": "https://speedcrunch.org",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yüksek hassasiyetli hesap makinesi",
      "en": "High-precision calculator"
    },
    "description": {
      "tr": "SpeedCrunch hızlı ve yüksek hassasiyetli bir bilimsel hesap makinesidir. Sözdizimi vurgulamalı kaydırılabilir bir ekrana sahiptir ve tamamen klavye ile kullanılacak şekilde tasarlanmıştır. Birçok yerleşik matematik işlevi içerir ve kullanıcı tanımlı işlevler, karmaşık sayılar ve birim dönüştürmeleri gibi gelişmiş özellikleri destekler. Bunlar, anlık sonuç önizlemesi, sözdizimi vurgulama ve otomatik tamamlama sunan basit ama güçlü bir kullanıcı arayüzü ile birleşir. SpeedCrunch, çeşitli dillerde birden çok platform için kullanılabilir.",
      "en": "SpeedCrunch is a fast, high-precision scientific calculator. It features a syntax-highlighted scrollable display and is designed to be fully used via keyboard. It includes many built-in maths functions and supports advanced features like user-defined functions, complex numbers, and unit conversions. This is combined with a simple yet powerful user interface featuring on-the-fly results preview, syntax highlighting, and autocompletion. SpeedCrunch is available for several platforms in a number of languages."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.speedcrunch.SpeedCrunch",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://speedcrunch.org/contents.html",
    "usage": {
      "tr": {
        "steps": [
          "SpeedCrunch uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.speedcrunch.SpeedCrunch",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.speedcrunch.SpeedCrunch",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch SpeedCrunch from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.speedcrunch.SpeedCrunch",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.speedcrunch.SpeedCrunch",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "warpinator",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Warpinator",
    "icon": "org.x.Warpinator",
    "license": "GPL-3.0+",
    "url": "https://github.com/linuxmint/warpinator",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ağınızda dosyalar paylaşın",
      "en": "Share files on your network"
    },
    "description": {
      "tr": "Warpinator, yerel ağdaki birden fazla bilgisayarı kolayca birbirine bağlamanızı ve dosyaları hızlı ve güvenli bir şekilde paylaşmanızı sağlar. Özellikler: Kolay kullanımlı bir grafik arayüz Ağınızdaki aygıtları otomatik araştırma. Aygıtlar arasında tam güvenli ve şifrelenmiş bağlantı. Çoklu eşzamanlı transferler. Tercihli veri sıkıştırma. Aynı ağda çoklu gruplamanın mümkün olmasıyla, bir paylaşım anahtarı kullanılarak aygıtların gruplandırılması. Sınırlı ağ ortamları için elle yapılan bağlantılar.",
      "en": "Warpinator allows you to easily connect multiple computers on a local area network and exchange files quickly and securely. Features: An easy-to-use graphical interface. Automatic discovery of devices on your network. Fully secure and encrypted connections between devices. Multiple simultaneous transfers. Optional data compression. Grouping of devices using a shared key, with multiple groups possible on the same network. Manual connections for restricted network environments."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.x.Warpinator",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/linuxmint/warpinator",
    "usage": {
      "tr": {
        "steps": [
          "Warpinator uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.x.Warpinator",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.x.Warpinator",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Warpinator from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.x.Warpinator",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.x.Warpinator",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "akizip",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Akizip",
    "icon": "top.akizip.akizip",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/AkiZip/AkiZip",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GNOME üzerindeki bir 7-Zip önyüzü",
      "en": "A modern front-end for 7-Zip on GNOME"
    },
    "description": {
      "tr": "Akizip, 7-Zip'in gücünü GNOME platformuna getiren GTK 4 ve libadwaita ile oluşturulmuş bir grafiksel arşiv aracıdır. 7z, zip ve tar formatlarında arşivler oluşturup ayıklamayı sağlar. Ayrıca yalnızca salt okunur biçimde rar, gz, bz2, xz, tar.gz, tar.bz2 ve tar.xz arşivlerini de açabilir. Arşiv denetleme, ilerleme bildirimli ve iptal-edilebilir arka plan işlemleri, özel bir log paneli ve farklı dillerde destek içerir.",
      "en": "Akizip is a graphical archive utility built with GTK 4 and libadwaita that brings the power of 7-Zip to the GNOME desktop. It supports creating and extracting archives in 7z, zip, and tar formats. It can also open (read-only) rar, gz, bz2, xz, tar.gz, tar.bz2, and tar.xz archives. Features include archive inspection, cancellable background jobs with progress reporting, a dedicated logs panel, and multilingual support."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub top.akizip.akizip",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/AkiZip/AkiZip",
    "usage": {
      "tr": {
        "steps": [
          "Akizip uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run top.akizip.akizip",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update top.akizip.akizip",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Akizip from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run top.akizip.akizip",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update top.akizip.akizip",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "exercise-timer",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Exercise Timer",
    "icon": "xyz.safeworlds.hiit",
    "license": "GPL-3.0",
    "url": "https://apps.gnome.org/Hiit/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yüksek yoğunlukta antrenman yapın ve dinlenin",
      "en": "Train and rest with high intensity"
    },
    "description": {
      "tr": "Egzersiz Zamanlayıcısı, yüksek yoğunluklu aralıklı antrenman yapmak için basit bir yardımcı programdır. Kısa bir hazırlık döneminin ardından, önceden belirlenmiş sayıda egzersiz seti uygulanır. Her egzersiz arasında bir dinlenme süresi vardır. Uygulama, egzersizin türü hakkında bir varsayımda bulunmaz. Özellikler: Egzersiz, dinlenme ve hazırlık sürelerinin sayısını ve süresini içeren ön ayarları kaydet ve geri çağır. Her geçişte ve öncesinde bir bip sesi çalınır. Ses seviyesi ayarlanabilir. Aydınlık ve karanlık mod, sistemin ayarını takip eder.",
      "en": "Exercise Timer is a simple utility to conduct high intensity interval training. Following a short preparation period, a prescribed number of exercise sets are played. In between each exercise, there is a resting period. The app does not make an assumption about the kind of the exercise. Features: Save and recall presets containing the number of sets and the duration of the exercise, rest and preparation periods. A beeping sound is played at- and prior to each transition. The volume of the sound can be adjusted. Light and dark mode follows the system's setting."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub xyz.safeworlds.hiit",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/Hiit/",
    "usage": {
      "tr": {
        "steps": [
          "Exercise Timer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run xyz.safeworlds.hiit",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update xyz.safeworlds.hiit",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Exercise Timer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run xyz.safeworlds.hiit",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update xyz.safeworlds.hiit",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "door-knocker",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Door Knocker",
    "icon": "xyz.tytanium.DoorKnocker",
    "license": "GPL-3.0-or-later",
    "url": "https://codeberg.org/tytan652/door-knocker",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Portalların kullanılabilirliğini kontrol et",
      "en": "Check the availability of portals"
    },
    "description": {
      "tr": "Door Knocker, xdg-desktop-portal tarafından sağlanan tüm portalların kullanılabilirliğini denetlemenizi sağlar.",
      "en": "Door Knocker allows you to check availability of all portals provided by xdg-desktop-portal."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub xyz.tytanium.DoorKnocker",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeberg.org/tytan652/door-knocker",
    "usage": {
      "tr": {
        "steps": [
          "Door Knocker uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run xyz.tytanium.DoorKnocker",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update xyz.tytanium.DoorKnocker",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Door Knocker from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run xyz.tytanium.DoorKnocker",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update xyz.tytanium.DoorKnocker",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kopia",
    "categoryId": "system",
    "subcategoryId": "backup",
    "name": "Kopia",
    "icon": "io.kopia.KopiaUI",
    "license": "Apache-2.0",
    "url": "https://kopia.io/",
    "tags": [
      "Sistem Araçları",
      "Yedekleme ve Eşitleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Hızlı, şifreli ve artımlı yedekleme çözümü.",
      "en": "Backup solution"
    },
    "description": {
      "tr": "Hızlı, şifreli ve artımlı yedekleme çözümü. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "**NOTE: This wrapper is not associated with, supported by, or verified by the Kopia Project.** Cross-platform backup tool for Windows, macOS & Linux with fast, incremental backups, client-side end-to-end encryption, compression and data deduplication. CLI and GUI included."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.kopia.KopiaUI",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://kopia.io/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Kopia uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.kopia.KopiaUI",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.kopia.KopiaUI",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kopia from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.kopia.KopiaUI",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.kopia.KopiaUI",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "openrgb",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "OpenRGB",
    "icon": "org.openrgb.OpenRGB",
    "license": "GPL-2.0-or-later",
    "url": "https://openrgb.org",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Üreticiden bağımsız, açık kaynak RGB aydınlatma kontrolü.",
      "en": "Open source RGB lighting control that doesn't depend on manufacturer software"
    },
    "description": {
      "tr": "Üreticiden bağımsız, açık kaynak RGB aydınlatma kontrolü. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "One of the biggest complaints about RGB is the software ecosystem surrounding it. Every manufacturer has their own app, their own brand, their own style. If you want to mix and match devices, you end up with a ton of conflicting, functionally identical apps competing for your background resources. On top of that, these apps are proprietary and Windows-only. Some even require online accounts. What if there was a way to control all of your RGB devices from a single app, on both Windows and Linux, without any nonsense? That is what OpenRGB sets out to achieve. One app to rule them all."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.openrgb.OpenRGB",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/OpenRGBDevelopers/OpenRGB-Wiki/-/blob/stable/home.md",
    "usage": {
      "tr": {
        "steps": [
          "OpenRGB uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.openrgb.OpenRGB",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.openrgb.OpenRGB",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch OpenRGB from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.openrgb.OpenRGB",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.openrgb.OpenRGB",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "piper",
    "categoryId": "system",
    "subcategoryId": "integration",
    "name": "Piper",
    "icon": "org.freedesktop.Piper",
    "license": "GPL-2.0-or-later",
    "url": "https://github.com/libratbag/piper/",
    "tags": [
      "Sistem Araçları",
      "Paket ve Cihaz Entegrasyonu",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Linux üzerinde oyun farelerini yapılandırmak için açık kaynak araç.",
      "en": "Gaming mouse configuration utility"
    },
    "description": {
      "tr": "Linux üzerinde oyun farelerini yapılandırmak için açık kaynak araç. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Piper is a graphical user interface to configure gaming mice. Configuration options include changing the resolution (DPI) of the mouse, adding and removing profiles, setting LED colors and changing button behaviors. Piper requires libratbag’s ratbagd, the daemon to actually communicate with the mice. Piper is merely a front end to ratbagd, ratbagd must be installed and running when Piper is launched."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.freedesktop.Piper",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/libratbag/piper/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Piper uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.freedesktop.Piper",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.freedesktop.Piper",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Piper from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.freedesktop.Piper",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.freedesktop.Piper",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
