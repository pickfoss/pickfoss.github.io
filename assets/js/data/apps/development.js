window.LP.data.addApps([
  {
    "id": "neovim",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Neovim",
    "icon": "neovim",
    "license": "Apache-2.0",
    "url": "https://neovim.io/",
    "tags": [
      "Terminal",
      "Vim",
      "Lua",
      "LSP"
    ],
    "summary": {
      "tr": "Dahili LSP desteği ve Lua yapılandırmasıyla aşırı genişletilebilir terminal kod editörü.",
      "en": "Hyperextensible Vim-based terminal editor with native LSP support and Lua configuration."
    },
    "description": {
      "tr": "Neovim, Vim'in hızlı klavye odaklı düzenleme modelini modern asenkron eklenti mimarisi, Tree-sitter ve dil sunucusu protokolü (LSP) ile birleştirir.",
      "en": "Neovim modernizes Vim with built-in LSP client support, Tree-sitter syntax parsing, and fast Lua scripting."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install neovim",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install neovim",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.neovim.nvim",
        "hint": "flatpak"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://neovim.io/doc/",
    "usage": {
      "tr": {
        "steps": [
          "Uçbirimde `nvim dosya.txt` ile açın; ilk kez kullanıyorsanız `:Tutor` yazıp Enter'a basın.",
          "`i` tuşuyla yazma (Insert) moduna geçin, `Esc` ile Normal moda dönün.",
          "Normal modda `:w` ile kaydedin, `:q` ile çıkın (`:wq` ikisini birden yapar)."
        ],
        "tips": [
          {
            "cmd": "nvim +Tutor",
            "desc": "Etkileşimli Neovim öğrenme dersini başlatır"
          },
          {
            "cmd": "nvim .",
            "desc": "Mevcut klasörü dosya gezginiyle açar"
          },
          {
            "cmd": "nvim -d a.txt b.txt",
            "desc": "İki dosyayı yan yana fark (diff) modunda açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a file with `nvim file.txt`, or run `:Tutor` for an interactive guide.",
          "Press `i` to enter Insert mode, and `Esc` to return to Normal mode.",
          "In Normal mode, type `:w` to save and `:q` to quit (`:wq` does both)."
        ],
        "tips": [
          {
            "cmd": "nvim +Tutor",
            "desc": "Launch the built-in interactive Neovim tutorial"
          },
          {
            "cmd": "nvim .",
            "desc": "Open the current directory in the file explorer"
          },
          {
            "cmd": "nvim -d a.txt b.txt",
            "desc": "Compare two files side-by-side in diff mode"
          }
        ]
      }
    }
  },
  {
    "id": "vscodium",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "VSCodium",
    "icon": "vscodium",
    "license": "MIT",
    "url": "https://vscodium.com/",
    "tags": [
      "IDE",
      "Telemetry-Free",
      "Open Source"
    ],
    "summary": {
      "tr": "Visual Studio Code'un telemetri içermeyen, tamamen topluluk derlemeli özgür sürümü.",
      "en": "Community-driven, telemetry-free open-source binary build of Visual Studio Code."
    },
    "description": {
      "tr": "VSCodium, VS Code kaynak kodundan derlenerek Microsoft marka ve izleme bileşenlerinden arındırılmış, Open VSX eklenti mağazasını kullanan güçlü bir kod editörüdür.",
      "en": "VSCodium provides the full VS Code editing experience compiled purely from open-source code without telemetry or proprietary licensing."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Resmi APT deposunda yoktur; Flatpak veya vscodium.com .deb paketi:\nflatpak install flathub com.vscodium.codium",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# vscodium.com APT deposu veya Flatpak ile kurun:\nflatpak install flathub com.vscodium.codium",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub com.vscodium.codium",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.vscodium.codium",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/VSCodium/vscodium/blob/master/DOCS.md",
    "usage": {
      "tr": {
        "steps": [
          "VSCodium'u açın ve File > Open Folder ile proje klasörünüzü seçin.",
          "Sol kenar çubuğundaki Eklentiler (Ctrl+Shift+X) sekmesinden dil eklentilerini kurun.",
          "Dahili terminali (`Ctrl + ``) açarak kodu doğrudan editör içinden çalıştırın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + P",
            "desc": "Tüm komutlara ulaşmak için Komut Paletini açar"
          },
          {
            "cmd": "Ctrl + P",
            "desc": "Projedeki herhangi bir dosyaya adıyla anında atlar"
          },
          {
            "cmd": "Ctrl + `",
            "desc": "Alt kısımdaki dahili terminali açar veya gizler"
          }
        ]
      },
      "en": {
        "steps": [
          "Open VSCodium and load your project with File > Open Folder.",
          "Install language extensions from the Open VSX Extensions panel (Ctrl+Shift+X).",
          "Open the integrated terminal (`Ctrl + ``) to build and run code."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + P",
            "desc": "Open the Command Palette"
          },
          {
            "cmd": "Ctrl + P",
            "desc": "Quick-open any file in the workspace by name"
          },
          {
            "cmd": "Ctrl + `",
            "desc": "Toggle the integrated terminal panel"
          }
        ]
      }
    }
  },
  {
    "id": "zed",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Zed",
    "icon": "zedindustries",
    "license": "GPL-3.0",
    "url": "https://zed.dev/",
    "tags": [
      "Rust",
      "GPU",
      "Editor"
    ],
    "summary": {
      "tr": "Rust ile yazılmış, GPU hızlandırmalı çok hızlı ve modern açık kaynak kod editörü.",
      "en": "High-performance, GPU-accelerated open-source code editor written in Rust."
    },
    "description": {
      "tr": "Zed, düşük gecikmeli metin işleme, dahili LSP, Git entegrasyonu ve gerçek zamanlı ortak kodlama özellikleriyle modern bir geliştirme deneyimi sunar.",
      "en": "Zed renders code on the GPU for instant responsiveness, featuring built-in LSP, Vim mode, and real-time collaboration."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Resmi APT deposunda yoktur; resmi kurulum betiği veya Flatpak:\ncurl -f https://zed.dev/install.sh | sh",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# Resmi kurulum betiği veya Flatpak:\ncurl -f https://zed.dev/install.sh | sh",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub dev.zed.Zed",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.zed.Zed",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://zed.dev/docs",
    "usage": {
      "tr": {
        "steps": [
          "Zed'i başlatın ve `Ctrl+O` ile proje klasörünüzü açın.",
          "Dil sunucuları (LSP) otomatik algılanır; anında tamamlama ve hata denetimi alırsınız.",
          "Ayarlar (`Ctrl+,`) üzerinden Vim modu veya tema tercihinizi etkinleştirin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + P",
            "desc": "Komut paletini açarak tüm eylemlere erişir"
          },
          {
            "cmd": "Ctrl + P",
            "desc": "Proje dosyaları arasında anında geçiş yapar"
          },
          {
            "cmd": "Ctrl + J",
            "desc": "Alt paneldeki dahili terminali açar/kapatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Zed and open your project folder with `Ctrl+O`.",
          "Language servers (LSP) start automatically for autocomplete and diagnostics.",
          "Open Settings (`Ctrl+,`) to customize themes, fonts, or Vim mode."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + P",
            "desc": "Open the Command Palette"
          },
          {
            "cmd": "Ctrl + P",
            "desc": "Fuzzy-find and open any project file"
          },
          {
            "cmd": "Ctrl + J",
            "desc": "Toggle the integrated terminal dock"
          }
        ]
      }
    }
  },
  {
    "id": "build-essential",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "GCC & Build Essential",
    "license": "GPL-3.0",
    "url": "https://gcc.gnu.org/",
    "tags": [
      "Compiler",
      "C/C++",
      "Make"
    ],
    "summary": {
      "tr": "C, C++ ve kaynak koddan yazılım derlemek için temel GNU derleyici ve make araç paketi.",
      "en": "Essential GNU C/C++ compilers, make, and headers required to build software from source."
    },
    "description": {
      "tr": "build-essential meta paketi; GCC, G++, make ve temel geliştirme kütüphanelerini tek komutla kurarak Linux üzerinde yazılım derleme ortamını hazırlar.",
      "en": "Installs the GNU Compiler Collection (GCC/G++), make, and standard C libraries needed for compiling native Linux software."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install build-essential",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gcc gcc-c++ make",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "usage": {
      "tr": {
        "steps": [
          "Bir C veya C++ kaynak dosyası (`merhaba.c`) oluşturun.",
          "`gcc` veya `g++` komutuyla kaynak kodu çalıştırılabilir ikili dosyaya derleyin.",
          "Büyük projelerde `make` komutuyla Makefile adımlarını otomatikleştirin."
        ],
        "tips": [
          {
            "cmd": "gcc -Wall -O2 main.c -o app",
            "desc": "C kodunu uyarılar açık ve optimize şekilde derler"
          },
          {
            "cmd": "g++ -std=c++20 main.cpp -o app",
            "desc": "C++20 standardıyla kaynak kodu derler"
          },
          {
            "cmd": "make -j$(nproc)",
            "desc": "Tüm CPU çekirdeklerini kullanarak hızlı derleme yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Write a C or C++ source file (e.g., `main.c`).",
          "Compile it into a native executable using `gcc` or `g++`.",
          "Automate multi-file builds using `make` and a `Makefile`."
        ],
        "tips": [
          {
            "cmd": "gcc -Wall -O2 main.c -o app",
            "desc": "Compile C source with warnings and optimizations"
          },
          {
            "cmd": "g++ -std=c++20 main.cpp -o app",
            "desc": "Compile C++ source targeting C++20"
          },
          {
            "cmd": "make -j$(nproc)",
            "desc": "Build a Makefile project using all CPU cores"
          }
        ]
      }
    }
  },
  {
    "id": "git",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Git",
    "icon": "git",
    "license": "GPL-2.0",
    "url": "https://git-scm.com/",
    "tags": [
      "VCS",
      "CLI",
      "Branches"
    ],
    "summary": {
      "tr": "Kaynak kod geçmişini ve ekip çalışmasını yönetmek için endüstri standardı sürüm kontrol sistemi.",
      "en": "Industry-standard distributed version control system for tracking source code history."
    },
    "description": {
      "tr": "Git, küçük projelerden Linux çekirdeği gibi devasa kod tabanlarına kadar her ölçekte hızlı dallanma (branching), birleştirme ve sürüm takibi sağlar.",
      "en": "Git tracks code changes across distributed repositories with fast branching, merging, and cryptographic commit integrity."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install git",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install git",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://git-scm.com/doc",
    "usage": {
      "tr": {
        "steps": [
          "İlk kurulumda `git config --global` ile adınızı ve e-postanızı tanımlayın.",
          "Bir proje klasöründe `git init` başlatın veya `git clone` ile depo indirin.",
          "Değişiklikleri `git add`, `git commit -m` ve `git push` ile kaydedip paylaşın."
        ],
        "tips": [
          {
            "cmd": "git status",
            "desc": "Değiştirilen ve sahnelenen dosyaların durumunu gösterir"
          },
          {
            "cmd": "git log --oneline --graph",
            "desc": "Commit geçmişini kompakt ağaç görünümünde listeler"
          },
          {
            "cmd": "git switch -c yeni-dal",
            "desc": "Yeni bir geliştirme dalı oluşturup ona geçer"
          }
        ]
      },
      "en": {
        "steps": [
          "Set your name and email once using `git config --global`.",
          "Initialize a repo with `git init` or clone an existing one with `git clone`.",
          "Stage, commit, and push changes with `git add`, `git commit`, and `git push`."
        ],
        "tips": [
          {
            "cmd": "git status",
            "desc": "Check modified, staged, and untracked files"
          },
          {
            "cmd": "git log --oneline --graph",
            "desc": "View compact commit history with branch graph"
          },
          {
            "cmd": "git switch -c feature",
            "desc": "Create and switch to a new branch"
          }
        ]
      }
    }
  },
  {
    "id": "lazygit",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Lazygit",
    "license": "MIT",
    "url": "https://github.com/jesseduffield/lazygit",
    "tags": [
      "Git",
      "TUI",
      "Terminal"
    ],
    "summary": {
      "tr": "Satır bazlı sahneleme, rebase ve dal yönetimini kolaylaştıran hızlı terminal Git arayüzü.",
      "en": "Fast terminal UI for Git that simplifies staging hunks, rebasing, and branch switching."
    },
    "description": {
      "tr": "Lazygit, karmaşık Git komutlarını ezberlemeye gerek bırakmadan klavye kısayollarıyla commit geçmişini inceleme, çakışma çözme ve etkileşimli rebase yapmayı sağlar.",
      "en": "Lazygit gives Git an intuitive keyboard-driven terminal UI for staging individual lines, resolving conflicts, and interactive rebasing."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Debian/Pardus kararlı deposunda yoksa GitHub Releases ikilisi:\n# https://github.com/jesseduffield/lazygit/releases",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# Ubuntu 25.10+ veya GitHub Releases ikilisi:\n# https://github.com/jesseduffield/lazygit/releases",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf copr enable atim/lazygit && sudo dnf install lazygit",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "usage": {
      "tr": {
        "steps": [
          "Herhangi bir Git deposunun içinde `lazygit` komutunu çalıştırın.",
          "Paneller arasında `Tab` veya ok tuşlarıyla gezin; `Space` ile dosya sahneleyin.",
          "`c` tuşuyla commit mesajı yazın, `P` ile uzak depoya gönderin (push)."
        ],
        "tips": [
          {
            "cmd": "lazygit",
            "desc": "Bulunduğunuz Git deposu için etkileşimli TUI başlatır"
          },
          {
            "cmd": "Space / a",
            "desc": "Seçili dosyayı veya tüm değişiklikleri sahneler (stage)"
          },
          {
            "cmd": "?",
            "desc": "Tüm klavye kısayollarını gösteren yardım menüsünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `lazygit` inside any Git repository directory.",
          "Move between panes with `Tab` or arrows, and press `Space` to stage files.",
          "Press `c` to commit changes and `P` to push to your remote."
        ],
        "tips": [
          {
            "cmd": "lazygit",
            "desc": "Launch the interactive Git TUI in the current repo"
          },
          {
            "cmd": "Space / a",
            "desc": "Stage the selected file or all modified files"
          },
          {
            "cmd": "?",
            "desc": "Open the full keyboard shortcuts help overlay"
          }
        ]
      }
    }
  },
  {
    "id": "meld",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Meld",
    "license": "GPL-2.0+",
    "url": "https://meldmerge.org/",
    "tags": [
      "Diff",
      "Merge",
      "GUI"
    ],
    "summary": {
      "tr": "Dosyaları, klasörleri ve Git çakışmalarını yan yana karşılaştıran görsel fark aracı.",
      "en": "Visual diff and merge tool for comparing files, directories, and version-controlled projects."
    },
    "description": {
      "tr": "Meld, iki veya üç dosya arasındaki satır farklarını renkli biçimde göstererek doğrudan arayüz üzerinden düzenleme ve birleştirme (merge) yapmanızı sağlar.",
      "en": "Meld provides two- and three-way comparison for files, directories, and Git conflicts with live inline editing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install meld",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install meld",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.meld",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://meldmerge.org/help/",
    "usage": {
      "tr": {
        "steps": [
          "Meld'i açın ve Dosya Karşılaştırma veya Dizin Karşılaştırma seçeneğini seçin.",
          "Karşılaştırmak istediğiniz iki (veya üç) dosyayı seçip Compare'e basın.",
          "Farklı satırların yanındaki ok simgelerine tıklayarak değişiklikleri aktarın."
        ],
        "tips": [
          {
            "cmd": "Alt + Yukarı/Aşağı",
            "desc": "Dosyadaki bir önceki veya sonraki fark bloğuna atlar"
          },
          {
            "cmd": "meld a.txt b.txt",
            "desc": "Uçbirimden iki dosyayı doğrudan görsel karşılaştırır"
          },
          {
            "cmd": "git mergetool -t meld",
            "desc": "Git birleştirme çakışmalarını Meld ile çözer"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Meld and select File Comparison or Directory Comparison.",
          "Pick two (or three) files and click Compare.",
          "Use the inline arrows between panes to merge changes either way."
        ],
        "tips": [
          {
            "cmd": "Alt + Up/Down",
            "desc": "Jump to the previous or next diff chunk"
          },
          {
            "cmd": "meld a.txt b.txt",
            "desc": "Compare two files directly from the terminal"
          },
          {
            "cmd": "git mergetool -t meld",
            "desc": "Resolve Git merge conflicts visually with Meld"
          }
        ]
      }
    }
  },
  {
    "id": "bruno",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "Bruno",
    "icon": "bruno",
    "license": "MIT",
    "url": "https://www.usebruno.com/",
    "tags": [
      "API",
      "REST",
      "Git-Friendly"
    ],
    "summary": {
      "tr": "Koleksiyonları doğrudan Git uyumlu düz metin dosyası olarak saklayan çevrimdışı API istemcisi.",
      "en": "Fast, offline-first open-source API client storing collections as plain text files in Git."
    },
    "description": {
      "tr": "Bruno, bulut hesabı zorunluluğu olmadan REST ve GraphQL API isteklerini test etmenizi ve koleksiyonlarınızı doğrudan proje klasörünüzde saklamanızı sağlar.",
      "en": "Bruno tests REST and GraphQL APIs completely offline, saving collections as human-readable Bru files right inside your Git repository."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Resmi APT deposunda yoktur; Flatpak ile kurun:\nflatpak install flathub com.usebruno.Bruno",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# Resmi .deb veya Flatpak ile kurun:\nflatpak install flathub com.usebruno.Bruno",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub com.usebruno.Bruno",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.usebruno.Bruno",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.usebruno.com/",
    "usage": {
      "tr": {
        "steps": [
          "Create Collection diyerek API test koleksiyonunuzu proje klasörünüzde oluşturun.",
          "New Request ile GET/POST isteği ekleyin ve uç nokta URL'sini yazın.",
          "Send (`Ctrl+Enter`) ile yanıtı görün; koleksiyon dosyalarını doğrudan Git'e ekleyin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Enter",
            "desc": "Aktif API isteğini gönderir"
          },
          {
            "cmd": "Environments",
            "desc": "Local, Staging ve Production taban URL'lerini değişkenle yönetin"
          },
          {
            "cmd": ".bru Dosyaları",
            "desc": "Tüm istekler düz metin olarak kaydedilir, Git diff okunaklıdır"
          }
        ]
      },
      "en": {
        "steps": [
          "Click Create Collection and store it inside your local project folder.",
          "Add a New Request (GET, POST, etc.) with headers or JSON body.",
          "Press `Ctrl+Enter` to send and inspect the response; commit `.bru` files to Git."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Enter",
            "desc": "Send the active API request"
          },
          {
            "cmd": "Environments",
            "desc": "Switch base URLs and tokens cleanly across environments"
          },
          {
            "cmd": ".bru Format",
            "desc": "Plain-text request files designed for clean Git diffs"
          }
        ]
      }
    }
  },
  {
    "id": "dbeaver",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "DBeaver Community",
    "icon": "dbeaver",
    "license": "Apache-2.0",
    "url": "https://dbeaver.io/",
    "tags": [
      "SQL",
      "PostgreSQL",
      "Database"
    ],
    "summary": {
      "tr": "PostgreSQL, MySQL, SQLite ve onlarca veritabanını destekleyen evrensel açık kaynak SQL istemcisi.",
      "en": "Universal open-source SQL database client supporting PostgreSQL, MySQL, SQLite, and more."
    },
    "description": {
      "tr": "DBeaver Community; ER diyagramları, SQL otomatik tamamlama, veri dışa aktarma ve görsel tablo düzenleme araçlarıyla geliştiriciler için kapsamlı bir veritabanı yönetimi sunar.",
      "en": "DBeaver Community delivers ER diagrams, SQL autocomplete, and visual data editing for nearly any relational or analytical database."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Resmi APT deposunda yoktur; Flatpak veya dbeaver.io .deb paketi:\nflatpak install flathub io.dbeaver.DBeaverCommunity",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# dbeaver.io .deb paketi veya Flatpak ile kurun:\nflatpak install flathub io.dbeaver.DBeaverCommunity",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub io.dbeaver.DBeaverCommunity",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.dbeaver.DBeaverCommunity",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://dbeaver.io/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni Bağlantı (Fiş simgesi) ile PostgreSQL, MySQL veya SQLite seçin.",
          "Sunucu, port ve kimlik bilgilerini girip Test Connection ile bağlantıyı doğrulayın.",
          "SQL Düzenleyici'yi açıp sorgularınızı yazın ve `Ctrl+Enter` ile çalıştırın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Enter",
            "desc": "İmlecin bulunduğu SQL sorgusunu çalıştırır"
          },
          {
            "cmd": "Ctrl + Shift + F",
            "desc": "Karmaşık SQL sorgularını otomatik biçimlendirir"
          },
          {
            "cmd": "ER Diyagramı",
            "desc": "Şemaya çift tıklayıp tablolar arası ilişkileri görselleştirin"
          }
        ]
      },
      "en": {
        "steps": [
          "Click New Database Connection and pick PostgreSQL, MySQL, or SQLite.",
          "Enter host and credentials, then click Test Connection.",
          "Open an SQL Editor tab and execute queries with `Ctrl+Enter`."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Enter",
            "desc": "Execute the SQL statement at the cursor"
          },
          {
            "cmd": "Ctrl + Shift + F",
            "desc": "Format the current SQL script cleanly"
          },
          {
            "cmd": "ER Diagram",
            "desc": "Double-click any schema to visualize table relationships"
          }
        ]
      }
    }
  },
  {
    "id": "docker",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "Docker Engine",
    "icon": "docker",
    "license": "Apache-2.0",
    "url": "https://www.docker.com/",
    "tags": [
      "Containers",
      "DevOps",
      "OCI"
    ],
    "summary": {
      "tr": "Uygulamaları yalıtılmış konteynerlerde paketlemek ve her ortamda tutarlı çalıştırmak için platform.",
      "en": "Containerization platform for building, packaging, and running isolated applications reliably."
    },
    "description": {
      "tr": "Docker, geliştirme ve üretim ortamları arasındaki farkları ortadan kaldırarak veritabanlarını, servisleri ve uygulamaları taşınabilir konteynerler içinde çalıştırır.",
      "en": "Docker packages applications and their dependencies into portable OCI containers for consistent execution across environments."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install docker.io",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install moby-engine",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.docker.com/",
    "usage": {
      "tr": {
        "steps": [
          "Servisi başlatın (`sudo systemctl enable --now docker`) ve kullanıcınızı `docker` grubuna ekleyin.",
          "`docker pull` veya `docker run` ile bir imajı indirip konteynerde çalıştırın.",
          "Çoklu servisler için `docker compose up -d` kullanın."
        ],
        "tips": [
          {
            "cmd": "sudo usermod -aG docker $USER",
            "desc": "Docker'ı sudo olmadan çalıştırmak için kullanıcıyı gruba ekler"
          },
          {
            "cmd": "docker ps -a",
            "desc": "Çalışan ve durdurulmuş tüm konteynerleri listeler"
          },
          {
            "cmd": "docker run --rm -it ubuntu bash",
            "desc": "Geçici bir Ubuntu konteynerinde bash kabuğu açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Enable the Docker daemon and add your user to the `docker` group.",
          "Pull and run an image with `docker run`.",
          "Orchestrate multi-container stacks using `docker compose up -d`."
        ],
        "tips": [
          {
            "cmd": "sudo usermod -aG docker $USER",
            "desc": "Allow running docker commands without sudo (re-login required)"
          },
          {
            "cmd": "docker ps -a",
            "desc": "List all running and stopped containers"
          },
          {
            "cmd": "docker run --rm -it ubuntu bash",
            "desc": "Launch an ephemeral interactive Ubuntu container"
          }
        ]
      }
    }
  },
  {
    "id": "podman",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "Podman",
    "icon": "podman",
    "license": "Apache-2.0",
    "url": "https://podman.io/",
    "tags": [
      "Rootless",
      "Containers",
      "OCI"
    ],
    "summary": {
      "tr": "Arka plan servisi gerektirmeyen, root yetkisiz (rootless) ve Docker uyumlu konteyner motoru.",
      "en": "Daemonless, rootless OCI container engine compatible with standard Docker workflows."
    },
    "description": {
      "tr": "Podman, Docker komutlarıyla uyumlu çalışırken kök (root) yetkisine ihtiyaç duymadan güvenli konteynerler ve Kubernetes pod'ları çalıştırmanızı sağlar.",
      "en": "Podman runs OCI containers and pods without a background daemon or root privileges, using familiar Docker-compatible CLI commands."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install podman",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install podman",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.podman.io/",
    "usage": {
      "tr": {
        "steps": [
          "Root yetkisi veya arka plan servisi gerektirmeden doğrudan `podman run` komutunu kullanın.",
          "Mevcut Dockerfile ve OCI imajlarını `podman build` ile derleyin.",
          "Docker alışkanlıklarınız için `alias docker=podman` tanımlayabilirsiniz."
        ],
        "tips": [
          {
            "cmd": "podman run --rm -it alpine sh",
            "desc": "Root yetkisiz hafif bir Alpine konteyneri başlatır"
          },
          {
            "cmd": "podman ps -a",
            "desc": "Kullanıcınıza ait konteynerleri listeler"
          },
          {
            "cmd": "podman system prune",
            "desc": "Kullanılmayan konteyner ve imajları temizler"
          }
        ]
      },
      "en": {
        "steps": [
          "Run containers immediately without a daemon or root privileges using `podman run`.",
          "Build standard Containerfiles/Dockerfiles with `podman build`.",
          "Optionally alias `docker=podman` for seamless CLI compatibility."
        ],
        "tips": [
          {
            "cmd": "podman run --rm -it alpine sh",
            "desc": "Run a rootless interactive Alpine container"
          },
          {
            "cmd": "podman ps -a",
            "desc": "List containers owned by your user"
          },
          {
            "cmd": "podman system prune",
            "desc": "Clean up unused containers and dangling images"
          }
        ]
      }
    }
  },
  {
    "id": "emacs",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "GNU Emacs",
    "icon": "gnuemacs",
    "license": "GPL-3.0",
    "url": "https://www.gnu.org/software/emacs/",
    "tags": [
      "Metin düzenleyici",
      "Lisp",
      "Genişletilebilir"
    ],
    "summary": {
      "tr": "Kendi Lisp ortamıyla genişletilebilen, köklü ve çok yönlü metin düzenleyici.",
      "en": "The long-standing, extensible text editor built around its own Lisp environment."
    },
    "description": {
      "tr": "GNU Emacs yalnızca bir metin düzenleyicisi değil, Emacs Lisp ile genişletilebilen bir çalışma ortamıdır. Kod yazma, Org moduyla not tutma, sürüm kontrolü ve uçbirim işlerini aynı çatı altında yürütür; paket deposuyla yeni yetenekler eklenebilir.",
      "en": "GNU Emacs is more than a text editor: it is a work environment extensible with Emacs Lisp. Writing code, taking notes in Org mode, version control, and terminal work all happen under one roof, and its package archive adds further capabilities."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install emacs",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install emacs",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnu.emacs",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.gnu.org/software/emacs/manual/html_node/emacs/index.html",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Türkçe kılavuz için Ctrl+h t tuşlarına basın.",
          "Dosya açmak için Ctrl+x ardından Ctrl+f kullanın.",
          "Ayarlarınızı ~/.emacs.d/init.el dosyasına yazın.",
          "Paketleri M+x package-install komutuyla kurun."
        ],
        "tips": [
          {
            "cmd": "Ctrl + x, Ctrl + s",
            "desc": "Geçerli dosyayı kaydeder"
          },
          {
            "cmd": "Ctrl + g",
            "desc": "Yarım kalan komutu iptal eder"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and press Ctrl+h t for the interactive tutorial.",
          "Open a file with Ctrl+x followed by Ctrl+f.",
          "Put your configuration in ~/.emacs.d/init.el.",
          "Install packages with M+x package-install."
        ],
        "tips": [
          {
            "cmd": "Ctrl + x, Ctrl + s",
            "desc": "Save the current file"
          },
          {
            "cmd": "Ctrl + g",
            "desc": "Cancel a partially typed command"
          }
        ]
      }
    }
  },
  {
    "id": "helix",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Helix",
    "icon": "helix",
    "license": "MPL-2.0",
    "url": "https://helix-editor.com/",
    "tags": [
      "Vim benzeri",
      "Rust",
      "Terminal"
    ],
    "summary": {
      "tr": "Modal tuşlarla çalışan, Rust ile yazılmış ve yerleşik dil sunucusu destekli uçbirim düzenleyicisi.",
      "en": "A Rust-based modal terminal editor with built-in language server support."
    },
    "description": {
      "tr": "Helix, modal düzenlemeyi modern bir mimariyle birleştirir. Yerleşik dil sunucusu (LSP) desteği, çoklu imleçler ve açıklamalı tuş ipuçlarıyla öne çıkar; Rust ile yazılmıştır ve ayarları TOML dosyasında tutulur.",
      "en": "Helix combines modal editing with a modern architecture. It stands out for built-in language server support, multiple cursors, and on-screen key hints; it is written in Rust and configured through a TOML file."
    },
    "install": [
      {
        "label": "Fedora",
        "cmd": "sudo dnf install helix",
        "hint": "dnf"
      },
      {
        "label": "Snap",
        "cmd": "sudo snap install helix --classic",
        "hint": "snap"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.helix_editor.Helix",
        "hint": "flatpak"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.helix-editor.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uçbirimde hx dosya.txt komutuyla bir dosya açın.",
          "i tuşuyla ekleme moduna geçip yazmaya başlayın.",
          "Esc ile normal moda dönüp :w ile kaydedin, :q ile çıkın.",
          "Dil sunucularını ~/.config/helix/languages.toml dosyasından yapılandırın."
        ],
        "tips": [
          {
            "cmd": "i",
            "desc": "Ekleme moduna geçer"
          },
          {
            "cmd": ":wq",
            "desc": "Kaydeder ve çıkar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a file in the terminal with hx file.txt.",
          "Press i to enter insert mode and start typing.",
          "Press Esc to return to normal mode, then :w to save and :q to quit.",
          "Configure language servers in ~/.config/helix/languages.toml."
        ],
        "tips": [
          {
            "cmd": "i",
            "desc": "Enter insert mode"
          },
          {
            "cmd": ":wq",
            "desc": "Save and quit"
          }
        ]
      }
    }
  },
  {
    "id": "gitea",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "Gitea",
    "icon": "gitea",
    "license": "MIT",
    "url": "https://about.gitea.com/",
    "tags": [
      "Git",
      "Self-hosted",
      "Web"
    ],
    "summary": {
      "tr": "Kendi sunucunuzda çalıştırabileceğiniz hafif Git deposu ve iş birliği platformu.",
      "en": "A lightweight self-hosted Git hosting and collaboration platform."
    },
    "description": {
      "tr": "Gitea; Git depoları, sorun takibi, pull request ve CI akışlarını tek bir Go ikilisiyle sunar. Düşük kaynak tüketimi sayesinde ev sunucuları ve küçük ekipler için uygundur; Docker kabı ya da tek ikili olarak kurulabilir.",
      "en": "Gitea delivers Git repositories, issue tracking, pull requests, and CI workflows in a single Go binary. Its low resource footprint suits home servers and small teams, and it can run from Docker or as a standalone binary."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name gitea -p 3000:3000 -p 2222:22 -v gitea-data:/data gitea/gitea:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://docs.gitea.com/",
    "usage": {
      "tr": {
        "steps": [
          "Konteyneri başlatın ve tarayıcıda http://localhost:3000 adresini açın.",
          "İlk kurulum sihirbazında veritabanı ve yönetici hesabını ayarlayın.",
          "Yeni bir depo oluşturup SSH anahtarınızı hesabınıza ekleyin.",
          "Depoyu git remote add komutuyla yerel çalışmanıza bağlayın."
        ],
        "tips": [
          {
            "cmd": "docker logs -f gitea",
            "desc": "Konteyner günlüklerini izler"
          },
          {
            "cmd": "docker exec -u git gitea gitea dump -c /data/gitea/conf/app.ini",
            "desc": "Yedek arşivi oluşturur"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the container and open http://localhost:3000 in a browser.",
          "Complete the setup wizard with a database and administrator account.",
          "Create a repository and add your SSH key to the account.",
          "Connect your local work with git remote add."
        ],
        "tips": [
          {
            "cmd": "docker logs -f gitea",
            "desc": "Follow container logs"
          },
          {
            "cmd": "docker exec -u git gitea gitea dump -c /data/gitea/conf/app.ini",
            "desc": "Create a backup archive"
          }
        ]
      }
    }
  },
  {
    "id": "sqlite-browser",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "DB Browser for SQLite",
    "icon": "sqlite",
    "license": "GPL-3.0",
    "url": "https://sqlitebrowser.org/",
    "tags": [
      "SQLite",
      "Veritabanı",
      "SQL"
    ],
    "summary": {
      "tr": "SQLite veritabanı dosyalarını görsel olarak açıp düzenleyen masaüstü istemcisi.",
      "en": "A desktop client for inspecting and editing SQLite database files visually."
    },
    "description": {
      "tr": "DB Browser for SQLite; tablo yapısını incelemek, veri düzenlemek ve SQL sorguları çalıştırmak için grafik arayüz sunar. CSV içe ve dışa aktarma ile şema değişikliklerini yönetmeyi kolaylaştırır; sunucu gerektirmeyen SQLite dosyalarıyla doğrudan çalışır.",
      "en": "DB Browser for SQLite offers a graphical interface for inspecting schemas, editing data, and running SQL queries. It simplifies CSV import and export and schema changes, working directly with serverless SQLite files."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install sqlitebrowser",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install sqlitebrowser",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.sqlitebrowser.sqlitebrowser",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://sqlitebrowser.org/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açıp Open Database ile bir .sqlite dosyası seçin.",
          "Database Structure sekmesinden tabloları ve sütunları inceleyin.",
          "Browse Data sekmesinde kayıtları filtreleyip düzenleyin.",
          "Değişiklikleri Write Changes düğmesiyle veritabanına yazın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + O",
            "desc": "Veritabanı dosyası açar"
          },
          {
            "cmd": "Execute SQL",
            "desc": "Sorguları çalıştırıp sonuçları tablo olarak gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and pick a .sqlite file with Open Database.",
          "Inspect tables and columns on the Database Structure tab.",
          "Filter and edit records on the Browse Data tab.",
          "Commit your changes with the Write Changes button."
        ],
        "tips": [
          {
            "cmd": "Ctrl + O",
            "desc": "Open a database file"
          },
          {
            "cmd": "Execute SQL",
            "desc": "Run queries and view results as a table"
          }
        ]
      }
    }
  },
  {
    "id": "micro",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Micro",
    "license": "MIT",
    "url": "https://micro-editor.github.io/",
    "tags": [
      "Editör",
      "Terminal",
      "Go"
    ],
    "summary": {
      "tr": "Modern terminal kısayolları ve sözdizimi renklendirmesi sunan sezgisel metin düzenleyici.",
      "en": "A modern, intuitive terminal-based text editor with familiar keybindings and syntax highlighting."
    },
    "description": {
      "tr": "Micro, nano'nun kolaylığı ile terminal editörlerinin gücünü birleştirir; fare desteği, çoklu imleç, eklenti sistemi ve yaygın masaüstü kısayollarıyla yeni başlayanlar için idealdir.",
      "en": "Micro blends nano's simplicity with advanced terminal editor features: mouse support, multiple cursors, a plugin system, and familiar desktop shortcuts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install micro",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install micro",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://micro-editor.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `micro` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "micro dosya.txt",
            "desc": "Dosyayı düzenlemek üzere açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `micro` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "micro dosya.txt",
            "desc": "Open a file for editing"
          }
        ]
      }
    }
  },
  {
    "id": "geany",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Geany",
    "license": "GPL-2.0",
    "url": "https://www.geany.org/",
    "tags": [
      "Editör",
      "IDE",
      "Hafif"
    ],
    "summary": {
      "tr": "GTK tabanlı, hızlı ve hafif entegre geliştirme ortamı.",
      "en": "A fast and lightweight GTK-based integrated development environment."
    },
    "description": {
      "tr": "Geany, çok sayıda dil için sözdizimi renklendirme, otomatik tamamlama, proje yönetimi ve derleme/çalıştırma düğmeleri sunar. GTK eklentileriyle genişletilebilir ve düşük kaynak kullanır.",
      "en": "Geany offers syntax highlighting for many languages, autocompletion, project management, and build/run buttons. It is extensible through GTK plugins and stays lightweight."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install geany",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install geany",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.geany.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `geany` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "geany",
            "desc": "Geany uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `geany` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "geany",
            "desc": "Launch Geany from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "kate",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Kate",
    "license": "LGPL-2.0",
    "url": "https://apps.kde.org/kate/",
    "tags": [
      "Editör",
      "KDE",
      "Sekmeler"
    ],
    "summary": {
      "tr": "KDE'nin güçlü, çok sekmeli ve oturum hatırlayan gelişmiş metin düzenleyicisi.",
      "en": "KDE's advanced multi-document text editor with sessions, LSP support, and a built-in terminal."
    },
    "description": {
      "tr": "Kate sekmeler, bölünmüş görünüm, dil sunucusu (LSP) desteği, gömülü terminal ve proje eklentileriyle tam bir geliştirme ortamına yaklaşır. Oturumları hatırlayarak yarım kalan işleri kaldığınız yerden sürdürmenizi sağlar.",
      "en": "Kate approaches a full IDE with tabs, split views, language server (LSP) support, a built-in terminal, and project plugins. It restores sessions so unfinished work resumes where you left off."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kate",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kate",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/kate/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `kate` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "kate",
            "desc": "Kate uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `kate` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "kate",
            "desc": "Launch Kate from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "bluefish",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Bluefish",
    "license": "GPL-2.0",
    "url": "https://bluefish.openoffice.nl/",
    "tags": [
      "Web",
      "Editör",
      "Kod"
    ],
    "summary": {
      "tr": "Web geliştirme ve betik yazımına odaklanan hafif, çok dilli kod düzenleyici.",
      "en": "A lightweight code editor focused on web development and scripting with many language modes."
    },
    "description": {
      "tr": "Bluefish; HTML, CSS, PHP, Python, Ruby ve daha birçok dil için sözdizimi renklendirme, etiket tamamlama ve site yayınlama araçları sunar. Özellikle web sayfası düzenlemede hızlıdır.",
      "en": "Bluefish provides syntax highlighting, tag completion, and site publishing tools for HTML, CSS, PHP, Python, Ruby, and more. It is especially quick for editing web pages."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install bluefish",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install bluefish",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://bluefish.openoffice.nl/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `bluefish` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "bluefish",
            "desc": "Bluefish uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `bluefish` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "bluefish",
            "desc": "Launch Bluefish from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "rustup",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Rustup",
    "license": "MIT",
    "url": "https://rustup.rs/",
    "tags": [
      "Rust",
      "Derleyici",
      "Araç zinciri"
    ],
    "summary": {
      "tr": "Rust derleyicisi ve araç zincirini kurup yöneten resmi yükleyici.",
      "en": "The official installer and toolchain manager for the Rust programming language."
    },
    "description": {
      "tr": "Rustup, rustc, Cargo ve rustfmt gibi bileşenleri tek komutla kurar; kararlı, beta ve nightly kanalları arasında geçiş yapmanızı ve proje bazlı araç zinciri belirtmenizi sağlar.",
      "en": "Rustup installs rustc, Cargo, and components like rustfmt in one command, and lets you switch between stable, beta, and nightly channels or pin per-project toolchains."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://rustup.rs/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `rustup` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "rustup update",
            "desc": "Araç zincirini günceller"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `rustup` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "rustup update",
            "desc": "Update the installed toolchain"
          }
        ]
      }
    }
  },
  {
    "id": "cmake",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "CMake",
    "license": "BSD-3-Clause",
    "url": "https://cmake.org/",
    "tags": [
      "Derleme",
      "Yapılandırma",
      "Çapraz platform"
    ],
    "summary": {
      "tr": "C/C++ ve diğer diller için derleme sistemleri üreten çapraz platform yapılandırma aracı.",
      "en": "A cross-platform build system generator used to configure and build C/C++ and other projects."
    },
    "description": {
      "tr": "CMake, CMakeLists.txt dosyasındaki tanımlardan Makefile, Ninja veya IDE projeleri üretir. Kitaplık bağımlılıklarını bulur, platform farklarını soyutlar ve büyük projeleri tekrarlanabilir biçimde derlemeyi kolaylaştırır.",
      "en": "CMake generates Makefiles, Ninja build files, or IDE projects from CMakeLists.txt definitions. It discovers library dependencies, abstracts platform differences, and makes large builds reproducible."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cmake",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install cmake",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://cmake.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `cmake` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cmake -B build -S .",
            "desc": "Derlemeyi build dizininde yapılandırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `cmake` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "cmake -B build -S .",
            "desc": "Configure the build into a build directory"
          }
        ]
      }
    }
  },
  {
    "id": "git-delta",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Delta",
    "license": "MIT",
    "url": "https://github.com/dandavison/delta",
    "tags": [
      "Git",
      "Diff",
      "Renk"
    ],
    "summary": {
      "tr": "Git farklarını sözdizimi renklendirmesiyle okunaklı biçimde gösteren yardımcı.",
      "en": "A syntax-highlighting pager for git diffs that makes code changes much easier to read."
    },
    "description": {
      "tr": "Delta, git diff, git log ve blame çıktılarını yan yana satır numaraları ve renklendirilmiş kod bloklarıyla gösterir. .gitconfig içindeki core.pager ayarıyla tüm depolarda etkinleştirilebilir.",
      "en": "Delta displays git diff, log, and blame output with side-by-side line numbers and highlighted code blocks. It can be enabled across repositories via the core.pager setting in .gitconfig."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install git-delta",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install git-delta",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/dandavison/delta",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `delta` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "git config --global core.pager delta",
            "desc": "Delta'yı tüm Git komutlarında varsayılan yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `delta` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "git config --global core.pager delta",
            "desc": "Make Delta the default pager for all Git commands"
          }
        ]
      }
    }
  },
  {
    "id": "clang",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Clang",
    "license": "Apache-2.0",
    "url": "https://clang.llvm.org/",
    "tags": [
      "C",
      "C++",
      "LLVM"
    ],
    "summary": {
      "tr": "LLVM altyapılı, hızlı ve anlaşılır tanılama mesajları sunan C/C++ derleyicisi.",
      "en": "An LLVM-based compiler for C/C++ with fast compilation and clear diagnostics."
    },
    "description": {
      "tr": "Clang, GCC ile uyumlu komut seçenekleri sunar ve daha okunaklı hata mesajları, statik analiz araçları (clang-tidy) ve araç zinciri bileşenleriyle gelir. Çapraz derleme ve modern C++ standartlarında güçlüdür.",
      "en": "Clang supports GCC-compatible flags while offering clearer error messages, static analysis tooling (clang-tidy), and a modular toolchain. It is strong for cross-compilation and modern C++ standards."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install clang",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install clang",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://clang.llvm.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `clang` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "clang --version",
            "desc": "Kurulu Clang sürümünü gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `clang` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "clang --version",
            "desc": "Show the installed Clang version"
          }
        ]
      }
    }
  },
  {
    "id": "gitg",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "gitg",
    "license": "GPL-2.0",
    "url": "https://wiki.gnome.org/Apps/Gitg",
    "tags": [
      "Git",
      "GNOME",
      "Geçmiş"
    ],
    "summary": {
      "tr": "Git depolarını geçmiş grafiği ve dosya farklarıyla incelemek için GNOME istemcisi.",
      "en": "A GNOME client for browsing Git repositories with history graphs and diffs."
    },
    "description": {
      "tr": "gitg, commit geçmişini dallar arası grafik olarak gösterir; dosya değişikliklerini satır satır inceler ve basit commit işlemleri yapmanızı sağlar. Komut satırına geçmeden depo geçmişini anlamak için pratiktir.",
      "en": "gitg renders commit history as a branch graph, lets you inspect file changes line by line, and supports basic commits. It is handy for understanding repository history without switching to the terminal."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gitg",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gitg",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Gitg",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gitg` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gitg",
            "desc": "gitg uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `gitg` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gitg",
            "desc": "Launch gitg from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "podman-desktop",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "Podman Desktop",
    "license": "Apache-2.0",
    "url": "https://podman-desktop.io/",
    "tags": [
      "Konteyner",
      "Podman",
      "Kubernetes"
    ],
    "summary": {
      "tr": "Konteynerleri, imajları ve Kubernetes kaynaklarını yönetmek için grafik arayüz.",
      "en": "A graphical application for managing containers, images, volumes, and Kubernetes resources."
    },
    "description": {
      "tr": "Podman Desktop, Podman motorunu grafik arayüzden kullanmanızı sağlar; konteyner oluşturma, imaj derleme, günlük izleme ve Kubernetes kümelerine bağlanma gibi işleri tek pencerede toplar.",
      "en": "Podman Desktop exposes the Podman engine through a graphical interface for creating containers, building images, viewing logs, and connecting to Kubernetes clusters."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.podman_desktop.PodmanDesktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://podman-desktop.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `podman-desktop` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "podman-desktop",
            "desc": "Podman Desktop uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `podman-desktop` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "podman-desktop",
            "desc": "Launch Podman Desktop from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "beekeeper-studio",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "Beekeeper Studio",
    "license": "GPL-3.0",
    "url": "https://www.beekeeperstudio.io/",
    "tags": [
      "SQL",
      "Veritabanı",
      "Arayüz"
    ],
    "summary": {
      "tr": "PostgreSQL, MySQL, SQLite ve diğer veritabanlarına bağlanan modern SQL istemcisi.",
      "en": "A modern, cross-platform SQL client for PostgreSQL, MySQL, SQLite, SQL Server, and more."
    },
    "description": {
      "tr": "Beekeeper Studio, sekmeli tablo düzenleyici, SQL sorgu çalıştırıcı ve şema tarayıcısıyla veritabanı yönetimini kolaylaştırır. Açık kaynak topluluk sürümü ücretsizdir ve birçok veritabanı türünü destekler.",
      "en": "Beekeeper Studio simplifies database work with a tabbed table editor, SQL query runner, and schema browser. The open-source community edition is free and supports many database engines."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.beekeeperstudio.BeekeeperStudio",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.beekeeperstudio.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `beekeeper-studio` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "beekeeper-studio",
            "desc": "Beekeeper Studio uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `beekeeper-studio` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "beekeeper-studio",
            "desc": "Launch Beekeeper Studio from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "k9s",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "k9s",
    "license": "Apache-2.0",
    "url": "https://k9scli.io/",
    "tags": [
      "Kubernetes",
      "TUI",
      "Operasyon"
    ],
    "summary": {
      "tr": "Kubernetes kümelerini uçbirimden gerçek zamanlı izleyip yönetmek için TUI aracı.",
      "en": "A terminal UI to interact with and observe Kubernetes clusters in real time."
    },
    "description": {
      "tr": "k9s, pod, deployment ve servisleri sürekli güncellenen bir terminal arayüzünde listeler; günlük izleme, kabuk açma ve kaynak silme gibi işlemleri kısayollarla yapmanızı sağlar. Çoklu küme bağlamları arasında hızla geçilir.",
      "en": "k9s lists pods, deployments, and services in a live terminal UI with shortcuts for logs, shells, and resource deletion. You can switch quickly between multiple cluster contexts."
    },
    "install": [
      {
        "label": "İkili dosya indirme",
        "cmd": "curl -LO https://github.com/derailed/k9s/releases/latest/download/k9s_linux_amd64.tar.gz && tar -xzf k9s_linux_amd64.tar.gz k9s && sudo install k9s /usr/local/bin/k9s && rm k9s k9s_linux_amd64.tar.gz",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://k9scli.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `k9s` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "k9s",
            "desc": "Küme arayüzünü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `k9s` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "k9s",
            "desc": "Start the cluster interface"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "lapce",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Lapce",
    "license": "Apache-2.0",
    "url": "https://lapce.dev/",
    "tags": [
      "Editör",
      "Rust",
      "Hızlı"
    ],
    "summary": {
      "tr": "Rust ile yazılmış, yerel hızda çalışan ve eklentilerle genişleyen modern kod düzenleyici.",
      "en": "A modern code editor written in Rust that runs at native speed and extends through plugins."
    },
    "description": {
      "tr": "Lapce, uzak geliştirme desteği, LSP tabanlı zekâ ve Vim tarzı tuş bağlarıyla gelir. Düşük kaynak kullanımıyla büyük projelerde akıcı bir düzenleme deneyimi sunar.",
      "en": "Lapce offers remote development support, LSP-powered intelligence, and Vim-style key bindings. It provides a smooth editing experience on large projects with low resource use."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.lapce.Lapce",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://lapce.dev/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve gerekirse eklenti mağazasından dil desteği kurun.",
          "Proje klasörünü açıp komut paletiyle dosyalar arasında hızlıca geçiş yapın."
        ],
        "tips": [
          {
            "cmd": "lapce .",
            "desc": "Geçerli klasörü Lapce'de açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and install language support from the plugin marketplace if needed.",
          "Open a project folder and use the command palette to jump between files."
        ],
        "tips": [
          {
            "cmd": "lapce .",
            "desc": "Opens the current folder in Lapce"
          }
        ]
      }
    }
  },
  {
    "id": "cudatext",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "CudaText",
    "license": "MPL-2.0",
    "url": "https://cudatext.github.io/",
    "tags": [
      "Editör",
      "Pascal",
      "Hafif"
    ],
    "summary": {
      "tr": "Çok sayıda dili destekleyen, hızlı ve hafif, sekmeli kod düzenleyici.",
      "en": "A fast, lightweight tabbed code editor with support for many languages."
    },
    "description": {
      "tr": "CudaText, büyük dosyaları hızla açabilen yerel bir düzenleyicidir. Sözdizimi renklendirme, kod katlama, çoklu imleç ve eklenti desteğiyle gelir; Qt tabanlı arayüzü düşük kaynak kullanır.",
      "en": "CudaText is a native editor that opens large files quickly. It includes syntax highlighting, code folding, multiple cursors, and plugin support, with a Qt-based interface that uses low resources."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.cudatext.CudaText",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://cudatext.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve eklenti yöneticisinden ihtiyaç duyduğunuz dil paketlerini ekleyin.",
          "Ayarlar menüsünden yazı tipi, renk şeması ve kısayolleri düzenleyin."
        ],
        "tips": [
          {
            "cmd": "cudatext dosya.py",
            "desc": "Dosyayı düzenleyicide açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add the language packages you need from the plugin manager.",
          "Adjust fonts, colour schemes, and shortcuts from the settings menu."
        ],
        "tips": [
          {
            "cmd": "cudatext file.py",
            "desc": "Opens the file in the editor"
          }
        ]
      }
    }
  },
  {
    "id": "gedit",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Gedit",
    "license": "GPL-2.0",
    "url": "https://wiki.gnome.org/Apps/Gedit",
    "tags": [
      "Editör",
      "GTK",
      "GNOME"
    ],
    "summary": {
      "tr": "GNOME masaüstünün sade, çok sekmeli ve eklentilerle genişleyen metin düzenleyicisi.",
      "en": "The GNOME desktop's simple, tabbed text editor, extensible through plugins."
    },
    "description": {
      "tr": "Gedit, sözdizimi renklendirme, arama-değiştirme ve harici araç eklentileriyle hafif bir geliştirme deneyimi sunar. Her türlü metin ve yapılandırma dosyasını düzenlemek için idealdir.",
      "en": "Gedit offers a light editing experience with syntax highlighting, search and replace, and external-tool plugins. It is ideal for editing any kind of text or configuration file."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gedit",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gedit",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Gedit",
    "usage": {
      "tr": {
        "steps": [
          "Düzenleyiciyi açıp dosyaları sekmeler hâlinde yükleyin.",
          "Tercihler penceresinden sözdizimi renklendirmeyi ve eklentileri etkinleştirin."
        ],
        "tips": [
          {
            "cmd": "gedit dosya.txt",
            "desc": "Dosyayı Gedit içinde açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the editor and load files in tabs.",
          "Enable syntax highlighting and plugins from the preferences window."
        ],
        "tips": [
          {
            "cmd": "gedit file.txt",
            "desc": "Opens the file in Gedit"
          }
        ]
      }
    }
  },
  {
    "id": "lite-xl",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Lite XL",
    "license": "MIT",
    "url": "https://lite-xl.com/",
    "tags": [
      "Editör",
      "C",
      "Minimal"
    ],
    "summary": {
      "tr": "Lua ile yapılandırılan, tek dosya boyutunda hafif ve hızlı bir kod düzenleyici.",
      "en": "A lightweight, fast code editor configured in Lua with a tiny footprint."
    },
    "description": {
      "tr": "Lite XL, basit arayüzü ve anlık açılışıyla öne çıkar. Dahili terminal, çoklu imleç, eklenti sistemi ve Lua tabanlı yapılandırmayla minimal bir geliştirme ortamı sunar.",
      "en": "Lite XL stands out for its simple interface and instant startup. A built-in terminal, multiple cursors, plugin system, and Lua-based configuration provide a minimal development environment."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.lite_xl.LiteXL",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://lite-xl.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın ve `~/.config/lite-xl/init.lua` dosyasıyla arayüzü özelleştirin.",
          "Eklenti deposundan dil desteği ve tema kurarak deneyimi genişletin."
        ],
        "tips": [
          {
            "cmd": "lite-xl proje/",
            "desc": "Proje klasörünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app and customise the interface through `~/.config/lite-xl/init.lua`.",
          "Extend the experience by installing language support and themes from the plugin repository."
        ],
        "tips": [
          {
            "cmd": "lite-xl project/",
            "desc": "Opens the project folder"
          }
        ]
      }
    }
  },
  {
    "id": "pulsar",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Pulsar",
    "license": "MIT",
    "url": "https://pulsar-edit.dev/",
    "tags": [
      "Editör",
      "Eklenti",
      "Electron"
    ],
    "summary": {
      "tr": "Atom'un topluluk tarafından sürdürülen çatalı; hacklenebilir ve eklenti dostu kod düzenleyici.",
      "en": "The community-maintained fork of Atom: a hackable, plugin-friendly code editor."
    },
    "description": {
      "tr": "Pulsar, alışılmış Atom arayüzünü ve zengin paket ekosistemini modern bağımlılıklarla sürdürür. Birden fazla imleç, proje içi arama ve GitHub entegrasyonu gibi özelliklerle gelir.",
      "en": "Pulsar carries forward the familiar Atom interface and rich package ecosystem with modern dependencies. It includes multiple cursors, project-wide search, and GitHub integration."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.pulsar_edit.Pulsar",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://pulsar-edit.dev/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın ve isterseniz ayarlar görünümünden eklenti paketleri kurun.",
          "Proje klasörünü açıp komut paletiyle düzenleme ve arama komutlarına erişin."
        ],
        "tips": [
          {
            "cmd": "pulsar .",
            "desc": "Geçerli klasörü Pulsar'da açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app and install community packages from the settings view if desired.",
          "Open a project folder and use the command palette to access editing and search commands."
        ],
        "tips": [
          {
            "cmd": "pulsar .",
            "desc": "Opens the current folder in Pulsar"
          }
        ]
      }
    }
  },
  {
    "id": "gdb",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "GDB",
    "license": "GPL-3.0",
    "url": "https://www.gnu.org/software/gdb/",
    "tags": [
      "Hata ayıklama",
      "C/C++",
      "CLI"
    ],
    "summary": {
      "tr": "C, C++ ve diğer dillerdeki programları adım adım çalıştırıp hatalarını incelemenizi sağlayan hata ayıklayıcı.",
      "en": "A debugger that lets you step through C, C++, and other programs to inspect bugs."
    },
    "description": {
      "tr": "GDB; kesme noktaları, değişken inceleme, yığın izleri ve çekirdek dökümü analizi sunar. GCC ve Clang ile `-g` seçeneğiyle derlenen programlarda kaynak kodu düzeyinde hata ayıklama yapar.",
      "en": "GDB provides breakpoints, variable inspection, stack traces, and core-dump analysis. It debugs programs built with GCC or Clang using the `-g` flag at source-code level."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gdb",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gdb",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.gnu.org/software/gdb/",
    "usage": {
      "tr": {
        "steps": [
          "Programı hata ayıklama sembolleriyle derleyin: `gcc -g program.c -o program`.",
          "GDB içinde kesme noktası koyup `run`, `next` ve `print` komutlarıyla programı inceleyin."
        ],
        "tips": [
          {
            "cmd": "gdb ./program",
            "desc": "Programı hata ayıklayıcıda açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Compile the program with debug symbols: `gcc -g program.c -o program`.",
          "Inside GDB, set a breakpoint and inspect the program with `run`, `next`, and `print`."
        ],
        "tips": [
          {
            "cmd": "gdb ./program",
            "desc": "Opens the program in the debugger"
          }
        ]
      }
    }
  },
  {
    "id": "valgrind",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Valgrind",
    "license": "GPL-2.0",
    "url": "https://valgrind.org/",
    "tags": [
      "Bellek",
      "Analiz",
      "C/C++"
    ],
    "summary": {
      "tr": "Bellek sızıntılarını, geçersiz erişimleri ve iş parçacığı hatalarını saptayan dinamik analiz aracı.",
      "en": "A dynamic analysis tool that detects memory leaks, invalid accesses, and threading errors."
    },
    "description": {
      "tr": "Valgrind, çalışan programın bellek erişimlerini izleyerek Memcheck, Helgrind ve Callgrind gibi araçlarla hata ve performans profili çıkarır. Derleme gerektirmeden ikili dosyaları analiz edebilir.",
      "en": "Valgrind traces a running program's memory accesses and produces bug reports and performance profiles with tools such as Memcheck, Helgrind, and Callgrind. It can analyse binaries without recompilation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install valgrind",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install valgrind",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://valgrind.org/",
    "usage": {
      "tr": {
        "steps": [
          "Programı hata ayıklama sembolleriyle derlemek analiz çıktısını daha anlaşılır yapar.",
          "Programı Valgrind altında çalıştırıp raporun özetini ve ayrıntılarını inceleyin."
        ],
        "tips": [
          {
            "cmd": "valgrind --leak-check=full ./program",
            "desc": "Bellek sızıntısı denetimi yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Compiling the program with debug symbols makes the analysis output easier to read.",
          "Run the program under Valgrind and review the summary and details of the report."
        ],
        "tips": [
          {
            "cmd": "valgrind --leak-check=full ./program",
            "desc": "Runs a memory leak check"
          }
        ]
      }
    }
  },
  {
    "id": "meson",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Meson",
    "license": "Apache-2.0",
    "url": "https://mesonbuild.com/",
    "tags": [
      "Derleme",
      "Build",
      "Python"
    ],
    "summary": {
      "tr": "Hızlı ve kullanıcı dostu, Ninja ile birlikte çalışan modern derleme sistemi.",
      "en": "A fast, user-friendly modern build system that works alongside Ninja."
    },
    "description": {
      "tr": "Meson, okunabilir bir yapılandırma diliyle çapraz derleme, bağımlılık bulma ve test çalıştırmayı kolaylaştırır. Büyük projelerde CMake'e göre daha sade bir kurulum sunar.",
      "en": "Meson makes cross-compilation, dependency discovery, and running tests easy with a readable configuration language. On large projects it offers a simpler setup than CMake."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install meson",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install meson",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://mesonbuild.com/",
    "usage": {
      "tr": {
        "steps": [
          "Proje klasöründe `meson setup builddir` komutuyla derleme dizini oluşturun.",
          "`meson compile -C builddir` ile derleyin ve `meson test -C builddir` ile testleri çalıştırın."
        ],
        "tips": [
          {
            "cmd": "meson setup builddir",
            "desc": "Derleme dizinini yapılandırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a build directory inside the project with `meson setup builddir`.",
          "Build with `meson compile -C builddir` and run tests with `meson test -C builddir`."
        ],
        "tips": [
          {
            "cmd": "meson setup builddir",
            "desc": "Configures the build directory"
          }
        ]
      }
    }
  },
  {
    "id": "ninja",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Ninja",
    "license": "Apache-2.0",
    "url": "https://ninja-build.org/",
    "tags": [
      "Derleme",
      "Hızlı",
      "CLI"
    ],
    "summary": {
      "tr": "Küçük ama çok hızlı, derleme dosyalarını en kısa sürede işleyen yapı aracı.",
      "en": "A small but very fast build tool that processes build files in minimal time."
    },
    "description": {
      "tr": "Ninja, CMake veya Meson gibi üst düzey araçların ürettiği `build.ninja` dosyasını hızla yürütür. Bağımlılıkları takip ederek yalnızca değişen hedefleri yeniden derler.",
      "en": "Ninja rapidly executes the `build.ninja` file generated by higher-level tools such as CMake or Meson. It tracks dependencies and rebuilds only changed targets."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ninja-build",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ninja-build",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://ninja-build.org/",
    "usage": {
      "tr": {
        "steps": [
          "CMake veya Meson ile `build.ninja` dosyası oluşturun.",
          "Derleme dizinine girip `ninja` komutunu çalıştırın."
        ],
        "tips": [
          {
            "cmd": "ninja -C builddir",
            "desc": "Belirtilen dizinde derleme yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Generate a `build.ninja` file with CMake or Meson.",
          "Enter the build directory and run `ninja`."
        ],
        "tips": [
          {
            "cmd": "ninja -C builddir",
            "desc": "Builds in the given directory"
          }
        ]
      }
    }
  },
  {
    "id": "git-cola",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Git Cola",
    "license": "GPL-2.0",
    "url": "https://git-cola.github.io/",
    "tags": [
      "Git",
      "Arayüz",
      "Qt"
    ],
    "summary": {
      "tr": "Git işlemlerini görsel olarak yönetmeyi sağlayan güçlü ve sade Qt arayüzü.",
      "en": "A powerful and simple Qt interface for managing Git operations visually."
    },
    "description": {
      "tr": "Git Cola; dosya durumlarını, commit geçmişini, dalları ve yeniden tabanlama işlemlerini grafiksel ortamda yönetmenizi sağlar. Karmaşık komutları hatırlamadan düzenli commit atabilirsiniz.",
      "en": "Git Cola lets you manage file status, commit history, branches, and rebases in a graphical environment. You can commit regularly without memorising complex commands."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install git-cola",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install git-cola",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://git-cola.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Bir Git deposunun içinde Git Cola'yı açın veya depoyu arayüzden seçin.",
          "Değişiklikleri sahneleyip commit mesajı yazın; geçmişi ve dalları yan panelden yönetin."
        ],
        "tips": [
          {
            "cmd": "git-cola .",
            "desc": "Geçerli depoyu Git Cola'da açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open Git Cola inside a Git repository or choose the repository from the interface.",
          "Stage changes, write a commit message, and manage history and branches from the side panel."
        ],
        "tips": [
          {
            "cmd": "git-cola .",
            "desc": "Opens the current repository in Git Cola"
          }
        ]
      }
    }
  },
  {
    "id": "hoppscotch",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "Hoppscotch",
    "license": "MIT",
    "url": "https://hoppscotch.io/",
    "tags": [
      "API",
      "HTTP",
      "Web"
    ],
    "summary": {
      "tr": "REST, GraphQL ve WebSocket isteklerini tarayıcıdan hızlıca test etmenizi sağlayan açık kaynak API istemcisi.",
      "en": "An open-source API client for quickly testing REST, GraphQL, and WebSocket requests from the browser."
    },
    "description": {
      "tr": "Hoppscotch; istek koleksiyonları, ortam değişkenleri, kimlik doğrulama ve akış testleriyle hafif bir geliştirme deneyimi sunar. Kendi sunucunuzda barındırabilir veya web sürümünü kullanabilirsiniz.",
      "en": "Hoppscotch offers a lightweight development experience with request collections, environment variables, authentication, and testing flows. You can self-host it or use the web version."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 3000:3000 --name hoppscotch hoppscotch/hoppscotch",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://hoppscotch.io/",
    "usage": {
      "tr": {
        "steps": [
          "Konteyneri başlatın ve tarayıcıda `http://localhost:3000` adresine gidin.",
          "Yeni bir istek oluşturup yöntem, adres ve başlıkları girerek yanıtı inceleyin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f hoppscotch",
            "desc": "Konteyner günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the container and go to `http://localhost:3000` in your browser.",
          "Create a new request, enter the method, URL, and headers, and inspect the response."
        ],
        "tips": [
          {
            "cmd": "docker logs -f hoppscotch",
            "desc": "Follows container logs"
          }
        ]
      }
    }
  },
  {
    "id": "pgadmin",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "pgAdmin",
    "license": "PostgreSQL License",
    "url": "https://www.pgadmin.org/",
    "tags": [
      "PostgreSQL",
      "Veritabanı",
      "Web"
    ],
    "summary": {
      "tr": "PostgreSQL veritabanlarını yönetmek için kapsamlı web tabanlı yönetim arayüzü.",
      "en": "A comprehensive web-based management interface for PostgreSQL databases."
    },
    "description": {
      "tr": "pgAdmin; sorgu düzenleyicisi, şema tarayıcısı, yedekleme ve sunucu izleme araçlarıyla PostgreSQL yönetimini kolaylaştırır. Masaüstü uygulaması veya Docker sunucusu olarak çalışabilir.",
      "en": "pgAdmin simplifies PostgreSQL administration with a query editor, schema browser, backup tooling, and server monitoring. It can run as a desktop app or a Docker server."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 5050:80 --name pgadmin -e PGADMIN_DEFAULT_EMAIL=admin@example.com -e PGADMIN_DEFAULT_PASSWORD=admin dpage/pgadmin4",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.pgadmin.org/",
    "usage": {
      "tr": {
        "steps": [
          "Konteyneri başlatın ve tarayıcıda `http://localhost:5050` adresini açın.",
          "Ortam değişkenleriyle belirlediğiniz e-posta ve parolayla giriş yapıp sunucu bağlantısı ekleyin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f pgadmin",
            "desc": "Başlatma günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the container and open `http://localhost:5050` in your browser.",
          "Log in with the email and password set by the environment variables, then add a server connection."
        ],
        "tips": [
          {
            "cmd": "docker logs -f pgadmin",
            "desc": "Shows startup logs"
          }
        ]
      }
    }
  },
  {
    "id": "adminer",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "Adminer",
    "license": "Apache-2.0",
    "url": "https://www.adminer.org/",
    "tags": [
      "Veritabanı",
      "MySQL",
      "PHP"
    ],
    "summary": {
      "tr": "Tek PHP dosyasından oluşan, birçok veritabanını yönetebilen sade web arayüzü.",
      "en": "A simple web interface contained in a single PHP file that manages many database systems."
    },
    "description": {
      "tr": "Adminer; MySQL, MariaDB, PostgreSQL, SQLite ve MSSQL gibi sistemleri destekler. Kurulumu kolaydır ve düşük kaynak kullanımıyla yerel geliştirme ortamlarında hızlı veritabanı yönetimi sağlar.",
      "en": "Adminer supports systems such as MySQL, MariaDB, PostgreSQL, SQLite, and MSSQL. It is easy to install and offers quick database management in local development environments with low resource use."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install adminer",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install adminer",
        "hint": "dnf"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.adminer.org/",
    "usage": {
      "tr": {
        "steps": [
          "Adminer paketini kurun veya tek PHP dosyasını web kök dizinine kopyalayın.",
          "PHP yerleşik sunucusunu veya web sunucunuzu başlatıp tarayıcıdan giriş bilgilerini girin."
        ],
        "tips": [
          {
            "cmd": "php -S localhost:8080 -t /usr/share/adminer",
            "desc": "Yerel web arayüzünü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the Adminer package or copy the single PHP file into your web root.",
          "Start PHP's built-in server or your web server and enter your database credentials in the browser."
        ],
        "tips": [
          {
            "cmd": "php -S localhost:8080 -t /usr/share/adminer",
            "desc": "Starts the local web interface"
          }
        ]
      }
    }
  },
  {
    "id": "phpmyadmin",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "phpMyAdmin",
    "license": "GPL-2.0",
    "url": "https://www.phpmyadmin.net/",
    "tags": [
      "MySQL",
      "MariaDB",
      "Web"
    ],
    "summary": {
      "tr": "MySQL ve MariaDB veritabanlarını yönetmek için yaygın kullanılan PHP tabanlı web arayüzü.",
      "en": "A widely used PHP-based web interface for managing MySQL and MariaDB databases."
    },
    "description": {
      "tr": "phpMyAdmin; tablo işlemleri, SQL sorguları, kullanıcı yönetimi, içe ve dışa aktarma gibi görevleri tarayıcıdan yapmanızı sağlar. Yerel sunucularda ve barındırma panellerinde standart araçtır.",
      "en": "phpMyAdmin handles table operations, SQL queries, user management, and import/export tasks from the browser. It is a standard tool on local servers and hosting panels."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install phpmyadmin",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install phpmyadmin",
        "hint": "dnf"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.phpmyadmin.net/",
    "usage": {
      "tr": {
        "steps": [
          "Paketi kurun ve tercihe bağlı olarak web sunucunuzun yapılandırmasını düzenleyin.",
          "Tarayıcıdan arayüzü açıp veritabanı kullanıcı adı ve parolasıyla giriş yapın."
        ],
        "tips": [
          {
            "cmd": "php -S localhost:8080 -t /usr/share/phpmyadmin",
            "desc": "Yerel arayüzü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package and optionally adjust your web server configuration.",
          "Open the interface in a browser and sign in with your database username and password."
        ],
        "tips": [
          {
            "cmd": "php -S localhost:8080 -t /usr/share/phpmyadmin",
            "desc": "Starts the local interface"
          }
        ]
      }
    }
  },
  {
    "id": "kubectl",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "kubectl",
    "license": "Apache-2.0",
    "url": "https://kubernetes.io/docs/tasks/tools/",
    "tags": [
      "Kubernetes",
      "CLI",
      "Konteyner"
    ],
    "summary": {
      "tr": "Kubernetes kümelerini yönetmek için kullanılan resmî komut satırı aracı.",
      "en": "The official command-line tool for managing Kubernetes clusters."
    },
    "description": {
      "tr": "kubectl; pod, deployment ve servis gibi kaynakları oluşturmak, incelemek ve güncellemek için kullanılır. Bağlam değiştirme, günlük izleme ve port yönlendirme gibi günlük yönetim işlerini tek araçla yapar.",
      "en": "kubectl creates, inspects, and updates resources such as pods, deployments, and services. It handles everyday administration such as context switching, log following, and port forwarding from one tool."
    },
    "install": [
      {
        "label": "Resmî ikili dosya",
        "cmd": "curl -LO \"https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl\" && sudo install -m 0755 kubectl /usr/local/bin/kubectl",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://kubernetes.io/docs/tasks/tools/",
    "usage": {
      "tr": {
        "steps": [
          "İşletim sisteminize uygun ikili dosyayı indirip `PATH` içine yerleştirin.",
          "Kubeconfig dosyanızı yükleyip `kubectl get nodes` ile kümeye bağlantıyı doğrulayın."
        ],
        "tips": [
          {
            "cmd": "kubectl get pods -A",
            "desc": "Tüm ad alanlarındaki pod'ları listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Download the binary for your operating system and place it in your `PATH`.",
          "Load your kubeconfig file and verify cluster connectivity with `kubectl get nodes`."
        ],
        "tips": [
          {
            "cmd": "kubectl get pods -A",
            "desc": "Lists pods in all namespaces"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "thonny",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Thonny",
    "license": "MIT",
    "url": "https://thonny.org/",
    "tags": [
      "Python",
      "IDE",
      "Eğitim"
    ],
    "summary": {
      "tr": "Yeni başlayanlar için tasarlanmış, Python öğrenmeyi ve hata ayıklamayı kolaylaştıran açık kaynak geliştirme ortamı.",
      "en": "Open-source Python IDE designed for beginners that makes learning and debugging easier."
    },
    "description": {
      "tr": "Thonny; basit bir arayüz, adım adım hata ayıklayıcı ve değişken görüntüleyiciyle Python programlamayı öğrenmeyi kolaylaştırır. Mikrodenetleyici desteğiyle ESP32 ve Raspberry Pi Pico gibi kartlarda da kullanılabilir.",
      "en": "Thonny makes learning Python easier with a simple interface, a step-by-step debugger and a variable viewer. With microcontroller support it also works with boards such as ESP32 and Raspberry Pi Pico."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.thonny.Thonny",
        "hint": "flatpak"
      },
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install thonny",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/thonny/thonny/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir Python dosyası açıp kodunuzu yazın.",
          "Çalıştırmak için F5 tuşunu, adım adım izlemek için hata ayıklama düğmesini kullanın."
        ],
        "tips": [
          {
            "cmd": "thonny",
            "desc": "Thonny'yi başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a new Python file and write your code.",
          "Press F5 to run it or use the debug button to step through it."
        ],
        "tips": [
          {
            "cmd": "thonny",
            "desc": "Starts Thonny"
          }
        ]
      }
    }
  },
  {
    "id": "vim",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Vim",
    "license": "Vim",
    "url": "https://www.vim.org/",
    "tags": [
      "Editör",
      "Terminal",
      "Klavye"
    ],
    "summary": {
      "tr": "Modlu düzenleme ve güçlü klavye komutlarıyla terminalde çalışan efsanevi metin düzenleyici.",
      "en": "The legendary terminal text editor with modal editing and powerful keyboard commands."
    },
    "description": {
      "tr": "Vim; normal, ekleme ve görsel kiplerle metin düzenlemeyi yüksek verimlilikle yapmanızı sağlar. Betiklenebilir yapılandırması ve geniş eklenti ekosistemiyle geliştiriciler arasında yaygındır.",
      "en": "Vim provides normal, insert and visual modes for highly efficient text editing. Its scriptable configuration and large plugin ecosystem make it popular among developers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install vim",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.vim.org/docs.php",
    "usage": {
      "tr": {
        "steps": [
          "`vim dosya.txt` komutuyla bir dosyayı açın.",
          "Düzenlemek için `i` tuşuyla ekleme kipine geçin; kaydetmek için Esc sonrası `:wq` yazın."
        ],
        "tips": [
          {
            "cmd": "vim --version",
            "desc": "Sürümü ve derleme özelliklerini gösterir"
          },
          {
            "cmd": ":q!",
            "desc": "Değişiklikleri kaydetmeden çıkar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a file with `vim file.txt`.",
          "Press `i` to enter insert mode; to save, press Esc and type `:wq`."
        ],
        "tips": [
          {
            "cmd": "vim --version",
            "desc": "Show version and build features"
          },
          {
            "cmd": ":q!",
            "desc": "Quit without saving"
          }
        ]
      }
    }
  },
  {
    "id": "nano",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "GNU nano",
    "license": "GPL-3.0-or-later",
    "url": "https://www.nano-editor.org/",
    "tags": [
      "Editör",
      "Terminal",
      "Basit"
    ],
    "summary": {
      "tr": "Klavye kısayollarını alt çubukta gösteren kullanımı kolay terminal metin düzenleyici.",
      "en": "An easy-to-use terminal text editor that shows keyboard shortcuts at the bottom."
    },
    "description": {
      "tr": "GNU nano, yapılandırma dosyalarını ve küçük metinleri düzenlemek için basit bir arayüz sunar. Sözdizimi vurgulama, arama-değiştirme ve dosya kilitleme gibi özellikleri vardır.",
      "en": "GNU nano offers a simple interface for editing configuration files and short texts. It includes syntax highlighting, search and replace, and file locking."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nano",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.nano-editor.org/docs.php",
    "usage": {
      "tr": {
        "steps": [
          "`nano dosya.txt` komutuyla bir dosyayı açın.",
          "Düzenledikten sonra Ctrl+O ile kaydedin ve Ctrl+X ile çıkın."
        ],
        "tips": [
          {
            "cmd": "Ctrl+O",
            "desc": "Dosyayı kaydeder"
          },
          {
            "cmd": "Ctrl+X",
            "desc": "Nano'dan çıkar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a file with `nano file.txt`.",
          "After editing, save with Ctrl+O and exit with Ctrl+X."
        ],
        "tips": [
          {
            "cmd": "Ctrl+O",
            "desc": "Save the file"
          },
          {
            "cmd": "Ctrl+X",
            "desc": "Exit nano"
          }
        ]
      }
    }
  },
  {
    "id": "python3",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Python",
    "license": "PSF-2.0",
    "url": "https://www.python.org/",
    "tags": [
      "Programlama dili",
      "Yorumlayıcı",
      "Betik"
    ],
    "summary": {
      "tr": "Okunabilir sözdizimi ve geniş standart kütüphanesiyle çok yönlü programlama dili.",
      "en": "A versatile programming language with readable syntax and a broad standard library."
    },
    "description": {
      "tr": "Python; betik yazımı, veri bilimi, web geliştirme ve otomasyon için yaygın kullanılan bir dildir. CPython yorumlayıcısı, paket yöneticisi pip ve sanal ortam araçlarıyla birlikte gelir.",
      "en": "Python is widely used for scripting, data science, web development and automation. The CPython interpreter ships with pip and virtual environment tools."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install python3",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.python.org/3/",
    "usage": {
      "tr": {
        "steps": [
          "`python3 --version` komutuyla kurulu sürümü kontrol edin.",
          "Betiklerinizi `python3 betik.py` komutuyla çalıştırın veya etkileşimli kabuk için `python3` yazın."
        ],
        "tips": [
          {
            "cmd": "python3 --version",
            "desc": "Sürümü gösterir"
          },
          {
            "cmd": "python3 -m venv .venv",
            "desc": "Sanal ortam oluşturur"
          }
        ]
      },
      "en": {
        "steps": [
          "Check the installed version with `python3 --version`.",
          "Run scripts with `python3 script.py` or type `python3` for an interactive shell."
        ],
        "tips": [
          {
            "cmd": "python3 --version",
            "desc": "Show the version"
          },
          {
            "cmd": "python3 -m venv .venv",
            "desc": "Create a virtual environment"
          }
        ]
      }
    }
  },
  {
    "id": "nodejs",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Node.js",
    "license": "MIT",
    "url": "https://nodejs.org/",
    "tags": [
      "JavaScript",
      "Çalışma zamanı",
      "Sunucu"
    ],
    "summary": {
      "tr": "Tarayıcı dışında JavaScript çalıştırmak için V8 tabanlı açık kaynak çalışma zamanı.",
      "en": "An open-source V8-based runtime for running JavaScript outside the browser."
    },
    "description": {
      "tr": "Node.js, olay tabanlı ve eşzamansız G/Ç modeliyle sunucu tarafı uygulamalar ve komut satırı araçları geliştirmeyi sağlar. npm paket yöneticisiyle birlikte gelir.",
      "en": "Node.js enables server-side applications and command-line tools with an event-driven, non-blocking I/O model. It ships with the npm package manager."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nodejs",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://nodejs.org/docs/latest/api/",
    "usage": {
      "tr": {
        "steps": [
          "`node --version` komutuyla kurulu sürümü doğrulayın.",
          "JavaScript dosyalarını `node uygulama.js` komutuyla çalıştırın."
        ],
        "tips": [
          {
            "cmd": "node --version",
            "desc": "Sürümü gösterir"
          },
          {
            "cmd": "npm --version",
            "desc": "npm sürümünü gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Verify the installed version with `node --version`.",
          "Run JavaScript files with `node app.js`."
        ],
        "tips": [
          {
            "cmd": "node --version",
            "desc": "Show the version"
          },
          {
            "cmd": "npm --version",
            "desc": "Show the npm version"
          }
        ]
      }
    }
  },
  {
    "id": "golang-go",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Go",
    "license": "BSD-3-Clause",
    "url": "https://go.dev/",
    "tags": [
      "Programlama dili",
      "Derleyici",
      "Eşzamanlılık"
    ],
    "summary": {
      "tr": "Derlenmiş, eşzamanlılığa uygun ve sade sözdizimli açık kaynak programlama dili.",
      "en": "A compiled, concurrency-friendly open-source programming language with a simple syntax."
    },
    "description": {
      "tr": "Go; hızlı derleme, goroutine tabanlı eşzamanlılık ve güçlü standart kütüphanesiyle sunucu ve komut satırı yazılımları geliştirmek için tasarlanmıştır. `go` aracı biçimlendirme, test ve modül yönetimi sunar.",
      "en": "Go is designed for building servers and command-line software with fast compilation, goroutine-based concurrency and a strong standard library. The `go` tool provides formatting, testing and module management."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install golang-go",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://go.dev/doc/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir modül için `go mod init ornek` komutunu çalıştırın.",
          "Kodu `go run main.go` ile çalıştırın veya `go build` ile derleyin."
        ],
        "tips": [
          {
            "cmd": "go version",
            "desc": "Sürümü gösterir"
          },
          {
            "cmd": "go run main.go",
            "desc": "Tek dosyalık programı çalıştırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Initialise a new module with `go mod init example`.",
          "Run code with `go run main.go` or compile it with `go build`."
        ],
        "tips": [
          {
            "cmd": "go version",
            "desc": "Show the version"
          },
          {
            "cmd": "go run main.go",
            "desc": "Run a single-file program"
          }
        ]
      }
    }
  },
  {
    "id": "openjdk-21-jdk",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "OpenJDK 21",
    "license": "GPL-2.0",
    "url": "https://openjdk.org/",
    "tags": [
      "Java",
      "JDK",
      "Derleyici"
    ],
    "summary": {
      "tr": "Java uygulamalarını derlemek ve çalıştırmak için açık kaynak geliştirme kiti.",
      "en": "The open-source development kit for compiling and running Java applications."
    },
    "description": {
      "tr": "OpenJDK 21, Java 21 LTS sürümünün açık kaynak uygulamasıdır. `javac` derleyicisi, `java` çalışma zamanı ve `jshell` etkileşimli ortamıyla Java geliştirmeyi sağlar.",
      "en": "OpenJDK 21 is the open-source implementation of Java 21 LTS. It provides the `javac` compiler, the `java` runtime and the `jshell` interactive environment for Java development."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openjdk-21-jdk",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.oracle.com/en/java/javase/21/",
    "usage": {
      "tr": {
        "steps": [
          "`java --version` komutuyla kurulumu doğrulayın.",
          "Kaynak dosyayı `javac Main.java` ile derleyip `java Main` ile çalıştırın."
        ],
        "tips": [
          {
            "cmd": "java --version",
            "desc": "Çalışma zamanı sürümünü gösterir"
          },
          {
            "cmd": "javac --version",
            "desc": "Derleyici sürümünü gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Verify the installation with `java --version`.",
          "Compile a source file with `javac Main.java` and run it with `java Main`."
        ],
        "tips": [
          {
            "cmd": "java --version",
            "desc": "Show the runtime version"
          },
          {
            "cmd": "javac --version",
            "desc": "Show the compiler version"
          }
        ]
      }
    }
  },
  {
    "id": "kdevelop",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "KDevelop",
    "license": "GPL-2.0-or-later",
    "url": "https://www.kdevelop.org/",
    "tags": [
      "IDE",
      "KDE",
      "C++"
    ],
    "summary": {
      "tr": "C, C++, Python ve daha fazlası için çok dilli açık kaynak geliştirme ortamı.",
      "en": "A multi-language open-source IDE for C, C++, Python and more."
    },
    "description": {
      "tr": "KDevelop; kod tamamlama, sözdizimi denetimi, hata ayıklama ve sürüm kontrolü entegrasyonu sunan KDE geliştirme ortamıdır. CMake ve diğer derleme sistemleriyle çalışır.",
      "en": "KDevelop is the KDE IDE with code completion, syntax checking, debugging and version control integration. It works with CMake and other build systems."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kdevelop",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/stable5/en/kdevelop/kdevelop/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve mevcut bir projeyi veya yeni bir proje şablonunu seçin.",
          "Projeyi derleyip hata ayıklamak için alt araç çubuğundaki düğmeleri kullanın."
        ],
        "tips": [
          {
            "cmd": "kdevelop",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose an existing project or a new project template.",
          "Build and debug the project using the buttons on the bottom toolbar."
        ],
        "tips": [
          {
            "cmd": "kdevelop",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "spyder",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Spyder",
    "license": "MIT",
    "url": "https://www.spyder-ide.org/",
    "tags": [
      "IDE",
      "Python",
      "Veri bilimi"
    ],
    "summary": {
      "tr": "Veri bilimi ve bilimsel hesaplama için tasarlanmış Python geliştirme ortamı.",
      "en": "A Python IDE designed for data science and scientific computing."
    },
    "description": {
      "tr": "Spyder; gelişmiş düzenleyici, IPython konsolu, değişken gezgini ve hata ayıklayıcıyı tek pencerede birleştirir. NumPy, pandas ve Matplotlib ile çalışmaya uygundur.",
      "en": "Spyder combines an advanced editor, IPython console, variable explorer and debugger in one window. It is well suited to working with NumPy, pandas and Matplotlib."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install spyder",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.spyder-ide.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve sol paneldeki düzenleyiciye Python kodunuzu yazın.",
          "Kodu çalıştırmak için çalıştır düğmesini kullanın; sonuçlar IPython konsolunda görünür."
        ],
        "tips": [
          {
            "cmd": "spyder",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and write your Python code in the editor on the left.",
          "Use the run button to execute the code; results appear in the IPython console."
        ],
        "tips": [
          {
            "cmd": "spyder",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "intellij-idea-community",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "IntelliJ IDEA Community Edition",
    "license": "Apache-2.0",
    "url": "https://www.jetbrains.com/idea/",
    "tags": [
      "IDE",
      "Java",
      "Kotlin"
    ],
    "summary": {
      "tr": "Java ve Kotlin geliştirme için akıllı kod tamamlama ve araçlar sunan açık kaynak IDE.",
      "en": "An open-source IDE with smart code completion and tools for Java and Kotlin development."
    },
    "description": {
      "tr": "IntelliJ IDEA Community Edition; akıllı kod tamamlama, yeniden düzenleme, hata ayıklama ve sürüm kontrolü entegrasyonuyla Java ve Kotlin projeleri geliştirmeyi kolaylaştırır.",
      "en": "IntelliJ IDEA Community Edition simplifies Java and Kotlin development with smart completion, refactoring, debugging and version control integration."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.jetbrains.IntelliJ-IDEA-Community",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.jetbrains.com/help/idea/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni proje veya mevcut proje aç seçeneğini kullanın.",
          "Proje SDK'sını seçip kodu düzenleyin, çalıştırın ve hata ayıklayın."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.jetbrains.IntelliJ-IDEA-Community",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose New Project or Open.",
          "Select the project SDK, then edit, run and debug your code."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.jetbrains.IntelliJ-IDEA-Community",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "arduino-ide",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Arduino IDE",
    "license": "AGPL-3.0-only",
    "url": "https://www.arduino.cc/en/software",
    "tags": [
      "Gömülü",
      "Arduino",
      "IDE"
    ],
    "summary": {
      "tr": "Arduino kartları için kod yazıp derlemeyi ve karta yüklemeyi sağlayan geliştirme ortamı.",
      "en": "The development environment for writing, compiling and uploading code to Arduino boards."
    },
    "description": {
      "tr": "Arduino IDE; kart kütüphaneleri yöneticisi, seri port izleyici ve örnek projelerle gömülü geliştirmeyi kolaylaştırır. Sketch dosyalarını derleyip bağlı karta tek tıkla yükler.",
      "en": "Arduino IDE simplifies embedded development with a board library manager, serial monitor and example projects. It compiles sketches and uploads them to the connected board in one click."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub cc.arduino.arduinoide",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.arduino.cc/software/ide-v2/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve araç çubuğundan bağlı kartı ve portu seçin.",
          "Sketch kodunuzu yazıp Doğrula ve Yükle düğmeleriyle karta aktarın."
        ],
        "tips": [
          {
            "cmd": "flatpak run cc.arduino.arduinoide",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and select the connected board and port from the toolbar.",
          "Write your sketch and use Verify and Upload to transfer it to the board."
        ],
        "tips": [
          {
            "cmd": "flatpak run cc.arduino.arduinoide",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "antimatter",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Antimatter",
    "icon": "io.github.comicalsoftwares.antimatter",
    "license": "MIT",
    "url": "https://comicalsoftwares.github.io/Antimatter",
    "tags": [
      "Geliştirme",
      "Kod Düzenleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Python ve Markdown için hafif bir kod düzenleyici",
      "en": "A lightweight Python and Markdown code editor"
    },
    "description": {
      "tr": "Antimatter, diğer IDE'lerde görülen şişkinlik olmadan bilgisayarınızda akıcı çalışacak şekilde tasarlanmış bir Python ve Markdown IDE'sidir. Düzenleyicinin bu sürümü yalnızca dosya düzenlemeye ve hataları ayıklamanıza yardımcı olmaya odaklanır. Düzenleyici şu özelliklere sahiptir: Dikkat dağıtmayan bir arayüz. Python ve Markdown belgelerini rahatça düzenleme imkanı. Tam Discord Rich Presence desteği. Hafif ve hızlı yanıt veren arayüz. KDE Plasma masaüstü ortamıyla kusursuz bütünleşmek üzere sıfırdan tasarlanmış şık bir PyQt6 arayüzü.",
      "en": "Antimatter is a Python and Markdown IDE designed to run smoothly on your computer without suffering from the bloat other IDEs tend to have. This edition of the editor focuses only on editing files and help you debug them. The editor features the following functions: A Distraction-free interface. Ability to comfortably edit Python and Markdown documents. Full Discord Rich Presence Support. Lightweight and responsive UI. A sleek, PyQT6 Interface built from the ground up to beautifully integrate with the KDE Plasma desktop environment. Quickly find the bugs that stop you from running your Python scripts using Ruff."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.comicalsoftwares.antimatter",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://comicalsoftwares.github.io/Antimatter/#docs",
    "usage": {
      "tr": {
        "steps": [
          "Antimatter uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.comicalsoftwares.antimatter",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.comicalsoftwares.antimatter",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Antimatter from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.comicalsoftwares.antimatter",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.comicalsoftwares.antimatter",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "bella",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Bella",
    "icon": "io.github.josephmawa.Bella",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/josephmawa/Bella",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ekrandan renk seç",
      "en": "Pick a color from the screen"
    },
    "description": {
      "tr": "Ekranınızın herhangi bir yerinden renk seçin ve yaygın renk biçimlerinin birinde kaydedin. Bellaʼnın temel özellikleri aşağıdadır: Ekrandan renk seç Seçilen rengi kaydetme Seçilen rengi değiştirme Koyu, açık ya da sistem kipine geç",
      "en": "Pick a color from anywhere on your screen and save it in one of the common color formats. Below are the main features of Bella: Pick a color from the screen Save the picked color Modify the picked color Switch to dark, light, or system mode"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.josephmawa.Bella",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/josephmawa/Bella",
    "usage": {
      "tr": {
        "steps": [
          "Bella uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.josephmawa.Bella",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.josephmawa.Bella",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Bella from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.josephmawa.Bella",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.josephmawa.Bella",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "diffuse",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Diffuse",
    "icon": "io.github.mightycreak.Diffuse",
    "license": "GPL-2.0-or-later",
    "url": "https://mightycreak.github.io/diffuse/",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Metin dosyalarını birleştirmek ve karşılaştırmak için grafiksel araç",
      "en": "Graphical tool for merging and comparing text files"
    },
    "description": {
      "tr": "Diffuse, metin dosyalarını karşılaştırmak ve birleştirmek için grafiksel bir araçtır. Bazaar, CVS, Darcs, Git, Mercurial, Monotone, RCS ve Subversion depolarından karşılaştırma için dosya alabilir.",
      "en": "Diffuse is a graphical tool for comparing and merging text files. It can retrieve files for comparison from Bazaar, CVS, Darcs, Git, Mercurial, Monotone, RCS, and Subversion repositories."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.mightycreak.Diffuse",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/MightyCreak/diffuse",
    "usage": {
      "tr": {
        "steps": [
          "Diffuse uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.mightycreak.Diffuse",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.mightycreak.Diffuse",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Diffuse from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.mightycreak.Diffuse",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.mightycreak.Diffuse",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "minder",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Minder",
    "icon": "io.github.phase1geo.minder",
    "license": "GPL-3.0+",
    "url": "https://github.com/phase1geo/minder/",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Fikirlerinizi oluşturun, geliştirin ve görselleştirin",
      "en": "Create, develop and visualize your ideas"
    },
    "description": {
      "tr": "Fikirlerinizi hayata geçirmek için zihin haritalamanın gücünü kullanın. Minder, temiz bir arayüze, akıcı animasyonlara ve fikirlerinizi hızlıca yakalayıp düzenlemenize ve akışınızda kalmanıza yardımcı olacak zengin, anlamlı öğelere odaklanan bir zihin haritası oluşturma ve keşfetme ortamı sunar. Klavye ve otomatik düzen ile hızlıca görsel zihin haritaları oluşturun. Birçok ağaç düzeni seçeneğinden birini seçin. Markdown biçimlendirmesi desteği. Unicode karakterlerinin eklenmesi desteği. Düğümlerinize notlar, görevler, resimler, formüller ve tablolar ekleyin.",
      "en": "Use the power of mind-mapping to make your ideas come to life. Minder provides a mindmap creation and exploration environment that focuses on a clean interface with smooth animations and rich, expressive elements to help capture and organize your ideas quickly and stay in the your flow. Quickly create visual mind-maps using the keyboard and automatic layout. Choose from many tree layout choices. Support for Markdown formatting. Support for insertion of Unicode characters. Add notes, tasks, images, formulas and tables to your nodes. Add node-to-node connections with optional text and notes."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.phase1geo.minder",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://phase1geo.github.io/Minder/",
    "usage": {
      "tr": {
        "steps": [
          "Minder uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.phase1geo.minder",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.phase1geo.minder",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Minder from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.phase1geo.minder",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.phase1geo.minder",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "delineate",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Delineate",
    "icon": "io.github.seadve.Delineate",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/SeaDve/Delineate",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Grafikleri görüntüle ve düzenle",
      "en": "View and edit graphs"
    },
    "description": {
      "tr": "Delineate, DOT dilinde belirtilen grafikleri düzenleme ve çizme olanağı sağlar. Kullanıcı deneyimine odaklanan grafik oluşturmak ve düzenlemek için basit ve sezgisel bir araç olarak tasarlanmıştır. Delineateʼin temel özellikleri şunlardır: 🖼️ Yazarken grafiğin canlı ve etkileşimli ön izlemesi ⏺️ Çoklu Graphviz düzen motoru desteği 📝 Tam özellikli DOT dil düzenleyici 📦 Grafiği PNG, SVG ya da JPEG olarak dışa aktarma",
      "en": "Delineate provides facilities to edit and draw graphs specified in the DOT language It is designed to be a simple and intuitive tool for creating and editing graphs, with a focus on the user experience. The main features of Delineate include the following: 🖼️ Live and interactive preview of the graph as you type ⏺️ Multiple Graphviz layout engines support 📝 Fully-featured DOT language editor 📦 Export graph as PNG, SVG, or JPEG"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.seadve.Delineate",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/SeaDve/Delineate",
    "usage": {
      "tr": {
        "steps": [
          "Delineate uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.seadve.Delineate",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.seadve.Delineate",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Delineate from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.seadve.Delineate",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.seadve.Delineate",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "hashes",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Hashes",
    "icon": "io.github.zefr0x.hashes",
    "license": "GPL-3.0-only",
    "url": "https://github.com/zefr0x/hashes",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Özet algoritmalarını tanıla",
      "en": "Identify hashing algorithms"
    },
    "description": {
      "tr": "Bu araç, belirli bir dize üzerinde hangi özet algoritmasının kullanıldığını kolayca bulmanızı sağlar. Özellikler: 📺 Popülerlik Derecelendirmeleri - En gözde özetler önce gösterilir. 👵 Güncellendi! - Tanımlama sürecinde yeni özet algoritması veritabanı kullanılmaktadır.",
      "en": "This utility lets you conveniently find out what hashing algorithm has been used on a particular string. Features: 📺 Popularity Ratings - Most popular hashes showed first. 👵 Updated! - A new hash algorithm database is used in the identification process."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.zefr0x.hashes",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/zefr0x/hashes",
    "usage": {
      "tr": {
        "steps": [
          "Hashes uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.zefr0x.hashes",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.zefr0x.hashes",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Hashes from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.zefr0x.hashes",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.zefr0x.hashes",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "wildcard",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Wildcard",
    "icon": "net.ffkkinos.Wildcard",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/Wildcard",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Düzenli ifadelerinizi sınayın",
      "en": "Test your regular expressions"
    },
    "description": {
      "tr": "Wildcard, düzenli ifadeleri sınamak/pratik yapmak için size güzel ve kullanımı basit bir arayüz sunar.",
      "en": "Wildcard gives you a nice and simple to use interface to test/practice regular expressions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.ffkkinos.Wildcard",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/Wildcard",
    "usage": {
      "tr": {
        "steps": [
          "Wildcard uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.ffkkinos.Wildcard",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update net.ffkkinos.Wildcard",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Wildcard from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.ffkkinos.Wildcard",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update net.ffkkinos.Wildcard",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "bustle",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Bustle",
    "icon": "org.freedesktop.Bustle",
    "license": "LGPL-2.1-or-later",
    "url": "https://apps.gnome.org/Bustle/",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "D-Bus etkinliğini görselleştir",
      "en": "Visualize D-Bus activity"
    },
    "description": {
      "tr": "Bustle, D-Bus etkinliğinin sıra diyagramlarını çizer. Sinyal yayımlarını, yöntem çağrılarını, karşı dönüşlerini her tekil etkinlik için zaman damgalarıyla ve her yöntem çağrısının süresiyle gösterir. Bu istenmedik D-Bus trafiğini denetlemenize yardım eder ve D-Bus tabanlı uygulamanızın neden istediğiniz gibi işlemediğini vurgular. Ayrıca sinyal frekansları ve ortalama yöntem çağrı zamanları gibi istatistikleri sağlar.",
      "en": "Bustle draws sequence diagrams of D-Bus activity. It shows signal emissions, method calls and their corresponding returns, with time stamps for each individual event and the duration of each method call. This can help you check for unwanted D-Bus traffic, and pinpoint why your D-Bus-based application is not performing as well as you like. It also provides statistics like signal frequencies and average method call times."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.freedesktop.Bustle",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/bustle",
    "usage": {
      "tr": {
        "steps": [
          "Bustle uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.freedesktop.Bustle",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.freedesktop.Bustle",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Bustle from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.freedesktop.Bustle",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.freedesktop.Bustle",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-builder",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "GNOME Builder",
    "icon": "org.gnome.Builder",
    "license": "GPL-3.0+ and GPL-2.0+ and LGPL-3.0+ and LGPL-2.0+ and MIT",
    "url": "https://apps.gnome.org/Builder",
    "tags": [
      "Geliştirme",
      "Kod Düzenleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GNOME için uygulama oluştur",
      "en": "Create applications for GNOME"
    },
    "description": {
      "tr": "Builder, GNOME için aktif olarak geliştirilen Tümleşik Geliştirme Ortamıdır. GTK+, GLib ve GNOME API’leri gibi başlıca GNOME teknolojileri için tümleşik destek ile söz dizimi vurgulama ve parçacık gibi her geliştiricinin işine yarayacak özellikleri birleştirir. Her altı ayda bir GNOME’un yeni sürümüyle birlikte Builder’ın da yeni bir sürümü çıkacağından emin olabilirsiniz.",
      "en": "Builder is an actively developed Integrated Development Environment for GNOME. It combines integrated support for essential GNOME technologies such as GTK+, GLib, and GNOME APIs with features that any developer will appreciate, like syntax highlighting and snippets. You can rely on predictable releases of Builder with each new release of GNOME every six months."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Builder",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://builder.readthedocs.io",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Builder uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Builder",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Builder",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Builder from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Builder",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Builder",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-ghex",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "GNOME GHex",
    "icon": "org.gnome.GHex",
    "license": "GPL-2.0+",
    "url": "https://gitlab.gnome.org/GNOME/ghex",
    "tags": [
      "Geliştirme",
      "Konteynerler, API ve Veritabanı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "İkilik dosyaları incele ve düzenle",
      "en": "Inspect and edit binary files"
    },
    "description": {
      "tr": "GHex, GNOME masaüstü için onaltılık düzenleyicidir. GHex ham verileri ikili dosyalardan yükleyebilir ve bunları geleneksel onaltılık düzenleyici görünümünde düzenlemek için görüntüleyebilir. Ekran, bir sütunda onaltılık değer ve diğerinde ASCII gösterimi ile iki sütuna bölünmüştür. GHex ham verilerle çalışmak için yararlı bir araçtır.",
      "en": "GHex is a hex editor for the GNOME desktop. GHex can load raw data from binary files and display them for editing in the traditional hex editor view. The display is split in two columns, with hexadecimal values in one column and the ASCII representation in the other. GHex is a useful tool for working with raw data."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.GHex",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/ghex/stable/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME GHex uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.GHex",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.GHex",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME GHex from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.GHex",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.GHex",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-translation-editor",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "GNOME Translation Editor",
    "icon": "org.gnome.Gtranslator",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/GNOME/gtranslator/",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Uygulamaları kendi dilinize çevirin",
      "en": "Translate apps in your language"
    },
    "description": {
      "tr": "Gtranslator, GNOME masaüstü ortamı için gelişmiş gettext po dosyası düzenleyicisidir. Her tür gettext po dosyası üzerinde işlem yapabilir ve bul/değiştir, çeviri belleği, başka çevirmen profilleri, ileti tablosu, çeviri iletilerinde kolay gezinme ve bunları kolay düzenleme, ayrıca uygun olan yerlerde çeviri notları gibi çok kullanışlı özellikler içerir. Gtranslatorʼda ayrıca alternatif dil, etiket ekleme, subversion tümleşimi ve kaynak kod görüntüleyicisi gibi ilgi çekici birçok eklenti içeren eklenti sistemi de bulunuyor.",
      "en": "Gtranslator is an enhanced gettext po file editor for the GNOME desktop environment. It handles all forms of gettext po files and includes very useful features like find/replace, translation memory, different translator profiles, messages table (for having an overview of the translations/messages in the po file), easy navigation and editing of translation messages and comments of the translation where accurate. Gtranslator includes also a plugin system with many interesting plugins like alternate language, insert tags, integration with subversion and a source code viewer."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Gtranslator",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gtranslator",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Translation Editor uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Gtranslator",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Gtranslator",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Translation Editor from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Gtranslator",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Gtranslator",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-manuals",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "GNOME Manuals",
    "icon": "org.gnome.Manuals",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Manuals/",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Geliştirici belgelendirmesini oku",
      "en": "Read developer documentation"
    },
    "description": {
      "tr": "Kılavuzlar geliştirici kılavuzlarınızı dizinler ve güçlü göz atma ve arama yetenekleri sağlar. GTK platformuyla tümleşen birçok kütüphanece kullanılan devhelp belgelendirme biçimini destekler.",
      "en": "Manuals indexes your developer manuals and provides robust browsing and searching capabilities. It supports the devhelp documentation format used by many libraries integrating with the GTK platform."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Manuals",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/manuals",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Manuals uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Manuals",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Manuals",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Manuals from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Manuals",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Manuals",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "icon-explorer",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Icon Explorer",
    "icon": "org.kde.iconexplorer",
    "license": "GPL-2.0+",
    "url": "https://kde.org/plasma-desktop",
    "tags": [
      "Geliştirme",
      "Kod Düzenleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sanatçılar ve geliştiriciler için simge ön izleyicisi",
      "en": "Icon Previewer for Artists and Developers"
    },
    "description": {
      "tr": "Simge Gezgini, sanatçıların ve geliştiricilerin simgeleri önizlemesine ve seçmesine olanak tanır. Simge Gezgini, simgeleri tam olarak uygulamada çizilmiş gibi sunmaya çalışır. Kategori ve ada göre süzme yapmanızı sağlar. Simge Gezgini; genel amaçlı bir araç değil, sanatçıların ve geliştiricilerin kullanım durumlarına yöneliktir. Simge Gezgini, Kate ve K Geliştir’in simge seçici olarak kullanılması için bir eklenti de sağlar.",
      "en": "Icon Explorer allows artists and developers to preview and pick icons. Icon Explorer attempts to render the icons exactly as they would look drawn in the application. It allows to filter based on category and name. Icon Explorer is not a general-purpose tool, but geared towards artists' and developers' use-cases. Icon Explorer also provides a plugin for Kate and KDevelop to be used as icon picker."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.iconexplorer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://kde.org/plasma-desktop",
    "usage": {
      "tr": {
        "steps": [
          "Icon Explorer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.iconexplorer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.iconexplorer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Icon Explorer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.iconexplorer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.iconexplorer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kbibtex",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "KBibTeX",
    "icon": "org.kde.kbibtex.desktop",
    "license": "GPL-2.0+",
    "url": "https://userbase.kde.org/KBibTeX",
    "tags": [
      "Geliştirme",
      "Konteynerler, API ve Veritabanı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kaynakça dosyalarını LaTeX kullanarak düzenlemek için KDE BibTeX düzenleyicisi",
      "en": "BibTeX editor by KDE to edit bibliographies used with LaTeX"
    },
    "description": {
      "tr": "KBibTex, TeX/LaTeX kaynakçalarını toplamak ve çeşitli biçimlerde dışa aktarmak için kullanılabilecek bir başvuru yönetim uygulamasıdır. KBibTex aşağıdakileri yapabilir: Kaynakça girdilerini çeşitli biçimlerde önizleyin Kaynak (BibTeX), Kaynak (RIS), Wikipedia, standart (XML/XSLT), süslü (XML/XSLT) ve salt özet (XML/XSLT). Bibtex2html kurulduğunda ek önizleme biçemleri kullanılabilir hale gelir.",
      "en": "KBibTeX is a reference management application which can be used to collect TeX/LaTeX bibliographies and export them in various formats. KBibTeX can do the following things: Preview bibliography entries in various formats (Source (BibTeX), Source (RIS), Wikipedia, standard (XML/XSLT), fancy (XML/XSLT), and abstract-only (XML/XSLT)). Additional preview styles become available when bibtex2html is installed. Import data in various bibliography file formats such as BibTeX, RIS and ISI (requires bibutils) and export data to PDF (requires pdflatex), PostScript (requires latex), RTF (requires latex2rtf), and HTML."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kbibtex.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kbibtex",
    "usage": {
      "tr": {
        "steps": [
          "KBibTeX uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kbibtex.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kbibtex.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KBibTeX from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kbibtex.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kbibtex.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kcachegrind",
    "categoryId": "development",
    "subcategoryId": "containers-api-db",
    "name": "KCachegrind",
    "icon": "org.kde.kcachegrind.desktop",
    "license": "GPL-2.0-or-later",
    "url": "https://kde.org/applications/development/kcachegrind/",
    "tags": [
      "Geliştirme",
      "Konteynerler, API ve Veritabanı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Profilleyici Ön Yüzü",
      "en": "Profiler Frontend"
    },
    "description": {
      "tr": "KCachegrind, bir programın yürütülmesinde en çok zaman harcayan parçaları belirlemek için kullanılan bir profil verisi görselleştirme aracıdır. Özellikler: KCachegrind, başvuruların profillerini (diğer bir deyişle, çalışma zamanı özelliklerini) çeşitli şekillerde, çağrı grafiklerinin hazırlanması ve kaynak/ayrıştırıcı açıklaması içerilmek üzere görselleştirir. Valgrind aracı olan önbellek simülasyonu/çağrı izleyicisi Calltree tarafından oluşturulan profilleri yükleyebilir.",
      "en": "KCachegrind is a profile data visualization tool, used to determine the most time consuming parts in the execution of a program. Features: KCachegrind visualizes profiles (i.e. runtime characteristics) of applications in various ways, including call graph visualisations and source/disassembler annotation. It can load profiles generated by the cache simulation/call tracer Calltree, a Valgrind tool. Thus, profiling does not need any preparation, can cope with shared libraries and plugin architectures, and does not influence the measuring itself. Converter scripts for OProfile, Perl, and PHP."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kcachegrind.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kcachegrind",
    "usage": {
      "tr": {
        "steps": [
          "KCachegrind uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kcachegrind.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kcachegrind.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KCachegrind from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kcachegrind.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kcachegrind.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kdiff3",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "KDiff3",
    "icon": "org.kde.kdiff3.desktop",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/kdiff3",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Dosya/klasör karşılaştırma ve birleştirme aracı",
      "en": "A file and folder comparison and merge tool"
    },
    "description": {
      "tr": "KDiff3, şunları yapabilen bir dosya/klasör diff ve birleştirme aracıdır dosyalardan ve klasörlerden iki veya üç metin girdi dosyasını karşılaştırır, ayrımları satır satır ve karakter karakter gösterir, otomatik bir birleştirme ortamı sağlar, birleştirme çakışmalarını çözmek için kolay kullanılabilir bir düzenleyicisi vardır, KIO ile ağ saydamlığı sağlar, boşluk veya yorum değişikliklerini vurgulamak veya gizlemek için seçenekleri vardır, Unicode, UTF-8 ve diğer dosya kodlamalarını destekler, ayrımları yazdırır, sürüm denetimi anahtar sözcüklerini ve geçmiş birleştirmesini destekler.",
      "en": "KDiff3 is a file and folder diff and merge tool which compares and merges two or three text input files or folders, shows the differences line by line and character by character(!), provides an automatic merge-facility, has an editor for comfortable solving of merge-conflicts, provides network transparency via KIO, has options to highlight or hide changes in white-space or comments, supports Unicode, UTF-8 and other file encodings, prints differences, supports version control keyword and history merging."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kdiff3.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kdiff3",
    "usage": {
      "tr": {
        "steps": [
          "KDiff3 uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kdiff3.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kdiff3.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KDiff3 from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kdiff3.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kdiff3.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kimagemapeditor",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "KImageMapEditor",
    "icon": "org.kde.kimagemapeditor.desktop",
    "license": "GPL-2.0+",
    "url": "https://www.kde.org/applications/development/kimagemapeditor/",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "HTML Görsel Haritası Düzenleyicisi",
      "en": "HTML Image Map Editor"
    },
    "description": {
      "tr": "K Görsel Haritacısı, HTML dosyaları içine gömülmüş görsel haritaları için bir düzenleyicidir.",
      "en": "KImageMapEditor is an editor of image maps embedded inside HTML files, based on the <map> tag."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kimagemapeditor.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kimagemapeditor",
    "usage": {
      "tr": {
        "steps": [
          "KImageMapEditor uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kimagemapeditor.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kimagemapeditor.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KImageMapEditor from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kimagemapeditor.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kimagemapeditor.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kompare",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Kompare",
    "icon": "org.kde.kompare.desktop",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/kompare",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Diff/Yama Ön Yüzü",
      "en": "Diff/Patch Frontend"
    },
    "description": {
      "tr": "Kompare, kaynak dosyalar arasında görülecek ve birleştirilecek farklılıkları gösteren bir GUI ön uç programıdır. Dosyalar üzerindeki farklılıkları veya klasörlerin içeriğini karşılaştırmak için kullanılabilir, çeşitli fark biçimlerini destekler ve görüntülenen bilgi düzeyini özelleştirmek için pek çok seçenek sunar. Özellikler: Dosyaların ya da dizinlerin özyineli içeriğinin farklarının karşılaştırılması Bilgi görüntüleme düzeyini özelleştirebilmek için çeşitli diff biçimlerini destekler ve birçok seçenek sağlar. Yamaları oluşturma ve uygulama",
      "en": "Kompare is a GUI front-end program that enables differences between source files to be viewed and merged. It can be used to compare differences on files or the contents of folders, and it supports a variety of diff formats and provide many options to customize the information level displayed. Features: Comparing differences on files or the contents of folders recursively. Supports a variety of diff formats and provides many options to customize the information level displayed. Creating and applying patches."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kompare.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kompare",
    "usage": {
      "tr": {
        "steps": [
          "Kompare uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kompare.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kompare.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kompare from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kompare.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kompare.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kuiviewer",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "KUIViewer",
    "icon": "org.kde.kuiviewer",
    "license": "LGPL-2.0",
    "url": "https://userbase.kde.org/KUIViewer",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Qt Designer UI Dosyası Görüntüleyicisi",
      "en": "Qt Designer UI File Viewer"
    },
    "description": {
      "tr": "K Arayüzcü, Qt Designer içinde oluşturulmuş kullanıcı arabirim dosyalarını görüntülemek ve denetlemek için kullanılan bir araçtır.",
      "en": "KUIViewer is a tool to display and check user interface (.ui) files created in Qt Designer."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kuiviewer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://userbase.kde.org/KUIViewer",
    "usage": {
      "tr": {
        "steps": [
          "KUIViewer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kuiviewer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kuiviewer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KUIViewer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kuiviewer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kuiviewer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "lokalize",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Lokalize",
    "icon": "org.kde.lokalize",
    "license": "GPL-2.0+",
    "url": "https://userbase.kde.org/Lokalize",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Bilgisayar destekli çeviri sistemi",
      "en": "Computer-aided translation system"
    },
    "description": {
      "tr": "Lokalize, KDE ve diğer açık kaynaklı yazılımlar için bir çeviri ve yerelleştirme aracıdır. Ayrıca OpenDocument dosyalarını (*.odt) çevirmenizi sağlayan genel bir bilgisayar destekli çeviri sistemidir (CAT). .ODT dosyasından metni .XLIFF dosyalarına çıkarmak ve geri dönüştürmek için içsel olarak Translate-Toolkit kullanılmaktadır.",
      "en": "Lokalize is the localization tool for KDE software and other free and open source software. It is also a general computer-aided translation system (CAT) with which you can translate OpenDocument files (*.odt). Translate-Toolkit is used internally to extract text for translation from .odt to .xliff files and to merge translation back into .odt file."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.lokalize",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=lokalize",
    "usage": {
      "tr": {
        "steps": [
          "Lokalize uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.lokalize",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.lokalize",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Lokalize from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.lokalize",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.lokalize",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "massif-visualizer",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Massif-Visualizer",
    "icon": "org.kde.massif-visualizer",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/massif_visualizer/",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Valgrind Massif veri dosyaları için bir görselleyici",
      "en": "A visualizer for Valgrind Massif data files"
    },
    "description": {
      "tr": "Massif Görselleyicisi, Massif verilerini görselleştiren bir araçtır. Uygulamanızı --tool=massif ile Valgrind’de çalıştırdıktan sonra üretilen massif.out.%pid dosyasını görüntüleyicide açın. Gzip veya Bzip2 ile sıkıştırılmış Massif dosyaları da saydam bir biçimde açılabilir. Özellikler: Zaman içinde, etkileşimli bellek tüketim tablosu. Çağrı Grafiği görselleştirmesi (K Grafik Görüntüleyicisi gerektirir) ile ayrıntılı anlık çözümleme. Yer ayrılan tüm işlevlerin tepe bellek tüketiminin özeti.",
      "en": "Massif Visualizer is a tool that - who'd guess that - visualizes massif data. You run your application in Valgrind with --tool=massif and then open the generated massif.out.%pid in the visualizer. Gzip or Bzip2 compressed massif files can also be opened transparently. Features: Interactive chart of memory consumption over time. Detailed snapshot analysis with callgraph visualization (requires KGraphViewer). Summary of peak memory consumption of all allocating functions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.massif-visualizer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mail.kde.org/mailman/listinfo/massif-visualizer",
    "usage": {
      "tr": {
        "steps": [
          "Massif-Visualizer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.massif-visualizer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.massif-visualizer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Massif-Visualizer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.massif-visualizer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.massif-visualizer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "umbrello",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "Umbrello",
    "icon": "org.kde.umbrello.desktop",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/umbrello",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "UML Modelleyicisi",
      "en": "UML Modeller"
    },
    "description": {
      "tr": "Umbrello, Birleşik Modelleme Dili (UML) modelleme aracı ve kod üretecidir. Endüstri standardı UML biçiminde yazılım ve diğer sistem çizimlerini oluşturabilir ve ayrıca çeşitli programlama dillerinde UML çizimlerinden kod üretebilir. Özellikler: Desteklenen biçimler: XMI Çeşitli türde diyagramlar desteklenir: Kullanım senaryosu, sınıf, sıralama, iletişim, durum, eylem, bileşen, dağılım, varlık bağıntısı",
      "en": "Umbrello is a Unified Modelling Language (UML) modelling tool and code generator. It can create diagrams of software and other systems in the industry-standard UML format, and can also generate code from UML diagrams in a variety of programming languages. Features: Supported formats: XMI Several type of diagrams supported: use case, class, sequence, communication, state, activity, component, deployment, entity relationship"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.umbrello.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=umbrello",
    "usage": {
      "tr": {
        "steps": [
          "Umbrello uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.umbrello.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.umbrello.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Umbrello from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.umbrello.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.umbrello.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "jddesktopentryedit",
    "categoryId": "development",
    "subcategoryId": "vcs-compilers",
    "name": "jdDesktopEntryEdit",
    "icon": "page.codeberg.JakobDev.jdDesktopEntryEdit",
    "license": "GPL-3.0-only",
    "url": "https://jakobdev.codeberg.page/work/app/jdDesktopEntryEdit",
    "tags": [
      "Geliştirme",
      "Sürüm Kontrolü ve Derleme",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Masaüstü Girişleri oluşturmak ve düzenlemek için grafiksel bir program",
      "en": "A graphical Program to create and edit Desktop Entries"
    },
    "description": {
      "tr": "jdDesktopEntryEdit, Freedesktop Spesifikasyonuna göre Masaüstü Girişleri oluşturmanıza ve düzenlemenize olanak tanır. Diğer programların sadece ana bölümleri uygulayarak işleri kolaylaştırmaya çalıştığından farklı olarak, jdDesktopEntryEdit'in amacı tüm özellikleri desteklemektir.",
      "en": "jdDesktopEntryEdit allows you to create and edit Desktop Entries according to the Freedesktop Specification. Unlike other Programs, which try to make things easy by implementing only the main parts, the Goal of jdDesktopEntryEdit is to support the full specification."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub page.codeberg.JakobDev.jdDesktopEntryEdit",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeberg.org/JakobDev/jdDesktopEntryEdit",
    "usage": {
      "tr": {
        "steps": [
          "jdDesktopEntryEdit uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run page.codeberg.JakobDev.jdDesktopEntryEdit",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update page.codeberg.JakobDev.jdDesktopEntryEdit",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch jdDesktopEntryEdit from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run page.codeberg.JakobDev.jdDesktopEntryEdit",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update page.codeberg.JakobDev.jdDesktopEntryEdit",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "commit",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Commit",
    "icon": "re.sonny.Commit",
    "license": "GPL-3.0-or-later",
    "url": "https://commit.sonny.re",
    "tags": [
      "Geliştirme",
      "Kod Düzenleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Commit metin düzenleyici",
      "en": "Commit message editor"
    },
    "description": {
      "tr": "Commit, daha iyi Git ve Mercurial commit mesajları yazmanıza yardımcı olan bir düzenleyicidir. Kurulum tamamlandıktan sonra uygulamayı açıp talimatları izlediğinizden emin olun. Commit projelerinizde bir commit eylemi gerçekleştirdiğinizde otomatik olarak ortaya çıkar. Commit mesajınızı kaydetmek için, Commit butonunu yada <code>Ctrl+Return</code> kısayolunu kullanın. Commiti geri almak ve iptal etmek için Abort butonunu yada <code>Escape</code> tuşunu kullanın.",
      "en": "Commit is an editor that helps you write better Git and Mercurial commit messages. After installing make sure to launch the application and follow the instructions. Commit will pop up automatically when you make a commit in one of your projects. To save your commit message, press the Commit button or the Ctrl+Return shortcut. To abort and dismiss Commit, press the Abort button or the Escape key."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub re.sonny.Commit",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://commit.sonny.re/source",
    "usage": {
      "tr": {
        "steps": [
          "Commit uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run re.sonny.Commit",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update re.sonny.Commit",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Commit from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run re.sonny.Commit",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update re.sonny.Commit",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "qt-creator",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Qt Creator",
    "icon": "io.qt.QtCreator",
    "license": "GPL-3.0",
    "url": "https://www.qt.io/product/development-tools",
    "tags": [
      "Geliştirme",
      "Kod Düzenleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Qt ve C++ geliştirme için platformlar arası açık kaynak IDE.",
      "en": "Cross-platform integrated development environment (IDE)"
    },
    "description": {
      "tr": "Qt ve C++ geliştirme için platformlar arası açık kaynak IDE. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Qt Creator provides a cross-platform, complete integrated development environment (IDE) for application developers to create applications for multiple desktop and mobile device platforms, such as Android and iOS. Qt Creator enables a team of developers to share a project across different development platforms with a common tool for development and debugging. The main goal for Qt Creator is meeting the development needs of Qt developers who are looking for simplicity, usability, productivity, extendibility and openness, while aiming to lower the barrier of entry for newcomers to Qt."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.qt.QtCreator",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://doc.qt.io/qtcreator",
    "usage": {
      "tr": {
        "steps": [
          "Qt Creator uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.qt.QtCreator",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.qt.QtCreator",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Qt Creator from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.qt.QtCreator",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.qt.QtCreator",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "apache-netbeans",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Apache NetBeans",
    "icon": "org.apache.netbeans.desktop",
    "license": "Apache-2.0",
    "url": "https://netbeans.apache.org/",
    "tags": [
      "Geliştirme",
      "Kod Düzenleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Java, PHP, HTML5 ve JavaScript geliştirme için açık kaynak IDE.",
      "en": "IDE for Java, PHP, HTML5, JavaScript and more"
    },
    "description": {
      "tr": "Java, PHP, HTML5 ve JavaScript geliştirme için açık kaynak IDE. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Apache NetBeans is a free, open-source integrated development environment (IDE) for quickly and easily developing desktop, web and server-side applications as well as cloud-ready services with Java, JavaScript, HTML5, PHP and more. First-class support for Java, JavaScript, PHP, HTML5 and more Editors, wizards and templates to help you create applications Integrated debugger and profiler Git integration Light and dark themes Extensible via plugins"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.apache.netbeans.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://netbeans.apache.org/front/main/help/",
    "usage": {
      "tr": {
        "steps": [
          "Apache NetBeans uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.apache.netbeans.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.apache.netbeans.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Apache NetBeans from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.apache.netbeans.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.apache.netbeans.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "code-blocks",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Code::Blocks",
    "icon": "org.codeblocks.codeblocks",
    "license": "GPL-3.0+",
    "url": "https://codeblocks.org/",
    "tags": [
      "Geliştirme",
      "Kod Düzenleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "C, C++ ve Fortran için hafif açık kaynak geliştirme ortamı.",
      "en": "IDE for C, C++ and Fortran"
    },
    "description": {
      "tr": "C, C++ ve Fortran için hafif açık kaynak geliştirme ortamı. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Code::Blocks is a highly extensible Integrated Development Environment (IDE) for the C, C++ and Fortran programming languages. It features support for a wide range of compilers, parallel builds, multi-target projects, and also provides an interface with GNU GDB. Note: Code::Blocks runs in an isolated space from the main system, it has the tools provided by the SDK and its extensions, it also has a plugin that can be installed to add more dependencies. More information at https://github.com/flathub/org.codeblocks.codeblocks."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.codeblocks.codeblocks",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeblocks.org/user-manual/",
    "usage": {
      "tr": {
        "steps": [
          "Code::Blocks uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.codeblocks.codeblocks",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.codeblocks.codeblocks",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Code::Blocks from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.codeblocks.codeblocks",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.codeblocks.codeblocks",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "eclipse-ide-for-java-developers",
    "categoryId": "development",
    "subcategoryId": "editors",
    "name": "Eclipse IDE for Java Developers",
    "icon": "org.eclipse.Java",
    "license": "EPL-2.0",
    "url": "https://eclipseide.org/",
    "tags": [
      "Geliştirme",
      "Kod Düzenleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Java geliştiricileri için açık kaynak Eclipse IDE paketi.",
      "en": "The essential tools for any Java developer, including a Java IDE, a Git client, XML Editor, Maven and Gradle integration"
    },
    "description": {
      "tr": "Java geliştiricileri için açık kaynak Eclipse IDE paketi. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "The Eclipse IDE delivers what you need to rapidly innnovate. Polyglot language support: First class support for Java, JavaScript/TypeScript, C/C++, PHP, Rust, and others Community powered: More and more the Eclipse IDE is being powered by individual contributors all around the world Improved Java development tooling: Improved code templates and added various quick fixes Better UI: Streamlined the UI through inline rename, a brand new Quick Search dialog and a better dark theme Proven extensibility: A huge variety of platform plug-ins Free and open source: Free and open source released under the terms of the..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.eclipse.Java",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.eclipse.org/",
    "usage": {
      "tr": {
        "steps": [
          "Eclipse IDE for Java Developers uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.eclipse.Java",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.eclipse.Java",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Eclipse IDE for Java Developers from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.eclipse.Java",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.eclipse.Java",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
