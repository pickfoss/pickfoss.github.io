window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "25-linux-terminal-tools",
    "order": 17,
    "category": "terminal-containers",
    "icon": "terminal",
    "tone": "teal",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 22,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "25 Linux Terminal Aracı ve Kullanımı: Modern CLI Araçlarıyla Daha Hızlı Çalışmak",
      "en": "25 Linux Terminal Tools and How to Use Them: Work Faster with Modern CLI Utilities"
    },
    "summary": {
      "tr": "Klasik Linux komutlarının yanına eklenen 25 modern açık kaynak terminal aracını gruplar halinde öğrenin: fzf, ripgrep, fd, zoxide, tldr, bat, eza, glow, jq, yq, btop, duf, dust, ncdu, lazygit, delta, gh, just, direnv, tmux, zellij, starship, hyperfine, entr ve xh; kurulum, örnek komutlar, kabuk entegrasyonu ve güvenlik.",
      "en": "Learn 25 modern open-source terminal tools grouped by task: fzf, ripgrep, fd, zoxide, tldr, bat, eza, glow, jq, yq, btop, duf, dust, ncdu, lazygit, delta, gh, just, direnv, tmux, zellij, starship, hyperfine, entr and xh; installation, example commands, shell integration and safety."
    },
    "highlights": {
      "tr": [
        "Arama, dosya bulma, okuma ve veri işleme için 10 modern araç",
        "Disk, sistem, Git, geliştirme ve otomasyon için 15 güçlü CLI aracı",
        "Kurulum yöntemleri, örnek komutlar ve güvenli kullanım notları",
        "Kabuk entegrasyonu, alias'lar, hız karşılaştırması ve kontrol listesi"
      ],
      "en": [
        "10 modern tools for search, file discovery, reading and data processing",
        "15 powerful CLI tools for disks, system, Git, development and automation",
        "Install methods, example commands and safe-usage notes",
        "Shell integration, aliases, benchmarking and a checklist"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Terminal",
        "CLI",
        "fzf",
        "ripgrep",
        "tmux",
        "Verimlilik"
      ],
      "en": [
        "Linux",
        "Terminal",
        "CLI",
        "fzf",
        "ripgrep",
        "tmux",
        "Productivity"
      ]
    },
    "sections": [
      {
        "id": "why-modern-cli",
        "icon": "terminal",
        "title": {
          "tr": "Neden modern terminal araçları?",
          "en": "Why modern terminal tools?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Linux'un klasik araçları (grep, find, ls, cat, du, sed, awk) hâlâ vazgeçilmezdir ve her sistemde bulunur. Modern CLI araçları ise bu işleri daha hızlı, daha okunabilir ve daha etkileşimli yapmak için yazılmış açık kaynak alternatiflerdir. Çoğu tek işi çok iyi yapar, birbirleriyle boru hattı (pipe) üzerinden birleşir ve öğrenmesi birkaç dakika sürer. Bu rehber 25 aracı beş iş grubuna ayırır ve her biri için bir kullanım örneği verir.",
              "en": "Classic Linux tools (grep, find, ls, cat, du, sed, awk) remain essential and exist on every system. Modern CLI tools are open-source alternatives built to make those jobs faster, more readable and more interactive. Most do one thing very well, compose with each other through pipes and take minutes to learn. This guide groups 25 tools into five task areas and gives one usage example for each."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Grup",
                "Araçlar",
                "Kazanç"
              ],
              "en": [
                "Group",
                "Tools",
                "Benefit"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Ara ve gez (1–5)",
                  "fzf, ripgrep, fd, zoxide, tldr",
                  "Hızlı arama, akıllı dizin geçişi, örnekli yardım"
                ],
                [
                  "Oku ve biçimlendir (6–10)",
                  "bat, eza, glow, jq, yq",
                  "Renkli okuma, JSON/YAML sorgulama, Markdown"
                ],
                [
                  "Sistemi izle (11–14)",
                  "btop, duf, dust, ncdu",
                  "Kaynak, disk ve klasör kullanımını görselleştirme"
                ],
                [
                  "Geliştir ve sürümle (15–19)",
                  "lazygit, delta, gh, just, direnv",
                  "Git, GitHub, görev ve ortam yönetimi"
                ],
                [
                  "Otomasyon ve günlük iş (20–25)",
                  "tmux, zellij, starship, hyperfine, entr, xh",
                  "Oturum, istem, ölçüm, tetikleme ve HTTP"
                ]
              ],
              "en": [
                [
                  "Search and navigate (1–5)",
                  "fzf, ripgrep, fd, zoxide, tldr",
                  "Fast search, smart directory jumping, example-based help"
                ],
                [
                  "Read and format (6–10)",
                  "bat, eza, glow, jq, yq",
                  "Syntax-highlighted reading, JSON/YAML queries, Markdown"
                ],
                [
                  "Monitor system (11–14)",
                  "btop, duf, dust, ncdu",
                  "Visualise resources, disks and folder usage"
                ],
                [
                  "Develop and version (15–19)",
                  "lazygit, delta, gh, just, direnv",
                  "Git, GitHub, task and environment management"
                ],
                [
                  "Automation and daily work (20–25)",
                  "tmux, zellij, starship, hyperfine, entr, xh",
                  "Sessions, prompts, benchmarking, triggers and HTTP"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Bu araçlar klasikleri silmez",
              "en": "These tools do not replace the classics"
            },
            "text": {
              "tr": "Bir sunucuda yalnızca POSIX araçları varsa `grep`, `find`, `du` yine çalışır. Modern araçları kişisel makinenizde ve geliştirme ortamınızda tercih edin; betiklerinizde taşınabilirlik gerekiyorsa klasik komutları kullanın.",
              "en": "On a server with only POSIX tools, `grep`, `find` and `du` still work. Prefer modern tools on your workstation and development machine; keep classic commands in scripts that need portability."
            }
          }
        ]
      },
      {
        "id": "install-tools",
        "icon": "download",
        "title": {
          "tr": "Kurulum yöntemleri ve paket adları",
          "en": "Install methods and package names"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Araçların çoğu dağıtımların paket depolarında bulunur; ancak paket adları ve sürümleri dağıtıma göre değişir. Debian/Ubuntu'da `fd-find` komutu `fdfind`, `bat` komutu `batcat` adıyla gelebilir. Bazı araçlar (starship, zellij, just, hyperfine, dust, xh) daha yeni sürümlerde depolara girmiştir; depoda yoksa resmî GitHub sürümleri veya Cargo/Go ile kurulum tercih edilebilir. Kurulum komutlarını çalıştırmadan önce kendi dağıtımınızın paket adını `apt search` veya `dnf search` ile doğrulayın.",
              "en": "Most tools are in distribution package repositories, but package names and versions vary by distro. On Debian/Ubuntu the `fd-find` binary may be `fdfind` and `bat` may be `batcat`. Some tools (starship, zellij, just, hyperfine, dust, xh) arrived in newer releases; if your repo lacks them, use official GitHub releases or Cargo/Go installs. Verify package names with `apt search` or `dnf search` before running install commands."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Debian/Ubuntu örnek kurulumu",
              "en": "Example Debian/Ubuntu installation"
            },
            "text": "# Update package lists and install tools available in your repositories\nsudo apt update\nsudo apt install -y fzf ripgrep fd-find bat eza zoxide btop duf ncdu \\\n  git-delta gh jq glow tmux direnv entr\n\n# Some packages have different binary or package names:\n# fdfind  -> fd\n# batcat  -> bat\n# yq (mikefarah) may need the official binary or snap:\nsudo snap install yq\n\n# Tools often installed via Cargo or official releases if not packaged:\n# cargo install zellij starship just hyperfine dust-cli\n\n# Verify what is available after installation\nfzf --version\nrg --version\nbatcat --version 2>/dev/null || bat --version\nfd --version 2>/dev/null || fdfind --version",
            "note": {
              "tr": "`curl | bash` tarzı kurulumlardan kaçının; resmî GitHub Releases sayfasından indirdiğiniz dosyanın özetini doğrulayın. Cargo ile kurulum yaptıysanız `~/.cargo/bin` dizininin PATH'te olduğundan emin olun.",
              "en": "Avoid `curl | bash` installs; verify checksums for files downloaded from official GitHub Releases. If you install with Cargo, make sure `~/.cargo/bin` is in your PATH."
            }
          }
        ]
      },
      {
        "id": "search-navigate",
        "icon": "search",
        "title": {
          "tr": "1–5: Arama ve gezinme araçları",
          "en": "1–5: Search and navigation tools"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "#",
                "Araç",
                "Ne yapar?",
                "Örnek komut"
              ],
              "en": [
                "#",
                "Tool",
                "What it does",
                "Example command"
              ]
            },
            "rows": {
              "tr": [
                [
                  "1",
                  "fzf",
                  "Dosya, geçmiş ve listelerde bulanık (fuzzy) arama",
                  "`ls | fzf` veya `Ctrl+R`"
                ],
                [
                  "2",
                  "ripgrep (rg)",
                  "Kod ve metin dosyalarında çok hızlı regex arama",
                  "`rg -n \"TODO\" src/`"
                ],
                [
                  "3",
                  "fd",
                  "Basit sözdizimli, hızlı dosya ve dizin bulma",
                  "`fd -e .md -x wc -l`"
                ],
                [
                  "4",
                  "zoxide",
                  "Ziyaret ettiğiniz dizinleri öğrenip akıllı `cd` yapar",
                  "`z proje` veya `zi`"
                ],
                [
                  "5",
                  "tldr",
                  "Komutlar için kısa, örnekli topluluk sayfaları",
                  "`tldr tar`"
                ]
              ],
              "en": [
                [
                  "1",
                  "fzf",
                  "Fuzzy search in files, history and lists",
                  "`ls | fzf` or `Ctrl+R`"
                ],
                [
                  "2",
                  "ripgrep (rg)",
                  "Very fast regex search in code and text",
                  "`rg -n \"TODO\" src/`"
                ],
                [
                  "3",
                  "fd",
                  "Fast file and directory finding with simple syntax",
                  "`fd -e .md -x wc -l`"
                ],
                [
                  "4",
                  "zoxide",
                  "Learns visited directories and gives a smarter `cd`",
                  "`z project` or `zi`"
                ],
                [
                  "5",
                  "tldr",
                  "Short, example-based community pages for commands",
                  "`tldr tar`"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Arama ve gezinme örnekleri",
              "en": "Search and navigation examples"
            },
            "text": "# Interactive file picker; press Enter to open in $EDITOR\nfzf --preview 'bat --color=always {}'\n\n# Search code with line numbers while respecting .gitignore\nrg -n --hidden --glob '!*.lock' 'fetch\\(' src/\n\n# Find Markdown files modified in the last 7 days\nfd -e md --changed-within 7d\n\n# Jump to a frequently used directory by a fragment of its name\nz dotfiles\n\n# Get practical examples for a command instead of a long manual\ntldr rsync",
            "note": {
              "tr": "fzf'yi `Ctrl+R` geçmiş araması ve `Ctrl+T` dosya seçimi için kabuk betiğinizle etkinleştirmeniz gerekir (çoğu paket otomatik yapar). `rg` varsayılan olarak gizli dosyaları ve `.gitignore` içindekileri atlar; gizli dosyalar için `--hidden` ekleyin.",
              "en": "Enable fzf's `Ctrl+R` history and `Ctrl+T` file finder in your shell config (most packages do this automatically). `rg` skips hidden files and `.gitignore` entries by default; add `--hidden` to include hidden files."
            }
          }
        ]
      },
      {
        "id": "read-format",
        "icon": "file-text",
        "title": {
          "tr": "6–10: Okuma, listeleme ve veri işleme",
          "en": "6–10: Reading, listing and data processing"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "#",
                "Araç",
                "Ne yapar?",
                "Örnek komut"
              ],
              "en": [
                "#",
                "Tool",
                "What it does",
                "Example command"
              ]
            },
            "rows": {
              "tr": [
                [
                  "6",
                  "bat",
                  "Dosyaları renkli, satır numaralı ve Git değişiklikleriyle gösterir",
                  "`bat README.md`"
                ],
                [
                  "7",
                  "eza",
                  "Modern `ls`: ikonlar, ağaç görünümü, izinler, Git durumu",
                  "`eza -lah --tree`"
                ],
                [
                  "8",
                  "glow",
                  "Markdown dosyalarını terminalde okunaklı gösterir",
                  "`glow README.md`"
                ],
                [
                  "9",
                  "jq",
                  "JSON sorgulama, filtreleme ve biçimlendirme",
                  "`jq '.items[].name' data.json`"
                ],
                [
                  "10",
                  "yq",
                  "YAML, JSON ve XML sorgulama (mikefarah/yq)",
                  "`yq '.services.web.image' compose.yml`"
                ]
              ],
              "en": [
                [
                  "6",
                  "bat",
                  "Shows files with colours, line numbers and Git changes",
                  "`bat README.md`"
                ],
                [
                  "7",
                  "eza",
                  "Modern `ls`: icons, tree view, permissions, Git status",
                  "`eza -lah --tree`"
                ],
                [
                  "8",
                  "glow",
                  "Renders Markdown files readably in the terminal",
                  "`glow README.md`"
                ],
                [
                  "9",
                  "jq",
                  "JSON querying, filtering and formatting",
                  "`jq '.items[].name' data.json`"
                ],
                [
                  "10",
                  "yq",
                  "YAML, JSON and XML querying (mikefarah/yq)",
                  "`yq '.services.web.image' compose.yml`"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Okuma ve JSON/YAML örnekleri",
              "en": "Reading and JSON/YAML examples"
            },
            "text": "# Read a file with syntax highlighting and plain output when piping\nbat --plain config.yaml\n\n# Long listing with icons, git status and a two-level tree\neza -lah --icons --git --tree --level=2\n\n# Render Markdown in the terminal\nglow -p README.md\n\n# Extract fields from JSON and format output compactly\njq -r '.items[] | select(.active == true) | .name' users.json\n\n# Read and update a YAML field (mikefarah yq syntax)\nyq '.services.app.environment.DEBUG = \"false\"' compose.yml",
            "note": {
              "tr": "Debian'da `bat` komutu `batcat`, `fd` komutu `fdfind` olabilir; kabuğunuzda `alias bat=batcat` ve `alias fd=fdfind` tanımlayabilirsiniz. `yq` dünyasında iki farklı proje vardır; buradaki sözdizimi mikefarah/yq içindir.",
              "en": "On Debian the `bat` binary may be `batcat` and `fd` may be `fdfind`; define `alias bat=batcat` and `alias fd=fdfind`. There are two different `yq` projects; the syntax here is for mikefarah/yq."
            }
          }
        ]
      },
      {
        "id": "system-disks",
        "icon": "activity",
        "title": {
          "tr": "11–14: Sistem ve disk izleme",
          "en": "11–14: System and disk monitoring"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "#",
                "Araç",
                "Ne yapar?",
                "Örnek komut"
              ],
              "en": [
                "#",
                "Tool",
                "What it does",
                "Example command"
              ]
            },
            "rows": {
              "tr": [
                [
                  "11",
                  "btop",
                  "CPU, RAM, disk, ağ ve süreçleri güzel bir TUI'de izler",
                  "`btop`"
                ],
                [
                  "12",
                  "duf",
                  "Bağlı diskleri ve boş alanı tablo halinde gösterir",
                  "`duf`"
                ],
                [
                  "13",
                  "dust",
                  "Dizinleri boyuta göre sıralı ve görsel gösterir",
                  "`dust`"
                ],
                [
                  "14",
                  "ncdu",
                  "Disk kullanımını etkileşimli tarar, büyük klasörleri bulur",
                  "`ncdu /var`"
                ]
              ],
              "en": [
                [
                  "11",
                  "btop",
                  "Monitors CPU, RAM, disks, network and processes in a TUI",
                  "`btop`"
                ],
                [
                  "12",
                  "duf",
                  "Shows mounted disks and free space in a table",
                  "`duf`"
                ],
                [
                  "13",
                  "dust",
                  "Shows directories by size in an ordered visual tree",
                  "`dust`"
                ],
                [
                  "14",
                  "ncdu",
                  "Interactive disk usage scanner for large folders",
                  "`ncdu /var`"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sistem ve disk inceleme",
              "en": "System and disk inspection"
            },
            "text": "# Interactive resource monitor; press q to quit\nbtop\n\n# Show filesystem usage in a readable table\nduf -hide-fs tmpfs,devtmpfs\n\n# Find the largest directories under the current folder\ndust -d 2\n\n# Scan a directory interactively and sort by size; press ? for help\nncdu -x /var",
            "note": {
              "tr": "`ncdu` ve `dust` büyük dizinlerde birkaç saniye sürebilir; `ncdu -x` tek dosya sisteminde kalır. Salt okunur büyük dizinleri taramak için `sudo` gerekebilir.",
              "en": "`ncdu` and `dust` may take a few seconds on large trees; `ncdu -x` stays on one filesystem. Scanning large read-only directories may require `sudo`."
            }
          }
        ]
      },
      {
        "id": "dev-git",
        "icon": "git-branch",
        "title": {
          "tr": "15–19: Geliştirme, Git ve proje araçları",
          "en": "15–19: Development, Git and project tools"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "#",
                "Araç",
                "Ne yapar?",
                "Örnek komut"
              ],
              "en": [
                "#",
                "Tool",
                "What it does",
                "Example command"
              ]
            },
            "rows": {
              "tr": [
                [
                  "15",
                  "lazygit",
                  "Git işlemlerini terminalde görsel TUI ile yönetir",
                  "`lazygit`"
                ],
                [
                  "16",
                  "delta (git-delta)",
                  "Git diff çıktısını renkli ve okunaklı gösterir",
                  "`git diff | delta`"
                ],
                [
                  "17",
                  "gh",
                  "GitHub depoları, PR'ları, issue'ları ve workflow'ları CLI'dan yönetir",
                  "`gh pr list`"
                ],
                [
                  "18",
                  "just",
                  "Proje görevlerini ve komut kısayollarını çalıştırır",
                  "`just build`"
                ],
                [
                  "19",
                  "direnv",
                  "Dizine girince ortam değişkenlerini otomatik yükler",
                  "`echo 'export API_URL=...' > .envrc && direnv allow`"
                ]
              ],
              "en": [
                [
                  "15",
                  "lazygit",
                  "Manages Git operations in a visual terminal TUI",
                  "`lazygit`"
                ],
                [
                  "16",
                  "delta (git-delta)",
                  "Renders Git diffs with colour and readability",
                  "`git diff | delta`"
                ],
                [
                  "17",
                  "gh",
                  "Manages GitHub repos, PRs, issues and workflows from the CLI",
                  "`gh pr list`"
                ],
                [
                  "18",
                  "just",
                  "Runs project tasks and command shortcuts",
                  "`just build`"
                ],
                [
                  "19",
                  "direnv",
                  "Loads per-directory environment variables automatically",
                  "`echo 'export API_URL=...' > .envrc && direnv allow`"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Git ve geliştirme akışı örnekleri",
              "en": "Git and development workflow examples"
            },
            "text": "# Open an interactive Git interface\nlazygit\n\n# Use delta as Git's pager for readable diffs\ngit config --global core.pager delta\ngit config --global interactive.diffFilter 'delta --color-only'\ngit diff\n\n# Authenticate GitHub CLI once, then list pull requests\ngh auth login\ngh pr list --state open\n\n# justfile example:\n# build:\n#   go build -o app ./cmd/app\njust build\n\n# direnv loads .envrc after you approve the file\necho 'export APP_ENV=development' > .envrc\ndirenv allow",
            "note": {
              "tr": "`direnv allow` o dizindeki `.envrc` dosyasının kabuğunuzda çalışmasına izin verir; kaynağı bilinmeyen depolarda `.envrc` içeriğini önce okuyun. `gh auth login` kimlik bilgilerinizi sistem anahtarlığında saklar.",
              "en": "`direnv allow` permits `.envrc` in that directory to run in your shell; read `.envrc` before allowing it in untrusted repositories. `gh auth login` stores credentials in your system keyring."
            }
          }
        ]
      },
      {
        "id": "workflow-terminal",
        "icon": "sparkles",
        "title": {
          "tr": "20–25: Oturum, istem ve günlük iş akışı",
          "en": "20–25: Sessions, prompts and daily workflow"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "#",
                "Araç",
                "Ne yapar?",
                "Örnek komut"
              ],
              "en": [
                "#",
                "Tool",
                "What it does",
                "Example command"
              ]
            },
            "rows": {
              "tr": [
                [
                  "20",
                  "tmux",
                  "Terminal oturumlarını böler, ayırır ve yeniden bağlar",
                  "`tmux new -s work`"
                ],
                [
                  "21",
                  "zellij",
                  "Modern, kullanıcı dostu terminal çoklayıcı",
                  "`zellij`"
                ],
                [
                  "22",
                  "starship",
                  "Kabuk istemini Git, dil sürümü ve durum bilgisiyle gösterir",
                  "`. ~/.bashrc` içine `eval \"$(starship init bash)\"`"
                ],
                [
                  "23",
                  "hyperfine",
                  "Komutları tekrar çalıştırıp süreleri karşılaştırır",
                  "`hyperfine 'fd pattern' 'find . -name pattern'`"
                ],
                [
                  "24",
                  "entr",
                  "Dosyalar değişince komutu yeniden çalıştırır",
                  "`fd -e py | entr -c pytest`"
                ],
                [
                  "25",
                  "xh",
                  "Kullanımı kolay, hızlı HTTP istemcisi",
                  "`xh GET https://example.com`"
                ]
              ],
              "en": [
                [
                  "20",
                  "tmux",
                  "Splits, detaches and reattaches terminal sessions",
                  "`tmux new -s work`"
                ],
                [
                  "21",
                  "zellij",
                  "Modern, user-friendly terminal multiplexer",
                  "`zellij`"
                ],
                [
                  "22",
                  "starship",
                  "Shows Git, language version and status in the shell prompt",
                  "`eval \"$(starship init bash)\"`"
                ],
                [
                  "23",
                  "hyperfine",
                  "Benchmarks commands and compares their runtimes",
                  "`hyperfine 'fd pattern' 'find . -name pattern'`"
                ],
                [
                  "24",
                  "entr",
                  "Re-runs a command when files change",
                  "`fd -e py | entr -c pytest`"
                ],
                [
                  "25",
                  "xh",
                  "Fast, friendly HTTP client",
                  "`xh GET https://example.com`"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Oturum, istem ve otomatik örnekler",
              "en": "Session, prompt and automation examples"
            },
            "text": "# Start a named tmux session, detach with Ctrl+B then d, reattach later\ntmux new -s work\ntmux attach -t work\n\n# Start zellij and let it restore or manage panes\nzellij\n\n# Add starship to your shell startup file (choose your shell)\necho 'eval \"$(starship init bash)\"' >> ~/.bashrc\n\n# Compare two commands and run each three times\nhyperfine --runs 3 'rg TODO' 'grep -R TODO .'\n\n# Watch Python files and run tests when they change\nfd -e py | entr -c pytest\n\n# Send a JSON request with xh\nxh POST https://httpbin.org/post name=Alex role=admin",
            "note": {
              "tr": "Kabuk başlangıç dosyanızı değiştirmeden önce yedekleyin (`cp ~/.bashrc ~/.bashrc.bak`). `entr` komutu borudan gelen dosya adlarını izler; ilk çalıştırmada `-r` ile mevcut süreci sonlandırabilirsiniz.",
              "en": "Back up your shell startup file before editing (`cp ~/.bashrc ~/.bashrc.bak`). `entr` watches file names from stdin; use `-r` if you want it to terminate the running process on change."
            }
          }
        ]
      },
      {
        "id": "shell-integration",
        "icon": "terminal",
        "title": {
          "tr": "Kabuk entegrasyonu, alias'lar ve kısayollar",
          "en": "Shell integration, aliases and shortcuts"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bu araçların çoğu ilk kurulumdan sonra kabuk başlangıç dosyanıza birkaç satır eklenmesini ister. Örneğin zoxide `z` komutunu, starship istem satırını, fzf ise `Ctrl+R`/`Ctrl+T` kısayollarını başlangıç dosyasından yükler. Aynı işi yapan komutlar için alias tanımlamak (örneğin `alias fd=fdfind`) Debian/Ubuntu'daki ad farklarını gizler. Değişikliklerden sonra yeni bir terminal açın veya `source ~/.bashrc` çalıştırın.",
              "en": "Most of these tools add a few lines to your shell startup file after installation. For example zoxide loads the `z` command, starship the prompt line, and fzf the `Ctrl+R`/`Ctrl+T` shortcuts. Defining aliases for renamed binaries (for example `alias fd=fdfind`) hides Debian/Ubuntu naming differences. After changes, open a new terminal or run `source ~/.bashrc`."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Güvenli kabuk yapılandırması örneği",
              "en": "Safe shell configuration example"
            },
            "text": "# Back up your shell config before editing\ncp ~/.bashrc ~/.bashrc.backup\n\n# Debian/Ubuntu binary-name aliases\nalias fd=fdfind\nalias bat=batcat\n\n# Shell integrations (add only the lines for tools you installed)\neval \"$(zoxide init bash)\"\neval \"$(starship init bash)\"\neval \"$(direnv hook bash)\"\n\n# fzf key bindings and completion (Ubuntu/Debian package path example)\n[ -f /usr/share/doc/fzf/examples/key-bindings.bash ] && \\\n  source /usr/share/doc/fzf/examples/key-bindings.bash\n\n# Reload the configuration in the current shell\nsource ~/.bashrc",
            "note": {
              "tr": "Bu satırların hepsini tek seferde eklemeyin; aracı kurdukça ekleyin. Hata alırsanız `bashrc.backup` dosyasına geri dönün ve hata mesajını inceleyin.",
              "en": "Do not add every line at once; add them as you install each tool. If something errors, restore `bashrc.backup` and inspect the error message."
            }
          }
        ]
      },
      {
        "id": "safety",
        "icon": "shield-check",
        "title": {
          "tr": "Güvenli kullanım, tuzağa düşmeme ve geri dönüş",
          "en": "Safe usage, avoiding traps and rollback"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Terminal araçları güçlüdür ama yanlış kullanıldığında veri kaybına yol açabilir. `curl | bash` ile gelen kurulum betikleri, rastgele GitHub depolarından indirilen ikili dosyalar ve kaynağı bilinmeyen kabuk eklentileri zararlı olabilir. Aliases ve `rm` gibi yıkıcı komutları genişletmeden önce ne yaptığını okuyun. Özellikle `ncdu` ile gezinirken silme tuşlarına dikkat edin; yanlışlıkla büyük bir klasörü silebilirsiniz.",
              "en": "Terminal tools are powerful but can cause data loss when misused. `curl | bash` installers, binaries from random GitHub repos and shell plugins from unknown sources can be malicious. Read what destructive aliases and commands such as `rm` do before using them. Pay attention to delete keys while navigating with `ncdu`; you can accidentally remove a large folder."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "İndirdiğiniz dosyaların sağlama toplamını (SHA-256) ve kaynağını doğrulayın.",
                "en": "Verify the checksum (SHA-256) and source of downloaded files."
              },
              {
                "tr": "`~/.bashrc` veya `~/.zshrc` dosyalarını düzenlemeden önce yedekleyin.",
                "en": "Back up `~/.bashrc` or `~/.zshrc` before editing them."
              },
              {
                "tr": "`sudo` ile çalıştırılacak komutları önce `sudo` olmadan deneyin.",
                "en": "Try commands without `sudo` before running them with `sudo`."
              },
              {
                "tr": "`git` gibi hassas dizinlerde `direnv` dosyalarını çalıştırmadan önce içeriğini okuyun.",
                "en": "Read `direnv` files before allowing them in sensitive directories."
              },
              {
                "tr": "Yeni bir aracı tek başına kurup denedikten sonra diğerine geçin.",
                "en": "Install and test one new tool at a time before moving to the next."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "`curl | bash` kolaylığı riski gizler",
              "en": "The convenience of `curl | bash` hides risk"
            },
            "text": {
              "tr": "Bir projenin resmî kurulum betiğini çalıştırsanız bile önce indirip içini okuyun: `curl -fsSL URL -o install.sh`, `less install.sh`, sonra `bash install.sh`. Bu alışkanlık, hesabınıza veya sisteminize zararlı kod çalıştırma riskini büyük ölçüde azaltır.",
              "en": "Even for an official install script, download and read it first: `curl -fsSL URL -o install.sh`, `less install.sh`, then `bash install.sh`. This habit greatly reduces the risk of running malicious code on your account or system."
            }
          }
        ]
      },
      {
        "id": "checklist",
        "icon": "list",
        "title": {
          "tr": "25 araç kontrol listesi ve sonraki adımlar",
          "en": "25 tools checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Ara ve gez: fzf, ripgrep, fd, zoxide, tldr kuruldu ve denendi.",
                "en": "Search and navigate: fzf, ripgrep, fd, zoxide and tldr are installed and tested."
              },
              {
                "tr": "Oku ve biçimlendir: bat, eza, glow, jq, yq çalışıyor.",
                "en": "Read and format: bat, eza, glow, jq and yq work."
              },
              {
                "tr": "İzle: btop, duf, dust, ncdu ile disk ve kaynakları kontrol ettim.",
                "en": "Monitor: I checked disks and resources with btop, duf, dust and ncdu."
              },
              {
                "tr": "Geliştir: lazygit, delta, gh, just, direnv kuruldu; `.envrc` güvenliği kontrol edildi.",
                "en": "Develop: lazygit, delta, gh, just and direnv are installed; `.envrc` safety was reviewed."
              },
              {
                "tr": "Günlük iş: tmux, zellij, starship, hyperfine, entr, xh denendi.",
                "en": "Daily work: tmux, zellij, starship, hyperfine, entr and xh were tested."
              },
              {
                "tr": "Kabuk yapılandırması yedeklendi ve yalnızca kurulu araçların satırları eklendi.",
                "en": "Shell config is backed up and only installed tools were added."
              },
              {
                "tr": "Kurulum kaynakları ve dosya özetleri doğrulandı.",
                "en": "Install sources and file checksums were verified."
              },
              {
                "tr": "Hangi araçların gerçekten işime yaradığını seçip diğerlerini kaldırmayı düşündüm.",
                "en": "I chose which tools actually help me and considered removing the rest."
              }
            ]
          },
          {
            "type": "links",
            "title": {
              "tr": "İlgili PickFOSS rehberleri",
              "en": "Related PickFOSS guides"
            },
            "items": [
              {
                "href": "article.html?id=linux-terminal-guide",
                "external": false,
                "label": {
                  "tr": "Linux terminal rehberi",
                  "en": "Linux terminal guide"
                },
                "text": {
                  "tr": "Temel komutlar, izinler, boru hatları, paket yöneticileri ve betik yazımı",
                  "en": "Basic commands, permissions, pipes, package managers and scripting"
                }
              },
              {
                "href": "article.html?id=docker-and-containers-guide",
                "external": false,
                "label": {
                  "tr": "Docker ve konteynerler",
                  "en": "Docker and containers"
                },
                "text": {
                  "tr": "Konteynerları komut satırından yönetmek için devam rehberi",
                  "en": "Follow-up guide to managing containers from the command line"
                }
              }
            ]
          }
        ]
      },
      {
        "id": "video-resources",
        "icon": "clapperboard",
        "title": {
          "tr": "Videolu kaynaklar ve rehberler",
          "en": "Video sources and guides"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak izleyicilerin önerdiği 12 harika komut satırı aracını tanıtır; ikinci video Türkçe olarak günlük işlerde işinize yarayacak 51 Linux komutunu hızlıca gösterir.",
              "en": "Use the two videos below to follow the written steps visually. The first introduces 12 great command-line programs recommended by viewers in English; the second quickly demonstrates 51 Linux commands useful in daily work in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "nCS4BtJ34-o",
                "url": "https://www.youtube.com/watch?v=nCS4BtJ34-o",
                "title": {
                  "tr": "12 GREAT command line programs YOU recommended!",
                  "en": "12 GREAT command line programs YOU recommended!"
                },
                "source": {
                  "tr": "The Linux Experiment (İngilizce)",
                  "en": "The Linux Experiment (English)"
                },
                "description": {
                  "tr": "Topluluk önerileriyle seçilmiş modern ve kullanışlı komut satırı programlarını tanıtır.",
                  "en": "Introduces modern, useful command-line programs selected from community recommendations."
                }
              },
              {
                "id": "qqO2Kf3l-wM",
                "url": "https://www.youtube.com/watch?v=qqO2Kf3l-wM",
                "title": {
                  "tr": "Mutlaka Bilmen Gereken 51 Linux Komutu (10 Dakikada)",
                  "en": "Mutlaka Bilmen Gereken 51 Linux Komutu (10 Dakikada)"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Türkçe olarak günlük hayatta sık kullanılan Linux terminal komutlarını hızlıca gösterir.",
                  "en": "Quickly demonstrates frequently used Linux terminal commands in Turkish."
                }
              }
            ]
          },
          {
            "type": "videos",
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "İki ek kaynak: ilki İngilizce olarak terminalde çalışma şeklini gerçekten değiştiren 10 CLI uygulamasını anlatır; ikincisi Türkçe olarak tmux ile daha verimli bir konsol kullanımını gösterir.",
              "en": "Two extras: the first covers 10 CLI apps that genuinely improve terminal workflows in English; the second demonstrates more productive terminal use with tmux in Turkish."
            },
            "items": [
              {
                "id": "EJ6uvqhKR4M",
                "url": "https://www.youtube.com/watch?v=EJ6uvqhKR4M",
                "title": {
                  "tr": "10 CLI apps that have actually improved the way I work in the terminal",
                  "en": "10 CLI apps that have actually improved the way I work in the terminal"
                },
                "source": {
                  "tr": "Dreams of Code (İngilizce)",
                  "en": "Dreams of Code (English)"
                },
                "description": {
                  "tr": "Günlük terminal iş akışını iyileştiren 10 modern CLI uygulamasını uygulamalı tanıtır.",
                  "en": "Hands-on introduction to 10 modern CLI apps that improve daily terminal workflows."
                }
              },
              {
                "id": "QH28fOQaJdo",
                "url": "https://www.youtube.com/watch?v=QH28fOQaJdo",
                "title": {
                  "tr": "Daha Verimli Bir Konsol: tmux | linuxdersleri.net",
                  "en": "Daha Verimli Bir Konsol: tmux | linuxdersleri.net"
                },
                "source": {
                  "tr": "Taylan Bildik (Türkçe)",
                  "en": "Taylan Bildik (Turkish)"
                },
                "description": {
                  "tr": "Türkçe olarak tmux oturumları, bölmeler ve verimli konsol kullanımını anlatır.",
                  "en": "Explains tmux sessions, panes and productive terminal usage in Turkish."
                }
              }
            ]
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
              "tr": "Araçların resmî belgelerine, kurulum notlarına ve örnek kullanımlarına ulaşmak için aşağıdaki sekiz güvenilir bağlantıyı kullanabilirsiniz. Her aracı kendi resmî deposundan veya dağıtım paketinden kurmayı tercih edin.",
              "en": "Use the eight trusted links below to reach official documentation, installation notes and examples. Prefer installing each tool from its official repository or distribution package."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://github.com/ibraheemdev/modern-unix",
                "external": true,
                "label": "Modern Unix",
                "text": {
                  "tr": "Klasik Unix komutlarının modern açık kaynak alternatiflerini toplayan liste.",
                  "en": "A curated list of modern open-source alternatives to classic Unix commands."
                }
              },
              {
                "href": "https://github.com/junegunn/fzf",
                "external": true,
                "label": "fzf (GitHub)",
                "text": {
                  "tr": "Bulanık arama aracının resmî deposu, kurulum ve kabuk entegrasyonu.",
                  "en": "Official repository, installation and shell integration for the fuzzy finder."
                }
              },
              {
                "href": "https://github.com/BurntSushi/ripgrep",
                "external": true,
                "label": "ripgrep (GitHub)",
                "text": {
                  "tr": "Hızlı regex arama aracının resmî belgeleri ve kullanım örnekleri.",
                  "en": "Official documentation and usage examples for the fast regex search tool."
                }
              },
              {
                "href": "https://github.com/sharkdp/bat",
                "external": true,
                "label": "bat (GitHub)",
                "text": {
                  "tr": "Renkli dosya okuyucusunun resmî deposu ve yapılandırması.",
                  "en": "Official repository and configuration for the syntax-highlighting file viewer."
                }
              },
              {
                "href": "https://github.com/eza-community/eza",
                "external": true,
                "label": "eza (GitHub)",
                "text": {
                  "tr": "Modern ls alternatifinin resmî deposu ve seçenekleri.",
                  "en": "Official repository and options for the modern ls alternative."
                }
              },
              {
                "href": "https://github.com/ajeetdsouza/zoxide",
                "external": true,
                "label": "zoxide (GitHub)",
                "text": {
                  "tr": "Akıllı cd aracının resmî deposu ve kabuk kurulumları.",
                  "en": "Official repository and shell setup for the smarter cd tool."
                }
              },
              {
                "href": "https://github.com/jesseduffield/lazygit",
                "external": true,
                "label": "lazygit (GitHub)",
                "text": {
                  "tr": "Terminal Git arayüzünün resmî deposu ve kısayolları.",
                  "en": "Official repository and shortcuts for the terminal Git interface."
                }
              },
              {
                "href": "https://github.com/tldr-pages/tldr",
                "external": true,
                "label": "tldr pages (GitHub)",
                "text": {
                  "tr": "Komutlar için kısa ve örnekli topluluk sayfaları.",
                  "en": "Short, example-based community pages for commands."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
