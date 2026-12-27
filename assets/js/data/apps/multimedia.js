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
  }
]);
