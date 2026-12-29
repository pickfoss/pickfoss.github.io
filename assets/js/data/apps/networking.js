window.LP.data.addApps([
  {
    "id": "openssh",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "OpenSSH",
    "license": "BSD-2-Clause",
    "url": "https://www.openssh.com/",
    "tags": [
      "SSH",
      "Uzak erişim",
      "Şifreleme"
    ],
    "summary": {
      "tr": "Sunuculara şifreli uzaktan oturum, dosya aktarımı ve tünel açmak için standart SSH araç seti.",
      "en": "The standard SSH toolkit for encrypted remote sessions, file transfer, and tunnelling."
    },
    "description": {
      "tr": "OpenSSH; ssh, scp, sftp ve sshd bileşenleriyle güvenli uzak yönetim sağlar. Anahtar tabanlı kimlik doğrulama, port yönlendirme ve tünelleme sunar; neredeyse tüm Linux sunucularında standart olarak kullanılır.",
      "en": "OpenSSH provides secure remote administration through the ssh, scp, sftp, and sshd components. It supports key-based authentication, port forwarding, and tunnelling, and is the standard on nearly every Linux server."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openssh-server",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install openssh-server",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.openssh.com/manual.html",
    "usage": {
      "tr": {
        "steps": [
          "Sunucuda servisi etkinleştirin: sudo systemctl enable --now ssh",
          "İstemci makinede ssh kullanici@sunucu-adresi komutuyla bağlanın.",
          "Parola yerine anahtar için ssh-keygen -t ed25519 çalıştırın ve ssh-copy-id ile sunucuya kopyalayın."
        ],
        "tips": [
          {
            "cmd": "ssh-keygen -t ed25519",
            "desc": "Yeni bir SSH anahtar çifti oluşturur"
          },
          {
            "cmd": "ssh-copy-id kullanici@sunucu",
            "desc": "Açık anahtarı sunucuya ekler"
          }
        ]
      },
      "en": {
        "steps": [
          "Enable the service on the server: sudo systemctl enable --now ssh",
          "Connect from the client with ssh user@server-address.",
          "For key-based login, run ssh-keygen -t ed25519 and copy the key with ssh-copy-id."
        ],
        "tips": [
          {
            "cmd": "ssh-keygen -t ed25519",
            "desc": "Generate a new SSH key pair"
          },
          {
            "cmd": "ssh-copy-id user@server",
            "desc": "Install your public key on the server"
          }
        ]
      }
    }
  },
  {
    "id": "tailscale",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "Tailscale",
    "icon": "tailscale",
    "license": "BSD-3-Clause",
    "url": "https://tailscale.com/",
    "tags": [
      "Mesh VPN",
      "WireGuard",
      "Uzaktan erişim"
    ],
    "summary": {
      "tr": "WireGuard tabanlı özel ağ kurmayı kolaylaştıran istemci; cihazlarınıza nereden olursa olsun erişin.",
      "en": "A WireGuard-based mesh VPN client that makes reaching your devices simple from anywhere."
    },
    "description": {
      "tr": "Tailscale, cihazlarınız arasında WireGuard üzerinden uçtan uca şifreli bir özel ağ kurar. NAT ve güvenlik duvarı arkasındaki makinelere erişimi basitleştirir. İstemci açık kaynaktır; koordinasyon sunucusu yerine açık kaynak Headscale da kullanılabilir.",
      "en": "Tailscale builds an end-to-end encrypted private network between your devices over WireGuard. It simplifies access to machines behind NAT and firewalls. The client is open source, and the open-source Headscale server can replace the coordination service."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl -fsSL https://tailscale.com/install.sh | sh",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://tailscale.com/kb",
    "usage": {
      "tr": {
        "steps": [
          "Kurulum betiğini çalıştırın.",
          "sudo tailscale up komutuyla cihazı ağa katın ve tarayıcıda oturum açın.",
          "Diğer cihazları aynı hesapla bağlayıp tailscale status ile durumu izleyin."
        ],
        "tips": [
          {
            "cmd": "tailscale ip -4",
            "desc": "Cihazın özel IPv4 adresini gösterir"
          },
          {
            "cmd": "tailscale ping cihaz",
            "desc": "Cihazlar arası bağlantı yolunu test eder"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the install script.",
          "Join the network with sudo tailscale up and sign in through the browser.",
          "Connect other devices with the same account and check tailscale status."
        ],
        "tips": [
          {
            "cmd": "tailscale ip -4",
            "desc": "Show the device's private IPv4 address"
          },
          {
            "cmd": "tailscale ping device",
            "desc": "Test the connection path between devices"
          }
        ]
      }
    }
  },
  {
    "id": "nmap",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "Nmap",
    "license": "NPSL",
    "url": "https://nmap.org/",
    "tags": [
      "Ağ keşfi",
      "Port tarama",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Ağdaki cihazları, açık portları ve çalışan servisleri keşfetmek için standart tarama aracı.",
      "en": "The standard scanner for discovering hosts, open ports, and running services on a network."
    },
    "description": {
      "tr": "Nmap (Network Mapper), ağ keşfi ve güvenlik denetimi için kullanılan açık kaynak bir araçtır. Canlı cihazları bulur, açık portları ve servis sürümlerini tespit eder; betik motoruyla kontrolleri genişletir. Yalnızca yetkili olduğunuz ağlarda kullanılmalıdır.",
      "en": "Nmap (Network Mapper) is an open-source tool for network discovery and security auditing. It finds live hosts, identifies open ports and service versions, and extends checks through its scripting engine. Only scan networks you are authorised to test."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nmap",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nmap",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://nmap.org/book/",
    "usage": {
      "tr": {
        "steps": [
          "Yerel ağdaki cihazları bulun: nmap -sn 192.168.1.0/24",
          "Bir hedefin açık portlarını tarayın: nmap -sV 192.168.1.10",
          "Servis sürümlerini ve işletim sistemi tahminini inceleyin."
        ],
        "tips": [
          {
            "cmd": "nmap -p- hedef",
            "desc": "Tüm 65535 portu tarar"
          },
          {
            "cmd": "nmap -A hedef",
            "desc": "Daha kapsamlı servis ve işletim sistemi analizi yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Find hosts on the local network: nmap -sn 192.168.1.0/24",
          "Scan a target's open ports: nmap -sV 192.168.1.10",
          "Review the detected service versions and operating system guess."
        ],
        "tips": [
          {
            "cmd": "nmap -p- target",
            "desc": "Scan all 65535 ports"
          },
          {
            "cmd": "nmap -A target",
            "desc": "Run broader service and OS detection"
          }
        ]
      }
    }
  },
  {
    "id": "wireshark",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "Wireshark",
    "icon": "wireshark",
    "license": "GPL-2.0",
    "url": "https://www.wireshark.org/",
    "tags": [
      "Paket analizi",
      "Protokol",
      "Ağ"
    ],
    "summary": {
      "tr": "Ağ trafiğini yakalayıp protokol düzeyinde incelemeye yarayan grafik paket çözümleyici.",
      "en": "A graphical packet analyser for capturing network traffic and inspecting it protocol by protocol."
    },
    "description": {
      "tr": "Wireshark, ağ arayüzünden geçen paketleri yakalar ve HTTP, DNS, TLS gibi protokolleri ayrıntılı olarak çözümler. Filtrelerle trafiği daraltabilir, yakalama dosyalarını kaydedip paylaşabilirsiniz. Trafiği görebilmek için genellikle yönetici yetkisi gerekir.",
      "en": "Wireshark captures packets passing through a network interface and dissects protocols such as HTTP, DNS, and TLS in detail. Filters narrow down traffic, and captures can be saved and shared. Capturing usually requires administrative privileges."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wireshark",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install wireshark",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.wireshark.org/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yakalama için bir ağ arayüzü seçin.",
          "Mavi köpekbalığı simgesiyle yakalamayı başlatın.",
          "Görüntüleme filtresi alanına http gibi bir filtre yazarak trafiği daraltın.",
          "Yakalamayı durdurup dosyayı .pcapng olarak kaydedin."
        ],
        "tips": [
          {
            "cmd": "sudo usermod -aG wireshark $USER",
            "desc": "Kullanıcıya yakalama izni verir (yeniden oturum açın)"
          },
          {
            "cmd": "tshark -i eth0",
            "desc": "Aynı yakalamayı uçbirimden yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and select a network interface to capture from.",
          "Start capture with the blue shark-fin button.",
          "Narrow the traffic by typing a display filter such as http.",
          "Stop the capture and save the file as .pcapng."
        ],
        "tips": [
          {
            "cmd": "sudo usermod -aG wireshark $USER",
            "desc": "Grant capture permissions to your user (log in again)"
          },
          {
            "cmd": "tshark -i eth0",
            "desc": "Capture from the terminal instead"
          }
        ]
      }
    }
  },
  {
    "id": "nginx",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "Nginx",
    "icon": "nginx",
    "license": "BSD-2-Clause",
    "url": "https://nginx.org/",
    "tags": [
      "Web sunucusu",
      "Ters vekil",
      "Yük dengeleme"
    ],
    "summary": {
      "tr": "Yüksek performanslı web sunucusu, ters vekil ve yük dengeleyici.",
      "en": "A high-performance web server, reverse proxy, and load balancer."
    },
    "description": {
      "tr": "Nginx, olay tabanlı mimarisiyle statik dosya sunumu, ters vekil ve yük dengelemede yaygın kullanılan açık kaynak bir web sunucusudur. Sanal konaklar, TLS sonlandırma ve önbellekleme gibi görevleri düşük bellek kullanımıyla üstlenir.",
      "en": "Nginx is an open-source web server widely used for static file serving, reverse proxying, and load balancing thanks to its event-driven architecture. It handles virtual hosts, TLS termination, and caching with a low memory footprint."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nginx",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nginx",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://nginx.org/en/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Servisi başlatın: sudo systemctl enable --now nginx",
          "Tarayıcıda http://localhost adresini açarak karşılama sayfasını doğrulayın.",
          "Site yapılandırmasını /etc/nginx/conf.d/ altındaki bir dosyaya yazın.",
          "Yapılandırmayı test edip servisi yeniden yükleyin."
        ],
        "tips": [
          {
            "cmd": "sudo nginx -t",
            "desc": "Yapılandırma dosyalarını sözdizimi için test eder"
          },
          {
            "cmd": "sudo systemctl reload nginx",
            "desc": "Kesintisiz yapılandırma yeniden yüklemesi yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the service: sudo systemctl enable --now nginx",
          "Open http://localhost in a browser to confirm the welcome page.",
          "Write your site configuration into a file under /etc/nginx/conf.d/.",
          "Test the configuration and reload the service."
        ],
        "tips": [
          {
            "cmd": "sudo nginx -t",
            "desc": "Test configuration files for syntax errors"
          },
          {
            "cmd": "sudo systemctl reload nginx",
            "desc": "Reload configuration without dropping connections"
          }
        ]
      }
    }
  },
  {
    "id": "caddy",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "Caddy",
    "icon": "caddy",
    "license": "Apache-2.0",
    "url": "https://caddyserver.com/",
    "tags": [
      "Web sunucusu",
      "Otomatik HTTPS",
      "Ters vekil"
    ],
    "summary": {
      "tr": "TLS sertifikalarını otomatik alıp yenileyen, yapılandırması sade web sunucusu ve ters vekil.",
      "en": "A web server and reverse proxy that provisions and renews TLS certificates automatically."
    },
    "description": {
      "tr": "Caddy, HTTPS'i varsayılan olarak etkinleştiren ve Let's Encrypt sertifikalarını kendiliğinden yöneten bir web sunucusudur. Caddyfile adı verilen kısa yapılandırma diliyle ters vekil, statik site ve dosya sunucusu kurulumu birkaç satıra sığar.",
      "en": "Caddy enables HTTPS by default and manages Let's Encrypt certificates on its own. With its concise Caddyfile configuration language, setting up a reverse proxy, static site, or file server takes only a few lines."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install caddy",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install caddy",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://caddyserver.com/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Servisi başlatın: sudo systemctl enable --now caddy",
          "/etc/caddy/Caddyfile dosyasına alan adınızı ve ters vekil hedefini yazın.",
          "Yapılandırmayı doğrulayıp servisi yeniden yükleyin.",
          "Tarayıcıda alan adını açarak sertifikanın otomatik alındığını görün."
        ],
        "tips": [
          {
            "cmd": "caddy validate --config /etc/caddy/Caddyfile",
            "desc": "Caddyfile'ı doğrular"
          },
          {
            "cmd": "sudo systemctl reload caddy",
            "desc": "Yeni yapılandırmayı uygular"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the service: sudo systemctl enable --now caddy",
          "Write your domain and reverse proxy target into /etc/caddy/Caddyfile.",
          "Validate the configuration and reload the service.",
          "Open the domain in a browser to see the certificate being provisioned automatically."
        ],
        "tips": [
          {
            "cmd": "caddy validate --config /etc/caddy/Caddyfile",
            "desc": "Validate the Caddyfile"
          },
          {
            "cmd": "sudo systemctl reload caddy",
            "desc": "Apply the new configuration"
          }
        ]
      }
    }
  },
  {
    "id": "cockpit",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "Cockpit",
    "icon": "cockpit",
    "license": "LGPL-2.1",
    "url": "https://cockpit-project.org/",
    "tags": [
      "Sunucu yönetimi",
      "Web arayüzü",
      "İzleme"
    ],
    "summary": {
      "tr": "Tarayıcıdan sunucu yönetimi sağlayan; servis, depolama, ağ ve kullanıcıları yönetme paneli.",
      "en": "A browser-based server administration panel for services, storage, networking, and users."
    },
    "description": {
      "tr": "Cockpit, tarayıcı tabanlı bir sunucu yönetim arayüzüdür. Servisleri, depolama birimlerini, ağ arayüzlerini, kullanıcıları ve günlükleri tek panelden yönetmenizi sağlar. Hafiftir ve sunucuya kurulan küçük bir servis olarak çalışır.",
      "en": "Cockpit is a browser-based server administration interface. It lets you manage services, storage, network interfaces, users, and logs from one panel. It is lightweight and runs as a small service installed on the server."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cockpit",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install cockpit",
        "hint": "dnf"
      }
    ],
    "type": "Web",
    "docsUrl": "https://cockpit-project.org/documentation.html",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra servisi başlatın: sudo systemctl enable --now cockpit.socket",
          "Tarayıcıda https://sunucu-adresi:9090 adresini açın.",
          "Sunucudaki bir kullanıcı hesabıyla oturum açın.",
          "Servisler, Depolama ve Ağ bölümlerinden yönetim işlerini yürütün."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status cockpit.socket",
            "desc": "Servisin durumunu gösterir"
          },
          {
            "cmd": "sudo journalctl -u cockpit",
            "desc": "Cockpit günlüklerini okur"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing, start the service: sudo systemctl enable --now cockpit.socket",
          "Open https://server-address:9090 in a browser.",
          "Sign in with an account on the server.",
          "Use the Services, Storage, and Networking sections to manage the machine."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status cockpit.socket",
            "desc": "Show the service status"
          },
          {
            "cmd": "sudo journalctl -u cockpit",
            "desc": "Read Cockpit logs"
          }
        ]
      }
    }
  },
  {
    "id": "netdata",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "Netdata",
    "icon": "netdata",
    "license": "GPL-3.0",
    "url": "https://www.netdata.cloud/",
    "tags": [
      "İzleme",
      "Metrik",
      "Gerçek zamanlı"
    ],
    "summary": {
      "tr": "Sunucu metriklerini gerçek zamanlı izleyen, kurulumu kolay açık kaynak izleme ajanı.",
      "en": "An easy-to-install open-source monitoring agent with real-time server metrics."
    },
    "description": {
      "tr": "Netdata; CPU, bellek, disk, ağ ve servis metriklerini saniye düzeyinde toplayıp etkileşimli panolarda gösterir. Uyarı kuralları ve düşük kaynak kullanımıyla tek sunuculardan küçük filolara kadar gerçek zamanlı izleme sağlar.",
      "en": "Netdata collects CPU, memory, disk, network, and service metrics at one-second resolution and displays them on interactive dashboards. With alert rules and low resource usage, it brings real-time monitoring from single servers to small fleets."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install netdata",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install netdata",
        "hint": "dnf"
      }
    ],
    "type": "Web",
    "docsUrl": "https://learn.netdata.cloud/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Servisi başlatın: sudo systemctl enable --now netdata",
          "Tarayıcıda http://localhost:19999 adresini açın.",
          "Panoda CPU, bellek ve ağ grafiklerini gerçek zamanlı izleyin.",
          "Uyarıları e-posta veya webhook kanalına bağlamak için health.d dosyalarını düzenleyin."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status netdata",
            "desc": "Ajan servisinin durumunu gösterir"
          },
          {
            "cmd": "http://localhost:19999",
            "desc": "Yerel panonun adresi"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the service: sudo systemctl enable --now netdata",
          "Open http://localhost:19999 in a browser.",
          "Watch CPU, memory, and network charts update in real time.",
          "Edit the health.d files to route alerts to email or a webhook."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status netdata",
            "desc": "Show the agent service status"
          },
          {
            "cmd": "http://localhost:19999",
            "desc": "Local dashboard address"
          }
        ]
      }
    }
  },
  {
    "id": "rustdesk",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "RustDesk",
    "license": "AGPL-3.0",
    "url": "https://rustdesk.com/",
    "tags": [
      "Uzak masaüstü",
      "Rust",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Kendi aktarma sunucunuzu barındırabileceğiniz, hızlı ve açık kaynak uzak masaüstü istemcisi.",
      "en": "A fast open-source remote desktop client that can use your own self-hosted relay server."
    },
    "description": {
      "tr": "RustDesk, TeamViewer benzeri uzak masaüstü erişimi sunar; ekran paylaşımı, dosya aktarımı ve ses iletimi destekler. Kendi sunucunuzu kurarak bağlantıların üçüncü taraf sunuculardan geçmesini önleyebilirsiniz.",
      "en": "RustDesk offers TeamViewer-style remote desktop access with screen sharing, file transfer, and audio forwarding. Hosting your own relay server keeps connections off third-party infrastructure."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.rustdesk.RustDesk",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://rustdesk.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `rustdesk` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "rustdesk",
            "desc": "RustDesk uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `rustdesk` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "rustdesk",
            "desc": "Launch RustDesk from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "remmina",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "Remmina",
    "license": "GPL-2.0",
    "url": "https://remmina.org/",
    "tags": [
      "Uzak masaüstü",
      "RDP",
      "VNC"
    ],
    "summary": {
      "tr": "RDP, VNC, SSH ve SPICE protokollerini tek arayüzde toplayan uzak masaüstü istemcisi.",
      "en": "A remote desktop client supporting RDP, VNC, SSH, SPICE, and other protocols in one place."
    },
    "description": {
      "tr": "Remmina, sekmeli oturumlar ve kaydedilebilir bağlantı profilleriyle farklı protokollerdeki sunuculara bağlanmanızı sağlar. Özellikle RDP ve VNC bağlantılarında yüksek çözünürlük ve pano paylaşımı sunar.",
      "en": "Remmina connects to servers over multiple protocols with tabbed sessions and saved profiles. It offers high-DPI rendering and clipboard sharing, especially for RDP and VNC."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install remmina",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install remmina",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://remmina.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `remmina` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "remmina",
            "desc": "Remmina uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `remmina` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "remmina",
            "desc": "Launch Remmina from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "mosh",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "Mosh",
    "license": "GPL-3.0",
    "url": "https://mosh.org/",
    "tags": [
      "SSH",
      "Uzak kabuk",
      "Mobil"
    ],
    "summary": {
      "tr": "Yüksek gecikmeli ve kopabilen ağlarda SSH oturumlarını akıcı tutan uzak kabuk istemcisi.",
      "en": "A remote terminal application that keeps SSH sessions responsive over high-latency and unreliable links."
    },
    "description": {
      "tr": "Mosh, istemci ve sunucu arasında durum tabanlı bir protokol kullanır; bağlantı kopsa bile oturum sunucuda korunur ve internet geri geldiğinde kaldığınız yerden devam eder. Yerel yankılama sayesinde yazma gecikmesini azaltır.",
      "en": "Mosh uses a stateful protocol so sessions survive connection drops and resume when the network returns. Local echo also reduces typing lag on slow links."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mosh",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mosh",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://mosh.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mosh` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mosh kullanici@sunucu",
            "desc": "Mosh oturumu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mosh` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mosh kullanici@sunucu",
            "desc": "Start a Mosh session"
          }
        ]
      }
    }
  },
  {
    "id": "iperf3",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "iperf3",
    "license": "BSD-3-Clause",
    "url": "https://software.es.net/iperf/",
    "tags": [
      "Bant genişliği",
      "Ölçüm",
      "Ağ"
    ],
    "summary": {
      "tr": "İki düğüm arasındaki TCP ve UDP bant genişliğini ölçen standart performans aracı.",
      "en": "The standard tool for measuring TCP and UDP bandwidth performance between two hosts."
    },
    "description": {
      "tr": "iperf3, sunucu ve istemci modunda çalışarak ağın gerçekleştirebildiği aktarım hızını, gecikmeyi ve kayıp oranını raporlar. Kablosuz bağlantıları ve VPN tünellerini karşılaştırmak için yaygın olarak kullanılır.",
      "en": "iperf3 runs in server and client modes to report actual throughput, latency, and loss. It is widely used to benchmark wireless links and VPN tunnels."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install iperf3",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install iperf3",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://software.es.net/iperf/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `iperf3` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "iperf3 -s",
            "desc": "Sunucu modunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `iperf3` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "iperf3 -s",
            "desc": "Start server mode"
          }
        ]
      }
    }
  },
  {
    "id": "httpie",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "HTTPie",
    "license": "BSD-3-Clause",
    "url": "https://httpie.io/",
    "tags": [
      "HTTP",
      "API",
      "CLI"
    ],
    "summary": {
      "tr": "İnsan dostu sözdizimi ve renkli çıktısıyla HTTP istekleri göndermeyi kolaylaştıran istemci.",
      "en": "A user-friendly HTTP client with expressive syntax, colourised output, and built-in JSON support."
    },
    "description": {
      "tr": "HTTPie, curl'e göre daha okunaklı komutlarla REST API'lerini test etmenizi sağlar; JSON gövdeleri otomatik biçimlendirir, başlıkları renklendirir ve oturumları kaydeder.",
      "en": "HTTPie tests REST APIs with more readable commands than curl, automatically formatting JSON bodies, colourising headers, and persisting sessions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install httpie",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install httpie",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://httpie.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "http GET https://example.com",
            "desc": "Basit bir GET isteği gönderir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "http GET https://example.com",
            "desc": "Send a simple GET request"
          }
        ]
      }
    }
  },
  {
    "id": "mtr",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "MTR",
    "license": "GPL-2.0",
    "url": "https://github.com/traviscross/mtr",
    "tags": [
      "Traceroute",
      "Ping",
      "Tanılama"
    ],
    "summary": {
      "tr": "ping ve traceroute'u canlı güncellenen bir tabloda birleştiren ağ tanılama aracı.",
      "en": "A network diagnostic tool that combines ping and traceroute into a live-updating table."
    },
    "description": {
      "tr": "MTR, hedefe giden her yönlendirici için paket kaybı, ortalama gecikme ve jitter değerlerini sürekli günceller. Bağlantı sorunlarının hangi atlamada başladığını görmek için idealdir.",
      "en": "MTR continuously reports packet loss, average latency, and jitter for every hop on the way to a target. It is ideal for pinpointing where a connection problem starts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mtr-tiny",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mtr",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/traviscross/mtr",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mtr` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mtr -rw hedef.com",
            "desc": "Rapor biçiminde çalıştırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mtr` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mtr -rw hedef.com",
            "desc": "Run in report mode"
          }
        ]
      }
    }
  },
  {
    "id": "apache2",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "Apache HTTP Server",
    "license": "Apache-2.0",
    "url": "https://httpd.apache.org/",
    "tags": [
      "Web sunucusu",
      "HTTP",
      "Modüller"
    ],
    "summary": {
      "tr": "Modüler yapısı ve geniş belge desteğiyle köklü açık kaynak web sunucusu.",
      "en": "A long-established open-source web server known for its modular architecture and extensive documentation."
    },
    "description": {
      "tr": "Apache HTTP Server; .htaccess dosyaları, sanal konaklar ve zengin modül ekosistemiyle dinamik siteler ve kurumsal uygulamalar için yaygın olarak kullanılır. Pardus ve Ubuntu'da apache2 paketiyle gelir.",
      "en": "Apache HTTP Server is widely used for dynamic sites and enterprise applications thanks to .htaccess files, virtual hosts, and a rich module ecosystem. On Pardus and Ubuntu it ships as the apache2 package."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install apache2",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install httpd",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://httpd.apache.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `apache2` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status apache2",
            "desc": "Servis durumunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `apache2` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status apache2",
            "desc": "Show service status"
          }
        ]
      }
    }
  },
  {
    "id": "lighttpd",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "lighttpd",
    "license": "BSD-3-Clause",
    "url": "https://www.lighttpd.net/",
    "tags": [
      "Web sunucusu",
      "Hafif",
      "Statik"
    ],
    "summary": {
      "tr": "Düşük bellek kullanımıyla statik dosya sunumunda öne çıkan hafif web sunucusu.",
      "en": "A lightweight web server optimised for serving static files with low memory usage."
    },
    "description": {
      "tr": "lighttpd, yüksek sayıda eşzamanlı bağlantıyı az kaynakla karşılamak için tasarlanmıştır. Gömülü sistemlerde, küçük sunucularda ve statik içerik dağıtımında hızlı bir FastCGI sunucusu olarak tercih edilir.",
      "en": "lighttpd is designed to handle many concurrent connections with minimal resources. It is a common choice for embedded systems, small servers, and static content delivery with FastCGI."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install lighttpd",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install lighttpd",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.lighttpd.net/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `lighttpd` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "lighttpd",
            "desc": "lighttpd uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `lighttpd` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "lighttpd",
            "desc": "Launch lighttpd from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "traefik",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "Traefik",
    "license": "MIT",
    "url": "https://traefik.io/",
    "tags": [
      "Ters vekil",
      "Konteyner",
      "Otomatik TLS"
    ],
    "summary": {
      "tr": "Konteyner ortamlarında dinamik yapılandırma ve otomatik TLS ile çalışan modern ters vekil.",
      "en": "A modern reverse proxy that discovers services dynamically and automates TLS in container environments."
    },
    "description": {
      "tr": "Traefik, Docker ve Kubernetes etiketlerinden servisleri otomatik keşfeder; gelen istekleri alan adı ve yola göre yönlendirir. Let's Encrypt sertifikalarını otomatik yenileyerek mikroservisleri dışa açmayı kolaylaştırır.",
      "en": "Traefik automatically discovers services from Docker and Kubernetes labels and routes requests by host and path. It renews Let's Encrypt certificates automatically, simplifying microservice exposure."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name traefik -p 80:80 -p 8080:8080 traefik:v3.0",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://traefik.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:8080` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f traefik",
            "desc": "Vekil günlüklerini izler"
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
            "cmd": "docker logs -f traefik",
            "desc": "Follow the proxy logs"
          }
        ]
      }
    }
  },
  {
    "id": "prometheus",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "Prometheus",
    "license": "Apache-2.0",
    "url": "https://prometheus.io/",
    "tags": [
      "İzleme",
      "Metrik",
      "Alert"
    ],
    "summary": {
      "tr": "Çekme modeliyle çalışan, zaman serisi veritabanına sahip açık kaynak izleme sistemi.",
      "en": "An open-source monitoring system with a time-series database and a pull-based metric collection model."
    },
    "description": {
      "tr": "Prometheus, dışa açılan metrik uç noktalarını düzenli aralıklarla çeker ve sorgulanabilir zaman serileri olarak depolar. PromQL dili ve Alertmanager entegrasyonuyla eşik tabanlı uyarılar tanımlanabilir.",
      "en": "Prometheus scrapes exposed metrics endpoints on a schedule and stores them as queryable time series. Its PromQL language and Alertmanager integration support threshold-based alerting."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name prometheus -p 9090:9090 prom/prometheus",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://prometheus.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:9090` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f prometheus",
            "desc": "Sunucu günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http://localhost:9090` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker logs -f prometheus",
            "desc": "Follow the server logs"
          }
        ]
      }
    }
  },
  {
    "id": "grafana",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "Grafana OSS",
    "license": "AGPL-3.0",
    "url": "https://grafana.com/oss/grafana/",
    "tags": [
      "Pano",
      "Grafik",
      "Metrik"
    ],
    "summary": {
      "tr": "Prometheus, PostgreSQL ve diğer kaynaklardan veri çekip panolarda görselleştiren analiz aracı.",
      "en": "An analytics and dashboarding tool that visualises metrics from Prometheus, SQL, and many other sources."
    },
    "description": {
      "tr": "Grafana; zaman serisi grafikleri, göstergeler ve uyarı kurallarıyla sistem ve uygulama metriklerini anlaşılır panolara dönüştürür. Hazır pano şablonları sayesinde hızlıca izlemeye başlayabilirsiniz.",
      "en": "Grafana turns infrastructure and application metrics into clear dashboards with time-series graphs, gauges, and alert rules. Ready-made dashboard templates help you start monitoring quickly."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name grafana -p 3000:3000 grafana/grafana",
        "hint": "docker"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://grafana.com/oss/grafana/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:3000` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f grafana",
            "desc": "Başlangıç bilgilerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http://localhost:3000` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker logs -f grafana",
            "desc": "Follow startup output"
          }
        ]
      }
    }
  },
  {
    "id": "uptime-kuma",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "Uptime Kuma",
    "license": "MIT",
    "url": "https://uptime.kuma.pet/",
    "tags": [
      "İzleme",
      "Çalışma süresi",
      "Bildirim"
    ],
    "summary": {
      "tr": "Web sitelerini ve servisleri izleyip kesintilerde bildirim gönderen kendi sunucunuza kurulabilen izleme aracı.",
      "en": "A self-hosted monitoring tool that tracks websites and services and alerts you when they go down."
    },
    "description": {
      "tr": "Uptime Kuma; HTTP, TCP, ping ve DNS kontrolleri tanımlamanıza, durum sayfaları oluşturmanıza ve Telegram, e-posta veya webhook ile uyarı almanıza olanak tanır. Sade arayüzüyle hızlıca kurulur.",
      "en": "Uptime Kuma lets you define HTTP, TCP, ping, and DNS checks, build status pages, and receive alerts via Telegram, email, or webhooks. Its simple UI makes setup quick."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name uptime-kuma -p 3001:3001 -v uptime-kuma:/app/data louislam/uptime-kuma:1",
        "hint": "docker"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://uptime.kuma.pet/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:3001` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f uptime-kuma",
            "desc": "Uygulama günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http://localhost:3001` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker logs -f uptime-kuma",
            "desc": "Follow the application logs"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "x2goclient",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "X2Go Client",
    "license": "GPL-2.0",
    "url": "https://wiki.x2go.org/",
    "tags": [
      "Uzak masaüstü",
      "SSH",
      "NX"
    ],
    "summary": {
      "tr": "NX teknolojisi ve SSH tüneli üzerinden uzak Linux masaüstlerine bağlanmak için istemci.",
      "en": "A client for connecting to remote Linux desktops over NX technology and SSH tunnels."
    },
    "description": {
      "tr": "X2Go Client; düşük bant genişliğinde bile akıcı grafik oturumları sunar, oturumları duraklatıp farklı cihazlardan devam ettirebilir. Yerel sürücü ve ses yönlendirmesiyle uzaktan çalışmayı kolaylaştırır.",
      "en": "X2Go Client provides responsive graphical sessions even on low bandwidth and supports pausing and resuming sessions from different devices. Local drive and audio forwarding make remote work easier."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install x2goclient",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install x2goclient",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.x2go.org/",
    "usage": {
      "tr": {
        "steps": [
          "X2Go Client uygulamasını uygulama menüsünden veya `x2goclient` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "x2goclient",
            "desc": "X2Go Client uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch X2Go Client from your application menu or with the `x2goclient` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "x2goclient",
            "desc": "Starts X2Go Client"
          }
        ]
      }
    }
  },
  {
    "id": "zerotier",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "ZeroTier",
    "license": "BSL-1.1",
    "url": "https://www.zerotier.com/",
    "tags": [
      "Mesh VPN",
      "Uzak erişim",
      "Ağ"
    ],
    "summary": {
      "tr": "Cihazları sanal bir yerel ağda birleştirerek uzaktan erişim sağlayan katman 2 mesh VPN.",
      "en": "A layer-2 mesh VPN that joins devices into a virtual local network for remote access."
    },
    "description": {
      "tr": "ZeroTier; NAT arkasındaki cihazlar arasında doğrudan şifreli bağlantılar kurar ve merkezi bir denetleyiciyle ağ üyeliğini yönetir. Sunucu, NAS veya uzak masaüstü erişiminde hızlı bir özel ağ oluşturur.",
      "en": "ZeroTier establishes direct encrypted connections between devices behind NAT and manages network membership through a central controller. It quickly creates a private network for servers, NAS, or remote desktops."
    },
    "install": [
      {
        "label": "Resmî kurulum betiği",
        "cmd": "curl -s https://install.zerotier.com | sudo bash",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.zerotier.com/",
    "usage": {
      "tr": {
        "steps": [
          "ZeroTier aracını uçbirimde `sudo zerotier-cli status` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "sudo zerotier-cli status",
            "desc": "ZeroTier uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the ZeroTier tool in a terminal with the `sudo zerotier-cli status` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "sudo zerotier-cli status",
            "desc": "Starts ZeroTier"
          }
        ]
      }
    }
  },
  {
    "id": "guacamole",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "Apache Guacamole",
    "license": "Apache-2.0",
    "url": "https://guacamole.apache.org/",
    "tags": [
      "Uzak masaüstü",
      "Web",
      "SSH"
    ],
    "summary": {
      "tr": "Tarayıcıdan RDP, VNC ve SSH oturumlarına erişim sağlayan istemcisiz uzak masaüstü geçidi.",
      "en": "A clientless remote desktop gateway that provides browser access to RDP, VNC, and SSH sessions."
    },
    "description": {
      "tr": "Apache Guacamole; sunucu tarafında protokolleri çevirerek kullanıcıların ek yazılım kurmadan tarayıcıdan uzak sistemlere bağlanmasını sağlar. Kimlik doğrulama, kayıt ve erişim politikaları guacd ve veritabanı bileşenleriyle yönetilir.",
      "en": "Apache Guacamole translates protocols on the server so users can reach remote systems from a browser without installing software. Authentication, recording, and access policies are managed with guacd and a database."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 8080:8080 --name guacamole guacamole/guacamole",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://guacamole.apache.org/doc/gug/",
    "usage": {
      "tr": {
        "steps": [
          "Apache Guacamole uygulamasını uygulama menüsünden veya `docker start guacamole` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start guacamole",
            "desc": "Apache Guacamole uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Apache Guacamole from your application menu or with the `docker start guacamole` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start guacamole",
            "desc": "Starts Apache Guacamole"
          }
        ]
      }
    }
  },
  {
    "id": "tcpdump",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "tcpdump",
    "license": "BSD-3-Clause",
    "url": "https://www.tcpdump.org/",
    "tags": [
      "Paket yakalama",
      "CLI",
      "Ağ"
    ],
    "summary": {
      "tr": "Ağ arayüzlerinden paket yakalayıp filtreleyerek trafiği incelemek için klasik komut satırı aracı.",
      "en": "The classic command-line tool for capturing and filtering packets from network interfaces."
    },
    "description": {
      "tr": "tcpdump; BPF filtreleriyle yalnızca ilgilendiğiniz trafiği yakalar, pcap dosyasına kaydeder veya Wireshark'ta incelemek üzere dışa aktarabilir. Sunucularda bağlantı sorunlarını hızlıca teşhis etmek için vazgeçilmezdir.",
      "en": "tcpdump captures only the traffic you care about using BPF filters and can save to pcap files for inspection in Wireshark. It is indispensable for quickly diagnosing connection problems on servers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tcpdump",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install tcpdump",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.tcpdump.org/",
    "usage": {
      "tr": {
        "steps": [
          "tcpdump aracını uçbirimde `tcpdump --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "tcpdump --version",
            "desc": "tcpdump uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the tcpdump tool in a terminal with the `tcpdump --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "tcpdump --version",
            "desc": "Starts tcpdump"
          }
        ]
      }
    }
  },
  {
    "id": "nethogs",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "NetHogs",
    "license": "GPL-2.0",
    "url": "https://github.com/raboof/nethogs",
    "tags": [
      "Bant genişliği",
      "Süreç",
      "İzleme"
    ],
    "summary": {
      "tr": "Bant genişliğini arayüz yerine süreç bazında gerçek zamanlı gösteren küçük izleme aracı.",
      "en": "A small monitor that shows bandwidth usage in real time per process rather than per interface."
    },
    "description": {
      "tr": "NetHogs; hangi uygulamanın ne kadar veri gönderip aldığını süreç adıyla birlikte listeler. Beklenmedik ağ kullanımının kaynağını bulmak veya arka plan güncellemelerini fark etmek için kullanışlıdır.",
      "en": "NetHogs lists how much data each application sends and receives alongside its process name. It is useful for finding unexpected network usage or spotting background updates."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nethogs",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nethogs",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/raboof/nethogs",
    "usage": {
      "tr": {
        "steps": [
          "NetHogs aracını uçbirimde `sudo nethogs` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "sudo nethogs",
            "desc": "NetHogs uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the NetHogs tool in a terminal with the `sudo nethogs` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "sudo nethogs",
            "desc": "Starts NetHogs"
          }
        ]
      }
    }
  },
  {
    "id": "bandwhich",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "bandwhich",
    "license": "MIT",
    "url": "https://github.com/imsnif/bandwhich",
    "tags": [
      "Bant genişliği",
      "Süreç",
      "Rust"
    ],
    "summary": {
      "tr": "Ağ bağlantılarını süreç, uzak adres ve bağlantı bazında canlı gösteren terminal aracı.",
      "en": "A terminal tool that displays network connections live by process, remote address, and connection."
    },
    "description": {
      "tr": "bandwhich; anlık indirme ve yükleme hızlarını süreçlere ve hedef adreslere ayırarak gösterir. Rust ile yazılmıştır ve düşük kaynak kullanımıyla sunucu veya masaüstünde ağ etkinliğini anlamayı kolaylaştırır.",
      "en": "bandwhich breaks down current download and upload rates by process and destination address. Written in Rust, it uses few resources and makes network activity easy to understand on servers or desktops."
    },
    "install": [
      {
        "label": "Cargo",
        "cmd": "cargo install bandwhich",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/imsnif/bandwhich",
    "usage": {
      "tr": {
        "steps": [
          "bandwhich aracını uçbirimde `sudo bandwhich` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "sudo bandwhich",
            "desc": "bandwhich uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the bandwhich tool in a terminal with the `sudo bandwhich` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "sudo bandwhich",
            "desc": "Starts bandwhich"
          }
        ]
      }
    }
  },
  {
    "id": "socat",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "socat",
    "license": "GPL-2.0",
    "url": "http://www.dest-unreach.org/socat/",
    "tags": [
      "Soket",
      "Tünel",
      "CLI"
    ],
    "summary": {
      "tr": "İki veri kanalı arasında bayt aktarımı yaparak soket, dosya ve aygıtları birbirine bağlayan çok yönlü araç.",
      "en": "A versatile relay that connects sockets, files, and devices by transferring bytes between two channels."
    },
    "description": {
      "tr": "socat; TCP, UDP, Unix soketleri, SSL, dosyalar ve seri portlar arasında köprü kurabilir. Hata ayıklama, port yönlendirme, sahte sunucu testleri ve kabuk bağlantılarında güçlü bir araçtır.",
      "en": "socat can bridge TCP, UDP, Unix sockets, SSL, files, and serial ports. It is a powerful tool for debugging, port forwarding, mock server tests, and shell connections."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install socat",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install socat",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "http://www.dest-unreach.org/socat/",
    "usage": {
      "tr": {
        "steps": [
          "socat aracını uçbirimde `socat -V` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "socat -V",
            "desc": "socat uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the socat tool in a terminal with the `socat -V` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "socat -V",
            "desc": "Starts socat"
          }
        ]
      }
    }
  },
  {
    "id": "haproxy",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "HAProxy",
    "license": "GPL-2.0",
    "url": "https://www.haproxy.org/",
    "tags": [
      "Yük dengeleyici",
      "TCP",
      "HTTP"
    ],
    "summary": {
      "tr": "Yüksek erişilebilirlik ve performans için TCP ve HTTP yük dengeleme yapan güvenilir sunucu.",
      "en": "A reliable TCP and HTTP load balancer built for high availability and performance."
    },
    "description": {
      "tr": "HAProxy; web ve uygulama sunucuları arasında trafiği dağıtır, sağlık kontrolleriyle arızalı arka uçları devre dışı bırakır ve TLS sonlandırma sunar. Yapılandırması sade bir metin dosyasıyla yönetilir.",
      "en": "HAProxy distributes traffic across web and application servers, removes unhealthy backends with health checks, and terminates TLS. Its configuration is managed through a simple text file."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install haproxy",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install haproxy",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.haproxy.org/",
    "usage": {
      "tr": {
        "steps": [
          "HAProxy aracını uçbirimde `haproxy -v` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "haproxy -v",
            "desc": "HAProxy uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the HAProxy tool in a terminal with the `haproxy -v` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "haproxy -v",
            "desc": "Starts HAProxy"
          }
        ]
      }
    }
  },
  {
    "id": "varnish",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "Varnish Cache",
    "license": "BSD-2-Clause",
    "url": "https://varnish-cache.org/",
    "tags": [
      "Önbellek",
      "HTTP",
      "Proxy"
    ],
    "summary": {
      "tr": "Web uygulamalarının önüne yerleştirilerek yanıtları önbelleğe alan yüksek hızlı HTTP hızlandırıcı.",
      "en": "A high-performance HTTP accelerator placed in front of web applications to cache responses."
    },
    "description": {
      "tr": "Varnish Cache; VCL yapılandırma diliyle önbellek kurallarını esnek biçimde tanımlamanıza olanak tanır. Statik ve sık kullanılan sayfaları bellekten sunarak arka uç yükünü ciddi biçimde azaltır.",
      "en": "Varnish Cache lets you define caching rules flexibly with the VCL configuration language. Serving static and frequently requested pages from memory greatly reduces backend load."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install varnish",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install varnish",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://varnish-cache.org/",
    "usage": {
      "tr": {
        "steps": [
          "Varnish Cache aracını uçbirimde `varnishd -V` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "varnishd -V",
            "desc": "Varnish Cache uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Varnish Cache tool in a terminal with the `varnishd -V` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "varnishd -V",
            "desc": "Starts Varnish Cache"
          }
        ]
      }
    }
  },
  {
    "id": "squid",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "Squid",
    "license": "GPL-2.0",
    "url": "http://www.squid-cache.org/",
    "tags": [
      "Proxy",
      "Önbellek",
      "Filtre"
    ],
    "summary": {
      "tr": "Web trafiğini önbelleğe alan ve erişim kurallarıyla yöneten önbellekli HTTP proxy sunucusu.",
      "en": "A caching HTTP proxy server that caches web traffic and manages access with rules."
    },
    "description": {
      "tr": "Squid; kurumsal ağlarda bant genişliğini azaltmak, web erişimini günlüklemek ve ACL kurallarıyla kısıtlamak için kullanılır. Farklı protokoller için önbellekleme ve kimlik doğrulama desteği sunar.",
      "en": "Squid is used in organisational networks to reduce bandwidth, log web access, and restrict sites with ACL rules. It supports caching and authentication across several protocols."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install squid",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install squid",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "http://www.squid-cache.org/",
    "usage": {
      "tr": {
        "steps": [
          "Squid aracını uçbirimde `squid -v` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "squid -v",
            "desc": "Squid uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Squid tool in a terminal with the `squid -v` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "squid -v",
            "desc": "Starts Squid"
          }
        ]
      }
    }
  },
  {
    "id": "gunicorn",
    "categoryId": "networking",
    "subcategoryId": "web-servers",
    "name": "Gunicorn",
    "license": "MIT",
    "url": "https://gunicorn.org/",
    "tags": [
      "WSGI",
      "Python",
      "Sunucu"
    ],
    "summary": {
      "tr": "Python web uygulamalarını üretim ortamında çalıştırmak için sağlam bir WSGI HTTP sunucusu.",
      "en": "A robust WSGI HTTP server for running Python web applications in production."
    },
    "description": {
      "tr": "Gunicorn; Django ve Flask gibi WSGI uygulamalarını birden fazla işçi süreciyle sunar, zaman aşımı ve yeniden yükleme gibi üretim ayarları sağlar. Genellikle Nginx veya Caddy arkasında çalıştırılır.",
      "en": "Gunicorn serves WSGI applications such as Django and Flask with multiple worker processes and production settings like timeouts and reloads. It is usually run behind Nginx or Caddy."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install gunicorn",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://gunicorn.org/",
    "usage": {
      "tr": {
        "steps": [
          "Gunicorn aracını uçbirimde `gunicorn --help` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "gunicorn --help",
            "desc": "Gunicorn uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Gunicorn tool in a terminal with the `gunicorn --help` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "gunicorn --help",
            "desc": "Starts Gunicorn"
          }
        ]
      }
    }
  },
  {
    "id": "ansible",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "Ansible",
    "license": "GPL-3.0",
    "url": "https://www.ansible.com/",
    "tags": [
      "Otomasyon",
      "Yapılandırma",
      "SSH"
    ],
    "summary": {
      "tr": "Ajan gerektirmeden SSH üzerinden sunucu yapılandırmasını ve dağıtım işlerini otomatikleştiren araç.",
      "en": "An agentless automation tool that manages server configuration and deployments over SSH."
    },
    "description": {
      "tr": "Ansible; YAML tabanlı playbook'lar ve modüllerle yazılım kurulumu, dosya dağıtımı, servis yönetimi ve bulut kaynaklarını kod olarak tanımlamanızı sağlar. Tekrarlanabilir altyapı yönetimi için idealdir.",
      "en": "Ansible uses YAML playbooks and modules to define package installation, file deployment, service management, and cloud resources as code. It is ideal for repeatable infrastructure management."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ansible",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ansible-core",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.ansible.com/",
    "usage": {
      "tr": {
        "steps": [
          "Ansible aracını uçbirimde `ansible --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "ansible --version",
            "desc": "Ansible uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Ansible tool in a terminal with the `ansible --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "ansible --version",
            "desc": "Starts Ansible"
          }
        ]
      }
    }
  },
  {
    "id": "nagios",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "Nagios Core",
    "license": "GPL-2.0",
    "url": "https://www.nagios.org/",
    "tags": [
      "İzleme",
      "Uyarı",
      "Sunucu"
    ],
    "summary": {
      "tr": "Sunucu, servis ve ağ cihazlarının durumunu eklentilerle izleyip uyarı üreten klasik izleme platformu.",
      "en": "A classic monitoring platform that checks servers, services, and network devices with plugins and raises alerts."
    },
    "description": {
      "tr": "Nagios Core; ana bilgisayar ve servis kontrollerini zamanlanmış biçimde çalıştırır, eşik aşımlarında e-posta veya komut tabanlı uyarılar gönderir. Web arayüzüyle durum geçmişi ve kesinti raporları sunar.",
      "en": "Nagios Core runs scheduled host and service checks and sends email or command-based alerts when thresholds are exceeded. Its web interface provides status history and outage reports."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nagios4",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nagios",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.nagios.org/",
    "usage": {
      "tr": {
        "steps": [
          "Nagios Core aracını uçbirimde `nagios4 -v` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "nagios4 -v",
            "desc": "Nagios Core uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Nagios Core tool in a terminal with the `nagios4 -v` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "nagios4 -v",
            "desc": "Starts Nagios Core"
          }
        ]
      }
    }
  },
  {
    "id": "vnstat",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "vnStat",
    "license": "GPL-2.0",
    "url": "https://humdi.net/vnstat/",
    "tags": [
      "Trafik",
      "Arayüz",
      "İstatistik"
    ],
    "summary": {
      "tr": "Ağ arayüzlerinin günlük, aylık ve yıllık trafik istatistiklerini arka planda kaydeden araç.",
      "en": "A tool that records daily, monthly, and yearly traffic statistics for network interfaces in the background."
    },
    "description": {
      "tr": "vnStat; sistemde kalıcı bir servis olarak çalışır ve arayüz başına alınan/gönderilen bayt miktarını veritabanında tutar. Komut satırından veya web arayüzüyle geçmiş kullanım grafiklerini inceleyebilirsiniz.",
      "en": "vnStat runs as a persistent system service and stores bytes received and sent per interface in a database. Usage history can be inspected from the command line or through a web interface."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install vnstat",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install vnstat",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://humdi.net/vnstat/",
    "usage": {
      "tr": {
        "steps": [
          "vnStat aracını uçbirimde `vnstat --help` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "vnstat --help",
            "desc": "vnStat uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the vnStat tool in a terminal with the `vnstat --help` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "vnstat --help",
            "desc": "Starts vnStat"
          }
        ]
      }
    }
  },
  {
    "id": "zabbix-agent",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "Zabbix Agent",
    "license": "AGPL-3.0",
    "url": "https://www.zabbix.com/",
    "tags": [
      "İzleme",
      "Ajan",
      "Metrik"
    ],
    "summary": {
      "tr": "Zabbix izleme sunucusuna sistem metriklerini toplayıp ileten hafif yerel ajan.",
      "en": "A lightweight local agent that collects and sends system metrics to a Zabbix monitoring server."
    },
    "description": {
      "tr": "Zabbix Agent; CPU, bellek, disk, ağ ve süreç bilgilerini pasif veya aktif kontrollerle toplar. Özel anahtarlar ve kullanıcı parametreleriyle uygulamaya özel metrikler de izlenebilir.",
      "en": "Zabbix Agent gathers CPU, memory, disk, network, and process data through passive or active checks. Custom keys and user parameters allow application-specific metrics to be monitored too."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install zabbix-agent",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install zabbix-agent",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.zabbix.com/",
    "usage": {
      "tr": {
        "steps": [
          "Zabbix Agent aracını uçbirimde `zabbix_agentd -V` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "zabbix_agentd -V",
            "desc": "Zabbix Agent uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Zabbix Agent tool in a terminal with the `zabbix_agentd -V` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "zabbix_agentd -V",
            "desc": "Starts Zabbix Agent"
          }
        ]
      }
    }
  },
  {
    "id": "putty",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "PuTTY",
    "license": "MIT",
    "url": "https://www.putty.org/",
    "tags": [
      "SSH",
      "Telnet",
      "Terminal"
    ],
    "summary": {
      "tr": "SSH, Telnet ve seri bağlantıları yönetmek için klasik istemci.",
      "en": "The classic client for managing SSH, Telnet and serial connections."
    },
    "description": {
      "tr": "PuTTY; SSH anahtar yönetimi, tünelleme, oturum kaydetme ve X11 yönlendirme gibi özelliklerle uzak sunuculara güvenli terminal erişimi sağlar.",
      "en": "PuTTY provides secure terminal access to remote servers with SSH key management, tunnelling, saved sessions and X11 forwarding."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install putty",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.chiark.greenend.org.uk/~sgtatham/putty/docs.html",
    "usage": {
      "tr": {
        "steps": [
          "Oturum kategorisinde hedef sunucunun adresini ve SSH portunu girin.",
          "Bağlan düğmesine basıp ana bilgisayar anahtarını onaylayın."
        ],
        "tips": [
          {
            "cmd": "putty",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Enter the target server address and SSH port in the Session category.",
          "Click Open and confirm the host key."
        ],
        "tips": [
          {
            "cmd": "putty",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "sunshine",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "Sunshine",
    "license": "GPL-3.0-only",
    "url": "https://app.lizardbyte.dev/Sunshine/",
    "tags": [
      "Oyun akışı",
      "Uzak masaüstü",
      "Yayın"
    ],
    "summary": {
      "tr": "Oyunlarınızı ve masaüstünüzü düşük gecikmeyle diğer cihazlara aktaran açık kaynak sunucu.",
      "en": "An open-source server that streams your games and desktop to other devices with low latency."
    },
    "description": {
      "tr": "Sunshine; ekran yakalama, donanım hızlandırmalı kodlama ve istemci eşleştirme özellikleriyle Moonlight uyumlu oyun akışı sunar. NVIDIA, AMD ve Intel kodlayıcılarını destekler.",
      "en": "Sunshine provides Moonlight-compatible game streaming with screen capture, hardware-accelerated encoding and client pairing. It supports NVIDIA, AMD and Intel encoders."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.lizardbyte.app.Sunshine",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.lizardbyte.dev/projects/sunshine/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve ilk kurulum sihirbazında kullanıcı adı ile parola belirleyin.",
          "İstemci cihazda görünen eşleştirme PIN'ini Sunshine arayüzüne girip yayını başlatın."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.lizardbyte.app.Sunshine",
            "desc": "Sunucuyu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and set a username and password in the first-run wizard.",
          "Enter the pairing PIN shown on the client device into Sunshine and start streaming."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.lizardbyte.app.Sunshine",
            "desc": "Start the server"
          }
        ]
      }
    }
  },
  {
    "id": "moonlight",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "Moonlight",
    "license": "GPL-3.0-or-later",
    "url": "https://moonlight-stream.org/",
    "tags": [
      "Oyun akışı",
      "Uzak masaüstü",
      "İstemci"
    ],
    "summary": {
      "tr": "Sunshine veya NVIDIA GameStream sunucularından oyun akışı alan açık kaynak istemci.",
      "en": "An open-source client that receives game streams from Sunshine or NVIDIA GameStream servers."
    },
    "description": {
      "tr": "Moonlight; aynı ağdaki uyumlu bir sunucuya bağlanarak oyunları ve masaüstünü düşük gecikmeyle oynatmanızı sağlar. Gamepad, klavye, fare ve çözünürlük ayarlarını destekler.",
      "en": "Moonlight connects to a compatible server on your network so you can play games and use the desktop with low latency. It supports gamepads, keyboard, mouse and resolution settings."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.moonlight_stream.Moonlight",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/moonlight-stream/moonlight-docs/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve aynı ağdaki Sunshine veya GameStream sunucusunu ekleyin.",
          "Eşleştirme PIN'ini sunucuya girip oyun veya masaüstü akışını başlatın."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.moonlight_stream.Moonlight",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add a Sunshine or GameStream server on the same network.",
          "Enter the pairing PIN on the server and start a game or desktop stream."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.moonlight_stream.Moonlight",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "mitmproxy",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "mitmproxy",
    "license": "MIT",
    "url": "https://mitmproxy.org/",
    "tags": [
      "HTTP",
      "TLS",
      "Araç"
    ],
    "summary": {
      "tr": "HTTP ve HTTPS trafiğini incelemek, yakalamak ve değiştirmek için etkileşimli araç seti.",
      "en": "An interactive toolkit for inspecting, capturing and modifying HTTP and HTTPS traffic."
    },
    "description": {
      "tr": "mitmproxy; terminal arayüzü `mitmproxy`, web arayüzü `mitmweb` ve betiklenebilir `mitmdump` araçlarını sunar. İstek ve yanıtları düzenleyerek hata ayıklama ve API testi yapmayı sağlar.",
      "en": "mitmproxy offers the `mitmproxy` terminal UI, the `mitmweb` web interface and the scriptable `mitmdump`. It lets you inspect and modify requests and responses for debugging and API testing."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user mitmproxy",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.mitmproxy.org/stable/",
    "usage": {
      "tr": {
        "steps": [
          "Trafiği yakalamak için `mitmproxy` komutunu çalıştırın.",
          "İstemcinin HTTP proxy ayarını 127.0.0.1:8080 yapın ve mitmproxy sertifikasını güvenilir olarak ekleyin."
        ],
        "tips": [
          {
            "cmd": "mitmweb",
            "desc": "Web arayüzünü açar"
          },
          {
            "cmd": "mitmdump",
            "desc": "Trafiği metin olarak akıtır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `mitmproxy` to start capturing traffic.",
          "Set the client's HTTP proxy to 127.0.0.1:8080 and trust the mitmproxy certificate."
        ],
        "tips": [
          {
            "cmd": "mitmweb",
            "desc": "Open the web interface"
          },
          {
            "cmd": "mitmdump",
            "desc": "Stream traffic as text"
          }
        ]
      }
    }
  },
  {
    "id": "ettercap-graphical",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "Ettercap",
    "license": "GPL-2.0-or-later",
    "url": "https://www.ettercap-project.org/",
    "tags": [
      "Ağ dinleme",
      "ARP",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Yerel ağda paket yakalama, filtreleme ve protokol analizi yapan klasik araç.",
      "en": "A classic tool for packet capture, filtering and protocol analysis on local networks."
    },
    "description": {
      "tr": "Ettercap; ağ trafiğini izlemek, protokol çözümlemek ve ARP tabanlı saldırı testleri yapmak için grafik ve metin arayüzleri sunar. Yalnızca yetkili ağlarda kullanılmalıdır.",
      "en": "Ettercap provides graphical and text interfaces for sniffing traffic, dissecting protocols and testing ARP-based attacks. Use it only on networks you are authorised to test."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ettercap-graphical",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.ettercap-project.org/documentation.html",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı yönetici yetkisiyle açın ve ağ arayüzünüzü seçin.",
          "Ana bilgisayar listesini tarayıp hedefleri belirleyerek izlemeyi başlatın."
        ],
        "tips": [
          {
            "cmd": "sudo ettercap -G",
            "desc": "Grafik arayüzü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app with administrator privileges and select your network interface.",
          "Scan the host list, choose targets and start sniffing."
        ],
        "tips": [
          {
            "cmd": "sudo ettercap -G",
            "desc": "Start the graphical interface"
          }
        ]
      }
    }
  },
  {
    "id": "icinga2",
    "categoryId": "networking",
    "subcategoryId": "observability",
    "name": "Icinga 2",
    "license": "GPL-2.0-or-later",
    "url": "https://icinga.com/",
    "tags": [
      "İzleme",
      "Uyarı",
      "Sunucu"
    ],
    "summary": {
      "tr": "Sunucu ve ağ servislerini izleyip uyarı üreten ölçeklenebilir izleme sistemi.",
      "en": "A scalable monitoring system that checks servers and network services and raises alerts."
    },
    "description": {
      "tr": "Icinga 2; ana bilgisayar ve servis denetimleri, esnek bildirim kuralları ve eklenti tabanlı kontrollerle altyapı izleme sağlar. Web arayüzü ve API üzerinden yönetilir.",
      "en": "Icinga 2 provides infrastructure monitoring with host and service checks, flexible notification rules and plugin-based checks. It is managed through its web interface and API."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install icinga2",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://icinga.com/docs/icinga-2/latest/",
    "usage": {
      "tr": {
        "steps": [
          "`sudo systemctl enable --now icinga2` komutuyla servisi etkinleştirip başlatın.",
          "Yapılandırmayı `/etc/icinga2/` altında düzenleyip `sudo icinga2 daemon -C` ile doğrulayın."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status icinga2",
            "desc": "Servis durumunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Enable and start the service with `sudo systemctl enable --now icinga2`.",
          "Edit configuration under `/etc/icinga2/` and validate it with `sudo icinga2 daemon -C`."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status icinga2",
            "desc": "Show service status"
          }
        ]
      }
    }
  },
  {
    "id": "termshark",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "Termshark",
    "license": "MIT",
    "url": "https://termshark.io/",
    "tags": [
      "Wireshark",
      "TUI",
      "Paket"
    ],
    "summary": {
      "tr": "Wireshark'ın paket analiz gücünü terminal arayüzüne taşıyan araç.",
      "en": "A tool that brings Wireshark's packet analysis power to a terminal interface."
    },
    "description": {
      "tr": "Termshark, tshark arka ucunu kullanarak pcap dosyalarını ve canlı yakalamaları terminalde incelemenizi sağlar. Wireshark benzeri filtreler ve paket ayrıntı panelleri sunar.",
      "en": "Termshark uses the tshark backend to inspect pcap files and live captures in the terminal. It offers Wireshark-style filters and packet detail panes."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install termshark",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://termshark.io/",
    "usage": {
      "tr": {
        "steps": [
          "`sudo termshark -i eth0` komutuyla bir ağ arayüzünde yakalamayı başlatın.",
          "Filtre yazıp paketleri ayrıntı panellerinde inceleyin."
        ],
        "tips": [
          {
            "cmd": "termshark -r dosya.pcap",
            "desc": "Kayıtlı pcap dosyasını açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Start a capture on an interface with `sudo termshark -i eth0`.",
          "Enter a filter and inspect packets in the detail panes."
        ],
        "tips": [
          {
            "cmd": "termshark -r file.pcap",
            "desc": "Open a saved pcap file"
          }
        ]
      }
    }
  },
  {
    "id": "tv-remote",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "TV Remote",
    "icon": "io.github.erenseymen.android-tv-remote",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/erenseymen/android-tv-remote",
    "tags": [
      "Ağ ve Sunucu Yönetimi",
      "Uzak Erişim",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Android TV'yi ağ üzerinden kontrol edin",
      "en": "Control an Android TV over the network"
    },
    "description": {
      "tr": "TV Remote, Android TV'nizi Linux masaüstünüzden kontrol etmenizi sağlar. Yerel ağınızdaki Android TV cihazlarını bulur, TV'de gösterilen PIN ile eşleşir (veya ADB ile bağlanır) ve kullanımı kolay bir kumanda arayüzü sunar.",
      "en": "TV Remote is an application that lets you control your Android TV from your Linux desktop. It discovers Android TV devices on your local network, pairs with them using a PIN shown on the TV (or connects via ADB), and provides an intuitive remote control interface."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.erenseymen.android-tv-remote",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/erenseymen/android-tv-remote",
    "usage": {
      "tr": {
        "steps": [
          "TV Remote uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.erenseymen.android-tv-remote",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.erenseymen.android-tv-remote",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch TV Remote from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.erenseymen.android-tv-remote",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.erenseymen.android-tv-remote",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "krdc",
    "categoryId": "networking",
    "subcategoryId": "remote-access",
    "name": "KRDC",
    "icon": "org.kde.krdc.desktop",
    "license": "GPL-2.0+",
    "url": "https://www.kde.org/applications/internet/krdc/",
    "tags": [
      "Ağ ve Sunucu Yönetimi",
      "Uzak Erişim",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Başka bir bilgisayara RDP veya VNC ile bağlanın",
      "en": "Connect with RDP or VNC to another computer"
    },
    "description": {
      "tr": "KDRC, uyumlu bir sunucu çalıştıran başka bir makinedeki masaüstü oturumunu görüntülemenize ve denetlemenize izin verir. VNC ve RDP desteklenir.",
      "en": "KRDC is a client application that allows you to view or even control the desktop session on another machine that is running a compatible server. VNC and RDP is supported."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.krdc.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=krdc",
    "usage": {
      "tr": {
        "steps": [
          "KRDC uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.krdc.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.krdc.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KRDC from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.krdc.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.krdc.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "zenmap",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "Zenmap",
    "icon": "org.nmap.Zenmap",
    "license": "GPL-2.0-only",
    "url": "https://nmap.org/",
    "tags": [
      "Ağ ve Sunucu Yönetimi",
      "Ağ Analizi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Nmap güvenlik tarayıcısı için grafiksel arayüz.",
      "en": "A cross-platform GUI for the Nmap Security Scanner"
    },
    "description": {
      "tr": "Nmap güvenlik tarayıcısı için grafiksel arayüz. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Zenmap is the official Nmap Security Scanner GUI. It is a multi-platform (Linux, Windows, Mac OS X, BSD, etc.) free and open source application which aims to make Nmap easy for beginners to use while providing advanced features for experienced Nmap users. Frequently used scans can be saved as profiles to make them easy to run repeatedly. A command creator allows interactive creation of Nmap command lines. Scan results can be saved and viewed later. Saved scan results can be compared with one another to see how they differ. The results of recent scans are stored in a searchable database."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.nmap.Zenmap",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://nmap.org/book/man.html",
    "usage": {
      "tr": {
        "steps": [
          "Zenmap uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.nmap.Zenmap",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.nmap.Zenmap",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Zenmap from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.nmap.Zenmap",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.nmap.Zenmap",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kismet",
    "categoryId": "networking",
    "subcategoryId": "network-analysis",
    "name": "Kismet",
    "icon": "",
    "license": "GPL-2.0-or-later",
    "url": "https://www.kismetwireless.net/",
    "summary": {
      "tr": "Kablosuz ağları, erişim noktalarını ve istemcileri keşfetmek için açık kaynak izleme ve analiz aracı.",
      "en": "Open-source wireless monitoring and analysis tool for discovering networks, access points and clients."
    },
    "description": {
      "tr": "Kismet, Wi-Fi ve diğer kablosuz protokolleri pasif olarak dinleyerek yakındaki erişim noktalarını, istemcileri ve protokol ayrıntılarını kaydeder. Web arayüzü, GPS desteği ve çoklu kaynak birleştirme özellikleriyle kablosuz ağ envanteri ve güvenlik denetimleri için kullanılır.",
      "en": "Kismet passively listens to Wi-Fi and other wireless protocols, recording nearby access points, clients and protocol details. With a web interface, GPS support and multi-source capture it is used for wireless inventory and security audits."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kismet",
        "hint": "apt"
      },
      {
        "label": "DNF (Fedora/RHEL)",
        "cmd": "sudo dnf install kismet",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.kismetwireless.net/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Kablosuz arayüzünüzü izleme moduna alın ve gerekli izinleri yapılandırın.",
          "Kismet servisini başlatıp web arayüzünden yakalanan ağları inceleyin.",
          "Yalnızca yetkili olduğunuz ağlarda toplama yapın ve kayıtları güvenle saklayın."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl start kismet",
            "desc": "Kismet servisini başlatır"
          },
          {
            "cmd": "sudo kismet --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Put your wireless interface into monitor mode and configure the required permissions.",
          "Start the Kismet service and inspect captured networks in the web interface.",
          "Capture only on networks you are authorised to test and store records securely."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl start kismet",
            "desc": "Starts the Kismet service"
          },
          {
            "cmd": "sudo kismet --help",
            "desc": "Shows command line options"
          }
        ]
      }
    },
    "tags": [
      "Ağ ve Sunucu Yönetimi",
      "Ağ Analizi",
      "Açık kaynak"
    ]
  }
]);
