window.LP.data.addApps([
  {
    "id": "virtualbox",
    "categoryId": "virtualization",
    "subcategoryId": "hypervisors",
    "name": "VirtualBox",
    "license": "GPL-2.0",
    "url": "https://www.virtualbox.org/",
    "tags": [
      "Sanal makine",
      "Oracle",
      "Misafir eklemeleri"
    ],
    "summary": {
      "tr": "Farklı işletim sistemlerini sanal makine olarak çalıştırmak için yaygın ve kullanıcı dostu hipervizör.",
      "en": "A popular, user-friendly hypervisor for running other operating systems as virtual machines."
    },
    "description": {
      "tr": "VirtualBox; Windows, Linux ve BSD misafirlerini sanal makinelerde çalıştırmanızı sağlar; anlık görüntüler, paylaşılan klasörler ve USB geçişiyle masaüstü kullanımı için pratiktir. Extension Pack bazı deneysel özellikler ekler.",
      "en": "VirtualBox runs Windows, Linux, and BSD guests in virtual machines with snapshots, shared folders, and USB passthrough. Its Extension Pack adds extra features."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install virtualbox",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install virtualbox",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.virtualbox.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `virtualbox` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "virtualbox",
            "desc": "VirtualBox uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `virtualbox` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "virtualbox",
            "desc": "Launch VirtualBox from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "virt-manager",
    "categoryId": "virtualization",
    "subcategoryId": "hypervisors",
    "name": "Virtual Machine Manager",
    "license": "GPL-2.0",
    "url": "https://virt-manager.org/",
    "tags": [
      "KVM",
      "QEMU",
      "libvirt"
    ],
    "summary": {
      "tr": "KVM/QEMU tabanlı sanal makineleri yönetmek için hafif masaüstü arayüzü.",
      "en": "A lightweight desktop interface for managing KVM/QEMU virtual machines through libvirt."
    },
    "description": {
      "tr": "virt-manager, libvirt üzerinden sanal makine oluşturma, kaynak ayırma, anlık görüntü alma ve konsol erişimi sunar. Yerel KVM ve uzak sunuculardaki makineleri aynı pencereden yönetebilirsiniz.",
      "en": "virt-manager creates VMs, allocates resources, takes snapshots, and provides console access through libvirt. You can manage both local KVM guests and remote servers from one window."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install virt-manager",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install virt-manager",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://virt-manager.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `virt-manager` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "virt-manager",
            "desc": "Virtual Machine Manager uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `virt-manager` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "virt-manager",
            "desc": "Launch Virtual Machine Manager from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "qemu",
    "categoryId": "virtualization",
    "subcategoryId": "hypervisors",
    "name": "QEMU",
    "license": "GPL-2.0",
    "url": "https://www.qemu.org/",
    "tags": [
      "Sanal makine",
      "Emülasyon",
      "KVM"
    ],
    "summary": {
      "tr": "KVM hızlandırmalı sanal makineler ve donanım emülasyonu için temel açık kaynak çözüm.",
      "en": "The foundational open-source emulator and virtualiser supporting KVM acceleration and many architectures."
    },
    "description": {
      "tr": "QEMU, sistem düzeyinde sanal makineler ve kullanıcı düzeyinde süreç emülasyonu sunar; ARM, RISC-V gibi farklı mimarileri de çalıştırabilir. KVM ile birlikte yerel hıza yakın sanallaştırma sağlar.",
      "en": "QEMU provides full-system virtual machines and user-mode emulation, including architectures like ARM and RISC-V. Combined with KVM it delivers near-native virtualisation performance."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qemu-system-x86",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qemu-system-x86",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.qemu.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `qemu-system-x86_64` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "qemu-system-x86_64 -enable-kvm -m 2048 disk.img",
            "desc": "2 GB bellekle makineyi başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `qemu-system-x86_64` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "qemu-system-x86_64 -enable-kvm -m 2048 disk.img",
            "desc": "Boot a VM with 2 GB RAM"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-boxes",
    "categoryId": "virtualization",
    "subcategoryId": "hypervisors",
    "name": "GNOME Boxes",
    "license": "LGPL-2.1",
    "url": "https://apps.gnome.org/Boxes/",
    "tags": [
      "Sanal makine",
      "GNOME",
      "Kolay"
    ],
    "summary": {
      "tr": "Sanal makineleri birkaç tıkla oluşturup çalıştırmayı amaçlayan sade GNOME uygulaması.",
      "en": "A simple GNOME app for creating and running virtual machines and remote connections in a few clicks."
    },
    "description": {
      "tr": "GNOME Boxes, ISO dosyalarını veya indirilebilir işletim sistemi imajlarını seçerek hızlıca sanal makine başlatır. Teknik ayrıntılarla uğraşmadan farklı işletim sistemlerini denemek isteyenler için uygundur.",
      "en": "GNOME Boxes starts a VM quickly from an ISO file or downloadable OS image. It suits anyone who wants to try different systems without dealing with low-level settings."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnome-boxes",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gnome-boxes",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/Boxes/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gnome-boxes` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gnome-boxes",
            "desc": "GNOME Boxes uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `gnome-boxes` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gnome-boxes",
            "desc": "Launch GNOME Boxes from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "vagrant",
    "categoryId": "virtualization",
    "subcategoryId": "hypervisors",
    "name": "Vagrant",
    "license": "BUSL-1.1",
    "url": "https://developer.hashicorp.com/vagrant",
    "tags": [
      "Geliştirme ortamı",
      "Otomasyon",
      "Sanal makine"
    ],
    "summary": {
      "tr": "Tekrarlanabilir geliştirme ortamlarını kodla tanımlayıp başlatan araç.",
      "en": "A tool for building and managing reproducible development environments defined in code."
    },
    "description": {
      "tr": "Vagrant, Vagrantfile içinde tanımlanan makineyi VirtualBox, libvirt veya Docker üzerinde otomatik oluşturur; hazırlama betikleriyle ekip arkadaşlarınızın aynı ortamı tek komutla kurmasını sağlar.",
      "en": "Vagrant provisions the machine described in a Vagrantfile on VirtualBox, libvirt, or Docker, and runs provisioning scripts so everyone on a team gets the same environment with one command."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install vagrant",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install vagrant",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://developer.hashicorp.com/vagrant",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `vagrant` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "vagrant up",
            "desc": "Vagrantfile'daki ortamı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `vagrant` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "vagrant up",
            "desc": "Start the environment defined in the Vagrantfile"
          }
        ]
      }
    }
  },
  {
    "id": "incus",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Incus",
    "license": "Apache-2.0",
    "url": "https://linuxcontainers.org/incus/",
    "tags": [
      "LXC",
      "Konteyner",
      "Sanal makine"
    ],
    "summary": {
      "tr": "Sistem konteynerleri ve sanal makineleri tek API ile yönetmeyi sağlayan LXD çatalı.",
      "en": "A manager for system containers and virtual machines with a unified API and CLI."
    },
    "description": {
      "tr": "Incus, LXD'nin topluluk liderliğindeki devamıdır; hafif LXC konteynerleri ve tam sanal makineleri aynı komutlarla oluşturup yönetir. Anlık görüntü, canlı taşıma ve kaynak sınırlaması gibi güçlü özellikler sunar.",
      "en": "Incus is the community-led continuation of LXD, managing lightweight LXC containers and full virtual machines with the same commands. It offers snapshots, live migration, and resource limits."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install incus",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install incus",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://linuxcontainers.org/incus/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `incus` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "incus launch images:debian/12 test",
            "desc": "Debian tabanlı bir konteyner başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `incus` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "incus launch images:debian/12 test",
            "desc": "Launch a Debian-based container"
          }
        ]
      }
    }
  },
  {
    "id": "minikube",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Minikube",
    "license": "Apache-2.0",
    "url": "https://minikube.sigs.k8s.io/",
    "tags": [
      "Kubernetes",
      "Yerel küme",
      "Test"
    ],
    "summary": {
      "tr": "Tek düğümlü Kubernetes kümelerini yerelde çalıştırarak öğrenmeyi ve testi kolaylaştıran araç.",
      "en": "A tool that runs single-node Kubernetes clusters locally for learning and testing."
    },
    "description": {
      "tr": "Minikube; Docker veya KVM sürücüleriyle kendi bilgisayarınızda gerçek bir Kubernetes kümesi başlatır. kubectl ile pod, servis ve deployment gibi kaynakları deneyerek üretim öncesi pratik yapabilirsiniz.",
      "en": "Minikube starts a real single-node Kubernetes cluster on your machine using Docker or KVM drivers. You can practise pods, services, and deployments with kubectl before moving to production."
    },
    "install": [
      {
        "label": "İkili dosya indirme",
        "cmd": "curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64 && sudo install minikube-linux-amd64 /usr/local/bin/minikube && rm minikube-linux-amd64",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://minikube.sigs.k8s.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `minikube` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "minikube start",
            "desc": "Yerel Kubernetes kümesini başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `minikube` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "minikube start",
            "desc": "Start the local Kubernetes cluster"
          }
        ]
      }
    }
  },
  {
    "id": "k3s",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "K3s",
    "license": "Apache-2.0",
    "url": "https://k3s.io/",
    "tags": [
      "Kubernetes",
      "Hafif",
      "Sunucu"
    ],
    "summary": {
      "tr": "Tek ikili dosyada gelen, düşük kaynaklı sunucular için üretime hazır hafif Kubernetes dağıtımı.",
      "en": "A lightweight, production-ready Kubernetes distribution packaged as a single binary for low-resource servers."
    },
    "description": {
      "tr": "K3s, Kubernetes'in gereksiz parçalarını çıkararak tek bir ikiliye sığdırır; gömülü SQLite veya Harici veritabanı desteğiyle IoT ve kenar sunucularında çalışır. Kurulum tek betikle yapılır.",
      "en": "K3s trims Kubernetes into a single binary with embedded SQLite or external database support, making it suitable for edge servers and IoT. Installation is a one-line script."
    },
    "install": [
      {
        "label": "Resmî yükleyici",
        "cmd": "curl -sfL https://get.k3s.io | sh -",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://k3s.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `sudo k3s kubectl get nodes` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sudo k3s kubectl get nodes",
            "desc": "Küme düğümlerini listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `sudo k3s kubectl get nodes` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sudo k3s kubectl get nodes",
            "desc": "List cluster nodes"
          }
        ]
      }
    }
  },
  {
    "id": "lazydocker",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Lazydocker",
    "license": "MIT",
    "url": "https://github.com/jesseduffield/lazydocker",
    "tags": [
      "Docker",
      "TUI",
      "Yönetim"
    ],
    "summary": {
      "tr": "Docker konteynerlerini, imajlarını ve günlüklerini uçbirimden yönetmek için terminal arayüzü.",
      "en": "A terminal UI for managing Docker containers, images, volumes, logs, and stats."
    },
    "description": {
      "tr": "Lazydocker; çalışan konteynerleri listeler, günlüklerini canlı izler, başlatma/durdurma ve imaj temizleme işlemlerini klavye kısayollarıyla yapar. Docker CLI komutlarını ezberlemeye gerek kalmadan günlük yönetimi kolaylaştırır.",
      "en": "Lazydocker lists running containers, streams logs, and starts, stops, or prunes images through keyboard shortcuts. It makes routine Docker management easier without memorising CLI flags."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl https://raw.githubusercontent.com/jesseduffield/lazydocker/master/scripts/install_update_linux.sh | bash",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/jesseduffield/lazydocker",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `lazydocker` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "lazydocker",
            "desc": "Yönetim arayüzünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `lazydocker` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "lazydocker",
            "desc": "Open the management UI"
          }
        ]
      }
    }
  },
  {
    "id": "helm",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Helm",
    "license": "Apache-2.0",
    "url": "https://helm.sh/",
    "tags": [
      "Kubernetes",
      "Paket yönetimi",
      "Şablon"
    ],
    "summary": {
      "tr": "Kubernetes uygulamalarını paketlemek ve yönetmek için paket yöneticisi.",
      "en": "The package manager for Kubernetes that simplifies installing and managing applications."
    },
    "description": {
      "tr": "Helm, Kubernetes kaynaklarını chart adı verilen şablon paketlerinde toplar; sürüm geçmişi, geri alma ve değer dosyasıyla özelleştirme sunar. Karmaşık uygulamaları tek komutla kümeye kurmanızı sağlar.",
      "en": "Helm bundles Kubernetes resources into templated packages called charts, with release history, rollbacks, and values-based customisation. It installs complex applications with a single command."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://helm.sh/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `helm` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "helm repo add bitnami https://charts.bitnami.com/bitnami",
            "desc": "Yeni bir chart deposu ekler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `helm` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "helm repo add bitnami https://charts.bitnami.com/bitnami",
            "desc": "Add a chart repository"
          }
        ]
      }
    }
  },
  {
    "id": "nextcloud",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Nextcloud",
    "license": "AGPL-3.0",
    "url": "https://nextcloud.com/",
    "tags": [
      "Bulut",
      "Dosya",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Dosya senkronizasyonu, paylaşım ve iş birliği sunan kendi sunucunuza kurulabilen bulut platformu.",
      "en": "A self-hosted cloud platform for file sync, sharing, calendars, and collaboration."
    },
    "description": {
      "tr": "Nextcloud; dosya depolama ve senkronizasyonun yanında takvim, kişiler, görevler, sohbet ve çevrimiçi ofis eklentileri sunar. Verileriniz kendi sunucunuzda kaldığı için kurumsal ve kişisel gizliliği korur.",
      "en": "Nextcloud goes beyond file sync with calendar, contacts, tasks, chat, and online office apps. Because your data stays on your own server, it protects personal and organisational privacy."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name nextcloud -p 8080:80 nextcloud",
        "hint": "docker"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://nextcloud.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:8080` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f nextcloud",
            "desc": "Başlangıç günlüklerini izler"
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
            "cmd": "docker logs -f nextcloud",
            "desc": "Follow startup logs"
          }
        ]
      }
    }
  },
  {
    "id": "immich",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Immich",
    "license": "AGPL-3.0",
    "url": "https://immich.app/",
    "tags": [
      "Fotoğraf",
      "Yedekleme",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Telefon ve bilgisayar fotoğraflarını otomatik yedekleyen, yüz tanıma destekli kendi bulut fotoğraf galeriniz.",
      "en": "A self-hosted photo and video backup solution with mobile auto-upload and face recognition."
    },
    "description": {
      "tr": "Immich, mobil uygulamalar üzerinden otomatik yedekleme, zaman çizelgesi görünümü, akıllı arama ve yüz gruplama sunar. Google Photos benzeri deneyimi kendi donanımınızda, verilerinizin kontrolü sizde kalarak sağlar.",
      "en": "Immich offers automatic mobile backup, a timeline gallery, smart search, and face grouping. It recreates a Google Photos-style experience on your own hardware with your data under your control."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name immich -p 2283:2283 ghcr.io/immich-app/immich-server:release",
        "hint": "docker"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://immich.app/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:2283` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker compose logs -f",
            "desc": "Önerilen compose kurulumunun günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http://localhost:2283` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker compose logs -f",
            "desc": "Follow logs of the recommended Compose setup"
          }
        ]
      }
    }
  },
  {
    "id": "vaultwarden",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Vaultwarden",
    "license": "GPL-3.0",
    "url": "https://warden.coffee/",
    "tags": [
      "Parola",
      "Bitwarden",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Bitwarden istemcileriyle uyumlu, düşük kaynaklı kendi parola sunucunuz.",
      "en": "A lightweight, Bitwarden-compatible self-hosted password server written in Rust."
    },
    "description": {
      "tr": "Vaultwarden, resmi Bitwarden sunucusunun Rust ile yazılmış uyumlu bir alternatifidir; düşük kaynakla çalışır ve Bitwarden masaüstü/mobil/tarayıcı istemcileriyle bağlanabilir. Parolalarınız kendi sunucunuzda şifreli olarak saklanır.",
      "en": "Vaultwarden is a lightweight Rust-compatible alternative to the official Bitwarden server and works with Bitwarden desktop, mobile, and browser clients. Your encrypted vault stays on your own server."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name vaultwarden -p 8222:80 -v vw-data:/data vaultwarden/server:latest",
        "hint": "docker"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://warden.coffee/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:8222` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f vaultwarden",
            "desc": "Kurulum çıktısını izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http://localhost:8222` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker logs -f vaultwarden",
            "desc": "Follow setup output"
          }
        ]
      }
    }
  },
  {
    "id": "minio",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "MinIO",
    "license": "AGPL-3.0",
    "url": "https://min.io/",
    "tags": [
      "Nesne depolama",
      "S3",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "S3 uyumlu API sunan, kendi sunucunuzda çalıştırabileceğiniz yüksek performanslı nesne depolama sunucusu.",
      "en": "A high-performance S3-compatible object storage server you can self-host."
    },
    "description": {
      "tr": "MinIO, fotoğraf arşivleri, yedekler ve uygulama verileri için Amazon S3 uyumlu bir depolama katmanı sunar. Tek konteynerle çalışır; web konsolu ve komut satırı istemcisiyle kova oluşturup erişim ilkeleri tanımlayabilirsiniz.",
      "en": "MinIO provides an Amazon S3-compatible storage layer for photo archives, backups, and application data. It runs in a single container, with a web console and CLI client for buckets and policies."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name minio -p 9000:9000 -p 9001:9001 -v minio-data:/data minio/minio server /data --console-address \":9001\"",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://min.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:9001` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f minio",
            "desc": "Kök kullanıcı bilgilerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http://localhost:9001` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker logs -f minio",
            "desc": "Show root credential details"
          }
        ]
      }
    }
  },
  {
    "id": "portainer",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Portainer Community Edition",
    "license": "Zlib",
    "url": "https://www.portainer.io/",
    "tags": [
      "Docker",
      "Yönetim",
      "Web arayüzü"
    ],
    "summary": {
      "tr": "Docker ve Kubernetes ortamlarını web arayüzünden yönetmeyi sağlayan hafif konteyner yönetim aracı.",
      "en": "A lightweight management UI for Docker and Kubernetes environments."
    },
    "description": {
      "tr": "Portainer CE; konteyner, imaj, ağ ve birim yönetimini tarayıcıdan yapmanıza olanak tanır; günlükleri, istatistikleri ve ortam değişkenlerini grafik arayüzde gösterir. Birden çok Docker ana makinesini tek panelden yönetebilirsiniz.",
      "en": "Portainer CE lets you manage containers, images, networks, and volumes from a browser, with logs, stats, and environment variables in a graphical UI. It can manage multiple Docker hosts from one panel."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name portainer -p 9443:9443 -v /var/run/docker.sock:/var/run/docker.sock -v portainer-data:/data portainer/portainer-ce:latest",
        "hint": "docker"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.portainer.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `https://localhost:9443` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f portainer",
            "desc": "Başlangıç günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `https://localhost:9443` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker logs -f portainer",
            "desc": "Follow startup logs"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "multipass",
    "categoryId": "virtualization",
    "subcategoryId": "hypervisors",
    "name": "Multipass",
    "license": "GPL-3.0",
    "url": "https://multipass.run/",
    "tags": [
      "Sanal makine",
      "Bulut imajı",
      "Ubuntu"
    ],
    "summary": {
      "tr": "Ubuntu bulut imajlarını tek komutla başlatıp yönetmek için hafif sanal makine aracı.",
      "en": "A lightweight virtual machine tool for launching and managing Ubuntu cloud images with a single command."
    },
    "description": {
      "tr": "Multipass; QEMU veya KVM üzerinde Ubuntu sanal makinelerini saniyeler içinde oluşturur, SSH erişimi ve bulut-init yapılandırması sunar. Geliştirme ve test ortamlarını hızlıca çoğaltmak için idealdir.",
      "en": "Multipass creates Ubuntu virtual machines on QEMU or KVM in seconds, with SSH access and cloud-init configuration. It is ideal for quickly cloning development and test environments."
    },
    "install": [
      {
        "label": "Snap",
        "cmd": "sudo snap install multipass",
        "hint": "snap"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://multipass.run/",
    "usage": {
      "tr": {
        "steps": [
          "Multipass aracını uçbirimde `multipass version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "multipass version",
            "desc": "Multipass uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Multipass tool in a terminal with the `multipass version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "multipass version",
            "desc": "Starts Multipass"
          }
        ]
      }
    }
  },
  {
    "id": "quickemu",
    "categoryId": "virtualization",
    "subcategoryId": "hypervisors",
    "name": "Quickemu",
    "license": "GPL-3.0",
    "url": "https://github.com/quickemu-project/quickemu",
    "tags": [
      "QEMU",
      "Sanal makine",
      "Otomasyon"
    ],
    "summary": {
      "tr": "QEMU tabanlı sanal makineleri hazır işletim sistemi profilleriyle tek komutta oluşturan betik ailesi.",
      "en": "A script suite that creates QEMU-based virtual machines from ready operating-system profiles with one command."
    },
    "description": {
      "tr": "Quickemu; Windows, macOS ve birçok Linux dağıtımı için indirme, disk oluşturma, sürücü ve aygıt yapılandırmasını otomatikleştirir. Quickgui arayüzüyle de yönetilebilir.",
      "en": "Quickemu automates downloads, disk creation, drivers, and device configuration for Windows, macOS, and many Linux distributions. It can also be managed through the Quickgui interface."
    },
    "install": [
      {
        "label": "Depoyu klonla",
        "cmd": "git clone https://github.com/quickemu-project/quickemu.git ~/quickemu",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/quickemu-project/quickemu/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Quickemu aracını uçbirimde `~/quickemu/quickemu --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "~/quickemu/quickemu --version",
            "desc": "Quickemu uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Quickemu tool in a terminal with the `~/quickemu/quickemu --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "~/quickemu/quickemu --version",
            "desc": "Starts Quickemu"
          }
        ]
      }
    }
  },
  {
    "id": "toolbox",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Toolbx",
    "license": "Apache-2.0",
    "url": "https://containertoolbx.org/",
    "tags": [
      "Konteyner",
      "Geliştirme",
      "Podman"
    ],
    "summary": {
      "tr": "Değiştirilemez sistemlerde geliştirme araçlarını izole konteyner ortamlarında çalıştırmayı sağlayan araç.",
      "en": "A tool for running development tools in isolated container environments on immutable systems."
    },
    "description": {
      "tr": "Toolbx; Podman tabanlı bir konteyner oluşturup ana sistemle ev dizini ve aygıtları paylaşarak içinde paket kurmayı kolaylaştırır. Fedora Silverblue ve benzeri değiştirilemez dağıtımlarda yaygın kullanılır.",
      "en": "Toolbx creates a Podman-based container that shares the home directory and devices with the host, making package installation inside it easy. It is common on immutable distributions such as Fedora Silverblue."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install toolbox",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install toolbox",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://containertoolbx.org/",
    "usage": {
      "tr": {
        "steps": [
          "Toolbx aracını uçbirimde `toolbox --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "toolbox --version",
            "desc": "Toolbx uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Toolbx tool in a terminal with the `toolbox --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "toolbox --version",
            "desc": "Starts Toolbx"
          }
        ]
      }
    }
  },
  {
    "id": "buildah",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Buildah",
    "license": "Apache-2.0",
    "url": "https://buildah.io/",
    "tags": [
      "Konteyner",
      "İmaj",
      "OCI"
    ],
    "summary": {
      "tr": "Daemon gerektirmeden OCI ve Docker uyumlu konteyner imajları oluşturmak için komut satırı aracı.",
      "en": "A command-line tool for building OCI and Docker-compatible container images without a daemon."
    },
    "description": {
      "tr": "Buildah; Dockerfile veya komutlarla adım adım imaj oluşturmayı, kök olmayan kullanıcıyla derleme yapmayı ve imaj katmanlarını incelemeyi sağlar. Podman ile birlikte kök ayrıcalığı olmadan çalışabilir.",
      "en": "Buildah builds images step by step with Dockerfiles or commands, supports rootless builds, and lets you inspect image layers. It works without root alongside Podman."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install buildah",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install buildah",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://buildah.io/",
    "usage": {
      "tr": {
        "steps": [
          "Buildah aracını uçbirimde `buildah --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "buildah --version",
            "desc": "Buildah uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Buildah tool in a terminal with the `buildah --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "buildah --version",
            "desc": "Starts Buildah"
          }
        ]
      }
    }
  },
  {
    "id": "skopeo",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Skopeo",
    "license": "Apache-2.0",
    "url": "https://github.com/containers/skopeo",
    "tags": [
      "Konteyner",
      "İmaj",
      "Kayıt defteri"
    ],
    "summary": {
      "tr": "Konteyner imajlarını indirmeden incelemek, kopyalamak ve kayıt defterleri arasında taşımak için araç.",
      "en": "A tool for inspecting, copying, and moving container images between registries without pulling them locally."
    },
    "description": {
      "tr": "Skopeo; Docker, OCI ve diğer kayıt defterlerindeki imaj etiketlerini listeler, manifestleri inceler ve imajları bir depodan diğerine kopyalar. CI/CD akışlarında imaj aynalama ve doğrulama için kullanılır.",
      "en": "Skopeo lists image tags, inspects manifests, and copies images between Docker, OCI, and other registries. It is used for image mirroring and verification in CI/CD pipelines."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install skopeo",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install skopeo",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/containers/skopeo",
    "usage": {
      "tr": {
        "steps": [
          "Skopeo aracını uçbirimde `skopeo --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "skopeo --version",
            "desc": "Skopeo uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Skopeo tool in a terminal with the `skopeo --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "skopeo --version",
            "desc": "Starts Skopeo"
          }
        ]
      }
    }
  },
  {
    "id": "k3d",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "k3d",
    "license": "Apache-2.0",
    "url": "https://k3d.io/",
    "tags": [
      "Kubernetes",
      "k3s",
      "Docker"
    ],
    "summary": {
      "tr": "k3s Kubernetes kümelerini Docker konteynerlerinde hızlıca oluşturup yönetmek için araç.",
      "en": "A tool for quickly creating and managing k3s Kubernetes clusters inside Docker containers."
    },
    "description": {
      "tr": "k3d; geliştirme ve test için hafif Kubernetes kümelerini saniyeler içinde ayağa kaldırır, çoklu düğüm ve yük dengeleyici desteği sunar. Yerel makinede bulut benzeri küme ortamı oluşturmayı kolaylaştırır.",
      "en": "k3d spins up lightweight Kubernetes clusters for development and testing in seconds, with multi-node and load-balancer support. It simplifies creating a cloud-like cluster environment locally."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl -s https://raw.githubusercontent.com/k3d-io/k3d/main/install.sh | bash",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://k3d.io/",
    "usage": {
      "tr": {
        "steps": [
          "k3d aracını uçbirimde `k3d --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "k3d --version",
            "desc": "k3d uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the k3d tool in a terminal with the `k3d --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "k3d --version",
            "desc": "Starts k3d"
          }
        ]
      }
    }
  },
  {
    "id": "kind",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "kind",
    "license": "Apache-2.0",
    "url": "https://kind.sigs.k8s.io/",
    "tags": [
      "Kubernetes",
      "Test",
      "Docker"
    ],
    "summary": {
      "tr": "Kubernetes test kümelerini Docker konteynerlerinde çalıştırarak CI ortamlarında kullanmayı sağlayan araç.",
      "en": "A tool for running Kubernetes test clusters in Docker containers, designed for CI environments."
    },
    "description": {
      "tr": "kind (Kubernetes in Docker); tek komutla yerel Kubernetes kümeleri oluşturur, imaj yükleme ve özel düğüm yapılandırması sunar. Kubernetes projelerinin entegrasyon testlerinde standart araçlardan biridir.",
      "en": "kind (Kubernetes in Docker) creates local Kubernetes clusters with one command and supports image loading and custom node configuration. It is a standard tool for Kubernetes integration tests."
    },
    "install": [
      {
        "label": "Go ile kurulum",
        "cmd": "go install sigs.k8s.io/kind@latest",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://kind.sigs.k8s.io/",
    "usage": {
      "tr": {
        "steps": [
          "kind aracını uçbirimde `kind --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "kind --version",
            "desc": "kind uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the kind tool in a terminal with the `kind --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "kind --version",
            "desc": "Starts kind"
          }
        ]
      }
    }
  },
  {
    "id": "jellyfin",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Jellyfin",
    "license": "GPL-2.0",
    "url": "https://jellyfin.org/",
    "tags": [
      "Medya sunucusu",
      "Film",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Film, dizi, müzik ve fotoğrafları kendi sunucunuzdan akıtan ücretsiz medya sistemi.",
      "en": "A free media system for streaming movies, TV shows, music, and photos from your own server."
    },
    "description": {
      "tr": "Jellyfin; kütüphanenizi tarayıp kapak ve altyazı bilgilerini otomatik çeker, web, mobil ve TV istemcilerine transkodlama yaparak yayın sunar. Eklentilerle canlı TV ve farklı meta veri sağlayıcıları eklenebilir.",
      "en": "Jellyfin scans your library, fetches artwork and subtitles automatically, and streams with transcoding to web, mobile, and TV clients. Plugins add live TV and metadata providers."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 8096:8096 --name jellyfin -v jellyfin-config:/config -v jellyfin-cache:/cache jellyfin/jellyfin",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://jellyfin.org/",
    "usage": {
      "tr": {
        "steps": [
          "Jellyfin uygulamasını uygulama menüsünden veya `docker start jellyfin` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start jellyfin",
            "desc": "Jellyfin uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Jellyfin from your application menu or with the `docker start jellyfin` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start jellyfin",
            "desc": "Starts Jellyfin"
          }
        ]
      }
    }
  },
  {
    "id": "nginx-proxy-manager",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Nginx Proxy Manager",
    "license": "MIT",
    "url": "https://nginxproxymanager.com/",
    "tags": [
      "Ters proxy",
      "SSL",
      "Web"
    ],
    "summary": {
      "tr": "Nginx ters proxy ve Let's Encrypt sertifikalarını web arayüzünden yönetmeyi kolaylaştıran araç.",
      "en": "A tool that simplifies managing Nginx reverse proxies and Let's Encrypt certificates from a web interface."
    },
    "description": {
      "tr": "Nginx Proxy Manager; alan adlarını arka uç servislere yönlendiren proxy ana makineleri oluşturmanızı, SSL sertifikalarını otomatik almanızı ve erişim listeleri tanımlamanızı sağlar. Kendi sunucunuzdaki birden fazla uygulamayı tek kapıdan yayınlamak için pratiktir.",
      "en": "Nginx Proxy Manager lets you create proxy hosts that route domains to backend services, obtain SSL certificates automatically, and define access lists. It is handy for publishing multiple self-hosted apps behind one gateway."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 80:80 -p 81:81 -p 443:443 --name npm -v npm-data:/data -v npm-letsencrypt:/etc/letsencrypt jc21/nginx-proxy-manager:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://nginxproxymanager.com/",
    "usage": {
      "tr": {
        "steps": [
          "Nginx Proxy Manager uygulamasını uygulama menüsünden veya `docker start npm` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start npm",
            "desc": "Nginx Proxy Manager uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Nginx Proxy Manager from your application menu or with the `docker start npm` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start npm",
            "desc": "Starts Nginx Proxy Manager"
          }
        ]
      }
    }
  },
  {
    "id": "authelia",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Authelia",
    "license": "Apache-2.0",
    "url": "https://www.authelia.com/",
    "tags": [
      "Kimlik doğrulama",
      "2FA",
      "SSO"
    ],
    "summary": {
      "tr": "Kendi barındırdığınız uygulamaların önüne tek oturum açma ve iki adımlı doğrulama koyan sunucu.",
      "en": "A server that adds single sign-on and two-factor authentication in front of your self-hosted applications."
    },
    "description": {
      "tr": "Authelia; ters proxy ile entegre çalışarak kullanıcı adı/parola, TOTP, WebAuthn ve yedek kodlarla güçlü kimlik doğrulama sunar. LDAP veya yerel kullanıcı veritabanıyla çoklu uygulama erişimini yönetir.",
      "en": "Authelia integrates with reverse proxies and provides strong authentication using passwords, TOTP, WebAuthn, and backup codes. It manages access to multiple applications with LDAP or a local user database."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 9091:9091 --name authelia authelia/authelia:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.authelia.com/configuration/",
    "usage": {
      "tr": {
        "steps": [
          "Authelia uygulamasını uygulama menüsünden veya `docker start authelia` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start authelia",
            "desc": "Authelia uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Authelia from your application menu or with the `docker start authelia` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start authelia",
            "desc": "Starts Authelia"
          }
        ]
      }
    }
  },
  {
    "id": "photoprism",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "PhotoPrism",
    "license": "AGPL-3.0",
    "url": "https://www.photoprism.app/",
    "tags": [
      "Fotoğraf",
      "Yapay zekâ",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Fotoğraf arşivlerini etiketleyip arayan, kendi sunucunuzda çalışan yapay zekâ destekli galeri.",
      "en": "An AI-powered photo gallery for organising and searching photo archives on your own server."
    },
    "description": {
      "tr": "PhotoPrism; yüz, nesne ve konum tanıma ile fotoğrafları otomatik etiketler, harita ve zaman çizelgesi görünümleri sunar. Ham dosyaları destekler ve depolama alanınızı kontrol etmenize olanak tanır.",
      "en": "PhotoPrism automatically tags photos using face, object, and location recognition, with map and timeline views. It supports RAW files and lets you keep control of your storage."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name photoprism -p 2342:2342 -e PHOTOPRISM_ADMIN_PASSWORD=change-me -v ~/Pictures:/photoprism/originals -v photoprism:/photoprism/storage photoprism/photoprism:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.photoprism.app/",
    "usage": {
      "tr": {
        "steps": [
          "PhotoPrism uygulamasını uygulama menüsünden veya `docker start photoprism` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start photoprism",
            "desc": "PhotoPrism uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch PhotoPrism from your application menu or with the `docker start photoprism` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start photoprism",
            "desc": "Starts PhotoPrism"
          }
        ]
      }
    }
  },
  {
    "id": "radicale",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Radicale",
    "license": "GPL-3.0",
    "url": "https://radicale.org/",
    "tags": [
      "CalDAV",
      "CardDAV",
      "Takvim"
    ],
    "summary": {
      "tr": "Takvim ve kişi listelerini CalDAV ve CardDAV üzerinden eşitlemek için hafif sunucu.",
      "en": "A lightweight server for syncing calendars and contacts over CalDAV and CardDAV."
    },
    "description": {
      "tr": "Radicale; Python ile yazılmış küçük bir CalDAV/CardDAV sunucusudur ve takvimlerinizi kendi altyapınızda saklamanızı sağlar. Thunderbird, KDE Kontact ve mobil istemcilerle uyumlu çalışır.",
      "en": "Radicale is a small Python CalDAV/CardDAV server that keeps your calendars on your own infrastructure. It works with Thunderbird, KDE Kontact, and mobile clients."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install radicale",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install radicale",
        "hint": "dnf"
      }
    ],
    "type": "Web",
    "docsUrl": "https://radicale.org/",
    "usage": {
      "tr": {
        "steps": [
          "Radicale uygulamasını uygulama menüsünden veya `radicale --version` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "radicale --version",
            "desc": "Radicale uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Radicale from your application menu or with the `radicale --version` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "radicale --version",
            "desc": "Starts Radicale"
          }
        ]
      }
    }
  },
  {
    "id": "docker-mailserver",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Docker Mailserver",
    "license": "MIT",
    "url": "https://docker-mailserver.github.io/docker-mailserver/",
    "tags": [
      "E-posta sunucusu",
      "SMTP",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Postfix, Dovecot ve antispam bileşenlerini tek konteynerde birleştiren e-posta sunucusu.",
      "en": "An email server that bundles Postfix, Dovecot, and anti-spam components in one container."
    },
    "description": {
      "tr": "Docker Mailserver; SMTP, IMAP, DKIM, spam ve virüs kontrollerini yapılandırılabilir bir konteyner düzeninde sunar. Kendi alan adınız için posta kutusu oluşturup kullanıcı eklemeyi komut satırı araçlarıyla kolaylaştırır.",
      "en": "Docker Mailserver provides SMTP, IMAP, DKIM, spam, and virus checks in a configurable container setup. It makes creating mailboxes and adding users for your own domain easy with CLI tools."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name mailserver -p 25:25 -p 143:143 -p 587:587 -p 993:993 -v maildata:/var/mail -v mailstate:/var/mail-state -v mailconfig:/tmp/docker-mailserver -e ENABLE_SPAMASSASSIN=0 -e SSL_TYPE=self-signed ghcr.io/docker-mailserver/docker-mailserver:latest",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docker-mailserver.github.io/docker-mailserver/",
    "usage": {
      "tr": {
        "steps": [
          "Docker Mailserver aracını uçbirimde `docker start mailserver` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "docker start mailserver",
            "desc": "Docker Mailserver uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Docker Mailserver tool in a terminal with the `docker start mailserver` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "docker start mailserver",
            "desc": "Starts Docker Mailserver"
          }
        ]
      }
    }
  },
  {
    "id": "libvirt",
    "categoryId": "virtualization",
    "subcategoryId": "hypervisors",
    "name": "libvirt",
    "license": "LGPL-2.1-or-later",
    "url": "https://libvirt.org/",
    "tags": [
      "Sanallaştırma",
      "KVM",
      "API"
    ],
    "summary": {
      "tr": "KVM, QEMU ve diğer hipervizörleri yönetmek için açık kaynak sanallaştırma API'si ve araçları.",
      "en": "An open-source virtualisation API and toolset for managing KVM, QEMU and other hypervisors."
    },
    "description": {
      "tr": "libvirt; sanal makineler, depolama havuzları ve ağları tek bir API üzerinden yönetir. `virsh` komut satırı aracı ve birçok grafik istemci libvirt üzerinde çalışır.",
      "en": "libvirt manages virtual machines, storage pools and networks through a single API. The `virsh` command-line tool and many graphical clients work on top of libvirt."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install libvirt-daemon-system libvirt-clients",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://libvirt.org/docs.html",
    "usage": {
      "tr": {
        "steps": [
          "`sudo systemctl enable --now libvirtd` komutuyla arka plan servisini başlatın.",
          "`virsh list --all` ile sanal makineleri listeleyip `virsh start` ile başlatın."
        ],
        "tips": [
          {
            "cmd": "virsh list --all",
            "desc": "Tüm sanal makineleri listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the background service with `sudo systemctl enable --now libvirtd`.",
          "List virtual machines with `virsh list --all` and start one with `virsh start`."
        ],
        "tips": [
          {
            "cmd": "virsh list --all",
            "desc": "List all virtual machines"
          }
        ]
      }
    }
  },
  {
    "id": "lxd",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "LXD",
    "license": "Apache-2.0",
    "url": "https://canonical.com/lxd",
    "tags": [
      "Konteyner",
      "Sistem konteyneri",
      "Bulut"
    ],
    "summary": {
      "tr": "Tam işletim sistemi konteynerleri ve sanal makineler yöneten sistem konteyner yöneticisi.",
      "en": "A system container manager for full operating system containers and virtual machines."
    },
    "description": {
      "tr": "LXD; hafif sistem konteynerleri ve KVM tabanlı sanal makineler çalıştırır. REST API'si, kümeler arası taşıma ve profil tabanlı kaynak sınırlaması sunar.",
      "en": "LXD runs lightweight system containers and KVM-based virtual machines. It offers a REST API, cluster migration and profile-based resource limits."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install lxd",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://documentation.ubuntu.com/lxd/",
    "usage": {
      "tr": {
        "steps": [
          "`sudo lxd init` komutuyla başlangıç yapılandırmasını tamamlayın.",
          "`lxc launch ubuntu:24.04 ilk-konteyner` gibi bir komutla konteyner oluşturun."
        ],
        "tips": [
          {
            "cmd": "lxc list",
            "desc": "Konteynerleri ve makineleri listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Complete the initial configuration with `sudo lxd init`.",
          "Create a container with a command such as `lxc launch ubuntu:24.04 first-container`."
        ],
        "tips": [
          {
            "cmd": "lxc list",
            "desc": "List containers and virtual machines"
          }
        ]
      }
    }
  },
  {
    "id": "navidrome",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Navidrome",
    "license": "GPL-3.0-or-later",
    "url": "https://www.navidrome.org/",
    "tags": [
      "Müzik sunucusu",
      "Subsonic",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Kendi müzik arşivinizi tarayıp web ve mobil istemcilere yayınlayan açık kaynak sunucu.",
      "en": "An open-source music server that indexes your library and streams it to web and mobile clients."
    },
    "description": {
      "tr": "Navidrome; müzik klasörünüzü tarayarak Subsonic uyumlu API sunar ve tarayıcıdan çalabilir. Kapak resimleri, çalma listeleri ve çok kullanıcılı erişim destekler.",
      "en": "Navidrome indexes your music folder, exposes a Subsonic-compatible API and plays in the browser. It supports cover art, playlists and multi-user access."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name navidrome -p 4533:4533 -v /path/to/music:/music:ro -v /path/to/data:/data deluan/navidrome:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.navidrome.org/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutundaki müzik ve veri yollarını kendi klasörlerinizle değiştirin.",
          "Tarayıcıdan http://localhost:4533 adresini açıp yönetici hesabı oluşturun."
        ],
        "tips": [
          {
            "cmd": "docker logs navidrome",
            "desc": "Sunucu günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Replace the music and data paths in the Docker command with your own folders.",
          "Open http://localhost:4533 in a browser and create the administrator account."
        ],
        "tips": [
          {
            "cmd": "docker logs navidrome",
            "desc": "Show server logs"
          }
        ]
      }
    }
  },
  {
    "id": "calibre-web",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Calibre-Web",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/janeczku/calibre-web",
    "tags": [
      "E-kitap",
      "Kütüphane",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Calibre kütüphanenizi web üzerinden taramaya ve okumaya açan açık kaynak sunucu.",
      "en": "An open-source server that exposes your Calibre library for browsing and reading on the web."
    },
    "description": {
      "tr": "Calibre-Web; mevcut Calibre veritabanınızı kullanarak kitap listeleme, indirme ve tarayıcıda okuma sunar. Kullanıcı hesapları ve raf yönetimi içerir.",
      "en": "Calibre-Web uses your existing Calibre database to provide book browsing, downloads and in-browser reading. It includes user accounts and shelf management."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name calibre-web -p 8083:8083 -e PUID=1000 -e PGID=1000 -e TZ=Europe/Istanbul -v /path/to/config:/config -v /path/to/books:/books linuxserver/calibre-web",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/janeczku/calibre-web/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutundaki yapılandırma ve kitap yollarını kendi klasörlerinizle değiştirin.",
          "Tarayıcıdan http://localhost:8083 adresini açıp ilk kurulumu tamamlayın."
        ],
        "tips": [
          {
            "cmd": "docker logs calibre-web",
            "desc": "Sunucu günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Replace the config and books paths in the Docker command with your own folders.",
          "Open http://localhost:8083 in a browser and complete the first-run setup."
        ],
        "tips": [
          {
            "cmd": "docker logs calibre-web",
            "desc": "Show server logs"
          }
        ]
      }
    }
  },
  {
    "id": "watchtower",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Watchtower",
    "license": "Apache-2.0",
    "url": "https://containrrr.dev/watchtower/",
    "tags": [
      "Docker",
      "Otomatik güncelleme",
      "Konteyner"
    ],
    "summary": {
      "tr": "Çalışan Docker konteynerlerini yeni imajlar çıktığında otomatik güncelleyen yardımcı.",
      "en": "A helper that automatically updates running Docker containers when new images are released."
    },
    "description": {
      "tr": "Watchtower, Docker API'sini izleyerek güncellenmiş imajları algılar ve konteynerleri aynı yapılandırmayla yeniden başlatır. Zamanlayıcı ve seçici etiket filtreleri destekler.",
      "en": "Watchtower monitors the Docker API, detects updated images and restarts containers with the same configuration. It supports schedules and label-based selection."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name watchtower -v /var/run/docker.sock:/var/run/docker.sock containrrr/watchtower",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://containrrr.dev/watchtower/",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutunu çalıştırarak Watchtower'ı başlatın.",
          "Güncelleme aralığını değiştirmek için `--interval` seçeneğini saniye cinsinden ekleyin."
        ],
        "tips": [
          {
            "cmd": "docker logs watchtower",
            "desc": "Güncelleme günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Docker command to start Watchtower.",
          "Add the `--interval` option in seconds to change the update schedule."
        ],
        "tips": [
          {
            "cmd": "docker logs watchtower",
            "desc": "Show update logs"
          }
        ]
      }
    }
  },
  {
    "id": "headlamp",
    "categoryId": "virtualization",
    "subcategoryId": "containers",
    "name": "Headlamp",
    "license": "Apache-2.0",
    "url": "https://headlamp.dev/",
    "tags": [
      "Kubernetes",
      "Arayüz",
      "Küme"
    ],
    "summary": {
      "tr": "Kubernetes kümelerini görsel olarak incelemek ve yönetmek için genişletilebilir arayüz.",
      "en": "An extensible interface for inspecting and managing Kubernetes clusters visually."
    },
    "description": {
      "tr": "Headlamp; kaynakları listelemek, günlükleri okumak ve nesneleri düzenlemek için modern bir Kubernetes arayüzü sunar. Eklentilerle genişletilebilir ve birden fazla kümeye bağlanabilir.",
      "en": "Headlamp provides a modern Kubernetes interface for listing resources, reading logs and editing objects. It is extensible with plugins and can connect to multiple clusters."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.kinvolk.Headlamp",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://headlamp.dev/docs/latest/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve kubeconfig dosyanızı ekleyerek kümeye bağlanın.",
          "Kaynak ağacından iş yüklerini, pod'ları ve günlükleri inceleyin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.kinvolk.Headlamp",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add your kubeconfig file to connect to a cluster.",
          "Inspect workloads, pods and logs from the resource tree."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.kinvolk.Headlamp",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "owncloud",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "ownCloud",
    "license": "AGPL-3.0-or-later",
    "url": "https://owncloud.com/",
    "tags": [
      "Dosya paylaşımı",
      "Bulut",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Kendi sunucunuzda dosya depolama, eşitleme ve paylaşım sunan açık kaynak bulut platformu.",
      "en": "An open-source cloud platform for file storage, sync and sharing on your own server."
    },
    "description": {
      "tr": "ownCloud; web arayüzü ve masaüstü/mobil istemcilerle dosya eşitleme, paylaşımlar ve sürüm geçmişi sunar. Kendi donanımınızda çalışan özel bulut oluşturur.",
      "en": "ownCloud provides file sync, sharing and version history through its web interface and desktop/mobile clients. It creates a private cloud on your own hardware."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name owncloud -p 8080:8080 -e OWNCLOUD_DOMAIN=localhost:8080 -v owncloud_files:/mnt/data owncloud/server",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://doc.owncloud.com/server/",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutunu çalıştırın ve `OWNCLOUD_DOMAIN` değerini erişim adresinize göre ayarlayın.",
          "Tarayıcıdan http://localhost:8080 adresini açıp yönetici hesabını oluşturun."
        ],
        "tips": [
          {
            "cmd": "docker logs owncloud",
            "desc": "Sunucu günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Docker command and adjust `OWNCLOUD_DOMAIN` to your access address.",
          "Open http://localhost:8080 in a browser and create the administrator account."
        ],
        "tips": [
          {
            "cmd": "docker logs owncloud",
            "desc": "Show server logs"
          }
        ]
      }
    }
  },
  {
    "id": "seafile-client",
    "categoryId": "virtualization",
    "subcategoryId": "cloud",
    "name": "Seafile Client",
    "icon": "com.seafile.Client",
    "license": "Apache-2.0",
    "url": "https://www.seafile.com/",
    "tags": [
      "Virtualization & Cloud",
      "Bulut ve Kendi Sunucun",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Seafile sunucuları için dosya eşitleme masaüstü istemcisi.",
      "en": "Seafile file sync desktop client"
    },
    "description": {
      "tr": "Seafile sunucuları için dosya eşitleme masaüstü istemcisi. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Seafile is an open source file syncing and collaboration platform for teams. It comes with Dropbox-like file syncing, but is designed to be better suited to teamwork. You can build a file sharing and syncing service for your team on your servers."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.seafile.Client",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.seafile.com/",
    "usage": {
      "tr": {
        "steps": [
          "Seafile Client uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.seafile.Client",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.seafile.Client",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Seafile Client from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.seafile.Client",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.seafile.Client",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
