window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "k3s-kubernetes-gitops-guide",
    "category": "terminal-containers",
    "order": 5,
    "icon": "layers",
    "tone": "ink",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 48,
    "level": {
      "tr": "İleri",
      "en": "Advanced"
    },
    "title": {
      "tr": "k3s ve GitOps ile İleri Kubernetes: Ingress, TLS, Depolama, İzleme ve Yedekleme",
      "en": "Advanced Kubernetes with k3s and GitOps: Ingress, TLS, Storage, Monitoring, and Backup"
    },
    "summary": {
      "tr": "İleri seviye, uygulamalı bir Kubernetes rehberi: k3s kurulumu ve güvenliği, kubectl ve manifestler, Helm, Traefik Ingress ve cert-manager ile TLS, Longhorn depolama, Argo CD ile GitOps, Sealed Secrets, Prometheus/Grafana izleme, Velero ve etcd yedekleme, güncelleme ve sorun giderme.",
      "en": "An advanced, hands-on Kubernetes guide: k3s installation and security, kubectl and manifests, Helm, Traefik Ingress and TLS with cert-manager, Longhorn storage, GitOps with Argo CD, Sealed Secrets, Prometheus/Grafana monitoring, Velero and etcd backups, upgrades, and troubleshooting."
    },
    "highlights": {
      "tr": [
        "Tek düğümden çok düğümlü kümeye k3s kurulumu, düğüm katılımı ve güvenlik temelleri",
        "Traefik Ingress, cert-manager ile Let's Encrypt TLS ve Longhorn ile kalıcı depolama",
        "Argo CD ile GitOps, Sealed Secrets ile şifreli sır yönetimi ve kademeli yükseltme",
        "Prometheus/Grafana izleme, Velero ve etcd yedekleme ile felaket kurtarma ve sorun giderme"
      ],
      "en": [
        "k3s installation from a single node to a multi-node cluster, node joining, and security fundamentals",
        "Traefik Ingress, Let's Encrypt TLS with cert-manager, and persistent storage with Longhorn",
        "GitOps with Argo CD, encrypted secret management with Sealed Secrets, and controlled upgrades",
        "Prometheus/Grafana monitoring, disaster recovery with Velero and etcd backups, and troubleshooting"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Kubernetes",
        "k3s",
        "GitOps",
        "Argo CD",
        "Helm",
        "Longhorn",
        "Prometheus",
        "İleri Seviye"
      ],
      "en": [
        "Linux",
        "Kubernetes",
        "k3s",
        "GitOps",
        "Argo CD",
        "Helm",
        "Longhorn",
        "Prometheus",
        "Advanced"
      ]
    },
    "sections": [
      {
        "id": "why-k3s",
        "icon": "layers",
        "title": {
          "tr": "Neden k3s? Kubernetes temelleri ve hafif bir küme mimarisi",
          "en": "Why k3s? Kubernetes fundamentals and a lightweight cluster architecture"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kubernetes, konteynerleştirilmiş uygulamaları birden çok sunucuda otomatik olarak dağıtmak, ölçeklemek ve iyileştirmek için kullanılan bir orkestrasyon platformudur. Pod (en küçük çalışma birimi), Deployment (sürüm ve replika yönetimi), Service (kalıcı ağ uç noktası), Ingress (HTTP yönlendirme), ConfigMap/Secret (yapılandırma ve sırlar), PersistentVolume (kalıcı depolama) ve Namespace (mantıksal ayrım) temel kavramlardır. k3s, bu API'nin üretimde kullanılabilen hafif bir dağıtımıdır: tek bir ikili dosya, gömülü containerd, varsayılan olarak Traefik Ingress, ServiceLB ve local-path depolama sağlayıcısıyla gelir; tek düğümde ya da üç düğümlü yüksek erişilebilir bir kümede çalışabilir.",
              "en": "Kubernetes is an orchestration platform for automatically deploying, scaling, and healing containerized applications across multiple servers. Pods (the smallest unit of work), Deployments (version and replica management), Services (stable network endpoints), Ingress (HTTP routing), ConfigMaps/Secrets (configuration and secrets), PersistentVolumes (persistent storage), and Namespaces (logical separation) are the core concepts. k3s is a lightweight, production-usable distribution of that API: it ships as a single binary with embedded containerd, Traefik Ingress by default, ServiceLB, and a local-path storage provider; it runs on a single node or on a three-node high-availability cluster."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Bileşen",
                "k3s'te karşılığı",
                "Görevi"
              ],
              "en": [
                "Component",
                "In k3s",
                "Role"
              ]
            },
            "rows": {
              "tr": [
                [
                  "API sunucusu",
                  "k3s server süreci (6443)",
                  "Tüm küme işlemlerinin merkezi; kubectl buraya bağlanır."
                ],
                [
                  "Veri deposu",
                  "Gömülü SQLite (tek düğüm) veya embedded etcd (HA)",
                  "Küme durumunu saklar; yedekleme burada kritiktir."
                ],
                [
                  "Konteyner çalışma zamanı",
                  "Gömülü containerd",
                  "Pod'ları çalıştırır; ayrı Docker kurulumu gerekmez."
                ],
                [
                  "Ağ",
                  "Flannel (VXLAN/WireGuard) + CoreDNS",
                  "Pod ağı ve servis keşfi."
                ],
                [
                  "Ingress",
                  "Traefik (varsayılan) veya devre dışı bırakılabilir",
                  "HTTP/HTTPS trafiğini servislere yönlendirir."
                ],
                [
                  "Depolama",
                  "local-path (varsayılan) veya Longhorn",
                  "Pod'lara kalıcı disk sağlar."
                ],
                [
                  "Yük dengeleyici",
                  "ServiceLB (Klipper)",
                  "LoadBalancer tipi servisleri düğüm IP'lerine açar."
                ]
              ],
              "en": [
                [
                  "API server",
                  "k3s server process (6443)",
                  "Centre of all cluster operations; kubectl connects here."
                ],
                [
                  "Data store",
                  "Embedded SQLite (single node) or embedded etcd (HA)",
                  "Stores cluster state; backups here are critical."
                ],
                [
                  "Container runtime",
                  "Embedded containerd",
                  "Runs pods; no separate Docker install is needed."
                ],
                [
                  "Network",
                  "Flannel (VXLAN/WireGuard) + CoreDNS",
                  "Pod network and service discovery."
                ],
                [
                  "Ingress",
                  "Traefik (default) or can be disabled",
                  "Routes HTTP/HTTPS traffic to services."
                ],
                [
                  "Storage",
                  "local-path (default) or Longhorn",
                  "Provides persistent disks to pods."
                ],
                [
                  "Load balancer",
                  "ServiceLB (Klipper)",
                  "Exposes LoadBalancer services on node IPs."
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu rehberdeki hedef mimari şudur: üç düğümlü bir k3s kümesi (1 server + 2 agent veya 3 server), Traefik ile dışarıya açılan servisler, cert-manager ile otomatik Let's Encrypt sertifikaları, Longhorn ile çoğaltılmış kalıcı diskler, Argo CD ile Git deposundan sürekli senkronizasyon, kube-prometheus-stack ile izleme ve Velero ile yedekleme. Küçük bir ev laboratuvarında tek düğümle de başlayabilirsiniz; ancak Longhorn'un disk çoğaltması ve yüksek erişilebilirlik için en az üç düğüm gerekir. Bu rehber ileri seviyedir; Docker ve Linux ağ temellerini bildiğiniz varsayılır.",
              "en": "The target architecture in this guide is: a three-node k3s cluster (1 server + 2 agents or 3 servers), services exposed through Traefik, automatic Let's Encrypt certificates with cert-manager, replicated persistent volumes with Longhorn, continuous sync from a Git repository with Argo CD, monitoring with kube-prometheus-stack, and backups with Velero. You can start with a single node in a small home lab, but Longhorn replication and high availability need at least three nodes. This is an advanced guide; Docker and Linux networking fundamentals are assumed."
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Öğrenmek için tek düğüm, üretim için en az üç",
              "en": "Single node for learning, at least three for production"
            },
            "text": {
              "tr": "Tek düğümlü k3s ile tüm kavramları ve manifestleri öğrenebilirsiniz. Ancak bir düğüm çöktüğünde küme tamamen durur; Longhorn varsayılan olarak 3 kopya ister. Üretim benzeri bir laboratuvar için üç sanal makine ayırın ve her birine en az 2 vCPU, 4 GB RAM, 40 GB disk verin.",
              "en": "With single-node k3s you can learn all concepts and manifests. But if the node fails the cluster stops entirely; Longhorn asks for 3 replicas by default. For a production-like lab allocate three virtual machines with at least 2 vCPU, 4 GB RAM, and 40 GB disk each."
            }
          }
        ]
      },
      {
        "id": "lab-and-prerequisites",
        "icon": "server",
        "title": {
          "tr": "Ön koşullar: düğümler, işletim sistemi, güvenlik duvarı ve DNS",
          "en": "Prerequisites: nodes, operating system, firewall, and DNS"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "k3s kurmadan önce düğümlerin hazırlanması gerekir. Her düğümde benzersiz bir hostname, sabit bir IP adresi, doğru saat (NTP), cgroup v2 ve yeterli kaynak olmalıdır. Ubuntu 24.04 LTS veya Debian 12/13 gibi güncel bir dağıtım kullanın; takas (swap) bellek konusunda sorun çıkarabileceği için k3s düğümlerinde genellikle kapatılır. Düğümler arasında gerekli portlar açık olmalıdır: 6443/tcp (API), 8472/udp (Flannel VXLAN), 10250/tcp (kubelet), 51820/udp (WireGuard kullanılıyorsa), ayrıca giriş trafiği için 80/tcp ve 443/tcp. Dışarıdan erişilecek servisler için alan adınızın A/AAAA kayıtlarını (gerekirse wildcard) düğüm IP'lerine yönlendirin.",
              "en": "Before installing k3s the nodes must be prepared. Each node needs a unique hostname, a static IP address, accurate time (NTP), cgroup v2, and sufficient resources. Use a current distribution such as Ubuntu 24.04 LTS or Debian 12/13; swap can cause memory issues and is usually disabled on k3s nodes. The required ports must be open between nodes: 6443/tcp (API), 8472/udp (Flannel VXLAN), 10250/tcp (kubelet), 51820/udp (if using WireGuard), plus 80/tcp and 443/tcp for ingress traffic. Point your domain's A/AAAA records (wildcard if needed) at the node IPs for services exposed externally."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Düğüm",
                "Örnek IP",
                "Rol",
                "Asgari kaynak"
              ],
              "en": [
                "Node",
                "Example IP",
                "Role",
                "Minimum resources"
              ]
            },
            "rows": {
              "tr": [
                [
                  "k3s-1",
                  "192.168.56.11",
                  "Server (kontrol düzlemi)",
                  "2 vCPU, 4 GB RAM, 40 GB SSD"
                ],
                [
                  "k3s-2",
                  "192.168.56.12",
                  "Agent (iş yükü)",
                  "2 vCPU, 4 GB RAM, 40 GB SSD"
                ],
                [
                  "k3s-3",
                  "192.168.56.13",
                  "Agent (iş yükü)",
                  "2 vCPU, 4 GB RAM, 40 GB SSD"
                ],
                [
                  "DNS",
                  "*.lab.example.com → 192.168.56.11",
                  "Ingress",
                  "Wildcard veya tek tek A kayıtları"
                ],
                [
                  "Yedek deposu",
                  "S3/MinIO veya NFS",
                  "Velero/Longhorn hedefi",
                  "Küme dışında ayrı bir konum"
                ]
              ],
              "en": [
                [
                  "k3s-1",
                  "192.168.56.11",
                  "Server (control plane)",
                  "2 vCPU, 4 GB RAM, 40 GB SSD"
                ],
                [
                  "k3s-2",
                  "192.168.56.12",
                  "Agent (workload)",
                  "2 vCPU, 4 GB RAM, 40 GB SSD"
                ],
                [
                  "k3s-3",
                  "192.168.56.13",
                  "Agent (workload)",
                  "2 vCPU, 4 GB RAM, 40 GB SSD"
                ],
                [
                  "DNS",
                  "*.lab.example.com → 192.168.56.11",
                  "Ingress",
                  "Wildcard or individual A records"
                ],
                [
                  "Backup store",
                  "S3/MinIO or NFS",
                  "Velero/Longhorn target",
                  "A separate location outside the cluster"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Düğüm hazırlığı (her düğümde çalıştırın)",
              "en": "Node preparation (run on every node)"
            },
            "text": "# Static hostname and /etc/hosts entries for all cluster nodes\nsudo hostnamectl set-hostname k3s-1\nsudo tee -a /etc/hosts <<'EOF'\n192.168.56.11 k3s-1\n192.168.56.12 k3s-2\n192.168.56.13 k3s-3\nEOF\n\n# Disable swap now and after reboot (k3s nodes normally run without swap)\nsudo swapoff -a\nsudo sed -i '/ swap / s/^/#/' /etc/fstab\nfree -h\n\n# Install basic tools and keep time in sync\nsudo apt update\nsudo apt install -y curl ca-certificates jq apt-transport-https chrony\nsudo timedatectl set-timezone UTC\n\n# Firewall on the server node (adjust to your network and add agent nodes)\nsudo ufw default deny incoming\nsudo ufw allow 22/tcp\nsudo ufw allow 6443/tcp\nsudo ufw allow 8472/udp\nsudo ufw allow 10250/tcp\nsudo ufw allow 51820/udp\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable\n\n# Verify cgroup v2 and kernel modules\nstat -fc %T /sys/fs/cgroup\nlsmod | grep -E 'br_netfilter|overlay' || true",
            "note": {
              "tr": "Buradaki IP adresleri ve hostname'ler örnektir; kendi laboratuvarınıza uyarlayın. Birden çok server düğümüyle yüksek erişilebilirlik kuracaksanız ek olarak 2379/tcp ve 2380/tcp (embedded etcd) portlarını server düğümleri arasında açın. Gerçek sunucularda UFW yerine bulut güvenlik grupları veya nftables kullanılıyor olabilir; mantık aynıdır.",
              "en": "The IP addresses and hostnames here are examples; adapt them to your lab. If you build high availability with multiple server nodes, also open 2379/tcp and 2380/tcp (embedded etcd) between server nodes. Real servers may use cloud security groups or nftables instead of UFW; the logic is the same."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "K3s_TOKEN'ı sır olarak koruyun",
              "en": "Protect K3S_TOKEN as a secret"
            },
            "text": {
              "tr": "Agent düğümlerini kümeye katmak için kullanılan token, kümeye katılma yetkisi verir. Token'ı sohbet, e-posta veya Git deposuna yazmayın; yalnızca güvenli bir kanaldan agent düğümlerine iletin. Kümeye dışarıdan erişim gerekiyorsa API sunucusunu doğrudan internete açmak yerine VPN veya bir bastion sunucusu arkasına alın.",
              "en": "The token used to join agent nodes to the cluster grants the right to join. Do not put the token in chat, email, or a Git repository; transfer it to agent nodes over a secure channel only. If the cluster needs external access, put the API server behind a VPN or bastion host instead of exposing it directly to the internet."
            }
          }
        ]
      },
      {
        "id": "install-k3s",
        "icon": "download",
        "title": {
          "tr": "k3s kurulumu: server, agent katılımı ve kubectl erişimi",
          "en": "Installing k3s: server, joining agents, and kubectl access"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "k3s kurulumu resmî get.k3s.io betiğiyle yapılır. Üretimde sürümü sabitlemek için INSTALL_K3S_VERSION ortam değişkenini kullanın ve önemli ayarları /etc/rancher/k3s/config.yaml dosyasına yazın. Server düğümünde k3s servisi başladıktan sonra /etc/rancher/k3s/k3s.yaml dosyasındaki kubeconfig ile kubectl kullanılabilir. Agent düğümleri K3S_URL ve K3S_TOKEN ile server'a bağlanır. Kurulumdan sonra düğümlerin Ready durumda olduğunu ve sistem pod'larının (CoreDNS, Traefik, local-path, metrics-server) çalıştığını doğrulayın.",
              "en": "k3s is installed with the official get.k3s.io script. To pin a version in production use the INSTALL_K3S_VERSION environment variable and put important settings in /etc/rancher/k3s/config.yaml. Once the k3s service is running on the server node, kubectl can use the kubeconfig at /etc/rancher/k3s/k3s.yaml. Agent nodes join the server with K3S_URL and K3S_TOKEN. After installation verify the nodes are Ready and the system pods (CoreDNS, Traefik, local-path, metrics-server) are running."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Tek düğümlü server kurulumu ve doğrulama",
              "en": "Single-node server installation and verification"
            },
            "text": "# Server configuration file (read by k3s on every start)\nsudo mkdir -p /etc/rancher/k3s\nsudo tee /etc/rancher/k3s/config.yaml >/dev/null <<'EOF'\n# Allow the current user to read the kubeconfig; tighten this in production\nwrite-kubeconfig-mode: \"0640\"\n# Enable secrets encryption at rest for the embedded datastore\nsecrets-encryption: true\n# Advertise the node's reachable address and add extra TLS SANs if needed\ntls-san:\n  - \"k3s-1\"\n  - \"k3s.lab.example.com\"\nEOF\n\n# Install a pinned k3s release (replace with the current stable version)\ncurl -sfL https://get.k3s.io |   INSTALL_K3S_VERSION=\"v1.32.4+k3s1\"   sh -s - server\n\n# Wait for the service and inspect the cluster\nsudo systemctl status k3s --no-pager | head -12\nsudo k3s kubectl get nodes -o wide\nsudo k3s kubectl get pods -A\n\n# Make kubectl usable for your user account\nmkdir -p ~/.kube\nsudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config\nsudo chown \"$USER\":\"$USER\" ~/.kube/config\nchmod 600 ~/.kube/config\nkubectl get nodes\nkubectl get storageclass\n\n# Show the join token (treat it as a secret!)\nsudo cat /var/lib/rancher/k3s/server/node-token",
            "note": {
              "tr": "Sürüm numarası örnektir; kurulumdan önce k3s sürüm notlarından güncel kararlı sürümü seçin. secrets-encryption ayarı veritabanındaki Secret nesnelerini şifreler; mevcut bir kümede etkinleştirmek ek adımlar gerektirebilir, yeni kümede baştan açmak en kolayıdır. k3s.yaml içindeki server adresi 127.0.0.1'dir; kubectl'i başka bir makineden kullanacaksanız bu adresi server düğümünün IP'si veya DNS adıyla değiştirin.",
              "en": "The version number is an example; choose the current stable release from the k3s release notes before installing. The secrets-encryption setting encrypts Secret objects in the datastore; enabling it on an existing cluster may need extra steps, so enabling it from the start on a new cluster is easiest. The server address in k3s.yaml is 127.0.0.1; if you will use kubectl from another machine, replace it with the server node's IP or DNS name."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Agent düğümlerini kümeye katma",
              "en": "Joining agent nodes to the cluster"
            },
            "text": "# Run on each agent node. Copy the token from the server securely first.\nexport K3S_URL=\"https://192.168.56.11:6443\"\nexport K3S_TOKEN=\"REPLACE_WITH_SERVER_NODE_TOKEN\"\n\ncurl -sfL https://get.k3s.io |   INSTALL_K3S_VERSION=\"v1.32.4+k3s1\"   sh -s - agent\n\n# Verify from the server node that all nodes are Ready\nkubectl get nodes -o wide\nkubectl get pods -A -o wide\n\n# Check k3s service logs on an agent if a node stays NotReady\nsudo journalctl -u k3s-agent -n 100 --no-pager\n# On the server: sudo journalctl -u k3s -n 100 --no-pager\n\n# Optional: uninstall k3s from a node (removes k3s and its data!)\n# Server: sudo /usr/local/bin/k3s-uninstall.sh\n# Agent:  sudo /usr/local/bin/k3s-agent-uninstall.sh",
            "note": {
              "tr": "Agent düğümünde k3s-agent servisi çalışır. Düğüm NotReady kalıyorsa önce ağ bağlantısını (6443/tcp, 8472/udp), hostname tekrarını ve saat farkını kontrol edin. Kaldırma betikleri tüm küme verisini ve pod disklerini sildiği için üretimde çalıştırmadan önce yedek alın.",
              "en": "The k3s-agent service runs on agent nodes. If a node stays NotReady, first check network connectivity (6443/tcp, 8472/udp), duplicate hostnames, and clock skew. The uninstall scripts delete all cluster data and pod disks, so take a backup before running them in production."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Yüksek erişilebilirlik için ilk server'ı '--cluster-init' ile embedded etcd kullanacak şekilde kurun; diğer server düğümleri aynı token ve K3S_URL ile katılır. Üç server düğümü çoğunluk (quorum) sağlar; iki server'lı kurulum bir düğüm kaybında yazılamaz hâle gelir. Tek server'lı kümede SQLite kullanılır ve veri /var/lib/rancher/k3s/server/db/ altında tutulur. Her iki durumda da düzenli yedekleme ve geri yükleme tatbikatı zorunludur; bu rehberin ilerleyen bölümlerinde Velero ve etcd yedeğine değineceğiz.",
              "en": "For high availability install the first server with '--cluster-init' so it uses embedded etcd; additional server nodes join with the same token and K3S_URL. Three server nodes provide quorum; a two-server setup becomes unwritable when one node is lost. A single-server cluster uses SQLite and stores data under /var/lib/rancher/k3s/server/db/. In both cases regular backups and restore drills are mandatory; later sections cover Velero and etcd snapshots."
            }
          }
        ]
      },
      {
        "id": "kubectl-and-manifests",
        "icon": "code",
        "title": {
          "tr": "kubectl ve bildirimsel manifestler: Deployment, Service, probe ve limitler",
          "en": "kubectl and declarative manifests: Deployment, Service, probes, and limits"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kubernetes'te kaynaklar bildirimsel YAML dosyalarıyla tanımlanır ve 'kubectl apply' ile uygulanır. Emir vermek ('şu pod'u başlat') yerine istenen durumu yazarsınız ('bu imajdan 2 replika çalışsın, şu kaynaklarla, şu sağlık kontrolleriyle'); küme mevcut durumu istenen duruma getirir. Üretim kalitesindeki bir Deployment'ta kaynak istek ve limitleri, readiness/liveness probe'ları, güvenlik bağlamı (root olmayan kullanıcı, salt okunur kök dosya sistemi) ve açık etiketler (labels) bulunur. Service, pod'lara kalıcı bir DNS adı ve yük dengeleme sağlar.",
              "en": "In Kubernetes resources are defined in declarative YAML files and applied with 'kubectl apply'. Instead of issuing commands ('start that pod'), you write the desired state ('run 2 replicas from this image with these resources and health checks'); the cluster brings the current state to the desired state. A production-quality Deployment includes resource requests and limits, readiness/liveness probes, a security context (non-root user, read-only root filesystem), and clear labels. A Service gives pods a stable DNS name and load balancing."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Örnek Deployment ve Service manifesti",
              "en": "Example Deployment and Service manifest"
            },
            "text": "# demo.yaml - a small, production-minded application workload\napiVersion: v1\nkind: Namespace\nmetadata:\n  name: demo\n---\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: demo\n  namespace: demo\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: demo\n  template:\n    metadata:\n      labels:\n        app: demo\n    spec:\n      securityContext:\n        runAsNonRoot: true\n        runAsUser: 10001\n        seccompProfile:\n          type: RuntimeDefault\n      containers:\n        - name: demo\n          image: ghcr.io/example/demo:1.0.0\n          ports:\n            - containerPort: 8080\n          resources:\n            requests:\n              cpu: 100m\n              memory: 128Mi\n            limits:\n              cpu: 500m\n              memory: 256Mi\n          readinessProbe:\n            httpGet:\n              path: /healthz\n              port: 8080\n            initialDelaySeconds: 5\n            periodSeconds: 10\n          livenessProbe:\n            httpGet:\n              path: /healthz\n              port: 8080\n            initialDelaySeconds: 15\n            periodSeconds: 20\n          securityContext:\n            allowPrivilegeEscalation: false\n            readOnlyRootFilesystem: true\n            capabilities:\n              drop: [\"ALL\"]\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: demo\n  namespace: demo\nspec:\n  selector:\n    app: demo\n  ports:\n    - name: http\n      port: 80\n      targetPort: 8080",
            "note": {
              "tr": "Örnekteki ghcr.io/example/demo:1.0.0 imajı yer tutucudur; kendi uygulamanızın imajını ve portunu kullanın. 'kubectl apply -f demo.yaml' sonrasında 'kubectl -n demo get pods,svc', 'kubectl -n demo describe pod' ve 'kubectl -n demo logs deploy/demo' ile durumu izleyin. 'kubectl diff -f demo.yaml' değişikliği uygulamadan önce neyin değişeceğini gösterir.",
              "en": "The ghcr.io/example/demo:1.0.0 image is a placeholder; use your own application's image and port. After 'kubectl apply -f demo.yaml' follow the state with 'kubectl -n demo get pods,svc', 'kubectl -n demo describe pod', and 'kubectl -n demo logs deploy/demo'. 'kubectl diff -f demo.yaml' shows what would change before you apply it."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Sırlar ve yapılandırma için ConfigMap ve Secret kullanın; ancak Secret nesneleri varsayılan olarak yalnızca base64 kodlamasıdır, şifreleme değildir. Bu yüzden Secret'ları Git'e düz metin koymayın; ilerleyen bölümde Sealed Secrets ile şifreli yönetimi göreceğiz. Uygulama sürümlerini güncellemek için imaj etiketini değiştirip 'kubectl rollout status' ile izleyin; geri almak için 'kubectl rollout undo' kullanılabilir. Kaynakları düzenli olarak 'kubectl get all -A' ile izlemek tek başına yeterli değildir; Git'teki manifestler ile kümedeki durumu karşılaştıran GitOps yaklaşımı bu rehberin merkezindedir.",
              "en": "Use ConfigMaps and Secrets for configuration and secrets; however Secret objects are base64-encoded, not encrypted, by default. Therefore do not put Secrets in Git as plain text; the later section covers encrypted management with Sealed Secrets. To update application versions change the image tag and follow 'kubectl rollout status'; to roll back use 'kubectl rollout undo'. Watching resources with 'kubectl get all -A' is not enough on its own; the GitOps approach that compares manifests in Git with the cluster state is central to this guide."
            }
          }
        ]
      },
      {
        "id": "helm",
        "icon": "package",
        "title": {
          "tr": "Helm: paket yöneticisi, chart'lar, değerler ve geri alma",
          "en": "Helm: package manager, charts, values, and rollback"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Helm, Kubernetes uygulamalarını chart adı verilen sürümlenmiş paketler hâlinde kurmayı, yükseltmeyi ve geri almayı sağlar. Bir chart; şablonlar (templates/), varsayılan değerler (values.yaml), bağımlılıklar (Chart.yaml) ve meta verilerden oluşur. 'helm install' ile bir sürüm (release) oluşturulur; 'helm upgrade' ile yeni değerler uygulanır; 'helm rollback' ile önceki sürüme dönülür. Üretimde chart sürümünü sabitleyin ve değerleri Git'te saklayın. Bu rehberde cert-manager, Longhorn, Argo CD, Sealed Secrets, kube-prometheus-stack ve Velero gibi bileşenleri Helm ile kuracağız.",
              "en": "Helm installs, upgrades, and rolls back Kubernetes applications packaged as versioned charts. A chart consists of templates (templates/), default values (values.yaml), dependencies (Chart.yaml), and metadata. 'helm install' creates a release; 'helm upgrade' applies new values; 'helm rollback' returns to a previous revision. In production pin the chart version and store values in Git. In this guide we will install components such as cert-manager, Longhorn, Argo CD, Sealed Secrets, kube-prometheus-stack, and Velero with Helm."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Helm kurulumu ve temel komutlar",
              "en": "Installing Helm and basic commands"
            },
            "text": "# Install Helm 3 (or use your distribution's package)\ncurl -fsSL https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash\nhelm version\n\n# Add a repository, search, and inspect a chart before installing\nhelm repo add jetstack https://charts.jetstack.io\nhelm repo update\nhelm search repo jetstack/cert-manager\nhelm show values jetstack/cert-manager | head -40\n\n# Render templates locally with your values and lint them\nhelm template my-release jetstack/cert-manager -n cert-manager --set crds.enabled=true >/dev/null\nhelm lint jetstack/cert-manager --set crds.enabled=true\n\n# List releases, see history, upgrade, and roll back\nhelm list -A\nhelm history cert-manager -n cert-manager\nhelm upgrade cert-manager jetstack/cert-manager -n cert-manager --reuse-values\nhelm rollback cert-manager 1 -n cert-manager\n\n# Uninstall a release (be careful with CRDs and persistent data)\n# helm uninstall cert-manager -n cert-manager",
            "note": {
              "tr": "Chart sürümünü sabitlemek için '--version' seçeneğini kullanın. 'helm upgrade' öncesi '--dry-run' veya 'helm diff' eklentisiyle değişiklikleri inceleyin. CRD'ler chart kaldırıldığında genellikle silinmez; bu iyi bir korumadır ama temiz kurulum için ayrıca ele alınmaları gerekir.",
              "en": "Use the '--version' option to pin the chart version. Before 'helm upgrade' review changes with '--dry-run' or the 'helm diff' plugin. CRDs are usually not removed when a chart is uninstalled; this is a good safeguard but they need separate handling for a clean removal."
            }
          }
        ]
      },
      {
        "id": "ingress-and-tls",
        "icon": "globe",
        "title": {
          "tr": "Ingress ve TLS: Traefik, cert-manager ve Let's Encrypt",
          "en": "Ingress and TLS: Traefik, cert-manager, and Let's Encrypt"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "k3s varsayılan olarak Traefik'i Ingress denetleyicisi olarak kurar. Bir Ingress kaynağı, alan adı ve yol kurallarına göre dışarıdan gelen HTTP/HTTPS isteklerini içerideki Service'lere yönlendirir. TLS sertifikalarını elle yönetmek yerine cert-manager kurup bir ClusterIssuer tanımlayın; Ingress üzerine 'cert-manager.io/cluster-issuer' etiketi eklediğinizde sertifika otomatik alınır, yenilenir ve Secret olarak saklanır. Let's Encrypt kullanıyorsanız 80 portunun dışarıdan erişilebilir olması (HTTP-01) veya DNS sağlayıcınız için API bilgileri (DNS-01) gerekir.",
              "en": "k3s installs Traefik as the ingress controller by default. An Ingress resource routes incoming HTTP/HTTPS requests to Services inside according to host and path rules. Instead of managing TLS certificates by hand, install cert-manager and define a ClusterIssuer; when you add the 'cert-manager.io/cluster-issuer' annotation to an Ingress, the certificate is obtained, renewed, and stored as a Secret automatically. If you use Let's Encrypt, port 80 must be reachable from outside (HTTP-01) or you need API credentials for your DNS provider (DNS-01)."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "cert-manager ve ClusterIssuer kurulumu",
              "en": "Installing cert-manager and the ClusterIssuer"
            },
            "text": "# Install cert-manager with CRDs enabled (pin a chart version in production)\nhelm repo add jetstack https://charts.jetstack.io\nhelm repo update\nhelm install cert-manager jetstack/cert-manager   --namespace cert-manager --create-namespace   --set crds.enabled=true\n\nkubectl -n cert-manager get pods\nkubectl -n cert-manager wait --for=condition=Available deploy --all --timeout=180s\n\n# ClusterIssuer: Let's Encrypt production with HTTP-01 via Traefik\ncat > clusterissuer.yaml <<'EOF'\napiVersion: cert-manager.io/v1\nkind: ClusterIssuer\nmetadata:\n  name: letsencrypt-prod\nspec:\n  acme:\n    email: admin@example.com\n    server: https://acme-v02.api.letsencrypt.org/directory\n    privateKeySecretRef:\n      name: letsencrypt-prod-account-key\n    solvers:\n      - http01:\n          ingress:\n            class: traefik\nEOF\nkubectl apply -f clusterissuer.yaml\nkubectl get clusterissuer\nkubectl describe clusterissuer letsencrypt-prod",
            "note": {
              "tr": "Önce test için Let's Encrypt staging sunucusunu (acme-staging-v02.api.letsencrypt.org/directory) kullanmak oran sınırlarına takılmayı önler. admin@example.com adresini kendi e-postanızla değiştirin. Cert-manager pod'ları çalışmıyorsa kubectl -n cert-manager describe pod ve logs ile nedenini inceleyin.",
              "en": "For testing, use the Let's Encrypt staging server first (acme-staging-v02.api.letsencrypt.org/directory) to avoid rate limits. Replace admin@example.com with your own email. If cert-manager pods are not running, inspect kubectl -n cert-manager describe pod and logs for the reason."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Ingress ile uygulamayı HTTPS üzerinden yayınlama",
              "en": "Publishing the application over HTTPS with Ingress"
            },
            "text": "# ingress.yaml - expose the demo Service at demo.example.com with TLS\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: demo\n  namespace: demo\n  annotations:\n    cert-manager.io/cluster-issuer: letsencrypt-prod\nspec:\n  ingressClassName: traefik\n  tls:\n    - hosts:\n        - demo.example.com\n      secretName: demo-tls\n  rules:\n    - host: demo.example.com\n      http:\n        paths:\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: demo\n                port:\n                  number: 80\n\n# Apply and watch the certificate and challenge objects\nkubectl apply -f ingress.yaml\nkubectl -n demo get ingress,certificate,challenge\nkubectl -n demo describe certificate demo-tls\n\n# Test from outside the cluster\ncurl -I https://demo.example.com/\necho | openssl s_client -connect demo.example.com:443 -servername demo.example.com 2>/dev/null | openssl x509 -noout -issuer -dates",
            "note": {
              "tr": "demo.example.com alan adının DNS'te Traefik'in çalıştığı düğümün IP'sine yönlendirilmiş olması gerekir; k3s'in ServiceLB'si 80/443 portlarını düğümde dinler. Sertifika 'Ready' olmuyorsa kubectl -n demo describe challenge ile ACME hatasını okuyun (DNS, port 80 veya oran sınırı olabilir).",
              "en": "The domain demo.example.com must point in DNS to the node IP where Traefik runs; k3s's ServiceLB listens on ports 80/443 on the node. If the certificate does not become 'Ready', read the ACME error with kubectl -n demo describe challenge (DNS, port 80, or a rate limit)."
            }
          }
        ]
      },
      {
        "id": "storage",
        "icon": "database",
        "title": {
          "tr": "Depolama: local-path ve Longhorn ile kalıcı birimler",
          "en": "Storage: persistent volumes with local-path and Longhorn"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "k3s varsayılan olarak local-path adlı basit bir depolama sağlayıcısıyla gelir; PersistentVolumeClaim (PVC) oluşturduğunuzda düğümün yerel diskinde bir dizin ayrılır. Bu yöntem hızlı ve kurulum gerektirmez ama pod başka bir düğüme taşınamaz ve disk çoğaltması yoktur; test ve tek düğümlü kurulumlar için uygundur. Üretimde çoğaltma, anlık görüntü ve yedekleme isteyen durumlu uygulamalar için Longhorn idealdir: her birim için birden fazla düğüme dağıtılmış replikalar tutar, anlık görüntü ve S3/NFS yedeklemesi destekler. Longhorn her düğümde open-iscsi'nin kurulu ve etkin olmasını gerektirir.",
              "en": "k3s ships with a simple storage provider called local-path by default; when you create a PersistentVolumeClaim (PVC), a directory on the node's local disk is allocated. This is fast and needs no setup, but the pod cannot move to another node and there is no replication; it suits tests and single-node installs. For stateful applications that need replication, snapshots, and backup in production, Longhorn is ideal: it keeps replicas distributed across multiple nodes for each volume and supports snapshots and S3/NFS backup. Longhorn requires open-iscsi installed and enabled on every node."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ölçüt",
                "local-path",
                "Longhorn"
              ],
              "en": [
                "Criterion",
                "local-path",
                "Longhorn"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Kurulum",
                  "k3s ile hazır.",
                  "Helm chart + her düğümde open-iscsi."
                ],
                [
                  "Çoğaltma",
                  "Yok (tek düğüm).",
                  "Varsayılan 3 replika, düğüm arızasına dayanıklı."
                ],
                [
                  "Anlık görüntü",
                  "Sınırlı.",
                  "VolumeSnapshot desteği."
                ],
                [
                  "Yedekleme",
                  "Elle kopyalama.",
                  "S3/NFS yedek hedefleri."
                ],
                [
                  "Kullanım yeri",
                  "Tek düğüm, test, önbellek.",
                  "Veritabanı, kalıcı uygulama verileri."
                ]
              ],
              "en": [
                [
                  "Setup",
                  "Ready with k3s.",
                  "Helm chart + open-iscsi on every node."
                ],
                [
                  "Replication",
                  "None (single node).",
                  "Default 3 replicas, survives node failure."
                ],
                [
                  "Snapshot",
                  "Limited.",
                  "VolumeSnapshot support."
                ],
                [
                  "Backup",
                  "Manual copying.",
                  "S3/NFS backup targets."
                ],
                [
                  "Best for",
                  "Single node, tests, caches.",
                  "Databases, persistent application data."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Longhorn kurulumu ve PVC örneği",
              "en": "Installing Longhorn and a PVC example"
            },
            "text": "# Every node: Longhorn needs the iSCSI initiator\nsudo apt install -y open-iscsi\nsudo systemctl enable --now iscsid\n# RWX volumes also need NFSv4 client: sudo apt install -y nfs-common\n\n# Install Longhorn from its official Helm repository (pin the chart version)\nhelm repo add longhorn https://charts.longhorn.io\nhelm repo update\nhelm install longhorn longhorn/longhorn   --namespace longhorn-system --create-namespace   --set defaultClassReplicaCount=3\n\nkubectl -n longhorn-system get pods\nkubectl get storageclass longhorn\n\n# PVC using the Longhorn StorageClass\ncat > pvc.yaml <<'EOF'\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: demo-data\n  namespace: demo\nspec:\n  accessModes:\n    - ReadWriteOnce\n  storageClassName: longhorn\n  resources:\n    requests:\n      storage: 10Gi\nEOF\nkubectl apply -f pvc.yaml\nkubectl -n demo get pvc demo-data\nkubectl -n longhorn-system get volumes.longhorn.io",
            "note": {
              "tr": "Longhorn varsayılan olarak her birimi 3 kopya tutar; tek düğümlü bir kümede replika sayısını 1 yapmanız gerekir (--set defaultClassReplicaCount=1). PVC'yi kullanan pod'un, birim bağlanırken yalnızca bir düğümde çalışabilmesi için ReadWriteOnce kullanın. Longhorn arayüzüne erişmek için 'kubectl -n longhorn-system port-forward svc/longhorn-frontend 8080:80' yeterlidir; dışarıya açmayın.",
              "en": "Longhorn keeps 3 replicas per volume by default; on a single-node cluster set replica count to 1 (--set defaultClassReplicaCount=1). Use ReadWriteOnce for the PVC so the pod using it runs on only one node while the volume is attached. To reach the Longhorn UI, 'kubectl -n longhorn-system port-forward svc/longhorn-frontend 8080:80' is enough; do not expose it publicly."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Longhorn'un yedeğini almak için ayarlarda bir yedek hedefi (Backup Target) tanımlanır: S3 uyumlu bir depolama (MinIO, AWS S3, Backblaze B2) veya NFS. RecurringJob ile günlük anlık görüntü ve haftalık yedek planlanabilir. Bu yedekler yalnızca Longhorn birimlerini kapsar; Kubernetes nesneleri (Deployment, Service, Ingress, Secret, ConfigMap) için ayrıca Velero kullanacağız. Yedeklerin şifrelenmesi için S3 tarafında sunucu tarafı şifreleme veya Velero/Longhorn şifreleme seçeneklerini değerlendirin; yedek deposunu kümeden ayrı bir hesap/konumda tutun.",
              "en": "To back up Longhorn, define a Backup Target in its settings: S3-compatible storage (MinIO, AWS S3, Backblaze B2) or NFS. RecurringJobs can schedule daily snapshots and weekly backups. These backups cover only Longhorn volumes; for Kubernetes objects (Deployment, Service, Ingress, Secret, ConfigMap) we will additionally use Velero. Consider encryption for backups via S3 server-side encryption or Velero/Longhorn encryption options; keep the backup store in a separate account/location from the cluster."
            }
          }
        ]
      },
      {
        "id": "gitops-argocd",
        "icon": "git-branch",
        "title": {
          "tr": "GitOps ve Argo CD: Git deposunu kümenin tek doğruluk kaynağı yapmak",
          "en": "GitOps and Argo CD: making the Git repository the single source of truth"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "GitOps, kümenin istenen durumunu bir Git deposunda saklamak ve kümedeki gerçek durumu bu depoyla sürekli karşılaştıran bir denetleyiciyle senkronize etmektir. Böylece her değişiklik gözden geçirilebilir, sürümlenebilir ve geri alınabilir; kümede elle yapılan değişiklikler (drift) otomatik olarak düzeltilebilir. Argo CD, Git deposundaki manifestleri veya Helm chart'larını izleyen bir Kubernetes uygulamasıdır. Depo yapısını 'apps/' (uygulama manifestleri) ve 'clusters/' (ortam bazlı hedefler) olarak ayırmak, aynı uygulamayı farklı ortamlara farklı değerlerle kurmayı kolaylaştırır.",
              "en": "GitOps stores the cluster's desired state in a Git repository and continuously synchronizes the actual state with it through a controller. This makes every change reviewable, versioned, and reversible; manual changes in the cluster (drift) can be corrected automatically. Argo CD is a Kubernetes application that watches manifests or Helm charts in a Git repository. Separating the repository into 'apps/' (application manifests) and 'clusters/' (environment targets) makes it easy to deploy the same application to different environments with different values."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Argo CD kurulumu ve ilk Application",
              "en": "Installing Argo CD and the first Application"
            },
            "text": "# Install Argo CD (for production use the HA manifests and a pinned release)\nkubectl create namespace argocd\nkubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml\n\n# Wait for the server and controller to become ready\nkubectl -n argocd get pods\nkubectl -n argocd wait --for=condition=Available deploy --all --timeout=240s\n\n# Read the initial admin password (change it immediately!)\nkubectl -n argocd get secret argocd-initial-admin-secret   -o jsonpath=\"{.data.password}\" | base64 -d; echo\n\n# Reach the UI/API locally through port-forwarding\nkubectl -n argocd port-forward svc/argocd-server 8080:443\n\n# Connect the Git repository (HTTPS with a read-only deploy key)\nargocd repo add https://github.com/example/gitops-repo.git   --username git --password-file ./repo-token.txt 2>/dev/null || true\n\n# Application CR: sync manifests from Git to the cluster automatically\ncat > application.yaml <<'EOF'\napiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: demo\n  namespace: argocd\nspec:\n  project: default\n  source:\n    repoURL: https://github.com/example/gitops-repo.git\n    targetRevision: main\n    path: apps/demo\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: demo\n  syncPolicy:\n    automated:\n      prune: true\n      selfHeal: true\n    syncOptions:\n      - CreateNamespace=true\nEOF\nkubectl apply -f application.yaml\nkubectl -n argocd get applications",
            "note": {
              "tr": "repoURL ve path değerlerini kendi deponuza göre değiştirin. 'automated' bloğu silinen kaynakları temizler (prune) ve kümedeki elle değişiklikleri geri alır (selfHeal); üretimde ilk bağlantıda manuel sync ile test edip ardından otomatiğe almak daha güvenlidir. Argo CD arayüzünü internete açmayın; port-forward veya SSO korumalı bir Ingress kullanın.",
              "en": "Change repoURL and path to your own repository. The 'automated' block cleans up deleted resources (prune) and reverts manual cluster changes (selfHeal); in production it is safer to test with manual sync on first connection and then enable automation. Do not expose the Argo CD UI to the internet; use port-forwarding or an SSO-protected Ingress."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Çok sayıda uygulamayı tek tek tanımlamak yerine 'App of Apps' deseni kullanılır: diğer Application tanımlarını da içeren bir kök uygulama, alt uygulamaları oluşturur. Ortamlar arası farklar için Helm values dosyaları veya Kustomize overlay'leri kullanın. Gizli bilgileri Git deposuna düz metin koymamak için ilerleyen bölümdeki Sealed Secrets yöntemini uygulayın. Depoya yapılan her değişiklik bir pull request ile gözden geçirilmeli; Argo CD'nin 'OutOfSync' durumu görüldüğünde depo ile küme arasındaki fark incelenmelidir.",
              "en": "Instead of defining many applications individually, use the 'App of Apps' pattern: a root Application that contains other Application definitions creates the child applications. Use Helm values files or Kustomize overlays for differences between environments. To avoid plaintext secrets in the Git repository, apply the Sealed Secrets method in the next section. Every change to the repository should be reviewed through a pull request; when Argo CD shows 'OutOfSync', inspect the difference between the repository and the cluster."
            }
          }
        ]
      },
      {
        "id": "secrets-and-policy",
        "icon": "key",
        "title": {
          "tr": "Sır yönetimi ve politikalar: Sealed Secrets, RBAC ve ağ politikaları",
          "en": "Secret management and policies: Sealed Secrets, RBAC, and network policies"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kubernetes Secret kaynakları varsayılan olarak yalnızca base64 kodludur; etcd'de şifreleme ayarı açık değilse diskte okunabilir. k3s'te secrets-encryption etkinleştirmek bunu sağlar, ancak yine de Secret'ları Git deposuna düz metin koyamazsınız. Sealed Secrets, kümede çalışan bir denetleyicinin açık anahtarıyla sırları şifrelemenizi sağlar: 'kubeseal' ile ürettiğiniz SealedSecret kaynağı yalnızca o kümede çözülebilir ve güvenle Git'e konabilir. Alternatif olarak SOPS + age veya harici bir sır yöneticisi (HashiCorp Vault, External Secrets Operator) kullanılabilir.",
              "en": "Kubernetes Secret resources are only base64-encoded by default; unless encryption at rest in etcd is enabled they are readable on disk. Enabling secrets-encryption in k3s provides that protection, but you still cannot put Secrets in a Git repository as plain text. Sealed Secrets lets you encrypt secrets with the public key of a controller running in the cluster: the SealedSecret resource you produce with 'kubeseal' can only be decrypted by that cluster and can safely go into Git. Alternatively SOPS + age or an external secret manager (HashiCorp Vault, External Secrets Operator) can be used."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sealed Secrets denetleyicisi ve kubeseal akışı",
              "en": "Sealed Secrets controller and kubeseal workflow"
            },
            "text": "# Install the controller into kube-system (pin the chart version)\nhelm repo add sealed-secrets https://bitnami-labs.github.io/sealed-secrets\nhelm repo update\nhelm install sealed-secrets sealed-secrets/sealed-secrets   --namespace kube-system --set fullnameOverride=sealed-secrets-controller\n\n# Install the kubeseal CLI from the official release (choose your architecture)\ncurl -L -o kubeseal https://github.com/bitnami-labs/sealed-secrets/releases/latest/download/kubeseal-linux-amd64\nsudo install -m 755 kubeseal /usr/local/bin/kubeseal\n\n# Create a normal Secret locally and seal it for this cluster only\nkubectl create secret generic demo-db-secret   --namespace demo   --from-literal=username=appuser   --from-literal=password='REPLACE_WITH_STRONG_PASSWORD'   --dry-run=client -o yaml > secret-plain.yaml\n\nkubeseal --format yaml < secret-plain.yaml > sealed-secret.yaml\nrm -f secret-plain.yaml\nkubectl apply -f sealed-secret.yaml\n\n# Verify that the controller decrypted it into a normal Secret\nkubectl -n demo get secret demo-db-secret\nkubectl get sealedsecrets -A",
            "note": {
              "tr": "SealedSecret dosyası yalnızca şifrelemeyi yapan kümenin özel anahtarıyla çözülebilir; kümeyi kaybederseniz SealedSecret dosyası tek başına işe yaramaz. Denetleyicinin özel anahtarını yedekleyin veya kümeyi yeniden kurarken planlayın. Git'e yalnızca sealed-secret.yaml dosyasını koyun, secret-plain.yaml dosyasını asla commit'lemeyin.",
              "en": "A SealedSecret file can only be decrypted with the private key of the cluster that sealed it; if you lose the cluster the SealedSecret alone is useless. Back up the controller's private key or plan for it when rebuilding the cluster. Only commit sealed-secret.yaml to Git; never commit secret-plain.yaml."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "En az yetki ilkesi Kubernetes'te RBAC (Role-Based Access Control) ile uygulanır: kullanıcılara ve servis hesaplarına yalnızca ihtiyaç duydukları kaynak ve fiiller için izin verin. Varsayılan olarak her pod'un kendi servis hesabı token'ı vardır; 'automountServiceAccountToken: false' ve dar kapsamlı Role/RoleBinding kullanın. Ağ tarafında NetworkPolicy ile ad alanları arası trafiği varsayılan olarak reddedip yalnızca gerekli bağlantılara izin verin: örneğin uygulama pod'larına yalnızca Traefik'ten gelen 8080 portunu ve dışarıya yalnızca DNS'i açın. Pod Security Standards (restricted) ve mümkünse Kyverno/OPA Gatekeeper gibi politika motorlarıyla ayrıcalıklı pod'ları engelleyin.",
              "en": "Least privilege in Kubernetes is implemented with RBAC (Role-Based Access Control): grant users and service accounts only the resources and verbs they need. By default every pod has its own service account token; use 'automountServiceAccountToken: false' and narrowly scoped Role/RoleBinding. On the network side use NetworkPolicy to deny traffic between namespaces by default and allow only required connections: for example allow application pods only port 8080 from Traefik and DNS outbound. Block privileged pods with Pod Security Standards (restricted) and, if possible, policy engines such as Kyverno or OPA Gatekeeper."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Varsayılan red ağ politikası ve DNS izni",
              "en": "Default-deny network policy and DNS allowance"
            },
            "text": "# network-policy.yaml - deny all traffic in the demo namespace, then allow DNS egress\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny-all\n  namespace: demo\nspec:\n  podSelector: {}\n  policyTypes:\n    - Ingress\n    - Egress\n---\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-dns-egress\n  namespace: demo\nspec:\n  podSelector: {}\n  policyTypes:\n    - Egress\n  egress:\n    - to:\n        - namespaceSelector:\n            matchLabels:\n              kubernetes.io/metadata.name: kube-system\n      ports:\n        - protocol: UDP\n          port: 53\n        - protocol: TCP\n          port: 53\n---\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-traefik-to-demo\n  namespace: demo\nspec:\n  podSelector:\n    matchLabels:\n      app: demo\n  policyTypes:\n    - Ingress\n  ingress:\n    - from:\n        - namespaceSelector:\n            matchLabels:\n              kubernetes.io/metadata.name: kube-system\n      ports:\n        - protocol: TCP\n          port: 8080",
            "note": {
              "tr": "Bu politika paketlerin dışarıya çıkmasını da engeller; uygulamanız harici bir API'ye bağlanacaksa ilgili hedefe ayrıca egress kuralı ekleyin. Aynı ad alanındaki pod'lar arası trafik de varsayılan reddedilir; gerekiyorsa podSelector ile izin verin. Traefik k3s'te kube-system ad alanında çalışır; farklı bir Ingress denetleyicisi kullanıyorsanız ad alanı etiketini güncelleyin.",
              "en": "This policy also blocks pods from reaching out; if your application connects to an external API add an egress rule for that target. Traffic between pods in the same namespace is also denied by default; allow it with podSelector if needed. Traefik runs in the kube-system namespace in k3s; if you use a different ingress controller update the namespace label."
            }
          }
        ]
      },
      {
        "id": "observability",
        "icon": "activity",
        "title": {
          "tr": "İzleme ve günlükler: Prometheus, Grafana, Alertmanager ve Loki",
          "en": "Monitoring and logs: Prometheus, Grafana, Alertmanager, and Loki"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "k3s kümesinde ne olduğunu görmek için kubectl çıktıları yeterli değildir; metrik, günlük ve alarm gerekir. kube-prometheus-stack Helm chart'ı Prometheus, Alertmanager, Grafana, node-exporter, kube-state-metrics ve hazır panoları birlikte kurar. Prometheus metrikleri toplar, Alertmanager kurallara göre uyarı gönderir, Grafana panoları görselleştirir. Günlükler için Loki + Promtail (veya Alloy) eklenebilir. Bu yığın kaynak ister: küçük kümelerde Prometheus'a en az 1-2 GB bellek ayırın, saklama süresini kısaltın ve kalıcı disk için Longhorn PVC kullanın.",
              "en": "kubectl output is not enough to see what is happening in a k3s cluster; you need metrics, logs, and alerts. The kube-prometheus-stack Helm chart installs Prometheus, Alertmanager, Grafana, node-exporter, kube-state-metrics, and ready-made dashboards together. Prometheus collects metrics, Alertmanager sends alerts based on rules, and Grafana visualizes dashboards. For logs you can add Loki + Promtail (or Alloy). This stack needs resources: on small clusters give Prometheus at least 1-2 GB of memory, shorten retention, and use Longhorn PVCs for persistent disks."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "kube-prometheus-stack kurulumu ve değerler dosyası",
              "en": "Installing kube-prometheus-stack and the values file"
            },
            "text": "# values-monitoring.yaml - minimal persistent monitoring stack\nprometheus:\n  prometheusSpec:\n    retention: 15d\n    resources:\n      requests: { cpu: 200m, memory: 1Gi }\n      limits: { memory: 2Gi }\n    storageSpec:\n      volumeClaimTemplate:\n        spec:\n          storageClassName: longhorn\n          accessModes: [\"ReadWriteOnce\"]\n          resources:\n            requests:\n              storage: 30Gi\ngrafana:\n  enabled: true\n  adminPassword: \"REPLACE_WITH_STRONG_PASSWORD\"\n  persistence:\n    enabled: true\n    storageClassName: longhorn\n    size: 5Gi\nalertmanager:\n  alertmanagerSpec:\n    storage:\n      volumeClaimTemplate:\n        spec:\n          storageClassName: longhorn\n          accessModes: [\"ReadWriteOnce\"]\n          resources:\n            requests:\n              storage: 5Gi\n\n# Install the chart (pin --version in production; the chart is large)\nhelm repo add prometheus-community https://prometheus-community.github.io/helm-charts\nhelm repo update\nhelm install monitoring prometheus-community/kube-prometheus-stack   --namespace monitoring --create-namespace   -f values-monitoring.yaml\n\nkubectl -n monitoring get pods\nkubectl -n monitoring get svc\n# Access Grafana locally without exposing it publicly\nkubectl -n monitoring port-forward svc/monitoring-grafana 3000:80",
            "note": {
              "tr": "Grafana'ya http://localhost:3000 adresinden admin ve değerler dosyasındaki parolayla girebilirsiniz. Üretimde parolayı değerler dosyasına yazmak yerine mevcut bir Secret kullanın (existingSecret) ve Grafana arayüzünü Ingress ile açacaksanız SSO/yalnızca iç ağ erişimi ekleyin. Kaynak sıkıntısı varsa request/limit değerlerini küçültün ve saklama süresini kısaltın.",
              "en": "You can reach Grafana at http://localhost:3000 with admin and the password from the values file. In production use an existing Secret (existingSecret) instead of writing the password in the values file, and if you expose Grafana through Ingress add SSO/internal-network-only access. If resources are tight lower requests/limits and shorten retention."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "İyi izleme yalnızca pano izlemek değildir; anlamlı alarm kuralları yazmaktır. Öncelikli alarmlar: düğüm erişilemez veya disk dolmak üzere, pod sürekli yeniden başlıyor (CrashLoopBackOff), sertifika 30 gün içinde sona eriyor, PVC kapasitesi %80'i geçti, yedekleme işi başarısız oldu, API sunucusu hata oranı yükseldi. Bu kuralları PrometheusRule kaynakları olarak Git'te saklayın ve Argo CD ile yönetin. Alarmları e-posta, Slack/Matrix/ntfy veya bir çağrı servisine yönlendirin; sessiz kalan bir alarm izlemeyen bir sistemden farksızdır.",
              "en": "Good monitoring is not just watching dashboards; it is writing meaningful alert rules. Priority alerts: node unreachable or disk almost full, pod repeatedly restarting (CrashLoopBackOff), certificate expiring within 30 days, PVC usage above 80%, backup job failed, API server error rate rising. Keep these rules as PrometheusRule resources in Git and manage them with Argo CD. Route alerts to email, Slack/Matrix/ntfy, or an on-call service; an alert nobody sees is no better than no monitoring."
            }
          }
        ]
      },
      {
        "id": "backups-and-dr",
        "icon": "archive",
        "title": {
          "tr": "Yedekleme ve felaket kurtarma: Velero, Longhorn ve etcd anlık görüntüleri",
          "en": "Backup and disaster recovery: Velero, Longhorn, and etcd snapshots"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "GitOps yaklaşımı Kubernetes nesnelerini (Deployment, Service, Ingress, ConfigMap, SealedSecret) Git'ten yeniden oluşturabilir; ancak kalıcı veriler (PVC içerikleri), veritabanları ve Git'te olmayan küme durumu için ayrı yedek gerekir. Velero, Kubernetes kaynaklarını ve isterseniz kalıcı birim verilerini bir nesne depolamasına (S3/MinIO) yedekler; zamanlanmış yedek, seçici geri yükleme ve taşıma sağlar. Longhorn birimlerinin kendi anlık görüntü/yedekleri de tanımlanmalıdır. k3s'in embedded etcd kullanan kümelerinde 'k3s etcd-snapshot' ile küme veritabanının anlık görüntüsü alınır.",
              "en": "The GitOps approach can recreate Kubernetes objects (Deployment, Service, Ingress, ConfigMap, SealedSecret) from Git; but persistent data (PVC contents), databases, and cluster state not in Git need separate backup. Velero backs up Kubernetes resources and optionally persistent volume data to an object store (S3/MinIO); it provides scheduled backups, selective restore, and migration. Longhorn volumes need their own snapshot/backup configuration too. On k3s clusters using embedded etcd, cluster database snapshots are taken with 'k3s etcd-snapshot'."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Velero kurulumu, zamanlanmış yedek ve geri yükleme",
              "en": "Installing Velero, scheduled backup, and restore"
            },
            "text": "# Prepare S3-compatible credentials file (e.g. MinIO running outside the cluster)\ncat > credentials-velero <<'EOF'\n[default]\naws_access_key_id = REPLACE_WITH_ACCESS_KEY\naws_secret_access_key = REPLACE_WITH_SECRET_KEY\nEOF\nchmod 600 credentials-velero\n\n# Install Velero with the AWS plugin (pin a plugin version matching your Velero)\nvelero install   --provider aws   --plugins velero/velero-plugin-for-aws:v1.11.0   --bucket velero-backups   --secret-file ./credentials-velero   --backup-location-config region=minio,s3ForcePathStyle=true,s3Url=http://192.168.56.50:9000   --use-node-agent\n\nvelero status\nvelero backup-location get\n\n# Backup a namespace now and verify it completed\nvelero backup create demo-manual --include-namespaces demo --wait\nvelero backup describe demo-manual --details\nvelero backup logs demo-manual | tail -20\n\n# Daily scheduled backup, kept for 30 days (Velero TTL)\nvelero schedule create demo-daily --schedule=\"0 2 * * *\" --include-namespaces demo --ttl 720h\nvelero schedule get\n\n# Restore test into the cluster (delete the namespace first only in a test cluster!)\nvelero restore create --from-backup demo-manual --include-namespaces demo --wait\nvelero restore get",
            "note": {
              "tr": "S3 adresi, kova adı ve kimlik bilgileri örnektir; yedek deposunu kümeden ayrı bir sunucuda veya bulutta tutun. Geri yükleme testini üretim kümesinde silme işlemi yaparak değil, ayrı bir test kümesinde veya farklı bir ad alanına geri yükleyerek yapın. Velero, PV verileri için CSI anlık görüntülerini veya node-agent (kopia) dosya düzeyinde yedeği kullanabilir; kurulumunuzda hangisinin etkin olduğunu belgeleyin.",
              "en": "The S3 address, bucket name, and credentials are examples; keep the backup store on a separate server or in the cloud. Run the restore test in a separate test cluster or by restoring into a different namespace rather than deleting anything in production. Velero can use CSI snapshots or node-agent (kopia) file-level backups for PV data; document which one is active in your setup."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "k3s etcd anlık görüntüsü ve geri yükleme temelleri",
              "en": "k3s etcd snapshot and restore basics"
            },
            "text": "# Only for clusters using embedded etcd (installed with --cluster-init or HA)\nsudo k3s etcd-snapshot save --name pre-upgrade\nsudo k3s etcd-snapshot list\n\n# Upload snapshots to S3 automatically (configure in /etc/rancher/k3s/config.yaml)\n# etcd-s3: true\n# etcd-s3-endpoint: s3.example.com\n# etcd-s3-bucket: k3s-etcd-snapshots\n# etcd-s3-access-key: REPLACE\n# etcd-s3-secret-key: REPLACE\n# etcd-s3-region: eu-central-1\n\n# Restore from a snapshot on a stopped server (exact command depends on version)\n# sudo systemctl stop k3s\n# sudo k3s server --cluster-reset --cluster-reset-restore-path=/var/lib/rancher/k3s/server/db/snapshots/pre-upgrade\n# sudo systemctl start k3s\n\n# Single-server SQLite clusters: back up the datastore directory consistently\n# sudo systemctl stop k3s\n# sudo tar -czf /var/backups/k3s-sqlite-$(date +%F).tar.gz -C /var/lib/rancher/k3s/server db\n# sudo systemctl start k3s",
            "note": {
              "tr": "etcd geri yükleme komutu k3s sürümüne göre değişebilir; işlemden önce resmî k3s yedekleme belgelerini ve sürüm notlarını okuyun. SQLite yedeğini servis çalışırken kopyalamak tutarsız olabilir; ya k3s'i kısa süre durdurup kopyalayın ya da desteklenen bir anlık görüntü yöntemi kullanın. Her iki yedeği de (Velero ve etcd) düzenli olarak geri yükleme testinden geçirin.",
              "en": "The etcd restore command can differ by k3s version; read the official k3s backup documentation and release notes before the operation. Copying an SQLite backup while the service runs can be inconsistent; either stop k3s briefly and copy, or use a supported snapshot method. Restore-test both backups (Velero and etcd) regularly."
            }
          }
        ]
      },
      {
        "id": "security-and-upgrades",
        "icon": "shield-check",
        "title": {
          "tr": "Güvenlik, yükseltme ve bakım: k3s kümesini güvenli tutmak",
          "en": "Security, upgrades, and maintenance: keeping the k3s cluster secure"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir k3s kümesini güvenli tutmanın temeli en az yetki, güncelleme ve yedektir. RBAC ile insanlara ve servis hesaplarına dar roller verin; cluster-admin yetkisini günlük kullanıcılara vermeyin. Pod'ları root olmadan, salt okunur kök dosya sistemiyle ve düşürülmüş yeteneklerle çalıştırın. API sunucusuna erişimi VPN/bastion ile sınırlayın, kubeconfig dosyalarını 600 izinle koruyun ve düzenli olarak yenileyin. K3s secrets-encryption'ı açık tutun, Sealed Secrets özel anahtarını yedekleyin ve düğümlerde işletim sistemi güvenlik güncellemelerini otomatikleştirin. Denetim için k3s API denetim günlüğü (audit policy) ve merkezi günlük toplama yapılandırılabilir.",
              "en": "The foundation of keeping a k3s cluster secure is least privilege, updates, and backups. Give people and service accounts narrow roles with RBAC; do not give cluster-admin to everyday users. Run pods without root, with a read-only root filesystem and dropped capabilities. Limit API server access with VPN/bastion, protect kubeconfig files with mode 600, and rotate them regularly. Keep k3s secrets-encryption enabled, back up the Sealed Secrets private key, and automate operating system security updates on nodes. For auditing, k3s API audit logging (audit policy) and centralized log collection can be configured."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "k3s yükseltmeleri resmî kurulum betiğinin yeni sürümle çalıştırılmasıyla yapılır; server düğümleri önce, agent düğümleri sonra yükseltilir. İşlemden önce sürüm notlarını okuyun, etcd/Velero yedeği alın ve yükseltilecek düğümü 'kubectl drain' ile boşaltın. 'kubectl drain --ignore-daemonsets --delete-emptydir-data' komutu pod'ları güvenli biçimde başka düğümlere taşır; bakım sonrası 'kubectl uncordon' ile düğümü tekrar iş yüküne açar. Üretimde bakım penceresi belirleyin ve yükseltmeyi önce test kümesinde deneyin. k3s'in otomatik güncelleme ajanı (system-upgrade-controller) ile Plan kaynakları oluşturarak yükseltmeleri GitOps ile yönetmek de mümkündür.",
              "en": "k3s upgrades are performed by running the official install script with the new version; server nodes are upgraded first, then agent nodes. Before the operation read the release notes, take an etcd/Velero backup, and drain the node with 'kubectl drain'. 'kubectl drain --ignore-daemonsets --delete-emptydir-data' safely moves pods to other nodes; 'kubectl uncordon' returns the node to workloads after maintenance. Define a maintenance window in production and test the upgrade in a test cluster first. k3s also supports managing upgrades with GitOps through automated upgrade plans (system-upgrade-controller)."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Güvenli yükseltme ve bakım adımları",
              "en": "Safe upgrade and maintenance steps"
            },
            "text": "# 1) Read release notes and take backups before any upgrade\nsudo k3s etcd-snapshot save --name pre-upgrade-$(date +%F)\nvelero backup create pre-upgrade-$(date +%F) --include-cluster-resources=true --wait\n\n# 2) Drain one node, upgrade k3s on it, then uncordon\nkubectl drain k3s-1 --ignore-daemonsets --delete-emptydir-data\n# On the server node, re-run the installer with the new pinned version:\ncurl -sfL https://get.k3s.io | INSTALL_K3S_VERSION=\"v1.32.4+k3s1\" sh -s - server\nkubectl uncordon k3s-1\nkubectl get nodes -o wide\n\n# 3) Agents are upgraded the same way (new version, same join settings)\n# curl -sfL https://get.k3s.io | INSTALL_K3S_VERSION=\"v1.32.4+k3s1\" sh -s - agent\n# kubectl drain k3s-2 ... upgrade ... kubectl uncordon k3s-2\n\n# 4) Verify workloads and certificates after the upgrade\nkubectl get pods -A\nkubectl -n demo get certificate,ingress\nkubectl get applications -n argocd\n\n# 5) Review RBAC for overly broad bindings\nkubectl get clusterrolebindings -o wide | grep -Ei 'cluster-admin|system:masters'",
            "note": {
              "tr": "Buradaki yükseltme sürümü örnektir; k3s sürüm notlarına göre seçin. Çok server'lı etcd kümelerinde server düğümlerini birer birer yükseltin ve her adımda 'kubectl get nodes' ile kümenin sağlıklı olduğunu doğrulayın. 'kubectl drain' pod'ların taşınmasına izin vermek için yeterli kapasite gerektirir; yedek ve geri alma planı olmadan yükseltmeye başlamayın.",
              "en": "The upgrade version here is an example; choose it from the k3s release notes. On multi-server etcd clusters upgrade server nodes one by one and confirm cluster health with 'kubectl get nodes' at each step. 'kubectl drain' needs enough capacity to move pods; do not start an upgrade without a backup and rollback plan."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: NotReady düğüm, Pending pod, sertifika ve senkronizasyon hataları",
          "en": "Troubleshooting: NotReady nodes, Pending pods, certificate and sync errors"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kubernetes sorunlarında ilk sefer 'kubectl get' ve 'kubectl describe' ile kaynağın olaylarına (Events) bakmak çoğu zaman nedeni gösterir. Pod'ların durumunu 'kubectl get pods -A', ayrıntı için 'kubectl describe pod', günlükler için 'kubectl logs' ve son olaylar için 'kubectl get events --sort-by=.lastTimestamp' kullanın. Kontrol düzlemi sorunlarında server düğümünde 'journalctl -u k3s', agent sorunlarında 'journalctl -u k3s-agent' günlüklerini inceleyin. Aşağıdaki tablo sık görülen belirtileri özetler.",
              "en": "For Kubernetes problems the first step is usually 'kubectl get' and 'kubectl describe' to inspect the resource's Events, which often show the cause. Use 'kubectl get pods -A' for pod state, 'kubectl describe pod' for detail, 'kubectl logs' for logs, and 'kubectl get events --sort-by=.lastTimestamp' for recent events. For control-plane issues inspect 'journalctl -u k3s' on the server node and 'journalctl -u k3s-agent' for agents. The table below summarizes common symptoms."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Olası neden",
                "İlk çözüm"
              ],
              "en": [
                "Symptom",
                "Likely cause",
                "First fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Düğüm NotReady",
                  "k3s-agent durmuş, ağ/port engelli veya hostname çakışması.",
                  "journalctl -u k3s-agent, 6443/8472 portları ve hostname'leri kontrol edin."
                ],
                [
                  "Pod Pending",
                  "Yetersiz CPU/bellek, çözülemeyen PVC veya nodeSelector.",
                  "kubectl describe pod olaylarını okuyun; PVC durumunu ve düğüm kaynaklarını kontrol edin."
                ],
                [
                  "Pod CrashLoopBackOff",
                  "Uygulama hatası, eksik Secret/ConfigMap veya yanlış komut.",
                  "kubectl logs --previous ve describe pod çıktısını inceleyin."
                ],
                [
                  "ImagePullBackOff",
                  "Yanlış imaj adı, özel kayıt defteri kimliği yok.",
                  "İmaj adını doğrulayın; imagePullSecret tanımlayın."
                ],
                [
                  "Ingress 404/503",
                  "Service portu/hedefi yanlış, ingressClassName eksik veya pod hazır değil.",
                  "kubectl -n demo describe ingress, endpoints ve Traefik günlüklerini kontrol edin."
                ],
                [
                  "Sertifika Ready değil",
                  "DNS yanlış, 80 portu kapalı veya ACME oran sınırı.",
                  "kubectl describe certificate/challenge çıktısını okuyun; DNS ve port 80 erişimini doğrulayın."
                ],
                [
                  "PVC Pending",
                  "StorageClass yok, open-iscsi eksik veya Longhorn pod'ları çalışmıyor.",
                  "kubectl get storageclass,pvc; longhorn-system pod'larını ve iscsid servisini kontrol edin."
                ],
                [
                  "Argo CD OutOfSync",
                  "Git ile küme farklı veya sync hatası var.",
                  "kubectl -n argocd describe application; argocd app diff ile farkı inceleyin."
                ]
              ],
              "en": [
                [
                  "Node NotReady",
                  "k3s-agent stopped, network/port blocked, or hostname conflict.",
                  "Check journalctl -u k3s-agent, ports 6443/8472, and hostnames."
                ],
                [
                  "Pod Pending",
                  "Insufficient CPU/memory, unschedulable PVC, or nodeSelector.",
                  "Read kubectl describe pod events; check PVC status and node resources."
                ],
                [
                  "Pod CrashLoopBackOff",
                  "Application error, missing Secret/ConfigMap, or wrong command.",
                  "Inspect kubectl logs --previous and describe pod output."
                ],
                [
                  "ImagePullBackOff",
                  "Wrong image name or missing private registry credentials.",
                  "Verify the image name; create an imagePullSecret."
                ],
                [
                  "Ingress 404/503",
                  "Wrong Service port/target, missing ingressClassName, or pod not ready.",
                  "Check kubectl -n demo describe ingress, endpoints, and Traefik logs."
                ],
                [
                  "Certificate not Ready",
                  "Wrong DNS, port 80 closed, or ACME rate limit.",
                  "Read kubectl describe certificate/challenge; verify DNS and port 80 reachability."
                ],
                [
                  "PVC Pending",
                  "Missing StorageClass, open-iscsi missing, or Longhorn pods down.",
                  "Check kubectl get storageclass,pvc; inspect longhorn-system pods and iscsid service."
                ],
                [
                  "Argo CD OutOfSync",
                  "Git and cluster differ or sync failed.",
                  "Check kubectl -n argocd describe application; inspect the diff with argocd app diff."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Kubernetes tanılama komutları",
              "en": "Kubernetes diagnostic commands"
            },
            "text": "# Cluster and workload overview\nkubectl get nodes -o wide\nkubectl get pods -A -o wide\nkubectl get events -A --sort-by=.lastTimestamp | tail -40\n\n# Drill into one pod (replace namespace and pod name)\nkubectl -n demo describe pod -l app=demo\nkubectl -n demo logs deploy/demo --tail=100\nkubectl -n demo logs deploy/demo --previous --tail=100 2>/dev/null || true\nkubectl -n demo get endpoints\n\n# Ingress, certificates, and ACME challenges\nkubectl -n demo describe ingress demo\nkubectl get certificates,challenges -A\nkubectl -n cert-manager logs deploy/cert-manager --tail=80\n\n# Argo CD, Longhorn, and Velero health\nkubectl -n argocd get applications\nkubectl -n longhorn-system get pods,volumes.longhorn.io\nvelero backup get\nvelero restore get\n\n# k3s control-plane logs on the server and agent logs on a node\nsudo journalctl -u k3s -n 120 --no-pager\nsudo journalctl -u k3s-agent -n 120 --no-pager",
            "note": {
              "tr": "Kubectl komutlarında ad alanını (-n) belirtmeyi unutmayın; varsayılan ad alanı 'default'tur ve uygulamalar başka ad alanlarında çalışıyor olabilir. Sertifika sorunlarında ACME challenge kaynağı silinip yeniden oluşturulabilir; ancak Let's Encrypt oran sınırlarına dikkat edin.",
              "en": "Do not forget the namespace (-n) in kubectl commands; the default namespace is 'default' and applications may run elsewhere. For certificate issues the ACME challenge resource can be deleted and recreated, but watch Let's Encrypt rate limits."
            }
          }
        ]
      },
      {
        "id": "checklist-and-next-steps",
        "icon": "check",
        "title": {
          "tr": "Kontrol listesi ve sonraki adımlar",
          "en": "Checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Düğümler hazır: benzersiz hostname, sabit IP, NTP, cgroup v2, gerekli portlar açık.",
                "en": "Nodes are ready: unique hostnames, static IPs, NTP, cgroup v2, required ports open."
              },
              {
                "tr": "k3s sürümü sabitlendi; server ve agent düğümleri Ready; secrets-encryption açık.",
                "en": "k3s version is pinned; server and agent nodes are Ready; secrets-encryption is enabled."
              },
              {
                "tr": "Ingress ve TLS: Traefik Ingress, cert-manager ClusterIssuer ve Let's Encrypt sertifikası Ready.",
                "en": "Ingress and TLS: Traefik Ingress, cert-manager ClusterIssuer, and Let's Encrypt certificate are Ready."
              },
              {
                "tr": "Depolama: Uygulama verileri için Longhorn StorageClass ve PVC'ler çalışıyor; open-iscsi tüm düğümlerde etkin.",
                "en": "Storage: Longhorn StorageClass and PVCs for application data work; open-iscsi is enabled on all nodes."
              },
              {
                "tr": "GitOps: Argo CD uygulamayı Git deposundan senkronize ediyor; manuel değişiklikler selfHeal ile düzeltiliyor.",
                "en": "GitOps: Argo CD syncs the application from the Git repository; manual changes are corrected by selfHeal."
              },
              {
                "tr": "Sırlar: Sealed Secrets denetleyicisi çalışıyor; Git'te yalnızca SealedSecret dosyaları var, özel anahtar yedekli.",
                "en": "Secrets: Sealed Secrets controller is running; Git holds only SealedSecret files, and the private key is backed up."
              },
              {
                "tr": "Güvenlik: RBAC en az yetki, NetworkPolicy varsayılan red, Pod Security restricted ve güvenlik güncellemeleri açık.",
                "en": "Security: RBAC least privilege, default-deny NetworkPolicy, restricted Pod Security, and security updates enabled."
              },
              {
                "tr": "İzleme: Prometheus/Grafana/Alertmanager çalışıyor; düğüm, disk, sertifika ve yedek alarmları tanımlı.",
                "en": "Monitoring: Prometheus/Grafana/Alertmanager run; node, disk, certificate, and backup alerts are defined."
              },
              {
                "tr": "Yedekleme: Velero ve Longhorn yedekleri S3/NFS'ye gidiyor; etcd anlık görüntüsü alınıyor; geri yükleme test edildi.",
                "en": "Backup: Velero and Longhorn backups go to S3/NFS; etcd snapshots are taken; restore was tested."
              },
              {
                "tr": "Yükseltme planı: önce yedek, sonra drain, kademeli k3s yükseltmesi ve doğrulama adımları yazılı.",
                "en": "Upgrade plan: backup first, then drain, rolling k3s upgrade, and verification steps are documented."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu rehberdeki mimari, küçük bir ekipten orta ölçekli bir üretim ortamına kadar ölçeklenebilir; ancak her bileşenin bir bedeli vardır. Tek düğümlü laboratuvarda başlayıp üç düğüme geçmek, Longhorn ve izlemeyi kaynaklarınıza göre ayarlamak ve her şeyi Git'ten yönetmek sürdürülebilirliği artırır. Konteyner temellerini tazelemek için Docker rehberine, küme düğümlerini güvenlik duvarıyla korumak için ağ güvenliği rehberine, düğümleri barındırmak için KVM rehberine ve yedekleme ilkeleri için yedekleme rehberine göz atın.",
              "en": "The architecture in this guide scales from a small team to a mid-sized production environment; however every component has a cost. Starting with a single-node lab and moving to three nodes, tuning Longhorn and monitoring to your resources, and managing everything from Git improves sustainability. See the Docker guide to refresh container basics, the network security guide to protect cluster nodes with firewalls, the KVM guide to host nodes, and the backup guide for backup principles."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "page": "article",
                "id": "docker-and-containers-guide",
                "label": {
                  "tr": "Docker ve Konteynerler Rehberi",
                  "en": "Docker and Containers Guide"
                },
                "text": {
                  "tr": "Konteyner, imaj ve Compose temellerini pekiştirin.",
                  "en": "Refresh container, image, and Compose fundamentals."
                }
              },
              {
                "page": "article",
                "id": "linux-firewall-and-networking-basics",
                "label": {
                  "tr": "Linux Güvenlik Duvarı ve Ağ Temelleri",
                  "en": "Linux Firewall and Networking Basics"
                },
                "text": {
                  "tr": "Küme düğümlerini nftables/UFW ile koruyun.",
                  "en": "Protect cluster nodes with nftables/UFW."
                }
              },
              {
                "page": "article",
                "id": "virtual-machines-kvm-qemu-gpu-passthrough",
                "label": {
                  "tr": "KVM/QEMU ile Sanal Makineler",
                  "en": "Virtual Machines with KVM/QEMU"
                },
                "text": {
                  "tr": "k3s düğümlerini sanal makinelerde kurun.",
                  "en": "Run k3s nodes in virtual machines."
                }
              },
              {
                "page": "article",
                "id": "linux-backup-and-data-recovery",
                "label": {
                  "tr": "Linux'ta Yedekleme ve Veri Kurtarma",
                  "en": "Linux Backup and Data Recovery"
                },
                "text": {
                  "tr": "Yedekleme ve geri yükleme ilkelerini gözden geçirin.",
                  "en": "Review backup and restore principles."
                }
              }
            ],
            "title": {
              "tr": "İlgili rehberler",
              "en": "Related guides"
            }
          }
        ]
      },
      {
        "id": "video-resources",
        "icon": "clapperboard",
        "title": {
          "tr": "Video kaynakları ve resmî belgeler",
          "en": "Video sources and official documentation"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak evde k3s kümesi kurmayı anlatır; ikinci video Türkçe olarak Kubernetes'e giriş yapar. Ek videolarda ise İngilizce Argo CD/GitOps eğitimi ve Türkçe Argo CD anlatımı bulunur.",
              "en": "Use the two videos below if you want to follow the steps visually. The first shows setting up a k3s cluster at home in English; the second introduces Kubernetes in Turkish. The extra videos cover Argo CD/GitOps training in English and an Argo CD walkthrough in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "tzj59F02TFU",
                "url": "https://www.youtube.com/watch?v=tzj59F02TFU",
                "title": {
                  "tr": "Stop Avoiding Kubernetes - Set Up a K3S Cluster at Home",
                  "en": "Stop Avoiding Kubernetes - Set Up a K3S Cluster at Home"
                },
                "source": {
                  "tr": "TechHut (İngilizce)",
                  "en": "TechHut (English)"
                },
                "description": {
                  "tr": "Ev laboratuvarında k3s kümesi kurmayı ve temel Kubernetes kullanımını adım adım gösterir.",
                  "en": "Shows setting up a k3s cluster in a home lab and basic Kubernetes usage step by step."
                }
              },
              {
                "id": "noVNWBea_ug",
                "url": "https://www.youtube.com/watch?v=noVNWBea_ug",
                "title": {
                  "tr": "Kubernetes'e Giriş | Kubernetes nedir?",
                  "en": "Kubernetes'e Giriş | Kubernetes nedir?"
                },
                "source": {
                  "tr": "Türkçe Kubernetes (Türkçe)",
                  "en": "Türkçe Kubernetes (Turkish)"
                },
                "description": {
                  "tr": "Kubernetes'in ne olduğunu, temel kavramlarını ve neden kullanıldığını Türkçe olarak anlatır.",
                  "en": "Explains what Kubernetes is, its core concepts, and why it is used in Turkish."
                }
              }
            ]
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "MeU5_k9ssrs",
                "url": "https://www.youtube.com/watch?v=MeU5_k9ssrs",
                "title": {
                  "tr": "ArgoCD Tutorial for Beginners | GitOps CD for Kubernetes",
                  "en": "ArgoCD Tutorial for Beginners | GitOps CD for Kubernetes"
                },
                "source": {
                  "tr": "TechWorld with Nana (İngilizce)",
                  "en": "TechWorld with Nana (English)"
                },
                "description": {
                  "tr": "GitOps yaklaşımını ve Argo CD ile Kubernetes'e sürekli teslimi kapsamlı biçimde anlatır.",
                  "en": "Covers GitOps and continuous delivery to Kubernetes with Argo CD in depth."
                }
              },
              {
                "id": "GuRgKNIa22E",
                "url": "https://www.youtube.com/watch?v=GuRgKNIa22E",
                "title": {
                  "tr": "ARGOCD | argocd nedir, nasıl kurulur, argocd ile GITOPS nasıl yapılır",
                  "en": "ARGOCD | argocd nedir, nasıl kurulur, argocd ile GITOPS nasıl yapılır"
                },
                "source": {
                  "tr": "DevOpsDude (Türkçe)",
                  "en": "DevOpsDude (Turkish)"
                },
                "description": {
                  "tr": "Argo CD'nin ne olduğunu, kurulumunu ve GitOps akışını Türkçe olarak anlatır.",
                  "en": "Explains what Argo CD is, how to install it, and the GitOps workflow in Turkish."
                }
              }
            ],
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "k3s kurulumunu kendi laboratuvarınızda yaparken ilk videoyu, GitOps akışını kurarken ikinci bölümdeki videoları izleyin. Videolardaki komutları üretimde değil, kendi test kümenizde uygulayın.",
              "en": "Use the first video while installing k3s in your lab and the second pair when setting up the GitOps workflow. Apply the commands in the videos in your own test cluster, not in production."
            }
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
              "tr": "k3s, Kubernetes, Helm, Argo CD, Longhorn, cert-manager, Prometheus ve Velero hakkında en güncel ve güvenilir bilgilere ulaşmak için aşağıdaki sekiz resmî belgeyi kullanın. Sürüm notları ve sürüme özel davranışlar için özellikle bu kaynaklara başvurun; topluluk bloglarındaki komutlar eski sürümler için olabilir.",
              "en": "Use the eight official documents below for the most current and reliable information on k3s, Kubernetes, Helm, Argo CD, Longhorn, cert-manager, Prometheus, and Velero. Check these sources especially for release notes and version-specific behaviour; commands in community blogs may target older versions."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://kubernetes.io/docs/home/",
                "external": true,
                "label": "Kubernetes Documentation",
                "text": {
                  "tr": "Kubernetes API'si, kavramlar, güvenlik, ağ ve depolama belgeleri.",
                  "en": "Kubernetes API, concepts, security, networking, and storage documentation."
                }
              },
              {
                "href": "https://docs.k3s.io/",
                "external": true,
                "label": "k3s Documentation",
                "text": {
                  "tr": "k3s kurulumu, yapılandırma, yedekleme, yükseltme ve sorun giderme.",
                  "en": "k3s installation, configuration, backup, upgrade, and troubleshooting."
                }
              },
              {
                "href": "https://helm.sh/docs/",
                "external": true,
                "label": "Helm Documentation",
                "text": {
                  "tr": "Helm chart yapısı, değerler, depolama ve eklentiler.",
                  "en": "Helm chart structure, values, repositories, and plugins."
                }
              },
              {
                "href": "https://argo-cd.readthedocs.io/en/stable/",
                "external": true,
                "label": "Argo CD Documentation",
                "text": {
                  "tr": "Argo CD kurulumu, Application kaynakları, senkronizasyon ve RBAC.",
                  "en": "Argo CD installation, Application resources, sync, and RBAC."
                }
              },
              {
                "href": "https://cert-manager.io/docs/",
                "external": true,
                "label": "cert-manager Documentation",
                "text": {
                  "tr": "Issuer/ClusterIssuer, Let's Encrypt, DNS-01/HTTP-01 ve sertifika yenileme.",
                  "en": "Issuers/ClusterIssuers, Let's Encrypt, DNS-01/HTTP-01, and certificate renewal."
                }
              },
              {
                "href": "https://longhorn.io/docs/",
                "external": true,
                "label": "Longhorn Documentation",
                "text": {
                  "tr": "Longhorn mimarisi, depolama sınıfları, anlık görüntü ve yedekleme.",
                  "en": "Longhorn architecture, storage classes, snapshots, and backups."
                }
              },
              {
                "href": "https://prometheus.io/docs/introduction/overview/",
                "external": true,
                "label": "Prometheus Documentation",
                "text": {
                  "tr": "Prometheus mimarisi, sorgulama dili PromQL ve uyarı kuralları.",
                  "en": "Prometheus architecture, the PromQL query language, and alerting rules."
                }
              },
              {
                "href": "https://velero.io/docs/",
                "external": true,
                "label": "Velero Documentation",
                "text": {
                  "tr": "Velero kurulumu, yedekleme, geri yükleme ve zamanlanmış yedekler.",
                  "en": "Velero installation, backup, restore, and scheduled backups."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
