window.LP.data.addApps([
  {
    "id": "libreoffice",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "LibreOffice",
    "icon": "libreoffice",
    "license": "MPL-2.0",
    "url": "https://www.libreoffice.org/",
    "tags": [
      "Ofis paketi",
      "Belge",
      "Elektronik tablo"
    ],
    "summary": {
      "tr": "Belge, tablo, sunum ve çizim için eksiksiz açık kaynak ofis paketi.",
      "en": "A complete open-source office suite for documents, spreadsheets, presentations, and drawings."
    },
    "description": {
      "tr": "LibreOffice; Writer, Calc, Impress, Draw, Base ve Math bileşenleriyle günlük ofis işlerinin tamamını karşılar. Microsoft Office biçimlerini açar ve kaydeder, PDF dışa aktarımı yapar; Pardus ve diğer dağıtımlarda genellikle kurulu gelir.",
      "en": "LibreOffice covers everyday office work with Writer, Calc, Impress, Draw, Base, and Math. It opens and saves Microsoft Office formats, exports PDF, and usually comes preinstalled on Pardus and other distributions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install libreoffice",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install libreoffice",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.libreoffice.LibreOffice",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://documentation.libreoffice.org/tr/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Başlatıcıdan LibreOffice Writer, Calc veya Impress bileşenini açın.",
          "Dosya menüsünden yeni belge oluşturun veya mevcut bir dosyayı açın.",
          "Biçimlendirme araç çubuğu ve stiller paneliyle içeriği düzenleyin.",
          "Dosyayı Microsoft Office biçiminde veya PDF olarak dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + S",
            "desc": "Belgeyi kaydeder"
          },
          {
            "cmd": "F5",
            "desc": "Gezgin panelini açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open LibreOffice Writer, Calc, or Impress from the launcher.",
          "Create a new document or open an existing file from the File menu.",
          "Edit content with the formatting toolbar and the Styles panel.",
          "Export the file to a Microsoft Office format or PDF."
        ],
        "tips": [
          {
            "cmd": "Ctrl + S",
            "desc": "Save the document"
          },
          {
            "cmd": "F5",
            "desc": "Toggle the Navigator panel"
          }
        ]
      }
    }
  },
  {
    "id": "onlyoffice",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "ONLYOFFICE Desktop Editors",
    "icon": "onlyoffice",
    "license": "AGPL-3.0",
    "url": "https://www.onlyoffice.com/download-desktop.aspx",
    "tags": [
      "Ofis paketi",
      "DOCX",
      "İş birliği"
    ],
    "summary": {
      "tr": "DOCX, XLSX ve PPTX biçimleriyle yüksek uyumluluk hedefleyen masaüstü ofis paketi.",
      "en": "A desktop office suite aiming for high compatibility with DOCX, XLSX, and PPTX files."
    },
    "description": {
      "tr": "ONLYOFFICE Desktop Editors; belge, tablo ve sunum düzenleyicilerini tek pencerede sunar. Microsoft biçimleriyle uyumluluğa ve sekmeli arayüze odaklanır. İsterseniz isteğe bağlı olarak bir sonraki bulut veya kendi sunucunuzdaki Document Server'a bağlanabilirsiniz. Masaüstü sürümü yerel olarak çevrimdışı da çalışır.",
      "en": "ONLYOFFICE Desktop Editors combine document, spreadsheet, and presentation editors in one window. They focus on Microsoft format compatibility and a tabbed interface. Optionally, they can connect to a cloud service or your own Document Server, while the desktop edition works offline on its own."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.onlyoffice.desktopeditors",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://helpcenter.onlyoffice.com/desktop/guides/installation/index.aspx",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve ana ekrandan Belge, Tablo veya Sunum oluşturun.",
          "Üstteki sekmelerden açık dosyalar arasında geçiş yapın.",
          "Dosya > Farklı Kaydet ile DOCX, XLSX veya PPTX olarak kaydedin.",
          "Hızlı erişim için istediğiniz klasörleri bağlantı listesine ekleyin."
        ],
        "tips": [
          {
            "cmd": "F4",
            "desc": "Paragraf ayarları penceresini açar"
          },
          {
            "cmd": "Ctrl + F",
            "desc": "Belge içinde arama yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a Document, Spreadsheet, or Presentation from the home screen.",
          "Switch between open files using the tabs along the top.",
          "Use File > Save As to store the file as DOCX, XLSX, or PPTX.",
          "Add folders to the connections list for quick access."
        ],
        "tips": [
          {
            "cmd": "F4",
            "desc": "Open the paragraph settings dialog"
          },
          {
            "cmd": "Ctrl + F",
            "desc": "Search inside the document"
          }
        ]
      }
    }
  },
  {
    "id": "logseq",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Logseq",
    "icon": "logseq",
    "license": "AGPL-3.0",
    "url": "https://logseq.com/",
    "tags": [
      "Not",
      "Bilgi grafiği",
      "Yerel dosya"
    ],
    "summary": {
      "tr": "Günlük notları ve bilgi grafiğini yerel Markdown dosyalarında tutan açık kaynak çalışma alanı.",
      "en": "An open-source workspace that keeps daily notes and a knowledge graph in local Markdown files."
    },
    "description": {
      "tr": "Logseq, notlarınızı bloklar hâlinde düzenlemenizi ve [[bağlantılar]] kurmanızı sağlar. Günlük notlar, görevler ve iç içe sayfaları tek yerde toplar; verilerinizi kendi klasörünüzde Markdown olarak sakladığı için dosyalarınız sizin denetiminizde kalır.",
      "en": "Logseq organises your notes as blocks linked with [[brackets]]. It brings daily notes, tasks, and nested pages together and keeps your data as Markdown in your own folder, so your files stay under your control."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.logseq.Logseq",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.logseq.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve ilk ekranda bir grafik klasörü oluşturun.",
          "Günlük not sayfasında madde işaretleriyle hızlı notlar alın.",
          "Bir kavram için [[köşeli parantez]] içine yazarak sayfa bağlantısı kurun.",
          "Görevleri /todo komutuyla işaretleyip öncelik verin."
        ],
        "tips": [
          {
            "cmd": "t d",
            "desc": "Bugünün günlük not sayfasına gider"
          },
          {
            "cmd": "/",
            "desc": "Komut menüsünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a graph folder on the first screen.",
          "Capture quick notes as bullet points on the journal page.",
          "Link concepts by typing them inside [[brackets]].",
          "Mark tasks with the /todo command and assign priorities."
        ],
        "tips": [
          {
            "cmd": "t d",
            "desc": "Jump to today's journal page"
          },
          {
            "cmd": "/",
            "desc": "Open the command menu"
          }
        ]
      }
    }
  },
  {
    "id": "joplin",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Joplin",
    "icon": "joplin",
    "license": "AGPL-3.0",
    "url": "https://joplinapp.org/",
    "tags": [
      "Not",
      "Markdown",
      "Eşitleme"
    ],
    "summary": {
      "tr": "Markdown tabanlı notları uçtan uca şifreli eşitlemeyle cihazlar arasında tutan not uygulaması.",
      "en": "A Markdown note-taking app that syncs end-to-end encrypted notes across devices."
    },
    "description": {
      "tr": "Joplin; notlarınızı Markdown olarak tutar, etiketler ve arama ile düzenler. Web klipleri kaydedebilir, ekleri yönetebilir ve notlarınızı kendi seçtiğiniz bir WebDAV, Nextcloud veya dosya sistemi hedefine uçtan uca şifreli olarak eşitleyebilirsiniz.",
      "en": "Joplin stores notes in Markdown and organises them with tags and search. You can clip web pages, manage attachments, and sync end-to-end encrypted notes to a WebDAV, Nextcloud, or filesystem target of your choice."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.cozic.joplin_desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://joplinapp.org/help/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni bir nota oluşturun.",
          "Notları klasörler ve etiketlerle düzenleyin.",
          "Ayarlar > Eşitleme bölümünden hedefinizi seçip uçtan uca şifrelemeyi açın.",
          "Mobil uygulamada aynı hedefi tanımlayarak notlarınızı eşitleyin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + N",
            "desc": "Yeni nota oluşturur"
          },
          {
            "cmd": "Ctrl + P",
            "desc": "Notlar arasında hızlıca arar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a new note.",
          "Organise notes with notebooks and tags.",
          "Pick a target in Settings > Synchronisation and enable end-to-end encryption.",
          "Set up the same target on the mobile app to sync your notes."
        ],
        "tips": [
          {
            "cmd": "Ctrl + N",
            "desc": "Create a new note"
          },
          {
            "cmd": "Ctrl + P",
            "desc": "Quickly search across notes"
          }
        ]
      }
    }
  },
  {
    "id": "okular",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "Okular",
    "license": "GPL-2.0",
    "url": "https://okular.kde.org/",
    "tags": [
      "PDF",
      "Belge görüntüleyici",
      "Not"
    ],
    "summary": {
      "tr": "PDF ve birçok belge biçimini açıp üzerine not ekleyebileceğiniz KDE görüntüleyicisi.",
      "en": "A KDE document viewer that opens PDFs and many other formats with annotation support."
    },
    "description": {
      "tr": "Okular; PDF, EPUB, DjVu ve resim dosyalarını görüntüler. Serbest metin, vurgulama ve yapışkan not gibi açıklama araçlarıyla belgelerin üzerine not alabilir, formları doldurabilir ve yer imleri ekleyebilirsiniz.",
      "en": "Okular displays PDF, EPUB, DjVu, and image files. It supports annotation tools such as free text, highlighting, and sticky notes, as well as filling forms and adding bookmarks."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install okular",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install okular",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.okular",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/stable5/en/okular/okular/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açıp Ctrl+O ile bir PDF dosyası seçin.",
          "Araç çubuğundan vurgulama veya yapışkan not aracını seçin.",
          "Belge üzerinde işaretleme yapın; açıklamalar kenar çubuğunda listelenir.",
          "Kaydetmek için Ctrl+S tuşlarına basın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + F",
            "desc": "Belge içinde metin arar"
          },
          {
            "cmd": "F6",
            "desc": "Kenar çubuğunu gösterir veya gizler"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose a PDF file with Ctrl+O.",
          "Pick the highlight or sticky note tool from the toolbar.",
          "Annotate the page; annotations are listed in the sidebar.",
          "Press Ctrl+S to save the changes."
        ],
        "tips": [
          {
            "cmd": "Ctrl + F",
            "desc": "Search text in the document"
          },
          {
            "cmd": "F6",
            "desc": "Show or hide the sidebar"
          }
        ]
      }
    }
  },
  {
    "id": "pdf-arranger",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "PDF Arranger",
    "license": "GPL-3.0",
    "url": "https://github.com/pdfarranger/pdfarranger",
    "tags": [
      "PDF",
      "Sayfa düzenleme",
      "Birleştirme"
    ],
    "summary": {
      "tr": "PDF sayfalarını sürükleyip bırakarak birleştirme, bölme ve yeniden sıralama aracı.",
      "en": "A drag-and-drop tool for merging, splitting, and reordering PDF pages."
    },
    "description": {
      "tr": "PDF Arranger, birden fazla PDF dosyasını tek belgede birleştirmenizi, sayfaları silmenizi, döndürmenizi veya sırasını değiştirmenizi sağlar. Sürükle-bırak arayüzü sayesinde karmaşık sayfa düzenlemeleri birkaç saniyede tamamlanır.",
      "en": "PDF Arranger merges several PDF files into one document and lets you delete, rotate, or reorder pages. Its drag-and-drop interface makes otherwise fiddly page edits take only seconds."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install pdfarranger",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install pdfarranger",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.jeromerobert.pdfarranger",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/pdfarranger/pdfarranger/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Ctrl+O ile PDF dosyalarını içe aktarın.",
          "Sayfaları sürükleyip bırakarak sıralayın.",
          "Sayfayı silmek veya döndürmek için sağ tık menüsünü kullanın.",
          "Dosya > Kaydet veya Dışa Aktar ile yeni PDF'i yazın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Z",
            "desc": "Son işlemi geri alır"
          },
          {
            "cmd": "Ctrl + A",
            "desc": "Tüm sayfaları seçer"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and import PDFs with Ctrl+O.",
          "Drag and drop pages to arrange their order.",
          "Use the right-click menu to delete or rotate a page.",
          "Write the new PDF with File > Save or Export."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Z",
            "desc": "Undo the last action"
          },
          {
            "cmd": "Ctrl + A",
            "desc": "Select all pages"
          }
        ]
      }
    }
  },
  {
    "id": "gnucash",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "GnuCash",
    "license": "GPL-3.0",
    "url": "https://www.gnucash.org/",
    "tags": [
      "Finans",
      "Muhasebe",
      "Bütçe"
    ],
    "summary": {
      "tr": "Kişisel ve küçük işletme hesaplarını çift kayıtlı defter mantığıyla izleyen finans yazılımı.",
      "en": "Personal and small-business accounting software built on double-entry bookkeeping."
    },
    "description": {
      "tr": "GnuCash; gelir, gider, banka hesapları ve yatırımları tek yerde takip etmenizi sağlar. Çift kayıtlı muhasebe mantığı, bütçeler, faturalar ve raporlarla kişisel bütçeden küçük işletme defterine kadar uygundur. Verileri yerel bir dosyada tutulur.",
      "en": "GnuCash keeps income, expenses, bank accounts, and investments together. Double-entry accounting, budgets, invoices, and reports suit everything from personal budgeting to small-business books. Its data lives in a local file."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnucash",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gnucash",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnucash.GnuCash",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.gnucash.org/docs.phtml",
    "usage": {
      "tr": {
        "steps": [
          "İlk açılışta yeni bir hesap dosyası oluşturun.",
          "Hesap ağacında banka, nakit ve gider hesapları tanımlayın.",
          "Her işlem için gelir veya gider hesabını seçerek kayıt ekleyin.",
          "Raporlar menüsünden gelir-gider ve bütçe raporlarını inceleyin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + S",
            "desc": "Hesap dosyasını kaydeder"
          },
          {
            "cmd": "Hesap eşleştirme",
            "desc": "Banka ekstrelerini içe aktarırken eşleştirme sihirbazını kullanın"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new account file on first launch.",
          "Define bank, cash, and expense accounts in the account tree.",
          "Add transactions by choosing the income or expense account for each entry.",
          "Review income, expense, and budget reports from the Reports menu."
        ],
        "tips": [
          {
            "cmd": "Ctrl + S",
            "desc": "Save the account file"
          },
          {
            "cmd": "Account matching",
            "desc": "Use the matching wizard when importing bank statements"
          }
        ]
      }
    }
  },
  {
    "id": "super-productivity",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Super Productivity",
    "license": "MIT",
    "url": "https://super-productivity.com/",
    "tags": [
      "Görev",
      "Zaman takibi",
      "Odak"
    ],
    "summary": {
      "tr": "Görev yönetimi ve zaman takibini birleştiren, odak seanslarına uygun açık kaynak planlayıcı.",
      "en": "An open-source planner that combines task management and time tracking with focus sessions."
    },
    "description": {
      "tr": "Super Productivity; yapılacaklar listelerinizi zaman takibi, pomodoro sayacı ve günlük planlamayla birleştirir. Jira, GitLab veya GitHub gibi araçlardan görev çekebilir, çalışma sürelerinizi kaydedebilir ve günlük hedeflerinizi takip edebilirsiniz. Verilerinizi kendi cihazınızda tutar.",
      "en": "Super Productivity combines your to-do lists with time tracking, a pomodoro timer, and daily planning. It can pull tasks from tools such as Jira, GitLab, or GitHub, log your working time, and track daily goals. Your data stays on your own device."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.super_productivity.SuperProductivity",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://super-productivity.com/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Add Task alanına ilk görevinizi yazın.",
          "Görevin yanındaki oynat düğmesiyle zaman takibini başlatın.",
          "Günlük planlama görünümünde bugünün görevlerini sıraya koyun.",
          "Ayarlardan pomodoro sürelerini ve hatırlatıcıları düzenleyin."
        ],
        "tips": [
          {
            "cmd": "A",
            "desc": "Yeni görev ekleme alanına odaklanır"
          },
          {
            "cmd": "Pomodoro sayacı",
            "desc": "Odak ve mola döngülerini otomatik yönetir"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and type your first task in the Add Task field.",
          "Start tracking time with the play button next to a task.",
          "Order today's tasks in the daily planning view.",
          "Adjust pomodoro durations and reminders in settings."
        ],
        "tips": [
          {
            "cmd": "A",
            "desc": "Focus the add-task field"
          },
          {
            "cmd": "Pomodoro timer",
            "desc": "Runs focus and break cycles automatically"
          }
        ]
      }
    }
  },
  {
    "id": "calligra",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Calligra Suite",
    "license": "LGPL-2.0",
    "url": "https://calligra.org/",
    "tags": [
      "Ofis",
      "KDE",
      "Çizim"
    ],
    "summary": {
      "tr": "KDE'nin belge, tablo, sunum ve çizim uygulamalarını bir araya getiren ofis paketi.",
      "en": "The KDE office suite bundling word processing, spreadsheets, presentations, and drawing apps."
    },
    "description": {
      "tr": "Calligra; Words, Sheets, Stage ve Karbon gibi bileşenlerle belge, tablo, sunum ve vektör çizim işlerini kapsar. Özellikle çizim ve akış diyagramı araçlarıyla yaratıcı projelerde güçlüdür.",
      "en": "Calligra includes Words, Sheets, Stage, and Karbon for documents, spreadsheets, presentations, and vector drawing. Its drawing and flowchart tools make it strong for creative projects."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install calligra",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install calligra",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://calligra.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `calligra` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "calligra",
            "desc": "Calligra Suite uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `calligra` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "calligra",
            "desc": "Launch Calligra Suite from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "abiword",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "AbiWord",
    "license": "GPL-2.0",
    "url": "https://www.abiword.org/",
    "tags": [
      "Ofis",
      "Kelime işlemci",
      "Hafif"
    ],
    "summary": {
      "tr": "Eski bilgisayarlarda hızlı çalışan sade ve hafif kelime işlemci.",
      "en": "A simple and lightweight word processor that stays fast on older computers."
    },
    "description": {
      "tr": "AbiWord; DOCX, ODT ve RTF gibi biçimleri açabilen, düşük kaynak tüketen bir kelime işlemcidir. Sade arayüzü sayesinde yalnızca metin yazmak ve biçimlendirmek isteyenler için hızlı bir çözümdür.",
      "en": "AbiWord opens formats such as DOCX, ODT, and RTF while consuming very few resources. Its clean interface is a quick solution for straightforward writing and formatting."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install abiword",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install abiword",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.abiword.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `abiword` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "abiword",
            "desc": "AbiWord uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `abiword` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "abiword",
            "desc": "Launch AbiWord from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gnumeric",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Gnumeric",
    "license": "GPL-2.0",
    "url": "https://gitlab.gnome.org/GNOME/gnumeric",
    "tags": [
      "Elektronik tablo",
      "GNOME",
      "Hassasiyet"
    ],
    "summary": {
      "tr": "Hesaplama hassasiyeti ve işlev zenginliğiyle öne çıkan hafif elektronik tablo uygulaması.",
      "en": "A lightweight spreadsheet application praised for its calculation accuracy and rich function set."
    },
    "description": {
      "tr": "Gnumeric, GNOME masaüstünün elektronik tablo uygulamasıdır; yüzlerce yerleşik işlev, analiz araçları ve Excel/ODS uyumluluğu sunar. Büyük sayısal hesaplamalarda güvenilir sonuçlar verir.",
      "en": "Gnumeric is the GNOME spreadsheet app, offering hundreds of built-in functions, analysis tools, and Excel/ODS compatibility. It is dependable for heavy numeric work."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnumeric",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gnumeric",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnumeric",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gnumeric` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gnumeric",
            "desc": "Gnumeric uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `gnumeric` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gnumeric",
            "desc": "Launch Gnumeric from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "cherrytree",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "CherryTree",
    "license": "GPL-3.0",
    "url": "https://www.giuspen.net/cherrytree/",
    "tags": [
      "Not",
      "Hiyerarşi",
      "Şifreleme"
    ],
    "summary": {
      "tr": "Zengin metin ve kod destekli, hiyerarşik notlar tutmayı sağlayan bilgi yöneticisi.",
      "en": "A hierarchical note-taking application with rich text, code blocks, and encrypted notes."
    },
    "description": {
      "tr": "CherryTree notları ağaç yapısında düzenler; biçimlendirilmiş metin, sözdizimi renklendirmeli kod blokları, tablolar ve dosya ekleri destekler. Tek dosyalık veritabanı veya şifreli belge olarak kaydedilebilir.",
      "en": "CherryTree organises notes in a tree and supports rich text, syntax-highlighted code blocks, tables, and attachments. It can save to a single database or encrypted document."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cherrytree",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install cherrytree",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.giuspen.net/cherrytree/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `cherrytree` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cherrytree",
            "desc": "CherryTree uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `cherrytree` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "cherrytree",
            "desc": "Launch CherryTree from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "zettlr",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Zettlr",
    "license": "GPL-3.0",
    "url": "https://www.zettlr.com/",
    "tags": [
      "Markdown",
      "Not",
      "Akademik"
    ],
    "summary": {
      "tr": "Markdown tabanlı notlar ve akademik yazım için kaynak yönetimi destekli modern editör.",
      "en": "A modern Markdown editor for notes and academic writing with citation and export tools."
    },
    "description": {
      "tr": "Zettlr, Zettelkasten yöntemine uygun bağlantılı notlar tutmanızı sağlar; Pandoc ile LaTeX, PDF ve Word dışa aktarımı sunar. Etiketler, arama ve atıf yönetimiyle araştırma yazılarını kolaylaştırır.",
      "en": "Zettlr supports linked notes in the Zettelkasten style and exports through Pandoc to LaTeX, PDF, and Word. Tags, search, and citation management streamline research writing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.zettlr.Zettlr",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.zettlr.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `zettlr` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "zettlr",
            "desc": "Zettlr uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `zettlr` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "zettlr",
            "desc": "Launch Zettlr from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "standard-notes",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Standard Notes",
    "license": "AGPL-3.0",
    "url": "https://standardnotes.com/",
    "tags": [
      "Not",
      "Uçtan uca şifreli",
      "Eklenti"
    ],
    "summary": {
      "tr": "Notlarınızı uçtan uca şifreleyen, sade ve uzun ömürlü olmaya odaklanan not uygulaması.",
      "en": "A simple, long-lived note app that encrypts every note end to end."
    },
    "description": {
      "tr": "Standard Notes tüm notları cihazda uçtan uca şifreler; eklentilerle Markdown, kod editörü ve takvim gibi ek yetenekler eklenir. Açık kaynak sunucusuyla kendi senkronizasyon sunucunuzu kurabilirsiniz.",
      "en": "Standard Notes encrypts all notes end to end on your device, with extensions adding Markdown, a code editor, and calendars. An open-source server lets you self-host sync."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.standardnotes.standardnotes",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://standardnotes.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `standard-notes` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "standard-notes",
            "desc": "Standard Notes uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `standard-notes` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "standard-notes",
            "desc": "Launch Standard Notes from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "qpdf",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "QPDF",
    "license": "Apache-2.0",
    "url": "https://qpdf.sourceforge.io/",
    "tags": [
      "PDF",
      "Dönüştürme",
      "Şifreleme"
    ],
    "summary": {
      "tr": "PDF dosyalarını birleştirmek, şifrelemek ve yapısal olarak dönüştürmek için komut satırı aracı.",
      "en": "A command-line tool for structurally transforming, merging, splitting, and encrypting PDF files."
    },
    "description": {
      "tr": "QPDF, PDF'lerin sayfa düzenini bozmadan iç yapısını yeniden düzenler; parola ekleme/kaldırma, doğrusallaştırma ve şifreli dosyaları çözme gibi işlemleri hızlıca yapar. Belge işleme betiklerinde güvenilirdir.",
      "en": "QPDF restructures PDF internals without altering page appearance, handling encryption, decryption, linearisation, and splitting quickly. It is reliable inside document-processing scripts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qpdf",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qpdf",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://qpdf.sourceforge.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `qpdf` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "qpdf --encrypt sifre sifre 256 -- girdi.pdf cikti.pdf",
            "desc": "PDF'i AES-256 ile şifreler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `qpdf` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "qpdf --encrypt sifre sifre 256 -- girdi.pdf cikti.pdf",
            "desc": "Encrypt a PDF with AES-256"
          }
        ]
      }
    }
  },
  {
    "id": "tesseract-ocr",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "Tesseract OCR",
    "license": "Apache-2.0",
    "url": "https://github.com/tesseract-ocr/tesseract",
    "tags": [
      "OCR",
      "Metin tanıma",
      "Görüntü"
    ],
    "summary": {
      "tr": "Taranmış belgeleri ve fotoğrafları aranabilir metne dönüştüren OCR motoru.",
      "en": "An optical character recognition engine that turns scanned documents and photos into searchable text."
    },
    "description": {
      "tr": "Tesseract, 100'den fazla dil için eğitilmiş modellerle görüntülerdeki metni tanır; PDF, PNG ve TIFF girdilerini düz metin, PDF veya hOCR olarak dışa aktarır. Türkçe dil paketiyle Pardus ve Ubuntu'da rahatça kullanılır.",
      "en": "Tesseract recognises text in images with trained models for over 100 languages, exporting TXT, PDF, or hOCR from PDF, PNG, and TIFF inputs. With the Turkish language pack it works well on Pardus and Ubuntu."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tesseract-ocr",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install tesseract-ocr",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/tesseract-ocr/tesseract",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `tesseract-ocr` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "tesseract belge.png cikti -l tur+eng",
            "desc": "Belgeyi Türkçe ve İngilizce tanır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `tesseract-ocr` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "tesseract belge.png cikti -l tur+eng",
            "desc": "Recognise a document in Turkish and English"
          }
        ]
      }
    }
  },
  {
    "id": "stirling-pdf",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "Stirling PDF",
    "license": "MIT",
    "url": "https://www.stirlingpdf.com/",
    "tags": [
      "PDF",
      "Kendi sunucun",
      "Araç seti"
    ],
    "summary": {
      "tr": "PDF birleştirme, bölme, sıkıştırma ve dönüştürme işlemlerini tarayıcıda yapan kendi sunucunuza kurulabilir araç seti.",
      "en": "A self-hosted browser-based toolkit for merging, splitting, compressing, and converting PDFs."
    },
    "description": {
      "tr": "Stirling PDF; PDF birleştirme, sayfa çıkarma, sıkıştırma, imzalama ve OCR gibi onlarca işlemi tek bir web arayüzünde sunar. Docker ile kendi sunucunuzda çalıştığı için belgeleriniz dışarıya çıkmaz.",
      "en": "Stirling PDF offers dozens of PDF tasks such as merging, page extraction, compression, signing, and OCR in one web interface. Running it with Docker keeps documents on your own hardware."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name stirling-pdf -p 8080:8080 stirlingtools/stirling-pdf:latest",
        "hint": "docker"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.stirlingpdf.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:8080` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f stirling-pdf",
            "desc": "Sunucu günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http://localhost:8080` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker logs -f stirling-pdf",
            "desc": "Follow the server logs"
          }
        ]
      }
    }
  },
  {
    "id": "taskwarrior",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Taskwarrior",
    "license": "MIT",
    "url": "https://taskwarrior.org/",
    "tags": [
      "Görev",
      "Yapılacaklar",
      "CLI"
    ],
    "summary": {
      "tr": "Uçbirimde görevleri etiket, öncelik ve bağımlılıklarla yönetmek için güçlü araç.",
      "en": "A powerful command-line task manager with tags, priorities, dependencies, and custom reports."
    },
    "description": {
      "tr": "Taskwarrior görevleri kısa komutlarla eklemenizi, filtrelemenizi ve raporlamanızı sağlar; tekrarlayan görevler, proje hiyerarşisi ve tarih tabanlı hatırlatmalar destekler. Betiklenebilir yapısıyla terminal alışkanlığına sahip kullanıcılara hitap eder.",
      "en": "Taskwarrior adds, filters, and reports tasks with concise commands, supporting recurring tasks, project hierarchies, and date-based urgency. Its scriptable nature suits terminal-oriented users."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install taskwarrior",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install taskwarrior",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://taskwarrior.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `task` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "task add \"Raporu bitir\" due:tomorrow",
            "desc": "Yarına teslimli görev ekler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `task` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "task add \"Raporu bitir\" due:tomorrow",
            "desc": "Add a task due tomorrow"
          }
        ]
      }
    }
  },
  {
    "id": "homebank",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "HomeBank",
    "license": "GPL-2.0",
    "url": "https://www.gethomebank.org/",
    "tags": [
      "Finans",
      "Bütçe",
      "Kişisel"
    ],
    "summary": {
      "tr": "Kişisel hesapları, bütçeleri ve harcama grafiklerini yönetmek için sade finans uygulaması.",
      "en": "A friendly personal finance application for tracking accounts, budgets, and spending charts."
    },
    "description": {
      "tr": "HomeBank; banka ekstresi içe aktarma, hesap bakiyeleri, planlı ödemeler ve kategori bazlı raporlarla kişisel bütçeyi düzenli tutar. QIF, OFX ve CSV biçimlerini destekler.",
      "en": "HomeBank imports bank statements and tracks balances, scheduled payments, and category reports. It supports QIF, OFX, and CSV formats for easy record keeping."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install homebank",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install homebank",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.gethomebank.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `homebank` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "homebank",
            "desc": "HomeBank uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `homebank` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "homebank",
            "desc": "Launch HomeBank from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "khal",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "khal",
    "license": "BSD-3-Clause",
    "url": "https://github.com/pimutils/khal",
    "tags": [
      "Takvim",
      "CalDAV",
      "CLI"
    ],
    "summary": {
      "tr": "CalDAV takvimlerini uçbirimden görüntüleyip yönetmenizi sağlayan takvim istemcisi.",
      "en": "A standards-compliant CLI calendar application that works with CalDAV calendars."
    },
    "description": {
      "tr": "khal, vdirsyncer ile birlikte kullanılarak takvimlerinizi yerel olarak senkronize eder ve uçbirimde günlük/haftalık görünümde gösterir. Etkinlik ekleme, düzenleme ve hatırlatıcıları komut satırından yönetebilirsiniz.",
      "en": "Used with vdirsyncer, khal syncs calendars locally and displays them in terminal day or week views. You can add, edit, and manage reminders from the command line."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install khal",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install khal",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/pimutils/khal",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `khal` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "khal calendar",
            "desc": "Yaklaşan etkinlikleri listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `khal` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "khal calendar",
            "desc": "List upcoming events"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "collabora-online",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Collabora Online",
    "license": "MPL-2.0",
    "url": "https://www.collaboraonline.com/",
    "tags": [
      "Ofis",
      "İş birliği",
      "Web"
    ],
    "summary": {
      "tr": "Tarayıcıdan ortak belge düzenlemeye olanak tanıyan LibreOffice tabanlı çevrimiçi ofis paketi.",
      "en": "A LibreOffice-based online office suite that enables collaborative document editing in the browser."
    },
    "description": {
      "tr": "Collabora Online; yazı, tablo ve sunum belgelerini tarayıcıda açıp birden fazla kullanıcının aynı anda düzenlemesini sağlar. Nextcloud gibi platformlarla entegre edilerek kendi sunucunuzda barındırılabilir.",
      "en": "Collabora Online opens text, spreadsheet, and presentation files in the browser and lets multiple users edit together. It can be self-hosted and integrated with platforms such as Nextcloud."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 9980:9980 --name collabora collabora/code",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://sdk.collaboraonline.com/",
    "usage": {
      "tr": {
        "steps": [
          "Collabora Online uygulamasını uygulama menüsünden veya `docker start collabora` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start collabora",
            "desc": "Collabora Online uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Collabora Online from your application menu or with the `docker start collabora` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start collabora",
            "desc": "Starts Collabora Online"
          }
        ]
      }
    }
  },
  {
    "id": "cryptpad",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "CryptPad",
    "license": "AGPL-3.0",
    "url": "https://cryptpad.org/",
    "tags": [
      "Ofis",
      "Şifreli",
      "İş birliği"
    ],
    "summary": {
      "tr": "Belgeleri, tabloları ve görev panolarını uçtan uca şifreli olarak paylaşmayı sağlayan web platformu.",
      "en": "A web platform for sharing documents, spreadsheets, and task boards with end-to-end encryption."
    },
    "description": {
      "tr": "CryptPad; zengin metin, kod, tablo, sunum, kanban ve anket türlerini destekler ve sunucunun içeriği okuyamayacağı şekilde şifreler. Kendi sunucunuzda barındırarak gizli iş birliği ortamı oluşturabilirsiniz.",
      "en": "CryptPad supports rich text, code, sheets, slides, kanban, and polls, encrypting content so the server cannot read it. Self-hosting creates a private collaboration environment."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 3000:3000 --name cryptpad cryptpad/cryptpad",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://docs.cryptpad.org/",
    "usage": {
      "tr": {
        "steps": [
          "CryptPad uygulamasını uygulama menüsünden veya `docker start cryptpad` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start cryptpad",
            "desc": "CryptPad uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch CryptPad from your application menu or with the `docker start cryptpad` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start cryptpad",
            "desc": "Starts CryptPad"
          }
        ]
      }
    }
  },
  {
    "id": "anytype",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Anytype",
    "license": "AGPL-3.0",
    "url": "https://anytype.io/",
    "tags": [
      "Not",
      "Bilgi tabanı",
      "Yerel öncelikli"
    ],
    "summary": {
      "tr": "Nesneler, ilişkiler ve bloklar etrafında kurulan, yerel öncelikli ve şifreli kişisel bilgi alanı.",
      "en": "A local-first, encrypted personal knowledge space built around objects, relations, and blocks."
    },
    "description": {
      "tr": "Anytype; notlar, görevler, yer imleri ve belgeleri kendi oluşturduğunuz şablonlarla düzenlemenizi sağlar. Veriler cihazda şifreli tutulur ve isteğe bağlı olarak cihazlar arasında eşitlenebilir.",
      "en": "Anytype organises notes, tasks, bookmarks, and documents with templates you design yourself. Data is encrypted on the device and can optionally sync between devices."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.anytype.Anytype",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://anytype.io/",
    "usage": {
      "tr": {
        "steps": [
          "Anytype uygulamasını uygulama menüsünden veya `anytype` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "anytype",
            "desc": "Anytype uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Anytype from your application menu or with the `anytype` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "anytype",
            "desc": "Starts Anytype"
          }
        ]
      }
    }
  },
  {
    "id": "gnote",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Gnote",
    "license": "GPL-3.0",
    "url": "https://wiki.gnome.org/Apps/Gnote",
    "tags": [
      "Not",
      "Wiki",
      "GTK"
    ],
    "summary": {
      "tr": "Bağlantılı notlar oluşturup düzenlemeye odaklanan hafif GNOME not uygulaması.",
      "en": "A lightweight GNOME note-taking application focused on linked notes and quick editing."
    },
    "description": {
      "tr": "Gnote; düz metin ve biçimlendirilmiş notlar, etiketler, arama ve notlar arası bağlantılar sunar. Notları bir wiki gibi düzenleyerek kişisel bilgi tabanı oluşturabilirsiniz.",
      "en": "Gnote offers plain and formatted notes, tags, search, and links between notes. Organising notes like a wiki helps build a personal knowledge base."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnote",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gnote",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Gnote",
    "usage": {
      "tr": {
        "steps": [
          "Gnote uygulamasını uygulama menüsünden veya `gnote` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gnote",
            "desc": "Gnote uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gnote from your application menu or with the `gnote` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "gnote",
            "desc": "Starts Gnote"
          }
        ]
      }
    }
  },
  {
    "id": "trilium",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Trilium Notes",
    "license": "AGPL-3.0",
    "url": "https://triliumnotes.org/",
    "tags": [
      "Not",
      "Hiyerarşi",
      "Web"
    ],
    "summary": {
      "tr": "Büyük kişisel bilgi tabanları için hiyerarşik notlar ve zengin düzenleme sunan uygulama.",
      "en": "An application for large personal knowledge bases with hierarchical notes and rich editing."
    },
    "description": {
      "tr": "Trilium; not ağacı, etiketler, bağlantılar ve betiklenebilir özniteliklerle karmaşık bilgi yapıları oluşturmayı sağlar. Web arayüzüne ek olarak masaüstü istemcisi ve senkronizasyon sunucu desteği vardır.",
      "en": "Trilium supports complex knowledge structures with a note tree, tags, links, and scriptable attributes. It provides a desktop client and sync server alongside its web interface."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 8080:8080 --name trilium -v trilium:/home/node/trilium-data triliumnext/trilium:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://triliumnotes.org/",
    "usage": {
      "tr": {
        "steps": [
          "Trilium Notes uygulamasını uygulama menüsünden veya `docker start trilium` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start trilium",
            "desc": "Trilium Notes uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Trilium Notes from your application menu or with the `docker start trilium` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start trilium",
            "desc": "Starts Trilium Notes"
          }
        ]
      }
    }
  },
  {
    "id": "memos",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Memos",
    "license": "MIT",
    "url": "https://www.usememos.com/",
    "tags": [
      "Not",
      "Günlük",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Kısa notları Markdown ile kaydedip etiketleyebileceğiniz hafif, kendi sunucunuzda çalışan not servisi.",
      "en": "A lightweight self-hosted note service for capturing short Markdown notes with tags."
    },
    "description": {
      "tr": "Memos; düşünceleri hızlıca yazmak için sade bir arayüz sunar, etiket ve arama desteğiyle arşiv oluşturur. Tek konteynerle kurulabilir ve mobil istemcilerle de kullanılabilir.",
      "en": "Memos offers a simple interface for capturing thoughts quickly and organises them with tags and search. It installs as a single container and works with mobile clients too."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 5230:5230 --name memos -v memos:/var/opt/memos neosmemo/memos:stable",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.usememos.com/",
    "usage": {
      "tr": {
        "steps": [
          "Memos uygulamasını uygulama menüsünden veya `docker start memos` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start memos",
            "desc": "Memos uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Memos from your application menu or with the `docker start memos` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start memos",
            "desc": "Starts Memos"
          }
        ]
      }
    }
  },
  {
    "id": "evince",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "Evince",
    "license": "GPL-2.0",
    "url": "https://wiki.gnome.org/Apps/Evince",
    "tags": [
      "PDF",
      "Belge",
      "GNOME"
    ],
    "summary": {
      "tr": "PDF, DjVu, PostScript ve resim belgelerini okumak için sade ve hızlı GNOME belge görüntüleyicisi.",
      "en": "A simple, fast GNOME document viewer for PDF, DjVu, PostScript, and image documents."
    },
    "description": {
      "tr": "Evince; sayfa küçük resimleri, yakınlaştırma, arama, not ekleme ve form doldurma gibi okuma kolaylıkları sunar. Çok sayfalı belgelerde gezinmeyi hızlandıran yer imleri ve bağlantı desteği vardır.",
      "en": "Evince provides reading aids such as page thumbnails, zoom, search, annotations, and form filling. Bookmarks and link support speed up navigation in long documents."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install evince",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install evince",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Evince",
    "usage": {
      "tr": {
        "steps": [
          "Evince uygulamasını uygulama menüsünden veya `evince` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "evince",
            "desc": "Evince uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Evince from your application menu or with the `evince` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "evince",
            "desc": "Starts Evince"
          }
        ]
      }
    }
  },
  {
    "id": "zathura",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "Zathura",
    "license": "Zlib",
    "url": "https://pwmt.org/projects/zathura/",
    "tags": [
      "PDF",
      "Klavye",
      "Hafif"
    ],
    "summary": {
      "tr": "Klavye odaklı, eklentilerle genişleyen ve düşük kaynak kullanan minimalist belge görüntüleyici.",
      "en": "A keyboard-driven, plugin-extensible, and low-resource minimalist document viewer."
    },
    "description": {
      "tr": "Zathura; PDF, DjVu ve PostScript dosyalarını Vim benzeri tuş bağlarıyla hızlıca okumanızı sağlar. Eklentilerle farklı belge biçimleri ve renk/tema özelleştirmeleri eklenebilir.",
      "en": "Zathura reads PDF, DjVu, and PostScript files with Vim-like key bindings. Plugins add support for more document formats and colour/theme customisation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install zathura",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install zathura",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://pwmt.org/projects/zathura/",
    "usage": {
      "tr": {
        "steps": [
          "Zathura uygulamasını uygulama menüsünden veya `zathura` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "zathura",
            "desc": "Zathura uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Zathura from your application menu or with the `zathura` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "zathura",
            "desc": "Starts Zathura"
          }
        ]
      }
    }
  },
  {
    "id": "poppler-utils",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "Poppler Utilities",
    "license": "GPL-2.0",
    "url": "https://poppler.freedesktop.org/",
    "tags": [
      "PDF",
      "CLI",
      "Dönüştürme"
    ],
    "summary": {
      "tr": "PDF dosyalarından metin ve görsel çıkarmak, birleştirmek ve bilgi almak için komut satırı araçları.",
      "en": "Command-line utilities for extracting text and images, merging PDFs, and inspecting document metadata."
    },
    "description": {
      "tr": "Poppler Utilities; pdftotext, pdfimages, pdfinfo, pdftoppm ve pdfunite gibi araçlarla PDF işlemlerini otomatikleştirir. Belge işleme betiklerinde ve arşiv dönüşümlerinde yaygın kullanılır.",
      "en": "Poppler Utilities automates PDF tasks with tools such as pdftotext, pdfimages, pdfinfo, pdftoppm, and pdfunite. They are widely used in document processing scripts and archive conversions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install poppler-utils",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install poppler-utils",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://poppler.freedesktop.org/",
    "usage": {
      "tr": {
        "steps": [
          "Poppler Utilities aracını uçbirimde `pdftotext -v` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "pdftotext -v",
            "desc": "Poppler Utilities uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Poppler Utilities tool in a terminal with the `pdftotext -v` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "pdftotext -v",
            "desc": "Starts Poppler Utilities"
          }
        ]
      }
    }
  },
  {
    "id": "ghostscript",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "Ghostscript",
    "license": "AGPL-3.0",
    "url": "https://www.ghostscript.com/",
    "tags": [
      "PDF",
      "PostScript",
      "CLI"
    ],
    "summary": {
      "tr": "PostScript ve PDF belgelerini yorumlayıp dönüştüren, sıkıştıran ve yazdırmaya hazırlayan motor.",
      "en": "An interpreter for PostScript and PDF documents that converts, compresses, and prepares them for printing."
    },
    "description": {
      "tr": "Ghostscript; PDF'leri farklı sürümlere dönüştürür, görsele çevirir, dosya boyutunu küçültür ve yazıcı sürücüleri için işler. Birçok PDF aracının arka planda kullandığı güçlü bir motordur.",
      "en": "Ghostscript converts PDFs between versions, rasterises pages, reduces file size, and processes jobs for printer drivers. It is a powerful engine used behind the scenes by many PDF tools."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ghostscript",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ghostscript",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.ghostscript.com/",
    "usage": {
      "tr": {
        "steps": [
          "Ghostscript aracını uçbirimde `gs --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "gs --version",
            "desc": "Ghostscript uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Ghostscript tool in a terminal with the `gs --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "gs --version",
            "desc": "Starts Ghostscript"
          }
        ]
      }
    }
  },
  {
    "id": "mupdf",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "MuPDF",
    "license": "AGPL-3.0",
    "url": "https://mupdf.com/",
    "tags": [
      "PDF",
      "Görüntüleyici",
      "Hafif"
    ],
    "summary": {
      "tr": "PDF, XPS, EPUB ve CBZ belgelerini hızlıca açan hafif görüntüleyici ve komut satırı araç seti.",
      "en": "A lightweight viewer and command-line toolkit that opens PDF, XPS, EPUB, and CBZ documents quickly."
    },
    "description": {
      "tr": "MuPDF; düşük bellek kullanımı ve hızlı açılışıyla büyük belgelerde akıcı okuma sağlar. Komut satırı araçlarıyla sayfaları görsele çevirebilir, metin çıkarabilir ve belgeleri dönüştürebilirsiniz.",
      "en": "MuPDF offers smooth reading of large documents with low memory use and fast startup. Its command-line tools rasterise pages, extract text, and convert documents."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mupdf",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mupdf",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mupdf.com/",
    "usage": {
      "tr": {
        "steps": [
          "MuPDF uygulamasını uygulama menüsünden veya `mupdf` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mupdf",
            "desc": "MuPDF uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch MuPDF from your application menu or with the `mupdf` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "mupdf",
            "desc": "Starts MuPDF"
          }
        ]
      }
    }
  },
  {
    "id": "kmymoney",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "KMyMoney",
    "license": "GPL-2.0",
    "url": "https://kmymoney.org/",
    "tags": [
      "Finans",
      "Bütçe",
      "KDE"
    ],
    "summary": {
      "tr": "Hesaplar, bütçeler ve yatırımları yönetmek için KDE masaüstüne yönelik kişisel finans uygulaması.",
      "en": "A personal finance application for the KDE desktop for managing accounts, budgets, and investments."
    },
    "description": {
      "tr": "KMyMoney; gelir-gider takibi, kategori bazlı bütçe, banka hesabı mutabakatı ve yatırım portföyü yönetimi sunar. QIF ve CSV içe aktarma desteğiyle mevcut kayıtlarınızı taşıyabilirsiniz.",
      "en": "KMyMoney offers income and expense tracking, category budgets, account reconciliation, and investment portfolio management. QIF and CSV import help migrate existing records."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kmymoney",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kmymoney",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://kmymoney.org/",
    "usage": {
      "tr": {
        "steps": [
          "KMyMoney uygulamasını uygulama menüsünden veya `kmymoney` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "kmymoney",
            "desc": "KMyMoney uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KMyMoney from your application menu or with the `kmymoney` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "kmymoney",
            "desc": "Starts KMyMoney"
          }
        ]
      }
    }
  },
  {
    "id": "korganizer",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "KOrganizer",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/korganizer/",
    "tags": [
      "Takvim",
      "Görev",
      "KDE"
    ],
    "summary": {
      "tr": "Takvim, yapılacaklar ve randevuları CalDAV desteğiyle yönetmeyi sağlayan KDE planlama uygulaması.",
      "en": "A KDE planning application for managing calendars, to-dos, and appointments with CalDAV support."
    },
    "description": {
      "tr": "KOrganizer; günlük, haftalık ve aylık görünümler, hatırlatıcılar ve tekrarlayan etkinlikler sunar. Yerel takvimlerin yanı sıra Nextcloud ve Google gibi CalDAV hizmetleriyle eşitlenebilir.",
      "en": "KOrganizer provides daily, weekly, and monthly views, reminders, and recurring events. It syncs with local calendars as well as CalDAV services such as Nextcloud and Google."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install korganizer",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install korganizer",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/korganizer/",
    "usage": {
      "tr": {
        "steps": [
          "KOrganizer uygulamasını uygulama menüsünden veya `korganizer` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "korganizer",
            "desc": "KOrganizer uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KOrganizer from your application menu or with the `korganizer` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "korganizer",
            "desc": "Starts KOrganizer"
          }
        ]
      }
    }
  },
  {
    "id": "planner",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Planner",
    "license": "GPL-2.0",
    "url": "https://wiki.gnome.org/Apps/Planner",
    "tags": [
      "Proje",
      "Gantt",
      "Planlama"
    ],
    "summary": {
      "tr": "Görevleri kaynaklara atayıp Gantt şemalarıyla proje takvimi oluşturmak için masaüstü uygulaması.",
      "en": "A desktop application for assigning tasks to resources and building project schedules with Gantt charts."
    },
    "description": {
      "tr": "Planner; iş kırılım yapıları, bağımlılıklar, kaynak atamaları ve ilerleme takibiyle proje planlaması yapar. Birden fazla projeyi tek arayüzde yönetip raporlayabilirsiniz.",
      "en": "Planner supports project planning with work breakdown structures, dependencies, resource assignments, and progress tracking. Multiple projects can be managed and reported from one interface."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install planner",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install planner",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Planner",
    "usage": {
      "tr": {
        "steps": [
          "Planner uygulamasını uygulama menüsünden veya `planner` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "planner",
            "desc": "Planner uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Planner from your application menu or with the `planner` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "planner",
            "desc": "Starts Planner"
          }
        ]
      }
    }
  },
  {
    "id": "vikunja",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Vikunja",
    "license": "AGPL-3.0",
    "url": "https://vikunja.io/",
    "tags": [
      "Görev",
      "Kanban",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Yapılacaklar listeleri, kanban panoları ve takvim görünümüyle kendi sunucunuzda çalışan görev yöneticisi.",
      "en": "A self-hosted task manager with to-do lists, kanban boards, and a calendar view."
    },
    "description": {
      "tr": "Vikunja; projeleri listeler, panolar ve zaman çizelgeleri hâlinde düzenlemenizi, etiket ve öncelik atamanızı sağlar. API ve mobil uygulama desteğiyle ekip veya kişisel kullanıma uygundur.",
      "en": "Vikunja organises projects as lists, boards, and timelines with tags and priorities. API and mobile app support make it suitable for team or personal use."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 3456:3456 --name vikunja -v vikunja:/app/vikunja/files vikunja/vikunja",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://vikunja.io/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Vikunja uygulamasını uygulama menüsünden veya `docker start vikunja` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start vikunja",
            "desc": "Vikunja uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Vikunja from your application menu or with the `docker start vikunja` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start vikunja",
            "desc": "Starts Vikunja"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "appflowy",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "AppFlowy",
    "license": "AGPL-3.0-only",
    "url": "https://appflowy.io/",
    "tags": [
      "Not",
      "Proje yönetimi",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Notlar, görevler ve projeleri tek yerde yönetmenizi sağlayan açık kaynak, kendi sunucunuza kurulabilen Notion alternatifi.",
      "en": "Open-source, self-hostable Notion alternative for managing notes, tasks and projects in one place."
    },
    "description": {
      "tr": "AppFlowy; belge düzenleme, pano görünümü, takvim ve veritabanı tablolarıyla esnek çalışma alanları oluşturur. Yerel çalışabilir veya kendi sunucunuzda barındırarak ekiplerle iş birliği yapabilirsiniz.",
      "en": "AppFlowy lets you build flexible workspaces with documents, board views, calendars and database grids. It can run locally or be self-hosted for team collaboration."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.appflowy.AppFlowy",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://appflowy.com/docs",
    "usage": {
      "tr": {
        "steps": [
          "İlk açılışta çalışma alanı oluşturun.",
          "Yeni sayfalar ekleyip pano, takvim veya tablo görünümlerine geçin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.appflowy.AppFlowy",
            "desc": "AppFlowy'yi başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a workspace on first launch.",
          "Add new pages and switch between board, calendar or grid views."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.appflowy.AppFlowy",
            "desc": "Starts AppFlowy"
          }
        ]
      }
    }
  },
  {
    "id": "notesnook",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Notesnook",
    "license": "GPL-3.0-or-later",
    "url": "https://notesnook.com/",
    "tags": [
      "Not",
      "Gizlilik",
      "Uçtan uca şifreleme"
    ],
    "summary": {
      "tr": "Uçtan uca şifreli, açık kaynak not alma ve günlük tutma uygulamasının masaüstü istemcisi.",
      "en": "Desktop client for the open-source, end-to-end encrypted note-taking and journaling app."
    },
    "description": {
      "tr": "Notesnook; notlar, kontrol listeleri ve ekleri uçtan uca şifreleyerek cihazlar arasında eşitler. Çevrimdışı çalışabilir ve isteğe bağlı olarak kendi barındırdığınız sunucuya bağlanabilir.",
      "en": "Notesnook encrypts notes, checklists and attachments end to end and syncs them across devices. It works offline and can optionally connect to a server you host yourself."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.notesnook.Notesnook",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.notesnook.com/",
    "usage": {
      "tr": {
        "steps": [
          "Hesap oluşturup notlarınızı yazmaya başlayın.",
          "Dilediğiniz not defterlerini oluşturup etiketlerle düzenleyin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.notesnook.Notesnook",
            "desc": "Notesnook'u başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Create an account and start writing notes.",
          "Create notebooks and organise them with tags."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.notesnook.Notesnook",
            "desc": "Starts Notesnook"
          }
        ]
      }
    }
  },
  {
    "id": "scribus",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Scribus",
    "license": "GPL-2.0-or-later",
    "url": "https://www.scribus.net/",
    "tags": [
      "Masaüstü yayıncılık",
      "DTP",
      "PDF"
    ],
    "summary": {
      "tr": "Broşür, dergi ve kitap düzeni için profesyonel açık kaynak masaüstü yayıncılık yazılımı.",
      "en": "Professional open-source desktop publishing software for brochures, magazines and books."
    },
    "description": {
      "tr": "Scribus; çok sayfalı belgelerde metin akışı, ana sayfalar, renk yönetimi ve baskıya hazır PDF çıktısı sunar. Matbaa ve yayıncılık iş akışlarına uygun tipografi araçları içerir.",
      "en": "Scribus offers text flow across multiple pages, master pages, colour management and print-ready PDF export. It includes typography tools suited to print and publishing workflows."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install scribus",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.scribus.net/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni bir belge oluşturup sayfa boyutunu seçin.",
          "Metin ve görsel çerçevelerini yerleştirip dışa aktarma menüsünden PDF olarak kaydedin."
        ],
        "tips": [
          {
            "cmd": "scribus",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app, create a new document and choose the page size.",
          "Place text and image frames and export the document as PDF from the export menu."
        ],
        "tips": [
          {
            "cmd": "scribus",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "zim",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Zim",
    "license": "GPL-2.0-or-later",
    "url": "https://zim-wiki.org/",
    "tags": [
      "Not",
      "Wiki",
      "Markdown"
    ],
    "summary": {
      "tr": "Kişisel not ve wiki sayfalarını düzenli klasörler halinde tutmanızı sağlayan masaüstü uygulaması.",
      "en": "A desktop application for keeping personal notes and wiki pages in organised folders."
    },
    "description": {
      "tr": "Zim, düz metin dosyalarını wiki bağlantıları, etiketler ve görev listeleriyle yönetir. Yazım sırasında biçimlendirme ve görsel ekleme desteği sunar.",
      "en": "Zim manages plain-text files with wiki links, tags and to-do lists. It supports formatting and inserting images while writing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install zim",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://zim-wiki.org/manual/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni bir not defteri klasörü oluşturun.",
          "Sayfalar oluşturup wiki bağlantıları ve görev listeleriyle içerik düzenleyin."
        ],
        "tips": [
          {
            "cmd": "zim",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a new notebook folder.",
          "Create pages and organise content with wiki links and task lists."
        ],
        "tips": [
          {
            "cmd": "zim",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-calendar",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "GNOME Calendar",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Calendar/",
    "tags": [
      "Takvim",
      "GNOME",
      "Etkinlik"
    ],
    "summary": {
      "tr": "GNOME masaüstü için sade ve yerel takvimlerle senkron çalışan takvim uygulaması.",
      "en": "A clean GNOME calendar application that syncs with local and online calendars."
    },
    "description": {
      "tr": "GNOME Calendar; aylık, haftalık ve günlük görünümler sunar, CalDAV hesaplarını destekler ve etkinlikleri hatırlatıcılarla birlikte yönetir.",
      "en": "GNOME Calendar provides month, week and day views, supports CalDAV accounts and manages events with reminders."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnome-calendar",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/Calendar/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve hesap eklemek için çevrimiçi hesaplar bağlantısını kullanın.",
          "Takvim görünümünde güne tıklayıp yeni etkinlik oluşturun."
        ],
        "tips": [
          {
            "cmd": "gnome-calendar",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and use the online accounts link to add an account.",
          "Click a day in the calendar view and create a new event."
        ],
        "tips": [
          {
            "cmd": "gnome-calendar",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "endeavour",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Endeavour",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/GNOME/endeavour",
    "tags": [
      "Görev",
      "Yapılacaklar",
      "GNOME"
    ],
    "summary": {
      "tr": "Görev listelerini gruplar halinde düzenlemenizi sağlayan sade GNOME uygulaması.",
      "en": "A simple GNOME application for organising to-do lists into groups."
    },
    "description": {
      "tr": "Endeavour; yapılacak işleri gruplar ve alt görevler halinde düzenler, son tarihleri ve notları kaydeder. Yerel veri deposuyla çevrimdışı çalışır.",
      "en": "Endeavour organises tasks into groups and subtasks with due dates and notes. It works offline with a local data store."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install endeavour",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/endeavour",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni bir görev grubu oluşturun.",
          "Gruba görevler ekleyip tamamlandıkça işaretleyin."
        ],
        "tips": [
          {
            "cmd": "endeavour",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a new task group.",
          "Add tasks to the group and tick them off as you complete them."
        ],
        "tips": [
          {
            "cmd": "endeavour",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "gtg",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Getting Things GNOME!",
    "license": "GPL-3.0-or-later",
    "url": "https://wiki.gnome.org/Apps/GettingThingsGNOME",
    "tags": [
      "GTD",
      "Görev",
      "GNOME"
    ],
    "summary": {
      "tr": "Verimlilik ilkelerine göre görevleri etiketler ve bağımlılıklarla yöneten GNOME uygulaması.",
      "en": "A GNOME task manager that organises tasks with tags and dependencies following productivity principles."
    },
    "description": {
      "tr": "Getting Things GNOME!; görevleri etiketler, başlangıç tarihleri ve bağımlılıklarla planlar. Gelen kutusu yaklaşımı ve esnek filtrelerle iş akışını düzenlemeyi kolaylaştırır.",
      "en": "Getting Things GNOME! plans tasks with tags, start dates and dependencies. Its inbox workflow and flexible filters simplify task management."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gtg",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/GettingThingsGNOME",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve gelen kutusuna yeni görevler ekleyin.",
          "Etiketler ve başlangıç tarihleriyle görevleri planlayıp tamamlandıkça kapatın."
        ],
        "tips": [
          {
            "cmd": "gtg",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add new tasks to the inbox.",
          "Plan tasks with tags and start dates and close them as you finish."
        ],
        "tips": [
          {
            "cmd": "gtg",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "ledger",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Ledger",
    "license": "BSD-3-Clause",
    "url": "https://www.ledger-cli.org/",
    "tags": [
      "Muhasebe",
      "CLI",
      "Finans"
    ],
    "summary": {
      "tr": "Düz metin dosyalarıyla çift kayıtlı muhasebe tutan komut satırı aracı.",
      "en": "A command-line double-entry accounting tool that works with plain-text files."
    },
    "description": {
      "tr": "Ledger, işlemleri okunabilir metin dosyalarına yazıp bakiyeler, gelir-gider raporları ve bütçeler üretir. Sürüm kontrolüyle denetlenebilir finans kayıtları tutmayı sağlar.",
      "en": "Ledger records transactions in readable text files and produces balances, income statements and budgets. It enables auditable financial records under version control."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ledger",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.ledger-cli.org/docs.html",
    "usage": {
      "tr": {
        "steps": [
          "İşlemlerinizi `.ledger` uzantılı bir metin dosyasına yazın.",
          "`ledger -f dosya.ledger bal` komutuyla hesap bakiyelerini görüntüleyin."
        ],
        "tips": [
          {
            "cmd": "ledger -f dosya.ledger bal",
            "desc": "Hesap bakiyelerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Write your transactions in a `.ledger` text file.",
          "View account balances with `ledger -f file.ledger bal`."
        ],
        "tips": [
          {
            "cmd": "ledger -f file.ledger bal",
            "desc": "Show account balances"
          }
        ]
      }
    }
  },
  {
    "id": "hledger",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "hledger",
    "license": "GPL-3.0-or-later",
    "url": "https://hledger.org/",
    "tags": [
      "Muhasebe",
      "CLI",
      "Finans"
    ],
    "summary": {
      "tr": "Çok platformlu, düz metin tabanlı çift kayıtlı muhasebe aracı.",
      "en": "A cross-platform, plain-text double-entry accounting tool."
    },
    "description": {
      "tr": "hledger; gelir-gider takibi, bütçeleme ve raporlama için komut satırı ve web arayüzü sunar. Ledger dosya biçimini destekler ve öğrenmesi kolay bir komut setiyle gelir.",
      "en": "hledger provides command-line and web interfaces for tracking income and expenses, budgeting and reporting. It supports the Ledger file format and has an approachable command set."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install hledger",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://hledger.org/1.42/hledger.html",
    "usage": {
      "tr": {
        "steps": [
          "İşlemleri bir `.journal` dosyasına ekleyin.",
          "`hledger -f dosya.journal balance` komutuyla bakiye raporu alın."
        ],
        "tips": [
          {
            "cmd": "hledger -f dosya.journal balance",
            "desc": "Bakiye raporunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Add transactions to a `.journal` file.",
          "Get a balance report with `hledger -f file.journal balance`."
        ],
        "tips": [
          {
            "cmd": "hledger -f file.journal balance",
            "desc": "Show the balance report"
          }
        ]
      }
    }
  },
  {
    "id": "beancount",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Beancount",
    "license": "GPL-2.0-only",
    "url": "https://beancount.github.io/",
    "tags": [
      "Muhasebe",
      "Python",
      "Finans"
    ],
    "summary": {
      "tr": "Python ile betiklenebilen düz metin çift kayıtlı muhasebe sistemi.",
      "en": "A scriptable plain-text double-entry accounting system built with Python."
    },
    "description": {
      "tr": "Beancount, işlemleri düz metin dosyasına kaydeder ve Python tabanlı sorgularla raporlar üretir. Girdi doğrulaması, fiyat verileri ve esnek raporlama sunar.",
      "en": "Beancount stores transactions in plain text and generates reports via Python-based queries. It provides input validation, price data and flexible reporting."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install beancount",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://beancount.github.io/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Hesap ve işlemleri `.beancount` dosyasına yazın.",
          "`bean-check dosya.beancount` ile dosyayı doğrulayıp rapor üretin."
        ],
        "tips": [
          {
            "cmd": "bean-check dosya.beancount",
            "desc": "Dosyayı doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Write accounts and transactions in a `.beancount` file.",
          "Validate the file with `bean-check file.beancount` and generate reports."
        ],
        "tips": [
          {
            "cmd": "bean-check file.beancount",
            "desc": "Validate the file"
          }
        ]
      }
    }
  },
  {
    "id": "ocrmypdf",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "OCRmyPDF",
    "license": "MPL-2.0",
    "url": "https://ocrmypdf.readthedocs.io/",
    "tags": [
      "OCR",
      "PDF",
      "CLI"
    ],
    "summary": {
      "tr": "Taranmış PDF dosyalarına aranabilir metin katmanı ekleyen komut satırı aracı.",
      "en": "A command-line tool that adds a searchable text layer to scanned PDF files."
    },
    "description": {
      "tr": "OCRmyPDF, Tesseract OCR motorunu kullanarak görüntü tabanlı PDF'leri aranabilir hale getirir. Sayfa yönünü düzeltir, maskelemeye yardımcı olur ve var olan metni korur.",
      "en": "OCRmyPDF uses the Tesseract OCR engine to make image-based PDFs searchable. It can fix page orientation, help with redaction and preserve existing text."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ocrmypdf",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://ocrmypdf.readthedocs.io/en/latest/",
    "usage": {
      "tr": {
        "steps": [
          "Taranmış PDF dosyası için `ocrmypdf giris.pdf cikis.pdf` komutunu çalıştırın.",
          "Türkçe metin için `-l tur` seçeneğiyle dil modelini belirleyebilirsiniz."
        ],
        "tips": [
          {
            "cmd": "ocrmypdf --help",
            "desc": "Seçenekleri gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `ocrmypdf input.pdf output.pdf` for a scanned PDF.",
          "Use `-l tur` to select the Turkish language model when needed."
        ],
        "tips": [
          {
            "cmd": "ocrmypdf --help",
            "desc": "Show options"
          }
        ]
      }
    }
  },
  {
    "id": "read-it-later",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Read It Later",
    "icon": "com.belmoussaoui.ReadItLater",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/read-it-later",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Web makalelerini kaydedin ve okuyun",
      "en": "Save and read web articles"
    },
    "description": {
      "tr": "Read It Later, yalın bir Wallabag istemcisidir. Makalelerinizi yönetmek için temel özellikleri vardır. Yeni makaleler ekle Makaleyi arşivle Makaleyi sil Makaleyi gözdelere ekle Ayrıca, kod söz dizimi vurgulamayı ve karanlık kipi destekleyen, göze hoş gelen okuyucu kipi ile birlikte gelir.",
      "en": "Read It Later, is a simple Wallabag client. It has the basic features to manage your articles. Add new articles Archive an article Delete an article Favorite an article It also comes with a nice on eyes reader mode that supports code syntax highlighting and a dark mode."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.belmoussaoui.ReadItLater",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/read-it-later",
    "usage": {
      "tr": {
        "steps": [
          "Read It Later uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.belmoussaoui.ReadItLater",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.belmoussaoui.ReadItLater",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Read It Later from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.belmoussaoui.ReadItLater",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.belmoussaoui.ReadItLater",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "rnote",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Rnote",
    "icon": "com.github.flxzt.rnote",
    "license": "GPL-3.0-or-later",
    "url": "https://rnote.flxzt.net",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Eskiz yap ve el yazısıyla notlar al",
      "en": "Sketch and take handwritten notes"
    },
    "description": {
      "tr": "Rnote, eskiz, el yazısı notlar almak ve belgelere ve resimlere açıklama eklemeye yarayan, vektör tabanlı çizim uygulamasıdır. Sorumluluk reddi: Dosya biçimi hala kararsız ve ilerde değişebilir. Sürümler arasındaki uyumluluk da bozulabilir.",
      "en": "Rnote is a vector-based drawing app for sketching, handwritten notes and to annotate documents and pictures. Disclaimer: The file format is still unstable. It might change and break compatibility between versions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.flxzt.rnote",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/flxzt/rnote",
    "usage": {
      "tr": {
        "steps": [
          "Rnote uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.flxzt.rnote",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.flxzt.rnote",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Rnote from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.flxzt.rnote",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.flxzt.rnote",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "foliate",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Foliate",
    "icon": "com.github.johnfactotum.Foliate",
    "license": "GPL-3.0-or-later",
    "url": "https://johnfactotum.github.io/foliate/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Ofis Paketleri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "E-kitapları şık biçimde okuyun",
      "en": "Read e-books in style"
    },
    "description": {
      "tr": "GNOME için özel hazırlanmış modern e-kitap okuyucu Foliate ile okumada yeni bir sayfa açın. Özel tercihlerinize uyacak şekilde tasarlanmış özelleştirme özellikleriyle, dikkat dağıtmayan bir arayüze kendinizi kaptırın. Özellikleri şunlardır: EPUB, Mobipocket, Kindle, FB2, CBZ ve PDF dosyalarını açın Sayfalandırılmış kip ve kaydırmalı kip Yazı tipini ve satır aralığını özelleştirme Açık, sepya, koyu ve ters çevirme kipleri Bölüm imli okuma ilerleme kaydırıcısı Yer imleri ve notlar Kitapta bul Hızlı sözlük araması",
      "en": "Discover a new chapter in reading with Foliate, the modern e-book reader tailored for GNOME. Immerse yourself in a distraction-free interface, with customization features designed to match your unique preferences. Features include: Open EPUB, Mobipocket, Kindle, FB2, CBZ, and PDF files Paginated mode and scrolled mode Customize font and line-spacing Light, sepia, dark, and invert mode Reading progress slider with chapter marks Bookmarks and annotations Find in book Quick dictionary lookup"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.johnfactotum.Foliate",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/johnfactotum/foliate",
    "usage": {
      "tr": {
        "steps": [
          "Foliate uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.johnfactotum.Foliate",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.johnfactotum.Foliate",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Foliate from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.johnfactotum.Foliate",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.johnfactotum.Foliate",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "sessions",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Sessions",
    "icon": "com.pojtinger.felicitas.Sessions",
    "license": "AGPL-3.0-or-later",
    "url": "https://apps.gnome.org/Sessions/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Zamanlanmış çalışma aralıklarıyla odaklan",
      "en": "Focus with timed work intervals"
    },
    "description": {
      "tr": "Oturumlar, Pomodoro tekniği için özel tasarlanmış basit bir görsel zamanlayıcıdır; işinizi düzenli molalarla bölünmüş odaklanma seanslarına ayırarak üretken kalmanıza yardımcı olur. Şu özellikleri sağlar: Özelleştirilebilir zamanlayıcı süreleriyle odaklanmış çalışma seanslarına başlayın Temiz ve dikkat dağıtmayan arayüzle ilerlemenizi takip edin Üretkenliği korumak için düzenli molalar verin",
      "en": "Sessions is a simple visual timer application designed specifically for the pomodoro technique, helping you stay productive by breaking work into focused sessions with regular breaks. It enables you to: Start focused work sessions with customizable timer durations Track your progress with a clean, distraction-free interface Take regular breaks to maintain productivity"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.pojtinger.felicitas.Sessions",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://matrix.to/#/#sessions:matrix.org",
    "usage": {
      "tr": {
        "steps": [
          "Sessions uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.pojtinger.felicitas.Sessions",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.pojtinger.felicitas.Sessions",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Sessions from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.pojtinger.felicitas.Sessions",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.pojtinger.felicitas.Sessions",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "folio",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Folio",
    "icon": "com.toolstack.Folio",
    "license": "GPL-3.0+",
    "url": "https://github.com/toolstack/Folio",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Güzel markdown not alma uygulaması",
      "en": "Beautiful markdown note-taking app"
    },
    "description": {
      "tr": "Not defterleri oluşturun, markdown ile not alın Kimi özelikleri: Neredeyse WYSIWYG markdown oluşturma GNOME aramasıyla aranabilir Vurgulama ve üstünü çizme Not defteri rengine göre uygulama renklendirme Çöp kutusu Markdown belgesi İsteğe bağlı satır numaraları İsteğe bağlı kendiliğinden kayıt Ctrl tıklama ile bağlantıları açma Folio içindeki diğer notlara bağlantı Temel URL ve e-posta adreslerinden kendiliğinden bağlantılar oluştur",
      "en": "Create notebooks and take notes in markdown Some features include: Almost WYSIWYG markdown rendering Searchable through GNOME search Highlight and strikethrough text formatting App themeing based on notebook color Trash can Markdown document Optional line numbers Optional auto save Open links with Control-Click Link to other notes in Folio Automatically create links for bare URL's and e-mail addresses"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.toolstack.Folio",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/toolstack/Folio",
    "usage": {
      "tr": {
        "steps": [
          "Folio uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.toolstack.Folio",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.toolstack.Folio",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Folio from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.toolstack.Folio",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.toolstack.Folio",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "janus",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Janus",
    "icon": "dev.pantheum.janus",
    "license": "GPL-3.0-only",
    "url": "https://github.com/gholmann16/janus",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Basit metin düzenleyici",
      "en": "Simple text editor"
    },
    "description": {
      "tr": "Janus, basit ve yerel bir Linux metin düzenleyicisidir. Yedek ikili düzenleme kipi sayesinde UTF-8 ve ikili verileri destekler. leafpad'in ruhani ardılıdır. İşlemci üzerindeki etkiyi azaltmak için özelliklerden ödün vererek olabildiğince küçük ve verimli olması amaçlanmıştır. Özellikler: Geri al/Yinele Diğer metin düzenleyicilerine benzer kısayol tuşları (örn. leafpad) İspanyolca/Fransızca/Almanca çeviriler Yazdırma özellikleri İsteğe bağlı sözdizimi vurgulama Yedek ikili düzenleme GVFS bağlantısı",
      "en": "Janus is a simple, native linux text editor. Supports UTF-8 and binary data through its fallback binary editing mode. Spiritual successor to leafpad. Intended to be as small and efficient as possible, trading features for a smaller impact on cpu. Features include: Undo/redo Similar keybinds to other text editors (e.g. leafpad) Spanish/French/German Translations Printing capabilities Optional syntax highlighting Fallback binary editing GVFS connectivity"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.pantheum.janus",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/gholmann16/janus",
    "usage": {
      "tr": {
        "steps": [
          "Janus uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.pantheum.janus",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update dev.pantheum.janus",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Janus from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.pantheum.janus",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update dev.pantheum.janus",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "skribisto",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Skribisto",
    "icon": "eu.skribisto.skribisto",
    "license": "GPL-3.0-only",
    "url": "https://github.com/jacquetc/skribisto",
    "tags": [
      "Ofis ve Üretkenlik",
      "Ofis Paketleri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Romanlarınızı planlayın, yazın, yönetin",
      "en": "Plan, write, manage your novels"
    },
    "description": {
      "tr": "Skribisto, ilk fikirden bitmiş el yazmasına kadar romanlar için bir yazma uygulamasıdır. Bölünmüş görünüm ve sekmeler, ayrıca tek bir metin gibi, hatta okurunuzun alacağı biçimde okunabilen bütün bir bölüm, kısım ya da kitap Dikkat dağıtmayan mod ve yalnızca yazdığınız cümleyi tam renkli bırakan soldurma Mantar pano, hikâye rehberi, kenar boşluğunda yorumlar ve dipnotlar Hikâye rehberinizdeki adlar metninizde bulunur ve siz yazarken tamamlanır Herhangi bir öğeye eklenen resimler, dosyalar ve web bağlantıları, bir galeri ve resim görüntüleyiciyle Her metnin yanında kişisel notlarınız için, asla dışa aktarılmayan...",
      "en": "Skribisto is a writing app for novels, from the first idea to the finished manuscript. Split panes and tabs, and a whole chapter, part or book readable as one text, even as your reader will receive it Distraction-free mode, and a fade that leaves only the sentence you are writing in full color Corkboard, story bible, margin comments and footnotes Names from your story bible found in your text and completed as you type Pictures, files and web links attached to any item, with a gallery and an image viewer A scratchpad beside each text for private notes, never exported or counted Word goals, writing sessions, pace..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub eu.skribisto.skribisto",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.skribisto.eu/help/",
    "usage": {
      "tr": {
        "steps": [
          "Skribisto uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run eu.skribisto.skribisto",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update eu.skribisto.skribisto",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Skribisto from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run eu.skribisto.skribisto",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update eu.skribisto.skribisto",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "whoswho",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "WhosWho",
    "icon": "fr.masson_informatique.WhosWho",
    "license": "GPL-3.0+",
    "url": "https://framagit.org/Yvan-Masson/WhosWho",
    "tags": [
      "Ofis ve Üretkenlik",
      "PDF Araçları",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "\"Kim kimdir\", \"yıllık\" veya \"facebook\" olarak da adlandırılan, kişi resimleri ve ilgili adları içeren PDF belgeleri oluşturun",
      "en": "Create PDF documents with people pictures and corresponding name, also called \"who's who\", \"yearbook\" or \"facebook\""
    },
    "description": {
      "tr": "WhosWho, bir dizi resim ve isimden, okullarda kullanıldığı gibi yüzleri ve karşılık gelen isimleri içeren bir PDF belgesi oluşturur. WhosWho kullanıcı için işleri olabildiğince basitleştirmeye çalışır: Resimler yalnızca kişinin yüzünü korumak için otomatik olarak kırpılabilir. Kişilerin adını içeren bir ODS/XLSX dosyanız varsa, dosyayı CSV'ye dışa aktarmanız yeterlidir ve WhosWho bunu kullanabilir. Bir kişinin resmine sahip değilseniz öntanımlı bir resim kullanılabilir. Her biri 150 ve 300 DPI olan birden fazla sayfa düzeni mevcuttur (A4, A3, dikey, yatay...).",
      "en": "From a set of pictures and names, WhosWho creates a PDF document with faces and corresponding names, as used in schools. WhosWho tries to make things as simple as possible for the user: Pictures can be automatically cropped to keep only the person's face. If you have a ODS/XLSX file containing people's name, just export it to CSV and WhosWho will be able to use it. A default picture can be used if you do not have a person's picture. Multiple sheet layouts are available (A4, A3, portrait, landscape…) each one in 150 and 300 DPI."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub fr.masson_informatique.WhosWho",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://framagit.org/Yvan-Masson/WhosWho",
    "usage": {
      "tr": {
        "steps": [
          "WhosWho uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run fr.masson_informatique.WhosWho",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update fr.masson_informatique.WhosWho",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch WhosWho from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run fr.masson_informatique.WhosWho",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update fr.masson_informatique.WhosWho",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "paper-clip",
    "categoryId": "office",
    "subcategoryId": "pdf",
    "name": "Paper Clip",
    "icon": "io.github.diegoivan.pdf_metadata_editor",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/Diego-Ivan/Paper-Clip",
    "tags": [
      "Ofis ve Üretkenlik",
      "PDF Araçları",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "PDF belgesi üst verilerini düzenle",
      "en": "Edit PDF document metadata"
    },
    "description": {
      "tr": "PDF belgelerinin başlığını, yazarını, anahtar kelimelerini ve daha fazla ayrıntısını düzenle",
      "en": "Edit the title, author, keywords and more details of your PDF documents"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.diegoivan.pdf_metadata_editor",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Diego-Ivan/Paper-Clip",
    "usage": {
      "tr": {
        "steps": [
          "Paper Clip uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.diegoivan.pdf_metadata_editor",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.diegoivan.pdf_metadata_editor",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Paper Clip from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.diegoivan.pdf_metadata_editor",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.diegoivan.pdf_metadata_editor",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "flowtime",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Flowtime",
    "icon": "io.github.diegoivanme.flowtime",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/Diego-Ivan/Flowtime",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Zamanınızı akıllıca kullanın",
      "en": "Spend your time wisely"
    },
    "description": {
      "tr": "Pomodoro tekniği sıkıcı bulduğunuz görevler için etkilidir, ancak sevdiğiniz bir şeye %100 odaklandığınızda ara vermek zorunda kalmak can sıkıcı olabilir. Flowtime tekniği bu yüzden mevcuttur: **akışı** kaybetmeden uygun molalar verin.",
      "en": "The Pomodoro technique is efficient for tasks you find boring, but having to take a break when you are 100% concentrated in something you like might be annoying. That's why the Flowtime technique exists: take appropiate breaks without loosing you **flow**."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.diegoivanme.flowtime",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Diego-Ivan/Flowtime",
    "usage": {
      "tr": {
        "steps": [
          "Flowtime uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.diegoivanme.flowtime",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.diegoivanme.flowtime",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Flowtime from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.diegoivanme.flowtime",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.diegoivanme.flowtime",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "valuta",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Valuta",
    "icon": "io.github.idevecore.Valuta",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/ideveCore/valuta",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Para birimleri arasında dönüştür",
      "en": "Convert between currencies"
    },
    "description": {
      "tr": "Valuta, farklı para birimleri arasında dünüşüm yapması gerekenler için ideal basit ve hızlı bir dönüştürme aracıdır. Seyahat ederken, bütçe yaparken ya da para birimleri arasında hızlıca dönüştürme yapmanız gereken her zaman kullanın.",
      "en": "Valuta is a simple and fast conversion tool, ideal for those who need to convert between different currencies repeatedly. Use it while traveling, budgeting, or anytime else you need to quickly convert between two currencies."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.idevecore.Valuta",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/ideveCore/valuta",
    "usage": {
      "tr": {
        "steps": [
          "Valuta uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.idevecore.Valuta",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.idevecore.Valuta",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Valuta from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.idevecore.Valuta",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.idevecore.Valuta",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "nottodbox",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Nottodbox",
    "icon": "io.github.mukonqi.nottodbox",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/mukonqi/nottodbox",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Notları, yapılacakları ve günlükleri düzenleyin",
      "en": "Organize notes, to-dos and diaries"
    },
    "description": {
      "tr": "Nottodbox pöpüler biçimlerde notları, yapılacakları ve günlüklerı oluşturmanızı ve organize etmenizi zengin metin desteğiyle sağlar. Günümüzün hızlı tempolu dünyasında, genellikle aynı anda birden fazla görevi yerine getirmemiz gerekir. Bu nedenle, istediğiniz satır x sütun düzeninde birden fazla belgeyi aynı anda açabilirsiniz. Uygulamanın stilini ve renk düzenini değiştirerek daha rahat hissedebilirsiniz. İşte belgeler/not defterleri için tüm özelleştirme seçenekleri: Bir yapılacağı tamamlanmış/tamamlanmamış olarak işaretleyebilirsiniz. Bir belgeyi günlüğe dönüştürmek için içerik kilidi ekleyebilirsiniz.",
      "en": "Nottodbox allows you to create and organize notes, to-dos, and diaries with rich text support in popular formats. In today's fast-paced world, we often have multiple tasks to handle simultaneously. That's why you can open multiple documents at once in the desired row x column layout. You can change the style and color scheme of the application to make it feel more like home. All customization options for documents/notebooks: You can mark a to-do as completed or uncompleted. You can add a content lock to a document to turn it into a diary. This prevents the backup from being changed."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.mukonqi.nottodbox",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/mukonqi/nottodbox",
    "usage": {
      "tr": {
        "steps": [
          "Nottodbox uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.mukonqi.nottodbox",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.mukonqi.nottodbox",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Nottodbox from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.mukonqi.nottodbox",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.mukonqi.nottodbox",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "progress",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Progress",
    "icon": "io.github.smolblackcat.Progress",
    "license": "MIT",
    "url": "https://github.com/smolBlackCat/progress-tracker",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kanban pano uygulaması",
      "en": "Kanban board application"
    },
    "description": {
      "tr": "İster yazılım geliştirici ya da proje yöneticisi olun, ister kişisel hedeflerinizi takip etmeyi seven biri olun, İlerleme görevlerinizi düzenlemek için gerekli altyapıyı sunan basit ve kullanımı kolay bir çatıdır.",
      "en": "Whether you’re a software developer, a project manager, or simply someone who enjoys keeping track of personal goals, Progress gives you the essential framework to organize tasks effectively while also being simple and easy to use."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.smolblackcat.Progress",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/smolBlackCat/progress-tracker",
    "usage": {
      "tr": {
        "steps": [
          "Progress uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.smolblackcat.Progress",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.smolblackcat.Progress",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Progress from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.smolblackcat.Progress",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.smolblackcat.Progress",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "lifeograph",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Lifeograph",
    "icon": "net.sourceforge.Lifeograph",
    "license": "GPL-3.0",
    "url": "https://lifeograph.sourceforge.net",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Lifeograph girişlerden veri-binası inşa eden çok-platformlu bir not tutma programıdır",
      "en": "Lifeograph is a cross-platform note-taking application that turns entries into structured data"
    },
    "description": {
      "tr": "Lifeograph, güçlü özellikleri sakin ve derinlemesine düşünülmüş arayüzle sunar. Bilgileriniz her zaman sizin cihazınızda kalır ve bütünleşik şifreleme mahremiyerinizi destekler. WYSIWYG düzenleme ile girişleriniz daima nihai şekilde görünür. Dahili veri çekme araçları günlük girişlerinizden dinamik tablo ve grafikler oluşturur.",
      "en": "Lifeograph combines powerful features with a clean and thoughtfully designed interface. Your data stays on your device, and built-in encryption keeps privacy at the core. With WYSIWYG editing, your entries always appear in their final form. Integrated data extraction tools transform your journal entries into dynamic tables and charts. Main features of Lifeograph: Completely local workflow: all data is owned solely by the user Encrypted (with AES256) and unencrypted diaries Powerful and intuitive parametric tagging system Todo management system WYSIWYG rich text formatting (i.e."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.sourceforge.Lifeograph",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/bilheps/lifeograph",
    "usage": {
      "tr": {
        "steps": [
          "Lifeograph uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.sourceforge.Lifeograph",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update net.sourceforge.Lifeograph",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Lifeograph from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.sourceforge.Lifeograph",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update net.sourceforge.Lifeograph",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-contacts",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "GNOME Contacts",
    "icon": "org.gnome.Contacts",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.gnome.org/Contacts/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kişilerinizi yönetin",
      "en": "Manage your contacts"
    },
    "description": {
      "tr": "Kişiler, kişilerinizin bilgilerini saklar ve düzenler. Kişilerinizle ilgili bilgileri oluşturabilir, düzenleyebilir, silebilir ve birbirine bağlayabilirsiniz. Kişiler, tüm kaynaklarınızdaki bilgileri birleştirerek tek yerden yönetmenizi sağlar. Kişiler, ayrıca çevrim içi adres defterleriyle de tümleşerek türlü çevrim içi kaynaklardaki kişileri kendiliğinden birbirine bağlar.",
      "en": "Contacts keeps and organize your contacts information. You can create, edit, delete and link together pieces of information about your contacts. Contacts aggregates the details from all your sources providing a centralized place for managing your contacts. Contacts will also integrate with online address books and automatically link contacts from different online sources."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Contacts",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-contacts",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Contacts uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Contacts",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Contacts",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Contacts from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Contacts",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Contacts",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-notes",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "GNOME Notes",
    "icon": "org.gnome.Notes",
    "license": "GPL-3.0+ and LGPL-3.0 and LGPL-2.0+",
    "url": "https://gitlab.gnome.org/GNOME/bijiben",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GNOME için Notlar",
      "en": "Notes for GNOME"
    },
    "description": {
      "tr": "Serbest biçim notlar veya basit listeler oluşturmanın hızlı ve kolay yolu. İstediğiniz kadar not saklayın ve e-postayla paylaşın. Notlarınızı bilgisayarınızda yerel olarak saklayabilir veya ownCloud gibi çevrim içi hizmetlerle eşzamanlayabilirsiniz.",
      "en": "A quick and easy way to make freeform notes or jot down simple lists. Store as many notes as you like and share them by email. You can store your notes locally on your computer or sync with online services like ownCloud."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Notes",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/bijiben",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Notes uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Notes",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Notes",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Notes from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Notes",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Notes",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-text-editor",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "GNOME Text Editor",
    "icon": "org.gnome.TextEditor",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/TextEditor/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Metin dosyalarını düzenle",
      "en": "Edit text files"
    },
    "description": {
      "tr": "GNOME Metin Düzenleyici, hoş ve basitliğin deneyimine odaklanan metin düzenleyicidir.",
      "en": "GNOME Text Editor is a simple text editor focused on a pleasing default experience."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.TextEditor",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-text-editor",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Text Editor uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.TextEditor",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.TextEditor",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Text Editor from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.TextEditor",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.TextEditor",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-iotas",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "GNOME Iotas",
    "icon": "org.gnome.World.Iotas",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Iotas",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Basit not alma",
      "en": "Simple note taking"
    },
    "description": {
      "tr": "Iotas, mobil öncelikli tasarımıyla dikkat dağıtmayan not alma olanağı sunar. Öne çıkanlar Nextcloud Notes ile isteğe bağlı hızlı eşzamanlama Çevrim dışı not düzenleme, çevrim içi olunca eşzamanlama Kategori düzenleme ve süzme Gözdeler Yazım denetimi Derleme içinde ya da tek tek notlarda arama Odak kipi ve düzenleyici başlığı ve biçimlendirme çubuklarının isteğe bağlı olarak gizlenmesi Ön izlemede: PDF, ODT ve HTML olarak dışa aktarma Masaüstünde olduğu kadar mobil aygıtlarda da güzel görünen yakınsak tasarım GNOME Shell’den Ara Not yedekleme ve geri yükleme (komut satırından, eşzamanlama olmadan kullanmak için)...",
      "en": "Iotas aims to provide distraction-free note taking via its mobile-first design. Featuring Optional speedy sync with Nextcloud Notes Offline note editing, syncing when back online Category editing and filtering Favorites Spell checking Search within the collection or individual notes Focus mode and optional hiding of the editor header and formatting bars In preview: export to PDF, ODT and HTML A convergent design, seeing Iotas as at home on desktop as mobile Search from GNOME Shell Note backup and restoration (from CLI, for using without sync) The ability to change font size and toggle monospace style Writing in..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.World.Iotas",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/iotas",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Iotas uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.World.Iotas",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.World.Iotas",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Iotas from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.World.Iotas",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.World.Iotas",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-bookup",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "GNOME Bookup",
    "icon": "org.gnome.gitlab.ilhooq.Bookup",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/ilhooq/bookup",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Markdown ile notlarınızı sadeleştirin!",
      "en": "Streamline notes with Markdown!"
    },
    "description": {
      "tr": "Bookup, markdown sözdizimini kullanarak not almayı kolaylaştıran, kullanıcı dostu bir uygulamasıdır. İster öğrenci, ister profesyonel, ister sadece fikirlerini not almayı seven biri olun, Bookup not almayı ve düzenlemeyi kolaylaştıran etkili bir yol sunar. Bookup, çok beğenilen Notes-up uygulamasından ilham alıyor. Notes-upʼın en iyi yönlerini aldık ve bunları daha da kullanıcı dostu bir not alma deneyimi sağlayacak şekilde geliştirdik. Bookup, optimum hız ve verimlilik için C ile inşa edilmiş, hızlı performans ve düşük bellek ayak izi sunan bir uygulamadır.",
      "en": "Bookup is a user-friendly note-taking application that streamlines the process with the use of markdown syntax. Whether you're a student, professional, or simply someone who loves to jot down ideas, Bookup offers a seamless and efficient way to capture and organize your notes. Bookup draws inspiration from the highly acclaimed Notes-up application. We have taken the best aspects of Notes-up and enhanced them to create an even more user-friendly note-taking experience. Bookup is built in C for optimal speed and efficiency, offering quick performance and a low memory footprint."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.gitlab.ilhooq.Bookup",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/ilhooq/bookup",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Bookup uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.gitlab.ilhooq.Bookup",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.gitlab.ilhooq.Bookup",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Bookup from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.gitlab.ilhooq.Bookup",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.gitlab.ilhooq.Bookup",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-apostrophe",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "GNOME Apostrophe",
    "icon": "org.gnome.gitlab.somas.Apostrophe",
    "license": "GPL-3.0+",
    "url": "https://apps.gnome.org/Apostrophe/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Markdown’ı şıkça düzenle",
      "en": "Edit Markdown in style"
    },
    "description": {
      "tr": "Temiz, ilgi dağıtmayan markdown düzenleyiciyle yazınıza odaklanın. Özellikler: Rahat yazmaya uygun kullanıcı arayüzü İlgi dağıtmayan kip Karanlık, aydınlık ve sepya temalar Yazım denetimi veya belge istatistikleri gibi bir metin düzenleyiciden beklediğiniz her şey Yazdıklarınızın canlı ön izlemesi Her biçimde dışarıya aktarın: PDF, Word/Libreoffice, LaTeX ve hatta HTML slayt gösterileri",
      "en": "Focus on your writing with a clean, distraction-free markdown editor. Features: An UI tailored to comfortable writing A distraction-free mode Dark, light and sepia themes Everything you expect from a text editor, such as spellchecking or document statistics Live preview of what you write Export to all kind of formats: PDF, Word/Libreoffice, LaTeX, or even HTML slideshows"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.gitlab.somas.Apostrophe",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/apostrophe/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Apostrophe uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.gitlab.somas.Apostrophe",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.gitlab.somas.Apostrophe",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Apostrophe from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.gitlab.somas.Apostrophe",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.gitlab.somas.Apostrophe",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "focuswriter",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "FocusWriter",
    "icon": "org.gottcode.FocusWriter",
    "license": "GPL-3.0+",
    "url": "https://gottcode.org/focuswriter/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Tam ekran kelime işlemci",
      "en": "Fullscreen word processor"
    },
    "description": {
      "tr": "FocusWriter, dikkat dağıtıcı olmayan basit bir kelime işlemcidir. Farenizi ekranın kenarlarına hareket ettirerek eriştiğiniz bir gizleme arabirimi kullanır ve programın tanıdık bir görünüme sahip olmasını sağlarken, yine de yoldan çıkarken kendinizi işinize sokabilirsiniz. FocusWriter, ortam eklemek için yazı tipini, renkleri ve arka plan resmini kontrol eden temalar oluşturarak ortamınızı özelleştirmenizi sağlar. Ayrıca anında güncelleme istatistikleri, günlük hedefler, birden çok açık belge, yazım denetimi ve çok daha fazlasını içerir.",
      "en": "FocusWriter is a simple, distraction-free word processor. It utilizes a hide-away interface that you access by moving your mouse to the edges of the screen, allowing the program to have a familiar look and feel to it while still getting out of the way so that you can immerse yourself in your work. FocusWriter allows you to customize your environment by creating themes that control the font, colors, and background image to add ambiance. It also features on-the-fly updating statistics, daily goals, multiple open documents, spell-checking, and much more."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gottcode.FocusWriter",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gottcode.org/focuswriter/",
    "usage": {
      "tr": {
        "steps": [
          "FocusWriter uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gottcode.FocusWriter",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gottcode.FocusWriter",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch FocusWriter from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gottcode.FocusWriter",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gottcode.FocusWriter",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "crow-translate",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Crow Translate",
    "icon": "org.kde.CrowTranslate",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.kde.org/crowtranslate",
    "tags": [
      "Ofis ve Üretkenlik",
      "Ofis Paketleri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Mozhi’yi kullanarak metin çevirmenize ve seslendirmenize olanak tanıyan bir uygulama",
      "en": "Application that allows you to translate and speak text using Mozhi"
    },
    "description": {
      "tr": "C++/Qt ile yazılmış, Mozhi kullanarak metinleri çevirmenize ve seslendirmenize olanak tanıyan bir uygulama. Özellikler: Mozhi tarafından sağlanan birden çok çeviri işletkesi (bazı örnekler belirli işletkeleri devre dışı bırakabilir)* Ekrandan veya bir seçimden olan metni çevir ve konuş Yüksek derecede özelleştirilebilir kısayollar Zengin seçenekler içeren komut satırı arayüzü D-Bus API’si Linux ve Windows üzerinde kullanılabilir * Mozhi, gizliliğinizi korumak adına bir vekil olarak davranırken, kullandığı üçüncü parti hizmetlerin bazıları gönderdiğiniz metinleri depolayabilir ve çözümleyebilir.",
      "en": "Application written in C++ / Qt that allows you to translate and speak text using Mozhi. Features: Multiple translation engines provided by Mozhi (some instances can disable specific engines)* Translate and speak text from screen or selection Highly customizable shortcuts Command-line interface with rich options D-Bus API Available for Linux and Windows *While Mozhi acts as a proxy to protect your privacy, the third-party services it uses may store and analyze the text you send."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.CrowTranslate",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/crowtranslate",
    "usage": {
      "tr": {
        "steps": [
          "Crow Translate uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.CrowTranslate",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.CrowTranslate",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Crow Translate from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.CrowTranslate",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.CrowTranslate",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "calindori",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Calindori",
    "icon": "org.kde.calindori",
    "license": "GPL-3.0+",
    "url": "https://apps.kde.org/calindori/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Takvim uygulaması",
      "en": "Calendar application"
    },
    "description": {
      "tr": "Yapraklı Takvim, dokunmatik ekran dostu bir takvim uygulamasıdır. Taşınabilir aygıtlar için tasarlanmıştır; ancak masaüstü ortamlarında da çalışabilir. Yapraklı Takvim kullanıcıları, geçmiş ve gelecek tarihleri denetleyebilir, görevleri ve etkinlikleri düzenleyebilir. Uygulama ilk kez yürütülürken, ical standartını izleyen bir takvim dosyası oluşturulur. Alternatif olarak, kullanıcılar ek takvimler oluşturabilir veya var olanları içe aktarabilir. Özellikler: Ajanda Etkinlikler Yapılacaklar Çoklu takvimler Takvim içe aktarma",
      "en": "Calindori is a touch friendly calendar application. It has been designed for mobile devices but it can also run on desktop environments. Users of Calindori are able to check previous and future dates and manage tasks and events. When executing the application for the first time, a new calendar file is created that follows the ical standard. Alternatively, users may create additional calendars or import existing ones. Features: Agenda Events Todos Multiple calendars Import calendar"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.calindori",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/plasma-mobile/calindori",
    "usage": {
      "tr": {
        "steps": [
          "Calindori uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.calindori",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.calindori",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Calindori from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.calindori",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.calindori",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "org-kde-calligra",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Calligra",
    "icon": "org.kde.calligra",
    "license": "GPL-2.0-or-later",
    "url": "https://www.calligra.org/words/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Ofis Paketleri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Hepsi Bir Arada Ofis Paketi",
      "en": "All-in-one office solution"
    },
    "description": {
      "tr": "Calligra bir ofis ve grafik paketidir. Sözcük işleme, tablolar, sunum ve vektör grafikler için araçlar içerir. Calligra Sözcükler, sezgisel bir sözcük işlemcisi ve masaüstü yayım uygulamasıdır. Bununla, zevkle ve kolaylıkla bilgilendirici ve alımlı belgeler oluşturabilirsiniz. Calligra Tablolar, tam özellikli bir hesaplama ve elektronik tablo aracıdır. Gelir ve gider, çalışan çalışma saatleri vb. gibi çeşitli iş ile ilgili elektronik tabloları hızla oluşturmak ve hesaplamak için kullanın. Calligra Sahne, kullanımı kolay; ancak yine de esnek bir sunum uygulamasıdır.",
      "en": "Calligra is an office and graphics suite. It contains applications for word processing, spreadsheets, presentation and vector graphics. Words is an intuitive word processor and desktop publisher application. With it, you can create informative and attractive documents with pleasure and ease. Calligra Sheets is a fully-featured calculation and spreadsheet tool. Use it to quickly create and calculate various business-related spreadsheets, such as income and expenditure, employee working hours, etc. Calligra Stage is an easy to use yet still flexible presentation application."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.calligra",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.calligra.org/words/",
    "usage": {
      "tr": {
        "steps": [
          "Calligra uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.calligra",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.calligra",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Calligra from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.calligra",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.calligra",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "chessament",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Chessament",
    "icon": "org.kde.chessament",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.kde.org/chessament/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Ofis Paketleri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Satranç turnuvası yöneticisi",
      "en": "Chess tournament manager"
    },
    "description": {
      "tr": "Chessament, bir satranç turnuvası yöneticisidir. Şu anda yalnızca İsviçre tarzı turnuvaları destekler.",
      "en": "Chessament is a chess tournament manager. It currently supports individual Swiss-system tournaments."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.chessament",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/games/chessament",
    "usage": {
      "tr": {
        "steps": [
          "Chessament uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.chessament",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.chessament",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Chessament from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.chessament",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.chessament",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ghostwriter",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "ghostwriter",
    "icon": "org.kde.ghostwriter.desktop",
    "license": "GPL-3.0+",
    "url": "https://ghostwriter.kde.org",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Dikkat dağıtmayan bir Markdown metin düzenleyicisi",
      "en": "Distraction-free text editor for Markdown"
    },
    "description": {
      "tr": "ghostwriter; Markdown için siz yazdıkça canlı bir HTML önizlemesi, tema oluşturma, odak kipi, tam ekran kipi, canlı sözcük sayımı ve estetik bir yazım ortamında belgede dolaşma sunan bir dikkat dağıtmayan metin düzenleyicisidir. cmark-gfm Markdown işleyicisi ile birlikte gelir ve eğer kurulularsa Pandoc, MultiMarkDown, Discount ve cmark işlemcileriyle tümleşebilir.",
      "en": "ghostwriter is a distraction-free text editor for Markdown featuring a live HTML preview as you type, theme creation, focus mode, fullscreen mode, live word count, and document navigation in an aesthetic writing environment. It comes with the cmark-gfm Markdown processor built in, and can integrate with Pandoc, MultiMarkdown, Discount, and cmark processors if they are installed."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.ghostwriter.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://ghostwriter.kde.org",
    "usage": {
      "tr": {
        "steps": [
          "ghostwriter uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ghostwriter.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.ghostwriter.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch ghostwriter from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ghostwriter.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.ghostwriter.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kile",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "Kile",
    "icon": "org.kde.kile",
    "license": "GPL-2.0+",
    "url": "https://kile.sourceforge.io",
    "tags": [
      "Ofis ve Üretkenlik",
      "Ofis Paketleri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "TeX/LaTeX Düzenleyicisi",
      "en": "TeX/LaTeX Editor"
    },
    "description": {
      "tr": "Kile, KDE tarafından yapılan kullanıcı dostu bir TeX/LaTeX düzenleyicisidir. Kile, LaTeX'in tüm işlevselliğini grafik bir arabirimde kullanmanıza izin verir ve düzenlemenizin sonuçlarını anında görebilmeniz için etkileşimli önizleme mekanizmaları sunar.",
      "en": "Kile is a user-friendly TeX/LaTeX editor by KDE. Kile gives you the ability to use all the functionality of LaTeX in a graphical interface and has interactive preview mechanisms to readily see the results of editing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kile",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kile",
    "usage": {
      "tr": {
        "steps": [
          "Kile uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kile",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kile",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kile from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kile",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kile",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "klevernotes",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "KleverNotes",
    "icon": "org.kde.klevernotes",
    "license": "GPL-3.0-or-later",
    "url": "https://invent.kde.org/office/klevernotes",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Not Alma Uygulaması",
      "en": "Take and manage your notes"
    },
    "description": {
      "tr": "Akıllı Notlar, taşınabilir ve masaüstü uygulamalarınız için bir not alımı ve yönetimi uygulamasıdır. Markdown kullanır ve içeriğinizi önizlemenize izin verir.",
      "en": "KleverNotes is a note taking and management application for your mobile and desktop devices. It uses markdown and allow you to preview your content."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.klevernotes",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/office/klevernotes",
    "usage": {
      "tr": {
        "steps": [
          "KleverNotes uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.klevernotes",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.klevernotes",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KleverNotes from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.klevernotes",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.klevernotes",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "komodo",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "KomoDo",
    "icon": "org.kde.komodo",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/komodo/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yapılacaklar listeleri ile çalışın",
      "en": "Work on To-Do lists"
    },
    "description": {
      "tr": "KomoDo, todo.txt belirtimini kullanan bir yapılacaklar yöneticisidir. Uyumlu tüm todo.txt dosyalarını ayrıştırır ve bunları kullanımı kolay görev listelerine dönüştürür. KomoDo’nun todo.txt belirtimi için içsel yardımı vardır, bu nedenle yeni başlayanlar için de uygundur! Özellikler Yeni todo.txt dosyaları oluşturun ve onları açın Görevler ekleyin, onları düzenleyin veya silin Görevleri süzün ve içlerinde arama yapın",
      "en": "KomoDo is a todo manager that uses todo.txt specification. It parses any compliant todo.txt files and turns them into easy to use list of tasks. KomoDo has built-in help for the todo.txt specification, so it's suitable for newcomers too! Features Open and create new todo.txt files Add, delete and edit tasks Filter and search tasks"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.komodo",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/komodo",
    "usage": {
      "tr": {
        "steps": [
          "KomoDo uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.komodo",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.komodo",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KomoDo from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.komodo",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.komodo",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kongress",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Kongress",
    "icon": "org.kde.kongress.desktop",
    "license": "GPL-3.0+",
    "url": "https://invent.kde.org/utilities/kongress",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Konferans Eşlikçisi",
      "en": "Conference companion"
    },
    "description": {
      "tr": "Kongre, KDE tarafından yapılan konferanslara yardımcı olması için geliştirilmiş bir uygulamadır",
      "en": "Kongress is a companion application for conferences made by KDE"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kongress.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/kongress",
    "usage": {
      "tr": {
        "steps": [
          "Kongress uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kongress.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kongress.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kongress from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kongress.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kongress.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kontact",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Kontact",
    "icon": "org.kde.kontact",
    "license": "GPL-2.0+",
    "url": "https://kontact.kde.org/components/kontact/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Tüm e-posta, takvim, kişiler ve daha fazlasını tek bir pencerede yönetin",
      "en": "Handle all your emails, calendars, contacts and more within a single window"
    },
    "description": {
      "tr": "E-posta, takvim, kişiler ve diğer kişisel verinizi Kontak ile yönetin. Kontak, her şeyi tek bir yerde toplar ve iletişiminizi yönetmenize, gününüzü organize etmenize ve iş arkadaşlarınızla verimli çalışmanıza yardımcı olur. Kontak, birkaç kişisel bilgi yönetim uygulamasını tek bir pencereye birleştirerek size olası en iyi deneyimi sunar ve üretkenliğinizi artırır. Kontak ile, güçlü bir takımın tüm araçlarını tek bir yerden kullanabilirsiniz. Müseccel web uygulamalarının yaptığının aksine, gizliliğinize önem verir ve açık standartları destekleriz. Kontak, size veriniz üzerinde tam denetim sunar.",
      "en": "Handle your email, calendar, contacts and other personal data with Kontact. Kontact groups everything together in one place and helps you manage your communications, organize your day and work with your colleagues. Kontact unifies several personal information management applications into a single window to give you the best possible experience and boost your productivity. With Kontact you can use all the tools of our powerful suite in one place. Unlike proprietary web applications we value your privacy and support open standards, which is why Kontact gives you full control over your data."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kontact",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kontact",
    "usage": {
      "tr": {
        "steps": [
          "Kontact uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kontact",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kontact",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kontact from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kontact",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kontact",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ktimetracker",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "KTimeTracker",
    "icon": "org.kde.ktimetracker",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/ktimetracker",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kişisel Zaman Ölçer",
      "en": "Personal Time Tracker"
    },
    "description": {
      "tr": "K Zamanölçer, çeşitli görevler ve projeler üzerinde harcadığınız zamanı ölçmenize yarar. Fatura etmeniz gereken çalışma saatlerini ve görev ve tarih başına harcanan saatleri ölçmek için yararlıdır. K Zamanölçer ile, alt ögelere ayrılmış bir projeyi sınırsız dallandırma ile organize edebilirsiniz. Standart klavye ve fare kısayolları çok yalındır ve kullanımı olabildiğince konforlu ve rahat kılar.",
      "en": "KTimeTracker helps you track your personal time spent on various tasks and projects. It is useful for tracking billable hours and can report the hours logged by task and day. With KTimeTracker, you can organize a broken-down project as subtasks with unlimited nesting. The standard keyboard and mouse shortcuts are simple and make the tool really comfortable and intuitive to use."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.ktimetracker",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/pim/ktimetracker",
    "usage": {
      "tr": {
        "steps": [
          "KTimeTracker uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ktimetracker",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.ktimetracker",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KTimeTracker from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ktimetracker",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.ktimetracker",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kwrite",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "KWrite",
    "icon": "org.kde.kwrite.desktop",
    "license": "LGPL-2.1+",
    "url": "https://kate-editor.org/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yalın metin düzenleyicisi",
      "en": "Text Editor"
    },
    "description": {
      "tr": "KWrite, KDE için bir metin düzenleyicisidir. Kate’in düzenleyici bileşeni tabanını kullanır. Özellikler: Dosya türüne göre sözdizim vurgulama Sözcük tamamlama Otomatik girintileme Eklenti desteği Vi giriş kipi",
      "en": "KWrite is a text editor by KDE, based on the Kate's editor component. Features: Syntax highlighting according to the file type Word completion Auto-indentation Plugin support Vi input mode"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kwrite.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kwrite",
    "usage": {
      "tr": {
        "steps": [
          "KWrite uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kwrite.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kwrite.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KWrite from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kwrite.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kwrite.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "marknote",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Marknote",
    "icon": "org.kde.marknote",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/marknote",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Markdown İstemcisi",
      "en": "Write down your thoughts"
    },
    "description": {
      "tr": "Marknote, zengin metin notlar oluşturmanıza ve onları defterlerde organize etmenize olanak tanır. Defterleriniz için bir simge ve vurgu rengi seçerek onları kişiselleştirebilir ve her birini kendi içinde öne çıkarabilirsiniz. Notlarınız, Belgeler klasörünüze Markdown dosyaları olarak kaydedilir; böylece hem Marknote içinden hem de dosya yöneticinizden onlara kolaylıkla erişebilirsiniz.",
      "en": "Marknote lets you create rich text notes and easily organise them into notebooks. You can personalise your notebooks by choosing an icon and accent color for each one, making it easy to distinguish between them and keep your notes at your fingertips. Your notes are saved as Markdown files in your Documents folder, making it easy to use your notes outside of Marknote as well as inside the app."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.marknote",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/office/marknote",
    "usage": {
      "tr": {
        "steps": [
          "Marknote uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.marknote",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.marknote",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Marknote from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.marknote",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.marknote",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "merkuro",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Merkuro",
    "icon": "org.kde.merkuro",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.kde.org/merkuro/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yapılacaklarınızı, etkinliklerinizi ve kişilerinizi kolaylıkla yönetin",
      "en": "Manage your tasks, events and contacts with speed and ease"
    },
    "description": {
      "tr": "Merkuro, görevlerinizi, etkinliklerinizi ve kişilerinizi yönetmenizi sağlayan bir takvim ve iletişim uygulamasıdır. Merkuro, hem yerel takvimleri hem de çok sayıda çevrim içi takvimi destekler: NextCloud, Google® Takvim, Outlook®, Caldav ve daha fazlası. Merkuro masaüstünde, taşınabilir aygıtlarda ve aradaki her şeyde kullanılabilir olma düşüncesiyle yapıldı.",
      "en": "Merkuro is a calendar and contact application that allows you to manage your tasks, events and contacts. Merkuro supports both local calendars as well as a multitude of online calendars: Nextcloud, Google® Calendar, Outlook®, Caldav, and many more. Merkuro was built with the idea to be usable on desktop, on mobile and everything in between."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.merkuro",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/merkuro/",
    "usage": {
      "tr": {
        "steps": [
          "Merkuro uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.merkuro",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.merkuro",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Merkuro from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.merkuro",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.merkuro",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "skrooge",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Skrooge",
    "icon": "org.kde.skrooge",
    "license": "GPL-2.0+",
    "url": "https://skrooge.org/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ev kullanımı için tek girişli muhasebe yönetimi",
      "en": "Single-entry bookkeeping for home use"
    },
    "description": {
      "tr": "Varyemez, basit ve sezgisel olmayı amaçlayan, KDE tarafından desteklenen bir kişisel finans yöneticisidir. Varyemez; harcamalarınızı ve gelirlerinizi takip etmenize, kategorilere ayırmanıza ve bunlarla ilgili raporlar oluşturmanıza olanak tanır.",
      "en": "Skrooge is a personal finance manager powered by KDE that aims to be simple and intuitive. Skrooge allows you to keep track of your expenses and income, categorize them, and build reports of them. Features: QIF, CSV, SKROOGE, KMYMONEY import/export Microsoft Money, OFX, QFX, MT940, GNUCASH, GRISBI, HOMEBANK and MONEY MANAGER EX import Advanced Graphical Reports Multiple tabs to help you organize your work Infinite undo/redo (even after the file was closed !) Instant filtering on transactions and reports Infinite category levels Mass update of transactions Scheduled transactions Track refund of your expenses..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.skrooge",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=skrooge",
    "usage": {
      "tr": {
        "steps": [
          "Skrooge uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.skrooge",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.skrooge",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Skrooge from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.skrooge",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.skrooge",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "mmex-money-manager",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "MMEX Money Manager",
    "icon": "org.moneymanagerex.MMEX",
    "license": "GPL-2.0-only",
    "url": "https://moneymanagerex.org/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Finansmanı organize edin ve nakit akışını takip edin",
      "en": "Organize finances and track cash flow"
    },
    "description": {
      "tr": "Money Manager Ex (MMEX), ücretsiz/özgür, açık kaynaklı, platformlar arası, kullanımı kolay kişisel finans ve para yönetimi yazılımıdır. Finansları düzenlemeye ve nakit akışını izlemeye yardımcı olur. MMEX, kullanıcıların %90'ının kişisel finans uygulamasında görmek isteyeceği tüm temel özellikleri içerir. Tasarım hedefleri, basitlik ve kullanıcı dostu olmaya odaklanmaktır; her gün kullanılabilen bir uygulama.",
      "en": "Money Manager Ex (MMEX) is a free/libre, open-source, cross-platform, easy-to-use personal financial and money management software. It helps organize finances and track cash flow. MMEX includes all the basic features that 90% of users would want to see in a personal finance application. The design goals are to concentrate on simplicity and user-friendliness – an application that can be used everyday."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.moneymanagerex.MMEX",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://moneymanagerex.org/moneymanagerex/",
    "usage": {
      "tr": {
        "steps": [
          "MMEX Money Manager uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.moneymanagerex.MMEX",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.moneymanagerex.MMEX",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch MMEX Money Manager from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.moneymanagerex.MMEX",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.moneymanagerex.MMEX",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "scratchmark",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Scratchmark",
    "icon": "org.scratchmark.Scratchmark",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/sevonj/scratchmark",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yazım için Markdown düzenleyici",
      "en": "Markdown editor for writing"
    },
    "description": {
      "tr": "# Yazım İçin Markdown Düzenleyici **Scratchmark**, yazım için metin düzenleyicidir. İhtiyacınız olan her şeyi sunmaya çalışır ve size engel olmaz, böylece metne odaklanabilirsiniz. Uygulama, makale yazmak ve not almak için kullanılabilir. Dosya yönetimi, çok sayıda dosya içeren büyük projeleri yönetebilen klasör yapısı etrafında oluşturulmuştur. Bilgisayarınızdaki herhangi bir klasörü kitaplığa ekleyebilir ve dosyaları sürükleyip bırakarak taşıyabilirsiniz. Markdown kullanır, yani ==tüm metin biçimlendirmeleri yazarak yapılabilir.== Basit ve sezgiseldir ve herkes kolayca kullanmaya ve yazmaya başlayabilir.",
      "en": "# Markdown Editor for Writing **Scratchmark** is a pleasant text editor for writing. It tries to give you everything you need and otherwise stay out of your way so you can just focus on the text. The app can be used for writing essays and making quick notes alike. Its file management is built around a folder structure that can handle large projects with lots of files. You can add any folder on your computer to the library, and move files around by dragging and dropping."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.scratchmark.Scratchmark",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/sevonj/scratchmark",
    "usage": {
      "tr": {
        "steps": [
          "Scratchmark uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.scratchmark.Scratchmark",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.scratchmark.Scratchmark",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Scratchmark from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.scratchmark.Scratchmark",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.scratchmark.Scratchmark",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "mousepad",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Mousepad",
    "icon": "org.xfce.mousepad",
    "license": "GPL-2.0+",
    "url": "https://xfce.org",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Mousepad, Xfce masaüstü ortamı için basit bir metin düzenleyicidir",
      "en": "Mousepad is a simple text editor for the Xfce desktop environment"
    },
    "description": {
      "tr": "Mousepad, kullanımı kolay ve hızlı düzenleyici olmayı amaçlar. Hedefimiz geliştirme ortamı sunmak veya epey büyük ve sayıca çok eklentili düzenleyici olmaktansa metin dosyalarını hızlıca düzenlemektir. Bunun yanında son GTK yeniliklerini kullanmaya çalışıyoruz; yani, GTK büyük güncellemelerle bizim için de yararlı yenilik eklerse, bu yeni özellikleri Mousepad'e eklemek için GTK gereksinim sürümünü artırabiliriz.",
      "en": "Mousepad aims to be an easy-to-use and fast editor. Our target is an editor for quickly editing text files, not a development environment or an editor with a huge bunch of plugins. On the other hand we try to use the latest GTK features available, which means that if GTK adds something new in a major release that is useful for the editor, we will likely bump the GTK dependency and integrate this new feature in Mousepad."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.xfce.mousepad",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.xfce.org/apps/mousepad/start",
    "usage": {
      "tr": {
        "steps": [
          "Mousepad uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.xfce.mousepad",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.xfce.mousepad",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Mousepad from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.xfce.mousepad",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.xfce.mousepad",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "koreader",
    "categoryId": "office",
    "subcategoryId": "suites",
    "name": "KOReader",
    "icon": "rocks.koreader.KOReader",
    "license": "AGPL-3.0-only",
    "url": "https://koreader.rocks/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Ofis Paketleri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "E-kitap okuyucu",
      "en": "Ebook reader"
    },
    "description": {
      "tr": "KOReader, e-mürekkep ekranları için optimize edilmiş bir e-kitap okuyucudur. Birçok formatı açabilir ve gelişmiş metin ayarlamaları sağlar. Birçok özelliğinden bir seçki için aşağıya bakın: Hem sabit sayfa formatlarını (PDF, DjVu, CBT, CBZ) hem de yeniden akıtılabilir e-kitap formatlarını (EPUB, FB2, Mobi, DOC, CHM, TXT, HTML) destekler. Taranan PDF/DjVu belgeleri yeniden akıtılabilir. Çift sütunlu PDF'leri ve mangaları okumak için özel akış yönleri. E-mürekkep ekranları için optimize edilmiş çok dilli kullanıcı arayüzü. Eksiksiz dizgi seçenekleriyle son derece özelleştirilebilir okuyucu görünümü.",
      "en": "KOReader is an ebook reader optimized for e-ink screens. It can open many formats and provides advanced text adjustments. See below for a selection of its many features: Supports both fixed page formats (PDF, DjVu, CBT, CBZ) and reflowable e-book formats (EPUB, FB2, Mobi, DOC, CHM, TXT, HTML). Scanned PDF/DjVu documents can be reflowed. Special flow directions for reading double column PDFs and manga. Multi-lingual user interface optimized for e-ink screens. Highly customizable reader view with complete typesetting options. Multi-lingual hyphenation dictionaries are bundled in."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub rocks.koreader.KOReader",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/koreader/koreader",
    "usage": {
      "tr": {
        "steps": [
          "KOReader uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run rocks.koreader.KOReader",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update rocks.koreader.KOReader",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KOReader from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run rocks.koreader.KOReader",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update rocks.koreader.KOReader",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "draw-io",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "draw.io",
    "icon": "com.jgraph.drawio.desktop",
    "license": "Apache-2.0",
    "url": "https://about.draw.io",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Diyagram ve akış şemaları oluşturmak için açık kaynak masaüstü uygulaması.",
      "en": "Create and share diagrams"
    },
    "description": {
      "tr": "Diyagram ve akış şemaları oluşturmak için açık kaynak masaüstü uygulaması. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "draw.io is the most flexible and privacy-focused of any production grade diagramming tool. Create flowcharts, process diagrams, org charts, UML, ER diagrams, network diagrams and much more."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.jgraph.drawio.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/jgraph/drawio-desktop",
    "usage": {
      "tr": {
        "steps": [
          "draw.io uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.jgraph.drawio.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.jgraph.drawio.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch draw.io from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.jgraph.drawio.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.jgraph.drawio.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "freeplane",
    "categoryId": "office",
    "subcategoryId": "notes",
    "name": "Freeplane",
    "icon": "org.freeplane.App",
    "license": "GPL-2.0-or-later",
    "url": "https://www.freeplane.org",
    "tags": [
      "Ofis ve Üretkenlik",
      "Not ve Bilgi Yönetimi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Zihin haritaları, bilgi yönetimi ve proje planlama için açık kaynak araç.",
      "en": "Mind Mapping, Knowledge Management, Project Management. Develop, organize and communicate your ideas and knowledge in the most effective way"
    },
    "description": {
      "tr": "Zihin haritaları, bilgi yönetimi ve proje planlama için açık kaynak araç. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Application for Mind Mapping, Knowledge Management, Project Management. Develop, organize and communicate your ideas and knowledge in the most effective way. Freeplane is a free and open source software application that supports thinking, sharing information and getting things done at work, in school and at home. The software can be used for mind mapping and analyzing the information contained in mind maps."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.freeplane.App",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.freeplane.org/wiki/index.php/Home",
    "usage": {
      "tr": {
        "steps": [
          "Freeplane uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.freeplane.App",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.freeplane.App",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Freeplane from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.freeplane.App",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.freeplane.App",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "actual-budget",
    "categoryId": "office",
    "subcategoryId": "planning",
    "name": "Actual Budget",
    "icon": "com.actualbudget.actual",
    "license": "MIT",
    "url": "https://actualbudget.org/",
    "tags": [
      "Ofis ve Üretkenlik",
      "Planlama ve Finans",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yerel ve eşitlenebilir, açık kaynak bütçe ve harcama takibi.",
      "en": "Your Finances made simple"
    },
    "description": {
      "tr": "Yerel ve eşitlenebilir, açık kaynak bütçe ve harcama takibi. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Actual Budget is a fast, privacy-focused finance app based on the Envelope Budgeting method. It prioritizes user control, allowing you to manage your data independently with multi-device sync and optional end-to-end encryption. The app emphasizes user involvement over automation, offering quick, intuitive tools while keeping you in charge of your financial decisions. Designed for speed, Actual Budget has a streamlined interface that minimizes distractions, making it easy to navigate your finances. It operates locally, ensuring functionality without a network connection while syncing data across devices."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.actualbudget.actual",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/actualbudget/actual",
    "usage": {
      "tr": {
        "steps": [
          "Actual Budget uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.actualbudget.actual",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.actualbudget.actual",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Actual Budget from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.actualbudget.actual",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.actualbudget.actual",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
