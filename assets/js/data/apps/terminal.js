window.LP.data.addApps([
  {
    "id": "alacritty",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Alacritty",
    "icon": "alacritty",
    "license": "Apache-2.0",
    "url": "https://alacritty.org/",
    "tags": [
      "GPU",
      "Rust",
      "Terminal"
    ],
    "summary": {
      "tr": "Hız ve sadeliğe odaklanan, GPU hızlandırmalı modern uçbirim öykünücüsü.",
      "en": "Cross-platform, GPU-accelerated terminal emulator focused on simplicity and raw speed."
    },
    "description": {
      "tr": "Alacritty, OpenGL kullanarak yüksek kare hızlarında akıcı metin işleme sunan, Rust ile yazılmış hafif ve son derece hızlı bir uçbirim öykünücüsüdür.",
      "en": "Alacritty uses OpenGL for hardware-accelerated rendering, delivering ultra-low latency and minimal resource usage for power users."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install alacritty",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install alacritty",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://alacritty.org/config-alacritty.html",
    "usage": {
      "tr": {
        "steps": [
          "Alacritty'yi uygulama menüsünden veya `alacritty` komutuyla başlatın.",
          "Özelleştirme için `~/.config/alacritty/alacritty.toml` dosyasını oluşturun.",
          "Yazı tipi, renk teması ve saydamlık ayarlarını kaydedin; değişiklikler anında uygulanır."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + Space",
            "desc": "Klavyeyle metin seçip kopyalamak için Vi modunu açar"
          },
          {
            "cmd": "Ctrl + Shift + F",
            "desc": "Terminal geçmişinde hızlı metin araması başlatır"
          },
          {
            "cmd": "alacritty.toml",
            "desc": "Canlı yeniden yüklenen TOML yapılandırma dosyası konumu"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Alacritty from your app launcher or via `alacritty`.",
          "Create `~/.config/alacritty/alacritty.toml` to customize fonts and colors.",
          "Save the file—Alacritty reloads configuration changes automatically."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + Space",
            "desc": "Toggle Vi mode to select and copy text via keyboard"
          },
          {
            "cmd": "Ctrl + Shift + F",
            "desc": "Search through terminal scrollback history"
          },
          {
            "cmd": "alacritty.toml",
            "desc": "Live-reloading TOML configuration file"
          }
        ]
      }
    }
  },
  {
    "id": "kitty",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Kitty",
    "icon": "kitty",
    "license": "GPL-3.0",
    "url": "https://sw.kovidgoyal.net/kitty/",
    "tags": [
      "GPU",
      "Ligatures",
      "Tabs"
    ],
    "summary": {
      "tr": "Sekmeler, bölünmüş pencereler ve görsel önizleme sunan GPU tabanlı uçbirim.",
      "en": "Fast, feature-rich GPU-based terminal with ligatures, tabs, splits, and image display."
    },
    "description": {
      "tr": "Kitty, yazı tipi birleştirmeleri (ligatures), dahili pencere bölme, yüksek hızlı klavye kısayolları ve terminal içinde doğrudan resim görüntüleme desteği sunar.",
      "en": "Kitty offloads rendering to the GPU and includes built-in window tiling, font ligatures, remote control, and an inline image protocol."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kitty",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kitty",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://sw.kovidgoyal.net/kitty/conf/",
    "usage": {
      "tr": {
        "steps": [
          "Kitty'yi başlatın ve `~/.config/kitty/kitty.conf` ile ayarlarınızı özelleştirin.",
          "Klavye kısayollarıyla yeni sekme veya bölünmüş pencere açın.",
          "Dahili `kitten` araçlarıyla tema seçin veya terminal içinde resim görüntüleyin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + T",
            "desc": "Yeni bir terminal sekmesi açar"
          },
          {
            "cmd": "Ctrl + Shift + Enter",
            "desc": "Mevcut pencerede yeni bir bölünmüş panel açar"
          },
          {
            "cmd": "kitten themes",
            "desc": "Canlı önizlemeli yerleşik tema seçiciyi başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kitty and customize `~/.config/kitty/kitty.conf`.",
          "Open tabs and split panes directly using built-in shortcuts.",
          "Use built-in `kitten` utilities for theme switching or image viewing."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + T",
            "desc": "Open a new terminal tab"
          },
          {
            "cmd": "Ctrl + Shift + Enter",
            "desc": "Open a new split window in the current tab"
          },
          {
            "cmd": "kitten themes",
            "desc": "Launch the interactive theme switcher"
          }
        ]
      }
    }
  },
  {
    "id": "fish",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "Fish",
    "icon": "fishshell",
    "license": "GPL-2.0",
    "url": "https://fishshell.com/",
    "tags": [
      "Shell",
      "Autosuggestions",
      "Friendly"
    ],
    "summary": {
      "tr": "Kutudan çıktığı haliyle sözdizimi vurgulama ve komut önerisi sunan kullanıcı dostu kabuk.",
      "en": "User-friendly interactive shell with built-in autosuggestions and syntax highlighting."
    },
    "description": {
      "tr": "Fish (Friendly Interactive Shell), karmaşık yapılandırma dosyalarına ihtiyaç duymadan akıllı komut önerileri, web tabanlı ayar arayüzü ve renkli sözdizimi vurgulaması sağlar.",
      "en": "Fish provides inline autosuggestions from history, 24-bit color syntax highlighting, and clean tab completions right out of the box."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fish",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fish",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://fishshell.com/docs/current/",
    "usage": {
      "tr": {
        "steps": [
          "Uçbirime `fish` yazarak akıllı önerilerle dolu kabuğu hemen deneyin.",
          "Önerilen gri komutu tamamlamak için Sağ Ok (`→`) tuşuna basın.",
          "`fish_config` komutuyla tarayıcı üzerinden renk teması ve istem seçin."
        ],
        "tips": [
          {
            "cmd": "fish_config",
            "desc": "Renk ve istem seçimi için yerel web arayüzünü açar"
          },
          {
            "cmd": "chsh -s $(which fish)",
            "desc": "Fish kabuğunu varsayılan kabuk olarak ayarlar"
          },
          {
            "cmd": "alias ll 'ls -la'",
            "desc": "Fish sözdizimiyle hızlı takma ad tanımlar"
          }
        ]
      },
      "en": {
        "steps": [
          "Type `fish` in your terminal to start using autosuggestions immediately.",
          "Press the Right Arrow (`→`) key to accept grayed-out command suggestions.",
          "Run `fish_config` to pick themes and prompts in a local web UI."
        ],
        "tips": [
          {
            "cmd": "fish_config",
            "desc": "Open the browser-based Fish configuration UI"
          },
          {
            "cmd": "chsh -s $(which fish)",
            "desc": "Set Fish as your default shell"
          },
          {
            "cmd": "alias ll 'ls -la'",
            "desc": "Define a quick alias in Fish"
          }
        ]
      }
    }
  },
  {
    "id": "starship",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "Starship",
    "icon": "starship",
    "license": "ISC",
    "url": "https://starship.rs/",
    "tags": [
      "Prompt",
      "Rust",
      "Cross-Shell"
    ],
    "summary": {
      "tr": "Git durumunu ve çalışma ortamını gösteren minimal, hızlı ve kabuktan bağımsız istem.",
      "en": "Minimal, blazing-fast, cross-shell prompt written in Rust showing Git and runtime context."
    },
    "description": {
      "tr": "Starship; Bash, Zsh ve Fish ile uyumlu çalışarak bulunduğunuz dizindeki Git dalını, Python/Node/Rust sürümünü ve komut süresini sade bir satırda gösterir.",
      "en": "Starship works across Bash, Zsh, and Fish, dynamically displaying Git status, language versions, and execution time in a clean prompt."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Pardus/Debian kararlı deposunda yoksa resmi betik:\ncurl -sS https://starship.rs/install.sh | sh",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# Ubuntu 25.04+ veya resmi betik:\ncurl -sS https://starship.rs/install.sh | sh",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf copr enable atim/starship && sudo dnf install starship",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://starship.rs/config/",
    "usage": {
      "tr": {
        "steps": [
          "Starship kurulumundan sonra kabuk yapılandırma dosyanıza başlatma satırını ekleyin.",
          "Görünümü özelleştirmek için `~/.config/starship.toml` dosyası oluşturun.",
          "En iyi simge görünümü için uçbiriminizde bir Nerd Font kullanın."
        ],
        "tips": [
          {
            "cmd": "eval \"$(starship init bash)\"",
            "desc": "Bash (~/.bashrc) için Starship istemini etkinleştirir"
          },
          {
            "cmd": "eval \"$(starship init zsh)\"",
            "desc": "Zsh (~/.zshrc) için Starship istemini etkinleştirir"
          },
          {
            "cmd": "starship preset nerd-font-symbols -o ~/.config/starship.toml",
            "desc": "Hazır Nerd Font simge şablonunu uygular"
          }
        ]
      },
      "en": {
        "steps": [
          "Add the Starship init snippet to your shell RC file (~/.bashrc or ~/.zshrc).",
          "Customize modules and colors in `~/.config/starship.toml`.",
          "Install a Nerd Font in your terminal for crisp icons."
        ],
        "tips": [
          {
            "cmd": "eval \"$(starship init bash)\"",
            "desc": "Enable Starship in Bash (~/.bashrc)"
          },
          {
            "cmd": "eval \"$(starship init zsh)\"",
            "desc": "Enable Starship in Zsh (~/.zshrc)"
          },
          {
            "cmd": "starship preset nerd-font-symbols -o ~/.config/starship.toml",
            "desc": "Apply the built-in Nerd Font symbols preset"
          }
        ]
      }
    }
  },
  {
    "id": "zsh",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "Zsh",
    "icon": "zsh",
    "license": "MIT-Modern-Variant",
    "url": "https://www.zsh.org/",
    "tags": [
      "Shell",
      "Completion",
      "Plugins"
    ],
    "summary": {
      "tr": "Akıllı otomatik tamamlama ve zengin eklenti desteği sunan gelişmiş Unix kabuğu.",
      "en": "Highly customizable Unix shell with smart tab completion, globbing, and plugin support."
    },
    "description": {
      "tr": "Zsh (Z Shell), etkileşimli kullanım için güçlü sekme tamamlama, yazım düzeltme, paylaşılan komut geçmişi ve geniş tema/eklenti ekosistemi sunar.",
      "en": "Zsh extends standard Bourne shell scripting with context-aware tab completion, spell checking, shared history, and rich theming."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install zsh",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install zsh",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://zsh.sourceforge.io/Doc/",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra `zsh` yazarak deneyin; ilk açılışta temel ayar sihirbazı açılır.",
          "Varsayılan kabuk yapmak için `chsh -s $(which zsh)` komutunu çalıştırın.",
          "`~/.zshrc` dosyasına takma adlar (alias) ve eklentiler ekleyin."
        ],
        "tips": [
          {
            "cmd": "chsh -s $(which zsh)",
            "desc": "Zsh'i varsayılan kullanıcı kabuğunuz yapar"
          },
          {
            "cmd": "source ~/.zshrc",
            "desc": "Yapılandırma değişikliklerini yeniden yükler"
          },
          {
            "cmd": "zsh --version",
            "desc": "Kurulu Zsh sürümünü doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `zsh` to test it and complete the initial configuration prompt.",
          "Set it as your default shell with `chsh -s $(which zsh)`.",
          "Add aliases, completions, and plugins inside `~/.zshrc`."
        ],
        "tips": [
          {
            "cmd": "chsh -s $(which zsh)",
            "desc": "Set Zsh as your default login shell"
          },
          {
            "cmd": "source ~/.zshrc",
            "desc": "Reload your Zsh configuration"
          },
          {
            "cmd": "zsh --version",
            "desc": "Check the installed Zsh version"
          }
        ]
      }
    }
  },
  {
    "id": "bat",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "bat",
    "icon": "bat",
    "license": "Apache-2.0",
    "url": "https://github.com/sharkdp/bat",
    "tags": [
      "cat",
      "Syntax Highlight",
      "Git"
    ],
    "summary": {
      "tr": "Sözdizimi vurgulama, satır numarası ve Git entegrasyonu sunan modern cat alternatifi.",
      "en": "A cat clone with syntax highlighting, line numbers, and Git integration."
    },
    "description": {
      "tr": "bat, terminalde dosya içeriklerini okurken otomatik programlama dili renklendirmesi, sayfalama ve Git değişiklik işaretleri ekler (Debian/Pardus üzerinde komut adı batcat olabilir).",
      "en": "bat displays file contents in the terminal with automatic syntax highlighting, line numbers, and Git diff markers (invoked as batcat on Debian/Pardus)."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install bat",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install bat",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "usage": {
      "tr": {
        "steps": [
          "Pardus/Ubuntu'da komut adı `batcat` olarak kurulur (isterseniz `alias bat=batcat` tanımlayın).",
          "Dosyayı renklendirilmiş ve satır numaralı okumak için `batcat dosya.py` çalıştırın.",
          "Uzun dosyalarda `j/k` veya ok tuşlarıyla kaydırıp `q` ile çıkın."
        ],
        "tips": [
          {
            "cmd": "batcat README.md",
            "desc": "Dosyayı sözdizimi renklendirmesiyle görüntüler"
          },
          {
            "cmd": "batcat -p dosya.txt",
            "desc": "Satır numarası ve çerçeve olmadan düz çıktı verir"
          },
          {
            "cmd": "alias bat='batcat'",
            "desc": "Pardus/Debian'da kısa 'bat' komutunu kullanmanızı sağlar"
          }
        ]
      },
      "en": {
        "steps": [
          "On Debian/Pardus/Ubuntu the binary is named `batcat` (you can alias `bat=batcat`).",
          "Run `batcat file.py` to view syntax-highlighted code with line numbers.",
          "Scroll long files with `j/k` or arrow keys and press `q` to quit."
        ],
        "tips": [
          {
            "cmd": "batcat README.md",
            "desc": "Display a file with syntax highlighting and Git markers"
          },
          {
            "cmd": "batcat -p file.txt",
            "desc": "Plain output without line numbers or borders"
          },
          {
            "cmd": "alias bat='batcat'",
            "desc": "Create a short 'bat' alias on Debian/Pardus systems"
          }
        ]
      }
    }
  },
  {
    "id": "eza",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "eza",
    "license": "MIT",
    "url": "https://eza.rocks/",
    "tags": [
      "ls",
      "Rust",
      "Git"
    ],
    "summary": {
      "tr": "Renkli çıktılar, simgeler ve Git durumu gösteren modern ls alternatifi.",
      "en": "Modern, maintained replacement for ls with colors, icons, and Git status integration."
    },
    "description": {
      "tr": "eza, dizin içeriklerini ağaç görünümü, dosya izinleri, okunabilir boyutlar ve Git dosya durumlarıyla çok daha okunaklı biçimde listeler.",
      "en": "eza replaces ls with sensible defaults, tree views, Git status columns, and clear color-coded file metadata."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Pardus/Debian kararlı deposunda yoksa resmi APT deposu veya Cargo:\ncargo install eza",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "sudo apt install eza",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install eza",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://eza.rocks/",
    "usage": {
      "tr": {
        "steps": [
          "Bulunduğunuz dizini renkli ve okunaklı görmek için `eza -l` komutunu çalıştırın.",
          "Klasör yapısını ağaç olarak görmek için `--tree` parametresini kullanın.",
          "`.bashrc` veya `.zshrc` içinde `alias ls='eza --icons'` tanımlayarak kalıcı kullanın."
        ],
        "tips": [
          {
            "cmd": "eza -la --icons",
            "desc": "Gizli dosyalar dahil ayrıntılı ve simgeli liste gösterir"
          },
          {
            "cmd": "eza --tree --level=2",
            "desc": "Dizin yapısını 2 seviye derinlikte ağaç olarak çizer"
          },
          {
            "cmd": "eza -l --git",
            "desc": "Dosyaların yanında Git değişiklik durumunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `eza -l` for a colorized, human-readable directory listing.",
          "Add `--tree` to inspect nested folder hierarchies.",
          "Alias `ls='eza --icons'` in your shell config for daily use."
        ],
        "tips": [
          {
            "cmd": "eza -la --icons",
            "desc": "Long listing with hidden files and file-type icons"
          },
          {
            "cmd": "eza --tree --level=2",
            "desc": "Display directory structure as a 2-level tree"
          },
          {
            "cmd": "eza -l --git",
            "desc": "Show Git status column next to each file"
          }
        ]
      }
    }
  },
  {
    "id": "fzf",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "fzf",
    "license": "MIT",
    "url": "https://github.com/junegunn/fzf",
    "tags": [
      "Fuzzy Finder",
      "CLI",
      "History"
    ],
    "summary": {
      "tr": "Dosyaları, komut geçmişini ve çıktıları anında bulan genel amaçlı bulanık arama aracı.",
      "en": "General-purpose command-line fuzzy finder for files, command history, and processes."
    },
    "description": {
      "tr": "fzf, binlerce dosya veya komut geçmişi satırı arasından yalnızca birkaç harf yazarak istediğiniz öğeyi etkileşimli olarak süzüp seçmenizi sağlar.",
      "en": "fzf is an interactive Unix filter for any list—files, command history, git commits, or hostnames—delivering instant results as you type."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fzf",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fzf",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/junegunn/fzf#usage",
    "usage": {
      "tr": {
        "steps": [
          "Herhangi bir klasörde `fzf` yazarak tüm dosyalar içinde anlık arama yapın.",
          "Komut çıktılarını boru (`|`) ile `fzf`'e yönlendirerek etkileşimli süzün.",
          "Kabuk kısayollarını açtığınızda `Ctrl+R` ile komut geçmişini bulanık arayabilirsiniz."
        ],
        "tips": [
          {
            "cmd": "fzf --preview 'cat {}'",
            "desc": "Sağ panelde dosya içeriğini önizleyerek arama yapar"
          },
          {
            "cmd": "vim $(fzf)",
            "desc": "Seçtiğiniz dosyayı doğrudan metin editöründe açar"
          },
          {
            "cmd": "history | fzf",
            "desc": "Geçmiş komutlarınız arasında hızlı arama yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `fzf` in any directory to fuzzy-search files interactively.",
          "Pipe any command output into `fzf` to filter results live.",
          "Enable shell keybindings to use `Ctrl+R` for fuzzy command history search."
        ],
        "tips": [
          {
            "cmd": "fzf --preview 'cat {}'",
            "desc": "Fuzzy-find files with a live file preview pane"
          },
          {
            "cmd": "vim $(fzf)",
            "desc": "Open the selected file directly in your editor"
          },
          {
            "cmd": "history | fzf",
            "desc": "Search your shell command history interactively"
          }
        ]
      }
    }
  },
  {
    "id": "ripgrep",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "ripgrep",
    "license": "MIT",
    "url": "https://github.com/BurntSushi/ripgrep",
    "tags": [
      "Search",
      "Rust",
      "grep"
    ],
    "summary": {
      "tr": ".gitignore kurallarını otomatik gözeten çok hızlı özyinelemeli metin arama aracı.",
      "en": "Fast recursive text search tool that automatically respects .gitignore rules and hidden files."
    },
    "description": {
      "tr": "ripgrep (rg), büyük kod depolarında ve metin dosyalarında düzenli ifadelerle (regex) arama yaparken klasik grep komutuna göre çok daha yüksek hız sunar.",
      "en": "ripgrep (rg) searches directories recursively for regex patterns while automatically skipping ignored and binary files at high speed."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ripgrep",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ripgrep",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md",
    "usage": {
      "tr": {
        "steps": [
          "Proje klasöründe `rg \"aranan_metin\"` komutuyla tüm dosyalarda arayın.",
          "Büyük/küçük harf duyarsız arama için `-i` bayrağını ekleyin.",
          "Belirli dosya türlerini süzmek için `-t py` veya `-t js` gibi parametreler kullanın."
        ],
        "tips": [
          {
            "cmd": "rg \"TODO\"",
            "desc": "Mevcut klasör ve alt klasörlerde 'TODO' geçen satırları bulur"
          },
          {
            "cmd": "rg -i \"hata\" -t log",
            "desc": "Yalnızca .log dosyalarında büyük/küçük harf duyarsız arar"
          },
          {
            "cmd": "rg -l \"import\"",
            "desc": "Eşleşme içeren yalnızca dosya adlarını listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `rg \"pattern\"` inside any project folder to search all tracked files.",
          "Add `-i` for case-insensitive matching.",
          "Filter by file type with flags like `-t py` or `-t js`."
        ],
        "tips": [
          {
            "cmd": "rg \"TODO\"",
            "desc": "Find all occurrences of 'TODO' recursively"
          },
          {
            "cmd": "rg -i \"error\" -t log",
            "desc": "Case-insensitive search limited to log files"
          },
          {
            "cmd": "rg -l \"import\"",
            "desc": "Print only filenames containing matches"
          }
        ]
      }
    }
  },
  {
    "id": "tmux",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "tmux",
    "icon": "tmux",
    "license": "ISC",
    "url": "https://github.com/tmux/tmux",
    "tags": [
      "Multiplexer",
      "SSH",
      "Panes"
    ],
    "summary": {
      "tr": "Tek uçbirim içinde bölünmüş paneller ve kopmayan oturumlar yöneten klasik çoklayıcı.",
      "en": "Classic terminal multiplexer for managing persistent split panes, windows, and detachable sessions."
    },
    "description": {
      "tr": "tmux, tek bir terminal penceresini birden fazla panele bölmenizi ve SSH bağlantısı kopsa bile arka planda çalışan oturumlara kaldığınız yerden yeniden bağlanmanızı sağlar.",
      "en": "tmux lets you split one terminal into multiple panes and windows, and detach/reattach sessions seamlessly across local or SSH workflows."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tmux",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install tmux",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/tmux/tmux/wiki",
    "usage": {
      "tr": {
        "steps": [
          "`tmux` yazarak yeni bir oturum başlatın (önek tuşu varsayılan `Ctrl+B`'dir).",
          "`Ctrl+B` ardından `%` ile dikey, `\"` ile yatay panel bölün.",
          "Oturumdan ayrılmak için `Ctrl+B` ardından `d` tuşuna basın; `tmux attach` ile geri dönün."
        ],
        "tips": [
          {
            "cmd": "tmux new -s proje",
            "desc": "'proje' adında yeni bir adlandırılmış oturum başlatır"
          },
          {
            "cmd": "tmux ls",
            "desc": "Arka planda çalışan tüm tmux oturumlarını listeler"
          },
          {
            "cmd": "tmux attach -t proje",
            "desc": "Daha önce ayrıldığınız 'proje' oturumuna yeniden bağlanır"
          }
        ]
      },
      "en": {
        "steps": [
          "Start a session with `tmux` (the default prefix key is `Ctrl+B`).",
          "Press `Ctrl+B` then `%` to split vertically, or `\"` to split horizontally.",
          "Detach with `Ctrl+B` then `d`, and return anytime with `tmux attach`."
        ],
        "tips": [
          {
            "cmd": "tmux new -s work",
            "desc": "Start a new named session called 'work'"
          },
          {
            "cmd": "tmux ls",
            "desc": "List all active background tmux sessions"
          },
          {
            "cmd": "tmux attach -t work",
            "desc": "Reattach to the 'work' session"
          }
        ]
      }
    }
  },
  {
    "id": "zoxide",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "zoxide",
    "license": "MIT",
    "url": "https://github.com/ajeetdsouza/zoxide",
    "tags": [
      "cd",
      "Navigation",
      "Rust"
    ],
    "summary": {
      "tr": "Sık ziyaret ettiğiniz dizinleri öğrenerek tek sözcükle geçiş sağlayan akıllı cd aracı.",
      "en": "Smarter cd command that learns your habits to jump to frequent directories instantly."
    },
    "description": {
      "tr": "zoxide, terminalde girdiğiniz klasörlerin sıklığını takip eder; uzun dosya yolları yazmadan yalnızca birkaç harfle istediğiniz projeye atlamanızı sağlar.",
      "en": "zoxide tracks your most-used directories so you can jump straight to any folder with a short partial name."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install zoxide",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install zoxide",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "usage": {
      "tr": {
        "steps": [
          "Kabuk dosyanıza (`~/.bashrc` veya `~/.zshrc`) `eval \"$(zoxide init bash)\"` ekleyin.",
          "Normal `cd` veya `z` komutuyla birkaç kez klasörlere girin ki Zoxide öğrensin.",
          "Artık uzun yol yazmadan yalnızca `z proje` yazarak o klasöre atlayın."
        ],
        "tips": [
          {
            "cmd": "eval \"$(zoxide init bash)\"",
            "desc": "Bash için zoxide entegrasyonunu başlatır"
          },
          {
            "cmd": "z belgeler",
            "desc": "En sık gidilen 'belgeler' eşleşmesine anında geçer"
          },
          {
            "cmd": "zi",
            "desc": "fzf ile etkileşimli dizin seçim listesini açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Add `eval \"$(zoxide init bash)\"` (or `zsh`/`fish`) to your shell config.",
          "Navigate normally with `z` or `cd` so Zoxide learns your frequent folders.",
          "Jump directly to any project using partial names like `z project`."
        ],
        "tips": [
          {
            "cmd": "eval \"$(zoxide init bash)\"",
            "desc": "Initialize zoxide inside Bash"
          },
          {
            "cmd": "z docs",
            "desc": "Jump immediately to the highest-ranked 'docs' directory"
          },
          {
            "cmd": "zi",
            "desc": "Interactive directory jump powered by fzf"
          }
        ]
      }
    }
  },
  {
    "id": "wezterm",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "WezTerm",
    "icon": "wezterm",
    "license": "MIT",
    "url": "https://wezfurlong.org/wezterm/",
    "tags": [
      "GPU",
      "Lua",
      "Çoklu platform"
    ],
    "summary": {
      "tr": "GPU hızlandırmalı, Lua ile yapılandırılan ve çoklu platformda çalışan modern uçbirim.",
      "en": "A GPU-accelerated terminal configured with Lua that runs across platforms."
    },
    "description": {
      "tr": "WezTerm; GPU üzerinden çizim yapan, sekmeler ve bölmeler için yerleşik destek sunan bir uçbirim öykünücüsüdür. Yapılandırması Lua dosyasıyla yapılır ve aynı ayarlar Linux, macOS ile Windows üzerinde kullanılabilir.",
      "en": "WezTerm is a GPU-accelerated terminal emulator with built-in tabs and panes. Configuration lives in a Lua file, and the same settings work on Linux, macOS, and Windows."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "curl -fsSL https://apt.fury.io/wez/gpg.key | sudo gpg --yes --dearmor -o /usr/share/keyrings/wezterm-fury.gpg && echo 'deb [signed-by=/usr/share/keyrings/wezterm-fury.gpg] https://apt.fury.io/wez/ * *' | sudo tee /etc/apt/sources.list.d/wezterm.list && sudo apt update && sudo apt install wezterm",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf copr enable wezfurlong/wezterm-nightly && sudo dnf install wezterm",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.wezfurlong.wezterm",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wezfurlong.org/wezterm/config/files.html",
    "usage": {
      "tr": {
        "steps": [
          "Uçbirimi kurduktan sonra ilk açılışta varsayılan yapılandırmayla başlar.",
          "Ayarlarınızı ~/.config/wezterm/wezterm.lua dosyasına yazın.",
          "Yazı tipi, renk şeması ve tuş atamalarını aynı dosyadan yönetin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + T",
            "desc": "Yeni sekme açar"
          },
          {
            "cmd": "Ctrl + Shift + P",
            "desc": "Komut paletini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch WezTerm; it starts with a sensible default configuration.",
          "Write your settings to ~/.config/wezterm/wezterm.lua.",
          "Manage fonts, colour schemes, and key assignments from that file."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + T",
            "desc": "Open a new tab"
          },
          {
            "cmd": "Ctrl + Shift + P",
            "desc": "Show the command palette"
          }
        ]
      }
    }
  },
  {
    "id": "ghostty",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Ghostty",
    "icon": "ghostty",
    "license": "MIT",
    "url": "https://ghostty.org/",
    "tags": [
      "GPU",
      "Wayland",
      "Zig"
    ],
    "summary": {
      "tr": "Yerel arayüz araçlarını kullanan, hızlı ve GPU hızlandırmalı uçbirim.",
      "en": "A fast, GPU-accelerated terminal built on native platform tooling."
    },
    "description": {
      "tr": "Ghostty, platformun yerel arayüz araçlarını kullanan GPU hızlandırmalı bir uçbirim öykünücüsüdür. Wayland ve X11 üzerinde çalışır; sekmeler, bölmeler, tema desteği ve düşük gecikmeli çizim sunar.",
      "en": "Ghostty is a GPU-accelerated terminal emulator that uses native platform tooling. It runs on Wayland and X11 and offers tabs, splits, themes, and low-latency rendering."
    },
    "install": [
      {
        "label": "Ubuntu",
        "cmd": "sudo add-apt-repository -y ppa:mkasberg/ghostty-ubuntu && sudo apt update && sudo apt install -y ghostty",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf copr enable pgdev/ghostty && sudo dnf install ghostty",
        "hint": "dnf"
      },
      {
        "label": "Snap",
        "cmd": "sudo snap install ghostty --classic",
        "hint": "snap"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://ghostty.org/docs",
    "usage": {
      "tr": {
        "steps": [
          "Ghostty'yi kurun ve ilk açılışta varsayılan yapılandırmayı kabul edin.",
          "Kalıcı ayarlar için ~/.config/ghostty/config dosyasını oluşturun.",
          "Yazı tipi ve tema değişikliklerini bu dosyadan yönetin."
        ],
        "tips": [
          {
            "cmd": "ghostty +list-themes",
            "desc": "Kurulu temaları listeler"
          },
          {
            "cmd": "Ctrl + Shift + ,",
            "desc": "Yapılandırma dosyasını açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Install Ghostty and accept the default configuration on first launch.",
          "Create ~/.config/ghostty/config for persistent settings.",
          "Manage font and theme changes from that file."
        ],
        "tips": [
          {
            "cmd": "ghostty +list-themes",
            "desc": "List the available themes"
          },
          {
            "cmd": "Ctrl + Shift + ,",
            "desc": "Open the configuration file"
          }
        ]
      }
    }
  },
  {
    "id": "zellij",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "Zellij",
    "license": "MIT",
    "url": "https://zellij.dev/",
    "tags": [
      "Rust",
      "Çoklayıcı",
      "Eklenti"
    ],
    "summary": {
      "tr": "Rust ile yazılmış, eklenti destekli ve kullanımı kolay uçbirim çalışma alanı.",
      "en": "A Rust-based terminal workspace with plugins and discoverable keybindings."
    },
    "description": {
      "tr": "Zellij, tmux'a alternatif olarak geliştirilen bir uçbirim çoklayıcısıdır. Bölmeler, sekmeler ve WebAssembly eklentileriyle çalışma alanınızı düzenler; etkin tuş takımını ekranın altında göstererek ezber yükünü azaltır.",
      "en": "Zellij is a terminal multiplexer positioned as a friendlier alternative to tmux. It organises panes, tabs, and WebAssembly plugins, and shows the active keybinding mode at the bottom of the screen."
    },
    "install": [
      {
        "label": "Snap",
        "cmd": "sudo snap install zellij",
        "hint": "snap"
      },
      {
        "label": "Cargo",
        "cmd": "cargo install --locked zellij",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://zellij.dev/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Uçbirimde zellij komutunu çalıştırarak oturumu başlatın.",
          "Ctrl+p ile bölme, Ctrl+t ile sekme moduna geçin.",
          "Oturumdan ayrılmak için Ctrl+o ardından d tuşlarına basın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + p",
            "desc": "Bölme işlemleri modunu açar"
          },
          {
            "cmd": "Ctrl + o",
            "desc": "Oturum işlemleri modunu açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Run zellij in a terminal to start a session.",
          "Use Ctrl+p for pane mode and Ctrl+t for tab mode.",
          "Detach from the session with Ctrl+o followed by d."
        ],
        "tips": [
          {
            "cmd": "Ctrl + p",
            "desc": "Enter pane mode"
          },
          {
            "cmd": "Ctrl + o",
            "desc": "Enter session mode"
          }
        ]
      }
    }
  },
  {
    "id": "yazi",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "Yazi",
    "license": "MIT",
    "url": "https://yazi-rs.github.io/",
    "tags": [
      "Dosya yöneticisi",
      "Rust",
      "Önizleme"
    ],
    "summary": {
      "tr": "Uçbirimde klavye odaklı, hızlı dosya gezinme ve zengin önizleme.",
      "en": "Fast, keyboard-driven file navigation with rich previews in the terminal."
    },
    "description": {
      "tr": "Yazi; Rust ile yazılmış bir uçbirim dosya yöneticisidir. Görsel, video ve kod dosyalarını önizler, eşzamansız G/Ç ile büyük dizinlerde akıcı kalır ve tmux ya da Zellij içinde bölme olarak çalışabilir.",
      "en": "Yazi is a terminal file manager written in Rust. It previews images, video, and source files, stays responsive in large directories thanks to asynchronous I/O, and can run inside tmux or Zellij splits."
    },
    "install": [
      {
        "label": "Snap",
        "cmd": "sudo snap install yazi",
        "hint": "snap"
      },
      {
        "label": "Cargo",
        "cmd": "cargo install --locked yazi-fm yazi-cli",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://yazi-rs.github.io/docs/installation",
    "usage": {
      "tr": {
        "steps": [
          "yazi komutunu çalıştırarak geçerli dizinde açın.",
          "Ok tuşları veya h/j/k/l ile gezinin.",
          "Dosya seçmek için Space, kopyalamak için y, yapıştırmak için p kullanın."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Dosyayı seçer veya seçimi kaldırır"
          },
          {
            "cmd": "y / p",
            "desc": "Seçili dosyaları kopyalar ve yapıştırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run yazi to open the current directory.",
          "Navigate with the arrow keys or h/j/k/l.",
          "Use Space to select, y to yank, and p to paste."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Select or deselect a file"
          },
          {
            "cmd": "y / p",
            "desc": "Yank and paste selected files"
          }
        ]
      }
    }
  },
  {
    "id": "foot",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "foot",
    "license": "MIT",
    "url": "https://codeberg.org/dnkl/foot",
    "tags": [
      "Wayland",
      "Terminal",
      "Hafif"
    ],
    "summary": {
      "tr": "Wayland için sıfırdan yazılmış, düşük kaynak tüketen ve hızlı açılan uçbirim öykünücüsü.",
      "en": "A fast, lightweight Wayland-native terminal emulator written from scratch for minimal resource use."
    },
    "description": {
      "tr": "foot yalnızca Wayland üzerinde çalışacak şekilde tasarlanmış, düşük bellek kullanan ve yapılandırmasını basit metin dosyalarıyla yöneten bir uçbirimdir. Sunucu istemcisi (footclient) sayesinde yeni pencereler neredeyse anında açılır.",
      "en": "foot is designed exclusively for Wayland and keeps memory usage low while remaining configurable through plain text files. Its footclient/server model makes new terminal windows open almost instantly."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install foot",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install foot",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeberg.org/dnkl/foot",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `foot` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "footclient",
            "desc": "Sunucu modunda yeni bir pencere açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `foot` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "footclient",
            "desc": "Open a new window using the server mode"
          }
        ]
      }
    }
  },
  {
    "id": "konsole",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Konsole",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/konsole/",
    "tags": [
      "KDE",
      "Terminal",
      "Sekmeler"
    ],
    "summary": {
      "tr": "KDE Plasma ile uyumlu, sekmeli ve bölünebilir panellere sahip olgun uçbirim öykünücüsü.",
      "en": "A mature KDE terminal emulator with tabs, split views, profiles, and deep Plasma integration."
    },
    "description": {
      "tr": "Konsole sekmeler, yatay/dikey bölmeler, profiller ve kolay okunabilir renk şemaları sunar. Dolphin ve diğer KDE uygulamalarıyla entegre çalışır; SSH profillerini kaydedip tek tıkla bağlanabilirsiniz.",
      "en": "Konsole offers tabs, horizontal and vertical splits, profiles, and readable colour schemes. It integrates with Dolphin and other KDE apps, and lets you save SSH profiles for one-click connections."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install konsole",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install konsole",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/konsole/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `konsole` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "konsole",
            "desc": "Konsole uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `konsole` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "konsole",
            "desc": "Launch Konsole from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "xfce4-terminal",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Xfce Terminal",
    "license": "GPL-2.0",
    "url": "https://docs.xfce.org/apps/xfce4-terminal/start",
    "tags": [
      "Xfce",
      "Terminal",
      "Hafif"
    ],
    "summary": {
      "tr": "Xfce masaüstünün hafif, sekmeli ve hızlı uçbirim uygulaması.",
      "en": "The lightweight tabbed terminal emulator of the Xfce desktop."
    },
    "description": {
      "tr": "Xfce Terminal düşük kaynak tüketimiyle eski donanımlarda bile akıcı çalışır. Sekmeler, açılır pencere kısayolu (drop-down) ve kaydedilebilir renk düzenleriyle günlük işler için pratiktir.",
      "en": "Xfce Terminal stays responsive even on old hardware. Tabs, a drop-down mode, and savable colour schemes make it convenient for everyday work."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install xfce4-terminal",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install xfce4-terminal",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.xfce.org/apps/xfce4-terminal/start",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `xfce4-terminal` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "xfce4-terminal",
            "desc": "Xfce Terminal uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `xfce4-terminal` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "xfce4-terminal",
            "desc": "Launch Xfce Terminal from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "tilix",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Tilix",
    "license": "GPL-3.0",
    "url": "https://gnunn1.github.io/tilix-web/",
    "tags": [
      "GTK",
      "Terminal",
      "Döşeme"
    ],
    "summary": {
      "tr": "GTK tabanlı, pencereleri ızgara düzeninde bölebilen gelişmiş uçbirim.",
      "en": "A GTK terminal with advanced tiling, grid layouts, and synchronized input."
    },
    "description": {
      "tr": "Tilix tek pencerede farklı düzenlerde bölmeler oluşturmanıza, birden fazla uçbirime aynı anda komut yazdırmanıza ve kereste profilleri arasında geçiş yapmanıza olanak tanır.",
      "en": "Tilix lets you split a single window into custom layouts, send the same input to multiple terminals, and switch between saved profiles."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tilix",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install tilix",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gnunn1.github.io/tilix-web/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `tilix` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "tilix",
            "desc": "Tilix uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `tilix` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "tilix",
            "desc": "Launch Tilix from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "terminator",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Terminator",
    "license": "GPL-2.0",
    "url": "https://gnome-terminator.org/",
    "tags": [
      "Terminal",
      "Bölme",
      "GNOME"
    ],
    "summary": {
      "tr": "Pencereyi ızgara biçiminde bölerek çoklu kabuk çalıştırmayı kolaylaştıran uçbirim.",
      "en": "A terminal that makes running multiple shells easy with flexible tiling and broadcasting."
    },
    "description": {
      "tr": "Terminator sekmeler ve bölmelerle çalışma alanınızı düzenlemenizi, gruplar halinde birden çok panele aynı komutu göndermenizi ve oturum düzenlerini kaydetmenizi sağlar.",
      "en": "Terminator helps you arrange your workspace with tabs and splits, broadcast commands to groups of panes, and save layout templates."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install terminator",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install terminator",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gnome-terminator.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `terminator` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "terminator",
            "desc": "Terminator uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `terminator` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "terminator",
            "desc": "Launch Terminator from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "nushell",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "Nushell",
    "license": "MIT",
    "url": "https://www.nushell.sh/",
    "tags": [
      "Kabuk",
      "Yapılandırılmış veri",
      "Rust"
    ],
    "summary": {
      "tr": "Tabloları ve yapılandırılmış veriyi birinci sınıf vatandaş sayan modern kabuk.",
      "en": "A modern shell that treats structured data and tables as first-class citizens."
    },
    "description": {
      "tr": "Nushell, çıktıları tipli tablolar olarak işler; JSON, CSV ve YAML verilerini boru hattıyla süzmek, sıralamak ve dönüştürmek için harici araçlara ihtiyaç duymaz. Rust ile yazılmıştır ve anlaşılır hata mesajları sunar.",
      "en": "Nushell treats command output as typed tables, so filtering, sorting, and converting JSON, CSV, or YAML needs no external tools. It is written in Rust and provides clear error messages."
    },
    "install": [
      {
        "label": "Cargo",
        "cmd": "cargo install --locked nu",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.nushell.sh/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `nu` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "ls | where size > 1mb",
            "desc": "1 MB üzerindeki dosyaları tablo olarak listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `nu` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "ls | where size > 1mb",
            "desc": "List files larger than 1 MB as a table"
          }
        ]
      }
    }
  },
  {
    "id": "xonsh",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "xonsh",
    "license": "BSD-3-Clause",
    "url": "https://xon.sh/",
    "tags": [
      "Kabuk",
      "Python",
      "Otomasyon"
    ],
    "summary": {
      "tr": "Python sözdizimini doğrudan kabuk ortamında kullanmanızı sağlayan hibrit kabuk.",
      "en": "A Python-powered shell that blends shell commands with full Python syntax."
    },
    "description": {
      "tr": "xonsh, kabuk komutlarını Python ifadeleriyle aynı satırda birleştirir. Betik yazmak, veri işlemek veya mevcut Python kütüphanelerini kabuk içinde kullanmak isteyenler için idealdir.",
      "en": "xonsh mixes shell commands with Python expressions on the same line, making scripting, data mangling, and reusing Python libraries natural inside the shell."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pipx install xonsh",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://xon.sh/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `xonsh` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "xontrib list",
            "desc": "Kullanılabilir eklentileri listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `xonsh` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "xontrib list",
            "desc": "List available shell extensions"
          }
        ]
      }
    }
  },
  {
    "id": "atuin",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "Atuin",
    "license": "MIT",
    "url": "https://atuin.sh/",
    "tags": [
      "Geçmiş",
      "Kabuk",
      "Arama"
    ],
    "summary": {
      "tr": "Kabuk geçmişini SQLite ile kaydedip bağlamsal ve hızlı arama yapan araç.",
      "en": "Replaces shell history with a searchable, context-aware SQLite database."
    },
    "description": {
      "tr": "Atuin, bash, zsh ve fish geçmişinizi zengin bağlamla (çalışma dizini, süre, çıkış kodu) kaydeder. Ctrl+R aramasını çok daha hızlı hale getirir ve isteğe bağlı olarak geçmişi uçtan uca şifreli biçimde cihazlar arasında eşitleyebilir.",
      "en": "Atuin records bash, zsh, and fish history with rich context such as working directory, duration, and exit code. It supercharges Ctrl+R search and can optionally sync encrypted history across machines."
    },
    "install": [
      {
        "label": "Cargo",
        "cmd": "cargo install --locked atuin",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://atuin.sh/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `atuin` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "atuin search -i",
            "desc": "Etkileşimli geçmiş arama arayüzünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `atuin` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "atuin search -i",
            "desc": "Open the interactive history search UI"
          }
        ]
      }
    }
  },
  {
    "id": "byobu",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "Byobu",
    "license": "GPL-3.0",
    "url": "https://www.byobu.org/",
    "tags": [
      "tmux",
      "Ekran",
      "Durum çubuğu"
    ],
    "summary": {
      "tr": "tmux veya screen üzerine kullanışlı kısayollar ve durum çubuğu ekleyen oturum yöneticisi.",
      "en": "A tmux/screen wrapper that adds friendly keybindings and an informative status bar."
    },
    "description": {
      "tr": "Byobu, uçbirim çoklayıcılarını yeni başlayanlar için kolaylaştırır; F tuşlarıyla bölme, pencere ve yeniden bağlanma işlemlerini yönetir, durum çubuğunda yük ve bağlantı bilgisini gösterir. Uzak sunucularda oturumun kesilmemesi için idealdir.",
      "en": "Byobu makes terminal multiplexers approachable with F-key shortcuts for splitting, window management, and reattaching. Its status bar shows load and connection details, which is ideal for long-running remote sessions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install byobu",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install byobu",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.byobu.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `byobu` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "byobu",
            "desc": "Yeni bir Byobu oturumu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `byobu` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "byobu",
            "desc": "Start a new Byobu session"
          }
        ]
      }
    }
  },
  {
    "id": "fd",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "fd",
    "license": "MIT",
    "url": "https://github.com/sharkdp/fd",
    "tags": [
      "Arama",
      "find",
      "Rust"
    ],
    "summary": {
      "tr": "find komutunun renkli, hızlı ve sezgisel sözdizimine sahip modern alternatifi.",
      "en": "A fast, colourful, and user-friendly alternative to find."
    },
    "description": {
      "tr": "fd dosya ve dizinleri varsayılan olarak gitignore kurallarına uyarak arar, paralel tarama sayesinde hızlıdır ve regex tabanlı desenleri doğrudan kabul eder. Komut adı bazı dağıtımlarda fdfind olarak kurulur.",
      "en": "fd searches files and directories while respecting gitignore rules by default, runs in parallel, and accepts regex patterns directly. On some distributions the binary is installed as fdfind."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fd-find",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fd-find",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/sharkdp/fd",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `fdfind` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "fdfind -e md",
            "desc": "Yalnızca Markdown dosyalarını arar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `fdfind` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "fdfind -e md",
            "desc": "Find only Markdown files"
          }
        ]
      }
    }
  },
  {
    "id": "jq",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "jq",
    "license": "MIT",
    "url": "https://jqlang.org/",
    "tags": [
      "JSON",
      "CLI",
      "Filtre"
    ],
    "summary": {
      "tr": "Komut satırında JSON verisini okumak, sorgulamak ve dönüştürmek için standart araç.",
      "en": "The standard command-line tool for reading, querying, and transforming JSON."
    },
    "description": {
      "tr": "jq, JSON belgelerinde alan seçme, filtreleme, gruplama ve biçimlendirme işlemlerini kısa ifadelerle yapar. API yanıtlarını incelemekten betiklerde yapılandırma oluşturmaya kadar geniş kullanım alanı vardır.",
      "en": "jq selects, filters, groups, and formats JSON data with concise expressions. It is useful from inspecting API responses to generating configuration inside scripts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install jq",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install jq",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://jqlang.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `jq` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "jq . dosya.json",
            "desc": "JSON dosyasını okunaklı biçimde yazdırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `jq` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "jq . dosya.json",
            "desc": "Pretty-print a JSON file"
          }
        ]
      }
    }
  },
  {
    "id": "tldr",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "tldr",
    "license": "MIT",
    "url": "https://tldr.sh/",
    "tags": [
      "Dokümantasyon",
      "Yardım",
      "CLI"
    ],
    "summary": {
      "tr": "Komutların en sık kullanılan örneklerini kısa ve pratik sayfalarla gösteren yardım istemcisi.",
      "en": "A community-driven help client that shows concise, practical examples for common commands."
    },
    "description": {
      "tr": "tldr, man sayfalarının uzun açıklamaları yerine gerçek yaşamda işe yarayan komut örneklerini listeler. Sayfalar topluluk tarafından sürekli güncellenir ve çevrimdışı önbelleğe alınabilir.",
      "en": "Instead of lengthy man pages, tldr shows practical examples for common commands. Pages are community maintained and can be cached for offline use."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tldr",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install tldr",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://tldr.sh/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `tldr` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "tldr --update",
            "desc": "Örnek sayfalarının önbelleğini günceller"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `tldr` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "tldr --update",
            "desc": "Refresh the cached example pages"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "xterm",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "XTerm",
    "license": "MIT",
    "url": "https://invisible-island.net/xterm/",
    "tags": [
      "Uçbirim",
      "X11",
      "Klasik"
    ],
    "summary": {
      "tr": "X Pencere Sistemi için hazırlanmış, minimal ve yaygın uyumluluğa sahip klasik uçbirim öykünücüsü.",
      "en": "The classic X Window System terminal emulator, minimal and widely compatible."
    },
    "description": {
      "tr": "XTerm; X11 üzerinde çalışan neredeyse tüm sistemlerde bulunur ve uygulama uyumluluğu yüksektir. Kaynak dosya, yazı tipi ve renk ayarları kaynak dosyasından veya komut satırından özelleştirilebilir.",
      "en": "XTerm runs on almost every X11 system and offers high application compatibility. Resource files, fonts, and colours can be customised through configuration or command-line options."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install xterm",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install xterm",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invisible-island.net/xterm/",
    "usage": {
      "tr": {
        "steps": [
          "XTerm uygulamasını uygulama menüsünden veya `xterm` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "xterm",
            "desc": "XTerm uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch XTerm from your application menu or with the `xterm` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "xterm",
            "desc": "Starts XTerm"
          }
        ]
      }
    }
  },
  {
    "id": "rxvt-unicode",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "rxvt-unicode",
    "license": "GPL-3.0",
    "url": "http://software.schmorp.de/pkg/rxvt-unicode.html",
    "tags": [
      "Uçbirim",
      "Hafif",
      "Daemon"
    ],
    "summary": {
      "tr": "Düşük bellek kullanımı ve arka plan sunucu mimarisiyle hızlı açılan hafif X11 uçbirimi.",
      "en": "A lightweight X11 terminal with low memory use and a background daemon architecture that opens quickly."
    },
    "description": {
      "tr": "rxvt-unicode (urxvt); sekmeler, 256 renk, Perl eklentileri ve yazı tipi desteğiyle hafif bir terminal deneyimi sunar. Arka planda tek süreç kullanarak çok sayıda pencereyi verimli yönetir.",
      "en": "rxvt-unicode (urxvt) offers tabs, 256 colours, Perl extensions, and font support in a lightweight terminal. It manages many windows efficiently through a single background process."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rxvt-unicode",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install rxvt-unicode",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "http://software.schmorp.de/pkg/rxvt-unicode.html",
    "usage": {
      "tr": {
        "steps": [
          "rxvt-unicode uygulamasını uygulama menüsünden veya `urxvt` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "urxvt",
            "desc": "rxvt-unicode uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch rxvt-unicode from your application menu or with the `urxvt` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "urxvt",
            "desc": "Starts rxvt-unicode"
          }
        ]
      }
    }
  },
  {
    "id": "sakura",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Sakura",
    "license": "GPL-2.0",
    "url": "https://github.com/dabisu/sakura",
    "tags": [
      "Uçbirim",
      "GTK",
      "Hafif"
    ],
    "summary": {
      "tr": "GTK tabanlı, sekmeli ve fazla kaynak tüketmeyen sade bir uçbirim öykünücüsü.",
      "en": "A simple GTK-based terminal emulator with tabs and modest resource use."
    },
    "description": {
      "tr": "Sakura; sekme desteği, basit ayar penceresi ve hafif tasarımıyla günlük komut satırı işlerine odaklanır. Fare ve klavye kısayollarıyla hızlı gezinme sağlar.",
      "en": "Sakura focuses on everyday command-line work with tabs, a simple preferences window, and a lightweight design. Mouse and keyboard shortcuts support fast navigation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install sakura",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install sakura",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/dabisu/sakura",
    "usage": {
      "tr": {
        "steps": [
          "Sakura uygulamasını uygulama menüsünden veya `sakura` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sakura",
            "desc": "Sakura uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Sakura from your application menu or with the `sakura` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "sakura",
            "desc": "Starts Sakura"
          }
        ]
      }
    }
  },
  {
    "id": "blackbox",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Black Box",
    "license": "GPL-3.0",
    "url": "https://gitlab.gnome.org/raggesilver/blackbox",
    "tags": [
      "Uçbirim",
      "GTK",
      "GNOME"
    ],
    "summary": {
      "tr": "GNOME için modern görünümlü, sekmeli ve klavye dostu uçbirim uygulaması.",
      "en": "A modern-looking, tabbed, keyboard-friendly terminal application for GNOME."
    },
    "description": {
      "tr": "Black Box; sade başlık çubuğu, sekme yönetimi, renk şemaları ve klavye kısayollarıyla dikkat çeker. GNOME masaüstüyle uyumlu görünümü ve hızlı açılışı vardır.",
      "en": "Black Box stands out with a clean header bar, tab management, colour schemes, and keyboard shortcuts. It has a GNOME-friendly look and opens quickly."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.raggesilver.BlackBox",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/raggesilver/blackbox",
    "usage": {
      "tr": {
        "steps": [
          "Black Box uygulamasını uygulama menüsünden veya `blackbox` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "blackbox",
            "desc": "Black Box uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Black Box from your application menu or with the `blackbox` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "blackbox",
            "desc": "Starts Black Box"
          }
        ]
      }
    }
  },
  {
    "id": "oh-my-zsh",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "Oh My Zsh",
    "license": "MIT",
    "url": "https://ohmyz.sh/",
    "tags": [
      "Zsh",
      "Kabuk",
      "Eklenti"
    ],
    "summary": {
      "tr": "Zsh yapılandırmasını yönetmek, hazır temalar ve eklentilerle kabuğu zenginleştirmek için çerçeve.",
      "en": "A framework for managing Zsh configuration and enriching the shell with ready themes and plugins."
    },
    "description": {
      "tr": "Oh My Zsh; git, Docker, geliştirme araçları ve daha birçok eklentiyi tek satırla etkinleştirmenizi sağlar. Otomatik güncelleme ve tema desteğiyle Zsh kurulumunu hızlandırır.",
      "en": "Oh My Zsh lets you enable git, Docker, development, and many other plugins with a single line. Automatic updates and theme support make setting up Zsh faster."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "sh -c \"$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)\"",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://ohmyz.sh/",
    "usage": {
      "tr": {
        "steps": [
          "Oh My Zsh aracını uçbirimde `zsh` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "zsh",
            "desc": "Oh My Zsh uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Oh My Zsh tool in a terminal with the `zsh` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "zsh",
            "desc": "Starts Oh My Zsh"
          }
        ]
      }
    }
  },
  {
    "id": "powerlevel10k",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "Powerlevel10k",
    "license": "MIT",
    "url": "https://github.com/romkatv/powerlevel10k",
    "tags": [
      "Zsh",
      "İstem",
      "Tema"
    ],
    "summary": {
      "tr": "Zsh için hızlı açılan, bilgi dolu ve yapılandırma sihirbazı sunan popüler istem teması.",
      "en": "A popular Zsh prompt theme that renders quickly, shows rich context, and includes a configuration wizard."
    },
    "description": {
      "tr": "Powerlevel10k; git durumu, komut süresi, dil sürümleri ve sistem bilgilerini şık ikonlarla gösterir. `p10k configure` sihirbazıyla görünümü birkaç soruya yanıt vererek kişiselleştirebilirsiniz.",
      "en": "Powerlevel10k shows git status, command duration, language versions, and system information with stylish icons. Run the `p10k configure` wizard to personalise the prompt in a few questions."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "git clone --depth=1 https://github.com/romkatv/powerlevel10k.git ~/powerlevel10k && echo \"source ~/powerlevel10k/powerlevel10k.zsh-theme\" >> ~/.zshrc",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/romkatv/powerlevel10k#configuration",
    "usage": {
      "tr": {
        "steps": [
          "Powerlevel10k aracını uçbirimde `p10k configure` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "p10k configure",
            "desc": "Powerlevel10k uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Powerlevel10k tool in a terminal with the `p10k configure` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "p10k configure",
            "desc": "Starts Powerlevel10k"
          }
        ]
      }
    }
  },
  {
    "id": "direnv",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "direnv",
    "license": "MIT",
    "url": "https://direnv.net/",
    "tags": [
      "Ortam değişkeni",
      "Kabuk",
      "Proje"
    ],
    "summary": {
      "tr": "Dizine girip çıktığınızda ortam değişkenlerini otomatik yükleyip kaldıran kabuk aracı.",
      "en": "A shell tool that automatically loads and unloads environment variables when entering or leaving a directory."
    },
    "description": {
      "tr": "direnv; proje klasörlerindeki `.envrc` dosyalarını okuyarak dil sürümlerini ve API anahtarlarını yalnızca ilgili projede etkinleştirir. Bash, Zsh ve Fish kabuklarına kolayca bağlanabilir.",
      "en": "direnv reads `.envrc` files in project folders and activates language versions and API keys only within that project. It hooks easily into Bash, Zsh, and Fish."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install direnv",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install direnv",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://direnv.net/",
    "usage": {
      "tr": {
        "steps": [
          "direnv aracını uçbirimde `direnv version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "direnv version",
            "desc": "direnv uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the direnv tool in a terminal with the `direnv version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "direnv version",
            "desc": "Starts direnv"
          }
        ]
      }
    }
  },
  {
    "id": "mise",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "mise",
    "license": "MIT",
    "url": "https://mise.jdx.dev/",
    "tags": [
      "Sürüm yöneticisi",
      "Ortam",
      "Görev"
    ],
    "summary": {
      "tr": "Dil çalışma zamanlarını ve proje görevlerini tek yapılandırmayla yöneten çok yönlü araç.",
      "en": "A versatile tool for managing language runtimes and project tasks from one configuration."
    },
    "description": {
      "tr": "mise; Node.js, Python, Go, Rust gibi araçların sürümlerini proje bazında otomatik kurup etkinleştirir. Ayrıca ortam değişkenleri ve görev tanımları için Makefile benzeri bir yapı sunar.",
      "en": "mise installs and activates versions of Node.js, Python, Go, Rust, and other tools per project automatically. It also offers environment variables and Makefile-like task definitions."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl https://mise.run | sh",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://mise.jdx.dev/",
    "usage": {
      "tr": {
        "steps": [
          "mise aracını uçbirimde `mise --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "mise --version",
            "desc": "mise uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the mise tool in a terminal with the `mise --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "mise --version",
            "desc": "Starts mise"
          }
        ]
      }
    }
  },
  {
    "id": "mcfly",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "McFly",
    "license": "MIT",
    "url": "https://github.com/cantino/mcfly",
    "tags": [
      "Geçmiş",
      "Arama",
      "Kabuk"
    ],
    "summary": {
      "tr": "Kabuk geçmişini bağlama duyarlı bir sinir ağıyla sıralayıp hızlı arama sağlayan araç.",
      "en": "A tool that ranks shell history with a context-aware neural network for quick searching."
    },
    "description": {
      "tr": "McFly; bulunduğunuz dizin ve son komutlara göre geçmiş önerileri sunar, Ctrl-R aramasını daha akıllı hâle getirir. Bash ve Zsh için kolayca etkinleştirilebilir.",
      "en": "McFly suggests history entries based on your current directory and recent commands, making Ctrl-R search smarter. It is easy to enable for Bash and Zsh."
    },
    "install": [
      {
        "label": "Cargo",
        "cmd": "cargo install mcfly",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/cantino/mcfly",
    "usage": {
      "tr": {
        "steps": [
          "McFly aracını uçbirimde `mcfly --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "mcfly --version",
            "desc": "McFly uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the McFly tool in a terminal with the `mcfly --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "mcfly --version",
            "desc": "Starts McFly"
          }
        ]
      }
    }
  },
  {
    "id": "gnu-screen",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "GNU Screen",
    "license": "GPL-3.0",
    "url": "https://www.gnu.org/software/screen/",
    "tags": [
      "Multiplexer",
      "Oturum",
      "CLI"
    ],
    "summary": {
      "tr": "Uçbirim oturumlarını arka planda sürdürüp bağlantı kopsa bile çalışmaya devam etmeyi sağlayan klasik çoklayıcı.",
      "en": "The classic terminal multiplexer that keeps sessions running in the background even after a connection drops."
    },
    "description": {
      "tr": "GNU Screen; tek terminal içinde birden fazla pencere açar, bölme desteği sunar ve SSH oturumlarından ayrılıp sonra yeniden bağlanmanıza olanak tanır. Sunucularda uzun işleri güvenle çalıştırmak için yaygındır.",
      "en": "GNU Screen opens multiple windows inside one terminal, supports splitting, and lets you detach from an SSH session and reconnect later. It is common for running long jobs safely on servers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install screen",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install screen",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.gnu.org/software/screen/",
    "usage": {
      "tr": {
        "steps": [
          "GNU Screen aracını uçbirimde `screen --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "screen --version",
            "desc": "GNU Screen uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the GNU Screen tool in a terminal with the `screen --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "screen --version",
            "desc": "Starts GNU Screen"
          }
        ]
      }
    }
  },
  {
    "id": "dust",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "dust",
    "license": "Apache-2.0",
    "url": "https://github.com/bootandy/dust",
    "tags": [
      "Disk kullanımı",
      "CLI",
      "Rust"
    ],
    "summary": {
      "tr": "Dizin boyutlarını anlaşılır ağaç ve renkli çubuklarla gösteren modern du alternatifi.",
      "en": "A modern du alternative that shows directory sizes as a readable tree with coloured bars."
    },
    "description": {
      "tr": "dust; en büyük dizin ve dosyaları öne çıkararak disk alanının nerede harcandığını hızla gösterir. Rust ile yazılmıştır ve sıralama, derinlik gibi seçeneklerle özelleştirilebilir.",
      "en": "dust highlights the largest directories and files so you can quickly see where disk space is going. Written in Rust, it offers sorting and depth options."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install du-dust",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install du-dust",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/bootandy/dust",
    "usage": {
      "tr": {
        "steps": [
          "dust aracını uçbirimde `dust --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "dust --version",
            "desc": "dust uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the dust tool in a terminal with the `dust --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "dust --version",
            "desc": "Starts dust"
          }
        ]
      }
    }
  },
  {
    "id": "hyperfine",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "Hyperfine",
    "license": "MIT",
    "url": "https://github.com/sharkdp/hyperfine",
    "tags": [
      "Kıyaslama",
      "Komut",
      "CLI"
    ],
    "summary": {
      "tr": "Komut satırı araçlarının çalışma süresini istatistiksel olarak ölçen kıyaslama aracı.",
      "en": "A benchmarking tool that statistically measures the execution time of command-line commands."
    },
    "description": {
      "tr": "Hyperfine; komutları ısınma turları ve tekrarlarla çalıştırarak ortalama, sapma ve min-max sürelerini raporlar. Farklı komutları karşılaştırmak ve sonuçları dışa aktarmak için idealdir.",
      "en": "Hyperfine runs commands through warm-up rounds and repetitions, reporting mean, standard deviation, and min-max timings. It is ideal for comparing commands and exporting results."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install hyperfine",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install hyperfine",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/sharkdp/hyperfine",
    "usage": {
      "tr": {
        "steps": [
          "Hyperfine aracını uçbirimde `hyperfine --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "hyperfine --version",
            "desc": "Hyperfine uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Hyperfine tool in a terminal with the `hyperfine --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "hyperfine --version",
            "desc": "Starts Hyperfine"
          }
        ]
      }
    }
  },
  {
    "id": "midnight-commander",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "Midnight Commander",
    "license": "GPL-3.0",
    "url": "https://midnight-commander.org/",
    "tags": [
      "Dosya yöneticisi",
      "TUI",
      "Çift panel"
    ],
    "summary": {
      "tr": "Çift panelli görünümüyle dosyaları kopyalayıp taşımayı hızlandıran klasik terminal dosya yöneticisi.",
      "en": "A classic terminal file manager with a two-panel view that speeds up copying and moving files."
    },
    "description": {
      "tr": "Midnight Commander (mc); klavye kısayolları, dahili düzenleyici, arşiv desteği ve uzak bağlantılar üzerinden dosya yönetimi sunar. Grafik masaüstü olmayan sunucularda da rahatça kullanılır.",
      "en": "Midnight Commander (mc) offers keyboard shortcuts, a built-in editor, archive support, and file management over remote connections. It is comfortable on servers without a graphical desktop."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mc",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mc",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://midnight-commander.org/",
    "usage": {
      "tr": {
        "steps": [
          "Midnight Commander aracını uçbirimde `mc --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "mc --version",
            "desc": "Midnight Commander uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Midnight Commander tool in a terminal with the `mc --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "mc --version",
            "desc": "Starts Midnight Commander"
          }
        ]
      }
    }
  },
  {
    "id": "ranger",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "Ranger",
    "license": "GPL-3.0",
    "url": "https://ranger.github.io/",
    "tags": [
      "Dosya yöneticisi",
      "Vim",
      "TUI"
    ],
    "summary": {
      "tr": "Vim benzeri tuş bağları ve üç sütunlu görünümle çalışan terminal dosya yöneticisi.",
      "en": "A terminal file manager with Vim-like key bindings and a three-column layout."
    },
    "description": {
      "tr": "Ranger; dizin ağacında klavyeyle hızlı gezinme, dosya önizleme ve etiketleme sunar. Python tabanlı yapılandırması ve eklentileriyle görünüm ve davranış özelleştirilebilir.",
      "en": "Ranger provides fast keyboard navigation through a directory tree, file previews, and bookmarks. Python-based configuration and plugins allow appearance and behaviour customisation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ranger",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ranger",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://ranger.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Ranger aracını uçbirimde `ranger --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "ranger --version",
            "desc": "Ranger uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Ranger tool in a terminal with the `ranger --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "ranger --version",
            "desc": "Starts Ranger"
          }
        ]
      }
    }
  },
  {
    "id": "nnn",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "nnn",
    "license": "BSD-2-Clause",
    "url": "https://github.com/jarun/nnn",
    "tags": [
      "Dosya yöneticisi",
      "Hafif",
      "TUI"
    ],
    "summary": {
      "tr": "Son derece hafif, hızlı ve eklenti dostu terminal dosya yöneticisi.",
      "en": "An extremely lightweight, fast, and plugin-friendly terminal file manager."
    },
    "description": {
      "tr": "nnn; düşük bellek kullanımıyla büyük dizinlerde anında açılır, dosya önizleme ve seçimleri toplu işleme sunar. Eklentilerle arşiv, sürüm kontrolü ve medya işlemleri eklenebilir.",
      "en": "nnn opens instantly in large directories with low memory use, offering file previews and batch operations on selections. Plugins add archive, version-control, and media handling."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nnn",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nnn",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/jarun/nnn",
    "usage": {
      "tr": {
        "steps": [
          "nnn aracını uçbirimde `nnn -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "nnn -h",
            "desc": "nnn uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the nnn tool in a terminal with the `nnn -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "nnn -h",
            "desc": "Starts nnn"
          }
        ]
      }
    }
  },
  {
    "id": "bash",
    "categoryId": "terminal",
    "subcategoryId": "shells-prompts",
    "name": "GNU Bash",
    "license": "GPL-3.0-or-later",
    "url": "https://www.gnu.org/software/bash/",
    "tags": [
      "Kabuk",
      "POSIX",
      "Betik"
    ],
    "summary": {
      "tr": "Çoğu Linux dağıtımında varsayılan olan GNU Bourne Again kabuğu.",
      "en": "The GNU Bourne Again shell, the default shell on most Linux distributions."
    },
    "description": {
      "tr": "Bash, etkileşimli komut satırı kullanımı ve betik yazımı için POSIX uyumlu özellikler, işlevler, boru hatları ve görev denetimi sunar.",
      "en": "Bash offers POSIX-compatible features, functions, pipelines and job control for interactive command-line use and scripting."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install bash",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.gnu.org/software/bash/manual/",
    "usage": {
      "tr": {
        "steps": [
          "Etkileşimli kabuk oturumu için terminalde `bash` komutunu çalıştırın.",
          "Betiklerin ilk satırına `#!/usr/bin/env bash` ekleyip dosyayı çalıştırılabilir yapın."
        ],
        "tips": [
          {
            "cmd": "bash --version",
            "desc": "Sürüm bilgisini gösterir"
          },
          {
            "cmd": "bash betik.sh",
            "desc": "Betiği çalıştırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `bash` in a terminal for an interactive shell session.",
          "Add `#!/usr/bin/env bash` to the first line of scripts and make the file executable."
        ],
        "tips": [
          {
            "cmd": "bash --version",
            "desc": "Show version information"
          },
          {
            "cmd": "bash script.sh",
            "desc": "Run a script"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-terminal",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "GNOME Terminal",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/GNOME/gnome-terminal",
    "tags": [
      "Uçbirim",
      "GNOME",
      "GTK"
    ],
    "summary": {
      "tr": "GNOME masaüstü için sekmeler, profiller ve yerelleştirme destekli uçbirim öykünücüsü.",
      "en": "The GNOME desktop terminal emulator with tabs, profiles and localisation support."
    },
    "description": {
      "tr": "GNOME Terminal, sekmeli oturumlar, profil bazlı renk ve yazı tipi ayarları ve okunabilir klavye kısayolları sunar. GNOME masaüstünün varsayılan terminal uygulamasıdır.",
      "en": "GNOME Terminal offers tabbed sessions, per-profile colour and font settings and accessible keyboard shortcuts. It is the default terminal application of the GNOME desktop."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnome-terminal",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/gnome-terminal/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gnome-terminal` komutuyla başlatın.",
          "Tercihler penceresinden yeni profiller oluşturup renk ve yazı tipini özelleştirin."
        ],
        "tips": [
          {
            "cmd": "Ctrl+Shift+T",
            "desc": "Yeni sekme açar"
          },
          {
            "cmd": "Ctrl+Shift+N",
            "desc": "Yeni pencere açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from the application menu or with `gnome-terminal`.",
          "Create new profiles from the Preferences window and customise colours and fonts."
        ],
        "tips": [
          {
            "cmd": "Ctrl+Shift+T",
            "desc": "Open a new tab"
          },
          {
            "cmd": "Ctrl+Shift+N",
            "desc": "Open a new window"
          }
        ]
      }
    }
  },
  {
    "id": "ptyxis",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Ptyxis",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/chergert/ptyxis",
    "tags": [
      "Uçbirim",
      "Wayland",
      "Konteyner"
    ],
    "summary": {
      "tr": "Konteyner ve uzak oturumlar için tasarlanmış modern GNOME uçbirim uygulaması.",
      "en": "A modern GNOME terminal application designed with containers and remote sessions in mind."
    },
    "description": {
      "tr": "Ptyxis, konteyner tabanlı geliştirme akışlarına odaklanan hafif bir terminaldir. Tercihleri profillerle yönetir ve GNOME masaüstü ile uyumlu görünüm sunar.",
      "en": "Ptyxis is a lightweight terminal focused on container-based development workflows. It manages preferences through profiles and follows the GNOME desktop look and feel."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ptyxis",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/chergert/ptyxis",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `ptyxis` komutuyla başlatın.",
          "Profil ayarlarından kabuğunuzu ve konteyner seçeneklerini yapılandırın."
        ],
        "tips": [
          {
            "cmd": "ptyxis --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from the application menu or with `ptyxis`.",
          "Configure your shell and container options from the profile settings."
        ],
        "tips": [
          {
            "cmd": "ptyxis --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "guake",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Guake",
    "license": "GPL-2.0-or-later",
    "url": "https://guake.github.io/",
    "tags": [
      "Uçbirim",
      "Açılır tavan",
      "GTK"
    ],
    "summary": {
      "tr": "Kısayol tuşuyla ekranın üstünden aşağı inen sekmeli uçbirim.",
      "en": "A tabbed drop-down terminal that slides down from the top of the screen with a shortcut."
    },
    "description": {
      "tr": "Guake, masaüstünün üst kenarına bağlı açılır bir terminal penceresi sunar. Tek tuşla gizlenip gösterilebilir ve sekmelerle birden fazla oturum barındırır.",
      "en": "Guake provides a drop-down terminal attached to the top edge of the desktop. It can be hidden and shown with a single key and holds multiple sessions in tabs."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install guake",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://guake.readthedocs.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın; terminal ekranın üstünden açılır.",
          "Kısayol tuşuyla pencereyi gizleyip gösterebilir, tercihlerden kısayolu değiştirebilirsiniz."
        ],
        "tips": [
          {
            "cmd": "F12",
            "desc": "Guake penceresini gösterir veya gizler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app; the terminal drops down from the top of the screen.",
          "Use the shortcut to hide and show the window, or change it in Preferences."
        ],
        "tips": [
          {
            "cmd": "F12",
            "desc": "Show or hide the Guake window"
          }
        ]
      }
    }
  },
  {
    "id": "yakuake",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "Yakuake",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/yakuake/",
    "tags": [
      "Uçbirim",
      "Açılır tavan",
      "KDE"
    ],
    "summary": {
      "tr": "KDE Qt araç setiyle yazılmış, ekranın üstünden inen sekmeli uçbirim.",
      "en": "A tabbed drop-down terminal built with the KDE Qt toolkit."
    },
    "description": {
      "tr": "Yakuake, KDE masaüstüne entegre açılır bir terminal sunar. Kısayolla gizlenip gösterilebilir ve sekmelerle birden fazla kabuk oturumunu yönetir.",
      "en": "Yakuake provides a drop-down terminal integrated with the KDE desktop. It can be hidden and shown with a shortcut and manages multiple shell sessions in tabs."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install yakuake",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/yakuake/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın; terminal ekranın üstünden açılır.",
          "Ayarlar menüsünden görünüm ve kısayol tercihlerini değiştirebilirsiniz."
        ],
        "tips": [
          {
            "cmd": "F12",
            "desc": "Yakuake panelini açar veya kapatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app; the terminal drops down from the top of the screen.",
          "Change appearance and shortcut preferences from the Settings menu."
        ],
        "tips": [
          {
            "cmd": "F12",
            "desc": "Open or close the Yakuake panel"
          }
        ]
      }
    }
  },
  {
    "id": "tmate",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "tmate",
    "license": "ISC",
    "url": "https://tmate.io/",
    "tags": [
      "Terminal paylaşımı",
      "tmux",
      "Uzak oturum"
    ],
    "summary": {
      "tr": "tmux tabanlı, terminal oturumunuzu SSH veya web bağlantısıyla paylaşmanızı sağlayan araç.",
      "en": "A tmux-based tool that lets you share your terminal session through SSH or a web link."
    },
    "description": {
      "tr": "tmate, çalışan bir terminal oturumunu anında başka kişilerle paylaşmak için tmux üzerine inşa edilmiştir. Oturumlar tmate sunucuları üzerinden güvenli SSH ya da web adresiyle erişilebilir.",
      "en": "tmate is built on tmux to share a running terminal session instantly. Sessions can be accessed through secure SSH or web links relayed by tmate servers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tmate",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://tmate.io/",
    "usage": {
      "tr": {
        "steps": [
          "`tmate` komutunu çalıştırarak yeni bir paylaşılabilir oturum başlatın.",
          "Ekranda beliren SSH ve web bağlantılarını paylaşarak başkalarını oturuma davet edin."
        ],
        "tips": [
          {
            "cmd": "tmate show-messages",
            "desc": "Bağlantı adreslerini yeniden gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `tmate` to start a new shareable session.",
          "Share the SSH and web links shown on screen to invite others to the session."
        ],
        "tips": [
          {
            "cmd": "tmate show-messages",
            "desc": "Show the connection links again"
          }
        ]
      }
    }
  },
  {
    "id": "yq",
    "categoryId": "terminal",
    "subcategoryId": "multiplexers-cli",
    "name": "yq",
    "license": "MIT",
    "url": "https://mikefarah.gitbook.io/yq/",
    "tags": [
      "YAML",
      "JSON",
      "CLI"
    ],
    "summary": {
      "tr": "YAML, JSON ve XML dosyalarını komut satırından sorgulamak ve düzenlemek için araç.",
      "en": "A command-line tool for querying and editing YAML, JSON and XML files."
    },
    "description": {
      "tr": "yq, jq'ya benzer sözdizimiyle YAML ve JSON belgelerini okur, dönüştürür ve yerinde günceller. Otomasyon betiklerinde yapılandırma dosyalarını işlemeyi kolaylaştırır.",
      "en": "Using jq-like syntax, yq reads, transforms and updates YAML and JSON documents in place. It simplifies configuration processing in automation scripts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install yq",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://mikefarah.gitbook.io/yq/",
    "usage": {
      "tr": {
        "steps": [
          "`yq '.anahtar' dosya.yaml` biçiminde sorgular çalıştırın.",
          "`yq -i '.anahtar = \"deger\"' dosya.yaml` komutuyla değişikliği dosyaya geri yazın."
        ],
        "tips": [
          {
            "cmd": "yq --version",
            "desc": "Sürümü gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run queries in the form `yq '.key' file.yaml`.",
          "Write the change back to the file with `yq -i '.key = \"value\"' file.yaml`."
        ],
        "tips": [
          {
            "cmd": "yq --version",
            "desc": "Show the version"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-moserial",
    "categoryId": "terminal",
    "subcategoryId": "emulators",
    "name": "GNOME moserial",
    "icon": "org.gnome.moserial",
    "license": "GPL-3.0+",
    "url": "https://wiki.gnome.org/Apps/Moserial",
    "tags": [
      "Terminal ve Kabuklar",
      "Uçbirim Öykünücüleri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Seri uçbirim",
      "en": "Serial terminal"
    },
    "description": {
      "tr": "Moserial, seri konsollarla ve gömülü aygıtlarla etkileşimde bulunmak için kullanılan seri uçbirimdir. Hem ASCII hem de onaltılık biçimlerde gelen ve giden verileri görüntülemeyi ve bu veriyi günlüklemeyi destekmektedir. Ayrıca, x, y ve z-modem dosyalarının gönderilip alınmasını desteklerken, iletişim kurduğunuz farklı aygıt yapılandırmaları arasında kolayca geçiş yapmanızı sağlayan profil desteğine de sahiptir.",
      "en": "Moserial is a serial terminal used for interacting with serial consoles and embedded devices. It supports the view of incoming and outgoing data in both ASCII and hexadecimal formats with the option to log this data. It also supports sending and receiving of x, y, and z-modem files, and has profiles to easily switch between configurations for different devices you are communicating with."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.moserial",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Moserial",
    "usage": {
      "tr": {
        "steps": [
          "GNOME moserial uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.moserial",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.moserial",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME moserial from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.moserial",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.moserial",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
