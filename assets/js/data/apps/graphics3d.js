window.LP.data.addApps([
  {
    "id": "blender",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Blender",
    "icon": "blender",
    "license": "GPL-3.0",
    "url": "https://www.blender.org/",
    "tags": [
      "3D",
      "Rendering",
      "Animation"
    ],
    "summary": {
      "tr": "3B modelleme, heykeltraşlık, animasyon, simülasyon ve render için eksiksiz üretim paketi.",
      "en": "Industry-grade open-source 3D creation suite for modeling, sculpting, animation, and rendering."
    },
    "description": {
      "tr": "Blender; Cycles ve EEVEE işleme motorları, Geometry Nodes, fizik simülasyonları ve karakter animasyon araçlarıyla dünya çapında stüdyoların kullandığı tam kapsamlı bir 3B yazılımıdır.",
      "en": "Blender combines Cycles raytracing, real-time EEVEE rendering, Geometry Nodes, sculpting, and rigging in a single, fiercely capable open-source 3D suite."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install blender",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install blender",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.blender.Blender",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.blender.org/",
    "usage": {
      "tr": {
        "steps": [
          "Başlangıç ekranından General şablonunu seçerek 3B sahneye girin.",
          "Orta fare tuşuyla sahnede dönün; G, R ve S tuşlarıyla nesneleri taşıyıp ölçekleyin.",
          "Tab tuşuyla Edit Mode'a geçerek yüzey, kenar ve köşeleri modelleyin.",
          "F12 tuşuna basarak aktif kameradan render alın."
        ],
        "tips": [
          {
            "cmd": "G / R / S",
            "desc": "Nesneleri Taşı (Grab), Döndür (Rotate) ve Ölçekle (Scale)"
          },
          {
            "cmd": "Tab",
            "desc": "Object Mode ile Edit Mode arasında geçiş yapar"
          },
          {
            "cmd": "F12",
            "desc": "Aktif sahneyi kameradan render alır"
          }
        ]
      },
      "en": {
        "steps": [
          "Pick the General template from the splash screen to open a 3D scene.",
          "Orbit with middle-mouse drag; transform objects using G, R, and S.",
          "Press Tab to enter Edit Mode and sculpt vertices, edges, and faces.",
          "Press F12 to render the active camera view."
        ],
        "tips": [
          {
            "cmd": "G / R / S",
            "desc": "Grab (move), Rotate, and Scale selected objects"
          },
          {
            "cmd": "Tab",
            "desc": "Toggle between Object Mode and Edit Mode"
          },
          {
            "cmd": "F12",
            "desc": "Render the current camera view"
          }
        ]
      }
    }
  },
  {
    "id": "sweethome3d",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Sweet Home 3D",
    "license": "GPL-2.0",
    "url": "https://www.sweethome3d.com/",
    "tags": [
      "İç mekân",
      "Mimari",
      "Mobilya"
    ],
    "summary": {
      "tr": "Ev ve iç mekân tasarımı için sürükle-bırak mobilyalarla 2B plan ve 3B önizleme sunan araç.",
      "en": "An interior design tool with drag-and-drop furniture, 2D floor plans, and 3D previews."
    },
    "description": {
      "tr": "Sweet Home 3D, bir mekânın kat planını çizip üzerine mobilya yerleştirmenizi ve sonucu gerçek zamanlı 3B olarak görmenizi sağlar. Kapı, pencere, ölçüler ve ışık ayarlarıyla yerleşimi deneyebilir, görüntü veya video olarak dışa aktarabilirsiniz. Masaüstü sürümü açık kaynak lisanslıdır.",
      "en": "Sweet Home 3D lets you draw a floor plan, place furniture on it, and view the result in real-time 3D. You can experiment with doors, windows, measurements, and lighting, then export still images or video. The desktop edition is open source."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install sweethome3d",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.sweethome3d.com/userGuide.jsp",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir proje açın ve duvar çizme aracıyla odanın planını çizin.",
          "Mobilya kataloğundan eşyaları sürükleyip plana bırakın.",
          "3B görünüm penceresinde yerleşimi ve ışığı kontrol edin.",
          "Dosya menüsünden 3B görüntü veya video dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Z",
            "desc": "Son işlemi geri alır"
          },
          {
            "cmd": "Ölçü çizgileri",
            "desc": "Plan görünümünde duvar ve oda ölçülerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new project and draw the room outline with the wall tool.",
          "Drag furniture from the catalogue onto the plan.",
          "Check the layout and lighting in the 3D view pane.",
          "Export a 3D image or video from the File menu."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Z",
            "desc": "Undo the last action"
          },
          {
            "cmd": "Dimension lines",
            "desc": "Show wall and room measurements in the plan view"
          }
        ]
      }
    }
  },
  {
    "id": "freecad",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "FreeCAD",
    "icon": "freecad",
    "license": "LGPL-2.1",
    "url": "https://www.freecad.org/",
    "tags": [
      "CAD",
      "Parametrik",
      "Mühendislik"
    ],
    "summary": {
      "tr": "Parametrik 3B CAD modelleme için mühendislik ve ürün tasarımına yönelik açık kaynak platform.",
      "en": "An open-source parametric 3D CAD platform aimed at engineering and product design."
    },
    "description": {
      "tr": "FreeCAD, parametrik özellik ağacıyla katı modelleme yapmanızı sağlar. Taslak çizim, Part Design, FEM ve mimari çalışma tezgâhlarıyla mekanik parçalardan binalara kadar farklı ölçeklerde model üretebilir; modelleri STEP ve STL gibi biçimlerde dışa aktarabilirsiniz.",
      "en": "FreeCAD provides solid modelling through a parametric feature tree. Workbenches for sketching, Part Design, FEM, and architecture cover projects from mechanical parts to buildings, and models can be exported to formats such as STEP and STL."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install freecad",
        "hint": "apt"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.freecad.FreeCAD",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.freecad.org/Getting_started",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir belge oluşturup çalışma tezgâhı seçicisinden Part Design'ı seçin.",
          "Önce bir Sketch oluşturup ölçülü 2B taslağı çizin.",
          "Pad veya Revolution komutlarıyla taslağı katıya dönüştürün.",
          "Cep ve delik gibi ek özelliklerle modeli tamamlayıp STEP olarak dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "0 / V / F",
            "desc": "Görünümü izometrik, önden veya ölçüye sığdırır"
          },
          {
            "cmd": "Tam belirlenmiş taslak",
            "desc": "Taslağı yeşile çevirerek ölçüleri sabitleyin"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new document and choose Part Design from the workbench selector.",
          "Create a Sketch first and draw a dimensioned 2D profile.",
          "Turn the sketch into a solid with Pad or Revolution.",
          "Finish the model with features such as pockets and holes, then export as STEP."
        ],
        "tips": [
          {
            "cmd": "0 / V / F",
            "desc": "Set isometric or front view, or fit the model to the window"
          },
          {
            "cmd": "Fully constrained sketch",
            "desc": "Turn the sketch green by pinning its dimensions"
          }
        ]
      }
    }
  },
  {
    "id": "openscad",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "OpenSCAD",
    "license": "GPL-2.0",
    "url": "https://openscad.org/",
    "tags": [
      "CAD",
      "3B baskı",
      "Betik"
    ],
    "summary": {
      "tr": "3B modelleri metin betikleriyle tanımlayan, özellikle 3B baskı için programcı dostu CAD aracı.",
      "en": "A programmer-friendly CAD tool that describes 3D models as text scripts, popular for 3D printing."
    },
    "description": {
      "tr": "OpenSCAD, modeli fareyle çizmek yerine küpler, silindirler, birleşim ve çıkarma işlemleriyle bir program gibi yazmanızı sağlar. Parametreli tasarımlar ve sürüm kontrolüyle çalışmak isteyenler için uygundur; STL ve 3MF çıktısı vererek 3B baskıya hazır dosya üretir.",
      "en": "Rather than drawing with a mouse, OpenSCAD describes models as a program built from cubes, cylinders, unions, and differences. It suits parametric designs kept under version control and exports STL and 3MF files ready for 3D printing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openscad",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install openscad",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.openscad.OpenSCAD",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://en.wikibooks.org/wiki/OpenSCAD_User_Manual",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir dosya açın ve cube([20, 20, 10]); satırını yazın.",
          "F5 ile önizlemeyi, F6 ile tam render'ı çalıştırın.",
          "difference() içine ikinci bir şekil ekleyerek delik açın.",
          "STL olarak dışa aktarıp dilimleyiciye aktarın."
        ],
        "tips": [
          {
            "cmd": "F5",
            "desc": "Hızlı önizleme oluşturur"
          },
          {
            "cmd": "F6",
            "desc": "Tam CGAL render'ı çalıştırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a new file and type the line cube([20, 20, 10]);.",
          "Press F5 for a preview or F6 for a full render.",
          "Add a second shape inside difference() to cut a hole.",
          "Export as STL and open the file in your slicer."
        ],
        "tips": [
          {
            "cmd": "F5",
            "desc": "Build a fast preview"
          },
          {
            "cmd": "F6",
            "desc": "Run the full CGAL render"
          }
        ]
      }
    }
  },
  {
    "id": "kicad",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "KiCad",
    "icon": "kicad",
    "license": "GPL-3.0",
    "url": "https://www.kicad.org/",
    "tags": [
      "PCB",
      "Elektronik",
      "Şema"
    ],
    "summary": {
      "tr": "Elektronik şema çizimi ve baskılı devre kartı (PCB) tasarımı için eksiksiz açık kaynak paket.",
      "en": "A complete open-source suite for electronic schematics and printed circuit board design."
    },
    "description": {
      "tr": "KiCad; şema düzenleyici, PCB yerleşim aracı, 3B görüntüleyici ve gerber üreticisiyle profesyonel elektronik tasarım akışı sunar. Kütüphaneleri geniştir, tasarım kurallarını denetler ve üretime hazır imalat dosyaları çıkarır.",
      "en": "KiCad offers a professional electronics design flow with a schematic editor, PCB layout tool, 3D viewer, and Gerber generator. Its libraries are extensive, it checks design rules, and it produces manufacturing-ready output files."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kicad",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kicad",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kicad.KiCad",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kicad.org/",
    "usage": {
      "tr": {
        "steps": [
          "KiCad'den yeni bir proje oluşturun ve şema düzenleyiciyi açın.",
          "Bileşenleri yerleştirip tellerle bağlayın, referansları atayın.",
          "Şemadan PCB'ye aktarın ve kart üzerinde bileşenleri yerleştirin.",
          "Tasarım kurallarını denetleyip gerber dosyalarını üretin."
        ],
        "tips": [
          {
            "cmd": "A",
            "desc": "Şema düzenleyicide bileşen ekler"
          },
          {
            "cmd": "X",
            "desc": "Seçili bağlantıyı veya bileşeni siler"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new project from KiCad and open the schematic editor.",
          "Place components, wire them together, and assign references.",
          "Update the PCB from the schematic and place the footprints on the board.",
          "Run the design rule check and generate Gerber files."
        ],
        "tips": [
          {
            "cmd": "A",
            "desc": "Add a component in the schematic editor"
          },
          {
            "cmd": "X",
            "desc": "Delete the selected wire or component"
          }
        ]
      }
    }
  },
  {
    "id": "librecad",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "LibreCAD",
    "license": "GPL-2.0",
    "url": "https://librecad.org/",
    "tags": [
      "2B CAD",
      "DXF",
      "Teknik çizim"
    ],
    "summary": {
      "tr": "2B teknik çizim ve mimari planlar için hafif, DXF uyumlu CAD uygulaması.",
      "en": "A lightweight, DXF-compatible CAD application for 2D technical drawings and plans."
    },
    "description": {
      "tr": "LibreCAD, 2B teknik resim ve kat planı çizmeye odaklanan hafif bir CAD programıdır. Katmanlar, ölçülendirme, yakalama noktaları ve DXF içe/dışa aktarma desteğiyle mimarlar ve teknik ressamlar için hızlı bir çözüm sunar.",
      "en": "LibreCAD focuses on 2D technical drawing and floor plans. Layers, dimensioning, snap points, and DXF import/export make it a fast option for drafters and technicians."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install librecad",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install librecad",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.librecad.librecad",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://librecad.readthedocs.io/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir çizim açın ve katmanları Katmanlar panelinden tanımlayın.",
          "Çizgi, yay ve daire araçlarıyla planı oluşturun.",
          "Yakalama noktalarını açarak uç ve orta noktalara hassas bağlanın.",
          "Ölçülendirme ekleyip çizimi DXF veya PDF olarak kaydedin."
        ],
        "tips": [
          {
            "cmd": "F7",
            "desc": "Izgara görünürlüğünü değiştirir"
          },
          {
            "cmd": "Ctrl + Z",
            "desc": "Son çizimi geri alır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a new drawing and define layers in the Layer panel.",
          "Draw the plan using line, arc, and circle tools.",
          "Enable snap points to attach precisely to endpoints and midpoints.",
          "Add dimensions and save the drawing as DXF or PDF."
        ],
        "tips": [
          {
            "cmd": "F7",
            "desc": "Toggle grid visibility"
          },
          {
            "cmd": "Ctrl + Z",
            "desc": "Undo the last drawing action"
          }
        ]
      }
    }
  },
  {
    "id": "meshlab",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "MeshLab",
    "license": "GPL-3.0",
    "url": "https://www.meshlab.net/",
    "tags": [
      "3B ağ",
      "Tarama",
      "Temizleme"
    ],
    "summary": {
      "tr": "3B tarama ve ağ modellerini temizleyip düzenlemek için açık kaynak işleme stüdyosu.",
      "en": "An open-source processing studio for cleaning and editing 3D scans and meshes."
    },
    "description": {
      "tr": "MeshLab, fotogrametri ve 3B tarayıcılardan gelen ham ağ verilerini işlemek üzere geliştirildi. Gürültü temizleme, delik kapama, yüzey yeniden oluşturma, ölçüm ve doku eşleme araçlarıyla modelleri baskıya veya oyun motoruna hazırlar; çok sayıda ağ biçimini açar.",
      "en": "MeshLab processes raw mesh data from photogrammetry and 3D scanners. Cleaning noise, closing holes, surface reconstruction, measuring, and texture mapping prepare models for printing or game engines, and it reads many mesh formats."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install meshlab",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install meshlab",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.meshlab.net/#documentation",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve File > Import Mesh ile bir model yükleyin.",
          "Katman listesinden modeli seçip FOV ayarlarıyla görünümü düzenleyin.",
          "Filters menüsünden temizleme ve delik kapama filtrelerini uygulayın.",
          "Dosyayı STL veya PLY biçiminde dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "Filters > Cleaning",
            "desc": "Yinelenen köşeleri ve gürültülü yüzeyleri temizler"
          },
          {
            "cmd": "Render > Triangulation",
            "desc": "Görünüm ve ölçüm için ağı üçgenleştirir"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and load a model with File > Import Mesh.",
          "Select the layer and adjust the view and field of view.",
          "Apply cleaning and hole-filling filters from the Filters menu.",
          "Export the mesh as STL or PLY."
        ],
        "tips": [
          {
            "cmd": "Filters > Cleaning",
            "desc": "Remove duplicate vertices and noisy faces"
          },
          {
            "cmd": "Render > Triangulation",
            "desc": "Triangulate the mesh for display and measuring"
          }
        ]
      }
    }
  },
  {
    "id": "paraview",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "ParaView",
    "license": "BSD-3-Clause",
    "url": "https://www.paraview.org/",
    "tags": [
      "Bilimsel görselleştirme",
      "CFD",
      "Veri analizi"
    ],
    "summary": {
      "tr": "Bilimsel ve mühendislik verilerini görselleştirmek için paralel çalışabilen analiz uygulaması.",
      "en": "A parallel-capable analysis application for visualizing scientific and engineering data."
    },
    "description": {
      "tr": "ParaView; simülasyon ve ölçüm verilerini dilimler, akış çizgileri ve hacim gösterimleriyle incelemeyi sağlar. VTK tabanlıdır, büyük veri kümelerini paralel işleyebilir ve Python betikleriyle tekrarlanabilir görselleştirme akışları kurulabilir. Akışkanlar dinamiği, iklim ve malzeme biliminde yaygındır.",
      "en": "ParaView inspects simulation and measurement data with slices, streamlines, and volume renderings. Built on VTK, it can process large datasets in parallel and supports reproducible visualization pipelines through Python scripting. It is common in CFD, climate, and materials science."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install paraview",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install paraview",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.paraview.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve File > Open ile VTK, CSV veya OpenFOAM verinizi yükleyin.",
          "Apply düğmesine basarak veri kümesini görüntüleme hattına ekleyin.",
          "Filters menüsünden Slice, Stream Tracer veya Contour ekleyin.",
          "Renklendirme çubuğunu ve kamera açısını ayarlayıp görüntü kaydedin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + E",
            "desc": "Görünümü PNG veya PDF olarak kaydeder"
          },
          {
            "cmd": "ParaView Python",
            "desc": "Görselleştirme hattını betikle kaydedip yeniden oynatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and load a VTK, CSV, or OpenFOAM file with File > Open.",
          "Press Apply to add the dataset to the visualization pipeline.",
          "Add Slice, Stream Tracer, or Contour filters from the Filters menu.",
          "Adjust the colour bar and camera, then save the view."
        ],
        "tips": [
          {
            "cmd": "Ctrl + E",
            "desc": "Save the view as PNG or PDF"
          },
          {
            "cmd": "ParaView Python",
            "desc": "Record and replay the visualization pipeline as a script"
          }
        ]
      }
    }
  },
  {
    "id": "godot",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Godot Engine",
    "icon": "godotengine",
    "license": "MIT",
    "url": "https://godotengine.org/",
    "tags": [
      "Oyun motoru",
      "2D",
      "3B"
    ],
    "summary": {
      "tr": "Kendi 2D ve 3B oyunlarınızı geliştirmek için tamamen ücretsiz ve açık kaynak oyun motoru.",
      "en": "A completely free and open-source game engine for building 2D and 3D games."
    },
    "description": {
      "tr": "Godot; düğüm tabanlı sahne sistemi, entegre betik düzenleyici (GDScript/C#) ve gerçek zamanlı 3B oluşturucu sunar. Tek editörden masaüstü ve mobil platformlara oyun dışa aktarabilir, eklenti deposuyla yeteneklerini genişletebilirsiniz.",
      "en": "Godot offers a node-based scene system, an integrated script editor (GDScript/C#), and real-time 3D authoring. You can export to desktop and mobile platforms from one editor and extend it via the asset library."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.godotengine.Godot",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://godotengine.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `godot` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "godot",
            "desc": "Godot Engine uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `godot` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "godot",
            "desc": "Launch Godot Engine from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "wings3d",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Wings 3D",
    "license": "BSD-3-Clause",
    "url": "http://www.wings3d.com/",
    "tags": [
      "3B",
      "Modelleme",
      "Subdivision"
    ],
    "summary": {
      "tr": "Alt bölme (subdivision) modellemeye odaklanan hızlı ve sade 3B modelleme aracı.",
      "en": "A fast, focused 3D modelling tool centred on subdivision-surface workflows."
    },
    "description": {
      "tr": "Wings 3D, düşük çokgenli temel şekillerden yüksek kaliteli organik modeller oluşturmayı kolaylaştıran sezgisel araçlar sunar. Hafif yapısıyla acemi ve orta düzey 3B sanatçılar için uygundur.",
      "en": "Wings 3D offers intuitive tools for turning low-poly primitives into polished organic models. Its lightweight design suits beginner and intermediate 3D artists."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wings3d",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install wings3d",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "http://www.wings3d.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `wings3d` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "wings3d",
            "desc": "Wings 3D uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `wings3d` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "wings3d",
            "desc": "Launch Wings 3D from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "natron",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Natron",
    "license": "GPL-2.0",
    "url": "https://natrongithub.github.io/",
    "tags": [
      "Kompozisyon",
      "VFX",
      "Düğüm tabanlı"
    ],
    "summary": {
      "tr": "Düğüm tabanlı arayüzü ve OpenFX eklentileriyle görsel efekt kompozisyon aracı.",
      "en": "A node-based compositing application for visual effects with OpenFX plugin support."
    },
    "description": {
      "tr": "Natron, film ve video görüntülerinde yeşil perde (keying), izleme, renk düzeltme ve katman birleştirme işlemlerini düğüm grafikleriyle yapar. After Effects benzeri bir kompozisyon ortamı arayan açık kaynak kullanıcılara hitap eder.",
      "en": "Natron handles keying, tracking, colour correction, and compositing through node graphs. It appeals to open-source users looking for an After Effects-style compositing environment."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub fr.natron.Natron",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://natrongithub.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `natron` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "natron",
            "desc": "Natron uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `natron` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "natron",
            "desc": "Launch Natron from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "synfigstudio",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Synfig Studio",
    "license": "GPL-3.0",
    "url": "https://www.synfig.org/",
    "tags": [
      "Animasyon",
      "2B",
      "Vektör"
    ],
    "summary": {
      "tr": "Vektör tabanlı 2B animasyonları parametrik katmanlarla üretmek için açık kaynak stüdyo.",
      "en": "An open-source 2D vector animation suite with parametric layers and tweening."
    },
    "description": {
      "tr": "Synfig Studio, tweening ve iskelet tabanlı animasyonlarla ara kareleri elle çizmeden akıcı 2B animasyonlar oluşturmanızı sağlar. Vektör çizim araçları ve katman sistemiyle çizgi film ve tanıtım videoları üretilebilir.",
      "en": "Synfig Studio creates smooth 2D animation with tweening and skeleton rigs without drawing every in-between frame. Its vector tools and layers suit cartoons and explainer videos."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install synfigstudio",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install synfigstudio",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.synfig.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `synfigstudio` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "synfigstudio",
            "desc": "Synfig Studio uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `synfigstudio` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "synfigstudio",
            "desc": "Launch Synfig Studio from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "pencil2d",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Pencil2D",
    "license": "GPL-3.0",
    "url": "https://www.pencil2d.org/",
    "tags": [
      "Animasyon",
      "2B",
      "Çizim"
    ],
    "summary": {
      "tr": "Geleneksel kare kare çizim animasyonu için hafif ve sezgisel uygulama.",
      "en": "A lightweight and intuitive tool for traditional hand-drawn frame-by-frame animation."
    },
    "description": {
      "tr": "Pencil2D, bitmap ve vektör katmanlarını karıştırarak kare kare animasyon çizmenize, ses eklemenize ve kamera hareketleri tanımlamanıza olanak tanır. Grafik tabletlerle uyumludur ve çocuklar/gençler için öğrenmesi kolaydır.",
      "en": "Pencil2D mixes bitmap and vector layers for frame-by-frame animation, with audio tracks and camera moves. It supports graphics tablets and is easy to learn."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install pencil2d",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install pencil2d",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.pencil2d.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `pencil2d` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "pencil2d",
            "desc": "Pencil2D uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `pencil2d` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "pencil2d",
            "desc": "Launch Pencil2D from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "solvespace",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "SolveSpace",
    "license": "GPL-3.0",
    "url": "https://solvespace.com/",
    "tags": [
      "CAD",
      "Parametrik",
      "2B/3B"
    ],
    "summary": {
      "tr": "Kısıt tabanlı parametrik 2B ve 3B tasarım için hafif CAD uygulaması.",
      "en": "A lightweight parametric 2D and 3D CAD tool driven by geometric constraints."
    },
    "description": {
      "tr": "SolveSpace, ölçü ve geometrik kısıtlar tanımlayarak parçalar tasarlamanızı ve montajlar oluşturmanızı sağlar. Küçük boyutuna rağmen STEP dışa aktarımı ve 3B yazıcı için STL üretimi sunar.",
      "en": "SolveSpace lets you design parts and assemblies by defining dimensions and geometric constraints. Despite its small size it exports STEP and produces STL for 3D printing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install solvespace",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install solvespace",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://solvespace.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `solvespace` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "solvespace",
            "desc": "SolveSpace uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `solvespace` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "solvespace",
            "desc": "Launch SolveSpace from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gmsh",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "Gmsh",
    "license": "GPL-2.0",
    "url": "https://gmsh.info/",
    "tags": [
      "Sonlu elemanlar",
      "Mesh",
      "Mühendislik"
    ],
    "summary": {
      "tr": "Sonlu elemanlar analizleri için 3B sonlu eleman ağı üreten açık kaynak ön/son işlemci.",
      "en": "An open-source 3D finite element mesh generator and pre/post-processor."
    },
    "description": {
      "tr": "Gmsh; CAD geometrisi oluşturma, ağ (mesh) üretme ve sonlu elemanlar çözümlerini görselleştirme araçlarını bir arada sunar. Elmer, CalculiX gibi çözücülerle birlikte mühendislik simülasyonlarında kullanılır.",
      "en": "Gmsh combines CAD geometry creation, meshing, and finite element post-processing. It is used alongside solvers such as Elmer and CalculiX in engineering simulation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gmsh",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gmsh",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gmsh.info/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gmsh` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gmsh",
            "desc": "Gmsh uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `gmsh` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gmsh",
            "desc": "Launch Gmsh from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "fritzing",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "Fritzing",
    "license": "GPL-3.0",
    "url": "https://fritzing.org/",
    "tags": [
      "Elektronik",
      "PCB",
      "Devre"
    ],
    "summary": {
      "tr": "Elektronik devreleri ekmek tahtası görünümünden PCB tasarımına taşıyan kullanıcı dostu araç.",
      "en": "A user-friendly electronics design tool that moves from breadboard layouts to PCB fabrication."
    },
    "description": {
      "tr": "Fritzing; devre şemaları, ekmek tahtası düzenleri ve baskı devre çizimlerini görsel olarak hazırlamanızı sağlar. Arduino ve sensör projelerini belgelemek ve üretime hazırlamak için özellikle eğitimde yaygındır.",
      "en": "Fritzing helps you create schematics, breadboard layouts, and PCB designs visually. It is especially popular in education for documenting Arduino and sensor projects and preparing them for fabrication."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fritzing",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fritzing",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://fritzing.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `fritzing` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "fritzing",
            "desc": "Fritzing uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `fritzing` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "fritzing",
            "desc": "Launch Fritzing from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "cloudcompare",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "CloudCompare",
    "license": "GPL-2.0",
    "url": "https://www.cloudcompare.org/",
    "tags": [
      "Nokta bulutu",
      "3B",
      "Lidar"
    ],
    "summary": {
      "tr": "3B nokta bulutlarını ve üçgen ağları görüntüleyip karşılaştırmak için güçlü araç.",
      "en": "A powerful tool for viewing, editing, and comparing 3D point clouds and triangular meshes."
    },
    "description": {
      "tr": "CloudCompare, lidar taramaları ve fotogrametri çıktılarını işler; hizalama, filtreleme, hacim hesabı ve iki tarama arasındaki farkı görselleştirme gibi işlemler sunar. Araştırma ve mühendislikte yaygın kullanılır.",
      "en": "CloudCompare processes lidar scans and photogrammetry outputs, offering registration, filtering, volume computation, and visual comparison between scans. It is widely used in research and engineering."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cloudcompare",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install cloudcompare",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.cloudcompare.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `cloudcompare` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cloudcompare",
            "desc": "CloudCompare uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `cloudcompare` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "cloudcompare",
            "desc": "Launch CloudCompare from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "veusz",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "Veusz",
    "license": "GPL-2.0",
    "url": "https://veusz.github.io/",
    "tags": [
      "Grafik",
      "Veri",
      "Yayın"
    ],
    "summary": {
      "tr": "Yayına hazır bilimsel grafikler oluşturmak için Python tabanlı çizim uygulaması.",
      "en": "A scientific plotting application for producing publication-quality graphs with a Python backend."
    },
    "description": {
      "tr": "Veusz, veri dosyalarını içe aktarıp çoklu eksenli grafikler, kontur ve 3B sahneler oluşturmanıza olanak tanır. Grafikler düzenlenebilir belgeler olarak kaydedilir ve PDF, SVG veya EPS dışa aktarılır.",
      "en": "Veusz imports data and builds multi-axis plots, contour graphics, and 3D scenes. Charts remain editable and can be exported to PDF, SVG, or EPS."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install veusz",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install veusz",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://veusz.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `veusz` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "veusz",
            "desc": "Veusz uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `veusz` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "veusz",
            "desc": "Launch Veusz from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gnuplot",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "gnuplot",
    "license": "GPL-2.0",
    "url": "http://www.gnuplot.info/",
    "tags": [
      "Grafik",
      "Matematik",
      "Betik"
    ],
    "summary": {
      "tr": "Fonksiyonları ve veri dosyalarını komut satırından grafiklere dönüştüren klasik çizim aracı.",
      "en": "The classic command-line plotting utility for functions and data files."
    },
    "description": {
      "tr": "gnuplot, matematiksel fonksiyonları ve veri tablolarını 2B/3B grafiklere dönüştürür; ekran, PNG, SVG ve LaTeX çıktıları üretebilir. Bilimsel betiklerde tekrarlanabilir grafik üretimi için yaygın olarak kullanılır.",
      "en": "gnuplot turns mathematical functions and data tables into 2D and 3D plots, exporting to screen, PNG, SVG, or LaTeX. It is commonly used for reproducible plotting inside scientific scripts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnuplot",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gnuplot",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "http://www.gnuplot.info/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gnuplot` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gnuplot -p -e \"plot sin(x)\"",
            "desc": "Hızlı bir sinüs grafiği çizer"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `gnuplot` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gnuplot -p -e \"plot sin(x)\"",
            "desc": "Draw a quick sine plot"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "makehuman",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "MakeHuman",
    "license": "AGPL-3.0",
    "url": "http://www.makehumancommunity.org/",
    "tags": [
      "İnsan modeli",
      "3B",
      "Karakter"
    ],
    "summary": {
      "tr": "Parametrik ayarlarla gerçekçi insan karakterleri oluşturup 3B model dosyası olarak dışa aktaran araç.",
      "en": "A tool for creating realistic human characters with parametric controls and exporting them as 3D models."
    },
    "description": {
      "tr": "MakeHuman; yaş, boy, yüz hatları ve vücut yapısı gibi yüzlerce kaydırıcıyla karakter tasarlamanızı sağlar. Oluşturulan modeller Blender ve diğer 3B yazılımlara OBJ, FBX veya glTF olarak aktarılabilir.",
      "en": "MakeHuman lets you design characters with hundreds of sliders for age, height, facial features, and body shape. Models can be exported to Blender and other 3D software as OBJ, FBX, or glTF."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install makehuman",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install makehuman",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "http://www.makehumancommunity.org/",
    "usage": {
      "tr": {
        "steps": [
          "MakeHuman uygulamasını uygulama menüsünden veya `makehuman` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "makehuman",
            "desc": "MakeHuman uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch MakeHuman from your application menu or with the `makehuman` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "makehuman",
            "desc": "Starts MakeHuman"
          }
        ]
      }
    }
  },
  {
    "id": "blockbench",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Blockbench",
    "license": "GPL-3.0",
    "url": "https://www.blockbench.net/",
    "tags": [
      "Düşük poligon",
      "Voxel",
      "Minecraft"
    ],
    "summary": {
      "tr": "Minecraft ve düşük poligonlu modeller için tasarlanmış sade, tarayıcı tabanlı 3B düzenleyici.",
      "en": "A simple 3D editor designed for Minecraft and low-poly models, also available in the browser."
    },
    "description": {
      "tr": "Blockbench; küp, mesh ve voxel modelleme araçlarıyla oyun varlıkları oluşturmayı kolaylaştırır. Dokuları boyayabilir, animasyon hazırlayabilir ve Minecraft, glTF veya OBJ biçimlerinde dışa aktarabilirsiniz.",
      "en": "Blockbench makes game asset creation easy with cube, mesh, and voxel modelling tools. You can paint textures, prepare animations, and export to Minecraft, glTF, or OBJ formats."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.blockbench.Blockbench",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.blockbench.net/",
    "usage": {
      "tr": {
        "steps": [
          "Blockbench uygulamasını uygulama menüsünden veya `blockbench` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "blockbench",
            "desc": "Blockbench uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Blockbench from your application menu or with the `blockbench` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "blockbench",
            "desc": "Starts Blockbench"
          }
        ]
      }
    }
  },
  {
    "id": "open3d",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Open3D",
    "license": "MIT",
    "url": "https://www.open3d.org/",
    "tags": [
      "Nokta bulutu",
      "3B veri",
      "Python"
    ],
    "summary": {
      "tr": "3B nokta bulutlarını ve mesh verilerini işlemek, görselleştirmek ve dönüştürmek için Python kütüphanesi.",
      "en": "A Python library for processing, visualising, and converting 3D point clouds and mesh data."
    },
    "description": {
      "tr": "Open3D; nokta bulutu kayıt, filtreleme, yüzey yeniden yapılandırma ve mesh işleme algoritmaları sunar. LiDAR veya RGB-D verisiyle çalışan araştırmacılar ve geliştiriciler için kapsamlı bir araç setidir.",
      "en": "Open3D provides point-cloud registration, filtering, surface reconstruction, and mesh processing algorithms. It is a comprehensive toolkit for researchers and developers working with LiDAR or RGB-D data."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install open3d",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.open3d.org/",
    "usage": {
      "tr": {
        "steps": [
          "Open3D aracını uçbirimde `python3 -c \"import open3d; print(open3d.__version__)\"` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import open3d; print(open3d.__version__)\"",
            "desc": "Open3D uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Open3D tool in a terminal with the `python3 -c \"import open3d; print(open3d.__version__)\"` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import open3d; print(open3d.__version__)\"",
            "desc": "Starts Open3D"
          }
        ]
      }
    }
  },
  {
    "id": "qelectrotech",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "QElectroTech",
    "license": "GPL-2.0",
    "url": "https://qelectrotech.org/",
    "tags": [
      "Elektrik",
      "Şema",
      "CAD"
    ],
    "summary": {
      "tr": "Elektrik tesisatı ve devre şemaları çizmek için sembol kütüphaneleriyle gelen CAD uygulaması.",
      "en": "A CAD application with symbol libraries for drawing electrical installations and circuit diagrams."
    },
    "description": {
      "tr": "QElectroTech, bileşen kütüphanesinden sürükle-bırak sembollerle profesyonel elektrik şemaları oluşturmayı sağlar. Projeleri yazdırılabilir PDF veya AutoCAD uyumlu biçimlerde dışa aktarabilir, yeni semboller ekleyebilirsiniz.",
      "en": "QElectroTech lets you build professional electrical diagrams by dragging symbols from its component library. Projects can be exported to printable PDF or AutoCAD-compatible formats, and new symbols can be added."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qelectrotech",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qelectrotech",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://qelectrotech.org/",
    "usage": {
      "tr": {
        "steps": [
          "QElectroTech uygulamasını uygulama menüsünden veya `qelectrotech` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "qelectrotech",
            "desc": "QElectroTech uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch QElectroTech from your application menu or with the `qelectrotech` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "qelectrotech",
            "desc": "Starts QElectroTech"
          }
        ]
      }
    }
  },
  {
    "id": "librepcb",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "LibrePCB",
    "license": "GPL-3.0",
    "url": "https://librepcb.org/",
    "tags": [
      "Baskı devre",
      "Elektronik",
      "EDA"
    ],
    "summary": {
      "tr": "Baskı devre kartları ve elektronik şemalar tasarlamak için açık kaynak EDA uygulaması.",
      "en": "An open-source EDA application for designing printed circuit boards and electronic schematics."
    },
    "description": {
      "tr": "LibrePCB; şema yakalama, bileşen kütüphaneleri, PCB yerleşimi ve üretim dosyası çıktısı sunar. Sürüm kontrolüne uygun metin tabanlı proje dosyaları ve çapraz platform desteğiyle öne çıkar.",
      "en": "LibrePCB offers schematic capture, component libraries, PCB layout, and manufacturing output. It stands out with cross-platform support and text-based project files suited to version control."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install librepcb",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install librepcb",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://librepcb.org/",
    "usage": {
      "tr": {
        "steps": [
          "LibrePCB uygulamasını uygulama menüsünden veya `librepcb` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "librepcb",
            "desc": "LibrePCB uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch LibrePCB from your application menu or with the `librepcb` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "librepcb",
            "desc": "Starts LibrePCB"
          }
        ]
      }
    }
  },
  {
    "id": "ngspice",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "ngspice",
    "license": "BSD-3-Clause",
    "url": "https://ngspice.sourceforge.io/",
    "tags": [
      "Devre simülasyonu",
      "SPICE",
      "Analog"
    ],
    "summary": {
      "tr": "Analog ve karma sinyal elektronik devrelerini simüle etmek için açık kaynak SPICE motoru.",
      "en": "An open-source SPICE engine for simulating analog and mixed-signal electronic circuits."
    },
    "description": {
      "tr": "ngspice, direnç, transistör ve işlemsel yükselteç gibi bileşenlerden oluşan devrelerin DC, AC, geçici ve gürültü analizlerini yapar. Komut dosyalarıyla otomatik simülasyon ve çıktı grafikleri oluşturulabilir.",
      "en": "ngspice performs DC, AC, transient, and noise analysis on circuits with resistors, transistors, operational amplifiers, and more. Scripts automate simulations and output plots."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ngspice",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ngspice",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://ngspice.sourceforge.io/",
    "usage": {
      "tr": {
        "steps": [
          "ngspice aracını uçbirimde `ngspice` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "ngspice",
            "desc": "ngspice uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the ngspice tool in a terminal with the `ngspice` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "ngspice",
            "desc": "Starts ngspice"
          }
        ]
      }
    }
  },
  {
    "id": "gerbv",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "Gerbv",
    "license": "GPL-2.0",
    "url": "https://github.com/gerbv/gerbv",
    "tags": [
      "Gerber",
      "PCB",
      "Görüntüleyici"
    ],
    "summary": {
      "tr": "Baskı devre üretim dosyalarını (Gerber) katman katman incelemek için hafif görüntüleyici.",
      "en": "A lightweight viewer for inspecting printed circuit board fabrication files (Gerber) layer by layer."
    },
    "description": {
      "tr": "Gerbv; RS-274X Gerber, Excellon delik ve partlist dosyalarını açar, katmanları üst üste bindirerek kontrol etmenizi sağlar. Üretim öncesi hatalı çizimleri fark etmek için pratik bir doğrulama aracıdır.",
      "en": "Gerbv opens RS-274X Gerber, Excellon drill, and partlist files, letting you overlay layers for inspection. It is a practical check tool for catching drawing errors before fabrication."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gerbv",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gerbv",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/gerbv/gerbv",
    "usage": {
      "tr": {
        "steps": [
          "Gerbv uygulamasını uygulama menüsünden veya `gerbv` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gerbv",
            "desc": "Gerbv uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gerbv from your application menu or with the `gerbv` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "gerbv",
            "desc": "Starts Gerbv"
          }
        ]
      }
    }
  },
  {
    "id": "calculix",
    "categoryId": "graphics3d",
    "subcategoryId": "cad",
    "name": "CalculiX",
    "license": "GPL-2.0",
    "url": "https://www.calculix.de/",
    "tags": [
      "Sonlu elemanlar",
      "Mühendislik",
      "Simülasyon"
    ],
    "summary": {
      "tr": "Isı, gerilme ve mekanik problemleri sonlu elemanlar yöntemiyle çözen açık kaynak çözücü.",
      "en": "An open-source finite-element solver for thermal, stress, and mechanical problems."
    },
    "description": {
      "tr": "CalculiX; statik ve dinamik yapı analizi, doğrusal olmayan malzeme davranışı ve ısı transferi hesapları yapar. ABAQUS uyumlu giriş dosyalarını işleyebilir ve sonuçları görselleştirme araçlarıyla inceleyebilirsiniz.",
      "en": "CalculiX handles static and dynamic structural analysis, non-linear material behaviour, and heat-transfer calculations. It reads ABAQUS-compatible input files and results can be inspected with visualisation tools."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install calculix-ccx",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install calculix-ccx",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.calculix.de/",
    "usage": {
      "tr": {
        "steps": [
          "CalculiX aracını uçbirimde `ccx -v` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "ccx -v",
            "desc": "CalculiX uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the CalculiX tool in a terminal with the `ccx -v` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "ccx -v",
            "desc": "Starts CalculiX"
          }
        ]
      }
    }
  },
  {
    "id": "pymol",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "PyMOL",
    "license": "Python Software Foundation License",
    "url": "https://pymol.org/",
    "tags": [
      "Molekül",
      "Biyoloji",
      "3B"
    ],
    "summary": {
      "tr": "Protein ve moleküler yapıları yüksek kaliteli 3B görsellerle incelemek için görselleştirme programı.",
      "en": "A visualisation program for inspecting protein and molecular structures with high-quality 3D graphics."
    },
    "description": {
      "tr": "PyMOL, PDB ve benzeri yapı dosyalarını yükleyip zincir, yan grup ve etkileşimleri vurgulayabilir. Seçim komutları, ölçüm araçları ve betik desteğiyle yapısal biyoloji çalışmalarında yaygın kullanılır.",
      "en": "PyMOL loads PDB and similar structure files and highlights chains, side groups, and interactions. Selection commands, measurement tools, and scripting are widely used in structural biology."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install pymol",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install pymol",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://pymol.org/",
    "usage": {
      "tr": {
        "steps": [
          "PyMOL uygulamasını uygulama menüsünden veya `pymol` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "pymol",
            "desc": "PyMOL uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch PyMOL from your application menu or with the `pymol` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "pymol",
            "desc": "Starts PyMOL"
          }
        ]
      }
    }
  },
  {
    "id": "jmol",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "Jmol",
    "license": "LGPL-2.0",
    "url": "https://jmol.sourceforge.net/",
    "tags": [
      "Kimya",
      "Molekül",
      "Java"
    ],
    "summary": {
      "tr": "Kimyasal yapıları ve molekülleri etkileşimli olarak incelemeyi sağlayan Java tabanlı görselleştirici.",
      "en": "A Java-based viewer for interactively inspecting chemical structures and molecules."
    },
    "description": {
      "tr": "Jmol; PDB, CIF, XYZ ve MOL gibi formatları destekler; yüzeyler, yörüngeler ve titreşim modları gösterebilir. Öğretim ve araştırmada moleküler yapıları keşfetmek için kullanışlıdır.",
      "en": "Jmol supports formats such as PDB, CIF, XYZ, and MOL, and can display surfaces, orbitals, and vibrational modes. It is useful for exploring molecular structures in teaching and research."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install jmol",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install jmol",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://jmol.sourceforge.net/",
    "usage": {
      "tr": {
        "steps": [
          "Jmol uygulamasını uygulama menüsünden veya `jmol` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "jmol",
            "desc": "Jmol uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Jmol from your application menu or with the `jmol` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "jmol",
            "desc": "Starts Jmol"
          }
        ]
      }
    }
  },
  {
    "id": "fityk",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "Fityk",
    "license": "GPL-2.0",
    "url": "https://fityk.nieto.pl/",
    "tags": [
      "Eğri uydurma",
      "Bilimsel",
      "Grafik"
    ],
    "summary": {
      "tr": "Deneysel verilere tepe ve eğri uydurma işlemleri yapmak için bilimsel analiz uygulaması.",
      "en": "A scientific analysis application for peak fitting and curve fitting of experimental data."
    },
    "description": {
      "tr": "Fityk; XRD, spektroskopi ve kromatografi gibi verilerde tepe tanımlama, arka plan çıkarma ve doğrusal olmayan uydurma yapar. Grafik arayüzü ve komut dosyası desteğiyle tekrarlanabilir analizler sunar.",
      "en": "Fityk identifies peaks, subtracts backgrounds, and performs non-linear fitting on XRD, spectroscopy, and chromatography data. It offers reproducible analysis through a graphical interface and scripting."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fityk",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fityk",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://fityk.nieto.pl/",
    "usage": {
      "tr": {
        "steps": [
          "Fityk uygulamasını uygulama menüsünden veya `fityk` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "fityk",
            "desc": "Fityk uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Fityk from your application menu or with the `fityk` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "fityk",
            "desc": "Starts Fityk"
          }
        ]
      }
    }
  },
  {
    "id": "k3dsurf",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "K3DSurf",
    "license": "GPL-2.0",
    "url": "https://k3dsurf.sourceforge.net/",
    "tags": [
      "Matematik",
      "Yüzey",
      "Parametrik"
    ],
    "summary": {
      "tr": "Parametrik denklemlerle 3B matematiksel yüzeyler çizmek için görselleştirme aracı.",
      "en": "A visualisation tool for plotting 3D mathematical surfaces from parametric equations."
    },
    "description": {
      "tr": "K3DSurf; örtük, açık ve parametrik denklemlerden 3B yüzeyler üretir; animasyon ve farklı renklendirme seçenekleri sunar. Matematik eğitimi ve fonksiyonların geometrisini keşfetmek için idealdir.",
      "en": "K3DSurf generates 3D surfaces from implicit, explicit, and parametric equations, with animation and colouring options. It is ideal for maths education and exploring the geometry of functions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install k3dsurf",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install k3dsurf",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://k3dsurf.sourceforge.net/",
    "usage": {
      "tr": {
        "steps": [
          "K3DSurf uygulamasını uygulama menüsünden veya `k3dsurf` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "k3dsurf",
            "desc": "K3DSurf uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch K3DSurf from your application menu or with the `k3dsurf` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "k3dsurf",
            "desc": "Starts K3DSurf"
          }
        ]
      }
    }
  },
  {
    "id": "graphviz",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "Graphviz",
    "license": "EPL-1.0",
    "url": "https://graphviz.org/",
    "tags": [
      "Graf",
      "Diyagram",
      "DOT"
    ],
    "summary": {
      "tr": "DOT diliyle tanımlanan ağ, akış ve ilişki grafiklerini otomatik yerleştiren görselleştirme aracı.",
      "en": "A visualisation tool that automatically lays out network, flow, and relationship graphs defined in the DOT language."
    },
    "description": {
      "tr": "Graphviz; düğüm ve kenarlardan oluşan grafikleri PNG, SVG veya PDF olarak üretir. Yazılım mimarisi, bağımlılık ağaçları ve durum makineleri gibi yapıları düzenli diyagramlara dönüştürmek için standart araçtır.",
      "en": "Graphviz renders graphs of nodes and edges as PNG, SVG, or PDF. It is a standard tool for turning software architecture, dependency trees, and state machines into neat diagrams."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install graphviz",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install graphviz",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://graphviz.org/",
    "usage": {
      "tr": {
        "steps": [
          "Graphviz aracını uçbirimde `dot -V` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "dot -V",
            "desc": "Graphviz uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Graphviz tool in a terminal with the `dot -V` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "dot -V",
            "desc": "Starts Graphviz"
          }
        ]
      }
    }
  },
  {
    "id": "pyvista",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "PyVista",
    "license": "MIT",
    "url": "https://docs.pyvista.org/",
    "tags": [
      "3B",
      "Python",
      "Mesh"
    ],
    "summary": {
      "tr": "Bilimsel 3B verileri ve meshleri Python içinde görselleştirmek için VTK tabanlı kütüphane.",
      "en": "A VTK-based library for visualising scientific 3D data and meshes from Python."
    },
    "description": {
      "tr": "PyVista; okunabilir bir Python arayüzüyle VTK yeteneklerine erişim sağlar; hacim, yüzey ve nokta bulutu görselleştirmesi sunar. Jupyter defterleri ve masaüstü pencereleriyle etkileşimli analiz yapılabilir.",
      "en": "PyVista provides access to VTK capabilities through a readable Python interface, with volume, surface, and point-cloud visualisation. It supports interactive analysis in Jupyter notebooks and desktop windows."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install pyvista",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.pyvista.org/",
    "usage": {
      "tr": {
        "steps": [
          "PyVista aracını uçbirimde `python3 -c \"import pyvista as pv; pv.Sphere().plot()\"` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import pyvista as pv; pv.Sphere().plot()\"",
            "desc": "PyVista uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the PyVista tool in a terminal with the `python3 -c \"import pyvista as pv; pv.Sphere().plot()\"` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import pyvista as pv; pv.Sphere().plot()\"",
            "desc": "Starts PyVista"
          }
        ]
      }
    }
  },
  {
    "id": "openbabel",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "Open Babel",
    "license": "GPL-2.0",
    "url": "https://openbabel.org/",
    "tags": [
      "Kimya",
      "Dönüştürme",
      "Molekül"
    ],
    "summary": {
      "tr": "Yüzlerce kimyasal dosya biçimi arasında dönüştürme ve molekül analizi yapan araç seti.",
      "en": "A toolkit for converting between hundreds of chemical file formats and analysing molecules."
    },
    "description": {
      "tr": "Open Babel; SDF, MOL, PDB, XYZ ve SMILES gibi biçimler arasında dönüşüm yapar; enerji minimizasyonu, hizalama ve özellik hesaplama komutları sunar. Komut satırı araçları ve Python bağlantılarıyla betiklere eklenebilir.",
      "en": "Open Babel converts between formats such as SDF, MOL, PDB, XYZ, and SMILES and offers energy minimisation, alignment, and property calculation commands. Its CLI tools and Python bindings can be scripted."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openbabel",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install openbabel",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://openbabel.org/",
    "usage": {
      "tr": {
        "steps": [
          "Open Babel aracını uçbirimde `obabel -V` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "obabel -V",
            "desc": "Open Babel uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Open Babel tool in a terminal with the `obabel -V` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "obabel -V",
            "desc": "Starts Open Babel"
          }
        ]
      }
    }
  },
  {
    "id": "prusa-slicer",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "PrusaSlicer",
    "license": "AGPL-3.0-only",
    "url": "https://www.prusa3d.com/page/prusaslicer_424/",
    "tags": [
      "3B baskı",
      "Dilimleyici",
      "G-code"
    ],
    "summary": {
      "tr": "3B modelleri yazıcınız için katmanlı G-code'a dönüştüren açık kaynak dilimleyici.",
      "en": "An open-source slicer that converts 3D models into layered G-code for your printer."
    },
    "description": {
      "tr": "PrusaSlicer; destek yapıları, dolgu desenleri, hız ve sıcaklık profilleriyle 3B baskı öncesi dilimleme yapar. Prusa ve diğer birçok yazıcı için profiller içerir.",
      "en": "PrusaSlicer prepares 3D prints with supports, infill patterns, speed and temperature profiles. It includes profiles for Prusa and many other printers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install prusa-slicer",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.prusa3d.com/category/prusaslicer_204/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve bir STL/3MF modeli içe aktarın.",
          "Yazıcı ve malzeme profilini seçip dilimleyerek G-code dosyasını dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "prusa-slicer",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and import an STL/3MF model.",
          "Choose the printer and material profile, slice the model and export the G-code file."
        ],
        "tips": [
          {
            "cmd": "prusa-slicer",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "cura",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Ultimaker Cura",
    "license": "AGPL-3.0-only",
    "url": "https://ultimaker.com/software/ultimaker-cura",
    "tags": [
      "3B baskı",
      "Dilimleyici",
      "G-code"
    ],
    "summary": {
      "tr": "Yeni başlayanlardan profesyonellere hitap eden popüler açık kaynak 3B baskı dilimleyicisi.",
      "en": "A popular open-source 3D printing slicer for beginners and professionals alike."
    },
    "description": {
      "tr": "Ultimaker Cura; geniş yazıcı profili kütüphanesi, eklenti desteği ve ayrıntılı baskı ayarlarıyla modelleri G-code'a dönüştürür. Katman önizlemesi baskı öncesi hataları görmeyi sağlar.",
      "en": "Ultimaker Cura converts models to G-code with a large printer profile library, plugin support and detailed print settings. Layer preview helps catch issues before printing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cura",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://support.ultimaker.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın, yazıcınızı ekleyin ve model dosyanızı içe aktarın.",
          "Dilimleme ayarlarını seçip önizlemeyi kontrol ettikten sonra G-code dosyasını kaydedin."
        ],
        "tips": [
          {
            "cmd": "cura",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app, add your printer and import your model file.",
          "Choose slicing settings, review the preview and save the G-code file."
        ],
        "tips": [
          {
            "cmd": "cura",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "orcaslicer",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "OrcaSlicer",
    "license": "AGPL-3.0-only",
    "url": "https://www.orcaslicer.com/",
    "tags": [
      "3B baskı",
      "Dilimleyici",
      "Bambu"
    ],
    "summary": {
      "tr": "Bambu Lab ve birçok yazıcı için gelişmiş kalibrasyon ve dilimleme sunan açık kaynak dilimleyici.",
      "en": "An open-source slicer with advanced calibration and slicing for Bambu Lab and many printers."
    },
    "description": {
      "tr": "OrcaSlicer; kalibrasyon araçları, dalga dolgu desenleri, çok malzemeli baskı desteği ve ayrıntılı önizleme sunar. PrusaSlicer tabanlı gelişmiş bir dilimleyicidir.",
      "en": "OrcaSlicer offers calibration tools, wave infill patterns, multi-material printing support and detailed previews. It is an advanced slicer based on PrusaSlicer."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.orcaslicer.OrcaSlicer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.orcaslicer.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın, yazıcı profilinizi seçin ve modeli içe aktarın.",
          "Dilimleme sonrası katman önizlemesini inceleyip G-code dosyasını dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.orcaslicer.OrcaSlicer",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app, choose your printer profile and import the model.",
          "Review the layer preview after slicing and export the G-code file."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.orcaslicer.OrcaSlicer",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "openfoam",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "OpenFOAM",
    "license": "GPL-3.0-or-later",
    "url": "https://www.openfoam.com/",
    "tags": [
      "HAD",
      "Simülasyon",
      "Mühendislik"
    ],
    "summary": {
      "tr": "Akışkanlar mekaniği ve ısı transferi benzetimleri için açık kaynak hesaplamalı akışkanlar dinamiği araç seti.",
      "en": "An open-source computational fluid dynamics toolkit for fluid flow and heat transfer simulations."
    },
    "description": {
      "tr": "OpenFOAM; çözücüler, ön işleme araçları ve ağ oluşturucularla mühendislik benzetimleri yapmanızı sağlar. Metin tabanlı vaka dosyalarıyla süreçlerin tamamı betiklenebilir.",
      "en": "OpenFOAM provides solvers, pre-processing utilities and meshing tools for engineering simulations. Fully scriptable text-based case files make the workflow reproducible."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openfoam",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.openfoam.com/documentation/guides/latest/doc/",
    "usage": {
      "tr": {
        "steps": [
          "Bir örnek vaka dizinini kendi çalışma alanınıza kopyalayın.",
          "`blockMesh` ile ağı oluşturup uygun çözücüyü çalıştırın."
        ],
        "tips": [
          {
            "cmd": "blockMesh -help",
            "desc": "Ağ oluşturucu seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Copy a sample case directory into your workspace.",
          "Generate the mesh with `blockMesh` and run the appropriate solver."
        ],
        "tips": [
          {
            "cmd": "blockMesh -help",
            "desc": "Show mesh generator options"
          }
        ]
      }
    }
  },
  {
    "id": "colmap",
    "categoryId": "graphics3d",
    "subcategoryId": "visualization",
    "name": "COLMAP",
    "license": "BSD-3-Clause",
    "url": "https://colmap.github.io/",
    "tags": [
      "Fotogrametri",
      "3B",
      "SfM"
    ],
    "summary": {
      "tr": "Çok sayıda fotoğraftan 3B yapı ve kamera konumu çıkaran fotogrametri aracı.",
      "en": "A photogrammetry tool that reconstructs 3D structure and camera poses from multiple photos."
    },
    "description": {
      "tr": "COLMAP; görüntü eşleştirme, seyrek ve yoğun yeniden yapılandırma ile doku kaplama özellikleri sunar. Grafik arayüzü ve komut satırı araçları içerir.",
      "en": "COLMAP provides image matching, sparse and dense reconstruction and texture mapping. It includes both a graphical interface and command-line tools."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install colmap",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://colmap.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın, yeni proje oluşturun ve görsel klasörünü ekleyin.",
          "Özellik çıkarımı, eşleştirme ve yeniden yapılandırma adımlarını sırayla çalıştırın."
        ],
        "tips": [
          {
            "cmd": "colmap gui",
            "desc": "Grafik arayüzü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app, create a new project and add the image folder.",
          "Run feature extraction, matching and reconstruction steps in order."
        ],
        "tips": [
          {
            "cmd": "colmap gui",
            "desc": "Start the graphical interface"
          }
        ]
      }
    }
  },
  {
    "id": "povray",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "POV-Ray",
    "license": "AGPL-3.0-only",
    "url": "https://www.povray.org/",
    "tags": [
      "Işın izleme",
      "Render",
      "Sahne"
    ],
    "summary": {
      "tr": "Metin tabanlı sahne tanımlarıyla yüksek kaliteli ışın izlemeli görüntüler üreten render motoru.",
      "en": "A ray-tracing renderer that produces high-quality images from text-based scene descriptions."
    },
    "description": {
      "tr": "POV-Ray; ışık, malzeme, kamera ve cisimleri betik dosyasında tanımlayarak fotogerçekçi görüntüler oluşturur. Yıllardır kullanılan köklü açık kaynak render aracıdır.",
      "en": "POV-Ray creates photorealistic images by describing lights, materials, cameras and objects in script files. It is a long-established open-source renderer."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install povray",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://wiki.povray.org/",
    "usage": {
      "tr": {
        "steps": [
          "Sahnenizi `.pov` uzantılı bir metin dosyasına yazın.",
          "`povray sahne.pov` komutuyla görüntüyü oluşturun."
        ],
        "tips": [
          {
            "cmd": "povray +Isahne.pov +Ocikti.png",
            "desc": "Sahneyi PNG olarak işler"
          }
        ]
      },
      "en": {
        "steps": [
          "Write your scene in a `.pov` text file.",
          "Render the image with `povray scene.pov`."
        ],
        "tips": [
          {
            "cmd": "povray +Iscene.pov +Ooutput.png",
            "desc": "Render the scene as PNG"
          }
        ]
      }
    }
  },
  {
    "id": "tiled",
    "categoryId": "graphics3d",
    "subcategoryId": "modeling",
    "name": "Tiled",
    "license": "GPL-2.0-or-later",
    "url": "https://www.mapeditor.org/",
    "tags": [
      "2B harita",
      "Oyun geliştirme",
      "Tilemap"
    ],
    "summary": {
      "tr": "Oyun geliştirme için 2B döşeme haritaları oluşturan esnek harita editörü.",
      "en": "A flexible map editor for creating 2D tile maps for game development."
    },
    "description": {
      "tr": "Tiled; döşeme katmanları, nesne katmanları, kutucuk kümeleri ve özel özelliklerle 2B haritalar tasarlamanızı sağlar. TMX/JSON biçimleri birçok oyun motoru tarafından desteklenir.",
      "en": "Tiled lets you design 2D maps with tile layers, object layers, tilesets and custom properties. Its TMX/JSON formats are supported by many game engines."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tiled",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://doc.mapeditor.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni bir harita oluşturun.",
          "Döşeme kümelerini içe aktarıp katmanlara resim ve nesne yerleştirin."
        ],
        "tips": [
          {
            "cmd": "tiled",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a new map.",
          "Import tilesets and place tiles and objects on layers."
        ],
        "tips": [
          {
            "cmd": "tiled",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  }
]);
