window.LP.data.addApps([
  {
    "id": "hyprland",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "Hyprland",
    "icon": "hyprland",
    "license": "BSD-3-Clause",
    "url": "https://hyprland.org/",
    "tags": [
      "Wayland",
      "Tiling",
      "Animations"
    ],
    "summary": {
      "tr": "Akıcı animasyonlar ve canlı yapılandırma sunan dinamik döşemeli Wayland pencere yöneticisi.",
      "en": "Dynamic tiling Wayland compositor known for fluid animations and flexible configuration."
    },
    "description": {
      "tr": "Hyprland, modern Wayland protokolü üzerine kurulu, pencereleri otomatik döşeyen, akıcı geçiş efektleri ve eklenti desteği sunan popüler bir masaüstü kompozitörüdür.",
      "en": "Hyprland is a modern wlroots/Aquamarine Wayland compositor offering smooth animations, dynamic window tiling, and instant config reloads."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Pardus/Debian kararlı deposunda yoktur; kaynak koddan derlenir:\n# https://wiki.hyprland.org/Getting-Started/Installation/",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# Resmi PPA veya kaynak koddan derleme:\n# https://wiki.hyprland.org/Getting-Started/Installation/",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install hyprland",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.hyprland.org/",
    "usage": {
      "tr": {
        "steps": [
          "Giriş ekranından (SDDM/GDM) oturum türü olarak Hyprland'i seçin.",
          "`~/.config/hypr/hyprland.conf` dosyasından monitör, klavye ve animasyonları ayarlayın.",
          "Varsayılan `Super + Q` ile terminal açın ve `Super + M` ile oturumdan çıkın."
        ],
        "tips": [
          {
            "cmd": "Super + Q",
            "desc": "Varsayılan uçbirim öykünücüsünü (Kitty) başlatır"
          },
          {
            "cmd": "Super + C",
            "desc": "Odaklanılan aktif pencereyi kapatır"
          },
          {
            "cmd": "Super + 1..9",
            "desc": "Sanal çalışma alanları arasında geçiş yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Select Hyprland as your session on the display manager login screen.",
          "Configure monitors, input, and animations in `~/.config/hypr/hyprland.conf`.",
          "Press `Super + Q` to open a terminal and `Super + M` to exit."
        ],
        "tips": [
          {
            "cmd": "Super + Q",
            "desc": "Launch the configured terminal emulator"
          },
          {
            "cmd": "Super + C",
            "desc": "Close the currently focused window"
          },
          {
            "cmd": "Super + 1..9",
            "desc": "Switch between workspaces 1 through 9"
          }
        ]
      }
    }
  },
  {
    "id": "i3",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "i3",
    "icon": "i3",
    "license": "BSD-3-Clause",
    "url": "https://i3wm.org/",
    "tags": [
      "X11",
      "Tiling",
      "Keyboard"
    ],
    "summary": {
      "tr": "Kararlılığı ve sade metin yapılandırmasıyla bilinen klavye odaklı X11 pencere yöneticisi.",
      "en": "Lightweight, keyboard-driven X11 tiling window manager praised for stability and plain-text config."
    },
    "description": {
      "tr": "i3, ekran alanını boşluk bırakmadan pencerelere bölen, fareye ihtiyaç duymadan çalışma alanları arasında hızla geçiş yapmanızı sağlayan klasik bir döşemeli pencere yöneticisidir.",
      "en": "i3 arranges X11 windows in clean non-overlapping tiles, driven entirely by intuitive keyboard shortcuts and a readable configuration file."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install i3",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install i3",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://i3wm.org/docs/userguide.html",
    "usage": {
      "tr": {
        "steps": [
          "Oturum açma ekranında i3'ü seçin ve ilk açılışta `Super` (Mod4) tuşunu belirleyin.",
          "`~/.config/i3/config` dosyasından kısayolları ve başlangıç uygulamalarını düzenleyin.",
          "Değişiklikleri uygulamak için `Super + Shift + R` ile i3'ü yeniden yükleyin."
        ],
        "tips": [
          {
            "cmd": "Super + Return",
            "desc": "Yeni bir uçbirim penceresi açar"
          },
          {
            "cmd": "Super + D",
            "desc": "Uygulama başlatıcı menüsünü (dmenu/rofi) açar"
          },
          {
            "cmd": "Super + Shift + Q",
            "desc": "Odaklı pencereyi kapatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Log into an i3 session and choose `Super` (Win key) in the first-run wizard.",
          "Customize keybindings and autostart apps in `~/.config/i3/config`.",
          "Press `Super + Shift + R` to reload i3 in place after edits."
        ],
        "tips": [
          {
            "cmd": "Super + Return",
            "desc": "Open a new terminal window"
          },
          {
            "cmd": "Super + D",
            "desc": "Launch the application menu (dmenu/rofi)"
          },
          {
            "cmd": "Super + Shift + Q",
            "desc": "Close the active window"
          }
        ]
      }
    }
  },
  {
    "id": "picom",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "picom",
    "license": "MPL-2.0",
    "url": "https://github.com/yshui/picom",
    "tags": [
      "X11",
      "Compositor",
      "Blur"
    ],
    "summary": {
      "tr": "X11 ortamlarına gölge, saydamlık, yumuşak geçiş ve arka plan bulanıklığı ekleyen kompozitör.",
      "en": "Standalone X11 compositor providing shadows, transparency, fading, and background blur."
    },
    "description": {
      "tr": "picom, i3 veya bspwm gibi hafif X11 pencere yöneticilerinde ekran yırtılmasını (tearing) önler ve pencerelere modern görsel derinlik kazandırır.",
      "en": "picom eliminates screen tearing and adds customizable window shadows, opacity, and background blur to lightweight X11 window managers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install picom",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install picom",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://picom.app/",
    "usage": {
      "tr": {
        "steps": [
          "Örnek yapılandırmayı `~/.config/picom/picom.conf` içine kopyalayın.",
          "i3 veya bspwm başlangıç dosyanıza `picom -b` satırını ekleyin.",
          "VSync, pencere gölgeleri ve bulanıklık (blur) ayarlarını düzenleyin."
        ],
        "tips": [
          {
            "cmd": "picom -b",
            "desc": "Kompozitörü arka plan servisi (daemon) olarak başlatır"
          },
          {
            "cmd": "picom --config ~/.config/picom/picom.conf",
            "desc": "Özel yapılandırma dosyasıyla çalıştırır"
          },
          {
            "cmd": "killall picom && picom -b",
            "desc": "Ayar değişikliği sonrası picom'u yeniden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Create `~/.config/picom/picom.conf` from the default sample config.",
          "Add `picom -b` to your X11 window manager autostart script.",
          "Tune VSync, shadows, fading, and background blur in the config."
        ],
        "tips": [
          {
            "cmd": "picom -b",
            "desc": "Start picom in the background as a daemon"
          },
          {
            "cmd": "picom --config ~/.config/picom/picom.conf",
            "desc": "Run with a custom config file"
          },
          {
            "cmd": "killall picom && picom -b",
            "desc": "Restart picom after editing configuration"
          }
        ]
      }
    }
  },
  {
    "id": "sway",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "Sway",
    "icon": "sway",
    "license": "MIT",
    "url": "https://swaywm.org/",
    "tags": [
      "Wayland",
      "i3-compatible",
      "Tiling"
    ],
    "summary": {
      "tr": "Mevcut i3 yapılandırmalarıyla uyumlu çalışan kararlı Wayland döşemeli pencere yöneticisi.",
      "en": "Drop-in Wayland tiling compositor compatible with existing i3 configurations and workflows."
    },
    "description": {
      "tr": "Sway, i3 pencere yöneticisinin sade ve klavye merkezli iş akışını doğrudan modern Wayland görüntü sunucusuna taşır.",
      "en": "Sway brings the minimal, keyboard-driven workflow of i3 to Wayland while supporting existing i3 configuration files."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install sway",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install sway",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/swaywm/sway/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Varsayılan `/etc/sway/config` dosyasını `~/.config/sway/config` konumuna kopyalayın.",
          "Giriş ekranından Sway oturumunu başlatın.",
          "Mevcut i3 kısayollarınızın tamamını Wayland üzerinde aynı şekilde kullanın."
        ],
        "tips": [
          {
            "cmd": "Super + Return",
            "desc": "Varsayılan Wayland terminalini açar"
          },
          {
            "cmd": "Super + Shift + C",
            "desc": "Sway yapılandırma dosyasını yeniden yükler"
          },
          {
            "cmd": "Super + Shift + E",
            "desc": "Sway oturumundan çıkış onayını gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Copy `/etc/sway/config` to `~/.config/sway/config` to customize.",
          "Select the Sway session at your login manager.",
          "Use familiar i3 keybindings natively on Wayland."
        ],
        "tips": [
          {
            "cmd": "Super + Return",
            "desc": "Open a new terminal window"
          },
          {
            "cmd": "Super + Shift + C",
            "desc": "Reload Sway configuration"
          },
          {
            "cmd": "Super + Shift + E",
            "desc": "Prompt to exit the Sway session"
          }
        ]
      }
    }
  },
  {
    "id": "polybar",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Polybar",
    "license": "MIT",
    "url": "https://polybar.github.io/",
    "tags": [
      "X11",
      "Status Bar",
      "Modular"
    ],
    "summary": {
      "tr": "Sade X11 masaüstü ortamları için hızlı ve modüler durum çubuğu oluşturucu.",
      "en": "Fast, modular status bar creator designed for clean X11 desktop environments."
    },
    "description": {
      "tr": "Polybar, i3 ve diğer X11 pencere yöneticileri için sistem tepsisi, müzik kontrolü, CPU ve ağ göstergeleri içeren şık paneller oluşturur.",
      "en": "Polybar lets X11 users build clean, lightweight panels with built-in workspace, tray, audio, and system modules."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install polybar",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install polybar",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/polybar/polybar/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Örnek `/etc/polybar/config.ini` dosyasını `~/.config/polybar/` içine kopyalayın.",
          "Bir `launch.sh` betiği yazarak i3 veya bspwm açılışında Polybar'ı başlatın.",
          "Modül listesini (`modules-left`, `modules-right`) ihtiyacınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "polybar example",
            "desc": "Yapılandırmadaki 'example' adlı çubuğu başlatır"
          },
          {
            "cmd": "polybar -l info example",
            "desc": "Hata ayıklama için ayrıntılı günlük çıktısı verir"
          },
          {
            "cmd": "polybar-msg cmd restart",
            "desc": "Çalışan Polybar örneğini yeniden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Copy `/etc/polybar/config.ini` to `~/.config/polybar/config.ini`.",
          "Launch Polybar from a startup script in your X11 window manager.",
          "Customize `modules-left`, `modules-center`, and `modules-right`."
        ],
        "tips": [
          {
            "cmd": "polybar example",
            "desc": "Launch the bar named 'example' from config.ini"
          },
          {
            "cmd": "polybar -l info example",
            "desc": "Run Polybar with verbose info logging"
          },
          {
            "cmd": "polybar-msg cmd restart",
            "desc": "Restart running Polybar instances"
          }
        ]
      }
    }
  },
  {
    "id": "rofi",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Rofi",
    "license": "MIT",
    "url": "https://github.com/davatorium/rofi",
    "tags": [
      "Launcher",
      "Switcher",
      "Menu"
    ],
    "summary": {
      "tr": "Zengin tema desteğine sahip hızlı uygulama başlatıcı, pencere değiştirici ve betik menüsü.",
      "en": "Versatile application launcher, window switcher, and scriptable menu with rich theming."
    },
    "description": {
      "tr": "Rofi, klavye kısayoluyla uygulamaları başlatmak, açık pencereler arasında geçiş yapmak veya özel kabuk betikleri için etkileşimli menüler oluşturmak için kullanılır.",
      "en": "Rofi acts as a keyboard-driven app launcher, SSH session picker, window switcher, and dmenu replacement with full CSS-like theming."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rofi",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install rofi",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://davatorium.github.io/rofi/",
    "usage": {
      "tr": {
        "steps": [
          "Pencere yöneticinizin kısayol ayarına `rofi -show drun` komutunu bağlayın.",
          "Kısayola basıp uygulama adını yazarak programları hızla başlatın.",
          "Hazır temalardan birini seçmek için `rofi-theme-selector` aracını çalıştırın."
        ],
        "tips": [
          {
            "cmd": "rofi -show drun",
            "desc": "Masaüstü uygulama başlatıcı modunu açar"
          },
          {
            "cmd": "rofi -show window",
            "desc": "Açık pencereler arasında hızlı geçiş menüsü açar"
          },
          {
            "cmd": "rofi-theme-selector",
            "desc": "Yerleşik Rofi temalarını önizleyip seçmenizi sağlar"
          }
        ]
      },
      "en": {
        "steps": [
          "Bind `rofi -show drun` to a global hotkey in your window manager.",
          "Press the hotkey and type any app name to launch it immediately.",
          "Run `rofi-theme-selector` to preview and apply built-in themes."
        ],
        "tips": [
          {
            "cmd": "rofi -show drun",
            "desc": "Open the desktop application launcher"
          },
          {
            "cmd": "rofi -show window",
            "desc": "Switch between open windows across workspaces"
          },
          {
            "cmd": "rofi-theme-selector",
            "desc": "Preview and apply built-in Rofi themes"
          }
        ]
      }
    }
  },
  {
    "id": "waybar",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Waybar",
    "license": "MIT",
    "url": "https://github.com/Alexays/Waybar",
    "tags": [
      "Wayland",
      "CSS",
      "Status Bar"
    ],
    "summary": {
      "tr": "Hyprland ve Sway için CSS ile tamamen özelleştirilebilen modern Wayland durum çubuğu.",
      "en": "Highly customizable CSS-styled status bar built for Hyprland, Sway, and wlroots compositors."
    },
    "description": {
      "tr": "Waybar; çalışma alanları, ses seviyesi, pil, ağ ve sistem bilgilerini modüler JSON ve CSS dosyalarıyla dilediğiniz gibi tasarlamanızı sağlar.",
      "en": "Waybar renders workspaces, audio, battery, and network modules on Wayland, styled with standard CSS."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install waybar",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install waybar",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/Alexays/Waybar/wiki",
    "usage": {
      "tr": {
        "steps": [
          "`~/.config/waybar/config.jsonc` ve `style.css` dosyalarını oluşturun.",
          "Hyprland veya Sway başlangıç ayarınıza `exec-once = waybar` ekleyin.",
          "CSS dosyasını düzenleyerek renkleri ve modül boşluklarını kişiselleştirin."
        ],
        "tips": [
          {
            "cmd": "waybar",
            "desc": "Durum çubuğunu mevcut yapılandırmayla başlatır"
          },
          {
            "cmd": "killall -SIGUSR2 waybar",
            "desc": "Çalışan Waybar'ı yeniden yükler"
          },
          {
            "cmd": "GTK_DEBUG=interactive waybar",
            "desc": "CSS stillerini canlı incelemek için GTK Inspector açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Create `~/.config/waybar/config.jsonc` and `style.css`.",
          "Add `exec-once = waybar` to your Hyprland or Sway autostart.",
          "Customize module layout and colors using standard CSS."
        ],
        "tips": [
          {
            "cmd": "waybar",
            "desc": "Launch Waybar with your user configuration"
          },
          {
            "cmd": "killall -SIGUSR2 waybar",
            "desc": "Reload Waybar configuration in place"
          },
          {
            "cmd": "GTK_DEBUG=interactive waybar",
            "desc": "Open GTK Inspector to debug Waybar CSS"
          }
        ]
      }
    }
  },
  {
    "id": "catppuccin",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "Catppuccin",
    "license": "MIT",
    "url": "https://catppuccin.com/",
    "tags": [
      "Color Palette",
      "Theme",
      "Community"
    ],
    "summary": {
      "tr": "Yüzlerce Linux uygulaması, editör ve araç için uyarlanmış tutarlı renk paleti.",
      "en": "Consistent community color palette ported across hundreds of Linux apps and editors."
    },
    "description": {
      "tr": "Catppuccin; Latte, Frappé, Macchiato ve Mocha olmak üzere dört dengeli renk temasıyla terminalden kod editörüne kadar tüm masaüstünüzde görsel bütünlük sağlar.",
      "en": "Catppuccin offers four soothing palettes (Latte, Frappé, Macchiato, Mocha) ported to terminals, window managers, browsers, and code editors."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "# Uygulama bazlı tema dosyaları:\n# https://catppuccin.com/ports",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "# Uygulama bazlı tema dosyaları:\n# https://catppuccin.com/ports",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://catppuccin.com/ports",
    "usage": {
      "tr": {
        "steps": [
          "catppuccin.com/ports sayfasından kullandığınız uygulamayı (örn. Alacritty, Neovim) seçin.",
          "Latte (açık) veya Frappé/Macchiato/Mocha (koyu) paletlerinden birini seçin.",
          "Verilen renk yapılandırma dosyasını ilgili uygulamanın ayar klasörüne kopyalayın."
        ],
        "tips": [
          {
            "cmd": "Mocha",
            "desc": "En koyu ve yüksek kontrastlı varsayılan karanlık palet"
          },
          {
            "cmd": "Latte",
            "desc": "Gündüz kullanımı için sıcak ve okunaklı açık tema paleti"
          },
          {
            "cmd": "catppuccin.com/ports",
            "desc": "300'den fazla uygulama için resmi tema dosyaları"
          }
        ]
      },
      "en": {
        "steps": [
          "Visit catppuccin.com/ports and select your target app (e.g., Alacritty, Neovim).",
          "Pick one of the four flavors: Latte (light), Frappé, Macchiato, or Mocha (dark).",
          "Drop the provided theme snippet or file into the app's config directory."
        ],
        "tips": [
          {
            "cmd": "Mocha",
            "desc": "The deepest, highest-contrast dark flavor"
          },
          {
            "cmd": "Latte",
            "desc": "Warm, readable light flavor for daytime use"
          },
          {
            "cmd": "catppuccin.com/ports",
            "desc": "Official ports for 300+ Linux apps and editors"
          }
        ]
      }
    }
  },
  {
    "id": "nitrogen",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "Nitrogen",
    "license": "GPL-2.0",
    "url": "https://github.com/l3ib/nitrogen",
    "tags": [
      "Wallpaper",
      "X11",
      "Lightweight"
    ],
    "summary": {
      "tr": "Hafif X11 masaüstleri ve pencere yöneticileri için hızlı duvar kağıdı seçici.",
      "en": "Fast, lightweight wallpaper browser and setter for X11 window managers."
    },
    "description": {
      "tr": "Nitrogen, çoklu monitör desteğiyle klasörlerdeki duvar kağıtlarını önizlemenizi ve tek satırlık komutla oturum açılışında geri yüklemenizi sağlar.",
      "en": "Nitrogen provides a simple graphical browser for setting and restoring wallpapers across multiple monitors on X11."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nitrogen",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nitrogen",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "usage": {
      "tr": {
        "steps": [
          "`nitrogen` komutunu çalıştırıp Preferences üzerinden duvar kağıdı klasörünüzü ekleyin.",
          "Beğendiğiniz görseli ve ölçekleme modunu (Zoomed Fill) seçip Apply'a basın.",
          "Açılışta duvar kağıdının geri gelmesi için WM ayarınıza `nitrogen --restore &` ekleyin."
        ],
        "tips": [
          {
            "cmd": "Preferences > Add",
            "desc": "Duvar kağıtlarınızın bulunduğu klasörü tarama listesine ekler"
          },
          {
            "cmd": "Zoomed Fill",
            "desc": "Görseli kırpmadan tüm ekranı dolduracak şekilde ölçekler"
          },
          {
            "cmd": "nitrogen --restore &",
            "desc": "Oturum açılışında son duvar kağıdını otomatik yükler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch `nitrogen` and add your wallpapers folder in Preferences.",
          "Pick an image, choose a scaling mode (e.g. Zoomed Fill), and click Apply.",
          "Add `nitrogen --restore &` to your WM autostart to restore it on login."
        ],
        "tips": [
          {
            "cmd": "Preferences > Add",
            "desc": "Add your wallpaper directory to scan for images"
          },
          {
            "cmd": "Zoomed Fill",
            "desc": "Scales the wallpaper to fill the screen cleanly"
          },
          {
            "cmd": "nitrogen --restore &",
            "desc": "Restore your last wallpaper automatically on startup"
          }
        ]
      }
    }
  },
  {
    "id": "papirus-icon-theme",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "Papirus Icon Theme",
    "license": "GPL-3.0",
    "url": "https://github.com/PapirusDevelopmentTeam/papirus-icon-theme",
    "tags": [
      "Icons",
      "SVG",
      "GTK/KDE"
    ],
    "summary": {
      "tr": "Geniş uygulama kapsamına sahip, keskin ve tutarlı SVG masaüstü simge seti.",
      "en": "Clean, crisp SVG icon set for Linux desktops with extensive application coverage."
    },
    "description": {
      "tr": "Papirus, XFCE, GNOME, KDE Plasma ve pencere yöneticileriyle uyumlu binlerce uygulama ve klasör simgesini tek bir modern görsel dilde birleştirir.",
      "en": "Papirus delivers thousands of crisp vector icons for Linux desktop environments, supporting both light and dark panel variants."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install papirus-icon-theme",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install papirus-icon-theme",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "usage": {
      "tr": {
        "steps": [
          "Paketi kurduktan sonra masaüstü ortamınızın Görünüm (Appearance) ayarlarını açın.",
          "Simgeler (Icons) sekmesinden Papirus, Papirus-Dark veya Papirus-Light seçin.",
          "Gerekirse klasör renklerini özelleştirmek için `papirus-folders` aracını kullanın."
        ],
        "tips": [
          {
            "cmd": "Görünüm Ayarları",
            "desc": "XFCE/GNOME/KDE ayarlarından 'Papirus-Dark' temasını seçin"
          },
          {
            "cmd": "nwg-look / lxappearance",
            "desc": "Pencere yöneticilerinde GTK simge temasını uygular"
          },
          {
            "cmd": "Papirus-Light",
            "desc": "Açık renkli paneller için yüksek kontrastlı simge varyantı"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing, open your desktop environment's Appearance settings.",
          "Choose Papirus, Papirus-Dark, or Papirus-Light under Icons.",
          "Use `nwg-look` or `lxappearance` if running a standalone window manager."
        ],
        "tips": [
          {
            "cmd": "Appearance Settings",
            "desc": "Select 'Papirus-Dark' for dark desktop themes"
          },
          {
            "cmd": "nwg-look / lxappearance",
            "desc": "Apply the icon theme in standalone WMs"
          },
          {
            "cmd": "Papirus-Light",
            "desc": "High-contrast variant tailored for light panels"
          }
        ]
      }
    }
  },
  {
    "id": "gnome",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "GNOME",
    "icon": "gnome",
    "license": "GPL-2.0",
    "url": "https://www.gnome.org/",
    "tags": [
      "GTK",
      "Wayland",
      "Masaüstü ortamı"
    ],
    "summary": {
      "tr": "GTK tabanlı, sade ve klavye odaklı GNOME masaüstü ortamı.",
      "en": "The GTK-based GNOME desktop environment, known for its focused and keyboard-friendly workflow."
    },
    "description": {
      "tr": "GNOME, çalışma alanları ve etkinlikler görünümüyle sade bir masaüstü deneyimi sunar. Wayland oturumu, sistem ayarları ve erişilebilirlik araçlarıyla birlikte gelir; birçok Linux dağıtımının varsayılan masaüstüdür.",
      "en": "GNOME offers a clean desktop centred on activities and workspaces. It ships with a Wayland session, system settings, and accessibility tools, and is the default desktop on many Linux distributions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnome",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "sudo apt install ubuntu-desktop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf group install \"Fedora Workstation\"",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/",
    "usage": {
      "tr": {
        "steps": [
          "Paketi kurun ve oturumu kapatıp açın.",
          "Giriş ekranındaki dişli menüsünden GNOME oturumunu seçin.",
          "Ayarlar uygulamasından ekran, ağ ve görünüm tercihlerini düzenleyin.",
          "Etkinlikler görünümünden çalışma alanları ve pencereler arasında geçin."
        ],
        "tips": [
          {
            "cmd": "Super",
            "desc": "Etkinlikler görünümünü açar"
          },
          {
            "cmd": "Alt + F2",
            "desc": "Komut çalıştırma penceresini açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package and log out and back in.",
          "Pick the GNOME session from the gear menu on the login screen.",
          "Adjust display, network, and appearance preferences in Settings.",
          "Use the Activities overview to switch workspaces and windows."
        ],
        "tips": [
          {
            "cmd": "Super",
            "desc": "Open the Activities overview"
          },
          {
            "cmd": "Alt + F2",
            "desc": "Open the run-a-command dialog"
          }
        ]
      }
    }
  },
  {
    "id": "kde-plasma",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "KDE Plasma",
    "icon": "kde",
    "license": "GPL-2.0",
    "url": "https://kde.org/plasma-desktop/",
    "tags": [
      "Qt",
      "Wayland",
      "Masaüstü ortamı"
    ],
    "summary": {
      "tr": "Yüksek düzeyde özelleştirilebilen, Qt tabanlı KDE Plasma masaüstü.",
      "en": "The highly customisable Qt-based KDE Plasma desktop."
    },
    "description": {
      "tr": "KDE Plasma; panelleri, bileşenleri ve klavye kısayolları geniş ölçüde değiştirilebilen bir masaüstü ortamıdır. KWin pencere yöneticisi, Wayland oturumu ve KDE uygulama ailesiyle birlikte gelir.",
      "en": "KDE Plasma is a desktop environment whose panels, widgets, and keyboard shortcuts can be reshaped extensively. It includes the KWin window manager, a Wayland session, and the KDE application family."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kde-plasma-desktop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf group install \"KDE Plasma Workspaces\"",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/stable5/en/plasma-desktop/",
    "usage": {
      "tr": {
        "steps": [
          "Paketi kurun ve oturumu kapatıp açın.",
          "Giriş ekranında Plasma oturumunu seçin.",
          "Sistem Ayarları'ndan masaüstü davranışını ve temaları düzenleyin.",
          "Panelleri düzenlemek için boş alana sağ tıklayıp düzenleme moduna geçin."
        ],
        "tips": [
          {
            "cmd": "Alt + Space",
            "desc": "KRunner arama ve komut penceresini açar"
          },
          {
            "cmd": "Meta",
            "desc": "Uygulama başlatıcıyı açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package and log out and back in.",
          "Select the Plasma session on the login screen.",
          "Configure desktop behaviour and themes in System Settings.",
          "Right-click an empty area and enter edit mode to adjust panels."
        ],
        "tips": [
          {
            "cmd": "Alt + Space",
            "desc": "Open the KRunner search and command window"
          },
          {
            "cmd": "Meta",
            "desc": "Open the application launcher"
          }
        ]
      }
    }
  },
  {
    "id": "xfce",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "Xfce",
    "icon": "xfce",
    "license": "GPL-2.0",
    "url": "https://xfce.org/",
    "tags": [
      "GTK",
      "Hafif",
      "Masaüstü ortamı"
    ],
    "summary": {
      "tr": "Eski donanımda da akıcı çalışan, geleneksel ve hafif Xfce masaüstü.",
      "en": "The traditional, lightweight Xfce desktop that stays responsive on modest hardware."
    },
    "description": {
      "tr": "Xfce; panel, dosya yöneticisi ve pencere yöneticisinden oluşan hafif bir masaüstü ortamıdır. Düşük kaynak tüketimi ve tanıdık yerleşimiyle Pardus'un da varsayılan masaüstü seçenekleri arasında yer alır.",
      "en": "Xfce is a lightweight desktop built around a panel, file manager, and window manager. Its low resource use and familiar layout make it a common default choice, including on Pardus."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install xfce4",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "sudo apt install xubuntu-desktop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf group install \"Xfce Desktop\"",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.xfce.org/",
    "usage": {
      "tr": {
        "steps": [
          "Paketi kurun ve oturumunuzu yeniden başlatın.",
          "Giriş ekranından Xfce oturumunu seçin.",
          "Panelin boş alanına sağ tıklayarak yeni başlatıcılar ekleyin.",
          "Görünüm ve pencere yöneticisi ayarlarını Ayarlar menüsünden düzenleyin."
        ],
        "tips": [
          {
            "cmd": "xfce4-appfinder",
            "desc": "Uygulama bulucuyu açar"
          },
          {
            "cmd": "xfce4-settings-manager",
            "desc": "Tüm masaüstü ayarlarını açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package and restart your session.",
          "Select the Xfce session on the login screen.",
          "Right-click an empty area of the panel to add launchers.",
          "Adjust appearance and window manager settings from the Settings menu."
        ],
        "tips": [
          {
            "cmd": "xfce4-appfinder",
            "desc": "Open the application finder"
          },
          {
            "cmd": "xfce4-settings-manager",
            "desc": "Open all desktop settings"
          }
        ]
      }
    }
  },
  {
    "id": "dunst",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Dunst",
    "license": "BSD-3-Clause",
    "url": "https://dunst-project.org/",
    "tags": [
      "Bildirim",
      "Hafif",
      "X11"
    ],
    "summary": {
      "tr": "Hafif masaüstlerinde sistem bildirimlerini gösteren küçük ve yapılandırılabilir servis.",
      "en": "A small, configurable notification daemon for lightweight desktops."
    },
    "description": {
      "tr": "Dunst, masaüstü ortamının bildirim servisini devralan hafif bir arka plan aracıdır. Bildirimlerin konumunu, süresini, yazı tipini ve eylemlerini tek bir yapılandırma dosyasından denetler; döşemeli pencere yöneticileriyle sık kullanılır.",
      "en": "Dunst is a lightweight daemon that handles desktop notifications. It controls position, timeout, fonts, and actions from a single configuration file and is commonly paired with tiling window managers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install dunst",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install dunst",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://dunst-project.org/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Paketi kurun ve oturum başlangıcında dunst servisini başlatın.",
          "Tercihlerinizi ~/.config/dunst/dunstrc dosyasına yazın.",
          "Değişikliklerden sonra servisi yeniden başlatın."
        ],
        "tips": [
          {
            "cmd": "dunstctl history",
            "desc": "Son bildirim geçmişini listeler"
          },
          {
            "cmd": "notify-send \"Başlık\" \"Mesaj\"",
            "desc": "Test bildirimi gönderir"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package and start the dunst service at session login.",
          "Write your preferences to ~/.config/dunst/dunstrc.",
          "Restart the service after changing the configuration."
        ],
        "tips": [
          {
            "cmd": "dunstctl history",
            "desc": "List recent notification history"
          },
          {
            "cmd": "notify-send \"Title\" \"Message\"",
            "desc": "Send a test notification"
          }
        ]
      }
    }
  },
  {
    "id": "awesome",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "Awesome WM",
    "license": "GPL-2.0",
    "url": "https://awesomewm.org/",
    "tags": [
      "Pencere yöneticisi",
      "Lua",
      "Döşeme"
    ],
    "summary": {
      "tr": "Lua ile yapılandırılabilen, etiket tabanlı ve çok hafif döşeme pencereleri sunan pencere yöneticisi.",
      "en": "A highly configurable tiling window manager configured in Lua with tag-based workspaces."
    },
    "description": {
      "tr": "Awesome, klavye odaklı çalışanlara yönelik bir X11 pencere yöneticisidir. Lua yapılandırması sayesinde düzenleri, kısayolları ve widget'ları programlayabilirsiniz; düşük kaynak kullanımıyla eski makineleri canlandırır.",
      "en": "Awesome is an X11 window manager aimed at keyboard-driven users. Its Lua configuration lets you program layouts, shortcuts, and widgets, while its tiny footprint revives older machines."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install awesome",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install awesome",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://awesomewm.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `awesome` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "awesome",
            "desc": "Awesome WM uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `awesome` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "awesome",
            "desc": "Launch Awesome WM from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "bspwm",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "bspwm",
    "license": "BSD-2-Clause",
    "url": "https://github.com/baskerville/bspwm",
    "tags": [
      "Pencere yöneticisi",
      "İkili ağaç",
      "X11"
    ],
    "summary": {
      "tr": "Pencereleri ikili ağaç yapısında döşeyen minimal ve betiklenebilir pencere yöneticisi.",
      "en": "A minimal, scriptable tiling window manager that arranges windows as nodes in a binary tree."
    },
    "description": {
      "tr": "bspwm tek başına yalnızca pencere yönetimi yapar; durum bilgisini bspc komutuyla dış araçlara raporlar ve klavye kısayolları sayesinde neredeyse tamamen kısayollarla kontrol edilir. Genellikle sxhkd ve polybar ile birlikte kullanılır.",
      "en": "bspwm handles only window management, reports state to external tools via bspc, and is driven almost entirely through keyboard shortcuts. It is often paired with sxhkd and polybar."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install bspwm",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install bspwm",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/baskerville/bspwm",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `bspwm` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "bspwm",
            "desc": "bspwm uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `bspwm` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "bspwm",
            "desc": "Launch bspwm from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "openbox",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "Openbox",
    "license": "GPL-2.0",
    "url": "http://openbox.org/",
    "tags": [
      "Pencere yöneticisi",
      "X11",
      "Sağ tık menüsü"
    ],
    "summary": {
      "tr": "Sağ tık kök menüsü, düşük kaynak kullanımı ve sade stiliyle bilinen klasik X11 pencere yöneticisi.",
      "en": "A classic lightweight X11 window manager known for its right-click root menu and clean, minimal style."
    },
    "description": {
      "tr": "Openbox pencere çerçeveleri, sanal masaüstleri ve yapılandırılabilir sağ tık menüsü sunar. LXDe ve benzeri hafif masaüstlerinin temelidir; pencere dekorasyonu olmayan uygulamalarla bile uyumludur.",
      "en": "Openbox provides window decorations, virtual desktops, and a configurable right-click menu. It underpins lightweight desktops like LXDE and works well with undecorated apps."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openbox",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install openbox",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "http://openbox.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `openbox` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "openbox",
            "desc": "Openbox uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `openbox` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "openbox",
            "desc": "Launch Openbox from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "labwc",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "labwc",
    "license": "GPL-2.0",
    "url": "https://labwc.github.io/",
    "tags": [
      "Wayland",
      "Pencere yöneticisi",
      "Openbox"
    ],
    "summary": {
      "tr": "Openbox'tan esinlenen, Wayland üzerinde çalışan hafif ve yığın tabanlı pencere yöneticisi.",
      "en": "A lightweight, stacking Wayland compositor inspired by Openbox."
    },
    "description": {
      "tr": "labwc, Wayland için Openbox benzeri sade bir pencere yöneticisi sunar; XML tabanlı yapılandırma, tema desteği ve wlroots tabanlı sağlam bir altyapıya sahiptir. Düşük kaynaklı sistemlerde modern Wayland deneyimi için tercih edilir.",
      "en": "labwc brings an Openbox-like window manager to Wayland with XML-based configuration, theme support, and a solid wlroots foundation. It is a great fit for modern Wayland desktops on low-resource machines."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install labwc",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install labwc",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://labwc.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `labwc` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "labwc",
            "desc": "labwc uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `labwc` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "labwc",
            "desc": "Launch labwc from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "cinnamon",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "Cinnamon",
    "license": "GPL-2.0",
    "url": "https://projects.linuxmint.com/cinnamon/",
    "tags": [
      "Masaüstü",
      "Linux Mint",
      "GTK"
    ],
    "summary": {
      "tr": "Linux Mint'in geleneksel masaüstü düzeni ile modern efektleri birleştiren masaüstü ortamı.",
      "en": "A desktop environment from Linux Mint that blends a traditional layout with modern effects."
    },
    "description": {
      "tr": "Cinnamon, alt panel, başlat menüsü ve masaüstü simgeleri gibi alışılmış bir düzen sunar; kendi ayar merkezi, applet'leri ve temalarıyla kolayca kişiselleştirilir. Windows'tan geçen kullanıcılar için öğrenmesi kolaydır.",
      "en": "Cinnamon offers a familiar layout with a bottom panel, start menu, and desktop icons, plus its own settings hub, applets, and themes for easy customisation. It is easy to learn for users coming from Windows."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cinnamon-desktop-environment",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install cinnamon-desktop-environment",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://projects.linuxmint.com/cinnamon/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `cinnamon-session` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cinnamon-session",
            "desc": "Cinnamon uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `cinnamon-session` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "cinnamon-session",
            "desc": "Launch Cinnamon from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "mate",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "MATE",
    "license": "GPL-2.0",
    "url": "https://mate-desktop.org/",
    "tags": [
      "Masaüstü",
      "GNOME 2",
      "Hafif"
    ],
    "summary": {
      "tr": "GNOME 2 geleneğini sürdüren, sağlam ve kaynak dostu masaüstü ortamı.",
      "en": "A sturdy, resource-friendly desktop that continues the GNOME 2 tradition."
    },
    "description": {
      "tr": "MATE, klasik GNOME 2 deneyimini modern araçlarla sürdürür. Panel, Caja dosya yöneticisi ve kendi uygulama setiyle düşük donanımlı bilgisayarlarda akıcı bir masaüstü sağlar.",
      "en": "MATE carries the classic GNOME 2 experience forward with modern tooling. Its panel, Caja file manager, and app suite provide a responsive desktop on modest hardware."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mate-desktop-environment",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mate-desktop-environment",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mate-desktop.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mate-session` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mate-session",
            "desc": "MATE uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mate-session` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mate-session",
            "desc": "Launch MATE from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "lxqt",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "LXQt",
    "license": "LGPL-2.1",
    "url": "https://lxqt-project.org/",
    "tags": [
      "Masaüstü",
      "Qt",
      "Hafif"
    ],
    "summary": {
      "tr": "Qt kütüphaneleriyle geliştirilen hafif ve modüler masaüstü ortamı.",
      "en": "A lightweight and modular desktop environment built with the Qt toolkit."
    },
    "description": {
      "tr": "LXQt, LXDE'nin Qt tabanlı devamı niteliğindedir; Openbox veya KWin pencere yöneticileriyle çalışabilir. Panel eklentileri, PCManFM-Qt dosya yöneticisi ve düşük bellek kullanımıyla öne çıkar.",
      "en": "LXQt is the Qt-based successor to LXDE and can run with Openbox or KWin. It stands out with panel plugins, the PCManFM-Qt file manager, and low memory usage."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install lxqt",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install lxqt",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://lxqt-project.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `startlxqt` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "startlxqt",
            "desc": "LXQt uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `startlxqt` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "startlxqt",
            "desc": "Launch LXQt from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "budgie",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "Budgie",
    "license": "GPL-2.0",
    "url": "https://buddiesofbudgie.org/",
    "tags": [
      "Masaüstü",
      "GNOME",
      "Şık"
    ],
    "summary": {
      "tr": "Raven panel ve sade tasarımıyla modern görünen hafif masaüstü ortamı.",
      "en": "A modern-looking lightweight desktop built around the Raven side panel."
    },
    "description": {
      "tr": "Budgie, Ubuntu Budgie ve Solus projeleriyle bilinir. GNOME teknolojileri üzerine kurulu olsa da kendine özgü paneli, bildirim merkezi Raven ve uygulama göstergeleriyle sade bir kullanım sunar.",
      "en": "Budgie is known through Ubuntu Budgie and Solus. Built on GNOME technology, it offers a clean experience with its own panel, the Raven notification center, and app indicators."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install budgie-desktop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install budgie-desktop",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://buddiesofbudgie.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `budgie-desktop` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "budgie-desktop",
            "desc": "Budgie uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `budgie-desktop` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "budgie-desktop",
            "desc": "Launch Budgie from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "wofi",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Wofi",
    "license": "MIT",
    "url": "https://hg.sr.ht/~scoopta/wofi",
    "tags": [
      "Başlatıcı",
      "Wayland",
      "Rofi"
    ],
    "summary": {
      "tr": "Wayland için rofi benzeri uygulama başlatıcı ve komut paleti.",
      "en": "A rofi-inspired application launcher and command palette for Wayland compositors."
    },
    "description": {
      "tr": "Wofi, wlroots tabanlı Sway, Hyprland ve labwc gibi kompozitörlerde uygulama başlatmak, pencereler arasında geçmek ve menü göstermek için kullanılır. CSS benzeri teması ve modlu çalışma yapısı vardır.",
      "en": "Wofi launches applications, switches windows, and shows menus on wlroots-based compositors such as Sway, Hyprland, and labwc. It supports CSS-like theming and multiple modes."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wofi",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install wofi",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://hg.sr.ht/~scoopta/wofi",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `wofi --show drun` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "wofi --show drun",
            "desc": "Wofi uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `wofi --show drun` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "wofi --show drun",
            "desc": "Launch Wofi from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "fuzzel",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Fuzzel",
    "license": "MIT",
    "url": "https://codeberg.org/dnkl/fuzzel",
    "tags": [
      "Başlatıcı",
      "Wayland",
      "Hafif"
    ],
    "summary": {
      "tr": "Wayland için hızlı, klavye odaklı ve düşük kaynak kullanan uygulama başlatıcı.",
      "en": "A fast, keyboard-driven application launcher for Wayland with minimal resource use."
    },
    "description": {
      "tr": "Fuzzel, dmenu ve rofi'den ilham alan bir uygulama başlatıcıdır; dpi ölçekleme, simge desteği ve dmenu uyumlu mod ile gelir. foot ve wofi gibi araçların yazarlarıyla aynı ekosistemden gelir.",
      "en": "Fuzzel is a dmenu and rofi inspired launcher featuring DPI scaling, icon support, and a dmenu-compatible mode. It comes from the same ecosystem as tools like foot."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fuzzel",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fuzzel",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeberg.org/dnkl/fuzzel",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `fuzzel` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "fuzzel",
            "desc": "Fuzzel uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `fuzzel` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "fuzzel",
            "desc": "Launch Fuzzel from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "dmenu",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "dmenu",
    "license": "MIT",
    "url": "https://tools.suckless.org/dmenu/",
    "tags": [
      "Başlatıcı",
      "X11",
      "suckless"
    ],
    "summary": {
      "tr": "Metin satırlarını hızlıca filtrelemek ve seçmek için minimal X11 aracı.",
      "en": "A minimal X11 dynamic menu for filtering and selecting lines of text quickly."
    },
    "description": {
      "tr": "dmenu ekranın üstünde bir giriş satırı açar ve yazdığınız desene göre listeyi anında filtreler. Uygulama başlatıcı olarak kullanılabildiği gibi betiklerde seçim penceresi olarak da değerlendirilir.",
      "en": "dmenu opens an input bar at the top of the screen and filters a list as you type. Besides launching apps, it works as a selection dialog inside shell scripts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install dmenu",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install dmenu",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://tools.suckless.org/dmenu/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `dmenu` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "ls | dmenu",
            "desc": "Dizindeki dosyalardan birini seçmenizi sağlar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `dmenu` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "ls | dmenu",
            "desc": "Pick one of the files in a directory"
          }
        ]
      }
    }
  },
  {
    "id": "variety",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "Variety",
    "license": "GPL-3.0",
    "url": "https://peterlevi.com/variety/",
    "tags": [
      "Duvar kağıdı",
      "Slayt",
      "Özelleştirme"
    ],
    "summary": {
      "tr": "Masaüstü duvar kağıtlarını otomatik değiştiren, kaynaklardan görsel indirebilen araç.",
      "en": "Changes your desktop wallpaper automatically and can fetch images from online sources."
    },
    "description": {
      "tr": "Variety, yerel bir klasörden veya çevrimiçi kaynaklardan duvar kağıtlarını belirli aralıklarla döndürür; saat ve hava durumuna göre filtre uygulayabilir. Ayrıca LXDE, Xfce ve GNOME panellerine küçük bir widget ekleyebilir.",
      "en": "Variety rotates wallpapers from local folders or online sources on a schedule and can filter by time of day or weather. It can also add a small widget to panels in LXDE, Xfce, and GNOME."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install variety",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install variety",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://peterlevi.com/variety/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `variety` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "variety",
            "desc": "Variety uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `variety` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "variety",
            "desc": "Launch Variety from the command line"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "qtile",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "Qtile",
    "license": "MIT",
    "url": "https://qtile.org/",
    "tags": [
      "Pencere yöneticisi",
      "Python",
      "Döşeme"
    ],
    "summary": {
      "tr": "Python ile yapılandırılan, döşeme ve yüzen düzenleri destekleyen klavye odaklı pencere yöneticisi.",
      "en": "A keyboard-driven tiling window manager configured in Python that supports tiling and floating layouts."
    },
    "description": {
      "tr": "Qtile, tüm pencere yönetimi mantığını Python dosyasında tanımlamanıza izin verir. Dinamik döşeme düzenleri, çoklu monitör desteği ve widget çubuklarıyla özelleştirilebilir bir masaüstü sunar.",
      "en": "Qtile lets you define all window management logic in a Python file. It offers dynamic tiling layouts, multi-monitor support, and configurable widget bars."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qtile",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qtile",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://qtile.org/",
    "usage": {
      "tr": {
        "steps": [
          "Qtile'ı kurun ve giriş yöneticisinde oturum olarak seçin veya X oturumu içinde `qtile start` komutunu çalıştırın.",
          "Yapılandırma dosyanızı `~/.config/qtile/config.py` altında düzenleyip değişiklikleri yeniden yükleyin."
        ],
        "tips": [
          {
            "cmd": "qtile check",
            "desc": "Yapılandırma dosyasını doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Install Qtile and choose it as a session in your display manager, or run `qtile start` inside an X session.",
          "Edit your configuration at `~/.config/qtile/config.py` and reload to apply changes."
        ],
        "tips": [
          {
            "cmd": "qtile check",
            "desc": "Validates the configuration file"
          }
        ]
      }
    }
  },
  {
    "id": "xmonad",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "Xmonad",
    "license": "BSD-3-Clause",
    "url": "https://xmonad.org/",
    "tags": [
      "Pencere yöneticisi",
      "Haskell",
      "Döşeme"
    ],
    "summary": {
      "tr": "Haskell ile yazılmış, güvenilir ve minimal döşeme mantığına sahip klasik X11 pencere yöneticisi.",
      "en": "A classic X11 tiling window manager written in Haskell with reliable, minimal tiling logic."
    },
    "description": {
      "tr": "Xmonad pencereleri otomatik olarak döşer ve neredeyse tamamen klavyeyle yönetilir. Yapılandırması Haskell modülleriyle genişletilebilir; düzenler ve tuş bağları kullanıcı tarafından tanımlanır.",
      "en": "Xmonad automatically tiles windows and is managed almost entirely from the keyboard. Its configuration is extensible with Haskell modules, with layouts and key bindings defined by the user."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install xmonad",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install xmonad",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://xmonad.org/",
    "usage": {
      "tr": {
        "steps": [
          "Xmonad'ı kurun ve giriş yöneticisine kendi başlattığı oturum betiğinizi ekleyin.",
          "`~/.xmonad/xmonad.hs` dosyasında tuş bağlarını ve düzenleri özelleştirip `xmonad --recompile` ile derleyin."
        ],
        "tips": [
          {
            "cmd": "xmonad --recompile",
            "desc": "Yapılandırmayı yeniden derler"
          }
        ]
      },
      "en": {
        "steps": [
          "Install Xmonad and add your startup session to the display manager.",
          "Customise key bindings and layouts in `~/.xmonad/xmonad.hs`, then compile with `xmonad --recompile`."
        ],
        "tips": [
          {
            "cmd": "xmonad --recompile",
            "desc": "Recompiles the configuration"
          }
        ]
      }
    }
  },
  {
    "id": "dwm",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "dwm",
    "license": "MIT",
    "url": "https://dwm.suckless.org/",
    "tags": [
      "Pencere yöneticisi",
      "C",
      "Minimal"
    ],
    "summary": {
      "tr": "Kaynak kodundan yapılandırılan, son derece küçük ve hızlı dinamik döşeme pencere yöneticisi.",
      "en": "An extremely small and fast dynamic tiling window manager configured by editing its source code."
    },
    "description": {
      "tr": "dwm, suckless.org tarafından geliştirilen yaklaşık 2000 satırlık bir pencere yöneticisidir. Özelleştirmeler `config.h` dosyasında yapılır ve yeniden derlenir; bu sayede gereksiz özellikler dahil olmaz.",
      "en": "dwm is a roughly 2,000-line window manager from suckless.org. Customisations are made in `config.h` and recompiled, so no unwanted features are included."
    },
    "install": [
      {
        "label": "Kaynaktan derleme",
        "cmd": "git clone https://git.suckless.org/dwm && cd dwm && sudo make clean install",
        "hint": "source"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://dwm.suckless.org/",
    "usage": {
      "tr": {
        "steps": [
          "Bağımlılıkları kurduktan sonra depoyu klonlayın ve `config.mk` üzerinden derleme ayarlarını düzenleyin.",
          "`sudo make clean install` ile kurun ve giriş yöneticisinde oturum olarak ekleyin."
        ],
        "tips": [
          {
            "cmd": "sudo make clean install",
            "desc": "Değişiklikleri derleyip kurar"
          }
        ]
      },
      "en": {
        "steps": [
          "Install dependencies, clone the repository, and adjust build settings in `config.mk`.",
          "Install with `sudo make clean install` and add it as a session in your display manager."
        ],
        "tips": [
          {
            "cmd": "sudo make clean install",
            "desc": "Compiles and installs changes"
          }
        ]
      }
    }
  },
  {
    "id": "icewm",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "IceWM",
    "license": "LGPL-2.1",
    "url": "https://ice-wm.org/",
    "tags": [
      "Pencere yöneticisi",
      "Hafif",
      "X11"
    ],
    "summary": {
      "tr": "Görev çubuğu ve başlat menüsüyle gelen, hafif ve klavye dostu pencere yöneticisi.",
      "en": "A lightweight, keyboard-friendly window manager with a taskbar and start menu."
    },
    "description": {
      "tr": "IceWM, eski donanımlarda bile akıcı çalışan klasik bir masaüstü düzeni sunar. Temalar, simgeler ve kısayollar basit metin dosyalarıyla yapılandırılır; döşeme eklentileriyle genişletilebilir.",
      "en": "IceWM offers a classic desktop layout that remains smooth even on old hardware. Themes, icons, and shortcuts are configured through simple text files, and window-placement add-ons extend its tiling capability."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install icewm",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install icewm",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://ice-wm.org/",
    "usage": {
      "tr": {
        "steps": [
          "IceWM'ı kurun ve giriş yöneticisinde oturum olarak seçin.",
          "`~/.icewm/` altındaki tercih, tema ve kısayol dosyalarını düzenleyerek görünümü değiştirin."
        ],
        "tips": [
          {
            "cmd": "icewm --replace",
            "desc": "Çalışan pencere yöneticisini değiştirir"
          }
        ]
      },
      "en": {
        "steps": [
          "Install IceWM and select it as a session in your display manager.",
          "Edit the preferences, theme, and keys files under `~/.icewm/` to change the look."
        ],
        "tips": [
          {
            "cmd": "icewm --replace",
            "desc": "Replaces the running window manager"
          }
        ]
      }
    }
  },
  {
    "id": "fluxbox",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "Fluxbox",
    "license": "MIT",
    "url": "http://fluxbox.org/",
    "tags": [
      "Pencere yöneticisi",
      "Hafif",
      "Geleneksel"
    ],
    "summary": {
      "tr": "Blackbox'tan türeyen, sağ tık menüsü ve sekmeli pencerelerle hafif bir X11 pencere yöneticisi.",
      "en": "A lightweight X11 window manager derived from Blackbox with a right-click menu and tabbed windows."
    },
    "description": {
      "tr": "Fluxbox düşük kaynak tüketimiyle öne çıkar; sağ tık masaüstü menüsü, yapılandırılabilir araç çubuğu ve pencere gruplama sunar. Eski makinelerde veya minimal kurulumlarda tercih edilir.",
      "en": "Fluxbox stands out for its low resource use, offering a right-click desktop menu, configurable toolbar, and window grouping. It is a popular choice for old machines or minimal setups."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fluxbox",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install fluxbox",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "http://fluxbox.org/",
    "usage": {
      "tr": {
        "steps": [
          "Fluxbox'ı kurun ve giriş yöneticisinde oturum olarak seçin.",
          "`~/.fluxbox/keys` ve `~/.fluxbox/menu` dosyalarını düzenleyerek kısayolları ve menüyü kişiselleştirin."
        ],
        "tips": [
          {
            "cmd": "fluxbox",
            "desc": "Fluxbox oturumunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install Fluxbox and choose it as a session in your display manager.",
          "Personalise shortcuts and the menu by editing `~/.fluxbox/keys` and `~/.fluxbox/menu`."
        ],
        "tips": [
          {
            "cmd": "fluxbox",
            "desc": "Starts the Fluxbox session"
          }
        ]
      }
    }
  },
  {
    "id": "lxde",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "LXDE",
    "license": "GPL-2.0",
    "url": "https://lxde.org/",
    "tags": [
      "Masaüstü",
      "Hafif",
      "X11"
    ],
    "summary": {
      "tr": "Düşük donanımlı bilgisayarlar için tasarlanmış hafif ve geleneksel masaüstü ortamı.",
      "en": "A lightweight, traditional desktop environment designed for low-spec computers."
    },
    "description": {
      "tr": "LXDE; Openbox tabanlı pencere yönetimi, panel, dosya yöneticisi ve temel araçlarla gelir. Modüler yapısı sayesinde yalnızca ihtiyaç duyduğunuz bileşenleri kurup hızlı bir sistem elde edebilirsiniz.",
      "en": "LXDE combines Openbox-based window management with a panel, file manager, and core utilities. Its modular structure lets you install only the components you need for a fast system."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install lxde",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install lxde",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://lxde.org/",
    "usage": {
      "tr": {
        "steps": [
          "Meta paketi kurun ve giriş yöneticisinden LXDE oturumunu seçin.",
          "Panel ve masaüstü ayarlarını sağ tık menüsü üzerinden düzenleyin."
        ],
        "tips": [
          {
            "cmd": "startlxde",
            "desc": "LXDE oturumunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the meta package and choose the LXDE session from your display manager.",
          "Adjust panel and desktop settings from the right-click menu."
        ],
        "tips": [
          {
            "cmd": "startlxde",
            "desc": "Starts the LXDE session"
          }
        ]
      }
    }
  },
  {
    "id": "pantheon",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "Pantheon",
    "license": "GPL-3.0",
    "url": "https://elementary.io/",
    "tags": [
      "Masaüstü",
      "GNOME",
      "elementary"
    ],
    "summary": {
      "tr": "elementary OS'un sade, tutarlı ve zarif tasarıma odaklanan masaüstü ortamı.",
      "en": "The clean, consistent, and elegantly designed desktop environment of elementary OS."
    },
    "description": {
      "tr": "Pantheon; kendi dosya yöneticisi, uygulama mağazası, bildirim merkezi ve görev çubuğuyla gelir. GTK tabanlı bileşenleri sade bir deneyim sunar ve çeşitli dağıtımlarda kurulabilir.",
      "en": "Pantheon ships with its own file manager, app store, notification centre, and dock. Its GTK-based components deliver a simple experience and can be installed on several distributions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install pantheon",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install pantheon",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://elementary.io/",
    "usage": {
      "tr": {
        "steps": [
          "Pantheon paket grubunu kurun; oturum bileşenlerinin tamamının geldiğinden emin olun.",
          "Giriş yöneticisinden Pantheon oturumunu seçerek masaüstünü başlatın."
        ],
        "tips": [
          {
            "cmd": "startpantheon",
            "desc": "Pantheon oturumunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the Pantheon package group and make sure all session components are available.",
          "Select the Pantheon session in your display manager to start the desktop."
        ],
        "tips": [
          {
            "cmd": "startpantheon",
            "desc": "Starts the Pantheon session"
          }
        ]
      }
    }
  },
  {
    "id": "cosmic",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "COSMIC",
    "license": "GPL-3.0",
    "url": "https://system76.com/cosmic",
    "tags": [
      "Masaüstü",
      "Rust",
      "Wayland"
    ],
    "summary": {
      "tr": "System76 tarafından Rust ile geliştirilen, Wayland tabanlı yeni nesil masaüstü ortamı.",
      "en": "A next-generation Wayland desktop environment developed in Rust by System76."
    },
    "description": {
      "tr": "COSMIC; kendi pencere yöneticisi, paneli, oturum yöneticisi ve uygulamalarıyla birlikte gelir. Döşeme düzenleri, güçlü klavye navigasyonu ve modern görünümüyle özelleştirilebilir bir deneyim sunar.",
      "en": "COSMIC comes with its own window manager, panel, session manager, and applications. Tiling layouts, strong keyboard navigation, and a modern look deliver a customisable experience."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cosmic-session",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install cosmic-session",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://system76.com/cosmic",
    "usage": {
      "tr": {
        "steps": [
          "COSMIC oturum paketlerini kurun ve giriş yöneticisinde COSMIC seçeneğini görün.",
          "Oturum açıldıktan sonra Ayarlar uygulamasından tema, panel ve döşeme tercihlerini yapın."
        ],
        "tips": [
          {
            "cmd": "cosmic-session",
            "desc": "COSMIC oturumunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the COSMIC session packages and look for the COSMIC entry in your display manager.",
          "Once signed in, set theme, panel, and tiling preferences from the Settings app."
        ],
        "tips": [
          {
            "cmd": "cosmic-session",
            "desc": "Starts the COSMIC session"
          }
        ]
      }
    }
  },
  {
    "id": "ukui",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "UKUI",
    "license": "GPL-3.0",
    "url": "https://www.ukui.org/",
    "tags": [
      "Masaüstü",
      "Qt",
      "Hafif"
    ],
    "summary": {
      "tr": "Qt tabanlı, geleneksel düzene sahip hafif ve özelleştirilebilir masaüstü ortamı.",
      "en": "A lightweight, customisable Qt-based desktop environment with a traditional layout."
    },
    "description": {
      "tr": "UKUI; başlat menüsü, görev çubuğu, bildirim alanı ve dosya yöneticisiyle tanıdık bir kullanıcı deneyimi sunar. Çin'deki Kylin dağıtımının temel masaüstü olup diğer dağıtımlara da kurulabilir.",
      "en": "UKUI offers a familiar experience with a start menu, taskbar, system tray, and file manager. It is the default desktop of Kylin in China and can be installed on other distributions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ukui-desktop-environment",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ukui-desktop-environment",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.ukui.org/",
    "usage": {
      "tr": {
        "steps": [
          "UKUI masaüstü paketini kurun ve oturum bileşenlerini kontrol edin.",
          "Giriş yöneticisinden UKUI oturumunu seçin ve panel ayarlarını düzenleyin."
        ],
        "tips": [
          {
            "cmd": "ukui-session",
            "desc": "UKUI oturumunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the UKUI desktop package and verify the session components.",
          "Choose the UKUI session from your display manager and adjust the panel settings."
        ],
        "tips": [
          {
            "cmd": "ukui-session",
            "desc": "Starts the UKUI session"
          }
        ]
      }
    }
  },
  {
    "id": "enlightenment",
    "categoryId": "desktop",
    "subcategoryId": "desktop-environments",
    "name": "Enlightenment",
    "license": "BSD-2-Clause",
    "url": "https://www.enlightenment.org/",
    "tags": [
      "Masaüstü",
      "Pencere yöneticisi",
      "Hafif"
    ],
    "summary": {
      "tr": "Kendi bileşenleriyle gelen, görsel efektler ve düşük kaynak kullanımını birleştiren masaüstü kabuğu.",
      "en": "A desktop shell that combines visual effects with low resource use and its own component suite."
    },
    "description": {
      "tr": "Enlightenment; pencere yöneticisi, panel, masaüstü simgeleri ve ayar araçlarını tek çatı altında sunar. Döşeme, raflar ve sanal masaüstleriyle eski sistemlerde de gösterişli bir ortam sağlar.",
      "en": "Enlightenment provides a window manager, panel, desktop icons, and settings tools under one roof. Tiling, shelves, and virtual desktops bring a polished environment even to older systems."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install enlightenment",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install enlightenment",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.enlightenment.org/",
    "usage": {
      "tr": {
        "steps": [
          "Enlightenment paketini kurun ve giriş yöneticisinde oturum olarak ekleyin.",
          "İlk açılışta profil sihirbazını tamamlayıp rafları ve düzenleri tercihinize göre ayarlayın."
        ],
        "tips": [
          {
            "cmd": "enlightenment_start",
            "desc": "Enlightenment oturumunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the Enlightenment package and add it as a session in your display manager.",
          "Complete the profile wizard on first launch and configure shelves and layouts to taste."
        ],
        "tips": [
          {
            "cmd": "enlightenment_start",
            "desc": "Starts the Enlightenment session"
          }
        ]
      }
    }
  },
  {
    "id": "eww",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "eww",
    "license": "GPL-3.0",
    "url": "https://github.com/elkowar/eww",
    "tags": [
      "Widget",
      "Rust",
      "Wayland"
    ],
    "summary": {
      "tr": "Yapılandırılabilir widget'lar ve durum çubukları oluşturmak için Rust ile yazılmış araç.",
      "en": "A Rust-based tool for building customisable widgets and status bars."
    },
    "description": {
      "tr": "eww, Lisp benzeri ifadeler ve YAML/SCSS dosyalarıyla masaüstü bileşenleri oluşturmanızı sağlar. Sistem bilgilerini, medya kontrollerini ve takvimi kendi çubuğunuza taşıyabilirsiniz.",
      "en": "eww lets you build desktop components using Lisp-like expressions and YAML/SCSS files. You can bring system metrics, media controls, and a calendar into your own bar."
    },
    "install": [
      {
        "label": "Cargo",
        "cmd": "cargo install eww",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/elkowar/eww",
    "usage": {
      "tr": {
        "steps": [
          "Cargo ile derleyip kurun veya dağıtım paketini yükleyin.",
          "`~/.config/eww/eww.yuck` dosyasında widget'ları tanımlayıp `eww open` ile ekranda gösterin."
        ],
        "tips": [
          {
            "cmd": "eww daemon",
            "desc": "Widget arka plan servisini başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Build and install with Cargo or install your distribution's package.",
          "Define widgets in `~/.config/eww/eww.yuck` and display them with `eww open`."
        ],
        "tips": [
          {
            "cmd": "eww daemon",
            "desc": "Starts the widget background service"
          }
        ]
      }
    }
  },
  {
    "id": "conky",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Conky",
    "license": "GPL-3.0",
    "url": "https://github.com/brndnmtthws/conky",
    "tags": [
      "Durum çubuğu",
      "Sistem izleme",
      "X11"
    ],
    "summary": {
      "tr": "Masaüstüne sistem bilgilerini yansıtan özelleştirilebilir, hafif bir sistem izleyici.",
      "en": "A customisable, lightweight system monitor that draws system information on the desktop."
    },
    "description": {
      "tr": "Conky; CPU, bellek, disk, ağ ve hava durumu gibi bilgileri metin veya grafik olarak gösterebilir. Yapılandırma dosyasındaki değişkenler ve Lua desteğiyle tamamen kendi tasarımınızı oluşturabilirsiniz.",
      "en": "Conky can display CPU, memory, disk, network, and weather data as text or graphs. Configuration variables and Lua scripting let you create a completely custom design."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install conky-all",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install conky",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/brndnmtthws/conky",
    "usage": {
      "tr": {
        "steps": [
          "Conky'yi kurun ve `~/.config/conky/conky.conf` dosyasını oluşturun.",
          "Pencere konumunu, yazı tiplerini ve göstermek istediğiniz değişkenleri yapılandırmaya ekleyin."
        ],
        "tips": [
          {
            "cmd": "conky -c ~/.config/conky/conky.conf",
            "desc": "Belirtilen yapılandırmayla başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install Conky and create `~/.config/conky/conky.conf`.",
          "Add window positioning, fonts, and the variables you want to display to the configuration."
        ],
        "tips": [
          {
            "cmd": "conky -c ~/.config/conky/conky.conf",
            "desc": "Starts with the given configuration"
          }
        ]
      }
    }
  },
  {
    "id": "ulauncher",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Ulauncher",
    "license": "GPL-3.0",
    "url": "https://ulauncher.io/",
    "tags": [
      "Başlatıcı",
      "Eklenti",
      "Klavye"
    ],
    "summary": {
      "tr": "Klavye kısayoluyla açılan, eklentilerle genişletilebilen uygulama başlatıcı.",
      "en": "An application launcher opened with a keyboard shortcut and extensible through extensions."
    },
    "description": {
      "tr": "Ulauncher uygulamaları hızlıca başlatmanın yanında dosya arama, hesap makinesi, pencere geçişi ve eklenti tabanlı komutlar sunar. Python ile kendi eklentilerinizi yazabilirsiniz.",
      "en": "Besides launching apps quickly, Ulauncher offers file search, a calculator, window switching, and extension-based commands. You can write your own extensions in Python."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ulauncher",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ulauncher",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.ulauncher.Ulauncher",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://ulauncher.io/",
    "usage": {
      "tr": {
        "steps": [
          "Ulauncher'ı kurun ve ilk çalıştırmada tercih ettiğiniz kısayolu belirleyin.",
          "Ayarlar penceresinden eklentileri etkinleştirip kısayol davranışını özelleştirin."
        ],
        "tips": [
          {
            "cmd": "ulauncher",
            "desc": "Ulauncher arka plan servisini başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install Ulauncher and choose your preferred shortcut on first run.",
          "Enable extensions and customise shortcut behaviour from the settings window."
        ],
        "tips": [
          {
            "cmd": "ulauncher",
            "desc": "Starts the Ulauncher background service"
          }
        ]
      }
    }
  },
  {
    "id": "hydrapaper",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "HydraPaper",
    "license": "GPL-3.0",
    "url": "https://github.com/GradienceTeam/HydraPaper",
    "tags": [
      "Duvar kağıdı",
      "Çoklu monitör",
      "GTK"
    ],
    "summary": {
      "tr": "Birden fazla monitör için farklı duvar kağıtlarını kolayca seçmenizi sağlayan GTK uygulaması.",
      "en": "A GTK app that makes it easy to pick different wallpapers for multiple monitors."
    },
    "description": {
      "tr": "HydraPaper, her ekrana ayrı görsel atayabilir ve duvar kağıtlarını kütüphaneden hızlıca seçebilir. GNOME ve çoğu GTK tabanlı masaüstünde çalışır; arka plan değiştirmeyi tek tıkla halleder.",
      "en": "HydraPaper assigns a different image to each display and lets you pick wallpapers quickly from a library. It works on GNOME and most GTK-based desktops, changing backgrounds with a single click."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gabmus.hydrapaper",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/GradienceTeam/HydraPaper",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açıp duvar kağıdı klasörlerinizi kütüphaneye ekleyin.",
          "Her monitör için bir görsel seçip değişiklikleri uygulayın."
        ],
        "tips": [
          {
            "cmd": "hydrapaper",
            "desc": "HydraPaper arayüzünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add your wallpaper folders to the library.",
          "Choose an image for each monitor and apply the changes."
        ],
        "tips": [
          {
            "cmd": "hydrapaper",
            "desc": "Opens the HydraPaper interface"
          }
        ]
      }
    }
  },
  {
    "id": "pywal",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "Pywal",
    "license": "MIT",
    "url": "https://github.com/dylanaraps/pywal",
    "tags": [
      "Renk paleti",
      "Tema",
      "CLI"
    ],
    "summary": {
      "tr": "Bir görselden renk paleti üretip terminal ve masaüstü uygulamalarına uygulayan komut satırı aracı.",
      "en": "A command-line tool that generates a colour palette from an image and applies it to terminal and desktop apps."
    },
    "description": {
      "tr": "Pywal, seçtiğiniz duvar kağıdındaki baskın renkleri çıkararak uçbirim, pencere yöneticisi ve desteklenen uygulamaların renklerini otomatik günceller. Tema bütünlüğü sağlamanın hızlı yoludur.",
      "en": "Pywal extracts dominant colours from a chosen wallpaper and automatically updates terminal, window manager, and supported app colours. It is a quick way to keep a consistent theme."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install pywal",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/dylanaraps/pywal",
    "usage": {
      "tr": {
        "steps": [
          "Aracı pip ile kurun; görsel işleme bağımlılıklarının yüklü olduğundan emin olun.",
          "Bir duvar kağıdı vererek paleti oluşturun; uygulamaların renklerini otomatik almasını sağlayın."
        ],
        "tips": [
          {
            "cmd": "wal -i wallpaper.jpg",
            "desc": "Görselden tema ve palet üretir"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the tool with pip and make sure image-processing dependencies are present.",
          "Generate a palette from a wallpaper and let supported applications pick up the colours."
        ],
        "tips": [
          {
            "cmd": "wal -i wallpaper.jpg",
            "desc": "Generates a theme and palette from the image"
          }
        ]
      }
    }
  },
  {
    "id": "wayfire",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "Wayfire",
    "license": "MIT",
    "url": "https://wayfire.org/",
    "tags": [
      "Wayland",
      "Kompozitör",
      "Eklenti"
    ],
    "summary": {
      "tr": "3B masaüstü efektleri ve eklenti mimarisi sunan modüler Wayland kompozitörü.",
      "en": "A modular Wayland compositor offering 3D desktop effects and a plugin architecture."
    },
    "description": {
      "tr": "Wayfire, wlroots tabanlı bir Wayland kompozitörüdür. Eklentilerle döşeme düzeni, efektler ve pencere kuralları eklenebilir; yapılandırması metin dosyasıyla yönetilir.",
      "en": "Wayfire is a wlroots-based Wayland compositor. Plugins add tiling layouts, effects and window rules, and configuration is managed through text files."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wayfire",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/WayfireWM/wayfire/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Oturum yöneticisinden Wayfire oturumunu seçip oturumu kapatıp yeniden açın.",
          "`~/.config/wayfire.ini` dosyasını düzenleyerek eklentileri ve kısayolları yapılandırın."
        ],
        "tips": [
          {
            "cmd": "wayfire --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Choose the Wayfire session in your display manager and log out and back in.",
          "Edit `~/.config/wayfire.ini` to configure plugins and key bindings."
        ],
        "tips": [
          {
            "cmd": "wayfire --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "herbstluftwm",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "herbstluftwm",
    "license": "BSD-2-Clause",
    "url": "https://herbstluftwm.org/",
    "tags": [
      "Wayland/X11",
      "Döşeme",
      "Manuel"
    ],
    "summary": {
      "tr": "Etiketli çalışma alanları ve manuel döşeme modeli sunan hafif X11 pencere yöneticisi.",
      "en": "A lightweight X11 window manager with tags and a manual tiling model."
    },
    "description": {
      "tr": "herbstluftwm, çalışma alanlarını etiketlerle yöneten ve pencereleri manuel olarak çerçevelere bölen bir döşeme yöneticisidir. Davranışı `herbstclient` ile çalışma anında değiştirilebilir.",
      "en": "herbstluftwm manages workspaces as tags and splits windows into frames manually. Its behaviour can be changed at runtime through `herbstclient`."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install herbstluftwm",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://herbstluftwm.org/tutorial.html",
    "usage": {
      "tr": {
        "steps": [
          "Giriş yöneticisinden herbstluftwm oturumunu seçin.",
          "Kısayollarla yeni çerçeveler bölün ve pencereleri etiketler arasında taşıyın."
        ],
        "tips": [
          {
            "cmd": "herbstclient reload",
            "desc": "Yapılandırmayı yeniden yükler"
          }
        ]
      },
      "en": {
        "steps": [
          "Choose the herbstluftwm session from your display manager.",
          "Use shortcuts to split new frames and move windows between tags."
        ],
        "tips": [
          {
            "cmd": "herbstclient reload",
            "desc": "Reload the configuration"
          }
        ]
      }
    }
  },
  {
    "id": "fvwm",
    "categoryId": "desktop",
    "subcategoryId": "window-managers",
    "name": "FVWM",
    "license": "GPL-2.0-or-later",
    "url": "https://www.fvwm.org/",
    "tags": [
      "Pencere yöneticisi",
      "X11",
      "Özelleştirme"
    ],
    "summary": {
      "tr": "Sanal masaüstü ve modül sistemiyle derinlemesine özelleştirilebilen klasik X11 pencere yöneticisi.",
      "en": "A classic X11 window manager deeply customisable with virtual desktops and a module system."
    },
    "description": {
      "tr": "FVWM, sanal masaüstü ızgarası, modüller ve metin tabanlı yapılandırmayla kullanıcıya tam kontrol veren köklü bir pencere yöneticisidir.",
      "en": "FVWM is a long-standing window manager that gives full control through a virtual desktop grid, modules and text-based configuration."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fvwm",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.fvwm.org/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Oturum listesinden FVWM'i seçin.",
          "`~/.fvwm/config` dosyasını düzenleyerek menüleri ve kısayolları özelleştirin."
        ],
        "tips": [
          {
            "cmd": "fvwm --version",
            "desc": "Sürümü gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Choose FVWM from the session list.",
          "Edit `~/.fvwm/config` to customise menus and shortcuts."
        ],
        "tips": [
          {
            "cmd": "fvwm --version",
            "desc": "Show the version"
          }
        ]
      }
    }
  },
  {
    "id": "plank",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Plank",
    "license": "GPL-3.0",
    "url": "https://launchpad.net/plank",
    "tags": [
      "Dock",
      "Başlatıcı",
      "GTK"
    ],
    "summary": {
      "tr": "Sade ve hafif bir masaüstü dock uygulaması.",
      "en": "A simple and lightweight desktop dock application."
    },
    "description": {
      "tr": "Plank, sık kullanılan uygulamalara hızlı erişim için ekranın altında sade bir dock gösterir. Sürükle-bırak ile özelleştirilebilir ve düşük kaynak tüketir.",
      "en": "Plank displays a simple dock at the bottom of the screen for quick access to frequently used applications. It is customisable by drag and drop and uses few resources."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install plank",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://launchpad.net/plank",
    "usage": {
      "tr": {
        "steps": [
          "`plank` komutuyla veya oturum başlangıcına ekleyerek dock'u başlatın.",
          "Uygulama eklemek için menüdeki simgeyi dock üzerine sürükleyin."
        ],
        "tips": [
          {
            "cmd": "plank --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the dock with `plank` or add it to your session startup.",
          "Drag an application icon from the menu onto the dock to add it."
        ],
        "tips": [
          {
            "cmd": "plank --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "synapse",
    "categoryId": "desktop",
    "subcategoryId": "bars-launchers",
    "name": "Synapse",
    "license": "GPL-2.0-or-later",
    "url": "https://github.com/synapse-project/synapse",
    "tags": [
      "Başlatıcı",
      "Arama",
      "Zeitgeist"
    ],
    "summary": {
      "tr": "Uygulama, dosya ve yer imlerini klavyeden anında bulmanızı sağlayan semantik başlatıcı.",
      "en": "A semantic launcher that lets you instantly find applications, files and bookmarks from the keyboard."
    },
    "description": {
      "tr": "Synapse, Zeitgeist ve yerel dizinleri tarayarak uygulamaları, belgeleri ve web aramalarını tek pencereden sunar. Klavye odaklı çalışmayı hızlandırır.",
      "en": "Synapse searches Zeitgeist and local indexes to surface applications, documents and web searches in a single window. It speeds up keyboard-driven workflows."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install synapse",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/synapse-project/synapse",
    "usage": {
      "tr": {
        "steps": [
          "Synapse'u başlatın ve tercihlerden tetikleyici kısayolu belirleyin.",
          "Kısayolla arama penceresini açıp uygulama veya dosya adı yazın."
        ],
        "tips": [
          {
            "cmd": "synapse --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Synapse and set the trigger shortcut in Preferences.",
          "Open the search window with the shortcut and type an application or file name."
        ],
        "tips": [
          {
            "cmd": "synapse --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "feh",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "feh",
    "license": "MIT",
    "url": "https://feh.finalrewind.org/",
    "tags": [
      "Duvar kağıdı",
      "Görüntüleyici",
      "CLI"
    ],
    "summary": {
      "tr": "X11 için hızlı görüntüleyici ve duvar kağıdı ayarlama aracı.",
      "en": "A fast X11 image viewer and wallpaper setter."
    },
    "description": {
      "tr": "feh, komut satırından görsel açma, slayt gösterisi ve duvar kağıdı ayarlama işlerini yapar. Hafif pencere yöneticileriyle birlikte yaygın kullanılır.",
      "en": "feh opens images, runs slideshows and sets wallpapers from the command line. It is commonly used alongside lightweight window managers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install feh",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://feh.finalrewind.org/",
    "usage": {
      "tr": {
        "steps": [
          "`feh resim.jpg` komutuyla bir görseli görüntüleyin.",
          "`feh --bg-fill duvar.jpg` komutuyla duvar kağıdını ayarlayın."
        ],
        "tips": [
          {
            "cmd": "feh -t dizin/",
            "desc": "Küçük resim galerisini açar"
          },
          {
            "cmd": "feh --bg-fill duvar.jpg",
            "desc": "Duvar kağıdını oranını koruyarak yerleştirir"
          }
        ]
      },
      "en": {
        "steps": [
          "Display an image with `feh image.jpg`.",
          "Set the wallpaper with `feh --bg-fill wallpaper.jpg`."
        ],
        "tips": [
          {
            "cmd": "feh -t directory/",
            "desc": "Open the thumbnail gallery"
          },
          {
            "cmd": "feh --bg-fill wallpaper.jpg",
            "desc": "Set the wallpaper preserving aspect ratio"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-tweaks",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "GNOME Tweaks",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/GNOME/gnome-tweaks",
    "tags": [
      "GNOME",
      "Özelleştirme",
      "Tema"
    ],
    "summary": {
      "tr": "GNOME masaüstünün gizli görünüm, pencere, yazı tipi ve uzantı ayarlarını açan araç.",
      "en": "A tool that exposes hidden appearance, window, font and extension settings of the GNOME desktop."
    },
    "description": {
      "tr": "GNOME Tweaks, standart Ayarlar'da bulunmayan tema, simge, pencere düğmeleri, yazı tipi iyileştirmeleri ve başlangıç uygulamaları gibi seçenekleri düzenlemenizi sağlar.",
      "en": "GNOME Tweaks lets you change options missing from standard Settings, such as themes, icons, window buttons, font rendering and startup applications."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnome-tweaks",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-tweaks",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı menüden veya `gnome-tweaks` komutuyla açın.",
          "Görünüm, Pencere Başlıkları ve Uzantılar bölümlerinden tercihlerinizi düzenleyin."
        ],
        "tips": [
          {
            "cmd": "gnome-tweaks",
            "desc": "Uygulamayı terminalden açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app from the menu or with `gnome-tweaks`.",
          "Adjust your preferences under Appearance, Window Titlebars and Extensions."
        ],
        "tips": [
          {
            "cmd": "gnome-tweaks",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "wallpaper-selector",
    "categoryId": "desktop",
    "subcategoryId": "themes-wallpapers",
    "name": "Wallpaper Selector",
    "icon": "io.github.davidoc26.wallpaper_selector",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/davidoc26/wallpaper-selector",
    "tags": [
      "Masaüstü",
      "Temalar ve Simgeler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Duvar kağıtlarını indirir ve uygular",
      "en": "Downloads and applies wallpapers"
    },
    "description": {
      "tr": "Wallhaven sitesinden duvar kağıtları indirmek ve uygulamak için basit bir uygulama",
      "en": "Simple application to download and set wallpapers from wallhaven"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.davidoc26.wallpaper_selector",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/davidoc26/wallpaper-selector",
    "usage": {
      "tr": {
        "steps": [
          "Wallpaper Selector uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.davidoc26.wallpaper_selector",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.davidoc26.wallpaper_selector",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Wallpaper Selector from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.davidoc26.wallpaper_selector",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.davidoc26.wallpaper_selector",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
