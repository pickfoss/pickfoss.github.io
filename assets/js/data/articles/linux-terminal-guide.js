window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "linux-terminal-guide",
    category: "terminal-containers",
    order: 26,
    icon: "terminal",
    tone: "ink",
    published: "2026-12-25",
    updated: "2026-12-25",
    readingTime: 30,
    level: {
      tr: "Başlangıç",
      en: "Beginner"
    },
    title: {
      tr: "Linux Terminaline Pratik Başlangıç: Komut Satırında Kendinizi Evinizde Hissedin",
      en: "A Practical Introduction to the Linux Terminal: Feel at Home on the Command Line"
    },
    summary: {
      tr: "Terminali korkulacak bir kara ekran olmaktan çıkarın: komut yapısı, dosya gezinme, izinler, paket yönetimi, süreçler, diskler, ağ, betikler ve güvenli çalışma alışkanlıklarıyla adım adım pratik bir yol haritası.",
      en: "Turn the terminal from a scary black screen into an everyday tool: a step-by-step, practical roadmap through command anatomy, file navigation, permissions, package management, processes, disks, networking, scripts, and safe habits."
    },
    highlights: {
      tr: [
        "Bir komutun parçaları, kısayollar ve man/tldr ile yardım alma",
        "Dosya gezinme, metin arama, borular ve yönlendirme mantığı",
        "İzinler, paket yönetimi, süreçler, systemd günlükleri ve ağ komutları",
        "İlk güvenli betik, sorun giderme tablosu ve yapıştırılabilir komut kartı"
      ],
      en: [
        "The parts of a command, keyboard shortcuts, and getting help with man/tldr",
        "File navigation, text search, pipes, and how redirection works",
        "Permissions, package management, processes, systemd logs, and networking commands",
        "A first safe script, a troubleshooting table, and a copyable command cheat sheet"
      ]
    },
    tags: {
      tr: [
        "Linux",
        "Terminal",
        "Komut Satırı",
        "Kabuk",
        "Başlangıç",
        "Verimlilik"
      ],
      en: [
        "Linux",
        "Terminal",
        "Command Line",
        "Shell",
        "Beginners",
        "Productivity"
      ]
    },
    sections: [
      {
        id: "before-you-start",
        icon: "terminal",
        title: {
          tr: "Terminalden korkmayın: neden hâlâ öğrenmeye değer?",
          en: "Do not fear the terminal: why it is still worth learning"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Terminal, masaüstü uygulamalarının yapabildiği birçok işi metin komutlarıyla yaptığınız bir arayüzdür. Sihirli değildir; siz bir komut yazarsınız, kabuk adı verilen program bu komutu yorumlar, arka plandaki araç da işi yapar. Grafik arayüzü bırakmanız gerekmez; ikisi birlikte çok daha güçlüdür.",
              en: "A terminal is an interface where you do many of the same jobs as desktop applications using text commands. There is no magic involved: you type a command, a program called the shell interprets it, and an underlying tool does the work. You do not have to abandon graphical applications; the two work better together."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Terminal bir araçtır, sınav değildir",
              en: "The terminal is a tool, not an exam"
            },
            text: {
              tr: "Her komutu ezberlemeniz gerekmez. Birkaç temel kavramı ve yardım almayı öğrendiğinizde geri kalanını ihtiyaç duydukça bulursunuz. Bu rehberdeki komutları kendi bilgisayarınızda deneyin; yanlış yazdığınızda çoğu zaman sadece bir hata mesajı görürsünüz.",
              en: "You do not need to memorize every command. Once you understand a few core ideas and how to ask for help, you can look up the rest as needed. Try the commands in this guide on your own machine; when you make a typo, you will usually just get an error message."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Grafik arayüzde yaptığınız iş", "Terminal karşılığı"],
              en: ["What you do in a GUI", "Terminal equivalent"]
            },
            rows: {
              tr: [
                ["Hangi klasörde olduğumu görmek", "pwd"],
                ["Klasördeki dosyaları listelemek", "ls -lah"],
                ["Dosyaların içinde metin aramak", "grep -rn ya da rg ile arama"],
                ["Bir uygulamayı kurmak", "sudo apt install package ya da dnf, pacman, Flatpak"],
                ["Diskte ne kadar yer kaldığını görmek", "df -h ve du -sh"],
                ["Çalışan işlemi durdurmak", "ps, htop ve kill"]
              ],
              en: [
                ["See which folder I am in", "pwd"],
                ["List the files in a folder", "ls -lah"],
                ["Search for text inside files", "grep -r or rg"],
                ["Install an application", "sudo apt install package, or dnf, pacman, Flatpak"],
                ["See how much disk space is left", "df -h and du -sh"],
                ["Stop a running process", "ps, htop, and kill"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Bir terminal uygulaması açın; dağıtımınızın varsayılan terminali yeterlidir.",
                en: "Open a terminal application; your distribution's default terminal is enough."
              },
              {
                tr: "Yönetici işlemleri için kullanıcı parolanızı bilin; sudo parolayı soracaktır.",
                en: "Know your user password for administrative tasks; sudo will ask for it."
              },
              {
                tr: "Önemli dosyalarınızı yedekleyin ve önce zararsız bir klasörde alıştırma yapın.",
                en: "Back up important files and practice in a harmless folder first."
              },
              {
                tr: "Bir komutu çalıştırmadan önce ne yapacağını anlamaya çalışın; özellikle sudo, rm ve disk komutlarında.",
                en: "Try to understand what a command does before running it, especially with sudo, rm, and disk tools."
              }
            ]
          }
        ]
      },
      {
        id: "anatomy",
        icon: "square-terminal",
        title: {
          tr: "Bir komutun anatomisi ve ilk kısayollar",
          en: "Anatomy of a command and your first shortcuts"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Terminali açtığınızda bir istem (prompt) görürsünüz: kullanıcı adı, makine adı ve bulunduğunuz klasör. Satırdaki $ işareti normal kullanıcı olduğunuzu, # işareti ise root yetkisiyle çalıştığınızı gösterir. $ veya # işaretini siz yazmazsınız; yalnızca komutu yazıp Enter'a basarsınız.",
              en: "When you open a terminal you see a prompt: your username, the machine name, and your current folder. A $ sign means you are a regular user, while # means you are working as root. You do not type the $ or #; you type the command and press Enter."
            }
          },
          {
            type: "code",
            label: {
              tr: "Kim olduğunuzu ve nerede olduğunuzu sorgulayın",
              en: "Ask who you are and where you are"
            },
            text: "whoami\nhostname\npwd\necho \"$SHELL\"",
            note: {
              tr: "echo komutu kendisine verilen metni ekrana basar. Çift tırnak içindeki $SHELL değişkeni, kullandığınız kabuğun yolunu yazdırır.",
              en: "The echo command prints the text it is given. The $SHELL variable inside double quotes prints the path of the shell you are using."
            }
          },
          {
            type: "p",
            text: {
              tr: "Genel yapı şöyledir: komut adı, ardından seçenekler ve gerekirse hedefler. ls -lah /var/log komutunda ls komuttur, -lah seçenektir (uzun biçim, gizli dosyalar ve insan okunur boyutlar) ve /var/log hedeftir. Seçeneklerin çoğunun uzun bir karşılığı da vardır: ls --all --human-readable gibi. Kısa ve uzun seçenekler aynı işi yapar.",
              en: "The general structure is a command name, then options, and targets if needed. In ls -lah /var/log, ls is the command, -lah are options (long format, hidden files, and human-readable sizes), and /var/log is the target. Most options also have a long form such as ls --all --human-readable. Short and long options do the same job."
            }
          },
          {
            type: "code",
            label: {
              tr: "Yardım istemeyi öğrenin",
              en: "Learn to ask for help"
            },
            text: "man ls\nls --help\ntldr ls",
            note: {
              tr: "man sayfasında metin içinde / ile arama yapabilir, q ile çıkabilirsiniz. tldr, man sayfasının kısa ve örnekli halidir; kurulu değilse tldr paketini kurabilirsiniz.",
              en: "Inside a man page you can search with / and quit with q. tldr is a short, example-driven version of a man page; if it is not installed, you can install the tldr package."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Kısayol", "Görevi"],
              en: ["Shortcut", "What it does"]
            },
            rows: {
              tr: [
                ["Tab", "Dosya ve komut adlarını otomatik tamamlar; çift Tab seçenekleri listeler"],
                ["Ctrl + C", "Çalışan komutu iptal eder; kopyalama değildir"],
                ["Ctrl + D", "Terminal oturumuna dosya sonu gönderir; boş satırda kabuğu kapatır"],
                ["Ctrl + L", "Ekranı temizler, geçmişi silmez"],
                ["Ctrl + R", "Geçmiş komutlarda geriye doğru arama başlatır"],
                ["Ctrl + A / Ctrl + E", "İmleci satırın başına veya sonuna taşır"],
                ["Ctrl + U / Ctrl + K", "İmleçten önceki veya sonraki kısmı keser"],
                ["Ctrl + Shift + C / V", "Çoğu terminalde metin kopyalar ve yapıştırır"]
              ],
              en: [
                ["Tab", "Auto-completes file and command names; press twice to list options"],
                ["Ctrl + C", "Cancels the running command; it is not copy"],
                ["Ctrl + D", "Sends end-of-file to the terminal; closes the shell on an empty line"],
                ["Ctrl + L", "Clears the screen without clearing history"],
                ["Ctrl + R", "Searches backward through command history"],
                ["Ctrl + A / Ctrl + E", "Moves the cursor to the start or end of the line"],
                ["Ctrl + U / Ctrl + K", "Cuts everything before or after the cursor"],
                ["Ctrl + Shift + C / V", "Copies and pastes text in most terminals"]
              ]
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Bir komuttan emin değilseniz önce açıklamasına bakın",
              en: "If you are not sure about a command, read what it does first"
            },
            text: {
              tr: "explainshell.com gibi çevrimiçi araçlar bir komut satırını parçalarına ayırıp her seçeneğin man sayfasındaki açıklamasını gösterir. Ancak internetten kopyaladığınız komutları yine de kendi bağlamınızda düşünmeden çalıştırmayın.",
              en: "Online tools such as explainshell.com break a command line into parts and show each option from its man page. Still, never run commands copied from the internet without thinking about your own context."
            }
          }
        ]
      },
      {
        id: "navigation",
        icon: "folder",
        title: {
          tr: "Neredeyim, nereye gidiyorum? Gezinme ve dosya yolları",
          en: "Where am I and where next? Navigation and paths"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta her şey tek bir kök ağacın altındadır: / en üst noktadır; /home/kullanıcı sizin ev klasörünüzdür ve ~ işareti bunun kısaltmasıdır. Bir yol / ile başlıyorsa mutlak (absolute) yoldur, bulunduğunuz yerden bağımsızdır. cd Documents gibi göreli bir yol ise şu anki klasöre göre yorumlanır.",
              en: "In Linux everything sits under one root tree: / is the top, /home/user is your home folder, and ~ is shorthand for it. A path starting with / is absolute and independent of where you currently are. A relative path such as cd Documents is interpreted from the current folder."
            }
          },
          {
            type: "code",
            label: {
              tr: "Temel gezinme komutları",
              en: "Basic navigation commands"
            },
            text: "pwd\nls -lah\ncd /etc\ncd ..\ncd ~/Downloads\ncd -\ntree -L 2 ~/Downloads",
            note: {
              tr: "cd - bir önceki klasöre döner. tree aracı kurulu değilse ilk satırlardaki ls veya find yeterlidir; tree paketini dağıtımınızın paket yöneticisiyle kurabilirsiniz.",
              en: "cd - returns to the previous folder. If tree is not installed, ls or find from earlier lines is enough; you can install the tree package with your distribution's package manager."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["İfade", "Anlamı"],
              en: ["Expression", "Meaning"]
            },
            rows: {
              tr: [
                ["/", "Dosya sisteminin kökü"],
                ["~", "Ev klasörünüz; /home/kullanıcı adınızın kısaltması"],
                [".", "Bulunduğunuz klasör"],
                ["..", "Bir üst klasör"],
                ["-", "Önceki çalışma klasörü"],
                ["*", "Sıfır veya daha fazla karakter için joker; kabuk tarafından açılır"],
                ["'...' ve \"...\"", "Boşluk veya özel karakter içeren yolları korur; tek tırnak değişken genişletmesini de engeller"]
              ],
              en: [
                ["/", "The root of the filesystem"],
                ["~", "Your home folder; short for /home/your-username"],
                [".", "The folder you are in"],
                ["..", "The parent folder"],
                ["-", "The previous working folder"],
                ["*", "Wildcard for zero or more characters, expanded by the shell"],
                ["'...' and \"...\"", "Protect paths with spaces or special characters; single quotes also block variable expansion"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Dosya adına göre güvenli arama",
              en: "Safe search by file name"
            },
            text: "find ~/Downloads -maxdepth 2 -type f -name '*.pdf'\nfind ~/Downloads -maxdepth 2 -type f -name '*.pdf' -print0 | xargs -0 ls -lh",
            note: {
              tr: "find çıktısını başka bir komuta aktarırken boşluklu dosya adlarını güvenle taşımak için -print0 ve xargs -0 kullanın. fd aracı daha kısa bir sözdizimi sunar: fd -e pdf ~/Downloads.",
              en: "When piping find output to another command, use -print0 and xargs -0 to handle filenames with spaces safely. The fd tool offers a shorter syntax: fd -e pdf ~/Downloads."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Boşluklu yolları tırnak içine alın",
              en: "Quote paths that contain spaces"
            },
            text: {
              tr: "cd ~/Documents/New Folder yazarsanız kabuk bunu iki ayrı hedef sanar. Doğrusu cd \"$HOME/Documents/New Folder\" biçimindedir. Değişkenlerde de her zaman çift tırnak kullanmak, boş değer veya boşluk yüzünden oluşan hataları azaltır.",
              en: "If you type cd ~/Documents/New Folder, the shell treats it as two separate targets. The correct form is cd \"$HOME/Documents/New Folder\". Always quoting variables also reduces errors caused by empty values or spaces."
            }
          }
        ]
      },
      {
        id: "files",
        icon: "file-text",
        title: {
          tr: "Dosya ve klasörlerle güvenli çalışma",
          en: "Working safely with files and folders"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Dosya oluşturmak, kopyalamak ve taşımak için kullanacağınız temel komutlar grafik dosya yöneticisindeki işlemlerin birebir karşılığıdır. Önemli fark, çöp kutusunun olmamasıdır: silinen dosya çoğu masaüstünde doğrudan kaldırılır. Bu yüzden silme ve taşıma komutlarında yavaş davranmak gerekir.",
              en: "The basic commands for creating, copying, and moving files map directly to actions in a graphical file manager. The important difference is that there is usually no wastebasket: a deleted file is removed immediately on most desktops. Slow down around delete and move commands."
            }
          },
          {
            type: "code",
            label: {
              tr: "Oluşturma, kopyalama ve taşıma",
              en: "Create, copy, and move"
            },
            text: "mkdir -p ~/projects/new\ntouch ~/projects/new/notes.txt\ncp ~/projects/new/notes.txt ~/projects/new/notes-copy.txt\nmv ~/projects/new/notes-copy.txt ~/projects/\nls -l ~/projects/new",
            note: {
              tr: "mkdir -p var olan klasörde hata vermez ve ara klasörleri de oluşturur. Aynı ada sahip dosyanın üzerine yazmadan önce ls ile hedefi kontrol edin; isterseniz cp -i ve mv -i kullanarak onay isteyebilirsiniz.",
              en: "mkdir -p does not fail when the folder already exists and creates intermediate folders too. Check the target with ls before overwriting an existing file; you can also use cp -i and mv -i to ask for confirmation."
            }
          },
          {
            type: "p",
            text: {
              tr: "Kısa dosyaları cat ile ekrana yazdırabilirsiniz; uzun dosyalarda less kullanmak daha rahattır. head ve tail dosyanın başından veya sonundan satır gösterir. Metin düzenlemek için nano yeni başlayanlar için yeterlidir; daha güçlü bir araç isterseniz Neovim'e bakabilirsiniz.",
              en: "You can print short files to the screen with cat; for longer files, less is more comfortable. head and tail show lines from the start or end. nano is enough for beginners editing text; if you want a more powerful editor, look at Neovim."
            }
          },
          {
            type: "code",
            label: {
              tr: "Dosya okuma ve düzenleme",
              en: "Read and edit files"
            },
            text: "cat /etc/os-release\nless /var/log/syslog\ntail -n 50 /var/log/syslog\nnano ~/projects/new/notes.txt\nbat /etc/os-release",
            note: {
              tr: "Günlük dosyalarının adı dağıtıma göre değişir; systemd kullanan sistemlerde journalctl daha güvenilir bir yoldur. bat, cat'in sözdizimi renklendirmeli ve satır numaralı modern bir alternatifidir.",
              en: "Log file names vary by distribution; on systemd systems journalctl is more reliable. bat is a modern alternative to cat with syntax highlighting and line numbers."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "rm komutunun geri dönüşü yoktur",
              en: "There is no undo for rm"
            },
            text: {
              tr: "rm file.txt genellikle doğrudan siler ve çöp kutusuna göndermez. Silmeden önce ls ile tam yolu ve jokerin neyi eşleştirdiğini kontrol edin; echo * gibi bir komut jokerin açılımını gösterebilir. Önemli verilerde silmeden önce yedek alın ve mümkünse rm -i kullanın.",
              en: "rm file.txt usually deletes directly instead of moving to a wastebasket. Before deleting, check the full path and what a wildcard expands to with ls; a command like echo * shows the expansion. Back up important data first and use rm -i where practical."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Silmeden önce pwd ve ls ile doğru klasörde olduğunuzu doğrulayın.",
                en: "Before deleting, confirm with pwd and ls that you are in the right folder."
              },
              {
                tr: "Joker karakterlerini önce ls ile deneyin, sonra silme komutunda kullanın.",
                en: "Test wildcards with ls first, then use them in a delete command."
              },
              {
                tr: "Yolları ve değişkenleri tırnak içine alın; boşluklu adlar sürpriz üretmesin.",
                en: "Quote paths and variables so spaces in names do not cause surprises."
              },
              {
                tr: "Sistem klasörlerinde root yetkisiyle dosya taşımayın veya silmeyin.",
                en: "Do not move or delete files in system folders with root privileges."
              }
            ]
          }
        ]
      },
      {
        id: "pipes",
        icon: "search",
        title: {
          tr: "Metin avı: arama, borular ve yönlendirme",
          en: "Text hunting: search, pipes, and redirection"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Unix felsefesinin en güçlü yanı, küçük araçları birbirine bağlamaktır. Her komutun standart çıktısı (stdout) ve standart hata çıktısı (stderr) vardır. Dikey çizgi | bir komutun çıktısını diğerinin girdisine gönderir; > ve >> ise çıktıyı bir dosyaya yazar.",
              en: "The strongest part of the Unix philosophy is connecting small tools together. Every command has standard output (stdout) and standard error (stderr). The vertical bar | sends one command's output into another's input, while > and >> write output to a file."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["İşaret", "Anlamı", "Dikkat"],
              en: ["Symbol", "Meaning", "Watch out"]
            },
            rows: {
              tr: [
                [">", "Çıktıyı dosyaya yazar, dosya varsa üzerine yazar", "Yanlış dosyada veri kaybı yapabilir"],
                [">>", "Çıktıyı dosyanın sonuna ekler", "Her çalıştırmada dosya büyür"],
                ["<", "Dosyayı bir komutun girdisi yapar", "Genellikle komut dosya adını kendisi alır"],
                ["|", "Bir komutun stdout'unu sonraki komuta aktarır", "stderr ayrı akar; 2>&1 ile birleştirilir"],
                ["2>", "Yalnızca hata çıktısını dosyaya yazar", "2> /dev/null hataları gizler"],
                ["2>&1", "Hata çıktısını standart çıktıya yönlendirir", "Sıra önemlidir: cmd > file 2>&1"],
                ["tee", "Çıktıyı hem ekrana hem dosyaya yazar", "sudo ile dosya yazarken kullanışlıdır"]
              ],
              en: [
                [">", "Writes output to a file, overwriting it if it exists", "Can destroy data if you pick the wrong file"],
                [">>", "Appends output to the end of a file", "The file grows on every run"],
                ["<", "Feeds a file into a command as input", "Most commands accept a file name directly"],
                ["|", "Sends one command's stdout to the next command", "stderr is separate; merge it with 2>&1"],
                ["2>", "Writes only error output to a file", "2> /dev/null hides errors"],
                ["2>&1", "Sends error output to standard output", "Order matters: cmd > file 2>&1"],
                ["tee", "Writes output to both the screen and a file", "Useful when writing files with sudo"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Metin arama ve boru kullanımı",
              en: "Text search and pipes"
            },
            text: "grep -rn 'timeout' /etc/systemd/system\nrg -n 'timeout' /etc/systemd/system\njournalctl -b --no-pager | grep -i 'error' | tail -n 20\nrg --files ~/Downloads | wc -l\ncut -d: -f1 /etc/passwd | sort",
            note: {
              tr: "grep -r özyinelemeli arar; rg (ripgrep) aynı işi çoğu zaman daha hızlı ve .gitignore kurallarına saygılı yapar. wc -l satır sayar, sort sıralar, tail -n 20 son 20 satırı gösterir.",
              en: "grep -r searches recursively; rg (ripgrep) does the same job faster and respects .gitignore rules. wc -l counts lines, sort orders them, and tail -n 20 shows the last 20 lines."
            }
          },
          {
            type: "code",
            label: {
              tr: "JSON çıktısını jq ile okumak",
              en: "Read JSON output with jq"
            },
            text: "curl -s https://api.github.com/repos/torvalds/linux | jq '.stargazers_count, .license.spdx_id'",
            note: {
              tr: "curl -s yalnızca yanıt gövdesini sessizce indirir. jq bir JSON filtresidir; nokta ile alan seçer, virgülle birden fazla alan yazdırır. Çıktıyı bir dosyaya kaydetmek için > yerine tee kullanarak ekranda da görebilirsiniz.",
              en: "curl -s silently fetches just the response body. jq is a JSON filter: dot selects fields, and a comma prints multiple fields. To save output to a file while still seeing it, use tee instead of >."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "İndirdiğiniz betiği doğrudan kabuğa borulamayın",
              en: "Do not pipe a downloaded script straight into a shell"
            },
            text: {
              tr: "curl ... | bash gibi komutlar, indirilen içeriği incelemenize fırsat vermeden çalıştırır. Önce dosyayı indirin, less veya bir editörle okuyun, ne yaptığını anladıktan ve güvendiğiniz kaynaktan geldiğinden emin olduktan sonra çalıştırın. Aynı ilke wget -O - ... | sh için de geçerlidir.",
              en: "Commands such as curl ... | bash execute downloaded content before you can inspect it. Download the file first, read it with less or an editor, and only run it after you understand what it does and trust the source. The same applies to wget -O - ... | sh."
            }
          }
        ]
      },
      {
        id: "permissions",
        icon: "key",
        title: {
          tr: "İzinler, kullanıcılar ve sudo: kim neyi yapabilir?",
          en: "Permissions, users, and sudo: who can do what?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta her dosyanın bir sahibi, bir grubu ve diğer kullanıcılar için izinleri vardır. ls -l çıktısındaki -rw-r--r-- gibi dizeyi üçerli gruplar halinde okumak kolaydır: sahip, grup ve diğerleri. Harfler okuma (r), yazma (w) ve çalıştırma (x) izinlerini gösterir. Klasörlerde x izni, klasörün içine girme ve içindekilere erişme yetkisi anlamına gelir.",
              en: "Every file in Linux has an owner, a group, and permissions for others. The string in ls -l output such as -rw-r--r-- is easy to read in groups of three: owner, group, and others. The letters stand for read (r), write (w), and execute (x). On folders, x means permission to enter the folder and reach its contents."
            }
          },
          {
            type: "code",
            label: {
              tr: "İzinleri okumak ve değiştirmek",
              en: "Read and change permissions"
            },
            text: "ls -l ~/projects/new/notes.txt\nstat ~/projects/new/notes.txt\nchmod u+x script.sh\nchmod 600 ~/.ssh/config\nchown $USER:$USER file.txt",
            note: {
              tr: "chmod u+x yalnızca sahibe çalıştırma izni ekler. chmod 600 dosyayı yalnızca sahibin okuyup yazabileceği hale getirir; SSH anahtarları ve özel yapılandırmalar için uygundur.",
              en: "chmod u+x adds execute permission only for the owner. chmod 600 makes a file readable and writable only by its owner; it suits SSH keys and private configuration files."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Sayısal değer", "Anlamı", "Tipik kullanım"],
              en: ["Numeric value", "Meaning", "Typical use"]
            },
            rows: {
              tr: [
                ["644", "Sahip okur/yazar, diğerleri okur", "Normal belgeler ve yapılandırmalar"],
                ["600", "Yalnızca sahip okur/yazar", "SSH özel anahtarı, parola dosyaları"],
                ["755", "Sahip her şeyi yapar, diğerleri okur/çalıştırır", "Çalıştırılabilir betikler ve klasörler"],
                ["700", "Yalnızca sahip her şeyi yapar", "Özel klasörler, ~/.ssh gibi"],
                ["777", "Herkes yazar ve çalıştırır", "Kaçınılmalı: güvenlik açığı yaratır"]
              ],
              en: [
                ["644", "Owner reads and writes; others read", "Regular documents and configuration files"],
                ["600", "Only the owner reads and writes", "SSH private keys, secret files"],
                ["755", "Owner does everything; others read and execute", "Executable scripts and folders"],
                ["700", "Only the owner does everything", "Private folders such as ~/.ssh"],
                ["777", "Everyone can write and execute", "Avoid: it creates a security hole"]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "sudo, tek bir komutu root yetkisiyle çalıştırır ve sizden parolanızı ister. Sürekli root olarak oturum açmak yerine sudo kullanmak, hem hataların etkisini sınırlar hem de sistemde kimin ne yaptığının izini bırakır. Sistem dosyalarını yalnızca gerçekten gerekliyse ve ne yaptığınızı biliyorsanız değiştirin.",
              en: "sudo runs a single command with root privileges and asks for your password. Using sudo instead of staying logged in as root limits the impact of mistakes and leaves an audit trail of who did what. Modify system files only when truly necessary and when you know what you are doing."
            }
          },
          {
            type: "code",
            label: {
              tr: "Küçük bir betiği çalıştırılabilir yapmak",
              en: "Make a small script executable"
            },
            text: "#!/usr/bin/env bash\nset -euo pipefail\necho \"Hello $USER\"",
            note: {
              tr: "Bu içeriği nano hello.sh ile bir dosyaya yazın. İlk satır hangi yorumlayıcının kullanılacağını söyler; set -euo pipefail, hata durumunda erken çıkma ve tanımsız değişkenleri yakalama gibi güvenli varsayılanlar sağlar.",
              en: "Write this content to a file using nano hello.sh. The first line selects the interpreter; set -euo pipefail provides safe defaults such as exiting on errors and catching undefined variables."
            }
          },
          {
            type: "code",
            label: {
              tr: "Betiği çalıştırma",
              en: "Run the script"
            },
            text: "nano hello.sh\nchmod +x hello.sh\n./hello.sh",
            note: {
              tr: "./ dosyanın bulunduğu klasördeki betiği çalıştırır. ./ koymadan yalnızca dosya adını yazarsanız kabuk çalıştırılabilirleri PATH içinde arar ve büyük olasılıkla bulamaz.",
              en: "./ runs the script from the current folder. Without ./, the shell searches PATH for executables and most likely will not find it."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "sudo'yu alışkanlık haline getirmeyin",
              en: "Do not make sudo a habit"
            },
            text: {
              tr: "Bir komut izin hatası verdiğinde refleks olarak başına sudo eklemek yerine nedenini anlayın. chmod 777 veya chown -R ile sistem klasörlerinin sahipliğini değiştirmek, sonradan düzeltilmesi zor sorunlara yol açar. Yabancı kaynaklardan kopyaladığınız sudo komutlarını çalıştırmadan önce mutlaka okuyun.",
              en: "When a command reports a permission error, understand why instead of reflexively prefixing it with sudo. Running chmod 777 or changing ownership of system folders with chown -R causes problems that are hard to undo. Always read sudo commands copied from unfamiliar sources before running them."
            }
          }
        ]
      },
      {
        id: "packages",
        icon: "package",
        title: {
          tr: "Paket yönetimi: apt, dnf, pacman ve Flatpak",
          en: "Package management: apt, dnf, pacman, and Flatpak"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta uygulamaların çoğu dağıtımın paket yöneticisiyle kurulur. Paket yöneticisi bağımlılıkları çözer, imzaları doğrular ve güncellemeleri yönetir. Komutlar dağıtımdan dağıtıma değişir; hangi komutu kullandığınızı bilmek, sağdan soldan kopyalanan talimatların neden çalışmadığını da açıklar. Flatpak ise dağıtımdan bağımsız, sandbox içinde çalışan uygulamalar sunar.",
              en: "Most applications on Linux are installed through your distribution's package manager. It resolves dependencies, verifies signatures, and manages updates. Commands differ between distributions, and knowing which one you use explains why instructions copied from elsewhere may not work. Flatpak provides distribution-independent applications that run in a sandbox."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Aile / sistem", "Güncelleme", "Kurulum", "Kaldırma"],
              en: ["Family / system", "Update", "Install", "Remove"]
            },
            rows: {
              tr: [
                ["Debian, Ubuntu, Mint", "sudo apt update && sudo apt upgrade", "sudo apt install package", "sudo apt remove package"],
                ["Fedora", "sudo dnf upgrade --refresh", "sudo dnf install package", "sudo dnf remove package"],
                ["Arch, Manjaro, CachyOS", "sudo pacman -Syu", "sudo pacman -S package", "sudo pacman -Rns package"],
                ["openSUSE", "sudo zypper refresh && sudo zypper update", "sudo zypper install package", "sudo zypper remove package"],
                ["Flatpak", "flatpak update", "flatpak install flathub app.id", "flatpak uninstall app.id"]
              ],
              en: [
                ["Debian, Ubuntu, Mint", "sudo apt update && sudo apt upgrade", "sudo apt install package", "sudo apt remove package"],
                ["Fedora", "sudo dnf upgrade --refresh", "sudo dnf install package", "sudo dnf remove package"],
                ["Arch, Manjaro, CachyOS", "sudo pacman -Syu", "sudo pacman -S package", "sudo pacman -Rns package"],
                ["openSUSE", "sudo zypper refresh && sudo zypper update", "sudo zypper install package", "sudo zypper remove package"],
                ["Flatpak", "flatpak update", "flatpak install flathub app.id", "flatpak uninstall app.id"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Paket arama ve kurma örneği",
              en: "Example package search and install"
            },
            text: "apt search terminal\napt show alacritty\nsudo apt install alacritty\nflatpak remotes\nflatpak search kitty\nflatpak install flathub org.mozilla.firefox",
            note: {
              tr: "Paket adları dağıtımlara göre değişebilir; apt show veya dnf info ile paketin ne olduğuna ve boyutuna bakın. Flatpak uygulama kimlikleri genellikle org.mozilla.firefox gibi ters alan adı biçimindedir ve flathub deposu önceden eklenmiş olmalıdır.",
              en: "Package names vary between distributions; use apt show or dnf info to inspect a package and its size. Flatpak application IDs usually look like reverse domain names such as org.mozilla.firefox, and the flathub remote must already be added."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Güncelleme sonrası yeniden başlatmayı unutmayın",
              en: "Remember to reboot after updates"
            },
            text: {
              tr: "Çekirdek veya sistem kütüphaneleri güncellendiğinde eski sürüm çalışmaya devam edebilir. Güncellemelerden sonra yeniden başlatmak ya da /var/run/reboot-required dosyasının varlığına bakmak iyi bir alışkanlıktır. Farklı dağıtımların komutlarını aynı sisteme karıştırmayın; kurduğunuz paketin kaynağını ve sürümünü takip edin.",
              en: "After the kernel or system libraries are updated, the old versions may keep running. Rebooting after updates, or checking for /var/run/reboot-required, is a good habit. Do not mix commands from different distributions on the same system; keep track of where each package came from and which version is installed."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili uygulamalar",
              en: "Related applications"
            },
            items: [
              {
                href: "app.html?id=flatpak",
                label: "Flatpak",
                text: {
                  tr: "Dağıtımdan bağımsız masaüstü uygulamaları ve sandbox izinleri",
                  en: "Distribution-independent desktop apps and sandbox permissions"
                }
              },
              {
                href: "app.html?id=distrobox",
                label: "Distrobox",
                text: {
                  tr: "Başka dağıtımların araçlarını ana sistemle bütünleşik çalıştırma",
                  en: "Run another distribution's tools integrated with your main system"
                }
              }
            ]
          }
        ]
      },
      {
        id: "processes",
        icon: "activity",
        title: {
          tr: "Süreçler, servisler ve günlükler",
          en: "Processes, services, and logs"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Çalışan her program bir süreçtir (process) ve bir PID numarasına sahiptir. Bir program donduğunda ya da çok fazla kaynak tükettiğinde önce hangi süreç olduğunu görmek, sonra ona nazikçe sonlanma sinyali göndermek gerekir. kill komutu isim değil PID alır; pkill ve pgrep ise isimle çalışır.",
              en: "Every running program is a process with a PID number. When a program freezes or consumes too many resources, first identify the process, then send it a polite termination signal. The kill command takes a PID, while pkill and pgrep work with names."
            }
          },
          {
            type: "code",
            label: {
              tr: "Süreçleri görmek ve durdurmak",
              en: "Inspect and stop processes"
            },
            text: "ps aux\nhtop\nbtop\npgrep -a firefox\nkill -TERM 1234\npkill -f firefox",
            note: {
              tr: "1234 örnek bir PID'dir; kendi sisteminizde pgrep veya htop çıktısındaki numarayı kullanın. Önce SIGTERM (15) gönderin; program kaydetme şansı bulur. SIGKILL (9) son çaredir ve kaydedilmemiş veriyi kaybettirebilir.",
              en: "1234 is an example PID; use the number from pgrep or htop on your own system. Send SIGTERM (15) first so the program can save its work. SIGKILL (9) is a last resort and can lose unsaved data."
            }
          },
          {
            type: "p",
            text: {
              tr: "Modern Linux sistemlerinin çoğu servisleri systemd ile yönetir. systemctl servisi başlatır, durdurur veya önyüklemede otomatik başlamasını sağlar; journalctl ise o servisin günlüklerini okur. Hizmet adları dağıtıma göre farklı olabilir: SSH servisi Debian/Ubuntu'da ssh, Fedora ve Arch'ta sshd olabilir.",
              en: "Most modern Linux systems manage services with systemd. systemctl starts, stops, or enables a service at boot, while journalctl reads its logs. Service names can differ by distribution: the SSH service may be ssh on Debian/Ubuntu and sshd on Fedora and Arch."
            }
          },
          {
            type: "code",
            label: {
              tr: "systemd servisleri ve günlükleri",
              en: "systemd services and logs"
            },
            text: "systemctl status ssh\nsudo systemctl restart ssh\nsudo systemctl enable --now docker\njournalctl -u docker -n 100 --no-pager\njournalctl -f",
            note: {
              tr: "systemctl status çalışmayan bir serviste nedeni de gösterir. journalctl -u yalnızca o servise ait kayıtları getirir; -f canlı takip eder, -b ise yalnızca bu önyüklemeden itibaren gösterir. root gerektiren komutlarda servis adını kendi sisteminizde systemctl list-units --type=service ile doğrulayın.",
              en: "systemctl status also shows why a service failed. journalctl -u returns only that service's entries, -f follows live, and -b shows only the current boot. For commands requiring root, confirm the service name on your own system with systemctl list-units --type=service."
            }
          },
          {
            type: "p",
            text: {
              tr: "Uzun süren bir işi terminalden çıkmadan sürdürmek için tmux veya Zellij kullanabilirsiniz. Bu çoklayıcılar oturumu arka planda tutar; SSH bağlantınız kopsa bile içerideki işlem çalışmaya devam eder ve sonra aynı oturuma bağlanırsınız.",
              en: "To keep a long-running job alive without staying in the terminal, use tmux or Zellij. These multiplexers keep the session in the background; even if your SSH connection drops, the process keeps running and you can reattach later."
            }
          },
          {
            type: "code",
            label: {
              tr: "tmux ile kalıcı oturum",
              en: "A persistent session with tmux"
            },
            text: "tmux new -s work\ntmux ls\ntmux attach -t work",
            note: {
              tr: "Oturumdan ayrılmak için önce Ctrl + B tuşlarına basıp ardından D'ye basın. Bu, işlemi öldürmez; tmux ls listesinde oturum görünmeye devam eder. Tüm oturumu kapatmak için çalışan kabuklarda exit yazın.",
              en: "To detach from a session, press Ctrl + B then D. This does not kill the process; the session stays visible in tmux ls. To close the whole session, exit the running shells."
            }
          }
        ]
      },
      {
        id: "disks-network",
        icon: "hard-drive",
        title: {
          tr: "Diskler, ağ ve uzak sunucu: df, ssh, rsync",
          en: "Disks, network, and remote servers: df, ssh, rsync"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Disk dolduğunda sistem tuhaf davranmaya başlar; hangi bölümün dolduğunu df -h, hangi klasörün büyük olduğunu du -sh gösterir. lsblk -f ise diskleri, bölümleri ve dosya sistemlerini ağaç yapısında listeler. Bu komutlar veri değiştirmez; disk işlemlerine girişmeden önce hangi aygıtın hangi bölüm olduğunu netleştirmek için mutlaka kullanılmalıdır.",
              en: "When a disk fills up, the system starts behaving strangely; df -h shows which partition is full, and du -sh shows which folder is large. lsblk -f lists disks, partitions, and filesystems as a tree. These commands do not modify data, and you should always use them to identify the exact device before making disk changes."
            }
          },
          {
            type: "code",
            label: {
              tr: "Disk kullanımını incelemek",
              en: "Inspect disk usage"
            },
            text: "df -h\ndu -sh ~/Downloads/*\nlsblk -f\ndu -ah ~/Downloads | sort -h | tail -n 10",
            note: {
              tr: "du komutu büyük bir ev klasöründe biraz sürebilir. sort -h insan okunur boyutları (K, M, G) doğru sıralar; tail -n 10 en büyük 10 kaydı gösterir.",
              en: "du can take a moment on a large home folder. sort -h orders human-readable sizes (K, M, G) correctly, and tail -n 10 shows the ten largest entries."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Aygıt adlarına doğrudan yazmayın",
              en: "Never write directly to device names"
            },
            text: {
              tr: "/dev/sda veya /dev/nvme0n1 gibi adlar bir bölüm değil, tüm diski temsil eder. yanlış aygıta yazmak ya da biçimlendirmek verileri anında yok eder. Disk bölümleme, mkfs ve dd gibi komutlardan önce yedek alın, lsblk çıktısını ve aygıt adını iki kez doğrulayın; emin değilseniz grafik araç ya da kurulum rehberini kullanın.",
              en: "Names such as /dev/sda or /dev/nvme0n1 represent a whole disk, not a partition. Writing to or formatting the wrong device destroys data immediately. Before partitioning, mkfs, or dd, back up, double-check lsblk output and the device name, and if unsure use a graphical tool or the installation guide."
            }
          },
          {
            type: "p",
            text: {
              tr: "Ağ sorunlarını ayıklamak için ip adresinizi, bağlantıyı, açık portları ve DNS yanıtını sırayla kontrol edersiniz. tarayıcı bir siteyi açmıyorsa önce DNS'in çalışıp çalışmadığına, sonra giden bağlantıya ve en son uygulamanın kendisine bakmak sorunun yerini daraltır.",
              en: "To debug network problems, check your IP address, connectivity, listening ports, and DNS answers in order. If a browser cannot open a site, first check whether DNS resolves, then outbound connectivity, and finally the application itself."
            }
          },
          {
            type: "code",
            label: {
              tr: "Temel ağ kontrolleri",
              en: "Basic network checks"
            },
            text: "ip -br a\nip route\nping -c 4 1.1.1.1\nping -c 4 example.com\nss -tulpn\ncurl -I https://pickfoss.github.io\ndig +short pickfoss.github.io",
            note: {
              tr: "ip -br a arayüzleri özetler. ss -tulpn dinleyen TCP/UDP portlarını ve varsa süreçlerini gösterir. curl -I yalnızca HTTP başlıklarını ister; TLS sertifikası ve yanıt kodu hakkında hızlı fikir verir.",
              en: "ip -br a summarizes interfaces. ss -tulpn shows listening TCP/UDP ports and their processes where permitted. curl -I requests only HTTP headers and quickly reveals the status code and TLS details."
            }
          },
          {
            type: "code",
            label: {
              tr: "SSH anahtarıyla uzak bağlantı ve rsync yedeği",
              en: "Remote access with an SSH key and an rsync backup"
            },
            text: "ssh-keygen -t ed25519 -C 'you@example.com'\nssh-copy-id user@server\nssh user@server\nrsync -avz --progress ~/Documents/ user@server:/home/user/Backups/",
            note: {
              tr: "ssh-keygen parola yerine geçen bir anahtar çifti üretir; özel anahtara mutlaka bir parola cümlesi koyun. ssh-copy-id açık anahtarı sunucuya ekler. rsync ise yalnızca değişen parçaları kopyalar; ilk bağlantıda sunucu parmak izini onaylamanız istenir.",
              en: "ssh-keygen creates a key pair that replaces password login; always protect the private key with a passphrase. ssh-copy-id adds the public key to the server. rsync copies only changed parts; on the first connection you will be asked to confirm the server fingerprint."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "rsync'te sondaki eğik çizgi fark yaratır",
              en: "The trailing slash matters in rsync"
            },
            text: {
              tr: "source/ biçimindeki eğik çizgi, kaynak klasörün içeriğini hedefin içine kopyalar. Eğik çizgi yoksa kaynak klasörün kendisi hedefin altında oluşturulur. İlk denemede --dry-run ekleyerek nelerin kopyalanacağını önce görebilirsiniz.",
              en: "A trailing slash on source/ copies the contents of the source folder into the destination. Without the slash, the source folder itself is created under the destination. Add --dry-run on the first try to preview what will be copied."
            }
          },
          {
            type: "links",
            title: {
              tr: "Daha fazlası",
              en: "Go deeper"
            },
            items: [
              {
                href: "article.html?id=build-your-own-home-server",
                label: {
                  tr: "Kendi ev sunucunu kur",
                  en: "Build your own home server"
                },
                text: {
                  tr: "SSH sertleştirme, Docker Compose, Tailscale, Caddy ve 3-2-1 yedekleme",
                  en: "SSH hardening, Docker Compose, Tailscale, Caddy, and 3-2-1 backups"
                }
              },
              {
                href: "article.html?id=privacy-and-security-guide",
                label: {
                  tr: "Gizlilik ve güvenlik rehberi",
                  en: "Privacy and security guide"
                },
                text: {
                  tr: "VPN, DNS, şifreleme, ağ güvenliği ve olay müdahalesi",
                  en: "VPN, DNS, encryption, network security, and incident response"
                }
              }
            ]
          }
        ]
      },
      {
        id: "productivity",
        icon: "sparkles",
        title: {
          tr: "Terminali kendinize benzetin: kabuklar, alias ve araçlar",
          en: "Make the terminal yours: shells, aliases, and tools"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Sık yazdığınız uzun komutları kısaltmak için alias tanımlayabilirsiniz. alias komutu yalnızca o oturumda geçerlidir; kalıcı olması için ~/.bashrc veya ~/.zshrc dosyasına eklenmelidir. Bu dosyalar kabuk her açıldığında okunur; değiştirdikten sonra source ~/.bashrc ile hemen uygulayabilirsiniz.",
              en: "You can define aliases to shorten commands you type often. An alias lasts only for that session; to make it permanent, add it to ~/.bashrc or ~/.zshrc. Those files are read each time the shell starts, and you can apply changes immediately with source ~/.bashrc."
            }
          },
          {
            type: "code",
            label: {
              tr: "Faydalı takma adlar (alias) ve bir fonksiyon",
              en: "Useful aliases and a function"
            },
            text: "alias ll='ls -lah'\nalias gs='git status'\nalias update='sudo apt update && sudo apt upgrade'\nmkcd() {\n  mkdir -p \"$1\" && cd \"$1\"\n}\nsource ~/.bashrc",
            note: {
              tr: "Takma adlar yalnızca basit metin değiştirme yapar; argüman ve mantık gerektiğinde fonksiyon kullanmak daha doğrudur. update örneği Debian/Ubuntu içindir; kendi dağıtımınızın komutunu yazın. Yapılandırma dosyanızı düzenlemeden önce kopyasını alın.",
              en: "Aliases only substitute simple text; when you need arguments and logic, use a function. The update example is for Debian/Ubuntu; use your own distribution's command. Back up your configuration file before editing it."
            }
          },
          {
            type: "p",
            text: {
              tr: "Modern terminal araçları günlük işleri daha okunur ve hızlı hale getirir. Hepsi birden kurmak zorunda değilsiniz; önce en çok işinize yarayacak birini seçin, birkaç gün kullanın, alışkanlığınıza uyuyorsa yanına bir tane daha ekleyin. Kabuk değiştirmek de kişisel bir tercihtir; Fish kolay başlangıç, Zsh ise geniş eklenti ekosistemi sunar.",
              en: "Modern terminal tools make daily work more readable and faster. You do not have to install them all at once; pick one useful tool first, use it for a few days, and add another only if it fits your habits. Changing your shell is also a personal preference: Fish is friendly for beginners, while Zsh offers a broad plugin ecosystem."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Yerine geçtiği klasik araç", "Ne kazandırır?"],
              en: ["Tool", "Classic tool it replaces", "What it adds"]
            },
            rows: {
              tr: [
                ["ripgrep (rg)", "grep -r", "Hızlı arama, .gitignore farkındalığı, sade sözdizimi"],
                ["fd", "find", "Kısa ve sezgisel dosya arama sözdizimi"],
                ["bat", "cat", "Sözdizimi renklendirme, satır numaraları, Git işaretleri"],
                ["eza", "ls", "Renk, simge, Git durumu ve ağaç görünümü"],
                ["fzf", "Elle geçmiş arama", "Bulanık arama ile dosya, komut ve çıktı seçimi"],
                ["zoxide", "cd", "Sık kullandığınız klasörlere akıllı zıplama"],
                ["btop", "top", "Grafiksel, renkli ve kolay okunur sistem izleme"],
                ["Starship", "Eski kabuk istemi", "Kabuktan bağımsız, Git durumlu modern istem"]
              ],
              en: [
                ["ripgrep (rg)", "grep -r", "Fast search, .gitignore awareness, clean syntax"],
                ["fd", "find", "Short, intuitive file search syntax"],
                ["bat", "cat", "Syntax highlighting, line numbers, Git markers"],
                ["eza", "ls", "Colors, icons, Git status, and tree view"],
                ["fzf", "Manual history search", "Fuzzy selection for files, commands, and output"],
                ["zoxide", "cd", "Smart jumping to folders you use often"],
                ["btop", "top", "Graphical, colorful, and readable system monitoring"],
                ["Starship", "Old shell prompt", "Shell-agnostic modern prompt with Git status"]
              ]
            }
          },
          {
            type: "links",
            title: {
              tr: "Denemeye değer uygulamalar",
              en: "Applications worth trying"
            },
            items: [
              {
                href: "app.html?id=alacritty",
                label: "Alacritty",
                text: {
                  tr: "GPU hızlandırmalı, hızlı ve sade uçbirim",
                  en: "GPU-accelerated, fast, and simple terminal"
                }
              },
              {
                href: "app.html?id=kitty",
                label: "Kitty",
                text: {
                  tr: "Sekmeler, bölünmüş pencereler ve görsel önizleme destekli uçbirim",
                  en: "Terminal with tabs, splits, and image previews"
                }
              },
              {
                href: "app.html?id=zellij",
                label: "Zellij",
                text: {
                  tr: "Rust ile yazılmış, eklenti destekli terminal çalışma alanı",
                  en: "Rust-based terminal workspace with plugin support"
                }
              },
              {
                href: "app.html?id=starship",
                label: "Starship",
                text: {
                  tr: "Her kabukta çalışan minimal ve bilgilendirici istem",
                  en: "Minimal, informative prompt that works in any shell"
                }
              },
              {
                href: "app.html?id=fish",
                label: "Fish",
                text: {
                  tr: "Kutudan çıktığı haliyle öneri ve renk sunan kullanıcı dostu kabuk",
                  en: "Friendly shell with suggestions and colors out of the box"
                }
              },
              {
                href: "app.html?id=zsh",
                label: "Zsh",
                text: {
                  tr: "Güçlü tamamlama ve geniş eklenti ekosistemine sahip kabuk",
                  en: "Shell with powerful completion and a large plugin ecosystem"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Kabuk yapılandırmanızı yedekleyin",
              en: "Back up your shell configuration"
            },
            text: {
              tr: "~/.bashrc, ~/.zshrc ve ~/.config klasörü zamanla değerli hale gelir. Bu dosyaları bir Git deposunda tutmak veya düzenli yedeklemek, yeni bir bilgisayara geçtiğinizde tercihlerinizi yanınızda taşımanızı sağlar. Bir yapılandırma dosyasını değiştirmeden önce kopyasını alın; hatalı bir satır kabuğun açılmasını zorlaştırabilir.",
              en: "~/.bashrc, ~/.zshrc, and ~/.config become valuable over time. Keeping them in a Git repository or backing them up regularly lets you carry your preferences to a new computer. Copy a configuration file before editing it; one bad line can make it hard to start a shell."
            }
          }
        ]
      },
      {
        id: "scripts",
        icon: "code",
        title: {
          tr: "İlk betiğiniz: tekrar eden işleri otomatikleştirme",
          en: "Your first script: automating repetitive work"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir betik, kabuğun satır satır çalıştırdığı komutların bir metin dosyasında saklanmış halidir. Tekrar tekrar yazdığınız üç dört komutu tek bir dosyaya koymak bile zaman kazandırır ve hatayı azaltır. Betiği paylaşacaksanız veya düzenli çalıştıracaksanız açıklayıcı değişken adları ve hata kontrolü kullanmak önemlidir.",
              en: "A script is simply a text file holding commands the shell runs line by line. Saving three or four commands you type repeatedly in one file saves time and reduces mistakes. If you plan to share or schedule the script, use clear variable names and error checking."
            }
          },
          {
            type: "code",
            label: {
              tr: "Örnek: tarihli bir belge yedeği (backup.sh)",
              en: "Example: a dated document backup (backup.sh)"
            },
            text: "#!/usr/bin/env bash\nset -euo pipefail\n\nsource=\"$HOME/Documents\"\ntarget=\"$HOME/Backups/documents-$(date +%F)\"\nmkdir -p \"$target\"\nrsync -av \"$source/\" \"$target/\"\necho 'Backup complete:' \"$target\"",
            note: {
              tr: "Değişkenleri çift tırnak içinde kullanmak boşluklu yollarda sorun çıkmamasını sağlar. Bu betik yalnızca ekleme ve güncelleme yapar; hedefteki fazla dosyaları silmez. rsync komutuna --delete eklemeden önce ne yaptığını ve hedef klasörü iki kez kontrol edin.",
              en: "Quoting variables prevents trouble with paths containing spaces. This script only adds and updates files; it does not delete extra files at the destination. Before adding --delete to rsync, verify twice what it does and which destination folder it targets."
            }
          },
          {
            type: "code",
            label: {
              tr: "Betiği kaydetmek, denemek ve çalıştırmak",
              en: "Save, test, and run the script"
            },
            text: "mkdir -p ~/bin\nnano ~/bin/backup.sh\nchmod +x ~/bin/backup.sh\nbash -n ~/bin/backup.sh\n~/bin/backup.sh\necho $?",
            note: {
              tr: "bash -n betiği çalıştırmadan sözdizimini kontrol eder. echo $? son komutun çıkış kodunu gösterir; 0 başarı anlamına gelir. ~/bin klasörü çoğu dağıtımda PATH'e eklenmiştir; değilse tam yolla çalıştırabilir veya PATH ayarını kabuk dosyanıza ekleyebilirsiniz.",
              en: "bash -n checks syntax without running the script. echo $? shows the last exit code; 0 means success. On most distributions ~/bin is on PATH; if not, run the script by full path or add the directory to PATH in your shell configuration."
            }
          },
          {
            type: "p",
            text: {
              tr: "Betiği belirli aralıklarla otomatik çalıştırmak için cron veya systemd timer kullanılabilir. Her iki yöntemde de betiğin çıktısını bir günlük dosyasına yazmak, sessizce başarısız olmasını engeller. Zamanlanmış bir yedek betiğini önce elle çalıştırıp doğrulamak, sonra zamanlayıcıya eklemek en güvenli yoldur.",
              en: "To run the script automatically on a schedule, use cron or a systemd timer. With either method, writing the script's output to a log file prevents silent failures. Running a scheduled backup script manually first, confirming it works, and only then adding the timer is the safest path."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "ShellCheck ve kuru deneme iyidir",
              en: "ShellCheck and dry runs are your friends"
            },
            text: {
              tr: "ShellCheck, kabuk betiklerindeki tırnak hatalarını, yanlış yazılmış değişkenleri ve tehlikeli kalıpları yakalar. Betiği ilk kez çalıştırmadan önce bash -x ile adım adım izleyebilir ya da rsync gibi komutlarda --dry-run kullanabilirsiniz. Test için gerçek belgeler yerine geçici bir klasörle başlayın.",
              en: "ShellCheck catches quoting mistakes, misspelled variables, and risky patterns in shell scripts. Before the first run, trace with bash -x or use --dry-run on commands such as rsync. For testing, start with a temporary folder instead of real documents."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yıkıcı komutları test klasöründe deneyin",
              en: "Test destructive commands in a throwaway folder"
            },
            text: {
              tr: "Betiğin içinde silme veya taşıma varsa, önce geçici bir oyun alanı klasöründe deneyin. Değişkenin boş kalması durumunda hedefin kök dizin haline gelmemesi için değişkeni tanımladıktan sonra boş olup olmadığını kontrol edin; set -u tanımsız değişkeni yakalar ama boş metin atanmış değişkeni yakalamaz.",
              en: "If a script deletes or moves files, test it in a disposable sandbox folder first. To prevent an empty variable from turning into the root directory, check that it is non-empty after assignment; set -u catches undefined variables but not a variable assigned an empty string."
            }
          }
        ]
      },
      {
        id: "safety",
        icon: "shield-check",
        title: {
          tr: "Güvenli terminal kullanımı ve sorun giderme",
          en: "Safe terminal use and troubleshooting"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Terminalde hız kadar dikkat de önemlidir. Çoğu ciddi kaza tek bir komuttan çok, yanlış bağlamda çalıştırılan sıradan bir komuttan doğar: yanlış klasörde bir joker, yanlış aygıt adı ya da anlamadan kopyalanmış bir boru hattı. Aşağıdaki alışkanlıklar sizi bu tür hataların büyük kısmından korur.",
              en: "In the terminal, care matters as much as speed. Most serious accidents come not from a single exotic command but from an ordinary command run in the wrong context: a wildcard in the wrong folder, the wrong device name, or a pipeline copied without understanding it. The habits below prevent most of these mistakes."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Enter'a basmadan önce komutu bir kez okuyun; özellikle sudo, rm, dd, mkfs, chmod -R ve chown -R içerenlerde.",
                en: "Read the command once before pressing Enter, especially when it contains sudo, rm, dd, mkfs, chmod -R, or chown -R."
              },
              {
                tr: "Yabancı bir siteden gelen curl ... | bash veya indirilen betikleri incelemeden çalıştırmayın.",
                en: "Never run curl ... | bash or downloaded scripts from an unfamiliar site without inspecting them."
              },
              {
                tr: "Silmeden önce pwd ve ls ile hedefi doğrulayın; iki kez düşünün, bir kez silin.",
                en: "Before deleting, verify the target with pwd and ls; think twice, delete once."
              },
              {
                tr: "chmod 777 kullanmayın; en az yetki ilkesine göre yalnızca gerekli izni verin.",
                en: "Do not use chmod 777; grant only the permission needed under least privilege."
              },
              {
                tr: "Parola, API anahtarı ve özel anahtarları komut satırına yazmaktan kaçının; bunlar kabuk geçmişine düşebilir.",
                en: "Avoid typing passwords, API keys, and private keys on the command line; they can end up in shell history."
              },
              {
                tr: "Sistem dosyalarını değiştirmeden önce yedek alın; masaüstünde Timeshift veya dosya sistemi anlık görüntüsü kullanın.",
                en: "Back up before modifying system files; use Timeshift or filesystem snapshots on the desktop."
              },
              {
                tr: "Güncellemeleri düzenli yapın ve yabancı depoları eklemeden önce kimin yönettiğini araştırın.",
                en: "Update regularly and research who runs a repository before adding third-party repos."
              },
              {
                tr: "Bir hata mesajını anlamadıysanız mesajı arama motorunda aratın; çoğu hata yaygın ve çözümü basittir.",
                en: "If you do not understand an error message, search for it; most errors are common and simple to fix."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yıkıcı komutlarda boş değişken kontrolü",
              en: "Guard against empty variables in destructive commands"
            },
            text: {
              tr: "rm -rf \"$TARGET\"/ içeren bir betikte TARGET boş kalırsa komut kök dizini hedefleyebilir. set -u kullanın, değişkeni atadıktan sonra boş olmadığını doğrulayın ve silme işleminden önce hedefin beklediğiniz klasör olduğunu yazdırın. Bilinen bir kural: kök dizinde veya /home gibi üst klasörlerde jokerli silme komutu çalıştırmayın.",
              en: "In a script containing rm -rf \"$TARGET\"/, an empty TARGET can make the command target the root directory. Use set -u, verify the variable is non-empty after assignment, and print the target before deleting. One firm rule: never run wildcard deletes in the root directory or top-level folders such as /home."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Anlık görüntü yedek değildir",
              en: "A snapshot is not a backup"
            },
            text: {
              tr: "Timeshift veya Btrfs anlık görüntüleri yanlışlıkla silinen dosyayı veya bozulan güncellemeyi geri almak için harikadır; ancak aynı diskte duruyorsa disk arızasına karşı korumaz. Önemli veriler için 3-2-1 kuralını izleyin: en az üç kopya, iki farklı ortam ve biri başka bir yerde. Ayrıntılar için gizlilik ve güvenlik rehberine bakın.",
              en: "Timeshift or Btrfs snapshots are great for undoing an accidental deletion or a bad update, but if they live on the same disk they do not protect against disk failure. For important data, follow the 3-2-1 rule: at least three copies, on two kinds of media, one off-site. See the privacy and security guide for details."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Belirti", "İlk bakılacak komut", "Yorum"],
              en: ["Symptom", "First command to check", "What to look for"]
            },
            rows: {
              tr: [
                ["command not found", "command -v name; ls -l ./name", "Paket kurulu olmayabilir, ad yanlış yazılmış olabilir ya da betik PATH'te değildir"],
                ["Permission denied", "ls -l file; id", "Dosya izinlerini ve sahipliğini kontrol edin; gereksiz sudo kullanmayın"],
                ["Disk dolu", "df -h; du -sh ~/Downloads/*", "Hangi bölümün dolduğunu ve en büyük klasörü bulun"],
                ["Servis çalışmıyor", "systemctl status service; journalctl -u service -n 50", "Hata mesajı genellikle nedeni doğrudan söyler"],
                ["Port kullanımda", "ss -tulpn | grep PORT", "Portu hangi süreç dinliyor, PID ile kontrol edin"],
                ["İnternet yok", "ip -br a; ping -c 4 1.1.1.1; ping -c 4 example.com", "Önce IP, sonra DNS çözümlemesini ayırın"]
              ],
              en: [
                ["command not found", "command -v name; ls -l ./name", "The package may be missing, misspelled, or the script is not on PATH"],
                ["Permission denied", "ls -l file; id", "Check file permissions and ownership; do not reach for sudo unnecessarily"],
                ["Disk full", "df -h; du -sh ~/Downloads/*", "Find which partition is full and the largest folder"],
                ["Service not running", "systemctl status service; journalctl -u service -n 50", "The error message usually explains the cause"],
                ["Port in use", "ss -tulpn | grep PORT", "See which process holds the port, then inspect its PID"],
                ["No internet", "ip -br a; ping -c 4 1.1.1.1; ping -c 4 example.com", "Separate IP connectivity from DNS resolution"]
              ]
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili rehberler",
              en: "Related guides"
            },
            items: [
              {
                href: "article.html?id=linux-post-install-first-10-steps",
                label: {
                  tr: "Kurulum sonrası ilk 10 adım",
                  en: "The first 10 steps after installing Linux"
                },
                text: {
                  tr: "Güncellemeler, sürücüler, Flatpak, temel uygulamalar ve günlük düzen",
                  en: "Updates, drivers, Flatpak, core apps, and daily setup"
                }
              },
              {
                href: "article.html?id=privacy-and-security-guide",
                label: {
                  tr: "Gizlilik ve güvenlik rehberi",
                  en: "Privacy and security guide"
                },
                text: {
                  tr: "Tehdit modelleme, şifreleme, yedekleme ve olay müdahalesi",
                  en: "Threat modelling, encryption, backups, and incident response"
                }
              }
            ]
          }
        ]
      },
      {
        id: "cheatsheet",
        icon: "list",
        title: {
          tr: "Kopyalanabilir komut kartı",
          en: "Copyable command cheat sheet"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki kart günlük işlerde en sık başvuracağınız komutları bir arada toplar. Önce komutun ne yaptığını anlamaya çalışın; gerekirse man veya tldr ile ayrıntısına bakın. Kendi sisteminizde farklı olabilecek paket yöneticileri ve servis adlarında dağıtımınızın komutlarını kullanın.",
              en: "This card gathers the commands you will reach for most often in daily work. Try to understand what each one does first; check man or tldr for details when needed. For package managers and service names that vary by system, use the commands for your own distribution."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Görev", "Komut"],
              en: ["Task", "Command"]
            },
            rows: {
              tr: [
                ["Bulunduğum yeri göster", "pwd"],
                ["Gizli dosyalarla ayrıntılı listele", "ls -lah"],
                ["Ev klasörüne dön", "cd ~"],
                ["Önceki klasöre dön", "cd -"],
                ["Klasör oluştur", "mkdir -p folder/sub"],
                ["Dosya kopyala", "cp source target"],
                ["Dosya taşı veya yeniden adlandır", "mv old new"],
                ["Dosya içeriğini oku", "less file"],
                ["Metin ara", "rg 'term' folder"],
                ["İzin ver", "chmod +x script.sh"],
                ["İzinleri gör", "ls -l file"],
                ["Debian/Ubuntu güncelle", "sudo apt update && sudo apt upgrade"],
                ["Fedora güncelle", "sudo dnf upgrade --refresh"],
                ["Arch güncelle", "sudo pacman -Syu"],
                ["Flatpak güncelle", "flatpak update"],
                ["Çalışan süreçleri gör", "ps aux"],
                ["Servis durumunu gör", "systemctl status service"],
                ["Servis günlüğünü oku", "journalctl -u service -n 50"],
                ["Açık portları gör", "ss -tulpn"],
                ["Disk doluluğunu gör", "df -h"],
                ["Klasör boyutunu gör", "du -sh folder"],
                ["IP adresini gör", "ip -br a"],
                ["Dosya indir", "curl -O URL"],
                ["Uzak sunucuya bağlan", "ssh user@server"],
                ["Klasörleri eşitle", "rsync -av source/ target/"]
              ],
              en: [
                ["Show where I am", "pwd"],
                ["List in detail with hidden files", "ls -lah"],
                ["Go to home", "cd ~"],
                ["Go to previous folder", "cd -"],
                ["Create folders", "mkdir -p folder/sub"],
                ["Copy a file", "cp source target"],
                ["Move or rename a file", "mv old new"],
                ["Read a file", "less file"],
                ["Search text", "rg 'term' folder"],
                ["Make executable", "chmod +x script.sh"],
                ["Show permissions", "ls -l file"],
                ["Update Debian/Ubuntu", "sudo apt update && sudo apt upgrade"],
                ["Update Fedora", "sudo dnf upgrade --refresh"],
                ["Update Arch", "sudo pacman -Syu"],
                ["Update Flatpak", "flatpak update"],
                ["List processes", "ps aux"],
                ["Show service status", "systemctl status service"],
                ["Read service logs", "journalctl -u service -n 50"],
                ["Show listening ports", "ss -tulpn"],
                ["Check disk space", "df -h"],
                ["Check folder size", "du -sh folder"],
                ["Show IP address", "ip -br a"],
                ["Download a file", "curl -O URL"],
                ["Connect to a remote server", "ssh user@server"],
                ["Sync folders", "rsync -av source/ target/"]
              ]
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Bir komutun ayrıntısını unuttuysanız",
              en: "When you forget a command's details"
            },
            text: {
              tr: "man komut adı genellikle en güvenilir kaynaktır. Kısa örnekler için tldr komut adı, tek bir komut satırının parçalarını anlamak için explainshell.com yeterlidir. Yardım çıktısını bir sayfada ararken /, sayfadan çıkarken q tuşunu kullanın.",
              en: "man command is usually the most reliable source. For quick examples use tldr command, and to understand the parts of a single command line use explainshell.com. Search a pager with / and quit with q."
            }
          }
        ]
      },
      {
        "id": "checklist-and-next-steps",
        "icon": "list",
        "title": {
          "tr": "Baştan sona kontrol listesi ve sonraki adımlar",
          "en": "End-to-end checklist and next steps"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Aşağıdaki kontrol listesi, rehberin sonunda kendinizi değerlendirmeniz için hızlı bir özettir. Hepsini aynı gün tamamlamanız gerekmez; maddeleri zamanla işaretlemek hangi konuda daha çok pratik yapmanız gerektiğini gösterir.",
              "en": "The checklist below is a quick self-assessment for the end of this guide. You do not have to finish everything in one day; ticking items over time shows which topics need more practice."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Terminali açıp pwd, ls ve cd ile bulunduğum yeri ve hedef klasörü kontrol edebiliyorum.",
                "en": "I can open a terminal and use pwd, ls, and cd to check where I am and reach the right folder."
              },
              {
                "tr": "Bir komutun parçalarını okuyabiliyor, man, --help veya tldr ile yardım alabiliyorum.",
                "en": "I can read the parts of a command and get help with man, --help, or tldr."
              },
              {
                "tr": "Dosya ve klasör oluşturup kopyalayıp taşıyor; silmeden önce pwd ve ls ile hedefi doğruluyorum.",
                "en": "I can create, copy, and move files and folders, and I verify the target with pwd and ls before deleting."
              },
              {
                "tr": "Metin aramak için grep veya rg kullanıyor, |, >, >> ve 2>&1 yönlendirmelerini ayırt edebiliyorum.",
                "en": "I can search text with grep or rg and tell the difference between |, >, >>, and 2>&1 redirections."
              },
              {
                "tr": "ls -l çıktısındaki izinleri okuyor, chmod ve chown komutlarını bilinçli kullanıyorum; gereksiz sudo kullanmıyorum.",
                "en": "I can read permissions in ls -l output and use chmod and chown deliberately without unnecessary sudo."
              },
              {
                "tr": "Dağıtımımın paket yöneticisiyle güncelleme, kurma ve kaldırma yapabiliyorum.",
                "en": "I can update, install, and remove software with my distribution’s package manager."
              },
              {
                "tr": "Çalışan süreçleri ps veya htop ile görüp gerektiğinde nazikçe sonlandırabiliyorum.",
                "en": "I can inspect running processes with ps or htop and stop them gracefully when needed."
              },
              {
                "tr": "systemd servislerinin durumunu systemctl ve journalctl ile inceleyebiliyorum.",
                "en": "I can inspect systemd services and their logs with systemctl and journalctl."
              },
              {
                "tr": "Disk doluluğunu df ve du ile, ağ bağlantısını ip, ss ve ping ile kontrol edebiliyorum.",
                "en": "I can check disk usage with df and du and network connectivity with ip, ss, and ping."
              },
              {
                "tr": "SSH anahtarıyla uzak sunucuya bağlanıp rsync ile güvenli kopyalama yapabiliyorum.",
                "en": "I can connect to a remote server with an SSH key and copy files safely with rsync."
              },
              {
                "tr": "Kabuk yapılandırmamı yedekledim ve işime yarayan birkaç alias veya fonksiyon tanımladım.",
                "en": "I have backed up my shell configuration and defined a few useful aliases or functions."
              },
              {
                "tr": "İlk betiğimi yazdım, bash -n ile sözdizimini kontrol ettim ve zararsız bir klasörde denedim.",
                "en": "I have written my first script, checked its syntax with bash -n, and tested it in a harmless folder."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Sırada neler var? Terminalde kendinizi rahat hissettiğinizde öğrendiklerinizi gerçek bir işe dönüştürme zamanı gelir. Masaüstünüzü kurulum sonrası adımlarla tamamlayabilir, kendi ev sunucunuzu kurarak SSH, servis yönetimi ve yedeklemeyi pratikte uygulayabilir ya da gizlilik ve güvenlik rehberiyle sisteminizi sağlamlaştırabilirsiniz.",
              "en": "What comes next? Once you feel comfortable in the terminal, it is time to turn what you learned into real work. You can finish setting up your desktop with the post-install steps, build your own home server to practise SSH, services, and backups, or harden your system with the privacy and security guide."
            }
          },
          {
            "type": "links",
            "title": {
              "tr": "PickFOSS’ta devam edin",
              "en": "Continue on PickFOSS"
            },
            "items": [
              {
                "href": "category.html?k=terminal",
                "label": {
                  "tr": "Terminal ve Kabuklar kategorisi",
                  "en": "Terminal & Shells category"
                },
                "text": {
                  "tr": "Uçbirimler, kabuklar, çoklayıcılar ve komut satırı araçlarının tam listesi",
                  "en": "Full list of terminals, shells, multiplexers, and command-line tools"
                }
              },
              {
                "href": "app-search.html",
                "label": {
                  "tr": "Uygulama Ara",
                  "en": "Find an App"
                },
                "text": {
                  "tr": "Bir aracın Linux’ta ve Flathub’da olup olmadığını sorgulayın",
                  "en": "Check whether a tool is available on Linux and Flathub"
                }
              },
              {
                "href": "article.html?id=linux-post-install-first-10-steps",
                "label": {
                  "tr": "Kurulum sonrası ilk 10 adım",
                  "en": "The first 10 steps after installing Linux"
                },
                "text": {
                  "tr": "Güncellemeler, sürücüler, dil ve klavye, Flatpak, temel uygulamalar ve günlük düzen",
                  "en": "Updates, drivers, language and keyboard, Flatpak, core applications, and daily setup"
                }
              },
              {
                "href": "article.html?id=build-your-own-home-server",
                "label": {
                  "tr": "Kendi ev sunucunu kur",
                  "en": "Build your own home server"
                },
                "text": {
                  "tr": "Docker Compose, SSH, Tailscale, Caddy ve 3-2-1 yedekleme",
                  "en": "Docker Compose, SSH, Tailscale, Caddy, and 3-2-1 backups"
                }
              }
            ]
          },
          {
            "type": "cta",
            "title": {
              "tr": "Terminal araçlarını keşfedin",
              "en": "Explore terminal tools"
            },
            "text": {
              "tr": "Daha hızlı ve keyifli bir komut satırı için PickFOSS kataloğundaki uçbirimlere, kabuklara ve komut satırı araçlarına göz atın.",
              "en": "Browse the terminals, shells, and command-line tools in the PickFOSS catalogue for a faster, more enjoyable command line."
            },
            "actions": [
              {
                "label": {
                  "tr": "Terminal kategorisi",
                  "en": "Terminal category"
                },
                "href": "category.html?k=terminal",
                "kind": "primary",
                "icon": "terminal"
              },
              {
                "label": {
                  "tr": "Gizlilik ve güvenlik rehberi",
                  "en": "Privacy and security guide"
                },
                "href": "article.html?id=privacy-and-security-guide",
                "kind": "secondary",
                "icon": "shield-check"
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
              "tr": "Yazılı adımları görsel olarak takip etmek veya farklı anlatımları izlemek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce, ikinci video Türkçe anlatımdır; ikisi de temel terminal komutlarını ve dosya işlemlerini uygulamalı olarak gösterir.",
              "en": "If you want to follow the written steps visually or watch a different walkthrough, use the two videos below. The first video is in English and the second is in Turkish; both demonstrate basic terminal commands and file operations hands-on."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "hREnP0HslK8",
                "url": "https://www.youtube.com/watch?v=hREnP0HslK8",
                "title": {
                  "tr": "Linux Terminal Crash Course - For Absolute Beginners",
                  "en": "Linux Terminal Crash Course - For Absolute Beginners"
                },
                "source": {
                  "tr": "NeuralNine (İngilizce)",
                  "en": "NeuralNine (English)"
                },
                "description": {
                  "tr": "Linux terminaline sıfırdan başlayanlar için temel komutlar, dosya gezinme ve günlük kullanım.",
                  "en": "A beginner-friendly Linux terminal crash course covering basic commands, file navigation, and everyday use."
                }
              },
              {
                "id": "2xAu1VSE_SE",
                "url": "https://www.youtube.com/watch?v=2xAu1VSE_SE",
                "title": {
                  "tr": "Linux Terminale Giriş | Temel Komutlar #1 | pwd ls cd mkdir cp mv rm touch clear history",
                  "en": "Linux Terminale Giriş | Temel Komutlar #1 | pwd ls cd mkdir cp mv rm touch clear history"
                },
                "source": {
                  "tr": "Ali Bedirhan (Türkçe)",
                  "en": "Ali Bedirhan (Turkish)"
                },
                "description": {
                  "tr": "Temel Linux komutlarını (pwd, ls, cd, mkdir, cp, mv, rm, touch) sade ve uygulamalı bir anlatımla gösterir.",
                  "en": "Introduces the basic Linux commands (pwd, ls, cd, mkdir, cp, mv, rm, touch) with a clear, hands-on walkthrough."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak komut satırına genel bir giriş yapıyor, ikincisi Türkçe olarak günlük hayatta işinize yarayacak 20 temel Linux komutunu örneklerle anlatıyor.",
              "en": "Two extras: the first gives a general introduction to the command line in English, while the second walks through 20 essential Linux commands for daily use in Turkish."
            },
            "items": [
              {
                "id": "uwAqEzhyjtw",
                "url": "https://www.youtube.com/watch?v=uwAqEzhyjtw",
                "title": {
                  "tr": "Command Line Crash Course For Beginners",
                  "en": "Command Line Crash Course For Beginners"
                },
                "source": {
                  "tr": "Traversy Media (İngilizce)",
                  "en": "Traversy Media (English)"
                },
                "description": {
                  "tr": "Komut satırı, terminal gezinme ve temel kabuk komutları üzerine hızlı bir başlangıç kursu.",
                  "en": "A fast-paced introduction to the command line, terminal navigation, and essential shell commands."
                }
              },
              {
                "id": "iCJzpVHkuGg",
                "url": "https://www.youtube.com/watch?v=iCJzpVHkuGg",
                "title": {
                  "tr": "Kesin İşinize Yarayacak 20 Temel Linux Komutu!",
                  "en": "Kesin İşinize Yarayacak 20 Temel Linux Komutu!"
                },
                "source": {
                  "tr": "Dinçer Tekin (Türkçe)",
                  "en": "Dinçer Tekin (Turkish)"
                },
                "description": {
                  "tr": "echo, sudo, ls, cd ve daha fazlası dahil günlük işlerde en çok kullanılan 20 Linux komutu.",
                  "en": "The 20 most useful Linux commands for daily work, including echo, sudo, ls, cd, and more."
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
          "tr": "Ek kaynaklar ve güvenilir kaynaklar",
          "en": "Extra resources and trusted sources"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Terminali daha ayrıntılı öğrenmek ve komutların arkasındaki mantığı kavramak için resmî belgelere, ücretsiz bir kitaba ve güvenilir araç sitelerine aşağıdan ulaşabilirsiniz.",
              "en": "For deeper, authoritative material on the terminal and the reasoning behind its commands, use the official documentation, free book, and trusted tool sites below."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://www.gnu.org/software/bash/manual/",
                "external": true,
                "label": "GNU Bash Reference Manual",
                "text": {
                  "tr": "Bash kabuğunun resmî ve ayrıntılı başvuru kılavuzu",
                  "en": "The official, detailed reference manual for the Bash shell"
                }
              },
              {
                "href": "https://www.gnu.org/software/coreutils/manual/",
                "external": true,
                "label": "GNU Coreutils Manual",
                "text": {
                  "tr": "ls, cp, mv ve rm gibi temel komutların resmî belgeleri",
                  "en": "Official documentation for core utilities such as ls, cp, mv, and rm"
                }
              },
              {
                "href": "https://man7.org/linux/man-pages/",
                "external": true,
                "label": "Linux man-pages",
                "text": {
                  "tr": "Linux sistem çağrıları ve kütüphanesi için çevrimiçi man sayfaları",
                  "en": "Online man pages for Linux system calls and library functions"
                }
              },
              {
                "href": "https://ubuntu.com/tutorials/command-line-for-beginners",
                "external": true,
                "label": "Ubuntu — Command line for beginners",
                "text": {
                  "tr": "Dosya sistemi, gezinme ve temel komutları anlatan resmî Ubuntu başlangıç eğitimi",
                  "en": "Ubuntu’s official beginner tutorial covering the filesystem, navigation, and basic commands"
                }
              },
              {
                "href": "https://linuxcommand.org/tlcl.php",
                "external": true,
                "label": "The Linux Command Line — free book",
                "text": {
                  "tr": "William Shotts’un temel komutlardan betiklere uzanan ücretsiz çevrimiçi kitabı",
                  "en": "William Shotts’ free online book, from basic commands to shell scripting"
                }
              },
              {
                "href": "https://explainshell.com/",
                "external": true,
                "label": "explainshell",
                "text": {
                  "tr": "Bir komut satırını parçalarına ayırıp man sayfası açıklamalarını gösterir",
                  "en": "Breaks a command line into parts and shows their man page explanations"
                }
              },
              {
                "href": "https://www.shellcheck.net/",
                "external": true,
                "label": "ShellCheck",
                "text": {
                  "tr": "Kabuk betiklerindeki hataları ve tehlikeli kalıpları analiz eder",
                  "en": "Analyzes shell scripts for bugs and risky patterns"
                }
              },
              {
                "href": "https://tldr.sh/",
                "external": true,
                "label": "tldr pages",
                "text": {
                  "tr": "Komutlar için kısa ve örnekli topluluk sayfaları",
                  "en": "Community-maintained short, example-driven command pages"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
