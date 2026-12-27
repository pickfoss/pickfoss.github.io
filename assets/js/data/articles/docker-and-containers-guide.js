window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "docker-and-containers-guide",
    "category": "terminal-containers",
    "order": 29,
    "icon": "box",
    "tone": "ink",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 19,
    "level": {
      "tr": "Başlangıç",
      "en": "Beginner"
    },
    "title": {
      "tr": "Docker ve Konteynerlere Pratik Başlangıç: İmaj, Compose, Ağ, Güvenlik ve Podman",
      "en": "A Practical Introduction to Docker and Containers: Images, Compose, Networking, Security and Podman"
    },
    "summary": {
      "tr": "Konteynerlerin neden var olduğundan ilk Dockerfile'ınıza, Docker Compose ile çok servisli bir yığından hacim yedeklerine, ağ izolasyonundan rootless kurulum ve Podman'a kadar uygulamalı, güvenli bir başlangıç rehberi.",
      "en": "A hands-on, secure introduction from why containers exist to your first Dockerfile, a multi-service Docker Compose stack, volume backups, network isolation, rootless setup, and Podman."
    },
    "highlights": {
      "tr": [
        "İmaj, konteyner, hacim ve ağ kavramlarını net örneklerle anlama",
        "İngilizce yorumlu Dockerfile, Compose ve yedekleme komutları",
        "Rootless Docker, Podman ve konteyner güvenliği için kontrol listesi",
        "Sık karşılaşılan port, izin, disk ve çıkış kodlarını çözme"
      ],
      "en": [
        "Clear examples of images, containers, volumes, and networks",
        "Dockerfile, Compose, and backup commands with English comments",
        "A checklist for rootless Docker, Podman, and container security",
        "Fixes for common port, permission, disk, and exit-code problems"
      ]
    },
    "tags": {
      "tr": [
        "Docker",
        "Konteyner",
        "Docker Compose",
        "Podman",
        "Linux",
        "Güvenlik"
      ],
      "en": [
        "Docker",
        "Containers",
        "Docker Compose",
        "Podman",
        "Linux",
        "Security"
      ]
    },
    "sections": [
      {
        "id": "why-containers",
        "icon": "box",
        "title": {
          "tr": "Konteyner nedir, neden bu kadar yaygın?",
          "en": "What is a container and why is it so popular?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Konteyner, bir uygulamayı kütüphaneleri, çalışma zamanı ve yapılandırmasıyla birlikte paketleyen hafif ve taşınabilir bir çalışma ortamıdır. Sanal makineden farkı, kendi çekirdeğini taşımaması ve ana makinenin çekirdeğini diğer konteynerlerle paylaşmasıdır; bu yüzden saniyeler içinde başlar ve çok daha az bellek kullanır. “Benim bilgisayarımda çalışıyordu” sorununu azaltır, geliştirme, test ve üretim ortamlarının aynı imajdan çalışmasını sağlar.",
              "en": "A container is a lightweight, portable runtime that packages an application together with its libraries, runtime, and configuration. Unlike a virtual machine, it does not carry its own kernel and shares the host kernel with other containers; that is why it starts in seconds and uses far less memory. It reduces the “it worked on my machine” problem and lets development, test, and production run the same image."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Özellik",
                "Sanal makine",
                "Konteyner"
              ],
              "en": [
                "Feature",
                "Virtual machine",
                "Container"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Çekirdek",
                  "Kendi konuk çekirdeği",
                  "Ana makinenin çekirdeğini paylaşır"
                ],
                [
                  "Başlama süresi",
                  "Genellikle onlarca saniye",
                  "Genellikle 1 saniyenin altında"
                ],
                [
                  "Kaynak kullanımı",
                  "Yüksek; tam işletim sistemi kopyası",
                  "Düşük; yalnızca uygulama ve bağımlılıkları"
                ],
                [
                  "İzolasyon",
                  "Donanım seviyesinde güçlü",
                  "Süreç ve çekirdek özellikleriyle; yapılandırmaya duyarlı"
                ],
                [
                  "Taşınabilirlik",
                  "Hipervizöre bağlı",
                  "OCI imajlarıyla geniş platform desteği"
                ],
                [
                  "En uygun kullanım",
                  "Farklı işletim sistemi, güçlü izolasyon",
                  "Mikroservis, web uygulaması, otomasyon, geliştirme ortamı"
                ]
              ],
              "en": [
                [
                  "Kernel",
                  "Its own guest kernel",
                  "Shares the host kernel"
                ],
                [
                  "Startup time",
                  "Usually tens of seconds",
                  "Usually under a second"
                ],
                [
                  "Resource use",
                  "High; full operating system copy",
                  "Low; only the app and its dependencies"
                ],
                [
                  "Isolation",
                  "Strong at the hardware level",
                  "Process and kernel features; configuration-sensitive"
                ],
                [
                  "Portability",
                  "Tied to a hypervisor",
                  "Broad platform support through OCI images"
                ],
                [
                  "Best fit",
                  "Different operating systems, strong isolation",
                  "Microservices, web apps, automation, development environments"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Konteyner güvenlik sınırı değildir",
              "en": "A container is not a security boundary"
            },
            "text": {
              "tr": "Bir konteynerdeki işlem, çekirdek açığı veya yanlış yapılandırılmış ayrıcalıklı mod sayesinde ana makineye erişebilir. `--privileged`, `/var/run/docker.sock` bağlama ve root olarak çalışan konteynerler riski ciddi biçimde artırır. Güvenilmeyen kod çalıştıracaksanız konteynerin yanına rootless mod, salt-okunur dosya sistemi ve düşük ayrıcalıklar ekleyin; gerçek güvenlik izolasyonu gerekiyorsa sanal makine kullanın.",
              "en": "A process in a container can reach the host through a kernel bug or misconfigured privileges. `--privileged`, mounting `/var/run/docker.sock`, and running containers as root raise the risk significantly. If you run untrusted code, combine containers with rootless mode, a read-only filesystem, and reduced privileges; if you need real security isolation, use a virtual machine."
            }
          }
        ]
      },
      {
        "id": "core-concepts",
        "icon": "layers",
        "title": {
          "tr": "Temel kavramlar: imaj, konteyner, hacim, ağ ve kayıt defteri",
          "en": "Core concepts: image, container, volume, network, and registry"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Docker'ı öğrenmenin en kolay yolu, birbirine karışan dört kavramı ayırmaktır: imaj okunabilir bir tarif ve salt-okunur katmanlar bütünüdür; konteyner bu imajın çalışan örneğidir; hacim konteyner silinse bile verinin kalmasını sağlar; ağ ise konteynerlerin birbirleriyle ve dış dünyayla nasıl konuşacağını belirler. Bir imajı istediğiniz kadar konteynere dönüştürebilir, durdurabilir ve silebilirsiniz; imaj değişmez.",
              "en": "The easiest way to learn Docker is to separate four concepts that get mixed up: an image is a readable recipe made of immutable layers; a container is a running instance of that image; a volume keeps data even if the container is removed; and a network decides how containers talk to each other and the outside world. You can turn one image into any number of containers, stop them, and remove them; the image itself does not change."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "İmaj: Salt-okunur katmanlardan oluşan paket. `docker image ls` ile listelenir, `docker pull` ile kayıt defterinden indirilir.",
                "en": "Image: An immutable package of layers. Listed with `docker image ls` and downloaded from a registry with `docker pull`."
              },
              {
                "tr": "Konteyner: İmajın çalışan örneği. Kendi geçici yazılabilir katmanı, süreç alanı ve ağ arayüzü vardır.",
                "en": "Container: A running instance of an image with its own temporary writable layer, process namespace, and network interface."
              },
              {
                "tr": "Hacim (volume): Konteyner yaşam döngüsünden bağımsız kalıcı depolama; veritabanı ve yüklenen dosyalar için kullanılır.",
                "en": "Volume: Persistent storage independent of the container lifecycle; used for databases and uploaded files."
              },
              {
                "tr": "Ağ: Konteynerleri izole veya birbirine bağlı gruplar hâlinde çalıştıran sanal ağ katmanı; port yayınlama ile dışarı açılır.",
                "en": "Network: A virtual network layer that runs containers isolated or connected; publishing ports exposes them outside."
              },
              {
                "tr": "Kayıt defteri (registry): İmajların saklandığı yer (Docker Hub, GHCR, Quay veya kendi kayıt defteriniz).",
                "en": "Registry: Where images are stored (Docker Hub, GHCR, Quay, or your own registry)."
              },
              {
                "tr": "Dockerfile: İmajı adım adım oluşturan metin dosyası; her komut yeni bir katman oluşturur.",
                "en": "Dockerfile: A text file that builds an image step by step; each instruction creates a new layer."
              },
              {
                "tr": "Compose: Birden çok konteyneri, ağları ve hacimleri tek YAML dosyasında tanımlayıp yönetme aracı.",
                "en": "Compose: A tool to define and manage multiple containers, networks, and volumes in one YAML file."
              },
              {
                "tr": "OCI: Konteyner imajları ve çalışma zamanları için açık standart; Docker, Podman ve Kubernetes bu standart üzerinden uyumludur.",
                "en": "OCI: The open standard for container images and runtimes; Docker, Podman, and Kubernetes interoperate through it."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Docker ve Podman farkı kısaca",
              "en": "Docker versus Podman in short"
            },
            "text": {
              "tr": "Docker, arka planda sürekli çalışan bir servis (daemon) ve kullanıcı dostu bir CLI sunar. Podman ise daemon'sız çalışır, rootless kullanımı varsayılan olarak daha kolaydır ve `podman generate systemd` ya da Quadlet ile systemd servislerine dönüşebilir. Komutların çoğu aynıdır: `docker` yerine `podman` yazmak çoğu iş akışında yeterlidir; Compose dosyaları da `podman-compose` veya `podman compose` ile çalışır.",
              "en": "Docker provides a always-running background service (daemon) and a user-friendly CLI. Podman is daemonless, makes rootless use easier by default, and can convert to systemd services with `podman generate systemd` or Quadlet. Most commands are the same: replacing `docker` with `podman` works for many workflows, and Compose files run with `podman-compose` or `podman compose`."
            }
          }
        ]
      },
      {
        "id": "install-and-setup",
        "icon": "download",
        "title": {
          "tr": "Kurulum: Docker Engine, rootless mod ve Podman",
          "en": "Installation: Docker Engine, rootless mode, and Podman"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Docker Desktop yerine Linux'ta Docker Engine ve CLI eklentilerini kurmak daha hafif ve öngörülebilirdir. Dağıtımınızın resmî deposunu veya Docker'ın yönergelerini kullanın; rasgele indirilen kurulum betiklerini çalıştırmayın. Kurulumdan sonra kullanıcıyı `docker` grubuna eklemek pratik olsa da bu, o kullanıcıya ana makinede root yetkisiyle eşdeğer erişim vermek anlamına gelir. Daha güvenli seçenek rootless moddur; Podman'da ise rootless çalışma zaten normaldir.",
              "en": "On Linux, installing Docker Engine and the CLI plugins instead of Docker Desktop is lighter and more predictable. Use your distribution's official repository or Docker's instructions; do not run random install scripts. Adding your user to the `docker` group after installation is convenient, but it is equivalent to granting root-level access on the host. The safer option is rootless mode; with Podman, rootless operation is already the norm."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Docker Engine kurulumu ve doğrulama (Debian/Ubuntu örneği)",
              "en": "Install and verify Docker Engine (Debian/Ubuntu example)"
            },
            "text": "# Remove old conflicting packages\nsudo apt remove docker.io docker-doc docker-compose podman-docker containerd runc\n\n# Add Docker's official apt repository (Ubuntu example; see docs for Debian)\nsudo apt update\nsudo apt install ca-certificates curl gnupg\nsudo install -m 0755 -d /etc/apt/keyrings\ncurl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg\nsudo chmod a+r /etc/apt/keyrings/docker.gpg\necho \"deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable\" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null\nsudo apt update\nsudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin\n\n# Verify the installation\nsudo docker version\nsudo docker run hello-world",
            "note": {
              "tr": "Fedora'da `sudo dnf install docker-ce docker-compose-plugin` ve servis için `sudo systemctl enable --now docker` kullanılır. Arch'ta `sudo pacman -S docker docker-compose` ve yine `systemctl enable --now docker`. Komutları `sudo` olmadan kullanmak için ya kullanıcıyı `docker` grubuna ekleyin ya da rootless modu kurun.",
              "en": "On Fedora use `sudo dnf install docker-ce docker-compose-plugin` and `sudo systemctl enable --now docker`. On Arch use `sudo pacman -S docker docker-compose` and enable the service the same way. To run commands without `sudo`, either add your user to the `docker` group or install rootless mode."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Rootless Docker ve Podman kurulumu",
              "en": "Rootless Docker and Podman setup"
            },
            "text": "# Rootless Docker: install the helper, then run as your normal user\ndockerd-rootless-setuptool.sh install\nsystemctl --user enable --now docker\n\n# Verify that the daemon runs in rootless mode\ndocker info --format '{{.SecurityOptions}}'\n\n# Podman on Debian/Ubuntu or Fedora\nsudo apt install podman podman-compose\n# sudo dnf install podman podman-compose\n\n# Podman commands mirror Docker for common tasks\npodman run --rm hello-world\npodman ps -a",
            "note": {
              "tr": "Rootless modda 1024'ün altındaki portları yayınlamak için `sysctl net.ipv4.ip_unprivileged_port_start=80` veya yardımcı araçlar gerekir. Rootless Docker bazı volume izinleri ve cgroup ayarlarında ek yapılandırma isteyebilir; kurumsal ortamda test edin.",
              "en": "Publishing ports below 1024 in rootless mode needs `sysctl net.ipv4.ip_unprivileged_port_start=80` or helper tools. Rootless Docker may require extra configuration for some volume permissions and cgroup settings; test it in your environment."
            }
          }
        ]
      },
      {
        "id": "first-containers",
        "icon": "terminal",
        "title": {
          "tr": "İlk konteynerler: çalıştırma, durdurma, günlükler ve temizlik",
          "en": "First containers: running, stopping, logs, and cleanup"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir konteyneri başlatmak için imaj adını ve varsa sürüm etiketini vermek yeterlidir. Etiket vermezseniz `:latest` kullanılır; bu üretimde beklenmedik güncellemelere yol açtığı için sürüm veya sindirim (digest) sabitlemek daha güvenlidir. Aşağıdaki örnekte nginx web sunucusunu 8080 portunda başlatıp durduruyoruz; tüm komutlar aynı mantıkla diğer imajlara uygulanır.",
              "en": "Starting a container requires only the image name and, optionally, a version tag. Without a tag you get `:latest`, which can cause unexpected updates in production; pinning a version or digest is safer. In the example below we start an nginx web server on port 8080 and then stop it; the same logic applies to any other image."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Konteyner yaşam döngüsü komutları",
              "en": "Container lifecycle commands"
            },
            "text": "# Download the image explicitly (optional; run will pull it automatically)\ndocker pull nginx:alpine\n\n# Run nginx in the background, map host port 8080 to container port 80\ndocker run -d --name web -p 8080:80 nginx:alpine\n\n# List running containers and see the mapped ports\ndocker ps\n\n# Follow logs and test the web server\ncurl http://localhost:8080\ndocker logs -f web\n\n# Open a shell inside the running container\ndocker exec -it web sh\n\n# Stop and remove the container (the image stays on disk)\ndocker stop web\ndocker rm web\n\n# Remove the image if you no longer need it\ndocker rmi nginx:alpine",
            "note": {
              "tr": "`docker run` komutuna `--rm` eklerseniz konteyner durduğunda otomatik silinir; geçici denemeler için idealdir. Kalıcı veri gerekiyorsa `-v` veya `--mount` ile hacim bağlayın; aksi hâlde konteyner silinince içindeki veriler de gider.",
              "en": "Add `--rm` to `docker run` to remove the container automatically when it stops; ideal for throwaway tests. For persistent data use `-v` or `--mount` to attach a volume; otherwise the data disappears when the container is removed."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Komut",
                "Görevi"
              ],
              "en": [
                "Command",
                "Purpose"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`docker ps -a`",
                  "Çalışan ve durmuş tüm konteynerleri listeler."
                ],
                [
                  "`docker logs --tail 100 -f <ad>`",
                  "Son 100 satırı ve canlı akışı gösterir."
                ],
                [
                  "`docker inspect <ad>`",
                  "Ağ, bağlar, ortam değişkenleri ve durum bilgisini JSON olarak verir."
                ],
                [
                  "`docker stats`",
                  "Çalışan konteynerlerin CPU, bellek ve ağ kullanımını canlı gösterir."
                ],
                [
                  "`docker exec -it <ad> sh`",
                  "Çalışan konteynerde etkileşimli kabuk açar."
                ],
                [
                  "`docker cp dosya <ad>:/yol`",
                  "Konteyner ile ana makine arasında dosya kopyalar."
                ],
                [
                  "`docker image prune`",
                  "Etiketsiz kullanılmayan imajları temizler; `-a` tüm kullanılmayanları siler."
                ]
              ],
              "en": [
                [
                  "`docker ps -a`",
                  "Lists running and stopped containers."
                ],
                [
                  "`docker logs --tail 100 -f <name>`",
                  "Shows the last 100 lines and follows the stream."
                ],
                [
                  "`docker inspect <name>`",
                  "Returns network, mounts, environment, and state as JSON."
                ],
                [
                  "`docker stats`",
                  "Shows live CPU, memory, and network usage of running containers."
                ],
                [
                  "`docker exec -it <name> sh`",
                  "Opens an interactive shell inside a running container."
                ],
                [
                  "`docker cp file <name>:/path`",
                  "Copies files between the host and the container."
                ],
                [
                  "`docker image prune`",
                  "Removes dangling images; `-a` removes all unused images."
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "dockerfile",
        "icon": "code",
        "title": {
          "tr": "İlk Dockerfile: küçük, sürdürülebilir ve root olmayan imaj",
          "en": "Your first Dockerfile: small, maintainable, and non-root"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Dockerfile yazarken amaç en kısa dosya değil, katmanları doğru sıralanmış, sürümü sabitlenmiş ve en az yetkiyle çalışan bir imaj üretmektir. Bağımlılık dosyalarını kaynak koddan önce kopyalamak derleme önbelleğini korur; `USER` ile root dışı kullanıcıya geçmek konteyner kaçışlarının etkisini azaltır. Aşağıdaki örnek, standart kütüphaneyle çalışan minik bir Python HTTP sunucusunu paketler; gerçek projede `requirements.txt` ve çok aşamalı derleme ekleyebilirsiniz.",
              "en": "The goal when writing a Dockerfile is not the shortest file but an image with correctly ordered layers, pinned versions, and least privilege. Copying dependency files before source code preserves the build cache; switching to a non-root user with `USER` limits the impact of container escapes. The example below packages a tiny Python HTTP server from the standard library; in a real project you can add `requirements.txt` and a multi-stage build."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "app.py — örnek uygulama",
              "en": "app.py — example application"
            },
            "text": "from http.server import BaseHTTPRequestHandler, HTTPServer\n\nclass Handler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"text/plain; charset=utf-8\")\n        self.end_headers()\n        self.wfile.write(b\"Hello from a container!\\n\")\n\nif __name__ == \"__main__\":\n    HTTPServer((\"0.0.0.0\", 8000), Handler).serve_forever()"
          },
          {
            "type": "code",
            "label": {
              "tr": "Dockerfile ve .dockerignore",
              "en": "Dockerfile and .dockerignore"
            },
            "text": "# Dockerfile\n# Start from a small, pinned base image\nFROM python:3.12-slim\n\n# Create an unprivileged user with a fixed UID\nRUN useradd --create-home --uid 10001 appuser\nWORKDIR /app\n\n# Copy only the application file; .dockerignore excludes the rest\nCOPY app.py .\n\nUSER appuser\nEXPOSE 8000\nCMD [\"python\", \"app.py\"]\n\n# .dockerignore\n.git\n.env\n__pycache__\n*.pyc\nnode_modules\ntmp\nREADME.md",
            "note": {
              "tr": "Sabit bir UID kullanmak, bağlanan hacimlerde izin sorunlarını öngörülebilir kılar. Gerçek projelerde `python:3.12-slim` etiketini sindirimle sabitleyin (`python@sha256:...`) ve düzenli güncellemeleri planlayın.",
              "en": "Using a fixed UID makes permission behavior on mounted volumes predictable. In real projects pin the `python:3.12-slim` tag by digest (`python@sha256:...`) and plan regular updates."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "İmajı derleme, etiketleme ve çalıştırma",
              "en": "Build, tag, and run the image"
            },
            "text": "# Build an image with a descriptive name and version tag\ndocker build -t hello-container:1.0 .\n\n# List local images and their sizes\ndocker image ls\n\n# Run in the background, mapping container port 8000 to host port 8080\ndocker run -d --name hello -p 8080:8000 hello-container:1.0\n\n# Test the response, then stop and remove the container\ncurl http://localhost:8080\ndocker logs hello\ndocker stop hello\ndocker rm hello",
            "note": {
              "tr": "Her `docker build` çıktısını okumayı alışkanlık yapın; `Using cache` satırları hangi katmanların yeniden kullanıldığını gösterir. İmaj boyutu beklenenden büyükse `.dockerignore` eksik veya `COPY . .` gereksiz dosyaları içeri alıyor olabilir.",
              "en": "Get into the habit of reading every `docker build` output; `Using cache` lines show which layers were reused. If the image is larger than expected, `.dockerignore` is missing or `COPY . .` is pulling in unnecessary files."
            }
          }
        ]
      },
      {
        "id": "compose",
        "icon": "layers",
        "title": {
          "tr": "Docker Compose: çok servisli yığını tek dosyada yönetmek",
          "en": "Docker Compose: managing a multi-service stack in one file"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Gerçek uygulamalar genellikle bir web sunucusu, bir veritabanı ve bazen bir önbellek veya ters vekilden oluşur. Bunları tek tek `docker run` ile başlatmak, ağları ve hacimleri elle bağlamak hataya açıktır. Compose, tüm servisleri `compose.yaml` içinde tanımlar; tek komutla başlatır, durdurur ve günlüklerini topluca gösterir. Aşağıdaki örnekte nginx ve PostgreSQL birlikte çalışır; parola ortam değişkeni yerine dosya tabanlı secret ile verilir.",
              "en": "Real applications usually consist of a web server, a database, and sometimes a cache or reverse proxy. Starting them one by one with `docker run` and wiring networks and volumes by hand is error-prone. Compose defines all services in `compose.yaml`; one command starts them, stops them, and shows their logs together. In the example below nginx and PostgreSQL run together; the password is supplied through a file-based secret instead of an environment variable."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "compose.yaml — web ve PostgreSQL örneği",
              "en": "compose.yaml — web and PostgreSQL example"
            },
            "text": "services:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"127.0.0.1:8080:80\"\n    volumes:\n      - ./site:/usr/share/nginx/html:ro\n    restart: unless-stopped\n    depends_on:\n      db:\n        condition: service_healthy\n\n  db:\n    image: postgres:17-alpine\n    restart: unless-stopped\n    environment:\n      POSTGRES_DB: app\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD_FILE: /run/secrets/db_password\n    secrets:\n      - db_password\n    volumes:\n      - db_data:/var/lib/postgresql/data\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U app -d app\"]\n      interval: 10s\n      timeout: 5s\n      retries: 5\n\nvolumes:\n  db_data:\n\nsecrets:\n  db_password:\n    file: ./db_password.txt",
            "note": {
              "tr": "`db_password.txt` dosyasını yalnızca sahibinizin okuyabileceği izinlerle oluşturun (`chmod 600`) ve sürüm kontrolüne eklemeyin. Portu `127.0.0.1:8080:80` biçiminde bağlamak servisi yalnızca yerel ağa açar; internete Caddy veya Traefik gibi bir ters vekil üzerinden HTTPS ile açın.",
              "en": "Create `db_password.txt` with owner-only permissions (`chmod 600`) and do not commit it. Binding the port as `127.0.0.1:8080:80` exposes the service only locally; publish it to the internet through a reverse proxy such as Caddy or Traefik with HTTPS."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Compose komutları",
              "en": "Compose commands"
            },
            "text": "# Validate the file before starting anything\ndocker compose config\n\n# Start all services in the background\ndocker compose up -d\n\n# Show service status and follow the web logs\ndocker compose ps\ndocker compose logs -f web\n\n# Run a command inside a service container\ndocker compose exec db psql -U app -d app\n\n# Stop and remove containers while keeping named volumes\ndocker compose down\n\n# Stop and remove containers AND named volumes (destroys database data)\n# docker compose down -v",
            "note": {
              "tr": "Compose v2 `docker compose` (boşluklu) biçimindedir; eski `docker-compose` komutundan farklıdır. `down` komutu varsayılan olarak hacimleri silmez; `-v` eklemek veritabanını da siler. Güncelleme öncesi mutlaka yedek alın.",
              "en": "Compose v2 uses `docker compose` (with a space), not the old `docker-compose` command. `down` does not remove named volumes by default; adding `-v` also deletes the database. Always back up before upgrading."
            }
          }
        ]
      },
      {
        "id": "volumes-and-backups",
        "icon": "archive",
        "title": {
          "tr": "Hacimler, veri kalıcılığı ve yedekleme",
          "en": "Volumes, data persistence, and backups"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir konteynerin yazılabilir katmanı geçicidir; konteyner silindiğinde oradaki veri de gider. Kalıcı veriyi iki yolla saklarsınız: adlandırılmış hacimler (Docker'ın yönettiği, örneğin `/var/lib/docker/volumes` altında duran alanlar) veya ana makinedeki bir klasöre bağlanan bind mount'lar. Veritabanı, yüklenen dosyalar ve uygulama durumu için adlandırılmış hacim; yapılandırma dosyaları ve geliştirme sırasında canlı düzenlenen kaynak kod için bind mount uygundur.",
              "en": "A container's writable layer is ephemeral; when the container is removed, its data goes with it. You persist data in two ways: named volumes managed by Docker (stored under `/var/lib/docker/volumes`, for example) or bind mounts that map a host directory into the container. Named volumes fit databases, uploads, and application state; bind mounts fit configuration files and source code edited live during development."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Tür",
                "Artısı",
                "Dikkat"
              ],
              "en": [
                "Type",
                "Advantage",
                "Watch out"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Adlandırılmış hacim",
                  "Taşınabilir, Docker tarafından yönetilir, izinleri daha öngörülebilir.",
                  "Yedeği otomatik değildir; düzenli olarak dışa aktarın."
                ],
                [
                  "Bind mount",
                  "Ana makinedeki dosyalara doğrudan erişim; yapılandırma ve geliştirme için pratik.",
                  "Konteyner içindeki kullanıcı ile dosya sahibi uyuşmazsa izin hatası; hassas ana makine yollarını bağlamayın."
                ],
                [
                  "tmpfs",
                  "Bellekte tutulur, diskte iz bırakmaz; geçici gizli veriler için.",
                  "Yeniden başlatmada silinir; boyut sınırı koyun."
                ]
              ],
              "en": [
                [
                  "Named volume",
                  "Portable, managed by Docker, more predictable permissions.",
                  "Backups are not automatic; export it regularly."
                ],
                [
                  "Bind mount",
                  "Direct access to host files; convenient for config and development.",
                  "Permission errors when container UID and file owner differ; do not mount sensitive host paths."
                ],
                [
                  "tmpfs",
                  "Stored in memory, leaves nothing on disk; for temporary secrets.",
                  "Lost on restart; set a size limit."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Veritabanı ve hacim yedekleme / geri yükleme",
              "en": "Database and volume backup / restore"
            },
            "text": "# Logical PostgreSQL backup (best for database consistency)\ndocker compose exec -T db pg_dump -U app app > backup-$(date +%F).sql\n\n# Restore a logical backup into the running database\ndocker compose exec -T db psql -U app -d app < backup-YYYY-MM-DD.sql\n\n# Archive a named Docker volume to a compressed file\ndocker run --rm -v app_db_data:/data:ro -v \"$PWD\":/backup alpine \\\n  tar czf /backup/db-data-$(date +%F).tar.gz -C /data .\n\n# Restore an archived volume into a fresh, empty volume\ndocker run --rm -v app_db_data:/data -v \"$PWD\":/backup alpine \\\n  sh -c \"tar xzf /backup/db-data-YYYY-MM-DD.tar.gz -C /data\"",
            "note": {
              "tr": "Çalışan bir veritabanının dosya kopyasını almak bozuk yedek üretebilir; mümkünse `pg_dump`, `mysqldump` veya uygulamanın kendi yedek aracını kullanın. Yedek dosyalarını şifreleyin veya yalnızca sahibin okuyabileceği izinlerle saklayın; sitedeki 3-2-1 kuralına göre ikinci bir kopyayı başka bir cihazda tutun.",
              "en": "Copying a running database's files can produce a corrupt backup; prefer `pg_dump`, `mysqldump`, or the application's own backup tool. Encrypt backup files or keep them owner-readable only, and follow the site's 3-2-1 rule by keeping a second copy on another device."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "`down -v` ve `prune --volumes` veri siler",
              "en": "`down -v` and `prune --volumes` delete data"
            },
            "text": {
              "tr": "`docker compose down -v` ve `docker system prune --volumes` komutları kullanılmayan hacimleri kalıcı olarak siler; geri alma düğmesi yoktur. Bu komutları çalıştırmadan önce hangi hacimlerin silineceğini `docker volume ls` ve `docker volume inspect` ile kontrol edin. Üretim verisi olan bir makinede `prune --volumes` komutunu asla otomatik betiklere koymayın.",
              "en": "`docker compose down -v` and `docker system prune --volumes` permanently delete unused volumes; there is no undo. Before running them, check which volumes will go with `docker volume ls` and `docker volume inspect`. Never put `prune --volumes` into automated scripts on a machine with production data."
            }
          }
        ]
      },
      {
        "id": "networks",
        "icon": "network",
        "title": {
          "tr": "Ağlar, portlar ve ters vekil mantığı",
          "en": "Networks, ports, and reverse proxy basics"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Docker varsayılan olarak her konteynere kendi köprü ağında (bridge) bir IP verir, ancak bu varsayılan ağda konteynerler birbirini DNS adıyla kolayca bulamaz. Kullanıcı tanımlı bir ağ oluşturduğunuzda servis adları otomatik DNS kaydı olur; örneğin `web` konteyneri `db:5432` adresine bağlanabilir. Yalnızca dışarıdan erişilecek servisin portunu `127.0.0.1` veya genel arayüze yayınlayın; veritabanı portunu dışarı açmayın.",
              "en": "By default Docker gives each container an IP on its own bridge network, but on that default network containers cannot easily find each other by DNS name. When you create a user-defined network, service names become automatic DNS records; for example the `web` container can reach `db:5432`. Publish only the port of a service that must be reached from outside, bound to `127.0.0.1` or a public interface; do not expose the database port."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Kullanıcı tanımlı ağ ve servis keşfi",
              "en": "User-defined network and service discovery"
            },
            "text": "# Create a dedicated network for the application stack\ndocker network create app-net\n\n# Start two containers on the same network\ndocker run -d --name web --network app-net nginx:alpine\ndocker run -d --name cache --network app-net redis:alpine\n\n# From another container on the same network, resolve services by name\ndocker run --rm --network app-net curlimages/curl:latest curl -s http://web\n\n# Inspect network membership and remove it when unused\ndocker network inspect app-net\ndocker network rm app-net",
            "note": {
              "tr": "Compose dosyasında ayrı bir `networks:` tanımı yapmazsanız Compose proje adına göre kendi kullanıcı tanımlı ağını oluşturur. Aynı ağdaki tüm servisler birbirine erişebilir; hassas servisleri ayrı ağlara bölerek yatay erişimi azaltın.",
              "en": "If a Compose file does not define a separate `networks:` section, Compose creates its own user-defined network named after the project. Every service on the same network can reach the others; reduce lateral access by placing sensitive services on separate networks."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ağ modu",
                "Kullanım",
                "Risk"
              ],
              "en": [
                "Network mode",
                "Use",
                "Risk"
              ]
            },
            "rows": {
              "tr": [
                [
                  "bridge (varsayılan)",
                  "Tek konteyner, dışarıya port yayınlama.",
                  "Varsayılan ağda otomatik DNS yoktur; izole kullanımda kullanıcı ağı tercih edin."
                ],
                [
                  "user-defined bridge",
                  "Çok konteynerli uygulamalar, servis adıyla erişim.",
                  "Aynı ağdaki servisler birbirine güvenmemeli; segmentlere ayırın."
                ],
                [
                  "host",
                  "Yüksek performans veya yalnızca Linux'a özel ağ araçları.",
                  "Konteyner ana makinenin ağ yığınını doğrudan kullanır; izolasyon kalmaz."
                ],
                [
                  "none",
                  "Ağ erişimi olmayan toplu işlemler.",
                  "Dışarıdan veya içeriden ağ gerekmiyorsa en güvenli seçenek."
                ]
              ],
              "en": [
                [
                  "bridge (default)",
                  "Single container, publishing ports outside.",
                  "The default network has no automatic DNS; prefer a user-defined network for isolation."
                ],
                [
                  "user-defined bridge",
                  "Multi-container apps, access by service name.",
                  "Services on the same network should not trust each other blindly; segment them."
                ],
                [
                  "host",
                  "High performance or Linux-only network tools.",
                  "The container uses the host network stack directly; there is no isolation."
                ],
                [
                  "none",
                  "Batch jobs that need no network access.",
                  "The safest option when no network is needed."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "HTTPS'i ters vekile bırakın",
              "en": "Leave HTTPS to a reverse proxy"
            },
            "text": {
              "tr": "Uygulamanın içine sertifika yönetimi gömmek yerine Caddy veya Traefik gibi bir ters vekili aynı Compose yığınına ekleyin. Yalnızca ters vekil 80/443 portlarını yayınlasın; diğer servisler yalnızca iç ağda kalsın. Caddy otomatik Let's Encrypt sertifikası alır; yapılandırmasını sürüm kontrolüne ekleyip güncel tutun. Ev sunucusu için ayrıntılı kurulum sitedeki ev sunucusu rehberinde var.",
              "en": "Instead of embedding certificate management in the application, add a reverse proxy such as Caddy or Traefik to the same Compose stack. Publish 80/443 only on the reverse proxy; keep other services internal. Caddy obtains Let's Encrypt certificates automatically; keep its configuration version-controlled and up to date. The home-server guide on this site covers a detailed setup."
            }
          }
        ]
      },
      {
        "id": "security",
        "icon": "shield-check",
        "title": {
          "tr": "Konteyner güvenliği: en az yetki ve izolasyon",
          "en": "Container security: least privilege and isolation"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Konteynerleri üretimde çalıştıracaksanız varsayılan ayarlarla yetinmeyin. İmajı sürüm veya sindirimle sabitleyin, küçük bir taban imaj seçin, uygulamayı root olmayan kullanıcıyla çalıştırın, gereksiz Linux yeteneklerini kaldırın ve kaynak sınırları koyun. Bu adımlar hem yanlışlıkla dışarı açılan bir servisin etkisini hem de bir güvenlik açığının konteynerden ana makineye yayılma ihtimalini azaltır.",
              "en": "If you run containers in production, do not settle for defaults. Pin the image by version or digest, choose a small base image, run the app as a non-root user, drop unnecessary Linux capabilities, and set resource limits. These steps reduce both the blast radius of an accidentally exposed service and the chance that a vulnerability spreads from the container to the host."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "İmaj etiketi sabit mi (`nginx:alpine` yerine sürüm veya `@sha256:` sindirimi)?",
                "en": "Is the image tag pinned (a version or `@sha256:` digest instead of `nginx:alpine`)?"
              },
              {
                "tr": "Dockerfile sonunda `USER` ile root olmayan kullanıcıya geçiliyor mu?",
                "en": "Does the Dockerfile switch to a non-root user with `USER`?"
              },
              {
                "tr": "`--privileged` kullanılmıyor, `/var/run/docker.sock` gereksiz yere bağlanmıyor mu?",
                "en": "Are you avoiding `--privileged` and unnecessary `/var/run/docker.sock` mounts?"
              },
              {
                "tr": "Parolalar ve API anahtarları ortam değişkeni yerine Docker secret veya salt-okunur dosyayla veriliyor mu?",
                "en": "Are passwords and API keys supplied through Docker secrets or read-only files instead of environment variables?"
              },
              {
                "tr": "Gereksiz yetenekler kaldırıldı mı (`--cap-drop=ALL`), `no-new-privileges` açık mı?",
                "en": "Are unnecessary capabilities dropped (`--cap-drop=ALL`) and `no-new-privileges` enabled?"
              },
              {
                "tr": "CPU, bellek ve süreç sayısı sınırları (`--cpus`, `--memory`, `--pids-limit`) var mı?",
                "en": "Are CPU, memory, and process limits (`--cpus`, `--memory`, `--pids-limit`) set?"
              },
              {
                "tr": "İmajlar `trivy` gibi bir araçla düzenli taranıyor ve temel imajlar güncelleniyor mu?",
                "en": "Are images scanned regularly with a tool such as `trivy`, and are base images updated?"
              },
              {
                "tr": "Mümkünse rootless Docker veya Podman kullanılıyor mu?",
                "en": "If possible, are you using rootless Docker or Podman?"
              }
            ]
          },
          {
            "type": "code",
            "label": {
              "tr": "Sertleştirilmiş konteyner çalıştırma ve imaj tarama",
              "en": "Running a hardened container and scanning images"
            },
            "text": "# Run a container with reduced privileges and resource limits\n# (the tmpfs mounts may need adjustment for the specific image)\ndocker run -d --name web-hardened \\\n  --read-only --tmpfs /tmp --tmpfs /var/cache/nginx --tmpfs /var/run \\\n  --cap-drop=ALL \\\n  --security-opt=no-new-privileges:true \\\n  --memory=256m --cpus=0.5 --pids-limit=100 \\\n  -p 127.0.0.1:8080:80 nginx:alpine\n\n# Scan a local image for known vulnerabilities (Trivy must be installed)\ntrivy image nginx:alpine\n\n# Keep the daemon and images updated\nsudo apt update && sudo apt upgrade -y\n# docker compose pull && docker compose up -d",
            "note": {
              "tr": "Salt-okunur dosya sistemi bazı uygulamalarda ek tmpfs veya yazılabilir hacim ister; hata mesajlarını okuyup yalnızca gerekli yolları açın. `docker` grubundaki her kullanıcı `docker run -v /:/host ...` ile ana makinenin tüm dosyalarına erişebilir; güvenilmeyen kullanıcıları bu gruba eklemeyin.",
              "en": "A read-only filesystem makes some applications require extra tmpfs or writable volumes; read the error messages and open only the needed paths. Every user in the `docker` group can access all host files via `docker run -v /:/host ...`; do not add untrusted users to that group."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Docker socket'ini konteynere bağlamak root vermektir",
              "en": "Mounting the Docker socket into a container grants root"
            },
            "text": {
              "tr": "Bir konteynere `/var/run/docker.sock` bağladığınızda o konteyner Docker API'sine erişir ve istediği konteyneri ayrıcalıklı başlatabilir. Bu, ana makinede root yetkisiyle eşdeğerdir. Portainer, Watchtower veya CI aracı gibi socket isteyen araçları yalnızca güvendiğiniz ağlarda, salt-okunur proxy (teknohost/socket-proxy) arkasında veya ayrı bir ana makinede çalıştırın.",
              "en": "When you mount `/var/run/docker.sock` into a container, that container can access the Docker API and start any container with elevated privileges. That is equivalent to root on the host. Run tools that need the socket, such as Portainer, Watchtower, or CI agents, only on trusted networks, behind a read-only socket proxy, or on a separate host."
            }
          }
        ]
      },
      {
        "id": "troubleshooting-and-cleanup",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme, tanılama ve güvenli temizlik",
          "en": "Troubleshooting, diagnostics, and safe cleanup"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Konteyner sorunlarının çoğu dört başlıkta toplanır: port çakışması, izin hatası, disk dolması ve uygulamanın hemen çıkması. İlk adım her zaman `docker ps -a` ile çıkış kodunu görmek ve `docker logs` ile uygulamanın kendi hatasını okumaktır. Konteynerin içine girmeden önce `docker inspect` ile bağlar, ortam değişkenleri ve yeniden başlatma politikasını kontrol edin.",
              "en": "Most container problems fall into four groups: port conflicts, permission errors, full disks, and applications exiting immediately. The first step is always to check the exit code with `docker ps -a` and read the app's own error with `docker logs`. Before entering the container, inspect mounts, environment variables, and restart policy with `docker inspect`."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Olası neden",
                "Çözüm"
              ],
              "en": [
                "Symptom",
                "Likely cause",
                "Fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`port is already allocated`",
                  "Ana makinede aynı portu başka bir süreç kullanıyor.",
                  "`ss -ltnp | grep PORT` ile bulun; farklı bir host portu seçin veya servisi durdurun."
                ],
                [
                  "`permission denied` (hacim)",
                  "Konteyner kullanıcısı ile dosya sahibi uyuşmuyor.",
                  "UID/GID eşleştirin, bind mount izinlerini düzeltin veya adlandırılmış hacim kullanın."
                ],
                [
                  "`no space left on device`",
                  "İmajlar, konteyner günlükleri veya hacimler diski doldurdu.",
                  "`docker system df` ile bakın; gereksiz imajları ve builder önbelleğini temizleyin; günlük döndürmeyi yapılandırın."
                ],
                [
                  "Konteyner hemen çıkıyor",
                  "Uygulama başlatılamıyor, komut yanlış veya yapılandırma eksik.",
                  "`docker logs` ve `docker inspect --format '{{.State.ExitCode}}'` çıktısını okuyun; ön planda çalışan komut kullanın."
                ],
                [
                  "Konteynerden `localhost` çalışmıyor",
                  "Konteyner ana makine değil, kendi ağ alanında çalışır.",
                  "Ana makine için `host.docker.internal` (Docker Desktop) veya servis adını/yayınlanan portu kullanın."
                ],
                [
                  "Aniden öldürülüyor (OOMKilled)",
                  "Bellek sınırı aşıldı.",
                  "`docker inspect` ile `OOMKilled` değerine bakın; bellek sınırını artırın veya uygulamayı düzeltin."
                ]
              ],
              "en": [
                [
                  "`port is already allocated`",
                  "Another process on the host uses the same port.",
                  "Find it with `ss -ltnp | grep PORT`; pick another host port or stop the service."
                ],
                [
                  "`permission denied` (volume)",
                  "Container user UID/GID does not match the file owner.",
                  "Align UID/GID, fix bind-mount permissions, or use a named volume."
                ],
                [
                  "`no space left on device`",
                  "Images, container logs, or volumes filled the disk.",
                  "Check `docker system df`; clean unused images and builder cache; configure log rotation."
                ],
                [
                  "Container exits immediately",
                  "App cannot start, command is wrong, or config is missing.",
                  "Read `docker logs` and `docker inspect --format '{{.State.ExitCode}}'`; run the app in the foreground."
                ],
                [
                  "`localhost` fails from inside a container",
                  "The container has its own network namespace, not the host's.",
                  "Use `host.docker.internal` (Docker Desktop) or the service name/published port."
                ],
                [
                  "Killed suddenly (OOMKilled)",
                  "The memory limit was exceeded.",
                  "Check `OOMKilled` in `docker inspect`; raise the memory limit or fix the app."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Tanılama ve temizlik komutları",
              "en": "Diagnostic and cleanup commands"
            },
            "text": "# Check exit code, OOM state, and recent logs\ndocker ps -a\ndocker inspect --format '{{.State.Status}} {{.State.ExitCode}} {{.State.OOMKilled}}' web\ndocker logs --tail 200 web\n\n# Check disk usage and reclaim safe space\ndocker system df\ndocker image prune\ndocker builder prune\n\n# Find which host process is listening on a port\nss -ltnp | grep 8080\n\n# Remove stopped containers and unused networks (review first)\ndocker container prune\ndocker network prune",
            "note": {
              "tr": "`docker system prune -a --volumes` tüm kullanılmayan imajları, ağları ve hacimleri siler; üretimde çalıştırmadan önce iki kez düşünün. Container günlükleri sınırsız büyüyebilir; Compose veya `/etc/docker/daemon.json` içinde `json-file` sürücüsüne `max-size` ve `max-file` ekleyin.",
              "en": "`docker system prune -a --volumes` removes all unused images, networks, and volumes; think twice before running it in production. Container logs can grow without limit; add `max-size` and `max-file` to the `json-file` driver in Compose or `/etc/docker/daemon.json`."
            }
          }
        ]
      },
      {
        "id": "checklist-and-next-steps",
        "icon": "list",
        "title": {
          "tr": "Kontrol listesi ve sonraki adımlar",
          "en": "Checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Docker Engine veya Podman'ı resmî depodan kurdum ve `hello-world` konteynerini çalıştırdım.",
                "en": "I installed Docker Engine or Podman from the official repository and ran the `hello-world` container."
              },
              {
                "tr": "İmaj, konteyner, hacim ve ağ arasındaki farkı kendi cümlelerimle açıklayabiliyorum.",
                "en": "I can explain the difference between image, container, volume, and network in my own words."
              },
              {
                "tr": "Kendi küçük uygulamam için `.dockerignore` ve root olmayan `Dockerfile` yazdım.",
                "en": "I wrote a `.dockerignore` and a non-root `Dockerfile` for my own small app."
              },
              {
                "tr": "Compose ile en az iki servisi (web + veritabanı) sağlık kontrolü ve secret ile başlattım.",
                "en": "I started at least two services (web + database) with Compose using a healthcheck and secrets."
              },
              {
                "tr": "Veritabanı için mantıksal yedek aldım ve geri yüklemeyi denedim.",
                "en": "I took a logical database backup and tested restoring it."
              },
              {
                "tr": "Dışarıya yalnızca gerekli portları açtım; veritabanı portu dışarıda değil.",
                "en": "I published only necessary ports; the database port is not exposed."
              },
              {
                "tr": "Konteynerleri root olmayan kullanıcı, kaynak sınırları ve düşük yetkilerle çalıştırdım.",
                "en": "I ran containers as a non-root user with resource limits and reduced capabilities."
              },
              {
                "tr": "İmaj güncelleme ve `trivy` taraması için basit bir düzen belirledim.",
                "en": "I set up a simple routine for image updates and `trivy` scans."
              }
            ]
          },
          {
            "type": "links",
            "items": [
              {
                "href": "article.html?id=build-your-own-home-server",
                "external": false,
                "label": {
                  "tr": "Kendi ev sunucunu kur",
                  "en": "Build your own home server"
                },
                "text": {
                  "tr": "Docker Compose ile Nextcloud, Immich, Pi-hole ve Caddy gibi servisleri kendi sunucunuzda çalıştırma rehberi.",
                  "en": "A guide to running Nextcloud, Immich, Pi-hole, Caddy, and other services with Docker Compose on your own server."
                }
              },
              {
                "href": "category.html?k=virtualization",
                "external": false,
                "label": {
                  "tr": "Sanallaştırma ve bulut uygulamaları",
                  "en": "Virtualization and cloud apps"
                },
                "text": {
                  "tr": "Docker, Podman, Proxmox, Incus ve diğer konteyner/sanal makine araçlarını karşılaştırın.",
                  "en": "Compare Docker, Podman, Proxmox, Incus, and other container and virtual-machine tools."
                }
              },
              {
                "href": "category.html?k=development",
                "external": false,
                "label": {
                  "tr": "Geliştirme kategorisi",
                  "en": "Development category"
                },
                "text": {
                  "tr": "Kod editörleri, sürüm kontrolü, API araçları ve veritabanı yönetimi uygulamalarına göz atın.",
                  "en": "Browse code editors, version control, API tools, and database management apps."
                }
              }
            ]
          },
          {
            "type": "cta",
            "title": {
              "tr": "Konteynerlerinizi gerçek servislere taşıyın",
              "en": "Move your containers to real services"
            },
            "text": {
              "tr": "Temelleri öğrendiyseniz ev sunucusu rehberiyle Docker Compose üzerinde Nextcloud, Immich, Jellyfin ve Caddy gibi gerçek servisleri güvenli biçimde kurun.",
              "en": "Once the basics are clear, use the home-server guide to deploy real services such as Nextcloud, Immich, Jellyfin, and Caddy securely with Docker Compose."
            },
            "actions": [
              {
                "href": "article.html?id=build-your-own-home-server",
                "icon": "server",
                "label": {
                  "tr": "Ev sunucusu rehberini aç",
                  "en": "Open the home-server guide"
                }
              },
              {
                "href": "app-search.html",
                "kind": "secondary",
                "icon": "search",
                "label": {
                  "tr": "Konteyner uygulamalarını ara",
                  "en": "Search container apps"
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
              "tr": "Aşağıdaki iki ana video, konteyner kavramlarını ve temel Docker komutlarını görsel olarak pekiştirmenize yardımcı olur. İlk video İngilizce bir Docker başlangıç kursudur; ikinci video Türkçe olarak Docker'ı 15 dakikada özetler.",
              "en": "The two main videos below help reinforce container concepts and basic Docker commands visually. The first is an English Docker crash course for beginners; the second summarizes Docker in Turkish in about 15 minutes."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "pg19Z8LL06w",
                "url": "https://www.youtube.com/watch?v=pg19Z8LL06w",
                "title": {
                  "tr": "Docker Crash Course for Absolute Beginners [NEW]",
                  "en": "Docker Crash Course for Absolute Beginners [NEW]"
                },
                "source": {
                  "tr": "TechWorld with Nana (İngilizce)",
                  "en": "TechWorld with Nana (English)"
                },
                "description": {
                  "tr": "İmaj, konteyner, Dockerfile ve temel komutları sıfırdan anlatan kapsamlı İngilizce başlangıç kursu.",
                  "en": "A comprehensive English beginner course covering images, containers, Dockerfiles, and essential commands from scratch."
                }
              },
              {
                "id": "F7lB45tiB1c",
                "url": "https://www.youtube.com/watch?v=F7lB45tiB1c",
                "title": {
                  "tr": "15 Dakikada Docker: Her Yazılımcının Bilmesi Gereken Araç",
                  "en": "15 Dakikada Docker: Her Yazılımcının Bilmesi Gereken Araç"
                },
                "source": {
                  "tr": "Poyraz Avsever (Türkçe)",
                  "en": "Poyraz Avsever (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla Docker'ın ne işe yaradığını, imaj ve konteyner mantığını ve günlük kullanım komutlarını hızlıca gösterir.",
                  "en": "A fast Turkish overview of what Docker does, the image and container model, and everyday commands."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak Docker Compose ile çok servisli yığınları anlatır, ikincisi Türkçe olarak Compose dosyasının ne olduğunu ve nasıl kullanıldığını açıklar.",
              "en": "Two extras: the first covers multi-service stacks with Docker Compose in English, while the second explains what a Compose file is and how to use it in Turkish."
            },
            "items": [
              {
                "id": "SXwC9fSwct8",
                "url": "https://www.youtube.com/watch?v=SXwC9fSwct8",
                "title": {
                  "tr": "Ultimate Docker Compose Tutorial",
                  "en": "Ultimate Docker Compose Tutorial"
                },
                "source": {
                  "tr": "TechWorld with Nana (İngilizce)",
                  "en": "TechWorld with Nana (English)"
                },
                "description": {
                  "tr": "Compose dosyaları, servisler, ağlar, hacimler ve ortam değişkenleri üzerine uygulamalı İngilizce rehber.",
                  "en": "A hands-on English guide to Compose files, services, networks, volumes, and environment variables."
                }
              },
              {
                "id": "poQJCPbzX_E",
                "url": "https://www.youtube.com/watch?v=poQJCPbzX_E",
                "title": {
                  "tr": "Docker Compose Kullanımı | Docker Compose Nedir",
                  "en": "Docker Compose Kullanımı | Docker Compose Nedir"
                },
                "source": {
                  "tr": "Ömer Bektaş (Türkçe)",
                  "en": "Ömer Bektaş (Turkish)"
                },
                "description": {
                  "tr": "Docker Compose'un ne işe yaradığını ve çok konteynerli bir uygulamayı tek dosyayla çalıştırmayı Türkçe olarak anlatır.",
                  "en": "Explains in Turkish what Docker Compose is for and how to run a multi-container application from a single file."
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
              "tr": "Kurulum, Compose sözdizimi, rootless mod ve güvenlik konularında resmî belgelere ve güncel kaynaklara ulaşmak için aşağıdaki sekiz bağlantıyı kullanabilirsiniz.",
              "en": "Use the eight links below to reach official documentation and current references for installation, Compose syntax, rootless mode, and security."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://docs.docker.com/",
                "external": true,
                "label": "Docker Documentation",
                "text": {
                  "tr": "Docker Engine kurulumu, komut referansı, ağ, hacim ve güvenlik belgeleri.",
                  "en": "Docker Engine installation, command reference, networking, volumes, and security documentation."
                }
              },
              {
                "href": "https://docs.docker.com/compose/",
                "external": true,
                "label": "Docker Compose Documentation",
                "text": {
                  "tr": "Compose dosyası şeması, servis tanımları, profiller ve üretim ipuçları.",
                  "en": "Compose file schema, service definitions, profiles, and production tips."
                }
              },
              {
                "href": "https://docs.docker.com/engine/security/rootless/",
                "external": true,
                "label": "Docker — Rootless mode",
                "text": {
                  "tr": "Docker daemon'ını root olmadan çalıştırma, kısıtlamalar ve sorun giderme.",
                  "en": "Running the Docker daemon without root, limitations, and troubleshooting."
                }
              },
              {
                "href": "https://docs.podman.io/",
                "external": true,
                "label": "Podman Documentation",
                "text": {
                  "tr": "Daemon'sız konteyner motoru, rootless kullanım ve systemd/Quadlet rehberleri.",
                  "en": "The daemonless container engine, rootless usage, and systemd/Quadlet guides."
                }
              },
              {
                "href": "https://opencontainers.org/",
                "external": true,
                "label": "Open Container Initiative",
                "text": {
                  "tr": "Konteyner imaj formatı ve çalışma zamanı standartlarının resmî kaynağı.",
                  "en": "The official home of container image-format and runtime standards."
                }
              },
              {
                "href": "https://github.com/compose-spec/compose-spec",
                "external": true,
                "label": "Compose Specification (GitHub)",
                "text": {
                  "tr": "Compose YAML sözdiziminin sağlayıcıdan bağımsız resmî şartnamesi.",
                  "en": "The provider-neutral official specification for Compose YAML syntax."
                }
              },
              {
                "href": "https://trivy.dev/",
                "external": true,
                "label": "Trivy",
                "text": {
                  "tr": "Konteyner imajlarında ve dosya sistemlerinde bilinen güvenlik açıklarını tarayan açık kaynak araç.",
                  "en": "An open-source scanner for known vulnerabilities in container images and filesystems."
                }
              },
              {
                "href": "https://hub.docker.com/",
                "external": true,
                "label": "Docker Hub",
                "text": {
                  "tr": "Resmî imajlar ve topluluk imajları; etiketleri ve yayıncıyı doğrulamak için kullanın.",
                  "en": "Official and community images; use it to verify tags and publishers."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
