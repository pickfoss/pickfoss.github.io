window.LP.data.addApps([
  {
    "id": "flameshot",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Flameshot",
    "license": "GPL-3.0",
    "url": "https://flameshot.org/",
    "tags": [
      "Screenshot",
      "Annotation"
    ],
    "summary": {
      "tr": "Anında ok, metin ve bulanıklaştırma ekleyebilen hızlı ekran görüntüsü aracı.",
      "en": "Intuitive screenshot utility with instant annotations, blur, arrows, and clipboard export."
    },
    "description": {
      "tr": "Flameshot, ekran görüntüsü alırken doğrudan arayüz üzerinden işaretleme, hassas alanları bulanıklaştırma, numaralandırma ve panoya kopyalama yapmanızı sağlayan hafif bir araçtır.",
      "en": "Flameshot lets you capture screen regions and immediately annotate them with arrows, text, highlights, and blur before saving or copying to the clipboard."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install flameshot",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install flameshot",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.flameshot.Flameshot",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın; sistem tepsisine yerleşecektir.",
          "Tepsi simgesine tıklayarak veya kısayolla ekran yakalama modunu açın.",
          "Alanı seçin; ok, metin, vurgulayıcı veya bulanıklaştırma araçlarını kullanın.",
          "Panoya Kopyala (Ctrl+C) veya Kaydet (Ctrl+S) ile çıktıyı alın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + C",
            "desc": "Düzenlenen ekran görüntüsünü doğrudan panoya kopyalar"
          },
          {
            "cmd": "Ctrl + S",
            "desc": "Görüntüyü PNG dosyası olarak diske kaydeder"
          },
          {
            "cmd": "Esc",
            "desc": "Yakalama işlemini iptal eder"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Flameshot so its icon sits in your system tray.",
          "Click the tray icon or press your PrintScreen shortcut to capture.",
          "Drag to select a region and annotate with arrows, text, or blur.",
          "Copy to clipboard (Ctrl+C) or save to disk (Ctrl+S)."
        ],
        "tips": [
          {
            "cmd": "Ctrl + C",
            "desc": "Copy the annotated screenshot directly to clipboard"
          },
          {
            "cmd": "Ctrl + S",
            "desc": "Save the capture as a PNG file"
          },
          {
            "cmd": "Esc",
            "desc": "Cancel the active capture"
          }
        ]
      }
    }
  },
  {
    "id": "handbrake",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "HandBrake",
    "license": "GPL-2.0",
    "url": "https://handbrake.fr/",
    "tags": [
      "Transcoder",
      "Video",
      "Codecs"
    ],
    "summary": {
      "tr": "Videoları modern kodeklere dönüştürmek ve boyutunu küçültmek için açık kaynak dönüştürücü.",
      "en": "Open-source video transcoder for converting and compressing media into modern codecs."
    },
    "description": {
      "tr": "HandBrake, hemen her video formatını H.264, H.265 veya AV1 gibi modern ve verimli biçimlere dönüştürerek dosya boyutunu kalite kaybını en aza indirerek küçültür.",
      "en": "HandBrake converts nearly any video format into modern, efficient codecs like H.264, H.265, or AV1 with built-in device presets and batch queuing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install handbrake",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install HandBrake-gui",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub fr.handbrake.ghb",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://handbrake.fr/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Kaynak Aç düğmesiyle dönüştürmek istediğiniz video dosyasını seçin.",
          "Sağdaki Ön Ayarlar (Presets) listesinden hedef kaliteyi belirleyin (örn. Fast 1080p30).",
          "Video sekmesinden kodek (H.264/AV1) ve RF kalite değerini ayarlayın.",
          "Kodlamayı Başlat'a tıklayarak dönüştürmeyi başlatın."
        ],
        "tips": [
          {
            "cmd": "RF 20–23",
            "desc": "H.264 için dosya boyutu ve görüntü kalitesi arasında ideal denge"
          },
          {
            "cmd": "Ctrl + Q",
            "desc": "Birden fazla videoyu art arda işlemek için kuyruğa ekler"
          },
          {
            "cmd": "Alt Yazılar",
            "desc": "Altyazı sekmesinden SRT dosyalarını videoya gömebilirsiniz"
          }
        ]
      },
      "en": {
        "steps": [
          "Click Open Source and select the video file you want to transcode.",
          "Pick a Preset such as Fast 1080p30 for quick web-ready output.",
          "Adjust the Video codec (H.264/AV1) and Constant Quality RF slider.",
          "Click Start Encode to begin conversion."
        ],
        "tips": [
          {
            "cmd": "RF 20–23",
            "desc": "Recommended quality range balancing size and clarity for H.264"
          },
          {
            "cmd": "Add to Queue",
            "desc": "Batch-process multiple videos sequentially"
          },
          {
            "cmd": "Subtitles Tab",
            "desc": "Import external SRT tracks or pass through embedded ones"
          }
        ]
      }
    }
  },
  {
    "id": "kdenlive",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Kdenlive",
    "icon": "kdenlive",
    "license": "GPL-3.0",
    "url": "https://kdenlive.org/",
    "tags": [
      "Video",
      "KDE",
      "Timeline"
    ],
    "summary": {
      "tr": "Çok kanallı zaman çizelgesi ve gelişmiş efektlerle profesyonel açık kaynak video kurgu yazılımı.",
      "en": "Professional non-linear video editor with multi-track timelines, proxy clips, and keyframe effects."
    },
    "description": {
      "tr": "Kdenlive, KDE topluluğu tarafından geliştirilen güçlü bir doğrusal olmayan video düzenleme (NLE) yazılımıdır. Çoklu ses ve video kanalları, proxy kurgu desteği, renk düzeltme ve donanım hızlandırmalı dışa aktarma özellikleri sunar.",
      "en": "Kdenlive is a full-featured non-linear video editor built by the KDE community. It supports multi-track audio and video timelines, proxy editing for smooth playback on modest hardware, color grading, and hardware-accelerated rendering."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kdenlive",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kdenlive",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kdenlive",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kdenlive.org/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir proje oluşturun ve video çözünürlüğü ile FPS değerini seçin.",
          "Proje Kutusu'na medya dosyalarınızı sürükleyip bırakın.",
          "Klipleri zaman çizelgesine yerleştirin, Jilet aracıyla kesin ve efekt ekleyin.",
          "Kurgu bitince Render (Dışa Aktar) menüsünden MP4 (H.264) biçimini seçin."
        ],
        "tips": [
          {
            "cmd": "C",
            "desc": "Jilet (Razor) aracına geçerek klibi imleçten keser"
          },
          {
            "cmd": "Space",
            "desc": "Zaman çizelgesi önizlemesini başlatır veya durdurur"
          },
          {
            "cmd": "Ctrl + Return",
            "desc": "Projeyi dışa aktarma (Render) penceresini açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new project and pick your target resolution and frame rate.",
          "Drag video, audio, and image files into the Project Bin.",
          "Place clips on the timeline, trim with the Razor tool, and add transitions.",
          "Open the Render dialog and export to MP4 (H.264) when finished."
        ],
        "tips": [
          {
            "cmd": "C",
            "desc": "Switch to the Razor tool to split clips at the playhead"
          },
          {
            "cmd": "Space",
            "desc": "Play or pause the timeline preview"
          },
          {
            "cmd": "Ctrl + Return",
            "desc": "Open the Render export dialog"
          }
        ]
      }
    }
  },
  {
    "id": "obs-studio",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "OBS Studio",
    "icon": "obsstudio",
    "license": "GPL-2.0",
    "url": "https://obsproject.com/",
    "tags": [
      "Streaming",
      "Recording",
      "PipeWire"
    ],
    "summary": {
      "tr": "Canlı yayın ve yüksek kaliteli ekran kaydı için endüstri standardı açık kaynak stüdyo.",
      "en": "Industry-standard open-source software for video recording and live streaming."
    },
    "description": {
      "tr": "OBS Studio; sahne geçişleri, ses mikseri, filtreler ve PipeWire/Wayland ekran yakalama desteğiyle ders videoları, sunumlar ve canlı yayınlar oluşturmak için en yaygın kullanılan özgür araçtır.",
      "en": "OBS Studio provides real-time scene composition, audio mixing, filters, and native PipeWire screen capture, making it the go-to open-source tool for tutorials, presentations, and live broadcasts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install obs-studio",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install obs-studio",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.obsproject.Studio",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://obsproject.com/kb",
    "usage": {
      "tr": {
        "steps": [
          "İlk açılışta Otomatik Yapılandırma Sihirbazı ile kayıt veya yayın ayarlarını seçin.",
          "Kaynaklar panelinden '+' simgesine basıp Ekran Yakalama (PipeWire) ekleyin.",
          "Ses Karıştırıcısı'ndan mikrofon ve masaüstü ses düzeylerini kontrol edin.",
          "Kaydı Başlat düğmesine tıklayarak videoyu kaydedin."
        ],
        "tips": [
          {
            "cmd": "Kaynak +",
            "desc": "Wayland/Pardus üzerinde 'Ekran Yakalama (PipeWire)' seçin"
          },
          {
            "cmd": "Ayarlar > Çıkış",
            "desc": "Kayıt biçimi olarak MKV seçip sonra MP4'e dönüştürün"
          },
          {
            "cmd": "Kısayollar",
            "desc": "Ayarlar > Kısayollar altından kayıt başlat/durdur tuşu atayın"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Auto-Configuration Wizard on first launch for recording or streaming.",
          "In the Sources dock, click '+' and add Screen Capture (PipeWire).",
          "Verify microphone and desktop audio levels in the Audio Mixer.",
          "Click Start Recording to capture your screen."
        ],
        "tips": [
          {
            "cmd": "Source +",
            "desc": "Choose 'Screen Capture (PipeWire)' on modern Wayland desktops"
          },
          {
            "cmd": "Settings > Output",
            "desc": "Record in MKV for crash safety, then remux to MP4"
          },
          {
            "cmd": "Hotkeys",
            "desc": "Assign global keys for Start/Stop Recording in Settings"
          }
        ]
      }
    }
  },
  {
    "id": "ardour",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Ardour",
    "icon": "ardour",
    "license": "GPL-2.0",
    "url": "https://ardour.org/",
    "tags": [
      "DAW",
      "Music",
      "Mixing"
    ],
    "summary": {
      "tr": "Linux üzerinde kayıt, miksaj ve mastering için profesyonel dijital ses iş istasyonu (DAW).",
      "en": "Professional digital audio workstation (DAW) for recording, mixing, and mastering on Linux."
    },
    "description": {
      "tr": "Ardour; düşük gecikmeli JACK ve PipeWire ses altyapılarıyla uyumlu, sınırsız kanal, MIDI düzenleme ve video senkronizasyonu sunan stüdyo kalitesinde bir müzik üretim ortamıdır.",
      "en": "Ardour integrates tightly with PipeWire and JACK to deliver unlimited audio/MIDI tracks, non-destructive editing, and full mixing consoles for music production."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ardour",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ardour8",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.ardour.Ardour",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://manual.ardour.org/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni Oturum oluşturun ve ses sistemi olarak PipeWire veya ALSA seçin.",
          "Track > Add Track ile yeni bir ses veya MIDI kanalı ekleyin.",
          "Kanal üzerindeki kırmızı Kayıt Etkinleştir düğmesini açıp ana kaydı başlatın.",
          "Miksaj penceresinde ses düzeylerini ve LV2 eklentilerini ayarlayıp dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "Alt + M",
            "desc": "Düzenleyici (Editor) ile Mikser (Mixer) görünümü arasında geçer"
          },
          {
            "cmd": "S",
            "desc": "Kayıtları fare imleci konumundan ikiye böler (Split)"
          },
          {
            "cmd": "Space",
            "desc": "Taşıyıcı (Transport) oynatmasını başlatır/durdurur"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new session and select PipeWire or ALSA as the audio backend.",
          "Add an audio or MIDI track via Track > Add Track.",
          "Arm the track for recording and press the main Record + Play buttons.",
          "Balance levels and add LV2 plugins in the Mixer before exporting."
        ],
        "tips": [
          {
            "cmd": "Alt + M",
            "desc": "Switch between Editor and Mixer windows"
          },
          {
            "cmd": "S",
            "desc": "Split selected regions at the edit point"
          },
          {
            "cmd": "Space",
            "desc": "Start or stop transport playback"
          }
        ]
      }
    }
  },
  {
    "id": "audacity",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Audacity",
    "icon": "audacity",
    "license": "GPL-3.0",
    "url": "https://www.audacityteam.org/",
    "tags": [
      "Audio",
      "Podcast",
      "Recording"
    ],
    "summary": {
      "tr": "Podcast, seslendirme ve gürültü temizliği için kolay kullanımlı çok kanallı ses editörü.",
      "en": "Accessible multi-track audio recorder and editor for podcasts, voiceovers, and cleanup."
    },
    "description": {
      "tr": "Audacity; canlı mikrofon kaydı, gürültü azaltma, ses kesme/birleştirme ve LV2/LADSPA efekt eklentileriyle hızlı ses düzenleme işlerinin vazgeçilmez özgür aracıdır.",
      "en": "Audacity makes it straightforward to record live audio, clean up background noise, trim multi-track podcasts, and apply open-source audio effects."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install audacity",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install audacity",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.audacityteam.Audacity",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://manual.audacityteam.org/",
    "usage": {
      "tr": {
        "steps": [
          "Üst araç çubuğundan mikrofonunuzu veya Ses Ayarları'ndan giriş aygıtını seçin.",
          "Kırmızı Kayıt düğmesine basarak ses kaydı alın veya mevcut bir ses dosyası açın.",
          "İstenmeyen bölümleri fareyle seçip Delete ile silin; Efekt menüsünden gürültü azaltın.",
          "Dosya > Sesi Dışa Aktar ile MP3, WAV veya FLAC kaydedin."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Ses parçasını oynatır veya duraklatır"
          },
          {
            "cmd": "Ctrl + B",
            "desc": "Zaman çizelgesinde belirli noktalara etiket (işaret) ekler"
          },
          {
            "cmd": "Gürültü Azaltma",
            "desc": "Önce sessiz bir bölümü seçip 'Gürültü Profili Al'a tıklayın"
          }
        ]
      },
      "en": {
        "steps": [
          "Select your microphone in Audio Setup or drag an audio file into the window.",
          "Click the red Record button to capture voice or music.",
          "Highlight unwanted sections to delete or apply Noise Reduction from Effects.",
          "Export your finished audio via File > Export Audio as MP3, WAV, or FLAC."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Play or stop audio playback"
          },
          {
            "cmd": "Ctrl + B",
            "desc": "Add a label marker at the current cursor position"
          },
          {
            "cmd": "Noise Reduction",
            "desc": "Select a quiet noise-only sample first to build the profile"
          }
        ]
      }
    }
  },
  {
    "id": "mpv",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "mpv",
    "icon": "mpv",
    "license": "GPL-2.0+",
    "url": "https://mpv.io/",
    "tags": [
      "Minimalist",
      "Hardware Decode",
      "CLI"
    ],
    "summary": {
      "tr": "Yüksek kaliteli video ölçekleme ve donanım hızlandırma sunan minimalist medya oynatıcı.",
      "en": "Minimalist, scriptable media player with high-quality video scaling and hardware decoding."
    },
    "description": {
      "tr": "mpv, sade arayüzünün altında güçlü GPU tabanlı görüntü işleme, Lua betik desteği ve düşük kaynak tüketimi sunan hızlı bir açık kaynak medya oynatıcısıdır.",
      "en": "mpv delivers crisp GPU-accelerated video playback, Lua scriptability, and ultra-low overhead in a clean, distraction-free window."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mpv",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mpv",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.mpv.Mpv",
        "hint": "flatpak"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://mpv.io/manual/stable/",
    "usage": {
      "tr": {
        "steps": [
          "Uçbirimden video veya ses dosyasını doğrudan `mpv dosya.mp4` komutuyla açın.",
          "Donanım hızlandırma ve yüksek kalite için `~/.config/mpv/mpv.conf` oluşturabilirsiniz.",
          "Klavye kısayollarıyla hız, ses düzeyi ve altyazıları fare kullanmadan yönetin."
        ],
        "tips": [
          {
            "cmd": "mpv video.mp4",
            "desc": "Yerel video veya ses dosyasını anında oynatır"
          },
          {
            "cmd": "mpv --hwdec=auto video.mp4",
            "desc": "GPU donanım kod çözmeyi otomatik etkinleştirir"
          },
          {
            "cmd": "mpv --no-video muzik.flac",
            "desc": "Ses dosyasını pencere açmadan uçbirimde çalar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch any local file or stream directly from the terminal with `mpv file.mp4`.",
          "Optionally customize defaults in `~/.config/mpv/mpv.conf`.",
          "Control playback speed, subtitles, and seeking smoothly via keyboard."
        ],
        "tips": [
          {
            "cmd": "mpv video.mp4",
            "desc": "Play a local media file immediately"
          },
          {
            "cmd": "mpv --hwdec=auto video.mp4",
            "desc": "Enable automatic GPU hardware decoding"
          },
          {
            "cmd": "mpv --no-video audio.flac",
            "desc": "Play audio directly in the terminal without a window"
          }
        ]
      }
    }
  },
  {
    "id": "vlc",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "VLC media player",
    "icon": "vlcmediaplayer",
    "license": "GPL-2.0",
    "url": "https://www.videolan.org/vlc/",
    "tags": [
      "Player",
      "Video",
      "Audio"
    ],
    "summary": {
      "tr": "Neredeyse tüm video, ses ve ağ akışı formatlarını ek kodek gerektirmeden oynatan klasik oynatıcı.",
      "en": "Versatile open-source media player handling virtually every video, audio, and stream format."
    },
    "description": {
      "tr": "VLC, dahili kodek desteği sayesinde harici paket kurulumuna gerek kalmadan her türlü medya dosyasını, altyazıyı ve ağ yayınını kararlı biçimde oynatır.",
      "en": "VLC plays nearly any local media file, disc, or network stream out of the box without requiring extra codec packs."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install vlc",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install vlc",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.videolan.VLC",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.videolan.org/Documentation:VLC_for_dummies/",
    "usage": {
      "tr": {
        "steps": [
          "Ortam > Dosya Aç (Ctrl+O) ile video/ses dosyasını seçin veya pencereye sürükleyin.",
          "Ağ akışı izlemek için Ctrl+N ile yayın adresini (URL) yapıştırın.",
          "Altyazı dosyası (.srt) eklemek için dosyayı doğrudan videonun üzerine sürükleyin.",
          "V veya B tuşlarıyla altyazı ve ses kanalları arasında geçiş yapın."
        ],
        "tips": [
          {
            "cmd": "F",
            "desc": "Tam ekran moduna girer veya çıkar"
          },
          {
            "cmd": "[ / ]",
            "desc": "Oynatma hızını yavaşlatır veya hızlandırır"
          },
          {
            "cmd": "G / H",
            "desc": "Altyazı senkronizasyonunu 50 ms ileri veya geri kaydırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a local file with Ctrl+O or drag media directly onto the VLC window.",
          "Press Ctrl+N to paste and play a network stream URL.",
          "Drag an .srt subtitle file onto the video to load subtitles.",
          "Use keyboard shortcuts to control speed, audio tracks, and fullscreen."
        ],
        "tips": [
          {
            "cmd": "F",
            "desc": "Toggle fullscreen playback"
          },
          {
            "cmd": "[ / ]",
            "desc": "Decrease or increase playback speed"
          },
          {
            "cmd": "G / H",
            "desc": "Adjust subtitle delay by 50 ms steps"
          }
        ]
      }
    }
  },
  {
    "id": "gimp",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "GIMP",
    "icon": "gimp",
    "license": "GPL-3.0",
    "url": "https://www.gimp.org/",
    "tags": [
      "Raster",
      "Photo",
      "Design"
    ],
    "summary": {
      "tr": "Fotoğraf rötuşu, katmanlı görsel düzenleme ve grafik tasarım için güçlü piksel editörü.",
      "en": "GNU Image Manipulation Program for photo retouching, compositing, and raster graphics."
    },
    "description": {
      "tr": "GIMP; katmanlar, maskeler, gelişmiş renk yönetimi ve eklenti ekosistemiyle profesyonel fotoğraf düzenleme ve grafik tasarım ihtiyaçlarını karşılayan köklü bir özgür yazılımdır.",
      "en": "GIMP offers layers, masks, customizable brushes, color management, and a rich plugin ecosystem for professional photo retouching and image composition."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gimp",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gimp",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gimp.GIMP",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.gimp.org/",
    "usage": {
      "tr": {
        "steps": [
          "Dosya > Aç ile bir görsel açın veya Dosya > Yeni ile boş tuval oluşturun.",
          "Sağdaki Katmanlar panelini kullanarak tahribatsız düzenlemeler yapın.",
          "Sol araç kutusundan seçim, kırpma, fırça veya renk araçlarını kullanın.",
          "Düzenlemeyi bitirince Dosya > Dışa Aktar (Ctrl+Shift+E) ile PNG/JPG kaydedin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + E",
            "desc": "Çalışmayı PNG, JPEG veya WebP olarak dışa aktarır"
          },
          {
            "cmd": "Shift + C",
            "desc": "Görseli kırpmak için Kırpma (Crop) aracını açar"
          },
          {
            "cmd": "Ctrl + Z",
            "desc": "Son işlemi geri alır (sınırsız geçmiş)"
          }
        ]
      },
      "en": {
        "steps": [
          "Open an image via File > Open or create a blank canvas.",
          "Work non-destructively using the Layers dock on the right.",
          "Use the Toolbox for selection, crop, brush, and color adjustments.",
          "Export your finished image as PNG or JPEG via File > Export As."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + E",
            "desc": "Export the image to PNG, JPEG, or WebP"
          },
          {
            "cmd": "Shift + C",
            "desc": "Activate the Crop tool"
          },
          {
            "cmd": "Ctrl + Z",
            "desc": "Undo the last action"
          }
        ]
      }
    }
  },
  {
    "id": "inkscape",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Inkscape",
    "icon": "inkscape",
    "license": "GPL-2.0",
    "url": "https://inkscape.org/",
    "tags": [
      "Vector",
      "SVG",
      "Illustration"
    ],
    "summary": {
      "tr": "Logo, diyagram ve ölçeklenebilir SVG grafikler için profesyonel vektör çizim aracı.",
      "en": "Professional vector graphics editor built on the open SVG standard for logos and diagrams."
    },
    "description": {
      "tr": "Inkscape; Bezier eğrileri, düğüm düzenleme, metin yolları ve PDF/SVG dışa aktarma özellikleriyle afiş, logo ve teknik şema hazırlamak için ideal bir vektör grafik editörüdür.",
      "en": "Inkscape provides precision Bezier paths, node editing, boolean operations, and native SVG support for creating logos, technical diagrams, and print illustrations."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install inkscape",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install inkscape",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.inkscape.Inkscape",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://inkscape.org/learn/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir SVG belgesi açın ve Sayfa Özellikleri'nden (Ctrl+Shift+D) boyut seçin.",
          "Dikdörtgen, Daire veya Bezier Kalem (B) aracıyla vektör şekiller çizin.",
          "Düğüm Aracı (N) ile eğrileri ve köşeleri hassas biçimde düzenleyin.",
          "Çalışmanızı SVG olarak kaydedin veya PNG olarak dışa aktarın (Ctrl+Shift+E)."
        ],
        "tips": [
          {
            "cmd": "B",
            "desc": "Bezier eğrileri ve düz çizgiler çizmek için Kalem aracını seçer"
          },
          {
            "cmd": "N",
            "desc": "Yol düğümlerini ve eğri tutamaçlarını düzenler"
          },
          {
            "cmd": "Ctrl + Shift + A",
            "desc": "Hizalama ve Dağıtma panelini açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a new document and set page dimensions in Document Properties.",
          "Draw shapes or paths using the Rectangle, Ellipse, or Bezier Pen (B) tool.",
          "Refine curves and anchor points with the Node tool (N).",
          "Save natively as SVG or export crisp PNGs via Ctrl+Shift+E."
        ],
        "tips": [
          {
            "cmd": "B",
            "desc": "Select the Bezier Pen tool for precision paths"
          },
          {
            "cmd": "N",
            "desc": "Edit path nodes and curve handles"
          },
          {
            "cmd": "Ctrl + Shift + A",
            "desc": "Open the Align and Distribute panel"
          }
        ]
      }
    }
  },
  {
    "id": "krita",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Krita",
    "icon": "krita",
    "license": "GPL-3.0",
    "url": "https://krita.org/",
    "tags": [
      "Digital Painting",
      "2D Animation"
    ],
    "summary": {
      "tr": "Dijital boyama, illüstrasyon ve 2B animasyon sanatçıları için geliştirilmiş çizim stüdyosu.",
      "en": "Complete digital painting and illustration studio designed for artists and 2D animators."
    },
    "description": {
      "tr": "Krita; grafik tablet basınç duyarlılığı, yüzlerce özelleştirilebilir fırça motoru, vektör katmanları ve kare kare 2B animasyon zaman çizelgesiyle sanatçılar için tasarlanmıştır.",
      "en": "Krita features pressure-sensitive tablet support, powerful brush engines, wrap-around canvas mode, and a frame-by-frame 2D animation timeline."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install krita",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install krita",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.krita",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.krita.org/",
    "usage": {
      "tr": {
        "steps": [
          "Dosya > Yeni ile çözünürlük ve renk profili (sRGB) seçerek tuval açın.",
          "Sağdaki Fırça Ön Ayarları panelinden kalem, sulu boya veya mürekkep seçin.",
          "Farklı katmanlarda eskiz, çizgi ve renklendirme çalışması yapın.",
          "Çalışmayı katmanlı .kra olarak kaydedin ve PNG/JPG dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "B",
            "desc": "Serbest El Fırça aracına hızlı geçiş yapar"
          },
          {
            "cmd": "E",
            "desc": "Aktif fırçayı silgi moduna çevirir"
          },
          {
            "cmd": "M",
            "desc": "Oran hatalarını görmek için tuvali yatay aynalar"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new canvas with File > New and pick your resolution.",
          "Choose a brush preset (pencil, ink, watercolor) from the Brush dock.",
          "Separate sketch, lineart, and color onto dedicated layers.",
          "Save as .kra to preserve layers or export to PNG/JPEG."
        ],
        "tips": [
          {
            "cmd": "B",
            "desc": "Switch to the Freehand Brush tool"
          },
          {
            "cmd": "E",
            "desc": "Toggle Eraser mode for the current brush"
          },
          {
            "cmd": "M",
            "desc": "Mirror the canvas horizontally to spot anatomy issues"
          }
        ]
      }
    }
  },
  {
    "id": "shotcut",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Shotcut",
    "icon": "shotcut",
    "license": "GPL-3.0",
    "url": "https://shotcut.org/",
    "tags": [
      "Video",
      "Zaman çizelgesi",
      "FFmpeg"
    ],
    "summary": {
      "tr": "FFmpeg tabanlı, geniş format desteğine sahip açık kaynak video kurgu programı.",
      "en": "An open-source video editor built on FFmpeg with broad format support."
    },
    "description": {
      "tr": "Shotcut; çok kanallı zaman çizelgesi, filtreler ve geniş codec desteğiyle doğrusal olmayan video düzenleme sunar. Donanım hızlandırma seçenekleri ve taşınabilir sürümüyle farklı Linux dağıtımlarında çalışır.",
      "en": "Shotcut provides non-linear video editing with a multi-track timeline, filters, and wide codec support through FFmpeg. Hardware acceleration options and a portable build make it easy to run across Linux distributions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install shotcut",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install shotcut",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.shotcut.Shotcut",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://shotcut.org/howtos/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Open File ile ilk klibi içe aktarın.",
          "Klibi zaman çizelgesine sürükleyip oynatma başlığından kesin.",
          "Filtreler panelinden renk, ses veya geçiş efektleri ekleyin.",
          "Export panelinden çözünürlük ve biçimi seçip videoyu dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + O",
            "desc": "Medya dosyası açar"
          },
          {
            "cmd": "Ctrl + Z",
            "desc": "Son işlemi geri alır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and import your first clip with Open File.",
          "Drag the clip onto the timeline and trim it at the playhead.",
          "Add colour, audio, or transition effects from the Filters panel.",
          "Choose resolution and format in the Export panel and render the video."
        ],
        "tips": [
          {
            "cmd": "Ctrl + O",
            "desc": "Open a media file"
          },
          {
            "cmd": "Ctrl + Z",
            "desc": "Undo the last action"
          }
        ]
      }
    }
  },
  {
    "id": "lmms",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "LMMS",
    "icon": "lmms",
    "license": "GPL-2.0",
    "url": "https://lmms.io/",
    "tags": [
      "Müzik",
      "Synthesizer",
      "Beat"
    ],
    "summary": {
      "tr": "Sanal enstrümanlar, synthesizer ve adım dizicisiyle müzik üretimi yapan açık kaynak stüdyo.",
      "en": "An open-source music studio with virtual instruments, synthesizers, and a step sequencer."
    },
    "description": {
      "tr": "LMMS (Linux MultiMedia Studio); beat ve melodi oluşturmak için adım dizicisi, piyano rulosu ve sanal enstrümanlar sunar. VST ve LADSPA eklentilerini destekler, MIDI klavye ile doğrudan kayıt yapılabilir.",
      "en": "LMMS (Linux MultiMedia Studio) provides a step sequencer, piano roll, and virtual instruments for building beats and melodies. It supports VST and LADSPA plugins and can record directly from a MIDI keyboard."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install lmms",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install lmms",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.lmms.io/user-manual/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir proje açın ve kenar çubuğundan bir enstrüman ekleyin.",
          "Piyano rulosunda notaları çizerek melodiyi oluşturun.",
          "Beat & Bassline penceresinde adım dizicisiyle ritmi yazın.",
          "Dosya menüsünden projeyi kaydedip WAV veya FLAC olarak dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Çalmayı başlatır veya durdurur"
          },
          {
            "cmd": "Ctrl + S",
            "desc": "Projeyi kaydeder"
          }
        ]
      },
      "en": {
        "steps": [
          "Open a new project and add an instrument from the sidebar.",
          "Draw notes in the piano roll to build a melody.",
          "Program the rhythm with the step sequencer in Beat & Bassline.",
          "Save the project and export it as WAV or FLAC from the File menu."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Start or stop playback"
          },
          {
            "cmd": "Ctrl + S",
            "desc": "Save the project"
          }
        ]
      }
    }
  },
  {
    "id": "musescore",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "MuseScore",
    "icon": "musescore",
    "license": "GPL-3.0",
    "url": "https://musescore.org/",
    "tags": [
      "Nota",
      "Müzik",
      "MIDI"
    ],
    "summary": {
      "tr": "Nota yazımı, düzenleme ve MIDI çalma için açık kaynak notasyon yazılımı.",
      "en": "Open-source notation software for writing, arranging, and playing back sheet music."
    },
    "description": {
      "tr": "MuseScore, nota yazımı ve düzenleme için kapsamlı bir araçtır. Enstrüman sesleriyle çalabilir, MusicXML ve MIDI alıp verebilir, PDF olarak dışa aktarabilir. Topluluk tarafından yönetilen nota kütüphanesiyle birlikte gelir.",
      "en": "MuseScore is a comprehensive tool for writing and arranging sheet music. It plays back with instrument sounds, imports and exports MusicXML and MIDI, and exports PDF. A community-run score library is part of the ecosystem."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install musescore3",
        "hint": "apt",
        "note": {
          "tr": "Pardus depolarındaki paket MuseScore 3 sürümüdür. Güncel sürüm için Flatpak seçeneğini kullanın.",
          "en": "The Pardus repositories ship MuseScore 3. Use the Flatpak option for the current release."
        }
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install musescore",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.musescore.MuseScore",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://handbook.musescore.org/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir nota dosyası oluşturun ve enstrümanları seçin.",
          "N tuşuyla nota giriş moduna geçip notaları klavyeden veya fareyle yazın.",
          "Çalma panelinden tempoyu dinleyip düzenlemeleri yapın.",
          "Dosya menüsünden PDF, MusicXML veya MIDI olarak dışa aktarın."
        ],
        "tips": [
          {
            "cmd": "N",
            "desc": "Nota giriş modunu açar veya kapatır"
          },
          {
            "cmd": "Space",
            "desc": "Çalmayı başlatır veya durdurur"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new score and choose the instruments.",
          "Press N to enter note input mode and enter notes from the keyboard or mouse.",
          "Listen to the playback and refine tempo and dynamics.",
          "Export to PDF, MusicXML, or MIDI from the File menu."
        ],
        "tips": [
          {
            "cmd": "N",
            "desc": "Toggle note input mode"
          },
          {
            "cmd": "Space",
            "desc": "Start or stop playback"
          }
        ]
      }
    }
  },
  {
    "id": "celluloid",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Celluloid",
    "license": "GPL-3.0",
    "url": "https://celluloid-player.github.io/",
    "tags": [
      "Oynatıcı",
      "mpv",
      "GTK"
    ],
    "summary": {
      "tr": "mpv motorunu sade bir GTK arayüzüyle sunan hafif medya oynatıcı.",
      "en": "A lightweight media player that wraps the mpv engine in a clean GTK interface."
    },
    "description": {
      "tr": "Celluloid, güçlü mpv motorunu GTK arayüzüyle kullanıma sunar. Donanım hızlandırma, altyazı arama, oynatma listesi ve klavye kısayollarıyla hafif bir video oynatıcı arayanlar için uygundur.",
      "en": "Celluloid brings the mpv engine to a GTK interface. Hardware acceleration, subtitle search, playlists, and keyboard shortcuts make it a practical lightweight video player."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install celluloid",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install celluloid",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.celluloid_player.Celluloid",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/celluloid-player/celluloid/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Bir video dosyasına sağ tıklayıp Birlikte Aç menüsünden Celluloid'i seçin.",
          "Oynatma sırasında altyazıyı açmak için altyazı düğmesini kullanın.",
          "Birden fazla dosyayı oynatma listesine ekleyin.",
          "Oynatıcı tercihlerinden donanım hızlandırmayı ayarlayın."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Oynatmayı duraklatır veya sürdürür"
          },
          {
            "cmd": "F",
            "desc": "Tam ekranı açar veya kapatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Right-click a video file and choose Celluloid in Open With.",
          "Use the subtitle button to load subtitles during playback.",
          "Add multiple files to the playlist.",
          "Adjust hardware decoding in the player preferences."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Pause or resume playback"
          },
          {
            "cmd": "F",
            "desc": "Toggle fullscreen"
          }
        ]
      }
    }
  },
  {
    "id": "simplescreenrecorder",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "SimpleScreenRecorder",
    "license": "GPL-3.0",
    "url": "https://www.maartenbaert.be/simplescreenrecorder/",
    "tags": [
      "Ekran kaydı",
      "X11",
      "OpenGL"
    ],
    "summary": {
      "tr": "Düşük gecikmeyle ekran ve oyun kaydı alan, çok çekirdekli kodlamayı destekleyen kayıt aracı.",
      "en": "Records screens and games with low overhead and supports multi-threaded encoding."
    },
    "description": {
      "tr": "SimpleScreenRecorder hem X11 ekranını hem OpenGL oyunlarını kaydedebilir; küçük bir bölge veya tüm ekranı seçmenize, ses kaynağını ayarlamanıza ve canlı önizleme ile kaliteyi denetlemenize olanak tanır.",
      "en": "SimpleScreenRecorder captures both the X11 desktop and OpenGL games, lets you pick a region or the full screen, choose audio sources, and preview the result live while tuning quality."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install simplescreenrecorder",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install simplescreenrecorder",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.maartenbaert.be/simplescreenrecorder/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `simplescreenrecorder` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "simplescreenrecorder",
            "desc": "SimpleScreenRecorder uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `simplescreenrecorder` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "simplescreenrecorder",
            "desc": "Launch SimpleScreenRecorder from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "peek",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Peek",
    "license": "GPL-3.0",
    "url": "https://github.com/phw/peek",
    "tags": [
      "GIF",
      "Ekran kaydı",
      "GTK"
    ],
    "summary": {
      "tr": "Kısa ekran kayıtlarını GIF veya video olarak hızlıca oluşturan sade araç.",
      "en": "A simple screen recorder for quickly producing short GIFs or video clips."
    },
    "description": {
      "tr": "Peek, belirli bir ekran bölgesini seçerek kısa tanıtımlar, hata bildirimleri veya öğretici klipleri kaydetmenizi sağlar. Kayıt sonrası doğrudan GIF veya WebM olarak paylaşabilirsiniz.",
      "en": "Peek records a chosen screen region so you can create short demos, bug reports, or tutorial clips. It saves directly as GIF or WebM for easy sharing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.uploadedlobster.peek",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/phw/peek",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `peek` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "peek",
            "desc": "Peek uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `peek` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "peek",
            "desc": "Launch Peek from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "kooha",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Kooha",
    "license": "GPL-3.0",
    "url": "https://github.com/SeaDve/Kooha",
    "tags": [
      "Wayland",
      "Ekran kaydı",
      "GNOME"
    ],
    "summary": {
      "tr": "Wayland oturumlarında ekran ve pencere kaydı için sade GNOME uygulaması.",
      "en": "A simple GNOME screen recorder that works natively on Wayland sessions."
    },
    "description": {
      "tr": "Kooha, GTK4 ve PipeWire desteğiyle Wayland'da ekran, pencere veya bölge kaydı alır. Mikrofon ve sistem sesini ayrı ayrı kaydedebilir, WebM, MP4 veya MKV biçimlerinde çıktı üretebilir.",
      "en": "Built with GTK4 and PipeWire, Kooha records the screen, a window, or a region on Wayland. It captures microphone and system audio separately and exports in WebM, MP4, or MKV."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.seadve.Kooha",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/SeaDve/Kooha",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `kooha` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "kooha",
            "desc": "Kooha uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `kooha` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "kooha",
            "desc": "Launch Kooha from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "darktable",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "darktable",
    "license": "GPL-3.0",
    "url": "https://www.darktable.org/",
    "tags": [
      "Fotoğraf",
      "RAW",
      "Düzenleme"
    ],
    "summary": {
      "tr": "Profesyonel RAW fotoğraf işleme ve düzenleme için açık kaynak karanlık odası.",
      "en": "An open-source photography workflow application and raw developer."
    },
    "description": {
      "tr": "darktable, RAW dosyalarını yıkama ve çekim sonrası düzenleme için modüler bir boru hattı sunar; maske teknikleri, renk yönetimi ve yıkamasız parametrik düzenleme sayesinde her adım geri alınabilir.",
      "en": "darktable offers a modular pipeline for raw development and post-processing, with masking tools, colour management, and non-destructive parametric editing so every step remains reversible."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install darktable",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install darktable",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.darktable.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `darktable` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "darktable",
            "desc": "darktable uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `darktable` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "darktable",
            "desc": "Launch darktable from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "rawtherapee",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "RawTherapee",
    "license": "GPL-3.0",
    "url": "https://www.rawtherapee.com/",
    "tags": [
      "RAW",
      "Fotoğraf",
      "Renk"
    ],
    "summary": {
      "tr": "Yüksek kaliteli RAW geliştirme ve demosaicing algoritmalarıyla bilinen fotoğraf işleyici.",
      "en": "A high-performance raw photo processor known for its demosaicing and colour tools."
    },
    "description": {
      "tr": "RawTherapee, çok çekirdekli işleme, gelişmiş gürültü azaltma ve lens düzeltme araçlarıyla RAW fotoğrafları düzenler. Ayrıca toplu işleme için rtworld komut satırı aracıyla birlikte gelir.",
      "en": "RawTherapee edits raw photos with multi-threaded processing, advanced noise reduction, and lens correction tools. Its rtworld companion handles batch processing from the command line."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rawtherapee",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install rawtherapee",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.rawtherapee.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `rawtherapee` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "rawtherapee",
            "desc": "RawTherapee uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `rawtherapee` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "rawtherapee",
            "desc": "Launch RawTherapee from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "digikam",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "digiKam",
    "license": "GPL-2.0",
    "url": "https://www.digikam.org/",
    "tags": [
      "Fotoğraf",
      "Katalog",
      "Yüz tanıma"
    ],
    "summary": {
      "tr": "Büyük fotoğraf arşivlerini yönetmek için yüz tanıma ve etiketleme destekli katalog yazılımı.",
      "en": "A professional photo management application with face recognition, tagging, and album tools."
    },
    "description": {
      "tr": "digiKam binlerce fotoğrafı tarih, etiket ve yüz tanıma ile düzenler; düzenleme araçları ve bulut/uzak koleksiyon desteği sunar. Fotoğraf arşivini düzenli tutmak isteyen kullanıcılar için güçlü bir alternatiftir.",
      "en": "digiKam organises large photo libraries by date, tags, and face recognition, and includes editing tools plus remote collection support. It is a strong option for keeping a photo archive orderly."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install digikam",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install digikam",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.digikam.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `digikam` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "digikam",
            "desc": "digiKam uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `digikam` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "digikam",
            "desc": "Launch digiKam from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "carla",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Carla",
    "license": "GPL-2.0",
    "url": "https://carla.org/",
    "tags": [
      "Ses",
      "Eklenti",
      "JACK"
    ],
    "summary": {
      "tr": "JACK, PulseAudio ve ALSA eklentilerini yönetip zincirleyen çevrimdışı ses ana bilgisayarı.",
      "en": "A fully-featured audio plugin host that works with JACK, PulseAudio, ALSA, and more."
    },
    "description": {
      "tr": "Carla, LV2, VST, SFZ ve JSFX biçimlerindeki eklentileri tek bir grafik arayüzde yükleyip sinyal zinciri oluşturmanıza izin verir. Hafif DAW işlevleri ve uzak JACK bağlantılarıyla esnek bir ses ortamı sunar.",
      "en": "Carla loads LV2, VST, SFZ, and JSFX plugins into a single graphical host for building signal chains. Lightweight DAW features and remote JACK connections make it a flexible audio environment."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install carla",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install carla",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://carla.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `carla` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "carla",
            "desc": "Carla uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `carla` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "carla",
            "desc": "Launch Carla from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "qjackctl",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "QjackCtl",
    "license": "GPL-2.0",
    "url": "https://qjackctl.sourceforge.io/",
    "tags": [
      "JACK",
      "Ses",
      "Bağlantı"
    ],
    "summary": {
      "tr": "JACK ses sunucusunu başlatıp yönlendirme grafiğini yönetmeye yarayan klasik Qt arayüzü.",
      "en": "The classic Qt front end for starting the JACK audio server and managing its patchbay."
    },
    "description": {
      "tr": "QjackCtl, JACK'in örnekleme hızı ve tampon ayarlarını yönetir; Graph düğmesiyle ses uygulamaları ve donanım arasındaki bağlantıları görsel olarak kurmanızı sağlar. Düşük gecikmeli ses üretimi için temel araçtır.",
      "en": "QjackCtl manages JACK sample rate and buffer settings, and its Graph view lets you wire audio apps to hardware visually. It is a core tool for low-latency audio work."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qjackctl",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qjackctl",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://qjackctl.sourceforge.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `qjackctl` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "qjackctl",
            "desc": "QjackCtl uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `qjackctl` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "qjackctl",
            "desc": "Launch QjackCtl from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "easyeffects",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Easy Effects",
    "license": "GPL-3.0",
    "url": "https://github.com/wwmm/easyeffects",
    "tags": [
      "Ses",
      "Ekolayzer",
      "PipeWire"
    ],
    "summary": {
      "tr": "PipeWire için gürültü azaltma, ekolayzer ve dinamik işleme sunan ses efekti yöneticisi.",
      "en": "An advanced audio effect manager for PipeWire with noise reduction, equalizer, and dynamics."
    },
    "description": {
      "tr": "Easy Effects, mikrofon ve hoparlör çıkışına gürültü giderme, limiter, ekolayzer ve konvolüsyon gibi efektler uygular. Günlük kullanım için hazır ön ayarlar içerir ve otomatik başlatma profilleriyle yapılandırılabilir.",
      "en": "Easy Effects applies noise reduction, limiter, equaliser, and convolution effects to microphone and speaker outputs. It ships with ready-made presets and configurable autostart profiles."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install easyeffects",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install easyeffects",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/wwmm/easyeffects",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `easyeffects` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "easyeffects",
            "desc": "Easy Effects uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `easyeffects` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "easyeffects",
            "desc": "Launch Easy Effects from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "smplayer",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "SMPlayer",
    "license": "GPL-2.0",
    "url": "https://www.smplayer.info/",
    "tags": [
      "Video",
      "MPlayer",
      "Arayüz"
    ],
    "summary": {
      "tr": "mpv ve MPlayer tabanlı, izlenen konumu hatırlayan tam donanımlı video oynatıcı.",
      "en": "A full-featured video player built on Qt that remembers playback positions and offers rich controls."
    },
    "description": {
      "tr": "SMPlayer, mpv tabanlı gelişmiş oynatma motoruyla altyazı indirme, ses/video eşitleme, ekran görüntüsü ve hız kontrolü gibi özellikler sunar. Kaldığınız yeri hatırlaması uzun dizileri izlerken büyük kolaylık sağlar.",
      "en": "SMPlayer combines an mpv-based playback engine with subtitle search, audio/video sync, screenshots, and speed controls. Remembering where you stopped makes it convenient for long series."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install smplayer",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install smplayer",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.smplayer.info/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `smplayer` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "smplayer",
            "desc": "SMPlayer uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `smplayer` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "smplayer",
            "desc": "Launch SMPlayer from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "strawberry",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Strawberry",
    "license": "GPL-3.0",
    "url": "https://www.strawberrymusicplayer.org/",
    "tags": [
      "Müzik",
      "Kütüphane",
      "Last.fm"
    ],
    "summary": {
      "tr": "Clementine'den doğan, müzik kütüphanesi ve çalma listesi yönetimi güçlü müzik çalar.",
      "en": "A music player and organiser for large local collections, derived from Clementine."
    },
    "description": {
      "tr": "Strawberry müzik arşivini tarar, etiket ve akustik analizle düzenler; Last.fm istatistikleri, küresel kısayollar ve ses efektleri sunar. Masaüstünde hafif bir daemon ile hızlı yanıt verir.",
      "en": "Strawberry scans your music library and organises it with tags and acoustic analysis, plus Last.fm scrobbling, global shortcuts, and audio effects. Its lightweight daemon keeps the interface responsive."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install strawberry",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install strawberry",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.strawberrymusicplayer.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `strawberry` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "strawberry",
            "desc": "Strawberry uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `strawberry` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "strawberry",
            "desc": "Launch Strawberry from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "haruna",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Haruna",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/haruna/",
    "tags": [
      "Video",
      "Qt",
      "mpv"
    ],
    "summary": {
      "tr": "KDE için mpv tabanlı, sade ve hızlı video oynatıcı.",
      "en": "A simple, fast mpv-based video player built with Qt and KDE technologies."
    },
    "description": {
      "tr": "Haruna, mpv'nin güçlü oynatma motorunu temiz bir Qt arayüzüyle sunar; donanım hızlandırma, altyazı ve klavye kısayolları desteklenir. Hem masaüstünde hem de küçük ekranlarda akıcıdır.",
      "en": "Haruna pairs mpv's powerful playback engine with a clean Qt interface, including hardware acceleration, subtitles, and keyboard shortcuts. It stays smooth on desktops and small screens alike."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install haruna",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install haruna",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/haruna/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `haruna` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "haruna",
            "desc": "Haruna uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `haruna` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "haruna",
            "desc": "Launch Haruna from the command line"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "ksnip",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "ksnip",
    "license": "GPL-2.0",
    "url": "https://github.com/ksnip/ksnip",
    "tags": [
      "Ekran görüntüsü",
      "Düzenleme",
      "Qt"
    ],
    "summary": {
      "tr": "Ekran görüntüsü alıp üzerine çizim, ok ve metin eklemeyi sağlayan hafif Qt uygulaması.",
      "en": "A lightweight Qt app for taking screenshots and adding drawings, arrows, and text annotations."
    },
    "description": {
      "tr": "ksnip; dikdörtgen, pencere veya tam ekran yakalama seçenekleri sunar; yakalanan görüntüyü açıklama araçlarıyla düzenleyip panoya veya dosyaya kaydedebilir. Klavye kısayollarıyla hızlı ekran görüntüsü akışı sağlar.",
      "en": "ksnip captures regions, windows, or full screens, lets you annotate the result, and saves or copies it. Keyboard shortcuts make screenshot workflows quick."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ksnip",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ksnip",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/ksnip/ksnip",
    "usage": {
      "tr": {
        "steps": [
          "ksnip uygulamasını uygulama menüsünden veya `ksnip` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "ksnip",
            "desc": "ksnip uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch ksnip from your application menu or with the `ksnip` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "ksnip",
            "desc": "Starts ksnip"
          }
        ]
      }
    }
  },
  {
    "id": "vokoscreenng",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "vokoscreenNG",
    "license": "GPL-2.0",
    "url": "https://github.com/vkohaupt/vokoscreenNG",
    "tags": [
      "Ekran kaydı",
      "Kamera",
      "Eğitim"
    ],
    "summary": {
      "tr": "Ekran, web kamerası ve ses girişlerini birlikte kaydetmek için kullanımı kolay ekran kaydedici.",
      "en": "An easy-to-use screen recorder for capturing the screen, webcam, and audio inputs together."
    },
    "description": {
      "tr": "vokoscreenNG; tam ekran, pencere veya bölge kaydı yapabilir; fare imleci, tıklama efektleri ve kamera görüntüsünü ekleyebilir. Öğretici videolar ve hata kayıtları için pratik bir araçtır.",
      "en": "vokoscreenNG records the full screen, a window, or a region and can include the cursor, click effects, and webcam footage. It is practical for tutorials and bug reports."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install vokoscreen-ng",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install vokoscreen-ng",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/vkohaupt/vokoscreenNG",
    "usage": {
      "tr": {
        "steps": [
          "vokoscreenNG uygulamasını uygulama menüsünden veya `vokoscreenNG` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "vokoscreenNG",
            "desc": "vokoscreenNG uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch vokoscreenNG from your application menu or with the `vokoscreenNG` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "vokoscreenNG",
            "desc": "Starts vokoscreenNG"
          }
        ]
      }
    }
  },
  {
    "id": "gpu-screen-recorder",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "GPU Screen Recorder",
    "license": "GPL-3.0",
    "url": "https://git.dec05eba.com/gpu-screen-recorder/about/",
    "tags": [
      "Ekran kaydı",
      "GPU",
      "Oyun"
    ],
    "summary": {
      "tr": "Kayıt sırasında sistem performansını azaltmak için GPU kodlamasını kullanan ekran kaydedici.",
      "en": "A screen recorder that uses GPU encoding to minimise performance impact while recording."
    },
    "description": {
      "tr": "GPU Screen Recorder; NVIDIA, AMD ve Intel ekran kartlarında donanımsal kodlama kullanarak yüksek kare hızlı oyun kayıtları alır. Anlık tekrar kaydetme, bölge seçimi ve ses yakalama seçenekleri sunar.",
      "en": "GPU Screen Recorder uses hardware encoding on NVIDIA, AMD, and Intel GPUs for high-frame-rate gameplay recordings. It offers instant replay, region selection, and audio capture options."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.dec05eba.gpu_screen_recorder",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://git.dec05eba.com/gpu-screen-recorder/about/",
    "usage": {
      "tr": {
        "steps": [
          "GPU Screen Recorder uygulamasını uygulama menüsünden veya `gpu-screen-recorder-gtk` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gpu-screen-recorder-gtk",
            "desc": "GPU Screen Recorder uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GPU Screen Recorder from your application menu or with the `gpu-screen-recorder-gtk` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "gpu-screen-recorder-gtk",
            "desc": "Starts GPU Screen Recorder"
          }
        ]
      }
    }
  },
  {
    "id": "mypaint",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "MyPaint",
    "license": "GPL-2.0",
    "url": "https://mypaint.app/",
    "tags": [
      "Boyama",
      "Fırça",
      "Çizim"
    ],
    "summary": {
      "tr": "Baskıya duyarlı fırçalar ve sonsuz tuvaliyle dijital resim yapmaya odaklanan çizim uygulaması.",
      "en": "A painting application focused on digital illustration with pressure-sensitive brushes and an infinite canvas."
    },
    "description": {
      "tr": "MyPaint; yüzlerce fırça motoru, katmanlar ve grafik tablet desteğiyle hızlı eskizler ve resimler çizmenizi sağlar. Arayüzü sade tutarak çizim sürecine odaklanır.",
      "en": "MyPaint lets you create quick sketches and paintings with hundreds of brush engines, layers, and graphics tablet support. Its uncluttered interface keeps the focus on drawing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mypaint",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mypaint",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mypaint.app/",
    "usage": {
      "tr": {
        "steps": [
          "MyPaint uygulamasını uygulama menüsünden veya `mypaint` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mypaint",
            "desc": "MyPaint uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch MyPaint from your application menu or with the `mypaint` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "mypaint",
            "desc": "Starts MyPaint"
          }
        ]
      }
    }
  },
  {
    "id": "pixelorama",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Pixelorama",
    "license": "MIT",
    "url": "https://orama-interactive.itch.io/pixelorama",
    "tags": [
      "Piksel sanatı",
      "Animasyon",
      "Spritesheet"
    ],
    "summary": {
      "tr": "Piksel sanatı, sprite ve animasyon oluşturmak için açık kaynak 2B düzenleyici.",
      "en": "An open-source 2D editor for creating pixel art, sprites, and animations."
    },
    "description": {
      "tr": "Pixelorama; katmanlar, animasyon zaman çizelgesi, palet yönetimi ve farklı tuval boyutlarıyla piksel çizimi kolaylaştırır. Spritesheet ve GIF olarak dışa aktarma desteğiyle oyun geliştiricilerine uygundur.",
      "en": "Pixelorama simplifies pixel drawing with layers, an animation timeline, palette management, and flexible canvas sizes. Export to spritesheets and GIF makes it handy for game developers."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.orama_interactive.Pixelorama",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://orama-interactive.itch.io/pixelorama",
    "usage": {
      "tr": {
        "steps": [
          "Pixelorama uygulamasını uygulama menüsünden veya `pixelorama` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "pixelorama",
            "desc": "Pixelorama uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Pixelorama from your application menu or with the `pixelorama` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "pixelorama",
            "desc": "Starts Pixelorama"
          }
        ]
      }
    }
  },
  {
    "id": "hugin",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Hugin",
    "license": "GPL-2.0",
    "url": "https://hugin.sourceforge.io/",
    "tags": [
      "Panorama",
      "Fotoğraf",
      "Dikiş"
    ],
    "summary": {
      "tr": "Birden fazla fotoğrafı birleştirerek panoramik görüntüler oluşturmak için fotoğraf düzenleme aracı.",
      "en": "A photo editing tool for stitching multiple photos into panoramic images."
    },
    "description": {
      "tr": "Hugin; kontrol noktalarıyla hizalama, perspektif düzeltme, pozlama birleştirme ve HDR panorama oluşturma sunar. Balık gözü ve farklı objektif bozulmalarını düzelterek geniş açılı sahneler üretir.",
      "en": "Hugin offers control-point alignment, perspective correction, exposure blending, and HDR panorama creation. It corrects fisheye and lens distortions for wide-angle scenes."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install hugin",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install hugin",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://hugin.sourceforge.io/",
    "usage": {
      "tr": {
        "steps": [
          "Hugin uygulamasını uygulama menüsünden veya `hugin` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "hugin",
            "desc": "Hugin uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Hugin from your application menu or with the `hugin` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "hugin",
            "desc": "Starts Hugin"
          }
        ]
      }
    }
  },
  {
    "id": "imagemagick",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "ImageMagick",
    "license": "ImageMagick License",
    "url": "https://imagemagick.org/",
    "tags": [
      "Görsel",
      "Dönüştürme",
      "CLI"
    ],
    "summary": {
      "tr": "Görselleri komut satırından dönüştürmek, yeniden boyutlandırmak ve toplu işlemek için araç koleksiyonu.",
      "en": "A command-line toolkit for converting, resizing, and batch-processing images."
    },
    "description": {
      "tr": "ImageMagick; 200'den fazla biçim arasında dönüşüm, kırpma, filtreleme ve birleştirme yapar; betiklerle toplu görsel işleme akışları kurulabilir. Masaüstü ve sunucularda yaygın kullanılır.",
      "en": "ImageMagick converts between more than 200 formats and handles cropping, filtering, and compositing, with scripting for batch image pipelines. It is widely used on desktops and servers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install imagemagick",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install imagemagick",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://imagemagick.org/",
    "usage": {
      "tr": {
        "steps": [
          "ImageMagick aracını uçbirimde `convert -version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "convert -version",
            "desc": "ImageMagick uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the ImageMagick tool in a terminal with the `convert -version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "convert -version",
            "desc": "Starts ImageMagick"
          }
        ]
      }
    }
  },
  {
    "id": "hydrogen",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Hydrogen",
    "license": "GPL-2.0",
    "url": "https://hydrogen-music.org/",
    "tags": [
      "Davul makinesi",
      "Ritim",
      "Müzik"
    ],
    "summary": {
      "tr": "Örnek tabanlı davul programlama ve ritim oluşturma için açık kaynak müzik stüdyosu.",
      "en": "An open-source drum machine for sample-based beat programming and rhythm creation."
    },
    "description": {
      "tr": "Hydrogen; adım dizicisi, örnek kütüphaneleri, desen zincirleme ve MIDI girişiyle davul partileri hazırlamanızı sağlar. Parçaları WAV veya MIDI olarak dışa aktarıp DAW yazılımlarına aktarabilirsiniz.",
      "en": "Hydrogen lets you build drum parts with a step sequencer, sample libraries, pattern chaining, and MIDI input. Export songs as WAV or MIDI for use in DAWs."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install hydrogen",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install hydrogen",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://hydrogen-music.org/",
    "usage": {
      "tr": {
        "steps": [
          "Hydrogen uygulamasını uygulama menüsünden veya `hydrogen` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "hydrogen",
            "desc": "Hydrogen uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Hydrogen from your application menu or with the `hydrogen` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "hydrogen",
            "desc": "Starts Hydrogen"
          }
        ]
      }
    }
  },
  {
    "id": "mixxx",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Mixxx",
    "license": "GPL-2.0",
    "url": "https://mixxx.org/",
    "tags": [
      "DJ",
      "Müzik",
      "MIDI"
    ],
    "summary": {
      "tr": "Profesyonel DJ miksajı için dört kanallı, donanım denetleyicisi destekli ücretsiz yazılım.",
      "en": "Free DJ software with four decks and hardware-controller support for professional mixing."
    },
    "description": {
      "tr": "Mixxx; sanal plak döndürücüler, efekt birimleri, örnek çalarlar ve otomatik tempo eşleme sunar. Birçok DJ denetleyicisiyle uyumlu çalışır ve canlı performans için düşük gecikmeli ses sağlar.",
      "en": "Mixxx offers virtual decks, effects units, samplers, and automatic beat matching. It works with many DJ controllers and provides low-latency audio for live performance."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mixxx",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mixxx",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mixxx.org/",
    "usage": {
      "tr": {
        "steps": [
          "Mixxx uygulamasını uygulama menüsünden veya `mixxx` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mixxx",
            "desc": "Mixxx uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Mixxx from your application menu or with the `mixxx` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "mixxx",
            "desc": "Starts Mixxx"
          }
        ]
      }
    }
  },
  {
    "id": "sonic-visualiser",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Sonic Visualiser",
    "license": "GPL-2.0",
    "url": "https://www.sonicvisualiser.org/",
    "tags": [
      "Ses analizi",
      "Spektrogram",
      "Müzik"
    ],
    "summary": {
      "tr": "Ses kayıtlarını dalga biçimi ve spektrogram üzerinden incelemek için görsel analiz uygulaması.",
      "en": "A visual analysis application for inspecting audio recordings through waveforms and spectrograms."
    },
    "description": {
      "tr": "Sonic Visualiser; ses dosyalarını katmanlar hâlinde gösterir, nota, tempo ve spektral özellikleri işaretlemenizi sağlar. Müzik araştırması, akustik analiz ve eğitimde kullanılır.",
      "en": "Sonic Visualiser displays audio files in layers and lets you annotate notes, tempo, and spectral features. It is used in music research, acoustic analysis, and education."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install sonic-visualiser",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install sonic-visualiser",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.sonicvisualiser.org/",
    "usage": {
      "tr": {
        "steps": [
          "Sonic Visualiser uygulamasını uygulama menüsünden veya `sonic-visualiser` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sonic-visualiser",
            "desc": "Sonic Visualiser uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Sonic Visualiser from your application menu or with the `sonic-visualiser` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "sonic-visualiser",
            "desc": "Starts Sonic Visualiser"
          }
        ]
      }
    }
  },
  {
    "id": "soundconverter",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "SoundConverter",
    "license": "GPL-3.0",
    "url": "https://soundconverter.org/",
    "tags": [
      "Dönüştürme",
      "Ses",
      "Toplu"
    ],
    "summary": {
      "tr": "Ses dosyalarını GStreamer destekli biçimler arasında toplu olarak dönüştüren GNOME uygulaması.",
      "en": "A GNOME application for batch-converting audio files between GStreamer-supported formats."
    },
    "description": {
      "tr": "SoundConverter; MP3, FLAC, OGG, Opus ve WAV gibi biçimler arasında dönüşüm yapar; bit hızı ve kalite ayarlarını toplu işlere uygulayabilir. Klasör yapısını koruyarak arşiv dönüştürmeyi kolaylaştırır.",
      "en": "SoundConverter converts between formats such as MP3, FLAC, OGG, Opus, and WAV, applying bitrate and quality settings to batch jobs. It preserves folder structure for archive conversions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install soundconverter",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install soundconverter",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://soundconverter.org/",
    "usage": {
      "tr": {
        "steps": [
          "SoundConverter uygulamasını uygulama menüsünden veya `soundconverter` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "soundconverter",
            "desc": "SoundConverter uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch SoundConverter from your application menu or with the `soundconverter` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "soundconverter",
            "desc": "Starts SoundConverter"
          }
        ]
      }
    }
  },
  {
    "id": "audacious",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Audacious",
    "license": "BSD-2-Clause",
    "url": "https://audacious-media-player.org/",
    "tags": [
      "Müzik çalar",
      "Hafif",
      "Winamp"
    ],
    "summary": {
      "tr": "Winamp benzeri sade arayüzü ve düşük kaynak kullanımıyla öne çıkan hafif müzik çalar.",
      "en": "A lightweight music player with a simple Winamp-like interface and low resource use."
    },
    "description": {
      "tr": "Audacious; MP3, FLAC, OGG, AAC ve modül biçimlerini destekler; ekolayzer, ses efektleri ve masaüstü sözleri gibi eklentiler sunar. Eski bilgisayarlarda bile akıcı çalışır.",
      "en": "Audacious supports MP3, FLAC, OGG, AAC, and module formats, with plugins such as an equaliser, audio effects, and desktop lyrics. It runs smoothly even on old computers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install audacious",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install audacious",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://audacious-media-player.org/",
    "usage": {
      "tr": {
        "steps": [
          "Audacious uygulamasını uygulama menüsünden veya `audacious` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "audacious",
            "desc": "Audacious uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Audacious from your application menu or with the `audacious` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "audacious",
            "desc": "Starts Audacious"
          }
        ]
      }
    }
  },
  {
    "id": "elisa",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Elisa",
    "license": "LGPL-2.1",
    "url": "https://apps.kde.org/elisa/",
    "tags": [
      "Müzik çalar",
      "KDE",
      "Kitaplık"
    ],
    "summary": {
      "tr": "KDE masaüstü için sade, kitaplık odaklı ve yerel müzik deneyimi sunan müzik çalar.",
      "en": "A simple, library-focused music player for the KDE desktop."
    },
    "description": {
      "tr": "Elisa; albüm kapağı, sanatçı ve tür bilgilerine göre düzenli bir müzik kitaplığı oluşturur; UPnP medya sunucularına bağlanabilir. Arayüzü KDE Plasma ile uyumlu ve kullanımı kolaydır.",
      "en": "Elisa builds an organised music library by album art, artist, and genre, and can connect to UPnP media servers. Its interface fits KDE Plasma and is easy to use."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install elisa",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install elisa-player",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/elisa/",
    "usage": {
      "tr": {
        "steps": [
          "Elisa uygulamasını uygulama menüsünden veya `elisa` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "elisa",
            "desc": "Elisa uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Elisa from your application menu or with the `elisa` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "elisa",
            "desc": "Starts Elisa"
          }
        ]
      }
    }
  },
  {
    "id": "quodlibet",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Quod Libet",
    "license": "GPL-2.0",
    "url": "https://quodlibet.readthedocs.io/",
    "tags": [
      "Müzik çalar",
      "Etiket",
      "GTK"
    ],
    "summary": {
      "tr": "Güçlü etiket düzenleme ve akıllı çalma listeleriyle öne çıkan GTK tabanlı müzik oynatıcı.",
      "en": "A GTK-based music player distinguished by powerful tag editing and smart playlists."
    },
    "description": {
      "tr": "Quod Libet; büyük müzik arşivlerini hızlıca tarar, etiketleri toplu düzenler ve sorgu tabanlı çalma listeleri oluşturur. Eklentilerle ses efektleri, söz gösterimi ve ağ oynatma eklenebilir.",
      "en": "Quod Libet scans large music libraries quickly, batch-edits tags, and creates query-based playlists. Plugins add audio effects, lyrics display, and network playback."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install quodlibet",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install quodlibet",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://quodlibet.readthedocs.io/",
    "usage": {
      "tr": {
        "steps": [
          "Quod Libet uygulamasını uygulama menüsünden veya `quodlibet` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "quodlibet",
            "desc": "Quod Libet uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Quod Libet from your application menu or with the `quodlibet` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "quodlibet",
            "desc": "Starts Quod Libet"
          }
        ]
      }
    }
  },
  {
    "id": "kodi",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Kodi",
    "license": "GPL-2.0",
    "url": "https://kodi.tv/",
    "tags": [
      "Medya merkezi",
      "TV",
      "Eklenti"
    ],
    "summary": {
      "tr": "Film, dizi, müzik ve fotoğrafları televizyon veya masaüstünde yönetmek için medya merkezi.",
      "en": "A media centre for managing movies, TV shows, music, and photos on a TV or desktop."
    },
    "description": {
      "tr": "Kodi; yerel kütüphaneleri, ağ paylaşımlarını ve medya sunucularını tarayıp kapak resimleriyle düzenli bir arayüz sunar. Eklentilerle IPTV, altyazı ve uzaktan kumanda desteği eklenebilir.",
      "en": "Kodi scans local libraries, network shares, and media servers to present an organised interface with artwork. Plugins add IPTV, subtitles, and remote-control support."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kodi",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kodi",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://kodi.tv/",
    "usage": {
      "tr": {
        "steps": [
          "Kodi uygulamasını uygulama menüsünden veya `kodi` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "kodi",
            "desc": "Kodi uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kodi from your application menu or with the `kodi` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "kodi",
            "desc": "Starts Kodi"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "losslesscut",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "LosslessCut",
    "license": "GPL-2.0",
    "url": "https://losslesscut.mifi.no/",
    "tags": [
      "Video",
      "Kesme",
      "FFmpeg"
    ],
    "summary": {
      "tr": "Video ve ses dosyalarını yeniden kodlamadan hızlıca kesip birleştirmenizi sağlayan açık kaynak araç.",
      "en": "Open-source tool to quickly trim and merge video and audio files without re-encoding."
    },
    "description": {
      "tr": "LosslessCut, FFmpeg tabanlıdır ve büyük video dosyalarından saniyeler içinde kalite kaybı olmadan parça kesebilir, reklamları ayıklayabilir veya parçaları birleştirebilirsiniz. Kaba kesimler ve hızlı düzenleme için idealdir.",
      "en": "LosslessCut is powered by FFmpeg and can cut segments from large video files in seconds without losing quality, remove ads or merge clips. It is ideal for rough cuts and quick edits."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub no.mifi.losslesscut",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/mifi/lossless-cut",
    "usage": {
      "tr": {
        "steps": [
          "Videoyu sürükleyip bırakın veya dosya menüsünden açın.",
          "Başlangıç ve bitiş noktalarını belirleyip kesim işlemini başlatın."
        ],
        "tips": [
          {
            "cmd": "flatpak run no.mifi.losslesscut",
            "desc": "LosslessCut'ı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Drag and drop a video or open it from the file menu.",
          "Set the start and end points and run the cut."
        ],
        "tips": [
          {
            "cmd": "flatpak run no.mifi.losslesscut",
            "desc": "Starts LosslessCut"
          }
        ]
      }
    }
  },
  {
    "id": "yt-dlp",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "yt-dlp",
    "license": "Unlicense",
    "url": "https://github.com/yt-dlp/yt-dlp",
    "tags": [
      "Video",
      "İndirme",
      "CLI"
    ],
    "summary": {
      "tr": "YouTube ve yüzlerce siteden video, ses ve altyazı indirebilen gelişmiş komut satırı aracı.",
      "en": "Advanced command-line downloader for video, audio and subtitles from YouTube and hundreds of other sites."
    },
    "description": {
      "tr": "yt-dlp, youtube-dl projesinin aktif olarak sürdürülen çatalıdır. Biçim seçimi, ses ayıklama, altyazı indirme, çerez desteği ve siteye özel ayıklayıcılarla gelir.",
      "en": "yt-dlp is an actively maintained fork of youtube-dl. It supports format selection, audio extraction, subtitle downloads, cookies and site-specific extractors."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install yt-dlp",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install yt-dlp",
        "hint": "dnf"
      },
      {
        "label": "pipx",
        "cmd": "pipx install yt-dlp",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/yt-dlp/yt-dlp/wiki",
    "usage": {
      "tr": {
        "steps": [
          "İndirmek istediğiniz videonun bağlantısını `yt-dlp` komutundan sonra yazın.",
          "En iyi kalitede video ve sesi birleştirmek için varsayılan biçim seçimini kullanın."
        ],
        "tips": [
          {
            "cmd": "yt-dlp \"URL\"",
            "desc": "Videoyu en iyi kalitede indirir"
          },
          {
            "cmd": "yt-dlp -x --audio-format mp3 \"URL\"",
            "desc": "Sesini MP3 olarak ayıklar"
          }
        ]
      },
      "en": {
        "steps": [
          "Pass the video URL after the `yt-dlp` command.",
          "Use the default format selection to download and merge the best video and audio."
        ],
        "tips": [
          {
            "cmd": "yt-dlp \"URL\"",
            "desc": "Downloads the video in the best quality"
          },
          {
            "cmd": "yt-dlp -x --audio-format mp3 \"URL\"",
            "desc": "Extracts audio as MP3"
          }
        ]
      }
    }
  },
  {
    "id": "ffmpeg",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "FFmpeg",
    "license": "LGPL-2.1-or-later / GPL-2.0-or-later",
    "url": "https://ffmpeg.org/",
    "tags": [
      "Video",
      "Ses",
      "Dönüştürme",
      "CLI"
    ],
    "summary": {
      "tr": "Video ve ses dönüştürme, kayıt ve yayınlama işleri için kullanılan temel açık kaynak medya araç seti.",
      "en": "The essential open-source toolkit for converting, recording and streaming video and audio."
    },
    "description": {
      "tr": "FFmpeg; biçim dönüştürme, kesme, birleştirme, sıkıştırma, altyazı ekleme ve canlı yayın gibi sayısız medya işlemini komut satırından yapar. Birçok açık kaynak medya uygulaması arka planda FFmpeg kullanır.",
      "en": "FFmpeg performs countless media tasks from the command line, including format conversion, trimming, merging, compression, subtitle embedding and live streaming. Many open-source media applications rely on FFmpeg under the hood."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ffmpeg",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ffmpeg",
        "hint": "dnf",
        "note": {
          "tr": "Fedora'da RPM Fusion deposu gerekebilir.",
          "en": "On Fedora, the RPM Fusion repository may be required."
        }
      }
    ],
    "type": "CLI",
    "docsUrl": "https://ffmpeg.org/documentation.html",
    "usage": {
      "tr": {
        "steps": [
          "Girdi ve çıktı dosyalarını `ffmpeg -i girdi çıktı` biçiminde belirtin.",
          "Kodlayıcı ve filtre seçeneklerini ihtiyacınıza göre ekleyin."
        ],
        "tips": [
          {
            "cmd": "ffmpeg -i input.mp4 output.webm",
            "desc": "Video dosyasını WebM biçimine dönüştürür"
          },
          {
            "cmd": "ffmpeg -version",
            "desc": "Kurulu sürümü ve desteklenen kodlayıcıları gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Specify input and output files as `ffmpeg -i input output`.",
          "Add codec and filter options as needed."
        ],
        "tips": [
          {
            "cmd": "ffmpeg -i input.mp4 output.webm",
            "desc": "Converts a video file to WebM"
          },
          {
            "cmd": "ffmpeg -version",
            "desc": "Shows the installed version and available encoders"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "freetube",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "FreeTube",
    "license": "AGPL-3.0-or-later",
    "url": "https://freetubeapp.io/",
    "tags": [
      "Video",
      "YouTube",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Reklamları engelleyen ve hesap gerektirmeyen, gizlilik odaklı açık kaynak YouTube masaüstü istemcisi.",
      "en": "Privacy-focused open-source desktop YouTube client that blocks ads and works without an account."
    },
    "description": {
      "tr": "FreeTube, YouTube videolarını reklam ve izleyici takibi olmadan izlemenizi sağlar. Abonelikler, oynatma listeleri ve yerel veri depolama sunar; isteğe bağlı olarak yerel API veya Invidious ön yüzleriyle çalışabilir.",
      "en": "FreeTube lets you watch YouTube videos without ads or tracking. It supports subscriptions, playlists and local data storage, and can optionally use the local API or Invidious instances."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.freetubeapp.FreeTube",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.freetubeapp.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açıp arama çubuğundan video veya kanal arayın.",
          "Aboneliklerinizi içe aktarmak için Ayarlar bölümündeki içe aktarma seçeneklerini kullanın."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.freetubeapp.FreeTube",
            "desc": "FreeTube'u başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and search for a video or channel from the search bar.",
          "Use the import options in Settings to bring in your subscriptions."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.freetubeapp.FreeTube",
            "desc": "Starts FreeTube"
          }
        ]
      }
    }
  },
  {
    "id": "rhythmbox",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Rhythmbox",
    "license": "GPL-2.0-or-later",
    "url": "https://gnome.pages.gitlab.gnome.org/rhythmbox/",
    "tags": [
      "Müzik",
      "Çalar",
      "GNOME"
    ],
    "summary": {
      "tr": "GNOME masaüstüyle bütünleşik, müzik kitaplığınızı yönetip çalabilen açık kaynak medya oynatıcı.",
      "en": "Open-source music player integrated with the GNOME desktop for managing and playing your library."
    },
    "description": {
      "tr": "Rhythmbox; yerel müzik kitaplığınızı tarar, albüm kapağı ve meta verileri gösterir, çalma listeleri oluşturmanıza izin verir. Podcast ve internet radyosu desteği de sunar.",
      "en": "Rhythmbox scans your local music library, displays album art and metadata, and lets you create playlists. It also supports podcasts and internet radio."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rhythmbox",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install rhythmbox",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Rhythmbox3",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gnome.pages.gitlab.gnome.org/rhythmbox/",
    "usage": {
      "tr": {
        "steps": [
          "Müzik klasörünüzü kitaplığa ekleyin.",
          "Podcast eklemek için sol menüdeki Podcastler bölümünü kullanın."
        ],
        "tips": [
          {
            "cmd": "rhythmbox",
            "desc": "Rhythmbox'u başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Add your music folder to the library.",
          "Use the Podcasts section in the sidebar to add podcast feeds."
        ],
        "tips": [
          {
            "cmd": "rhythmbox",
            "desc": "Starts Rhythmbox"
          }
        ]
      }
    }
  },
  {
    "id": "pitivi",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Pitivi",
    "license": "LGPL-2.0-or-later",
    "url": "https://www.pitivi.org/",
    "tags": [
      "Video",
      "Kurgu",
      "GStreamer"
    ],
    "summary": {
      "tr": "GStreamer tabanlı, basit ve sezgisel arayüze sahip açık kaynak video kurgu programı.",
      "en": "Open-source video editor built on GStreamer with a simple, intuitive interface."
    },
    "description": {
      "tr": "Pitivi; kesme, birleştirme, geçiş ve efektler gibi temel kurgu işlerini kolay bir zaman çizelgesiyle yapmanızı sağlar. GNOME masaüstüyle uyumludur ve GStreamer'nin geniş biçim desteğini kullanır.",
      "en": "Pitivi lets you handle basic editing tasks such as cutting, joining, transitions and effects with an easy timeline. It integrates with the GNOME desktop and uses GStreamer's broad format support."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install pitivi",
        "hint": "apt"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.pitivi.Pitivi",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.pitivi.org/manual/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir proje oluşturup medya dosyalarınızı içe aktarın.",
          "Klipleri zaman çizelgesine sürükleyip kesme ve geçişleri ekleyin."
        ],
        "tips": [
          {
            "cmd": "pitivi",
            "desc": "Pitivi'yi başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Create a new project and import your media files.",
          "Drag clips to the timeline and add cuts and transitions."
        ],
        "tips": [
          {
            "cmd": "pitivi",
            "desc": "Starts Pitivi"
          }
        ]
      }
    }
  },
  {
    "id": "mkvtoolnix",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "MKVToolNix",
    "license": "GPL-2.0",
    "url": "https://mkvtoolnix.download/",
    "tags": [
      "Video",
      "Kapsayıcı",
      "MKV"
    ],
    "summary": {
      "tr": "MKV ve diğer medya kapsayıcılarını incelemek, düzenlemek, birleştirmek ve dönüştürmek için açık kaynak araç seti.",
      "en": "Open-source toolkit for inspecting, editing, merging and remuxing MKV and other media containers."
    },
    "description": {
      "tr": "MKVToolNix; video ve ses akışlarını yeniden kodlamadan farklı kapsayıcılara taşımanızı, altyazı eklemenizi, bölümleri düzenlemenizi ve dosyaları birleştirmenizi sağlar. mkvtoolnix-gui grafik arayüz sunar.",
      "en": "MKVToolNix lets you remux video and audio streams into different containers without re-encoding, add subtitles, edit chapters and merge files. The mkvtoolnix-gui package provides a graphical interface."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mkvtoolnix-gui",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mkvtoolnix-gui",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.bunkus.mkvtoolnix-gui",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mkvtoolnix.download/doc/",
    "usage": {
      "tr": {
        "steps": [
          "Dosyaları sürükleyip bırakarak akışları ve altyazıları inceleyin.",
          "İstediğiniz düzenlemeleri yapıp çıktı dosyasını kaydedin."
        ],
        "tips": [
          {
            "cmd": "mkvmerge --version",
            "desc": "Kurulu MKVToolNix sürümünü gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Drag and drop files to inspect streams and subtitles.",
          "Make the desired edits and save the output file."
        ],
        "tips": [
          {
            "cmd": "mkvmerge --version",
            "desc": "Shows the installed MKVToolNix version"
          }
        ]
      }
    }
  },
  {
    "id": "openshot-qt",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "OpenShot",
    "license": "GPL-3.0-or-later",
    "url": "https://www.openshot.org/",
    "tags": [
      "Video düzenleme",
      "Kurgu",
      "Qt"
    ],
    "summary": {
      "tr": "Başlangıç dostu arayüzü ve zaman çizelgesiyle açık kaynak video düzenleyici.",
      "en": "An open-source video editor with a beginner-friendly interface and timeline."
    },
    "description": {
      "tr": "OpenShot; sürükle-bırak kurgu, geçişler, anahtar kare animasyonları, altyazı ve ses miksajı sunar. Çok katmanlı zaman çizelgesiyle hızlı video projeleri oluşturmayı sağlar.",
      "en": "OpenShot offers drag-and-drop editing, transitions, keyframe animation, subtitles and audio mixing. Its multi-track timeline supports quick video projects."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openshot-qt",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.openshot.org/user-guide/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve projeye medya dosyalarını içe aktarın.",
          "Klipleri zaman çizelgesine sürükleyip geçişler ve efektler ekleyerek kurguyu tamamlayın."
        ],
        "tips": [
          {
            "cmd": "openshot-qt",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and import media files into the project.",
          "Drag clips onto the timeline and add transitions and effects to finish the edit."
        ],
        "tips": [
          {
            "cmd": "openshot-qt",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "flowblade",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Flowblade",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/jliljebl/flowblade",
    "tags": [
      "Video düzenleme",
      "Kurgu",
      "GTK"
    ],
    "summary": {
      "tr": "Hızlı ve kararlı kurgu akışına odaklanan çok parçalı video düzenleyici.",
      "en": "A multi-track video editor focused on fast and stable editing workflows."
    },
    "description": {
      "tr": "Flowblade; kesme araçları, çok parçalı zaman çizelgesi, filtreler ve geçişler sunar. Klavye odaklı hızlı düzenleme ve düşük kaynak kullanımıyla öne çıkar.",
      "en": "Flowblade provides trimming tools, a multi-track timeline, filters and transitions. It stands out for keyboard-focused fast editing and low resource usage."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install flowblade",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/jliljebl/flowblade/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın ve yeni bir proje oluşturun.",
          "Medya dosyalarını içe aktarıp zaman çizelgesine ekleyerek kesme ve efekt işlemlerini yapın."
        ],
        "tips": [
          {
            "cmd": "flowblade",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app and create a new project.",
          "Import media files, add them to the timeline and perform cuts and effects."
        ],
        "tips": [
          {
            "cmd": "flowblade",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "shotwell",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Shotwell",
    "license": "LGPL-2.1-or-later",
    "url": "https://wiki.gnome.org/Apps/Shotwell",
    "tags": [
      "Fotoğraf yönetimi",
      "Galeri",
      "GNOME"
    ],
    "summary": {
      "tr": "Fotoğrafları içe aktarıp düzenlemenize ve albümlerde düzenlemenize yardımcı olan GNOME uygulaması.",
      "en": "The GNOME application for importing, editing and organising photos into albums."
    },
    "description": {
      "tr": "Shotwell, fotoğraf ve videoları tarihe göre düzenler, etiketler ve temel düzenleme araçlarıyla iyileştirmenizi sağlar. Albümler ve paylaşım özellikleriyle kişisel arşiv yönetimi sunar.",
      "en": "Shotwell organises photos and videos by date, supports tags and offers basic editing tools. It provides personal library management with albums and sharing features."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install shotwell",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Shotwell",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve fotoğraflarınızı içe aktarmak için klasör seçin.",
          "Düzenlemek istediğiniz fotoğrafı seçip kırpma ve renk düzeltme araçlarını kullanın."
        ],
        "tips": [
          {
            "cmd": "Ctrl+I",
            "desc": "Fotoğraf içe aktarma penceresini açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose a folder to import your photos.",
          "Select a photo to edit and use the crop and colour adjustment tools."
        ],
        "tips": [
          {
            "cmd": "Ctrl+I",
            "desc": "Open the photo import window"
          }
        ]
      }
    }
  },
  {
    "id": "gthumb",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "gThumb",
    "license": "GPL-2.0-or-later",
    "url": "https://wiki.gnome.org/Apps/Gthumb",
    "tags": [
      "Galeri",
      "Görüntüleyici",
      "GNOME"
    ],
    "summary": {
      "tr": "Görüntü tarama, temel düzenleme ve toplu işlem sunan GNOME galeri uygulaması.",
      "en": "The GNOME image viewer and browser with basic editing and batch tools."
    },
    "description": {
      "tr": "gThumb, fotoğrafları klasörler ve kataloglar halinde taramayı, etiketlemeyi ve döndürme, kırpma, yeniden boyutlandırma gibi düzenlemeleri destekler.",
      "en": "gThumb lets you browse photos by folders and catalogs, tag them and apply edits such as rotation, cropping and resizing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gthumb",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Gthumb",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve fotoğraf klasörünüzü kütüphaneye ekleyin.",
          "Bir görseli seçip düzenleme ve toplu yeniden adlandırma araçlarını kullanın."
        ],
        "tips": [
          {
            "cmd": "gthumb",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add your photo folder to the library.",
          "Select an image to use the editing and batch rename tools."
        ],
        "tips": [
          {
            "cmd": "gthumb",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "pinta",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Pinta",
    "license": "MIT",
    "url": "https://www.pinta-project.com/",
    "tags": [
      "Görsel düzenleme",
      "Çizim",
      "Paint.NET"
    ],
    "summary": {
      "tr": "Katman, efekt ve çizim araçları sunan basit açık kaynak görsel düzenleyici.",
      "en": "A simple open-source image editor with layers, effects and drawing tools."
    },
    "description": {
      "tr": "Pinta, Paint.NET'ten esinlenen sezgisel bir arayüzle katman desteği, efektler, şekiller ve metin araçları sunar. Hızlı çizim ve görsel düzenleme için hafif bir alternatiftir.",
      "en": "Inspired by Paint.NET, Pinta offers layers, effects, shapes and text tools through an intuitive interface. It is a lightweight alternative for quick drawing and image editing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.PintaProject.Pinta",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.pinta-project.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve düzenlemek istediğiniz görseli yükleyin.",
          "Katmanlar ve araçlar panelinden fırça, dolgu ve efektleri uygulayın."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.PintaProject.Pinta",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and load the image you want to edit.",
          "Apply brushes, fills and effects from the layers and tools panels."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.PintaProject.Pinta",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "opentoonz",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "OpenToonz",
    "license": "BSD-3-Clause",
    "url": "https://opentoonz.github.io/e/",
    "tags": [
      "Animasyon",
      "2B",
      "Çizim"
    ],
    "summary": {
      "tr": "2B animasyon stüdyoları için kullanılan profesyonel çizim ve animasyon yazılımı.",
      "en": "Professional drawing and animation software used by 2D animation studios."
    },
    "description": {
      "tr": "OpenToonz; çizim tarama, temizleme, boyama, kamera hareketleri ve zaman çizelgesi araçlarıyla 2B animasyon üretimi sunar. Japon animasyon stüdyolarında kullanılan Toonz'un açık kaynak sürümüdür.",
      "en": "OpenToonz supports 2D animation production with scanning, cleanup, painting, camera moves and timeline tools. It is the open-source version of Toonz used by Japanese animation studios."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.OpenToonz",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://opentoonz.readthedocs.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni bir sahne oluşturun.",
          "Çizimleri içe aktarıp zaman çizelgesinde katmanlar ve kamera hareketleri ekleyin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.OpenToonz",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a new scene.",
          "Import drawings and add layers and camera moves on the timeline."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.OpenToonz",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "cheese",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Cheese",
    "license": "GPL-2.0-or-later",
    "url": "https://wiki.gnome.org/Apps/Cheese",
    "tags": [
      "Web kamerası",
      "Fotoğraf",
      "GNOME"
    ],
    "summary": {
      "tr": "Web kamerasıyla fotoğraf ve video çekmek için GNOME uygulaması.",
      "en": "The GNOME application for taking photos and videos with a webcam."
    },
    "description": {
      "tr": "Cheese, takılı kameraları otomatik algılar ve canlı önizleme üzerinden fotoğraf veya video çekmenizi sağlar. Efektler ve çoklu kamera desteği sunar.",
      "en": "Cheese detects attached cameras automatically and lets you take photos or videos from a live preview. It includes effects and multi-camera support."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cheese",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Cheese",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve kameranın görüntüsünün gelmesini bekleyin.",
          "Fotoğraf veya video düğmesiyle kayda başlayın; çekimler resim klasörüne kaydedilir."
        ],
        "tips": [
          {
            "cmd": "cheese",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and wait for the camera preview to appear.",
          "Use the photo or video button to capture; files are saved in your Pictures folder."
        ],
        "tips": [
          {
            "cmd": "cheese",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "simple-scan",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Simple Scan",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/GNOME/simple-scan",
    "tags": [
      "Tarayıcı",
      "Belge",
      "GNOME"
    ],
    "summary": {
      "tr": "Belgeleri tarayıp çok sayfalı PDF veya görsel olarak kaydetmeyi kolaylaştıran araç.",
      "en": "A tool that makes it easy to scan documents and save them as multi-page PDFs or images."
    },
    "description": {
      "tr": "Simple Scan, bağlı tarayıcıları algılar ve sayfaları önizleyerek düzenlemenizi sağlar. Taranan belgeleri tek bir PDF veya ayrı görsel dosyaları olarak dışa aktarabilirsiniz.",
      "en": "Simple Scan detects attached scanners and previews pages for editing. It exports scanned documents as a single PDF or separate image files."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install simple-scan",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/simple-scan",
    "usage": {
      "tr": {
        "steps": [
          "Tarayıcıyı bağlayıp uygulamayı açın.",
          "Tarana başlayın, sayfaları sıralayın ve PDF veya görüntü olarak kaydedin."
        ],
        "tips": [
          {
            "cmd": "simple-scan",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Connect your scanner and open the app.",
          "Start scanning, arrange pages and save as PDF or images."
        ],
        "tips": [
          {
            "cmd": "simple-scan",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "clementine",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Clementine",
    "license": "GPL-3.0-or-later",
    "url": "https://www.clementine-player.org/",
    "tags": [
      "Müzik",
      "Oynatıcı",
      "Çalma listesi"
    ],
    "summary": {
      "tr": "Yerel kütüphane ve çevrimiçi akışları yönetebilen çok platformlu müzik oynatıcı.",
      "en": "A cross-platform music player that manages local libraries and online streams."
    },
    "description": {
      "tr": "Clementine; akıllı çalma listeleri, kütüphane taraması, ses efektleri ve uzaktan kumanda desteği sunar. Yerel müzikleri düzenli biçimde çalmak için klasik bir oynatıcıdır.",
      "en": "Clementine offers smart playlists, library scanning, audio effects and remote control support. It is a classic player for listening to local music in an organised way."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install clementine",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.clementine-player.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve müzik klasörünüzü kütüphaneye ekleyin.",
          "Şarkıları çalma listesine sürükleyip oynatmaya başlayın."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Oynatmayı başlatır veya duraklatır"
          },
          {
            "cmd": "Ctrl+F",
            "desc": "Kütüphanede arama alanına odaklanır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add your music folder to the library.",
          "Drag songs to the playlist and start playback."
        ],
        "tips": [
          {
            "cmd": "Space",
            "desc": "Start or pause playback"
          },
          {
            "cmd": "Ctrl+F",
            "desc": "Focus the library search field"
          }
        ]
      }
    }
  },
  {
    "id": "lilypond",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "LilyPond",
    "license": "GPL-3.0-or-later",
    "url": "https://lilypond.org/",
    "tags": [
      "Nota",
      "Dizgi",
      "LaTeX"
    ],
    "summary": {
      "tr": "Metin tabanlı kaynakla profesyonel kalitede müzik notası dizgileyen yazılım.",
      "en": "Music engraving software that produces professional scores from text-based source."
    },
    "description": {
      "tr": "LilyPond, notaları metin dosyalarına yazıp yüksek kaliteli PDF ve MIDI çıktısına dönüştürür. Yayınevlerine uygun dizgi ve özelleştirilebilir şablonlar sunar.",
      "en": "LilyPond turns music written in text files into high-quality PDF and MIDI output. It provides publication-grade engraving and customisable templates."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install lilypond",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://lilypond.org/doc/v2.24/Documentation/learning/index.html",
    "usage": {
      "tr": {
        "steps": [
          "Nota kodunu `.ly` uzantılı bir metin dosyasına yazın.",
          "`lilypond dosya.ly` komutuyla PDF çıktısını oluşturun."
        ],
        "tips": [
          {
            "cmd": "lilypond --version",
            "desc": "Sürümü gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Write the score as text in a `.ly` file.",
          "Generate the PDF output with `lilypond file.ly`."
        ],
        "tips": [
          {
            "cmd": "lilypond --version",
            "desc": "Show the version"
          }
        ]
      }
    }
  },
  {
    "id": "totem",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "GNOME Videos",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Totem/",
    "tags": [
      "Video",
      "Oynatıcı",
      "GNOME"
    ],
    "summary": {
      "tr": "GNOME masaüstü için sade video ve medya oynatıcı.",
      "en": "A simple video and media player for the GNOME desktop."
    },
    "description": {
      "tr": "GNOME Videos (Totem); yerel video dosyalarını, altyazıları ve ağ akışlarını GStreamer altyapısıyla oynatır. Klavye kısayolları ve kitaplık görünümü sunar.",
      "en": "GNOME Videos (Totem) plays local video files, subtitles and network streams on GStreamer. It offers keyboard shortcuts and a library view."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install totem",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/Totem/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve oynatmak istediğiniz video dosyasını seçin.",
          "Altyazı ve ses izlerini oynatma sırasında üst menüden değiştirebilirsiniz."
        ],
        "tips": [
          {
            "cmd": "F",
            "desc": "Tam ekranı açar veya kapatır"
          },
          {
            "cmd": "Space",
            "desc": "Oynatmayı başlatır veya duraklatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose the video file you want to watch.",
          "Switch subtitle and audio tracks from the menu while playing."
        ],
        "tips": [
          {
            "cmd": "F",
            "desc": "Toggle fullscreen"
          },
          {
            "cmd": "Space",
            "desc": "Start or pause playback"
          }
        ]
      }
    }
  },
  {
    "id": "tuxguitar",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "TuxGuitar",
    "license": "GPL-2.0-or-later",
    "url": "https://www.tuxguitar.app/",
    "tags": [
      "Gitar",
      "Tablatür",
      "MIDI"
    ],
    "summary": {
      "tr": "Gitar ve diğer telli çalgılar için tablatür yazıp çalabilen notasyon editörü.",
      "en": "A notation editor for writing and playing tablature for guitar and other fretted instruments."
    },
    "description": {
      "tr": "TuxGuitar; gitar tablatürü ve nota yazımı, akor diyagramları, metronom ve MIDI oynatma sunar. Guitar Pro dosyalarını açabilir ve pratik için parçaları çalabilir.",
      "en": "TuxGuitar supports guitar tablature and notation, chord diagrams, a metronome and MIDI playback. It can open Guitar Pro files and play pieces for practice."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tuxguitar",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.tuxguitar.app/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni bir parça oluşturun veya mevcut bir tablatürü içe aktarın.",
          "Notaları zaman çizelgesine girip oynatma ve metronom kontrollerini kullanın."
        ],
        "tips": [
          {
            "cmd": "tuxguitar",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a new piece or import an existing tablature.",
          "Enter notes on the score and use the playback and metronome controls."
        ],
        "tips": [
          {
            "cmd": "tuxguitar",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "ear-tag",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Ear Tag",
    "icon": "app.drey.EarTag",
    "license": "MIT",
    "url": "https://gitlab.gnome.org/World/eartag",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ses dosyası etiketlerini düzenle",
      "en": "Edit audio file tags"
    },
    "description": {
      "tr": "Ear Tag, basit bir ses dosyası etiketi düzenleyicisidir. Temel olarak albüm/uzun çalar parçalarında hızlı düzenlemeler yapmak ya da toplu düzenlemeler yapmak için tasarlanmıştır. Diğer etiketleme programlarının aksine, Ear Tag kullanıcının bir müzik kütüphanesi klasörü kurmasını gerektirmez. Yetenekleri şunlardır: MP3, WAV, M4A, FLAC, OGG ve WMA dosyalarının etiketlerini düzenleme Birden fazla dosyanın üst verilerini aynı anda düzenleme Etiketlerdeki bilgileri kullanarak dosyaları yeniden adlandırma AcoustID kullanarak dosyaları tanımla Ağ erişimi yalnızca \"Seçilen Dosyaları Tanımla\" seçeneği için kullanılır.",
      "en": "Ear Tag is a simple audio file tag editor. It is primarily geared towards making quick edits or bulk-editing tracks in albums/EPs. Unlike other tagging programs, Ear Tag does not require the user to set up a music library folder. It can: Edit tags of MP3, WAV, M4A, FLAC, OGG and WMA files Modify metadata of multiple files at once Rename files using information from present tags Identify files using AcoustID Network access is only used for the \"Identify selected files\" option."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub app.drey.EarTag",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/eartag/",
    "usage": {
      "tr": {
        "steps": [
          "Ear Tag uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.EarTag",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update app.drey.EarTag",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ear Tag from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.EarTag",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update app.drey.EarTag",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gradia",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Gradia",
    "icon": "be.alexandervanhee.gradia",
    "license": "GPL-3.0-or-later",
    "url": "https://gradia.alexandervanhee.be/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ekran görüntülerine açıklama ekle",
      "en": "Annotate your screenshots"
    },
    "description": {
      "tr": "Gradia, ekran görüntülerinizi arkadaşlarınızla, iş arkadaşlarınızla ya da tüm dünyayla profesyonel olarak paylaşmaya hazır hale getirmenizi sağlar. Temel özellikler: Metin, ok ve sansür dahil on açıklama kipi İsteğe bağlı görüntü ve renk geçişi arka planları Gölge, dolgu ve kendiliğinden denge gibi görüntü ayarları Imgur gibi hizmetler aracılığıyla görüntüleri kolayca paylaşmak için hızlı yükleme akışı Kod parçacıklarını temiz, yüksek çözünürlüklü görüntülere dönüştür",
      "en": "Gradia helps you get your screenshots ready for sharing, whether quickly with friends or colleagues, or professionally with the entire world. Key features: Ten annotation modes, including text, arrow, and censor Optional image and gradient backgrounds Image settings like shadow, padding, and auto-balance Quick upload flow to easily share images via services like Imgur Convert code snippets into clean high-resolution images"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub be.alexandervanhee.gradia",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/AlexanderVanhee/Gradia",
    "usage": {
      "tr": {
        "steps": [
          "Gradia uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run be.alexandervanhee.gradia",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update be.alexandervanhee.gradia",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gradia from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run be.alexandervanhee.gradia",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update be.alexandervanhee.gradia",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "recordbox",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Recordbox",
    "icon": "ca.edestcroix.Recordbox",
    "license": "GPL-3.0-or-later",
    "url": "https://codeberg.org/edestcroix/Recordbox/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yerel müziklerinize göz atın ve oynatın",
      "en": "Browse and play your local music"
    },
    "description": {
      "tr": "Recordbox, görece hafif ve kullanımı kolay olmasının yanında pek çok özelilk sunmayı amaçlayan müzik tarayıcı ve oynatıcıdır. GNOME masaüstüne sorunsuz tümleşen Recordbox, uyarlanabilir arayüz, GNOME arama sağlayıcısı tümleşimi, MPRIS özellikleri, kesintisiz oynatma, ReplayGain desteği ve daha çoğunu sunar. Özellikleri şunlardır: Esnek kitaplık gezintisi. Sanatçı ya da türe göre süzülmüş albümlere göz atın, albüm listesini daha da gruplamak için sanatçı→tür→albüm ya da tür→sanatçı→albüm şeklinde göz atma seçeneği de vardır. Kesintisiz oynatma ve ReplayGain desteği ile GStreamer kullanarak müzik oynatma.",
      "en": "Recordbox is a music browser and player which aims to provide a respectable feature set while remaining relatively lightweight and simple to use. Seamlessly integrated with the GNOME desktop, Recordbox provides a responsive interface, GNOME search provider integration, MPRIS capabilities, gapless playback, ReplayGain support, and more. Features include: Flexible library navigation. Browse albums filtered by either artist or genre, with the option to further group the album list to then browse by artist→genre→album or genre→artist→album."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub ca.edestcroix.Recordbox",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeberg.org/edestcroix/Recordbox/",
    "usage": {
      "tr": {
        "steps": [
          "Recordbox uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run ca.edestcroix.Recordbox",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update ca.edestcroix.Recordbox",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Recordbox from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run ca.edestcroix.Recordbox",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update ca.edestcroix.Recordbox",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "decoder",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Decoder",
    "icon": "com.belmoussaoui.Decoder",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Decoder/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "QR kodlarını tara ve oluştur",
      "en": "Scan and generate QR codes"
    },
    "description": {
      "tr": "Süslü ama basit QR Kod tarayıcı ve oluşturucu. Özellikleri: QR Kod oluşturma Kamera ile tarama Ekran görüntüsünden tarama Oluyorsa QR kod içeriğini ayrıştırır ve görüntüler",
      "en": "Fancy yet simple QR Codes scanner and generator. Features: QR Code generation Scanning with a camera Scanning from a screenshot Parses and displays QR code content when possible"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.belmoussaoui.Decoder",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/decoder/",
    "usage": {
      "tr": {
        "steps": [
          "Decoder uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.belmoussaoui.Decoder",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.belmoussaoui.Decoder",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Decoder from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.belmoussaoui.Decoder",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.belmoussaoui.Decoder",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "parapara",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "ParaPara",
    "icon": "com.github.aharotias2.parapara",
    "license": "GPL-3.0",
    "url": "https://github.com/aharotias2/parapara",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kütüphanesiz resim görüntüleyici",
      "en": "An image viewer without library"
    },
    "description": {
      "tr": "Resimlerin üç stilden biriyle görüntülendiği resim görüntüleyici: tekli, geniş (kitap), sürekli (kaydırma). Jpg, png, bmp, ico, gif dosyalarının yanında hareketli gifleri de destekler.",
      "en": "An image viewer in which images are displayed as one of three styles: single, spread (book), continuous (scrolling), and that supports jpg, png, bmp, ico, gif files. animated gifs are also supported."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.aharotias2.parapara",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/aharotias2/parapara/issues",
    "usage": {
      "tr": {
        "steps": [
          "ParaPara uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.aharotias2.parapara",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.aharotias2.parapara",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch ParaPara from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.aharotias2.parapara",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.aharotias2.parapara",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "mixer",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Mixer",
    "icon": "com.github.childishgiant.mixer",
    "license": "GPL-3.0+",
    "url": "https://github.com/childishgiant/mixer",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Uygulamaların sesini değiştir",
      "en": "Change the volume of apps"
    },
    "description": {
      "tr": "Sade ve kullanılabilirliği hedefleyen basit bir ses karıştırıcı. Denge ve çıktı seçimi dahil basit ses denetimleri Her ses kaynağının sesini ayrı ayrı değiştir",
      "en": "A no-frills volume mixer, with simplicity and usability at its core. Simple volume controls including balance and output selection Individually change each audio source's values"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.childishgiant.mixer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/childishgiant/mixer/issues",
    "usage": {
      "tr": {
        "steps": [
          "Mixer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.childishgiant.mixer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.childishgiant.mixer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Mixer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.childishgiant.mixer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.childishgiant.mixer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "eyedropper",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Eyedropper",
    "icon": "com.github.finefindus.eyedropper",
    "license": "GPL-3.0",
    "url": "https://apps.gnome.org/Eyedropper",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Renkleri seç ve biçimlendir",
      "en": "Pick and format colors"
    },
    "description": {
      "tr": "Renk gir ya da seç ve başka biçimlerde gör. Özellikler Renk Seç Gösterilen rengi basit HSL düzenleyicide düzenle Türlü biçimlerde renk gir Renkleri Onaltılık, RGB, HSV, HSL, CMYK, XYZ ve CIE-Lab gibi biçimlere dönüştür",
      "en": "Enter or pick a color and view it in different formats. Features Pick a Color Edit the viewed color in a simple HSL editor Enter a color in various formats Convert colors into other formats such as Hex, RGB, HSV, HSL, CMYK, XYZ, CIE-Lab…"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.finefindus.eyedropper",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/FineFindus/eyedropper",
    "usage": {
      "tr": {
        "steps": [
          "Eyedropper uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.finefindus.eyedropper",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.finefindus.eyedropper",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Eyedropper from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.finefindus.eyedropper",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.finefindus.eyedropper",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "curtail",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Curtail",
    "icon": "com.github.huluti.Curtail",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/Huluti/Curtail",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Görüntülerinizi sıkıştırın",
      "en": "Compress your images"
    },
    "description": {
      "tr": "Curtail, PNG, JPEG, WebP ve SVG dosya türlerini destekleyen kullanışlı bir görüntü sıkıştırıcıdır. Görüntülerin üst verilerini koruma ya da korumama seçeneğiyle hem kayıpsız hem de kayıplı sıkıştırma kiplerini destekler.",
      "en": "Optimize your images with Curtail, a useful image compressor that supports PNG, JPEG, WebP and SVG file types. It supports both lossless and lossy compression modes with an option to whether keep or not metadata of images."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.huluti.Curtail",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Huluti/Curtail",
    "usage": {
      "tr": {
        "steps": [
          "Curtail uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.huluti.Curtail",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.huluti.Curtail",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Curtail from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.huluti.Curtail",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.huluti.Curtail",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gabtag",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "GabTag",
    "icon": "com.github.lachhebo.Gabtag",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/lachhebo/gabtag",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ses etiketleme aracı",
      "en": "An audio tagging tool"
    },
    "description": {
      "tr": "GabTag, GTK 4 ve Adwaita ile yazılmış Linux ses etiketleme aracıdır. GTK tabanlı masaüstü kullanıcıları için idealdir. Kullanıcıların dosya seçmesine ve etiketlerini değiştirmesini sağlar. GabTag, MusicBrainz kullanarak ses dosyası için etiketleri kendiliğinden de bulabilir.",
      "en": "GabTag is a Linux audio tagging tool written in GTK 4 and Adwaita, which makes it very suitable for GTK based desktop users. It allows users to select several files and modify their tags. It is also possible to let GabTag automatically find tags for an audio file using MusicBrainz."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.lachhebo.Gabtag",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/lachhebo/gabtag",
    "usage": {
      "tr": {
        "steps": [
          "GabTag uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.lachhebo.Gabtag",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.lachhebo.Gabtag",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GabTag from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.lachhebo.Gabtag",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.lachhebo.Gabtag",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "drawing",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Drawing",
    "icon": "com.github.maoschanz.drawing",
    "license": "GPL-3.0-or-later",
    "url": "https://maoschanz.github.io/drawing",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ekran görüntülerini veya memleri düzenleyin",
      "en": "Edit screenshots or memes"
    },
    "description": {
      "tr": "Bu temel görüntü düzenleyici, bir görüntüyü yeniden boyutlandırabilir, kırpabilir veya döndürebilir, basit filtreler uygulayabilir, metin ekleyebilir veya sansürleyebilir ve resmin seçilen bir bölümünü değiştirebilir (kes/kopyala/yapıştır/sürükle/…) Ve elbette çizebilirsin! Kurşun kalem, düz çizgi, eğri aracı, birçok şekil, birkaç fırça ve bunların çeşitli renk ve seçenekleri gibi araçları kullanma. Desteklenen dosya türleri PNG, JPEG ve BMP'yi içerir.",
      "en": "This basic image editor can resize, crop, or rotate an image, apply simple filters, insert or censor text, and manipulate a selected portion of the picture (cut/copy/paste/drag/…) And of course, you can draw! Using tools such as the pencil, the straight line, the curve tool, many shapes, several brushes, and their various colors and options. Supported file types include PNG, JPEG and BMP."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.maoschanz.drawing",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://maoschanz.github.io/drawing",
    "usage": {
      "tr": {
        "steps": [
          "Drawing uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.maoschanz.drawing",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.maoschanz.drawing",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Drawing from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.maoschanz.drawing",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.maoschanz.drawing",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gapless",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Gapless",
    "icon": "com.github.neithern.g4music",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/neithern/g4music",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Müziğinizi zarifçe çalın",
      "en": "Play your music elegantly"
    },
    "description": {
      "tr": "Gapless (Yani: G4Music), GTK4 ile yazılmış hafif bir müzik oynatıcıdır ve büyük müzik derlemelerine odaklanır. Özellikler Çoğu müzik dosyası türününün yanında Samba ve diğer uzak iletişim kurallarını destekler (GIO ve GStreamerʼa bağlıdır). Binlerce müzik dosyasını birkaç saniyede yükleme ve ayrıştırma, yerel değişiklikleri izleme. Albüm kapakları (gömülü ve harici) içeren büyük müzik derlemeleri için düşük bellek kullanımı, küçük resim önbellekleri depolanmaz. Albüme/sanatçıya/başlığa göre gruplama ve sıralama, liste karıştırma, tam metin arama.",
      "en": "Gapless (AKA: G4Music) is a light weight music player written in GTK4, focuses on large music collection. Features Supports most music file types, Samba and any other remote protocols (depends on GIO and GStreamer). Fast loading and parsing thousands of music files in very few seconds, monitor local changes. Low memory usage for large music collection with album covers (embedded and external), no thumbnail caches to store. Group and sorts by album/artist/title, shuffle list, full-text searching. Fluent adaptive user interface for different screen (Desktop, Tablet, Mobile)."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.neithern.g4music",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/neithern/g4music",
    "usage": {
      "tr": {
        "steps": [
          "Gapless uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.neithern.g4music",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.neithern.g4music",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gapless from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.neithern.g4music",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.neithern.g4music",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ciano",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Ciano",
    "icon": "com.github.robertsanseries.ciano",
    "license": "GPL-3.0+",
    "url": "https://robertsanseries.github.io/ciano/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çoklu ortam dosya dönüştürücü",
      "en": "A multimedia file converter"
    },
    "description": {
      "tr": "Çoklu ortam dosyalarını en yaygın biçimlere dönüştürmenin en kolay yolu. Özellikleri: Aynı anda birden fazla dosya dönüştürülebilir Çıktı klasörünü değiştirmek mümkündür Bildirim desteği vardır Ctrl + Q kısayolu ile uygulamadan dilediğiniz zamanda çıkabilirsiniz Aşağıdaki biçimleri destekler: Video - MP4, MPG, AVI, WMV, FLV, MKV, 3GP, MOV, VOB, OGV, WEBM Ses - MP3, WMA, OGG, WAV, AAC, FLAC, AIFF, MMF, M4A Görüntü - JPG, BMP, PNG, TIF, GIF, TGA",
      "en": "The easiest way to convert your multimedia files to the most popular formats. Characteristics: Conversion of multiple files at the same time Possibility of changing the output folder Notification support Close the application at any time with Ctrl + Q Supports the conversion of: Video - MP4, MPG, AVI, WMV, FLV, MKV, 3GP, MOV, VOB, OGV, WEBM Audio - MP3, WMA, OGG, WAV, AAC, FLAC, AIFF, MMF, M4A Images - JPG, BMP, PNG, TIF, GIF, TGA"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.robertsanseries.ciano",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/robertsanseries/ciano/issues",
    "usage": {
      "tr": {
        "steps": [
          "Ciano uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.robertsanseries.ciano",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.robertsanseries.ciano",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ciano from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.robertsanseries.ciano",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.robertsanseries.ciano",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "reco",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Reco",
    "icon": "com.github.ryonakano.reco",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/ryonakano/reco",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kayda odaklan",
      "en": "Focus on recording"
    },
    "description": {
      "tr": "Konuşulan kelimeleri, sistem sesini, doğaçlama melodileri, bir mikrofon yada hopörlür ile yapabileceğiniz her şeyi kaydetmek ve hatırlamak için kullanabilirsiniz. Özellikler: Hem mikrofonunuzdan hem de sisteminizden gelen sesleri aynı anda kaydedin. Bu, aramaları kaydetmek ya da internette video akışı yapmak için kullanışlıdır. Yaygın olarak kullanılan pek çok biçimde kaydetme. ALAC, FLAC, MP3, Ogg Vorbis, Opus ve WAV'ı destekler. Zamanlanmış kayıt. Kayıttan önce 15 saniyeye kadar gecikme ve 600 saniyeye kadar kayıt uzunluğu ayarlayabilirsiniz. Kayıtların nereye kaydedileceğini seçme.",
      "en": "An audio recorder focused on being concise and simple to use. You can use it to record and remember spoken words, system audio, improvized melodies, and anything else you can do with a microphone, speaker, or both. Features include: Recording sounds from both your microphone and system at the same time. This is useful for recording calls or streaming videos on the Internet. Saving in many commonly used formats. It supports ALAC, FLAC, MP3, Ogg Vorbis, Opus, and WAV. Timed recording. You can set a delay before recording up to 15 seconds, and set the length of recording up to 600 seconds."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.ryonakano.reco",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/ryonakano/reco/discussions",
    "usage": {
      "tr": {
        "steps": [
          "Reco uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.ryonakano.reco",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.ryonakano.reco",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Reco from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.ryonakano.reco",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.ryonakano.reco",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "frog",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Frog",
    "icon": "com.github.tenderowl.frog",
    "license": "MIT",
    "url": "https://getfrog.app",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Görüntülerden metin ayıkla",
      "en": "Extract text from images"
    },
    "description": {
      "tr": "Kaynağın fotoğrafını çekerek görüntülerden, web sitelerinden, videolardan ve QR kodlarından metin ayıkla.",
      "en": "Extract text from images, websites, videos, and QR codes by taking a picture of the source."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.tenderowl.frog",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/tenderowl/frog/issues",
    "usage": {
      "tr": {
        "steps": [
          "Frog uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.tenderowl.frog",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.tenderowl.frog",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Frog from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.tenderowl.frog",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.tenderowl.frog",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "scans-to-pdf",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Scans to PDF",
    "icon": "com.github.unrud.djpdf",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/Unrud/djpdf",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Taranmış belgelerden küçük, aranabilir PDF'ler oluşturun",
      "en": "Create small, searchable PDFs from scanned documents"
    },
    "description": {
      "tr": "Program, görüntüleri ikiye ayırır: ikitonlu ön plan görüntüsü (metin) ve renkli arka plan görüntüsü. Bu katmanlar ayrı sıkıştırılır. PDF'ye görünmez bir OCR metin katmanı eklenir ve bu sayede belge aranabilir hâle gelir. Renkli ve gri tonlamalı taramalar için iyi sonuçlar elde etmek adına bazı ön işlemler gereklidir. Önerilen araçlar Scan Tailor veya GIMP’tir. Grafiksel arayüz (GUI) ve komut satırı arayüzü dahildir.",
      "en": "Create small, searchable PDFs from scanned documents. The program divides images into bitonal foreground images (text) and a color background image, then compresses them separately. An invisible OCR text layer is added, making the PDF searchable. Color and grayscale scans need some preparation for good results. Recommended tools are Scan Tailor or GIMP. A GUI and command line interface are included."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.unrud.djpdf",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Unrud/djpdf",
    "usage": {
      "tr": {
        "steps": [
          "Scans to PDF uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.unrud.djpdf",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.unrud.djpdf",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Scans to PDF from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.unrud.djpdf",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.unrud.djpdf",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "nocturne",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Nocturne",
    "icon": "com.jeffser.Nocturne",
    "license": "GPL-3.0-or-later",
    "url": "https://jeffser.com/nocturne",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Müzik kitaplığınızı bir araya getirin",
      "en": "Bring your music library together"
    },
    "description": {
      "tr": "Özellikler Şarkılar, sanatçılar, albümler, radyolar ve çalma listeleri arasında keşif Çalma listesi yönetimi Ses ekolayzırı ve ses görselleştirici MPRIS entegrasyonu Entegre Navidrome sunucu yönetimi Otomatik şarkı sözü getirme İndirmeler ve çevrimdışı mod Şık arayüz",
      "en": "A modern music client Features Compatibility with Jellyfin, OpenSubsonic, Bandcamp and local files Exploration by songs, artists, albums, radios and playlists Playlist management Audio equalizer and audio visualizer Mpris integration Integrated Navidrome instance management Automatic lyrics fetching Downloads and offline mode Cool interface"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.jeffser.Nocturne",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Jeffser/Nocturne/discussions",
    "usage": {
      "tr": {
        "steps": [
          "Nocturne uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.jeffser.Nocturne",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.jeffser.Nocturne",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Nocturne from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.jeffser.Nocturne",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.jeffser.Nocturne",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "blanket",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Blanket",
    "icon": "com.rafaelmardojai.Blanket",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Blanket",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ortam seslerini dinleyin",
      "en": "Listen to ambient sounds"
    },
    "description": {
      "tr": "Farklı ortam seslerini dinleyerek odaklanma becerinizi iyileştirin ve üretkenliğinizi artırın Ayrıca sesli ortamlarda uyumanıza da yardımcı olabilir. Özellikler: Ön ayarları kaydet Özel ses ekle Arka planda kendiliğinden başlat MPRIS entegrasyonu Uygulamaya Dahil Olan Sesler: Kuşlar Tekne Şehir Kahve Dükkanı Şömine Pembe Gürültü Yağmur Yaz Gecesi Fırtına Akıntı Tren Dalgalar Beyaz Gürültü Rüzgar",
      "en": "Improve focus and increase your productivity by listening to different ambient sounds Also can help you to fall asleep in a noisy environment. Features: Save presets Add custom sounds Auto start in background MPRIS integration Included Sounds in the App: Birds Boat City Coffee Shop Fireplace Pink Noise Rain Summer Night Storm Stream Train Waves White Noise Wind"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.rafaelmardojai.Blanket",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/rafaelmardojai/blanket",
    "usage": {
      "tr": {
        "steps": [
          "Blanket uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.rafaelmardojai.Blanket",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.rafaelmardojai.Blanket",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Blanket from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.rafaelmardojai.Blanket",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.rafaelmardojai.Blanket",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "audio-sharing",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Audio Sharing",
    "icon": "de.haeckerfelix.AudioSharing",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/AudioSharing/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Bilgisayarınızın sesini paylaşın",
      "en": "Share your computer audio"
    },
    "description": {
      "tr": "Ses Paylaşımı ile bilgisayarınızın kayıttan yürüttüğü sesi RTSP akışı biçiminde paylaşabilirsiniz. Bu akış, sonrasında diğer aygıtlarca, örneğin VLC kullanılarak oynatılabilir. Sesi ağ akışı olarak paylaşarak, ses alıcı amacıyla kullanılmayan yaygın aygıtları da (ör. akıllı telefonlar) alıcı olarak kullanabilirsiniz. Örneğin, bilgisayarda Bluetooth modülü olmadığından masaüstü bilgisayarlarla uyumsuz ses aksesuarları vardır. Bu uygulama yardımıyla, bilgisayar sesi sonrasında Bluetooth aksesuarına bağlanan akıllı telefonda çalınabilir.",
      "en": "With Audio Sharing you can share your current computer audio playback in the form of an RTSP stream. This stream can then be played back by other devices, for example using VLC. By sharing the audio as a network stream, you can also use common devices that are not intended to be used as audio sinks (eg. smartphones) to receive it. For example, there are audio accessories that are not compatible with desktop computers (e.g. because the computer does not have a Bluetooth module installed)."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub de.haeckerfelix.AudioSharing",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/AudioSharing",
    "usage": {
      "tr": {
        "steps": [
          "Audio Sharing uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.haeckerfelix.AudioSharing",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update de.haeckerfelix.AudioSharing",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Audio Sharing from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.haeckerfelix.AudioSharing",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update de.haeckerfelix.AudioSharing",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "shortwave",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Shortwave",
    "icon": "de.haeckerfelix.Shortwave",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Shortwave/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "İnternet radyolarını dinle",
      "en": "Listen to internet radio"
    },
    "description": {
      "tr": "Shortwave, 50.000’i aşkın istasyon barındıran veri tabanına erişmenizi sağlayan internet radyo oynatıcısıdır. Özellikler: Beğendiğiniz istasyonları ekleyerek kendi kitaplığınızı oluşturun Yeni radyo istasyonlarını kolayca arayın ve keşfedin Parçaları kendiliğinden tanıma, ayrı ayrı kaydetme özelliği Küçük ve büyük ekranlarla uyumlu, duyarlı uygulama düzeni Desteklenen ağ aygıtlarında ses çalma (ör. Google Chromecast) GNOME masaüstü ortamı ile kusursuz tümleşim",
      "en": "Shortwave is an internet radio player that provides access to a station database with over 50,000 stations. Features: Create your own library where you can add your favorite stations Easily search and discover new radio stations Automatic recognition of tracks, with the possibility to save them individually Responsive application layout, compatible for small and large screens Play audio on supported network devices (e.g. Google Chromecasts) Seamless integration into the GNOME desktop environment"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub de.haeckerfelix.Shortwave",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/Shortwave",
    "usage": {
      "tr": {
        "steps": [
          "Shortwave uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.haeckerfelix.Shortwave",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update de.haeckerfelix.Shortwave",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Shortwave from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.haeckerfelix.Shortwave",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update de.haeckerfelix.Shortwave",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "pipeline",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Pipeline",
    "icon": "de.schmidhuberj.tubefeeder",
    "license": "GPL-3.0-or-later",
    "url": "https://mobile.schmidhuberj.de/pipeline/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Video oluşturucuları takip edin",
      "en": "Follow video creators"
    },
    "description": {
      "tr": "Pipeline, farklı web sitelerinde gezinmenize gerek kalmadan YouTube ve PeerTube videolarını izlemenizi ve indirmenizi sağlar. Uyumlu tasarımı, her tür ekranda içeriklerin keyfini çıkarmanızı sağlar. Pipeline'ın yapmanıza izin verdikleri: Gözde kanallarınızı arayıp abone olun. Bütün aboneliklerinizin videolarını tek bir akışta toplayın. Kısa videolar ve video serileri gibi istenmeyen ögeleri beslemeden süz. Videoları istediğiniz oynatıcıyla izleyin. Videoları çevrimdışı izlemek için indirin. Daha sonra izlemek istediğiniz videoları yönetin. Aboneliklerinizi YouTube veya NewPipe'dan içeri aktarın.",
      "en": "Pipeline lets you watch and download videos from YouTube and PeerTube, all without needing to navigate through different websites. Its adaptive design allows you to enjoy content on any screen size. Pipeline allows you to: Search for you favorite channels and subscribe to them. Aggregate the videos of all subscriptions into a single feed. Filter out unwanted items from the feed, like short videos or videos from a series. Play those videos either in the built-in video player or with any other video player of your choice. Download videos for offline viewing. Manage videos you want to watch later."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub de.schmidhuberj.tubefeeder",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/schmiddi-on-mobile/pipeline/-/wikis/home",
    "usage": {
      "tr": {
        "steps": [
          "Pipeline uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.schmidhuberj.tubefeeder",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update de.schmidhuberj.tubefeeder",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Pipeline from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.schmidhuberj.tubefeeder",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update de.schmidhuberj.tubefeeder",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "plattenalbum",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Plattenalbum",
    "icon": "de.wagnermartin.Plattenalbum",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/SoongNoonien/plattenalbum",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Müziğinize bağlanın",
      "en": "Connect to your music"
    },
    "description": {
      "tr": "Music Player Daemon (MPD) için bir istemci. Büyük albüm kapaklarını görüntülerken koleksiyonunuza göz atın. Oynatma listelerini yönetmeden müziğinizi dinleyin.",
      "en": "A client for the Music Player Daemon (MPD). Browse your collection while viewing large album covers. Play your music without managing playlists."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub de.wagnermartin.Plattenalbum",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/SoongNoonien/plattenalbum",
    "usage": {
      "tr": {
        "steps": [
          "Plattenalbum uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.wagnermartin.Plattenalbum",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update de.wagnermartin.Plattenalbum",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Plattenalbum from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.wagnermartin.Plattenalbum",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update de.wagnermartin.Plattenalbum",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "amberol",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Amberol",
    "icon": "io.bassi.Amberol",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/amberol",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Müzik çalar, daha çoğu değil",
      "en": "Plays music, and nothing else"
    },
    "description": {
      "tr": "Amberol, görkem sanrıları olmayan bir müzik çalardır. Yalnızca yerel sisteminizdeki müzikleri çalmak istiyorsanız, Amberol aradığınız müzik çalardır. Geçerli özellikleri: uyarlanır kullanıcı arayüzü albüm görselini kullanarak kullanıcı arayüzü renklendirme şarkıları sıralamak için sürükle ve bırak desteği karıştır ve yinele MPRIS tümleşimi",
      "en": "Amberol is a music player with no delusions of grandeur. If you just want to play music available on your local system then Amberol is the music player you are looking for. Current features: adaptive UI UI recoloring using the album art drag and drop support to queue songs shuffle and repeat MPRIS integration"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.bassi.Amberol",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/amberol",
    "usage": {
      "tr": {
        "steps": [
          "Amberol uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.bassi.Amberol",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.bassi.Amberol",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Amberol from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.bassi.Amberol",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.bassi.Amberol",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "cine",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Cine",
    "icon": "io.github.diegopvlk.Cine",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/diegopvlk/Cine",
    "tags": [
      "Multimedya",
      "Medya Oynatıcılar",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Videolarınızı oynatın",
      "en": "Play your videos"
    },
    "description": {
      "tr": "Cine, zarif arayüzü yüksek performanslı motorla birleştirerek sorunsuz izleme deneyimi sunar. Basit Tasarım: Zarif, dikkat dağıtıcı unsur içermeyen arayüz MPV Tabanlı: MPV'nin gücünden yararlanarak mükemmel oynatma ve dosya biçimi desteği Ses ve Alt Yazı: Her ikisi için de parça seçimi ve eşzamanlamayı denetleyin Video Denetimleri: Parlaklık, karşıtlık, yakınlaştırma, en boy oranı gibi ayarları kolayca yapın.",
      "en": "Cine combines a clean interface with a high-performance engine to deliver a seamless viewing experience. Simple Design: A refined, distraction-free interface MPV-Based: Leverages the robust power of MPV for great playback and format support Audio and Subtitles: Control track selection and synchronization for both Video Controls: Easily adjust brightness, contrast, zoom, aspect ratio, etc."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.diegopvlk.Cine",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/diegopvlk/Cine",
    "usage": {
      "tr": {
        "steps": [
          "Cine uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.diegopvlk.Cine",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.diegopvlk.Cine",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Cine from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.diegopvlk.Cine",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.diegopvlk.Cine",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "conjure",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Conjure",
    "icon": "io.github.nate_xyz.Conjure.desktop",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/nate-xyz/conjure",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Görüntüleri sihirli bir şekilde dönüştürün",
      "en": "Magically transform images"
    },
    "description": {
      "tr": "Yeniden boyutlandırma, kırpma, döndürme, çevirme ve filtreler ve efektler dahil görüntülerinize çeşitli ImageMagick komutları uygulayın.",
      "en": "Apply various ImageMagick commands to your images, including resizing, cropping, rotating, flipping, and applying filters and effects."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.nate_xyz.Conjure.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/nate-xyz/conjure",
    "usage": {
      "tr": {
        "steps": [
          "Conjure uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.nate_xyz.Conjure.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.nate_xyz.Conjure.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Conjure from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.nate_xyz.Conjure.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.nate_xyz.Conjure.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ex-falso",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Ex Falso",
    "icon": "io.github.quodlibet.ExFalso",
    "license": "GPL-2.0-or-later",
    "url": "https://quodlibet.readthedocs.org",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ses dosyalarınızdaki etiketleri düzenler",
      "en": "Edit tags in your audio files"
    },
    "description": {
      "tr": "Ex Falso, Quod Libet ile aynı etiket düzenleme arayüzüne sahip bir etiket düzenleyicidir. Desteklediği bütün dosya biçimleri için, dosyada istediğiniz bütün etiketleri görüntüleyip düzenlemenize izin verir. Desteklenen dosya biçimleri; Ogg Vorbis/Opus/Speex/FLAC, MP3, FLAC, MOD/XM/IT, Musepack, Wavpack, MPEG-4 AAC, Monkeys Audio, WMA, SPC ve MIDI içerir.",
      "en": "Ex Falso is a tag editor with the same tag editing interface as Quod Libet. It lets you display and edit any tags you want in the file, for all the file formats it supports. Supported file formats include Ogg Vorbis/Opus/Speex/FLAC, MP3, FLAC, MOD/XM/IT, Musepack, Wavpack, MPEG-4 AAC, Monkeys Audio, WMA, SPC, MIDI."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.quodlibet.ExFalso",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://quodlibet.readthedocs.io/en/latest/guide/index.html",
    "usage": {
      "tr": {
        "steps": [
          "Ex Falso uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.quodlibet.ExFalso",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.quodlibet.ExFalso",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ex Falso from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.quodlibet.ExFalso",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.quodlibet.ExFalso",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "drum-machine",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Drum Machine",
    "icon": "io.github.revisto.drum-machine",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/revisto/drum-machine",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Davul ritimleri oluştur ve çal",
      "en": "Create and play drum beats"
    },
    "description": {
      "tr": "Davul Makinesi; davul örüntülerini oluşturmak, oynatmak ve yönetmek için çağdaş ve sezgisel uygulamadır. Müzisyenler, yapımcılar ve ritim oluşturmayla ilgilenenler için dört dörtlüktür, bu uygulama davul örüntüsü programlama için basit arayüz sağlar. İyi eğlenceler! Özellikler: Ayarlanabilir BPM denetimi Genel karışım için ses denetimi Bas davulu, trampet, hi-hat ve daha çoğunu içeren çoklu davul sesleri Sanatçı adı, şarkı adı ve kapak resmi gömmek için üst veri desteği Tüm işlevlere hızlı erişim için klavye kısayolları",
      "en": "Drum Machine is a modern and intuitive application for creating, playing, and managing drum patterns. Perfect for musicians, producers, and anyone interested in rhythm creation, this application provides a simple interface for drum pattern programming."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.revisto.drum-machine",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/revisto/drum-machine",
    "usage": {
      "tr": {
        "steps": [
          "Drum Machine uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.revisto.drum-machine",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.revisto.drum-machine",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Drum Machine from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.revisto.drum-machine",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.revisto.drum-machine",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "mousai",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Mousai",
    "icon": "io.github.seadve.Mousai",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/SeaDve/Mousai",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Şarkıları saniyeler içinde tanıyın",
      "en": "Identify songs in seconds"
    },
    "description": {
      "tr": "Kullanımı kolay bir arayüzle bilmek istediğiniz şarkıları keşfedin. Mousai, Shazam'a benzer şekilde şarkıları tanıyabilen basit bir uygulamadır. Sadece dinle düğmesine tıklayın ve ardından birkaç saniye bekleyin. Sihirli bir şekilde o şarkının adını ve sanatçısını getirecektir! Not: Bu, audd.io API'sini kullanır, bu nedenle daha fazla deneme almak için sitelerinde oturum açmak gerekir.",
      "en": "Discover songs you are aching to know with an easy-to-use interface. Mousai is a simple application that can recognize songs similar to Shazam. Just click the listen button, and then wait a few seconds. It will magically return the title and artist of that song! Note: This uses the API of audd.io, so it is necessary to log in to their site to get more trials."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.seadve.Mousai",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/SeaDve/Mousai",
    "usage": {
      "tr": {
        "steps": [
          "Mousai uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.seadve.Mousai",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.seadve.Mousai",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Mousai from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.seadve.Mousai",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.seadve.Mousai",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "constrict",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Constrict",
    "icon": "io.github.wartybix.Constrict",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Constrict",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Videoları hedef boyutlara sıkıştır",
      "en": "Compress videos to target sizes"
    },
    "description": {
      "tr": "Constrict, videolarınızı seçtiğiniz dosya boyutuna sıkıştırır. Bu, belirli dosya boyutu sınırları olan hizmetlere yüklemek için kullanışlıdır. Artık video sıkıştırmak için çevrim içi hizmetlere ya da başka bit hızlarında yeniden kodlamanın elle deneme yanılma yöntemine güvenmek zorunda kalmayacaksınız. Özellikleri: Sezgisel, kullanımı kolay arayüz. Her videonun hedef dosya boyutunu karşılamak için yeniden kodlanacağı ortalama bit hızı, çözünürlük, kare hızı ve ses kalitesinin kendiliğinden hesaplanması. Birden çok videonun tek çıktı dizinine toplu sıkıştırılması.",
      "en": "Constrict compresses your videos to your chosen file size — useful for uploading to services with specific file size limits. No more relying on online services for video compression, or the manual trial-and-error of re-encoding at various bitrates yourself. Features include: An intuitive, easy to use interface. Automatic calculation of average bitrate (ABR), resolution, framerate, and audio quality each video is re-encoded with to meet the target file size. Bulk compression of multiple videos to one output directory. Customization of framerate limits, to ensure a clearer or smoother image."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.wartybix.Constrict",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/Constrict",
    "usage": {
      "tr": {
        "steps": [
          "Constrict uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.wartybix.Constrict",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.wartybix.Constrict",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Constrict from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.wartybix.Constrict",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.wartybix.Constrict",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "goodvibes",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Goodvibes",
    "icon": "io.gitlab.Goodvibes",
    "license": "GPL-3.0",
    "url": "https://gitlab.com/goodvibes/goodvibes",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "İnternet radyolarını dinleyin",
      "en": "Play web radios"
    },
    "description": {
      "tr": "Goodvibes, GNU/Linux için basit bir internet radyo oynatıcısıdır. Çoklu ortam tuşları, bildirimler, sistem uyku engellemesi ve MPRIS2 desteği gibi bir ses oynatıcıdan bekleyebileceğiniz tüm temel özelliklerle birlikte gelmektedir.",
      "en": "Goodvibes is a simple internet radio player for GNU/Linux. It comes with every basic features you can expect from an audio player, such as multimedia keys, notifications, system sleep inhibition, and MPRIS2 support."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.gitlab.Goodvibes",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://goodvibes.readthedocs.io",
    "usage": {
      "tr": {
        "steps": [
          "Goodvibes uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.Goodvibes",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.gitlab.Goodvibes",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Goodvibes from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.Goodvibes",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.gitlab.Goodvibes",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "daikhan",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Daikhan",
    "icon": "io.gitlab.daikhan.stable",
    "license": "AGPL-3.0-or-later",
    "url": "https://gitlab.com/daikhan/daikhan",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Video/Müzik oynatırken stiliniz olsun",
      "en": "Play Videos/Music with style"
    },
    "description": {
      "tr": "Güzel bir arayüze sahip, basit fakat güçlü bir medya oynatıcı. Hoş klavye kısayolları, oturumu geri getirme kabiliyeti, ve çok daha fazlasına sahip. NOT: Bu uygulama henüz geliştirme aşamasının başında olup gelecekte büyük değişiklikler geçirmesi mümkündür.",
      "en": "A simple yet powerful media player with a beautiful interface. It has nice keyboard shortcuts, session restore capabilities, and much more. NOTE: The app is in early stages of development and bound to change significantly in the future."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.gitlab.daikhan.stable",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/daikhan/daikhan",
    "usage": {
      "tr": {
        "steps": [
          "Daikhan uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.daikhan.stable",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.gitlab.daikhan.stable",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Daikhan from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.gitlab.daikhan.stable",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.gitlab.daikhan.stable",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gaupol",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Gaupol",
    "icon": "io.otsaloma.gaupol.desktop",
    "license": "GPL-3.0+",
    "url": "https://otsaloma.io/gaupol/",
    "tags": [
      "Multimedya",
      "Video ve Ekran Kaydı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Metin tabanlı altyazılar için düzenleyici.",
      "en": "Editor for text-based subtitles"
    },
    "description": {
      "tr": "Gaupol, metin tabanlı altyazı dosyaları için bir düzenleyicidir. Birçok altyazı dosya biçimini destekler ve video eşleştirmek için altyazı oluşturma, metinleri düzenleme ve altyazıları zamanlama araçları sağlar.",
      "en": "Gaupol is an editor for text-based subtitle files. It supports multiple subtitle file formats and provides means of creating subtitles, editing texts and timing subtitles to match video."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.otsaloma.gaupol.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/otsaloma/gaupol/tree/master/doc",
    "usage": {
      "tr": {
        "steps": [
          "Gaupol uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.otsaloma.gaupol.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.otsaloma.gaupol.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gaupol from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.otsaloma.gaupol.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.otsaloma.gaupol.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "aegisub",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Aegisub",
    "icon": "org.aegisub.Aegisub",
    "license": "BSD-3-Clause AND MIT AND MPL-1.1",
    "url": "https://aegisub.org",
    "tags": [
      "Multimedya",
      "Video ve Ekran Kaydı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Altyazı oluştur ve düzenle",
      "en": "Create and modify subtitles"
    },
    "description": {
      "tr": "Aegisub özgür ve açık kaynak kodlu bir platformlar arası altyazı düzenleme programıdır. Aegisub, altyazıları sesle eşleştirmeyi hızlı ve kolay hale getirir ve yerleşik gerçek zamanlı video önizlemesi de dahil olmak üzere, yazı biçimlendirme için birçok güçlü araç sunar. Aegisub, başlangıçta dizgi işlemini, özellikle anime fansub'larında, daha az zahmetli bir deneyim haline getirmek için oluşturuldu.",
      "en": "Aegisub is a free, cross-platform open source tool for creating and modifying subtitles. Aegisub makes it quick and easy to time subtitles to audio, and features many powerful tools for styling them, including a built-in real-time video preview. Aegisub was originally created as a tool to make typesetting, particularly in anime fansubs, a less painful experience."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.aegisub.Aegisub",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://aegisub.org/docs/latest/main_page",
    "usage": {
      "tr": {
        "steps": [
          "Aegisub uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.aegisub.Aegisub",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.aegisub.Aegisub",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Aegisub from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.aegisub.Aegisub",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.aegisub.Aegisub",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "entangle",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Entangle",
    "icon": "org.entangle_photo.Manager",
    "license": "GPL-3.0+",
    "url": "https://entangle-photo.org/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Bağlı Kamera Denetleme ve Yakalama",
      "en": "Tethered Camera Control & Capture"
    },
    "description": {
      "tr": "Entangle, bilgisayara USB ile bağlı dijital kameraları denetlemek için kullanılan bir programdır. Entangle yeni görüntüler yakalamak için kamera deklanşörünü tetikleyebilir. Kamera tarafından desteklendiğinde, çekimden önce görüntünün sürekli güncellenen bir önizlemesi görüntülenebilir. Görüntüler kamera tarafından yakalandığında indirilecek ve görüntülenecektir. Entangle ayrıca kamera ayarlarının bilgisayardan değiştirilmesine de izin vermektedir. Entangle, Nikon ve Canon'un çoğu DSLR kamerası, bunların bazı kompakt kamera modelleri ve diğer üreticilerin çeşitli kameralarıyla uyumludur.",
      "en": "Entangle is a program used to control digital cameras that are connected to the computer via USB. Entangle can trigger the camera shutter to capture new images. When supported by the camera, a continuously updating preview of the scene can be displayed prior to capture. Images will be downloaded and displayed as they are captured by the camera. Entangle also allows the settings of the camera to be changed from the computer. Entangle is compatible with most DSLR cameras from Nikon and Canon, some of their compact camera models, and a variety of cameras from other manufacturers."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.entangle_photo.Manager",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://entangle-photo.org/",
    "usage": {
      "tr": {
        "steps": [
          "Entangle uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.entangle_photo.Manager",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.entangle_photo.Manager",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Entangle from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.entangle_photo.Manager",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.entangle_photo.Manager",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-brasero",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "GNOME Brasero",
    "icon": "org.gnome.Brasero",
    "license": "GPL-2.0-or-later",
    "url": "https://wiki.gnome.org/Apps/Brasero",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "CD/DVD yaz ve kopyala",
      "en": "Create and copy CDs and DVDs"
    },
    "description": {
      "tr": "Brasero, GNOME Masaüstü için bir CD/DVD yazma uygulamasıdır. Mümkün olduğunca sade olacak şekilde tasarlanmıştır ve kullanıcıların disklerini kolayca ve hızlı bir şekilde oluşturmalarına olanak tanıyan bazı özgün özelliklere sahiptir. Brasero Veri ve Ses CD/DVD'lerini oluşturabilir, kopyalayabilir ve diske yazabilir. CD-TEXT, çoklu oturum ve joliet uzantılarına tam destek sunar. Diğer yerel uygulamalardan ya da paylaşılan uzak sürücülerden dosyaları sürükleyip bırakarak, kolayca diske yazabilirsiniz.",
      "en": "Brasero is a application to burn CD/DVD for the GNOME Desktop. It is designed to be as simple as possible and has some unique features to enable users to create their discs easily and quickly. Brasero can create, copy and burn Data and Audio CD/DVDs. It fully supports CD-TEXT, multisession and joliet extensions. You can simply drag and drop files from other local applications or from remote shared drives to easily burn them to a disc."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Brasero",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/brasero/stable/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Brasero uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Brasero",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Brasero",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Brasero from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Brasero",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Brasero",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-audio-player",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "GNOME Audio Player",
    "icon": "org.gnome.Decibels",
    "license": "GPL-3.0",
    "url": "https://apps.gnome.org/Decibels/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ses dosyalarını oynat",
      "en": "Play audio files"
    },
    "description": {
      "tr": "Yalnızca ses dosyalarını oynatan bir ses oynatıcı. Düzenlenmiş müzik kitaplığı gerektirmez ve sizi tonlarca işlevsellikle doldurmaz. Ses Oynatıcı yine de şu gelişmiş özellikleri sunar: Parçanın şık bir dalga biçimi Ayarlanır oynatma hızı Kolay yönetim denetimleri Aynı anda birden çok dosya oynatımı",
      "en": "An audio player that just plays audio files. It doesn't require an organized music library and won't overload you with tons of functionality. Audio Player still offers advanced features such as: An elegant waveform of the track Adjustable playback speed Easy seek controls Playing multiple files at the same time"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Decibels",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/decibels/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Audio Player uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Decibels",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Decibels",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Audio Player from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Decibels",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Decibels",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-easytag",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "GNOME EasyTAG",
    "icon": "org.gnome.EasyTAG",
    "license": "GPL-2.0+",
    "url": "https://wiki.gnome.org/Apps/EasyTAG",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ses dosyası üstverilerini düzenleyin",
      "en": "Edit audio file metadata"
    },
    "description": {
      "tr": "MP3, MP2, MP4/AAC, FLAC, Ogg Opus, Ogg Speex, Ogg Vorbis, MusePack, Monkey's Audio ve WavPack dosyalarının etiketlerini görüntüleyin ve düzenleyin. Çevrimiçi veritabanlarında albümleri arayın, etiketleri topluca düzenleyin, çalma listeleri oluşturun ve bir grup dosyayı yeniden adlandrın. Basit ve hoş GTK+ arayüzü; GNU/Linux ve Windows ortamında etiketlemeyi kolaylaştırır.",
      "en": "View and edit tags for MP3, MP2, MP4/AAC, FLAC, Ogg Opus, Ogg Speex, Ogg Vorbis, MusePack, Monkey's Audio and WavPack files. Look up albums in online databases, bulk edit tags, create playlists and rename a collection of files. A simple and nice GTK+ interface makes tagging easier under GNU/Linux and Windows."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.EasyTAG",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/easytag/stable/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME EasyTAG uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.EasyTAG",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.EasyTAG",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME EasyTAG from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.EasyTAG",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.EasyTAG",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-image-viewer",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "GNOME Image Viewer",
    "icon": "org.gnome.Loupe",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Loupe/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Resimleri görüntüle ve düzenle",
      "en": "View and edit images"
    },
    "description": {
      "tr": "Resimlere göz at, üst verilerini görüntüle; kırpma, döndürme ya da çevirme gibi hızlı düzenlemeler yap.",
      "en": "Explore images, view their metadata, and make quick edits by cropping, rotating, or flipping them."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Loupe",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/loupe",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Image Viewer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Loupe",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Loupe",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Image Viewer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Loupe",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Loupe",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-music",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "GNOME Music",
    "icon": "org.gnome.Music",
    "license": "GPL-2.0+ and LGPL-2.0+ and CC-BY-SA-4.0",
    "url": "https://apps.gnome.org/Music/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Müzik derleminizi çalın ve yönetin",
      "en": "Play and organize your music collection"
    },
    "description": {
      "tr": "Müziğinizi dinlemenin kolay ve hoş yolu. Yerel derleminizdeki parçaları bulun, kendiliğinden oluşturulan çalma listelerini kullanın veya yenisini oluşturun.",
      "en": "An easy and pleasant way to play your music. Find tracks in your local collection, use automatically generated playlists or curate a fresh one."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Music",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/gnome-music/stable/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Music uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Music",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Music",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Music from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Music",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Music",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-network-displays",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "GNOME Network Displays",
    "icon": "org.gnome.NetworkDisplays.desktop",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/GNOME/gnome-network-displays",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GNOME için ekran aktarımı",
      "en": "Screencasting for GNOME"
    },
    "description": {
      "tr": "GNOME Ağ Ekranları, masaüstünüzü uzaktaki ekrana aktarmanızı sağlar. Miracast ve Chromecast iletişim kurallarını destekler.",
      "en": "GNOME Network Displays allows you to cast your desktop to a remote display. Supports the Miracast and Chromecast protocols."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.NetworkDisplays.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-network-displays",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Network Displays uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.NetworkDisplays.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.NetworkDisplays.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Network Displays from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.NetworkDisplays.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.NetworkDisplays.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-podcasts",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "GNOME Podcasts",
    "icon": "org.gnome.Podcasts",
    "license": "GPL-3.0",
    "url": "https://apps.gnome.org/Podcasts/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Gözde gösterilerinizi dinleyin",
      "en": "Listen to your favorite shows"
    },
    "description": {
      "tr": "GNOME ile pürüzsüzce tümleşen hafif arayüzde podcastlerinizi oynatın, güncelleyin ve yönetin. Podcastler, türlü ses biçimlerini oynatır ve dinlemeyi nerede durdurduğunuzu anımsar. RSS/Atom, iTunes ve Soundcloud bağlantıları aracılığıyla gösterilere abone olabilirsiniz. Diğer uygulamalardaki abonelikler OPML dosyaları aracılığıyla içe aktarılabilir.",
      "en": "Play, update, and manage your podcasts from a lightweight interface that seamlessly integrates with GNOME. Podcasts can play various audio formats and remember where you stopped listening. You can subscribe to shows via RSS/Atom, iTunes, and Soundcloud links. Subscriptions from other apps can be imported via OPML files."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Podcasts",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/podcasts",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Podcasts uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Podcasts",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Podcasts",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Podcasts from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Podcasts",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Podcasts",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-video-player",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "GNOME Video Player",
    "icon": "org.gnome.Showtime",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Showtime/",
    "tags": [
      "Multimedya",
      "Medya Oynatıcılar",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Dikkat dağılmadan izle",
      "en": "Watch without distraction"
    },
    "description": {
      "tr": "Gözde film ve video dosyalarınızı zahmetsizce oynatın. Video Oynatıcı izlerken gözden yiten basit yürütme denetimleri, ayarlanır oynatma hızı, çoklu dil ve alt yazı parçaları ve ekran görüntüleriyle yani kolay izleme deneyimi için gerekli her şeyle donatılmıştır.",
      "en": "Play your favorite movies and video files without hassle. Video Player features simple playback controls that fade out of your way when you're watching, fullscreen, adjustable playback speed, multiple language and subtitle tracks, and screenshots — everything you need for a straightforward viewing experience."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Showtime",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/showtime",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Video Player uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Showtime",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Showtime",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Video Player from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Showtime",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Showtime",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-sound-juicer",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "GNOME Sound Juicer",
    "icon": "org.gnome.SoundJuicer.desktop",
    "license": "GPL-2.0+",
    "url": "https://wiki.gnome.org/Apps/SoundJuicer",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Temiz arayüzlü ve basit seçenekli CD kopyalayıcısı",
      "en": "CD ripper with a clean interface and simple preferences"
    },
    "description": {
      "tr": "Ses Sıkıcı, basit ve temiz CD kopyalama aracıdır. Sesi ses CDʼlerinden aktarmanızı, bilgisayarınızın anlayabileceği ve çalabileceği ses dosyalarına çevirmenizi sağlar. Ses Sıkıcı, ses parçalarını doğrudan CDʼden çalmayı da sağlar böylece CDʼyi kopyalamadan önce önizlemenize izin verir. Ses Sıkıcı, kolay kullanım için tasarlanmıştır ve azıcık kullanıcı etkileşimiyle çalışır. Ses Sıkıcıʼyı çalıştırdığınızda sürücüdeki CDʼyi inceleyecek ve özgürce edinilebilen MusicBrainz hizmetini kullanarak ses parçaları hakkında bilgi edinmeyi deneyecektir.",
      "en": "Sound Juicer is a simple and clean CD ripping tool. It allows you to extract the audio from audio compact discs and convert them into audio files that your computer can understand and play. Sound Juicer can also play the audio tracks directly from the CD, allowing you to preview the CD before ripping it. Sound Juicer is designed to be easy to use, and to work with little user intervention. When you start Sound Juicer, it will examine the CD in the drive and try to locate information about the audio tracks using the freely-available MusicBrainz service."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.SoundJuicer.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/sound-juicer/stable/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Sound Juicer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.SoundJuicer.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.SoundJuicer.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Sound Juicer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.SoundJuicer.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.SoundJuicer.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-sound-recorder",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "GNOME Sound Recorder",
    "icon": "org.gnome.SoundRecorder.desktop",
    "license": "GPL-2.0+",
    "url": "https://wiki.gnome.org/Apps/SoundRecorder",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GNOME için sade, çağdaş bir ses kaydedici",
      "en": "A simple, modern sound recorder for GNOME"
    },
    "description": {
      "tr": "Ses Kaydedicisi, ses kaydetmeniz ve oynatmanız için kolay bir yol sunan sade ve çağdaş bir arayüz sağlar. Temel düzenlemeler yapmanıza ve sesli notlar oluşturmanıza olanak tanır. Ses Kaydedicisi, kaydetme sürecini kendi kendine yönetir; böylece, bir önceki kaydı yanlışlıkla silmekten korkmanıza gerek kalmaz. Desteklenen ses biçimleri: Ogg Vorbis, Opus, FLAC, MP3 ve MOV",
      "en": "Sound Recorder provides a simple and modern interface that provides a straight-forward way to record and play audio. It allows you to do basic editing, and create voice memos. Sound Recorder automatically handles the saving process so that you do not need to worry about accidentally discarding the previous recording. Supported audio formats: Ogg Vorbis, Opus, FLAC, MP3 and MOV"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.SoundRecorder.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/vocalis/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Sound Recorder uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.SoundRecorder.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.SoundRecorder.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Sound Recorder from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.SoundRecorder.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.SoundRecorder.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-frogr",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "GNOME frogr",
    "icon": "org.gnome.frogr",
    "license": "GPL-3.0-only",
    "url": "https://wiki.gnome.org/Apps/Frogr",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "GNOME için Flickr karşıya yükleyici",
      "en": "A flickr uploader for GNOME"
    },
    "description": {
      "tr": "frogr, kullanıcıların Flickr fotoğraf barındırma hizmetindeki hesaplarını basit ve doğrudan bir arayüzle yönetmelerini sağlar. Tüm temel Flickr özelliklerini destekler, resimlerin yüklenmesi, açıklama eklenmesi, etiketlerin ayarlanması ve küme ve grup havuzlarının yönetilmesi dahil.",
      "en": "frogr allows users to manage their accounts on the Flickr photo hosting service with a simple and direct interface. It supports all the basic Flickr features, including uploading pictures, adding descriptions, setting tags and managing sets and groups pools."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.frogr",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/frogr",
    "usage": {
      "tr": {
        "steps": [
          "GNOME frogr uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.frogr",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.frogr",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME frogr from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.frogr",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.frogr",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-video-trimmer",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "GNOME Video Trimmer",
    "icon": "org.gnome.gitlab.YaLTeR.VideoTrimmer",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/YaLTeR/video-trimmer",
    "tags": [
      "Multimedya",
      "Video ve Ekran Kaydı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Videoları hızlıca kırp",
      "en": "Trim videos quickly"
    },
    "description": {
      "tr": "Video Kırpıcı, video içinde başı ve sonu belirtilmiş bir bölümü kesip dışarı aktarır. Videolar asla yeniden işlenmez, bu yüzden kırpa işlemi hızlı gerçekleşir ve videonun niteliği azalmaz.",
      "en": "Video Trimmer cuts out a fragment of a video given the start and end timestamps. The video is never re-encoded, so the process is very fast and does not reduce the video quality."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.gitlab.YaLTeR.VideoTrimmer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/YaLTeR/video-trimmer",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Video Trimmer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.gitlab.YaLTeR.VideoTrimmer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.gitlab.YaLTeR.VideoTrimmer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Video Trimmer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.gitlab.YaLTeR.VideoTrimmer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.gitlab.YaLTeR.VideoTrimmer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "symboleditor",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "SymbolEditor",
    "icon": "org.kde.SymbolEditor.desktop",
    "license": "GPL-2.0-or-later",
    "url": "https://userbase.kde.org/Special:myLanguage/SymbolEditor",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çapraz köşe sembol düzenleyicisi",
      "en": "A cross stitch symbol editor"
    },
    "description": {
      "tr": "SymbolEditor, nasıl gerçekleneceğine dair ipucu içeren QPainterPath nesneleri kitaplıkları oluşturabilen bir programdır. Aslında KXStitch uygulaması için sembol kitaplıkları oluşturmak için tasarlanmıştı fakat benzer özellikteki diğer uygulamalar da kullanabilir. Sembol tasarlamak için çizgi, bezier eğrisi, dikdörtgen ve elipsi de içeren bir takım araçlar vardır. Herhangi bir yazı tipiden metin karakterler ve sembolller döndürülebilir ya da aynalanabilir. Semboller doldurulabilir ya da doldurulmayabilir, çizgi bitiş türü ve birleştirme biçem değiştirilebilir ve çizgi kalınlığı değişken olabilir.",
      "en": "SymbolEditor is a program that can create libraries of QPainterPath objects with hints on how to render them. It was originally designed to create symbol libraries for the KXStitch application, but other applications using similar functionality could also make use of them. There are a number of tools to aid the designing of symbols, including lines, bezier curves, rectangle and ellipse. Text characters can be selected from any font and the symbols can be mirrored or rotated. Symbols can be filled or unfilled, the line end type and joining style can be changed and the line thickness can be varied."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.SymbolEditor.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "http://docs.kde.org/development/en/extragear-graphics/SymbolEditor/index.html",
    "usage": {
      "tr": {
        "steps": [
          "SymbolEditor uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.SymbolEditor.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.SymbolEditor.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch SymbolEditor from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.SymbolEditor.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.SymbolEditor.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "amarok",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Amarok",
    "icon": "org.kde.amarok",
    "license": "GPL-2.0+",
    "url": "https://amarok.kde.org",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Müziğinizi yeniden keşfedin",
      "en": "Rediscover your music"
    },
    "description": {
      "tr": "Amarok; ücretsiz, çapraz platformlu, çok amaçlı, güçlü ve çok özellikli bir müzikçalar ve koleksiyon yöneticisidir. Özellikler: Farklı kriterlerle eşleşen devingen çalma listeleri Derecelendirme desteği ile koleksiyon yönetimi Temel iPod, MTP ve UMS müzikçalar aygıtlar desteği Tümleştirilmiş İnternet hizmetleri: last.fm, Magnatune, Ampache ve daha fazlası Betik yazımı desteği Kapak görseli yöneticisi Ses düzeyi dengeleme desteği",
      "en": "Amarok is a free, cross-platform, versatile, powerful and feature-rich music player and collection manager. Features: Dynamic playlists matching different criteria Collection managing with rating support Support for basic iPod, MTP and UMS music player devices Integrated Internet services: last.fm, Magnatune, Ampache and more. Scripting support Cover manager Replay gain support"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.amarok",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=amarok",
    "usage": {
      "tr": {
        "steps": [
          "Amarok uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.amarok",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.amarok",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Amarok from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.amarok",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.amarok",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "audex",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Audex",
    "icon": "org.kde.audex",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.kde.org/audex",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "CD-ROM’larınızdaki sesleri bilgisayarınıza aktarın",
      "en": "Grab the audio from your CD-ROMs"
    },
    "description": {
      "tr": "Audeks bir ses CD’si aktarıcısı uygulamadır. CD’lerinizden sesleri çıkarmanıza ve onları bilgisayarınızda veya başka bir aygıtınızda dinlemenize olanak tanır. Kullanılabiliyorsa CD’lerinizin kapak bilgisini ve sanatçı/şarkı üst verisini almanızı sağlamak için CDDB ve MusicBrainz tümleştirmesi sunar.",
      "en": "Audex is a CD ripper application. It lets you extract the audio from your CDs to let you listen to them on your computer and your other devices. It includes CDDB and MusicBrainz integrations to fetch the metadata and covers for your CDs if available."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.audex",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/audex",
    "usage": {
      "tr": {
        "steps": [
          "Audex uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.audex",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.audex",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Audex from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.audex",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.audex",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "audiotube",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "AudioTube",
    "icon": "org.kde.audiotube",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/en/audiotube",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "YouTube Müzik Uygulaması",
      "en": "YouTube Music app"
    },
    "description": {
      "tr": "AudioTube, YouTube Müzik’te arama yapabilir; albümleri, sanatçıları listeler; kendiliğinden üretilmiş çalma listelerini, albümleri çalar ve kendi çalma listenizi oluşturmanıza izin verir. Masaüstü bilgisayarlar ve cep telefonları için uyarlanmıştır.",
      "en": "AudioTube can search YouTube Music, list albums and artists, play automatically generated playlists, albums and allows to put your own playlist together. It is adapted to mobile phones and desktop computers."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.audiotube",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/en/audiotube",
    "usage": {
      "tr": {
        "steps": [
          "AudioTube uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.audiotube",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.audiotube",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch AudioTube from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.audiotube",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.audiotube",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "dragon-player",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Dragon Player",
    "icon": "org.kde.dragonplayer",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/dragonplayer",
    "tags": [
      "Multimedya",
      "Medya Oynatıcılar",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Video dosyalarını ve akışlarını oynatın",
      "en": "Play video files and streams"
    },
    "description": {
      "tr": "Dragon, özellikler yerine yalınlığa odaklanan bir çoklu ortam oynatıcısıdır. Basit arayüzü, yolunuza çıkmayacak şekilde tasarlanmıştır ve çoklu ortam dosyalarını kolayca oynatmanızı sağlar. Özellikler: Oynatmak veya duraklatmak için tıklayın ve tam ekran kipine girmek veya çıkmak için çift tıklayın. Alt yazı dilini seçin ve varsa diliniz için olan alt yazıyı kendiliğinden yükleyin. Ses parçasını seçin. Video parçasını seçin. Sararak ses düzeyini ayarlayın.",
      "en": "Dragon Player is a video player focusing on simplicity instead of features. Its easy-to-use interface is designed to get out of your way and simply play your video files and streams. Features: Click to play or pause, and double-click to enter or exit full screen mode. Choose the subtitle language, and automatically load the right one for your language, if possible. Choose the audio track. Choose the video track. Adjust the volume by scrolling."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.dragonplayer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=dragonplayer",
    "usage": {
      "tr": {
        "steps": [
          "Dragon Player uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.dragonplayer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.dragonplayer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Dragon Player from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.dragonplayer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.dragonplayer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "drawy",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Drawy",
    "icon": "org.kde.drawy",
    "license": "GPL-3.0-or-later",
    "url": "https://invent.kde.org/graphics/drawy",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kullanışlı, sınırsız beyin fırtınası aracın!",
      "en": "Your handy, infinite brainstorming tool"
    },
    "description": {
      "tr": "Drawy, akıcı ve duyarlı bir tuval üzerinde sonsuz bir beyaz tahtada fikirler, diyagramlar ve görsel notlar oluşturmanıza olanak tanır. Basınca duyarlı tablet desteğiyle çizim yapabilir, metin ekleyebilir, görseller ekleyebilir ve içeriğinizi net bir şekilde düzenlemek için dikdörtgenler, elipsler, oklar ve çizgiler gibi temel şekilleri kullanabilirsiniz. Kendi renk paletinizi seçebilir ve gerektiğinde çalışmalarınızı görsel dosyaları olarak dışa aktarabilirsiniz. Drawy, hafif ve hızlı kalacak şekilde tasarlanmıştır, bu da fikirleri yakalamayı ve dikkat dağıtıcı unsurlar olmadan özgürce çalışmayı kolaylaştırır.",
      "en": "Drawy lets you create ideas, diagrams, and visual notes on an infinite whiteboard with a smooth and responsive canvas. You can draw with pressure-sensitive tablet support, add text, insert images, and use basic shapes such as rectangles, ellipses, arrows, and lines to organise your content clearly. You can choose your own color palette and export your work as image files whenever needed. Drawy is built to stay lightweight and fast, making it easy to capture ideas and work freely without distractions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.drawy",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/graphics/drawy",
    "usage": {
      "tr": {
        "steps": [
          "Drawy uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.drawy",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.drawy",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Drawy from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.drawy",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.drawy",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "glaxnimate",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Glaxnimate",
    "icon": "org.kde.glaxnimate",
    "license": "GPL-3.0+",
    "url": "https://glaxnimate.org/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Vektör Canlandırma Düzenleyicisi",
      "en": "Vector Animation Editor"
    },
    "description": {
      "tr": "Glaxnimate bir açık kaynaklı vektör canlandırma ve hareket tasarımı uygulamasıdır. Özellikler: Ara Doldurma Ön Kompozisyonlar Zaman Germe Yol Üzerinde Hareket Şekil Niteleyicileri Metin Desteği Hareketli Gradyanlar Rasterden Vektöre Betik Yazımı Desteği Desteklenen dosya biçimleri: Lottie Hareketli SVG Hareketli WebP Hareketli Vektör Çizilebilirleri RIVE Video Dışa Aktarım Grafik Sayfası Dışa Aktarım",
      "en": "Glaxnimate is an open-source vector animation and motion design desktop application. Features: Tweening Precompositions Time Stretching Motion Along Path Shape Modifiers Text Support Animated Gradients Raster to Vector Scripting Support Supported file formats: Lottie Animated SVG Animated WebP Animated Vector Drawables RIVE Video Export Spritesheet Export"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.glaxnimate",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.glaxnimate.org/",
    "usage": {
      "tr": {
        "steps": [
          "Glaxnimate uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.glaxnimate",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.glaxnimate",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Glaxnimate from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.glaxnimate",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.glaxnimate",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gwenview",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Gwenview",
    "icon": "org.kde.gwenview.desktop",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/gwenview",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Görsel görüntüleyicisi",
      "en": "Image Viewer"
    },
    "description": {
      "tr": "Gwenview, KDE için hızlı ve kolay kullanılır bir görsel görüntüleyicisidir; bir görsel koleksiyonu içinde gezinmek ve onu görüntülemek için idealdir. Özellikler: Temel görsel düzenlemesi: Döndürme, kırpma, yeniden boyutlandırma, yansıtma, ters çevirme, kırmızı göz azaltma ve parlaklık/karşıtlık/gama ayarlama Görsellere oklar, şekiller, metin kutuları, görsel damgaları ve çok daha fazlasını ekleyin Kopyalama, taşıma, silme ve benzer temel dosya yönetimi işlevleri",
      "en": "Gwenview is a fast and easy to use image viewer by KDE, ideal for browsing and displaying a collection of images. Features: Simple image editing: rotate, crop, resize, mirror, flip, reduce red eye, and adjust brightness, contrast, or gamma Annotate and mark up images with arrows, shapes, text boxes, image stamps, and more Basic file management actions such as copy, move, delete, and others"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.gwenview.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=gwenview",
    "usage": {
      "tr": {
        "steps": [
          "Gwenview uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.gwenview.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.gwenview.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gwenview from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.gwenview.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.gwenview.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "hana",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Hana",
    "icon": "org.kde.hana",
    "license": "GPL-3.0-or-later",
    "url": "https://invent.kde.org/georgefb/hana",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Video küçük görseli üreteci",
      "en": "Video thumbnails generator"
    },
    "description": {
      "tr": "Hana, video dosyalarından küçük görseller oluşturmak ve onları tek bir görselde birleştirmek için bir uygulamadır. Özellikler Paralel işleme Satır ve sütün sayısını ayarlayabilme olanağı Dosya bilgisini gösterme olanağı Küçük görsel genişliğini ve boşluklandırmayı ayarla Arka plan ve metin renklerini ayarla",
      "en": "Application to create thumbnail images from video files and join them in one image. Features parallel processing set number of rows and columns toggle file info set thumbnail width and spacing set background and text colors"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.hana",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/georgefb/hana",
    "usage": {
      "tr": {
        "steps": [
          "Hana uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.hana",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.hana",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Hana from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.hana",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.hana",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "juk",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "JuK",
    "icon": "org.kde.juk.desktop",
    "license": "GPL-2.0+",
    "url": "https://juk.kde.org/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Müzikçalar",
      "en": "Music Player"
    },
    "description": {
      "tr": "JuK; MP3, Ogg Vorbis ve FLAC ses dosyalarını destekleyen bir müzik kutusu uygulamasıdır. Ses dosyalarının “künyelerini” düzenlemenize ve koleksiyon ve çalma listelerini yönetmenize izin verir. Ana odak noktası müzik yönetimidir.",
      "en": "JuK is an audio jukebox application, supporting collections of MP3, Ogg Vorbis, and FLAC audio files. It allows you to edit the \"tags\" of your audio files, and manage your collection and playlists. Its main focus, in fact, is on music management."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.juk.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=juk",
    "usage": {
      "tr": {
        "steps": [
          "JuK uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.juk.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.juk.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch JuK from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.juk.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.juk.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kaffeine",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Kaffeine",
    "icon": "org.kde.kaffeine.desktop",
    "license": "GPL-2.0+",
    "url": "https://kde.org/applications/multimedia/kaffeine/",
    "tags": [
      "Multimedya",
      "Medya Oynatıcılar",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çoklu Ortam Oynatıcısı",
      "en": "Multimedia Player"
    },
    "description": {
      "tr": "Kafein birçoklu ortam oynatıcısıdır. Onu diğerlerinden farklı kılan özellik, sayısal TV'nin (DVB) mükemmel bir şekilde desteklenmesidir. Kafein, kullanıcı dostu bir arayüze sahiptir, böylece ilk kez tanışan kullanıcılar bile filmlerini hemen DVD’den (DVD menüleri, alt yazılar, bölümler vb.), VCD’den veya herhangi bir dosyadan oynatmaya başlayabilirler.",
      "en": "Kaffeine is a media player. What makes it different from the others is its excellent support of digital TV (DVB). Kaffeine has user-friendly interface, so that even first time users can start immediately playing their movies: from DVD (including DVD menus, titles, chapters, etc.), VCD, or a file."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kaffeine.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://kde.org/applications/multimedia/kaffeine/",
    "usage": {
      "tr": {
        "steps": [
          "Kaffeine uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kaffeine.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kaffeine.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kaffeine from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kaffeine.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kaffeine.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kamoso",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Kamoso",
    "icon": "org.kde.kamoso",
    "license": "GPL-2.0+",
    "url": "https://userbase.kde.org/Kamoso",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Fotoğraf veya video çekmek için web kameranızı kullanın",
      "en": "Use your webcam to take pictures and make videos"
    },
    "description": {
      "tr": "Kamoso, kameranızı kullanmak için basit ve kullanıcı dostu bir programdır. Fotoğraf çekmek ve paylaşmak için videolar oluşturmak için kullanın.",
      "en": "Kamoso is a simple and friendly program to use your camera. Use it to take pictures and make videos to share."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kamoso",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kamoso",
    "usage": {
      "tr": {
        "steps": [
          "Kamoso uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kamoso",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kamoso",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kamoso from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kamoso",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kamoso",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kasts",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Kasts",
    "icon": "org.kde.kasts",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/kasts/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Pod yayını uygulaması",
      "en": "Podcast application"
    },
    "description": {
      "tr": "Kasts, hem masaüstü hem de taşınabilirde iyi çalışan, yakınsak bir pod yayını uygulamasıdır. Temel özellikleri: Çalma kuyruğu üzerinden bölüm yönetimi Çalma konumlarını, gpodder.net veya gpodder-nextcloud üzerinden eşzamanlama Değişken çalma hızı Pod yayını arama Tam sistem tümleşimi; örn. dinlerken sistem uykusunu engelleme",
      "en": "Kasts is a convergent podcast application that looks good on desktop and mobile. Its main features are: Episode management through play queue Sync playback positions with other clients through gpodder.net or gpodder-nextcloud Variable playback speed Search for podcasts Full system integration: e.g. inhibit system suspend while listening"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kasts",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/multimedia/kasts/",
    "usage": {
      "tr": {
        "steps": [
          "Kasts uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kasts",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kasts",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kasts from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kasts",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kasts",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kcolorchooser",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "KColorChooser",
    "icon": "org.kde.kcolorchooser.desktop",
    "license": "MIT",
    "url": "https://apps.kde.org/kcolorchooser/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Renk seçici ve palet düzenleyici",
      "en": "Color selector and palette editor"
    },
    "description": {
      "tr": "KColorChooser, renkleri karıştırmak ve özel renk paletleri oluşturmak için kullanılan bir renk paleti aracıdır. Damlacığı kullanarak, ekrandaki herhangi bir pikselin rengini alabilir. Birkaç yaygın renk paleti içerilmiştir; örneğin standart Web renkleri ve Oksijen renk şeması.",
      "en": "KColorChooser is a color palette tool, used to mix colors and create custom color palettes. Using the dropper, it can obtain the color of any pixel on the screen. A number of common color palettes are included, such as the standard Web colors and the Oxygen color scheme."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kcolorchooser.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/kcolorchooser/",
    "usage": {
      "tr": {
        "steps": [
          "KColorChooser uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kcolorchooser.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kcolorchooser.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KColorChooser from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kcolorchooser.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kcolorchooser.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kgraphviewer",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "KGraphViewer",
    "icon": "org.kde.kgraphviewer.desktop",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/kgraphviewer",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Graphviz DOT graf görüntüleyicisi",
      "en": "A Graphviz DOT graph viewer"
    },
    "description": {
      "tr": "K Grafik Görüntüleyicisi bir Graphiz DOT graf dosyası görüntüleyicisidir. Zamanı dolmuş diğer GraphViz araçlarının yerini alması amaçlanmıştır. Grafikler genel olarak bilimsel alanda ve bilgisayar bilişmlerinde kullanılmaktadır.",
      "en": "KGraphViewer is a Graphviz DOT graph file viewer, aimed to replace the other outdated Graphviz tools. Graphs are commonly used in scientific domains and particularly in computer science. Features: Zooming Threaded loading of several graphs in tabs Saving of the recent files list Manual reload of files Display of a bird-eye view of the graph Moving of the graph by dragging Full featured printing Perfect drawing of all graphviz example graphs Automatically choose dot for directed graphs and neato for undirected Possibility to use an arbitrary layout algorithm as soon as it produces xdot format Automatic reloading..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kgraphviewer.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kgraphviewer",
    "usage": {
      "tr": {
        "steps": [
          "KGraphViewer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kgraphviewer.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kgraphviewer.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KGraphViewer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kgraphviewer.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kgraphviewer.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kid3",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Kid3",
    "icon": "org.kde.kid3",
    "license": "GPL-2.0+",
    "url": "https://kid3.kde.org/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ses dosyalarının üst verisini düzenleyin",
      "en": "Edit audio file metadata"
    },
    "description": {
      "tr": "Kid3 ses etiketi düzenleyicisi ile MP3, Ogg/Vorbis, DSF, FLAC, Opus, MPC, APE, MP4/AAC, MP2, Speex, TrueAudio, WavPack, WMA, WAV, AIFF ve izleyici dosyalardaki etiketleri düzenleyebilirsiniz. MP3 dosyalarındaki ID3 etiketlerinin tüm kareleri düzenlenebilir ve ID3v1.1, ID3v2.3 and ID3v2.4 arasında dönüştürülebilir. Uyuşturulan şarkı sözleri düzenlenebilir ve LRC Karaoke dosyası olarak içe/dışa aktarılabilir. Birden çok dosyanın etiketi bir araya getirilebilir. Dosya adlarından, diğer etiket alanlarının içeriğinden etiket oluşturulabilir.",
      "en": "With Kid3, an audio tag editor, you can edit tags in MP3, Ogg/Vorbis, DSF, FLAC, Opus, MPC, APE, MP4/AAC, MP2, Speex, TrueAudio, WavPack, WMA, WAV, AIFF and tracker files. All frames in the ID3 tags of MP3 files can be edited, and it is possible to convert between ID3v1.1, ID3v2.3 and ID3v2.4. Synchronized lyrics can be edited, imported and exported to LRC Karaoke files. The tags of multiple files can be set together. It is possible to generate tags from file names or the contents of other tag fields and to generate file names from tags and rename folders from tags."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kid3",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/index.php?application=kid3",
    "usage": {
      "tr": {
        "steps": [
          "Kid3 uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kid3",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kid3",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kid3 from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kid3",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kid3",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kolourpaint",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "KolourPaint",
    "icon": "org.kde.kolourpaint.desktop",
    "license": "BSD-2-Clause and LGPL-2.0+ and GFDL-1.2",
    "url": "https://apps.kde.org/kolourpaint/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Resim yapma programı",
      "en": "Paint Program"
    },
    "description": {
      "tr": "KolourPaint, tez raster görseller oluşturabileceğiniz basit bir boyama programıdır. Bir rötuş aracı ve basit görsel düzenleme görevleri için kullanışlıdır. Özellikler: Çeşitli şekiller, çizgiler, dörtgenler, yuvarlatılmış dörtgenler, ovaller ve çokgenler desteği Eğriler, çizgiler ve metin Renk seçicisi Seçimler Döndürme, tek renkli resim ve diğer gelişmiş efektler",
      "en": "KolourPaint is a simple painting program to quickly create raster images. It is useful as a touch-up tool and for simple image editing tasks. Features: Support for drawing various shapes - lines, rectangles, rounded rectangles, ovals and polygons Curves, lines and text Color picker Selections Rotation, monochrome and other advanced effects"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kolourpaint.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kolourpaint",
    "usage": {
      "tr": {
        "steps": [
          "KolourPaint uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kolourpaint.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kolourpaint.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KolourPaint from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kolourpaint.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kolourpaint.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kontrast",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Kontrast",
    "icon": "org.kde.kontrast",
    "license": "GPL-3.0-or-later",
    "url": "https://kde.org/applications/en/kontrast",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Renk karşıtlığını denetle",
      "en": "Check color contrast"
    },
    "description": {
      "tr": "Kontrast, bir renk karşıtlığı denetleyicisidir ve renk kombinasyonlarınızın okunabilir ve erişilebilir olduğundan emin olmanızı sağlar.",
      "en": "Kontrast is a color contrast checker and tells you if your color combinations are distinct enough to be readable and accessible."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kontrast",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/accessibility/kontrast/",
    "usage": {
      "tr": {
        "steps": [
          "Kontrast uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kontrast",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kontrast",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kontrast from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kontrast",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kontrast",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kphotoalbum",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "KPhotoAlbum",
    "icon": "org.kde.kphotoalbum",
    "license": "GPL-3.0",
    "url": "https://kphotoalbum.org",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "KDE görsel yönetimi yazılımı",
      "en": "KDE image management software"
    },
    "description": {
      "tr": "K Fotoğraf Albümü; bir fotoğraf koleksiyonunu künyelemek, yönetmek ve onu aranabilir kılmak için bir uygulamadır.",
      "en": "KPhotoAlbum is an application for tagging and managing a photo collection and making it searchable."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kphotoalbum",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://kphotoalbum.org",
    "usage": {
      "tr": {
        "steps": [
          "KPhotoAlbum uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kphotoalbum",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kphotoalbum",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KPhotoAlbum from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kphotoalbum",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kphotoalbum",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kruler",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "KRuler",
    "icon": "org.kde.kruler.desktop",
    "license": "GPL-2.0+",
    "url": "https://www.kde.org/applications/graphics/kruler/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ekran Cetveli",
      "en": "Screen Ruler"
    },
    "description": {
      "tr": "K Cetvel, pikselleri ölçmek için ekran üstü bir cetveldir. 0’ı başlangıç noktanızda konumlandırın ve başlangıç noktası ile imleciniz arasındaki kesin piksel uzaklığını ölçün.",
      "en": "KRuler is an on-screen ruler for measuring pixels. Position the 0 at your starting point and measure the precise pixel distance between the starting point and your cursor."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kruler.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/graphics/kruler",
    "usage": {
      "tr": {
        "steps": [
          "KRuler uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kruler.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kruler.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KRuler from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kruler.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kruler.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kwave",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Kwave",
    "icon": "org.kde.kwave",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/kwave/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ses Düzenleyicisi",
      "en": "Sound editor"
    },
    "description": {
      "tr": "K Dalga, birçok dosya biçimini kaydedebilen, çalabilen, açabilen ve düzenleyebilen bir ses düzenleyicisidir. K Dalga, sesi birçok şekilde düzenlemeyi kolaylaştırır. Ses düzeyini ayarla: Solma, kaybolma veya özel genlik eğrisi Ses düzeyini sabit bir çarpanla ölçeklendir Ses düzeyini normalleştir Frekans içeriğini ayarla Düşük geçiş süzgeci Bant geçişi süzgeci Çentik süzgeci Perde kayması Diğer özellikler: Gürültü ekle Sessizlik ekle Ses örneklem hızını dönüştür Konuma git Panodan ses ekle Sesi tersine çevir Etiketler arasındaki ses bloklarını ayrı dosyalar olarak kaydet Sonagram (Spektogram) Desteklenen dosya...",
      "en": "Kwave is a sound editor that can record to, play, open, and edit many file formats. Kwave makes it simple to edit audio in many ways. Adjust volume level: Fade in, fade out, or custom amplitude curve Scale volume by a constant factor Normalize volume Adjust frequency content: Lowpass filter Bandpass filter Notch filter Pitch shift Other features: Add noise Add silence Convert audio sample rate Go to position Insert audio from clipboard Reverse audio Save audio blocks between labels as separate files Sonagram (spectrogram) Supported file formats: WAV (*.wav) Ogg/Opus (*.opus) Ogg/Vorbis (*.ogg) MP3 (*.mp3) FLAC..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kwave",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kwave",
    "usage": {
      "tr": {
        "steps": [
          "Kwave uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kwave",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kwave",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kwave from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kwave",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kwave",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kxstitch",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "KXStitch",
    "icon": "org.kde.kxstitch",
    "license": "GPL-2.0-or-later",
    "url": "https://userbase.kde.org/Special:myLanguage/KXStitch",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çapraz dikiş desen oluşturucusu",
      "en": "A cross stitch pattern creator"
    },
    "description": {
      "tr": "KXStitch, size çapraz dikiş desenler ve çizelgeler oluşturmanızı sağlayan bir programdır. Kalıplar sıfırdan ya da kullanıcı tarafından tanımlanmış ızgaradan oluşturulabilir. Bunlar sizin desen ilerlemenize göre büyüyebilir ya da küçülebilir. Alternatif olarak, çoğu resim dosya biçiminden görsel içe aktarabilir, renk sayısını düşürebilir ve dönüşümü yalnızca dikiş ile sınırlayabilir ya da kesirli dikiş kullanabilirsiniz. Ayrıca görselleri, üzerinden geçmek için arka planda kullanabilirsiniz. Bu içe aktarılan resimler, sağlanan araçlarla düzenlenebilir; böylece son tasarımınızı elde edebilirsiniz.",
      "en": "KXStitch is a program that lets you create cross stitch patterns and charts. Patterns can be created from scratch on a user defined size of grid, which can be enlarged or reduced in size as your pattern progresses. Alternatively you can import images from many graphics file formats which will allow you to reduce the number of colors and to restrict the conversion to full stitches or optionally use fractional stitches. You may also use images as backgrounds allowing you to trace over them. These imported images can then be modified using the supplied tools to produce your final design."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kxstitch",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/stable_kf6/en/kxstitch/kxstitch/index.html",
    "usage": {
      "tr": {
        "steps": [
          "KXStitch uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kxstitch",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kxstitch",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KXStitch from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kxstitch",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kxstitch",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "optiimage",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "OptiImage",
    "icon": "org.kde.optiimage",
    "license": "LGPL-2.1-only",
    "url": "https://apps.kde.org/optiimage/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Görsel Boyutu Eniyileyicisi",
      "en": "Image optimizer to reduce the size of images"
    },
    "description": {
      "tr": "PNG, JPEG, WebP ve SVG türü görselleri destekleyen bir görsel sıkıştırıcısı olan OptiImage ile görsellerinizi eniyileyin. Görsellerin üst verisinin tutulup tutulmaması seçeneğiyle hem kayıpsız hem de kayıplı sıkıştırma kiplerini destekler. Ayrıca eskisinin üzerine yazmak yerine yeni bir görselin oluşturulduğu güvenli bir kipi de vardır. Aşağıdaki araçları kullanır: PNG görselleri için oxipng JPEG görselleri için jpegoptim SVG görselleri için scour WebP görselleri için cwebp",
      "en": "Optimize your images with OptiImage, a useful image compressor that supports PNG, JPEG, WebP and SVG file types. It supports both lossless and lossy compression modes with an option whether to keep or not metadata of images. It additionally has a safe mode, where a new image is created instead of overwriting the old one. It uses the following tools: oxipng for PNG images jpegoptim for JPEG images scour for SVG images cwebp for WebP images"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.optiimage",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/graphics/optiimage",
    "usage": {
      "tr": {
        "steps": [
          "OptiImage uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.optiimage",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.optiimage",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch OptiImage from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.optiimage",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.optiimage",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "pix",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Pix",
    "icon": "org.kde.pix.desktop",
    "license": "LGPL-3.0",
    "url": "https://apps.kde.org/pix",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Görsel Galerisi",
      "en": "Image Gallery"
    },
    "description": {
      "tr": "Piks, bir görsel galerisi ve görüntüleyicidir. Piks, bir görsel düzenleyici gibi diğer uygulamalarda görsel açmak için kullanılabilir, dosyalara künyeler, resimlere ek açıklamalar ekleyebilir, onları döndürebilir ve paylaşabilir.",
      "en": "Pix is an image gallery and image viewer. Pix can be used to open images with other applications like an image editor, add tags to the files, add annotations to pictures, rotate and share them."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.pix.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/maui/pix",
    "usage": {
      "tr": {
        "steps": [
          "Pix uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.pix.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.pix.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Pix from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.pix.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.pix.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "plasmatube",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "PlasmaTube",
    "icon": "org.kde.plasmatube",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.kde.org/plasmatube/",
    "tags": [
      "Multimedya",
      "Medya Oynatıcılar",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "YouTube Videolarını İzleyin",
      "en": "Watch YouTube videos"
    },
    "description": {
      "tr": "PlasmaTube, telefonunuzda veya masaüstünüzde Plasma ile bütünleşmiş zarif bir arayüz ile YouTube videolarını izlemenize olanak verir.",
      "en": "PlasmaTube allows you to watch YouTube videos on your phone or desktop using a elegant user interface integrated with the rest of Plasma."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.plasmatube",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/plasmatube/",
    "usage": {
      "tr": {
        "steps": [
          "PlasmaTube uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.plasmatube",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.plasmatube",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch PlasmaTube from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.plasmatube",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.plasmatube",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "skanlite",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Skanlite",
    "icon": "org.kde.skanlite.desktop",
    "license": "GPL-2.0+ and GFDL-1.3",
    "url": "https://apps.kde.org/skanlite",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Görsel Tarama Uygulaması",
      "en": "Image Scanning Application"
    },
    "description": {
      "tr": "Skanlite, görselleri taramak ve kaydetmek için basit bir görsel tarama uygulamasıdır. Düz yataklı tarayıcılarla tarama için eniyilenmiştir. Skanlite, desteklenen tarayıcılarla yalnızca fotoğraf ve belgeleri değil, saydam slaytları ve film şeritlerini de yakalayabilir. Özellikler: Her taranan görsel için kaydetme penceresi veya otomatik ad ve biçim oluşturma ile belirtilen klasöre anında kaydetme Ağ tarayıcıları desteği Son tarama için seçim özelliği ile önizleme Bir görselde birden çok seçimi tarama",
      "en": "Skanlite is a simple image scanning application to scan and save images. It is optimized for scanning with flatbed scanners. Skanlite can capture not only photos and documents, but also transparent slides and filmstrips, with supported scanners. Features: Save dialog for every image scanned or saving the images immediately in a specified folder with auto-generated names and format Support for networks scanners Preview with selection feature for the final scan Scanning multiple selections of an image"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.skanlite.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=skanlite",
    "usage": {
      "tr": {
        "steps": [
          "Skanlite uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.skanlite.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.skanlite.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Skanlite from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.skanlite.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.skanlite.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "skanpage",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Skanpage",
    "icon": "org.kde.skanpage.desktop",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/skanpage/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çok sayfalı belgeleri ve görselleri tarayın",
      "en": "Scan multi-page documents and images"
    },
    "description": {
      "tr": "Skanpage, çok sayfalı belgeleri taramak için eniyilenmiş yalın bir tarama uygulamasıdır. Ayrıca tek sayfalı belgeleri veya görselleri de tarayıp kaydedebilir. Özellikler: Düz yatak ve ADF tarayıcılardan tarama Tarama aygıtı için yapılandırılabilir seçenekler Taranan sayfaların yeniden sıralanması, döndürülmesi ve silinmesi Çoklu sayfalı PDF belgeleri ve görsel dosyaları olarak kayıt",
      "en": "Skanpage is a simple scanning application optimized for multi-page document scanning. It can also scan and save single-page documents and images. Features: Scanning from flatbed and ADF scanners Configurable options for scanning device Reordering, rotation, and deletion of scanned pages Saving to multi-page PDF documents and image files"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.skanpage.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/skanpage/",
    "usage": {
      "tr": {
        "steps": [
          "Skanpage uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.skanpage.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.skanpage.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Skanpage from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.skanpage.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.skanpage.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "subtitle-composer",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Subtitle Composer",
    "icon": "org.kde.subtitlecomposer",
    "license": "GPL-2.0+",
    "url": "https://invent.kde.org/multimedia/subtitlecomposer",
    "tags": [
      "Multimedya",
      "Video ve Ekran Kaydı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Temel ve gelişmiş düzenleme işlemlerini destekleyen video altyazı düzenleyici",
      "en": "Video subtitle editor that supports basic and advanced editing operations"
    },
    "description": {
      "tr": "Altyazı Oluşturucusu, temel ve gelişmiş düzenleme işlemlerini destekleyen, açık kaynaklı ve metin tabanlı bir altyazı düzenleyicidir. Özellikler Metin Altyazı Biçimlerini Aç/Kaydet - SubRip/SRT, MicroDVD, SSA/ASS, MPlayer, TMPlayer ve YouTube altyazıları Açık/OCR Grafik Altyazı Biçimleri - VobSub (.idx/.sub/.rar), BluRay/PGS (*.sup), ffmpeg tarafından desteklenen biçimler (DVD/Vob, DVB, XSUB, HDMV-PGS) Demux Graphics/video dosyasından Metin Altyazı Akışı - SRT, SSA/ASS, MOV metni, MicroDVD, DVD/Vob, DVB, XSUB, HDMV-PGS PocketSphinx kullanarak ses/video dosyasından konuşma tanıma Akıllı dil/metin kodlama**...",
      "en": "Subtitle Composer is an open source text-based subtitle editor that supports basic and advanced editing operations. Features Open/Save Text Subtitle Formats - SubRip/SRT, MicroDVD, SSA/ASS, MPlayer, TMPlayer and YouTube captions Open/OCR Graphics Subtitle Formats - VobSub (.idx/.sub/.rar), BluRay/PGS (*.sup), formats supported by ffmpeg (DVD/Vob, DVB, XSUB, HDMV-PGS) Demux Graphics/Text Subtitle Stream from video file - SRT, SSA/ASS, MOV text, MicroDVD, DVD/Vob, DVB, XSUB, HDMV-PGS Speech recognition from audio/video file using PocketSphinx Smart language/text encoding** detection Live preview of subtitles in..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.subtitlecomposer",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/multimedia/subtitlecomposer",
    "usage": {
      "tr": {
        "steps": [
          "Subtitle Composer uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.subtitlecomposer",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.subtitlecomposer",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Subtitle Composer from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.subtitlecomposer",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.subtitlecomposer",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "telly-skout",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Telly Skout",
    "icon": "org.kde.telly-skout",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/telly-skout",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Yakınsak bir Kirigami TV Kılavuzu",
      "en": "A convergent Kirigami TV guide"
    },
    "description": {
      "tr": "Televizyon Çocuğu, yakınsak bir Kirigami TV kılavuzudur. Sık kullanılan kanallarınız için TV Spielfilm veya bir XMLTV dosyasından TV programlarını gösterir.",
      "en": "Telly Skout is a convergent Kirigami TV guide. It shows the TV program for your favorite channels from TV Spielfilm or an XMLTV file."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.telly-skout",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/telly-skout",
    "usage": {
      "tr": {
        "steps": [
          "Telly Skout uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.telly-skout",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.telly-skout",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Telly Skout from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.telly-skout",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.telly-skout",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "musicbrainz-picard",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "MusicBrainz Picard",
    "icon": "org.musicbrainz.Picard",
    "license": "GPL-2.0-or-later",
    "url": "https://picard.musicbrainz.org/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Picard, MusicBrainz veri tabanı tarafından desteklenen, platformlar arası bir müzik etiketleme yazılımıdır.",
      "en": "Picard is a cross-platform music tagger powered by the MusicBrainz database"
    },
    "description": {
      "tr": "Müzik kitaplığınızı temizlemeniz mi gerekiyor? Picard, MusicBrainz'in açık kaynaklı, platformlar arası bir müzik etiketleyicisidir. Mevcut herhangi bir meta veri olmadan bile ses dosyalarını tanımlama yeteneğine sahiptir. Picard, müzik dosyalarınızı yeniden adlandırarak ve bunları tam istediğiniz gibi bir klasör yapısında sıralayarak müzik koleksiyonunuzu düzenlemenize yardımcı olur. Çeşitli eklentiler mevcuttur ve hatta kendinizinkini bile yazabilirsiniz. Picard çok çeşitli ses biçimlerini destekler ve ayrıca sizin için bir CD'nin tamamını arayabilir. Ses dosyalarını etiketlemek hiç bu kadar kolay olmamıştı.",
      "en": "Do you need to clean up your music library? Picard is an open-source cross-platform music tagger by MusicBrainz. It has the ability to identify audio files even without any existing metadata. Picard helps you organize your music collection by renaming your music files and sorting them into a folder structure exactly the way you want it. A variety of plugins are available and you can even write your own. Picard supports a wide range of audio formats and can also lookup an entire CD for you. Tagging audio files has never been easier."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.musicbrainz.Picard",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://picard-docs.musicbrainz.org/",
    "usage": {
      "tr": {
        "steps": [
          "MusicBrainz Picard uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.musicbrainz.Picard",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.musicbrainz.Picard",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch MusicBrainz Picard from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.musicbrainz.Picard",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.musicbrainz.Picard",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "volume-control",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Volume Control",
    "icon": "org.pulseaudio.pavucontrol",
    "license": "GPL-2.0+",
    "url": "https://freedesktop.org/software/pulseaudio/pavucontrol/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Aygıt ve uygulama ses seviyelerini ayarlayın",
      "en": "Adjust device and app volumes"
    },
    "description": {
      "tr": "PulseAudio Ses Denetimi (pavucontrol) PulseAudio ses sunucusu için bir ses denetim aracıdır (“ karıştırıcı”). Geleneksel karıştırıcı araçlarının aksine, bu araç hem donanım aygıtlarının hem de her oynatım akışının ses seviyesini ayrı ayrı denetlemenize olanak tanır.",
      "en": "PulseAudio Volume Control (pavucontrol) is a volume control tool (“mixer”) for the PulseAudio sound server. In contrast to classic mixer tools, this one allows you to control both the volume of hardware devices and of each playback stream separately."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.pulseaudio.pavucontrol",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://freedesktop.org/software/pulseaudio/pavucontrol/",
    "usage": {
      "tr": {
        "steps": [
          "Volume Control uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.pulseaudio.pavucontrol",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.pulseaudio.pavucontrol",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Volume Control from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.pulseaudio.pavucontrol",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.pulseaudio.pavucontrol",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ristretto",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "Ristretto",
    "icon": "org.xfce.ristretto",
    "license": "GPL-2.0+",
    "url": "https://docs.xfce.org/apps/ristretto/start",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Hızlı ve hafif resim görüntüleyici",
      "en": "Fast and lightweight image viewer"
    },
    "description": {
      "tr": "Ristretto, Xfce masaüstü ortamı için resim göstericidir. Ristretto Resim Gösterici; resimleri görüntülemek, resimler arasında gezinmek, resimlerle sunum yapmak, resimleri resim düzenleyici gibi başka uygulamalarla açmak ya da resmi masaüstü arka planı olarak ayarlamak için kullanılabilecek uygulamadır.",
      "en": "Ristretto is an image viewer for the Xfce desktop environment. The Ristretto Image Viewer is an application that can be used to view and scroll through images, run a slideshow of images, open images with other applications like an image-editor or configure an image as the desktop wallpaper."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.xfce.ristretto",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.xfce.org/apps/ristretto/start",
    "usage": {
      "tr": {
        "steps": [
          "Ristretto uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.xfce.ristretto",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.xfce.ristretto",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ristretto from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.xfce.ristretto",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.xfce.ristretto",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "songrec",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "SongRec",
    "icon": "re.fossplant.songrec",
    "license": "GPL-3.0+",
    "url": "https://songrec.fossplant.re/",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Bir sesten şarkıları kolayca tanıyın",
      "en": "Recognize songs from audio easily"
    },
    "description": {
      "tr": "SongRec, Rust ile yazılmış gayri-resmi bir Shazam istemcisidir. Hoparlörünüzden, mikrofonunuzdan veya ses dosyalarınızdan kolayca şarkıları bulmanıza yardımcı olur. Özellikler: - Herhangi bir ses dosyasından şarkı tanıyabilir. - Mikrofondan şarkı tanır. - Hem komut satırı hem de grafiksel kullanım. - Grafiksel ortamda tanınan şarkıların CSV formatında dışa alınabilen bir geçmişini sunar. - Hangi cihazı dinleyeceğini seçebileceğiniz mikrofondan sürekli şarkı tanıma modu. - Mikrofon yerine hoparlörünüzden çıkan müziği tanıma özelliği.",
      "en": "SongRec is an unofficial Shazam client for Linux, written in Rust. It allows you to easily recognize songs from your speakers, microphone or audio files. Features: - Recognize tracks from an arbitrary audio file. - Recognize audio from the microphone. - Usage from both GUI and command line. - Provide an history of the recognized songs on the GUI, exportable to CSV. - Continuous song detection from the microphone, with the ability to choose your input device. - Ability to recognize songs from your speakers rather than your microphone."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub re.fossplant.songrec",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/marin-m/SongRec",
    "usage": {
      "tr": {
        "steps": [
          "SongRec uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run re.fossplant.songrec",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update re.fossplant.songrec",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch SongRec from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run re.fossplant.songrec",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update re.fossplant.songrec",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "parlatype",
    "categoryId": "multimedia",
    "subcategoryId": "players",
    "name": "Parlatype",
    "icon": "xyz.parlatype.Parlatype",
    "license": "GPL-3.0+",
    "url": "https://www.parlatype.xyz",
    "tags": [
      "Multimedya",
      "Medya Oynatıcılar",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çeviri yazımı için ortam oynatıcı",
      "en": "Media player for transcription"
    },
    "description": {
      "tr": "Parlatype, kullanımı kolay bir ortam oynatıcısıdır. Asıl amacı, konuşmayı yazıya dönüştürmenize yardım etmektir.",
      "en": "Parlatype is an easy to use media player. Its main purpose is to help you transcribing speech."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub xyz.parlatype.Parlatype",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.parlatype.xyz",
    "usage": {
      "tr": {
        "steps": [
          "Parlatype uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run xyz.parlatype.Parlatype",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update xyz.parlatype.Parlatype",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Parlatype from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run xyz.parlatype.Parlatype",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update xyz.parlatype.Parlatype",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "avidemux",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Avidemux",
    "icon": "org.avidemux.Avidemux",
    "license": "GPL-2.0+",
    "url": "https://www.avidemux.org/",
    "tags": [
      "Multimedya",
      "Video ve Ekran Kaydı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kesme, filtreleme ve kodlama için basit açık kaynak video düzenleyici.",
      "en": "Multi-purpose video editing and processing software"
    },
    "description": {
      "tr": "Kesme, filtreleme ve kodlama için basit açık kaynak video düzenleyici. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Avidemux is a free open-source program designed for multi-purpose video editing and processing, which can be used on almost all known operating systems and computer platforms."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.avidemux.Avidemux",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.avidemux.org/",
    "usage": {
      "tr": {
        "steps": [
          "Avidemux uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.avidemux.Avidemux",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.avidemux.Avidemux",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Avidemux from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.avidemux.Avidemux",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.avidemux.Avidemux",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "olive",
    "categoryId": "multimedia",
    "subcategoryId": "video-capture",
    "name": "Olive",
    "icon": "org.olivevideoeditor.Olive",
    "license": "GPL-3.0",
    "url": "https://www.olivevideoeditor.org",
    "tags": [
      "Multimedya",
      "Video ve Ekran Kaydı",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Düğüm tabanlı, açık kaynak doğrusal olmayan video düzenleyici.",
      "en": "Non-linear video editor"
    },
    "description": {
      "tr": "Düğüm tabanlı, açık kaynak doğrusal olmayan video düzenleyici. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Olive is a free non-linear video editor aiming to provide a fully-featured alternative to high-end professional video editing software."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.olivevideoeditor.Olive",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.olivevideoeditor.org",
    "usage": {
      "tr": {
        "steps": [
          "Olive uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.olivevideoeditor.Olive",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.olivevideoeditor.Olive",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Olive from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.olivevideoeditor.Olive",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.olivevideoeditor.Olive",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "tenacity",
    "categoryId": "multimedia",
    "subcategoryId": "audio-music",
    "name": "Tenacity",
    "icon": "org.tenacityaudio.Tenacity",
    "license": "GPL-2.0 and CC-BY-3.0",
    "url": "https://tenacityaudio.org",
    "tags": [
      "Multimedya",
      "Ses ve Müzik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Ses kaydı ve düzenleme için topluluk tarafından sürdürülen Audacity fork'u.",
      "en": "Record and edit audio files"
    },
    "description": {
      "tr": "Ses kaydı ve düzenleme için topluluk tarafından sürdürülen Audacity fork'u. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Tenacity is a free, easy-to-use, multi-track audio editor and recorder for Windows, Mac OS X, GNU/Linux and other operating systems. The interface is translated into many languages. You can use Tenacity to: Record live audio Convert tapes and records into digital recordings or CDs Edit WAV, AIFF, FLAC, MP2, MP3 or Ogg Vorbis sound files Cut, copy, splice or mix sounds together Change the speed or pitch of a recording Apply a wide range of other effects to audio recordings"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.tenacityaudio.Tenacity",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://tenacityaudio.org/docs/index.html",
    "usage": {
      "tr": {
        "steps": [
          "Tenacity uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.tenacityaudio.Tenacity",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.tenacityaudio.Tenacity",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Tenacity from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.tenacityaudio.Tenacity",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.tenacityaudio.Tenacity",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-camera",
    "categoryId": "multimedia",
    "subcategoryId": "graphics",
    "name": "GNOME Camera",
    "icon": "org.gnome.Snapshot",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Snapshot/",
    "tags": [
      "Multimedya",
      "Görsel ve Vektör Tasarım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Resim ve video çek",
      "en": "Take pictures and videos"
    },
    "description": {
      "tr": "Resim ve video çek Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Take pictures and videos on your computer, tablet, or phone."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Snapshot",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/snapshot",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Camera uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Snapshot",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Snapshot",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Camera from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Snapshot",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Snapshot",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
