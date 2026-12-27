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
  }
]);
