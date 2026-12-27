window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "virtual-machines-kvm-qemu-gpu-passthrough",
    "category": "install-hardware",
    "order": 12,
    "icon": "cpu",
    "tone": "teal",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 59,
    "level": {
      "tr": "İleri",
      "en": "Advanced"
    },
    "title": {
      "tr": "Sanal Makineler ve Sanallaştırma: KVM/QEMU, libvirt ve GPU Passthrough ile Sanal Makineler",
      "en": "Virtual Machines and Virtualization: KVM/QEMU, libvirt, and GPU Passthrough in Depth"
    },
    "summary": {
      "tr": "Kolaydan zora ileri seviye bir sanallaştırma rehberi: sanallaştırmanın mantığı, donanım ve IOMMU hazırlığı, QEMU/KVM ve libvirt kurulumu, qcow2 depolama, köprü ve izole ağlar, VirtIO sürücüleri, Windows 11 ve TPM/Secure Boot, cloud-init otomasyonu, VFIO ile GPU passthrough, tek GPU ve dizüstü senaryoları, performans ayarları, güvenlik, sorun giderme ve yayın öncesi kontrol listesi.",
      "en": "An advanced virtualization guide from beginner to expert: how virtualization works, hardware and IOMMU preparation, QEMU/KVM and libvirt setup, qcow2 storage, bridged and isolated networks, VirtIO, Windows 11 with TPM/Secure Boot, cloud-init, GPU passthrough with VFIO, single-GPU and laptop scenarios, performance, security, troubleshooting, and a checklist."
    },
    "highlights": {
      "tr": [
        "KVM, QEMU, libvirt ve VFIO arasındaki farkı netleştiren sağlam bir temel",
        "IOMMU grupları, VFIO sürücü bağlama ve GPU passthrough için adım adım XML örnekleri",
        "Windows 11, TPM 2.0, Secure Boot, VirtIO sürücüleri ve cloud-init ile otomasyon",
        "Tek GPU, dizüstü hibrit grafik, CPU pinning, hugepages, güvenlik ve sorun giderme"
      ],
      "en": [
        "A solid foundation that clarifies the difference between KVM, QEMU, libvirt, and VFIO",
        "IOMMU groups, VFIO driver binding, and step-by-step XML examples for GPU passthrough",
        "Windows 11, TPM 2.0, Secure Boot, VirtIO drivers, and automation with cloud-init",
        "Single GPU, laptop hybrid graphics, CPU pinning, hugepages, security, and troubleshooting"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Sanallaştırma",
        "KVM",
        "QEMU",
        "libvirt",
        "GPU Passthrough",
        "VFIO",
        "İleri Seviye"
      ],
      "en": [
        "Linux",
        "Virtualization",
        "KVM",
        "QEMU",
        "libvirt",
        "GPU Passthrough",
        "VFIO",
        "Advanced"
      ]
    },
    "sections": [
      {
        "id": "how-virtualization-works",
        "icon": "layers",
        "title": {
          "tr": "Temelden başlayalım: sanallaştırma gerçekte nasıl çalışır?",
          "en": "Start here: how does virtualization actually work?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Sanal makine, fiziksel bir bilgisayarın işlemci, bellek, disk ve ağ kaynaklarını yazılımla taklit eden izole bir sistemdir. Linux dünyasında bunun standardı KVM'dir: KVM bir çekirdek modülüdür ve CPU'nun donanım sanallaştırma uzantılarını (Intel VT-x veya AMD-V) kullanarak her sanal makineyi normal bir Linux süreci gibi çalıştırır. QEMU ise bu sürece sandviç, disk, ağ kartı, USB ve ekran gibi sanal donanımları sağlar. Yani KVM hızı, QEMU ise donanım çeşitliliğini getirir.",
              "en": "A virtual machine is an isolated system that emulates a physical computer's CPU, memory, disk, and network resources in software. On Linux the standard is KVM: it is a kernel module that uses the CPU's hardware virtualization extensions (Intel VT-x or AMD-V) to run each virtual machine as an ordinary Linux process. QEMU provides the virtual hardware around that process — disks, network cards, USB, and display. In short, KVM brings speed and QEMU brings hardware variety."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Çoğu kişi ilk kurulumda yalnızca virt-manager'ı görür; oysa altta libvirt vardır. libvirt, QEMU/KVM'yi bir API ve arka plan servisi üzerinden yönetir; sanal makinelerin XML tanımlarını, ağları, depolama havuzlarını ve anlık görüntüleri tek yerden kontrol eder. virsh komut satırı, virt-manager grafik arayüzü ve virt-install kurulum aracı bu API'yi kullanır. Bu rehberde önce arayüzle güvenle başlayacak, sonra XML ve komut satırına ineceğiz; GPU passthrough'da ise VFIO ve IOMMU devreye girecek.",
              "en": "Most people only see virt-manager at first, but libvirt sits underneath. libvirt manages QEMU/KVM through an API and a background daemon; it controls virtual machine XML definitions, networks, storage pools, and snapshots from one place. The virsh command line, the virt-manager graphical interface, and the virt-install installer all use that API. We will start safely with the GUI and then move down to XML and the command line; for GPU passthrough, VFIO and IOMMU enter the picture."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Bileşen",
                "Görevi",
                "Günlük karşılığı"
              ],
              "en": [
                "Component",
                "Role",
                "Everyday equivalent"
              ]
            },
            "rows": {
              "tr": [
                [
                  "KVM",
                  "Çekirdek modülü; CPU sanallaştırma uzantılarını kullanarak makineleri hızlandırır.",
                  "Motor: ham hız."
                ],
                [
                  "QEMU",
                  "Sanal donanımı (disk, ağ, ekran, USB) oluşturur ve emüle eder.",
                  "Araç paneli ve gösterge tablosu."
                ],
                [
                  "libvirt",
                  "Makineleri, ağları ve depolamayı yöneten API ve servis.",
                  "Kumanda merkezi."
                ],
                [
                  "virt-manager / virt-install",
                  "libvirt üzerinde çalışan grafik arayüz ve kurulum aracı.",
                  "Direksiyon ve pedallar."
                ],
                [
                  "virsh",
                  "Sanal makineleri yönetmek için komut satırı aracı.",
                  "Terminalden kumanda."
                ],
                [
                  "VFIO / IOMMU",
                  "Fiziksel aygıtları (özellikle GPU) misafir makineye güvenli biçimde aktarır.",
                  "Cihazı doğrudan içeri bağlamak."
                ]
              ],
              "en": [
                [
                  "KVM",
                  "Kernel module that uses CPU virtualization extensions to accelerate machines.",
                  "The engine: raw speed."
                ],
                [
                  "QEMU",
                  "Creates and emulates virtual hardware (disks, network, display, USB).",
                  "The dashboard and devices."
                ],
                [
                  "libvirt",
                  "API and service that manage machines, networks, and storage.",
                  "The control centre."
                ],
                [
                  "virt-manager / virt-install",
                  "Graphical interface and installer built on libvirt.",
                  "The steering wheel and pedals."
                ],
                [
                  "virsh",
                  "Command-line tool for managing virtual machines.",
                  "Remote control from a terminal."
                ],
                [
                  "VFIO / IOMMU",
                  "Safely assigns physical devices (especially a GPU) to a guest machine.",
                  "Plugging the device straight into the guest."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Sanal makine mi, konteyner mi?",
              "en": "Virtual machine or container?"
            },
            "text": {
              "tr": "Sanal makine kendi çekirdeğini ve sanal donanımını çalıştıran tam bir sistemdir; farklı işletim sistemleri ve oyunlar için uygundur. Konteyner ise ana çekirdeği paylaşır, daha hafif ve hızlıdır ama Windows veya tam disk şifrelemesi gibi senaryolarda sanal makinenin yerini tutmaz. İkisi rakip değil, farklı işler için kullanılan araçlardır. Konteyner tarafı için sitedeki Docker rehberine bakabilirsiniz.",
              "en": "A virtual machine is a complete system with its own kernel and virtual hardware; it is the right tool for different operating systems and games. A container shares the host kernel, is lighter and faster, but cannot replace a VM for Windows or full-disk encryption scenarios. They are not rivals; they solve different jobs. See the site's Docker guide for the container side."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sanallaştırma desteğini kontrol edin",
              "en": "Check virtualization support"
            },
            "text": "# Is CPU virtualization available? vmx = Intel, svm = AMD\ngrep -Eoc '(vmx|svm)' /proc/cpuinfo\n\n# Is the KVM device present and usable?\nls -l /dev/kvm\n\n# Show the CPU model and virtualization flags\nlscpu | grep -E 'Model name|Virtualization|Hypervisor'",
            "note": {
              "tr": "Sonuç sıfırsa sanallaştırma BIOS/UEFI'de kapalıdır. /dev/kvm yoksa KVM modülü yüklenmemiştir veya donanım desteği yoktur.",
              "en": "If the count is zero, virtualization is disabled in BIOS/UEFI. If /dev/kvm is missing, the KVM module is not loaded or the hardware does not support it."
            }
          }
        ]
      },
      {
        "id": "hardware-and-iommu",
        "icon": "cpu",
        "title": {
          "tr": "Donanım hazırlığı: BIOS, IOMMU ve çekirdek parametreleri",
          "en": "Hardware preparation: BIOS, IOMMU, and kernel parameters"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yazılım kurmadan önce donanımın ve ürün yazılımının hazır olması gerekir. BIOS/UEFI ayarlarında Intel için VT-x (Virtualization Technology) ve VT-d (Directed I/O), AMD için SVM (Secure Virtual Machine) ve IOMMU etkinleştirilmelidir. Bu ayarların adı anakart üreticisine göre değişir: “SVM Mode”, “IOMMU”, “Above 4G Decoding” ve “Resizable BAR” gibi seçenekleri görebilirsiniz. Above 4G Decoding ve Resizable BAR, özellikle modern GPU'ları passthrough ederken bellek eşlemesi açısından yararlıdır; Secure Boot'u da açık tutabilirsiniz.",
              "en": "Before installing software, the hardware and firmware must be ready. In BIOS/UEFI enable VT-x (Virtualization Technology) and VT-d (Directed I/O) on Intel, or SVM (Secure Virtual Machine) and IOMMU on AMD. The exact names vary by vendor: you may see options such as “SVM Mode”, “IOMMU”, “Above 4G Decoding”, and “Resizable BAR”. Above 4G Decoding and Resizable BAR help with memory mapping for modern GPUs during passthrough; you can also keep Secure Boot enabled."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "IOMMU, aygıtların kendi DMA alanlarını ayrı ayrı izole etmesini sağlar. GPU passthrough için zorunludur; ayrıca genel güvenlik ve bazı sürücü yetenekleri için de önemlidir. Linux çekirdeğine Intel'de intel_iommu=on, AMD'de amd_iommu=on parametresini ekleyin. iommu=pt (passthrough) parametresi, sanal makinelere verilmeyen aygıtların kimlik eşlemesi yapmadan doğrudan çalışmasına yardımcı olur ve performansı korur. Parametreyi ekledikten sonra initramfs'i güncelleyip yeniden başlatın; aksi hâlde değişiklik erken önyüklemede uygulanmaz.",
              "en": "IOMMU isolates each device's DMA domain. It is mandatory for GPU passthrough and useful for general security and some driver features. Add intel_iommu=on on Intel or amd_iommu=on on AMD to the Linux kernel command line. The iommu=pt (passthrough) parameter lets devices not assigned to a VM work directly without identity mapping and preserves performance. After adding the parameter, rebuild the initramfs and reboot; otherwise the change is not applied early in boot."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "IOMMU'yu açmak (Intel örneği, Debian/Ubuntu)",
              "en": "Enable IOMMU (Intel example, Debian/Ubuntu)"
            },
            "text": "# Add the kernel parameters to the GRUB defaults\nsudo sed -i 's/^GRUB_CMDLINE_LINUX_DEFAULT=\"\\(.*\\)\"/GRUB_CMDLINE_LINUX_DEFAULT=\"\u0001 intel_iommu=on iommu=pt\"/' /etc/default/grub\n\n# Show the resulting line before applying it\ngrep GRUB_CMDLINE_LINUX_DEFAULT /etc/default/grub\n\n# Regenerate the GRUB configuration, then reboot\nsudo update-grub\nsudo reboot\n\n# After reboot, verify that IOMMU is active\nsudo dmesg | grep -iE 'DMAR|AMD-Vi|IOMMU enabled'",
            "note": {
              "tr": "AMD sistemlerde intel_iommu=on yerine amd_iommu=on yazın. Fedora/RHEL tarafında GRUB satırı yerine grubby kullanılır: sudo grubby --update-kernel=ALL --args='intel_iommu=on iommu=pt'.",
              "en": "On AMD systems use amd_iommu=on instead of intel_iommu=on. On Fedora/RHEL the GRUB line is managed with grubby instead: sudo grubby --update-kernel=ALL --args='intel_iommu=on iommu=pt'."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "IOMMU gruplarını listeleyin",
              "en": "List IOMMU groups"
            },
            "text": "# Walk through every IOMMU group and print the devices inside it\nfor g in /sys/kernel/iommu_groups/*; do\n  echo \"IOMMU Group ${g##*/}:\"\n  for d in \"$g\"/devices/*; do\n    printf '  %s  ' \"$(basename \"$d\")\"\n    lspci -nns \"$(basename \"$d\")\" | cut -d' ' -f2-\n  done\ndone\n\n# Show the kernel driver bound to the graphics and audio functions\nlspci -nnk | grep -A3 -Ei 'VGA|3D|Audio device'",
            "note": {
              "tr": "Bir GPU'nun tüm işlevleri (görüntü + HDMI ses) aynı grupta veya birbirine bağlı gruplarda olmalıdır. Grupta başka bir aygıt varsa ve gruplar çok büyükse ACS yaması gerekebilir; bu yama güvenlik açısından dikkat ister.",
              "en": "All functions of a GPU (display + HDMI audio) should be in the same group or in groups that can be passed together. If other devices share the group and the groups are very large, an ACS override patch may be required; that patch deserves a security warning."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "IOMMU kapalıysa passthrough çalışmaz",
              "en": "Passthrough will not work without IOMMU"
            },
            "text": {
              "tr": "IOMMU etkin değilken VM başlar ama GPU passthrough ya hiç çalışmaz ya da kararsız olur. BIOS'ta VT-d/IOMMU açık, çekirdek parametresi doğru ve dmesg çıktısı temiz olmalıdır. Ayrıca sanal makineye verilecek GPU'nun ana makinede kullanılmadığından emin olun.",
              "en": "Without IOMMU the VM may boot, but GPU passthrough either fails or becomes unstable. VT-d/IOMMU must be enabled in BIOS, the kernel parameter must be correct, and the dmesg output must be clean. Also make sure the GPU you give to a VM is not in use by the host."
            }
          }
        ]
      },
      {
        "id": "install-qemu-libvirt",
        "icon": "download",
        "title": {
          "tr": "Kurulum: QEMU, libvirt, yönetim araçları ve ilk sanal makine",
          "en": "Installation: QEMU, libvirt, management tools, and the first VM"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Debian ve Ubuntu'da qemu-kvm, qemu-utils, libvirt-daemon-system, libvirt-clients, virtinst, virt-manager, OVMF (UEFI yazılımı) ve swtpm (TPM 2.0 emülatörü) paketleri yeterlidir. Fedora'da @virtualization grubu, Arch Linux'ta qemu-full, libvirt, virt-manager, virt-install, edk2-ovmf ve swtpm paketleri kurulur. Kurulumdan sonra libvirtd servisini başlatın, kullanıcınızı libvirt ve kvm gruplarına ekleyin ve oturumu kapatıp açın; grup değişikliği mevcut oturumda uygulanmaz.",
              "en": "On Debian and Ubuntu the packages qemu-kvm, qemu-utils, libvirt-daemon-system, libvirt-clients, virtinst, virt-manager, OVMF (UEFI firmware), and swtpm (TPM 2.0 emulator) are enough. On Fedora install the @virtualization group; on Arch Linux install qemu-full, libvirt, virt-manager, virt-install, edk2-ovmf, and swtpm. After installation start the libvirtd service, add your user to the libvirt and kvm groups, and log out and back in; group changes do not apply to the current session."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Debian/Ubuntu kurulumu ve doğrulama",
              "en": "Debian/Ubuntu installation and verification"
            },
            "text": "# Install the virtualization stack and UEFI/TPM support\nsudo apt update\nsudo apt install -y qemu-kvm qemu-utils libvirt-daemon-system libvirt-clients   bridge-utils virtinst virt-manager ovmf swtpm\n\n# Add your user to the management groups\nsudo usermod -aG libvirt,kvm \"$USER\"\n\n# Enable the daemon and start the default NAT network\nsudo systemctl enable --now libvirtd\nsudo virsh net-autostart default\nsudo virsh net-start default\n\n# Validate the host configuration\nvirt-host-validate\n\n# Check the connection (log out and back in first)\nvirsh -c qemu:///system list --all\nvirsh -c qemu:///system net-list --all",
            "note": {
              "tr": "Grup değişikliği için oturumu kapatıp açmayı unutmayın. virt-host-validate çıktısında 'FAIL' satırı kalırsa kuruluma devam etmeden önce nedenini çözün.",
              "en": "Remember to log out and back in for the group change. If virt-host-validate still shows a 'FAIL' line, resolve it before continuing the installation."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "İlk sanal makineyi virt-manager ile oluşturmak isteyenler için akış basittir: New Virtual Machine → local install media → ISO seçin → bellek ve CPU atayın → disk oluşturun → ağ olarak default NAT seçin → Finish. Bu rehberde aynı işi tekrarlanabilir olması için virt-install ile de yapacağız; grafik arayüzde yaptığınız her işlem alttaki XML tanımına ve libvirt API çağrısına karşılık gelir. Kurulum medyasını indirdiğiniz ISO'nun SHA-256 özetini doğrulamak, bütünlük için ilk ve en kolay güvenlik adımıdır.",
              "en": "If you want to create the first VM in virt-manager, the flow is simple: New Virtual Machine → local install media → choose an ISO → assign memory and CPUs → create a disk → select the default NAT network → Finish. We will also do the same with virt-install to keep things reproducible; every action in the GUI corresponds to an XML definition and a libvirt API call underneath. Verifying the SHA-256 checksum of the ISO you downloaded is the first and easiest integrity step."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "virt-install ile hızlı bir Linux sanal makinesi",
              "en": "A quick Linux virtual machine with virt-install"
            },
            "text": "# Download a current installation ISO and verify its checksum\ncd ~/Downloads\ncurl -LO https://releases.ubuntu.com/24.04/ubuntu-24.04.1-desktop-amd64.iso\nsha256sum ubuntu-24.04.1-desktop-amd64.iso\n\n# Create a VM with UEFI, VirtIO disk/network, and SPICE display\nvirt-install   --name ubuntu-test   --osinfo ubuntu24.04   --memory 4096 --vcpus 2   --machine q35 --boot uefi   --disk path=/var/lib/libvirt/images/ubuntu-test.qcow2,size=30,format=qcow2,bus=virtio   --cdrom ~/Downloads/ubuntu-24.04.1-desktop-amd64.iso   --network network=default,model=virtio   --graphics spice --video qxl   --audio pipewire   --noautoconsole",
            "note": {
              "tr": "Kurulum penceresi açılmazsa virt-manager'ı açıp makineyi seçin veya virsh -c qemu:///system start ubuntu-test komutundan sonra virt-manager ile bağlanın. Windows ISO'ları için osinfo değerini win11 yapın ve VirtIO sürücü diskini ekleyin.",
              "en": "If the installation window does not open, launch virt-manager and select the machine, or run virsh -c qemu:///system start ubuntu-test and connect with virt-manager. For Windows ISOs use the win11 osinfo value and add the VirtIO driver ISO."
            }
          }
        ]
      },
      {
        "id": "storage-and-snapshots",
        "icon": "hard-drive",
        "title": {
          "tr": "Depolama: qcow2, ham diskler, performans ve anlık görüntüler",
          "en": "Storage: qcow2, raw disks, performance, and snapshots"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Sanal diskler iki temel biçimde tutulur: raw (ham) ve qcow2. raw en yalın ve hızlı biçimdir; önceden ayırdığınızda performansı öngörülebilirdir. qcow2 ise ince sağlama (thin provisioning), anlık görüntüler ve sıkıştırma gibi özellikler sunar; varsayılan ve en esnek seçenektir. Disk veri yolu olarak virtio-blk veya virtio-scsi kullanın; SCSI denetleyicisi daha fazla aygıt ve gelişmiş özellik sunar. Anlık görüntüler yedek değildir: aynı dosya sistemi ve aynı disk üzerindeki bir hata her ikisini de etkileyebilir.",
              "en": "Virtual disks come in two basic formats: raw and qcow2. raw is the simplest and fastest; with preallocation its performance is predictable. qcow2 offers thin provisioning, snapshots, and compression; it is the default and the most flexible option. For the disk bus use virtio-blk or virtio-scsi; the SCSI controller supports more devices and advanced features. Snapshots are not backups: a failure on the same filesystem or disk can affect both snapshots and the live disk."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Özellik",
                "raw",
                "qcow2"
              ],
              "en": [
                "Feature",
                "raw",
                "qcow2"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Hız",
                  "En yüksek, sıfır ek yük.",
                  "Çok iyi; ön ayırma ve önbellek ayarlarıyla yaklaşır."
                ],
                [
                  "İnce sağlama",
                  "Yok; boyut baştan ayrılır.",
                  "Var; dosya yalnızca kullanılan bloklar için büyür."
                ],
                [
                  "Anlık görüntü",
                  "Dahili yok; harici/disk üstü gerekir.",
                  "Dahili ve harici anlık görüntü desteklenir."
                ],
                [
                  "Sıkıştırma",
                  "Yok.",
                  "Var (qemu-img convert / -c)."
                ],
                [
                  "Kullanım yeri",
                  "Ham performans, veritabanı, özel depolama.",
                  "Masaüstü VM'leri, test, geliştirme, anlık görüntü."
                ]
              ],
              "en": [
                [
                  "Speed",
                  "Fastest, zero overhead.",
                  "Very good; approaches raw with preallocation and cache tuning."
                ],
                [
                  "Thin provisioning",
                  "None; the full size is allocated up front.",
                  "Yes; the file grows only for blocks that are used."
                ],
                [
                  "Snapshot",
                  "No built-in support; requires external layers.",
                  "Internal and external snapshots supported."
                ],
                [
                  "Compression",
                  "None.",
                  "Yes (qemu-img convert / -c)."
                ],
                [
                  "Best for",
                  "Raw performance, databases, dedicated storage.",
                  "Desktop VMs, testing, development, snapshots."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "qemu-img ve virsh ile disk işlemleri",
              "en": "Disk operations with qemu-img and virsh"
            },
            "text": "# Create a 60 GB qcow2 disk with metadata preallocation\nqemu-img create -f qcow2 -o preallocation=metadata /var/lib/libvirt/images/vm.qcow2 60G\n\n# Inspect the virtual size, allocated size, and backing file\nqemu-img info /var/lib/libvirt/images/vm.qcow2\n\n# Grow an offline disk (the guest filesystem must be grown afterwards)\nqemu-img resize /var/lib/libvirt/images/vm.qcow2 +20G\n\n# List, create, revert, and delete internal snapshots\nvirsh -c qemu:///system snapshot-list vm\nvirsh -c qemu:///system snapshot-create-as vm before-upgrade \"Before package upgrade\"\nvirsh -c qemu:///system snapshot-revert vm before-upgrade\nvirsh -c qemu:///system snapshot-delete vm before-upgrade\n\n# Export the VM definition and inspect its disks before a full copy backup\nvirsh -c qemu:///system dumpxml vm > vm.xml\nvirsh -c qemu:///system domblklist vm",
            "note": {
              "tr": "Çalışan bir makinede disk kopyası alacaksanız önce qemu-guest-agent kurulu olsun ve dosya sistemini senkronize edin; tutarlı yedek için en güvenlisi makineyi kapatmak ya da uygulama içi yedekleme kullanmaktır. Disk dolduğunda anlık görüntüler ve VM'ler durabilir; /var/lib/libvirt/images alanını izleyin.",
              "en": "If you copy a running VM's disk, install qemu-guest-agent and sync the filesystem first; the safest consistent backup is to shut the machine down or use application-level backups. Snapshots and VMs can stop when the disk is full, so monitor free space on /var/lib/libvirt/images."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Performans için önbellek modunu bilinçli seçin: cache=none doğrudan G/Ç ve tutarlılık için iyi bir varsayılandır; writeback daha hızlıdır ancak ana makine çökmesinde veri kaybı riski taşır; unsafe yalnızca test içindir. Disk için discard=unmap ve detect-zeroes=unmap ayarları, misafir işletim sisteminin fstrim veya otomatik TRIM ile boşalan blokları ana makineye bildirmesini sağlar. SSD üzerinde çalışıyorsanız TRIM desteği uzun vadede hem performansı hem de alan kullanımını iyileştirir. Sanal diskleri ayrı bir disk veya mantıksal birim üzerinde tutmak, ana sistem diskini doldurma riskini azaltır.",
              "en": "Choose the cache mode deliberately: cache=none is a good default for direct I/O and consistency; writeback is faster but risks data loss on a host crash; unsafe is for testing only. For disks, discard=unmap and detect-zeroes=unmap let the guest report freed blocks to the host via fstrim or automatic TRIM. On SSDs, TRIM support improves both performance and space usage over time. Keeping virtual disks on a separate disk or logical volume reduces the risk of filling the host system disk."
            }
          }
        ]
      },
      {
        "id": "networking",
        "icon": "network",
        "title": {
          "tr": "Ağ yapılandırması: NAT, köprü, izole ağlar ve port yönlendirme",
          "en": "Networking: NAT, bridges, isolated networks, and port forwarding"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "libvirt'in varsayılan ağı 192.168.122.0/24 aralığında NAT kullanır: sanal makineler dışarı çıkabilir, dışarıdan içeri bağlantı ancak port yönlendirme ile olur. Ev veya ofis ağında sanal makinenin gerçek bir IP almasını istiyorsanız köprü (bridge) moduna geçin; ancak bazı kablosuz bağlantılar köprülemeyi desteklemez, bu durumda macvtap veya NAT + port yönlendirme daha pratik olur. Sunucu senaryolarında izole bir libvirt ağı oluşturup yalnızca belirli portları açmak, saldırı yüzeyini küçültür.",
              "en": "libvirt's default network uses NAT on 192.168.122.0/24: guests can reach the internet, while inbound connections need port forwarding. If you want the VM to get a real IP on your home or office network, switch to bridged mode; however some wireless links do not support bridging, so macvtap or NAT with port forwarding is more practical there. In server scenarios, create an isolated libvirt network and expose only the ports you need to reduce the attack surface."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Ağları inceleyin ve köprü oluşturun",
              "en": "Inspect networks and create a bridge"
            },
            "text": "# List libvirt networks and their details\nvirsh -c qemu:///system net-list --all\nvirsh -c qemu:///system net-dumpxml default\n\n# Check which interfaces a running VM uses\nvirsh -c qemu:///system domiflist vm\n\n# NetworkManager: create a bridge (example with Ethernet ens3)\nsudo nmcli connection add type bridge ifname br0 con-name br0 stp no\nsudo nmcli connection add type ethernet ifname ens3 master br0 con-name br0-ens3\nsudo nmcli connection up br0\n\n# Alternative: Netplan bridge configuration (Ubuntu Server, /etc/netplan/01-bridge.yaml)\n# network:\n#   version: 2\n#   ethernets:\n#     ens3: {dhcp4: no}\n#   bridges:\n#     br0:\n#       interfaces: [ens3]\n#       addresses: [192.168.1.50/24]\n#       routes:\n#         - to: default\n#           via: 192.168.1.1\n#       nameservers:\n#         addresses: [1.1.1.1, 9.9.9.9]\n#       parameters:\n#         stp: false\n#         forward-delay: 0",
            "note": {
              "tr": "Köprüyü yanlış yapılandırmak ana makinenin ağını kesebilir. Sunucuda çalışıyorsanız değişiklikten önce konsol, IPMI veya ekran erişiminiz olduğundan emin olun; netplan apply komutundan önce netplan try ile geri alma süresini kullanın.",
              "en": "Misconfiguring a bridge can cut off the host's network. If you are working on a server, make sure you have console, IPMI, or physical access before changing it; use netplan try so changes roll back automatically before running netplan apply."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "NAT ağında dışarıdan erişim için iki yol vardır: libvirt'in hook mekanizmasıyla nftables/iptables DNAT kuralı yazmak ya da uygulama düzeyinde ters vekil (reverse proxy) kullanmak. Web sunucuları için Caddy veya nginx ile 80/443 portlarını ana makinede sonlandırıp sanal makineye yönlendirmek çoğu zaman en temiz çözümdür. Birden çok sanal makine arasında yük paylaşımı yapacaksanız ayrı bir DMZ köprüsü kurun ve ana makinenin kendi arayüzlerini bu köprüye taşımayın. Sanal ağ kartı modeli olarak virtio-net kullanın; çok çekirdekli yüklerde multiqueue özelliğini vCPU sayısına göre ayarlayabilirsiniz.",
              "en": "There are two ways to expose a NAT guest to the outside: write an nftables/iptables DNAT rule through libvirt's hook mechanism, or use an application-level reverse proxy. For web servers it is usually cleanest to terminate ports 80/443 on the host with Caddy or nginx and proxy to the VM. If you need to balance load across several VMs, create a separate DMZ bridge and do not move the host's own interfaces onto it. Use virtio-net as the virtual NIC model; for multicore workloads you can tune multiqueue to the vCPU count."
            }
          }
        ]
      },
      {
        "id": "graphics-and-devices",
        "icon": "monitor",
        "title": {
          "tr": "Ekran, ses, USB, VirtIO ve Windows 11: masaüstü deneyimi",
          "en": "Display, audio, USB, VirtIO, and Windows 11: the desktop experience"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Grafik için iki ana seçenek vardır: SPICE ve VNC. SPICE pano paylaşımı, USB yönlendirme, çoklu monitör ve daha iyi performans sunar; VNC ise kurulumu ve uzaktan erişimi daha basittir. Linux misafirlerde virtio-gpu ve virgl 3D desteği, Windows misafirlerde ise virtio-win sürücüleri hem ekran hem disk hem ağ performansını belirgin şekilde artırır. Windows 11 için TPM 2.0 (swtpm) ve UEFI Secure Boot gerekir; bunları virt-install parametreleri veya virt-manager ayarlarıyla ekleyebilirsiniz.",
              "en": "There are two main display options: SPICE and VNC. SPICE offers clipboard sharing, USB redirection, multiple monitors, and better performance; VNC is simpler to set up and use remotely. On Linux guests virtio-gpu with virgl provides 3D support, while on Windows guests the virtio-win drivers noticeably improve display, disk, and network performance. Windows 11 requires TPM 2.0 (swtpm) and UEFI Secure Boot; add them through virt-install options or virt-manager settings."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Windows 11: UEFI, TPM 2.0 ve VirtIO sürücüleriyle kurulum",
              "en": "Windows 11: installation with UEFI, TPM 2.0, and VirtIO drivers"
            },
            "text": "# Download the VirtIO driver ISO from the Fedora project\ncurl -LO https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/stable-virtio/virtio-win.iso\n\n# Create the VM with secure boot-capable UEFI, TPM 2.0, and VirtIO devices\nvirt-install   --name win11   --osinfo win11   --machine q35   --cpu host-passthrough   --memory 8192 --vcpus 4   --disk path=/var/lib/libvirt/images/win11.qcow2,size=80,format=qcow2,bus=virtio   --cdrom /srv/iso/Win11.iso   --disk path=/var/lib/libvirt/images/virtio-win.iso,device=cdrom   --network network=default,model=virtio   --graphics spice --video qxl   --tpm backend.type=emulator,backend.version=2.0,model=tpm-crb   --boot uefi\n\n# During Windows Setup: Load driver -> browse the virtio-win CD and pick vioscsi/virtio\n# After installation: run virtio-win-guest-tools.exe inside the guest",
            "note": {
              "tr": "Windows kurulumu disk listesinde disk görünmüyorsa VirtIO sürücüsünü yükleyin. Kurulumdan sonra misafir ajanını da ekleyin: virsh -c qemu:///system domifaddr win11 çıktısı ve düzgün kapanma bununla çalışır.",
              "en": "If Windows Setup does not show the disk, load the VirtIO driver. After installation also install the guest agent: virsh -c qemu:///system domifaddr win11 and graceful shutdown depend on it."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "USB yönlendirme için SPICE ve usbredir gerekir; güvenlik kamerası, lisans dongle'ı veya telefon bağlayacaksanız ilgili USB aygıtını yalnızca misafire verin. Ses için pipewire veya pulseaudio arka ucunu seçin; kulaklık gecikmesi sorun olursa ses aygıtını USB olarak eklemek daha tutarlı olabilir. Paylaşılan klasörler için 9p (virtio-9p) veya virtiofs kullanılabilir; ancak ana makinedeki hassas dizinleri paylaşmaktan kaçının. Pano paylaşımı yalnızca SPICE ile oturum açıkken çalışır ve misafir ile ana makine arasında veri taşıdığı için güvenilir imajlarda bile dikkatli kullanılmalıdır.",
              "en": "USB redirection needs SPICE and usbredir; if you connect a security key, licence dongle, or phone, assign only that device to the guest. For audio choose the pipewire or pulseaudio backend; if latency is a problem, a USB audio device can be more consistent. For shared folders you can use 9p (virtio-9p) or virtiofs, but avoid sharing sensitive host directories. Clipboard sharing works only during a SPICE session and moves data between guest and host, so use it carefully even with trusted images."
            }
          }
        ]
      },
      {
        "id": "cloud-init-and-automation",
        "icon": "code",
        "title": {
          "tr": "Bulut imajları, cloud-init ve tekrarlanabilir otomasyon",
          "en": "Cloud images, cloud-init, and reproducible automation"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "ISO'dan kurulum yapmak öğrenmek için iyidir; üretimde ve tekrarlanan testlerde ise hazır bulut imajları kullanmak çok daha hızlıdır. Ubuntu, Debian ve Fedora bulut imajları ilk açılışta cloud-init ile kullanıcı, SSH anahtarı, paket ve komut tanımlarını uygular. virt-install'ın --cloud-init seçeneği ya da ayrı bir seed ISO'su bu yapılandırmayı misafire taşır. Böylece birkaç saniye içinde SSH ile erişilebilen, aynı ayarlara sahip bir sanal makine elde edersiniz.",
              "en": "Installing from an ISO is good for learning; for production and repeatable tests, ready-made cloud images are far faster. Ubuntu, Debian, and Fedora cloud images apply user, SSH key, package, and command definitions through cloud-init on first boot. virt-install's --cloud-init option or a separate seed ISO delivers this configuration to the guest. In seconds you get a virtual machine reachable over SSH with identical settings."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "cloud-init kullanıcı verisi ve virt-install ile içe aktarma",
              "en": "cloud-init user data and import with virt-install"
            },
            "text": "# cloud-init.yaml - create a sudo user and authorize an SSH key\n#cloud-config\nhostname: lab-vm\nusers:\n  - name: admin\n    sudo: ALL=(ALL) NOPASSWD:ALL\n    shell: /bin/bash\n    ssh_authorized_keys:\n      - ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI_REPLACE_WITH_YOUR_KEY admin@workstation\npackage_update: true\npackages:\n  - qemu-guest-agent\nruncmd:\n  - systemctl enable --now qemu-guest-agent\n\n# Download a cloud image (qcow2) and create a VM from it\ncurl -LO https://cloud-images.ubuntu.com/noble/current/noble-server-cloudimg-amd64.img\nsudo cp noble-server-cloudimg-amd64.img /var/lib/libvirt/images/ubuntu-cloud.qcow2\nsudo qemu-img resize /var/lib/libvirt/images/ubuntu-cloud.qcow2 30G\nvirt-install   --name ubuntu-cloud   --osinfo ubuntu24.04   --memory 2048 --vcpus 2   --disk /var/lib/libvirt/images/ubuntu-cloud.qcow2,bus=virtio   --import   --cloud-init user-data=cloud-init.yaml   --network network=default,model=virtio   --graphics none\n\n# Find the address the guest received from DHCP\nvirsh -c qemu:///system domifaddr ubuntu-cloud",
            "note": {
              "tr": "Gerçek ortamda ssh_authorized_keys alanına kendi açık anahtarınızı yazın ve user-data dosyasını yalnızca sahibinin okuyabildiği bir dizinde tutun. İlk açılıştan sonra cloud-init tamamlanmadan SSH bağlantısı reddedilebilir; birkaç saniye bekleyin.",
              "en": "In real use, put your own public key in ssh_authorized_keys and keep the user-data file in a directory readable only by its owner. SSH may refuse connections for a few seconds after first boot until cloud-init finishes."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Daha ileri otomasyon için Ansible kullanın: envantere sanal makinelerin IP'lerini yazıp standart rollerinizi (kullanıcılar, güvenlik duvarı, izleme ajanı) aynı şekilde uygulayın. Terraform'un libvirt sağlayıcısı veya OpenTofu, VM tanımlarını kod hâline getirmek isteyenler için uygundur; ancak küçük laboratuvarlarda XML şablonları ve cloud-init çoğu ihtiyacı karşılar. Hangi yolu seçerseniz seçin, her sanal makinenin diskini, tanımını ve sırrını (parola, SSH anahtarı, API jetonu) aynı düzende yedeklemeyi alışkanlık hâline getirin.",
              "en": "For deeper automation use Ansible: list VM IPs in the inventory and apply your standard roles (users, firewall, monitoring agent) identically. Terraform's libvirt provider or OpenTofu suits those who want VM definitions as code, but for small labs XML templates and cloud-init cover most needs. Whichever path you choose, make it a habit to back up each VM's disk, definition, and secrets (passwords, SSH keys, API tokens) in the same consistent layout."
            }
          }
        ]
      },
      {
        "id": "gpu-passthrough-prerequisites",
        "icon": "zap",
        "title": {
          "tr": "GPU Passthrough'a hazırlık: VFIO, sürücü bağlama ve IOMMU grupları",
          "en": "Preparing for GPU passthrough: VFIO, driver binding, and IOMMU groups"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "GPU passthrough, fiziksel ekran kartını VFIO çerçevesiyle doğrudan bir sanal makineye bağlar. Misafir işletim sistemi kartı kendi sürücüsüyle kullanır; oyun, 3D, CUDA veya video kodlama performansı metaldeki seviyeye çok yaklaşır. Ancak bunun için ana makine çekirdeğinin GPU'yu kullanmaması, vfio-pci sürücüsüne bağlanması ve aygıtın IOMMU grubunun izole edilebilir olması gerekir. NVIDIA kartlarda sürücü sürümü (açık kaynak çekirdek modülleri dâhil), AMD kartlarda ise bazı modellerde görülen reset hatası passthrough'un en sık iki sürprizidir.",
              "en": "GPU passthrough assigns the physical graphics card directly to a virtual machine through the VFIO framework. The guest uses the card with its own driver; gaming, 3D, CUDA, and video encoding come very close to bare-metal performance. But the host kernel must release the GPU, bind it to the vfio-pci driver, and the device's IOMMU group must be isolatable. On NVIDIA cards the driver version (including open kernel modules) and on some AMD cards the reset bug are the two most common surprises."
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "GPU ve HDMI ses işlevlerinin PCI kimliklerini bulun: lspci -nn | grep -Ei 'VGA|3D|Audio'.",
                "en": "Find the PCI IDs of the GPU and HDMI audio functions: lspci -nn | grep -Ei 'VGA|3D|Audio'."
              },
              {
                "tr": "IOMMU gruplarında GPU'nun yalnız başına veya yalnızca kendi ses işleviyle birlikte olduğunu doğrulayın.",
                "en": "Verify in the IOMMU groups that the GPU is alone or grouped only with its own audio function."
              },
              {
                "tr": "vfio-pci modülünü başlangıçta yükleyin ve ids= parametresiyle kartı bu sürücüye ayırın.",
                "en": "Load the vfio-pci module at boot and bind the card to it with the ids= parameter."
              },
              {
                "tr": "initramfs'i güncelleyip yeniden başlatın; lspci -nnk çıktısında 'Kernel driver in use: vfio-pci' görün.",
                "en": "Rebuild the initramfs and reboot; confirm 'Kernel driver in use: vfio-pci' in lspci -nnk."
              },
              {
                "tr": "OVMF (UEFI) ürün yazılımını ve sanal makine için ayrı bir NVRAM dosyasını hazırlayın.",
                "en": "Prepare the OVMF (UEFI) firmware and a separate NVRAM file for the virtual machine."
              },
              {
                "tr": "Karta erişimi olan ses ve USB aygıtlarını da aynı veya ilgili gruplarla birlikte planlayın.",
                "en": "Plan any audio or USB devices wired to the card together with the same or related groups."
              }
            ]
          },
          {
            "type": "code",
            "label": {
              "tr": "GPU'yu VFIO'ya bağlama (NVIDIA örneği)",
              "en": "Binding a GPU to VFIO (NVIDIA example)"
            },
            "text": "# Identify the VGA/3D controller and its HDMI audio function\nlspci -nn | grep -Ei 'VGA|3D controller|Audio device'\n# Example output:\n# 01:00.0 VGA compatible controller [0300]: NVIDIA Corporation AD104 [10de:2684] (rev a1)\n# 01:00.1 Audio device [0403]: NVIDIA Corporation AD104 High Definition Audio [10de:22ba]\n\n# Bind both functions to vfio-pci instead of the host driver\nsudo tee /etc/modprobe.d/vfio.conf >/dev/null <<'EOF'\noptions vfio-pci ids=10de:2684,10de:22ba\nsoftdep nvidia pre: vfio-pci\nsoftdep nvidia_drm pre: vfio-pci\nsoftdep nouveau pre: vfio-pci\nEOF\n\n# Load VFIO modules early (Debian/Ubuntu: /etc/initramfs-tools/modules)\nprintf 'vfio\nvfio_iommu_type1\nvfio_pci\n' | sudo tee /etc/modules-load.d/vfio.conf\n\n# Rebuild initramfs for the running kernel, then reboot\nsudo update-initramfs -u -k all\n# Fedora/RHEL: sudo dracut -f --regenerate-all\n# Arch Linux: sudo mkinitcpio -P\nsudo reboot\n\n# Verify the driver binding after reboot\nlspci -nnk -s 01:00.0\nlspci -nnk -s 01:00.1",
            "note": {
              "tr": "10de:2684 ve 10de:22ba değerleri örnektir; kendi kartınızın lspci çıktısındaki köşeli parantez içi kimliklerini yazın. Ana makinede NVIDIA sürücüsü kullanıyorsanız softdep satırları vfio-pci'nin önce yüklenmesini sağlar; sürücüyü tamamen kaldırmanız gerekmez.",
              "en": "The values 10de:2684 and 10de:22ba are examples; use the IDs in square brackets from your own lspci output. If the host uses the NVIDIA driver, the softdep lines ensure vfio-pci loads first; you do not have to remove the driver entirely."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Tek GPU'da dikkat: ana makine ekranını kaybedebilirsiniz",
              "en": "Single-GPU warning: you can lose the host display"
            },
            "text": {
              "tr": "Ana makinenin görüntü çıkışı bu GPU'daysa ve kartı önyüklerken vfio-pci'ye bağlarsanız ana makinede ekran kalmaz. Bu senaryoda ya ikinci bir ekran kartı/iGPU kullanın ya da bir sonraki bölümdeki hook yöntemiyle GPU'yu yalnızca VM açılırken serbest bırakın. SSH veya ikinci bir makineden erişim olmadan tek GPU denemesi yapmayın.",
              "en": "If the host's display output comes from this GPU and you bind it to vfio-pci at boot, the host will have no screen. In that scenario either use a second GPU/iGPU or use the hook method in the next section to release the GPU only when the VM starts. Never try single-GPU passthrough without SSH or a second machine for access."
            }
          }
        ]
      },
      {
        "id": "gpu-passthrough-vm",
        "icon": "cpu",
        "title": {
          "tr": "Sanal makineye GPU verme: OVMF, libvirt XML ve doğrulama",
          "en": "Giving the GPU to a VM: OVMF, libvirt XML, and verification"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Hazırlık tamamlandıysa sanal makineyi q35 makine tipi, OVMF (UEFI) ürün yazılımı ve host-passthrough CPU ile oluşturun. Windows 11 kurulumunda VirtIO sürücülerini, TPM 2.0'ı ve Secure Boot'u unutmayın. Kurulum bittikten sonra makineyi kapatıp virsh edit ile XML'i düzenleyin; GPU ve ses işlevini hostdev olarak ekleyin. Bu adımda mutlaka kendi PCI adreslerinizi kullanın; örnekteki 01:00.0 ve 01:00.1 adresleri kartınızın lspci çıktısındaki adreslerle değişmelidir.",
              "en": "Once preparation is done, create the VM with the q35 machine type, OVMF (UEFI) firmware, and host-passthrough CPU. For Windows 11 remember the VirtIO drivers, TPM 2.0, and Secure Boot. After installation, shut the machine down and edit the XML with virsh edit; add the GPU and audio functions as hostdev entries. Use your own PCI addresses in this step; the example addresses 01:00.0 and 01:00.1 must be replaced with those from your card's lspci output."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sanal makine XML'ine GPU ekleme",
              "en": "Adding a GPU to the VM XML"
            },
            "text": "<!-- Run: virsh -c qemu:///system edit win11 -->\n<!-- Replace bus/slot/function values with your own lspci addresses -->\n<domain type='kvm' xmlns:qemu='http://libvirt.org/schemas/domain/qemu/1.0'>\n  <name>win11</name>\n  <cpu mode='host-passthrough' check='none' migratable='on'/>\n  <memory unit='GiB'>16</memory>\n  <os>\n    <type arch='x86_64' machine='q35'>hvm</type>\n    <loader readonly='yes' type='pflash'>/usr/share/OVMF/OVMF_CODE_4M.secboot.fd</loader>\n    <nvram>/var/lib/libvirt/qemu/nvram/win11_VARS.fd</nvram>\n    <boot dev='hd'/>\n  </os>\n  <features>\n    <acpi/><apic/><hyperv mode='custom'>\n      <relaxed state='on'/><vapic state='on'/><spinlocks state='on' retries='8191'/>\n      <vpindex state='on'/><runtime state='on'/><synic state='on'/>\n      <stimer state='on'/><reset state='on'/><vendor_id state='on' value='1234567890ab'/>\n    </hyperv>\n  </features>\n  <devices>\n    <!-- GPU function 0 -->\n    <hostdev mode='subsystem' type='pci' managed='yes'>\n      <source>\n        <address domain='0x0000' bus='0x01' slot='0x00' function='0x0'/>\n      </source>\n      <rom bar='on'/>\n      <address type='pci' domain='0x0000' bus='0x06' slot='0x00' function='0x0' multifunction='on'/>\n    </hostdev>\n    <!-- HDMI audio function 1 -->\n    <hostdev mode='subsystem' type='pci' managed='yes'>\n      <source>\n        <address domain='0x0000' bus='0x01' slot='0x00' function='0x1'/>\n      </source>\n      <address type='pci' domain='0x0000' bus='0x06' slot='0x00' function='0x1'/>\n    </hostdev>\n  </devices>\n</domain>",
            "note": {
              "tr": "XML'i düzenledikten sonra virsh define ile kaydedilir; hata alırsanız değişiklik uygulanmaz. Önce 'virsh -c qemu:///system dumpxml win11 > yedek.xml' ile yedek alın. bus='0x06' hedef adresi boş bir PCI yuvası olmalıdır; çakışma varsa başka bir slot deneyin.",
              "en": "After editing, virsh define saves the XML; if there is a validation error the change is not applied. Back up first with 'virsh -c qemu:///system dumpxml win11 > backup.xml'. The target bus='0x06' must be a free PCI slot; try another slot if it conflicts."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Sanal makineyi başlattıktan sonra misafir içinde Windows Aygıt Yöneticisi'nde ekran kartının hatasız görünmesi gerekir. NVIDIA sürücüsünü kurduktan sonra nvidia-smi veya Görev Yöneticisi performans sekmesinden kartı doğrulayın. 'Kod 43' hatası görürseniz önce vfio-pci bağlantısını, kartın ses işlevini ekleyip eklemediğinizi ve NVIDIA sürücü sürümünüzü kontrol edin; eski kartlarda vendor-reset gerekebilir. HDMI ses gelmiyorsa Windows'ta oynatma aygıtı olarak NVIDIA HDMI çıkışını seçin; sanal ekran ile fiziksel ekran çıkışını karıştırmayın.",
              "en": "After starting the VM, Device Manager inside Windows should show the graphics card without errors. Install the NVIDIA driver and verify the card with nvidia-smi or Task Manager's Performance tab. If you see 'Code 43', check the vfio-pci binding, whether the card's audio function is attached, and your NVIDIA driver version first; older cards may need vendor-reset. If HDMI audio is silent, choose the NVIDIA HDMI output as the playback device in Windows; do not confuse the virtual display with the physical monitor output."
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Windows için doğru ayar: q35 + UEFI + host-passthrough",
              "en": "The right setup for Windows: q35 + UEFI + host-passthrough"
            },
            "text": {
              "tr": "Klasik i440fx/BIOS kombinasyonu çalışsa da modern GPU sürücüleri ve Windows 11 için q35, UEFI (OVMF) ve host-passthrough CPU çok daha uyumludur. Ayrıca Hyper-V aydınlatma ayarları (hyperv) Windows'ta zamanlayıcı ve performans davranışını iyileştirir.",
              "en": "Although the classic i440fx/BIOS combination may work, q35, UEFI (OVMF), and host-passthrough CPU are far more compatible with modern GPU drivers and Windows 11. The Hyper-V enlightenments (hyperv) also improve timer and performance behaviour in Windows."
            }
          }
        ]
      },
      {
        "id": "single-gpu-and-laptops",
        "icon": "zap",
        "title": {
          "tr": "Tek GPU passthrough, dizüstü hibrit grafikler ve hook betikleri",
          "en": "Single-GPU passthrough, laptop hybrid graphics, and hook scripts"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Tek bir ekran kartınız varsa ve ana makine masaüstünü de bu kartla çalıştırıyorsanız, kartı baştan vfio-pci'ye bağlayamazsınız. Bunun yerine libvirt'in qemu hook mekanizması kullanılır: VM başlamadan hemen önce masaüstü yöneticisi durdurulur, GPU sürücüsü boşaltılır, kart vfio-pci'ye bağlanır; VM kapandıktan sonra ters işlem yapılıp masaüstü geri açılır. Bu yöntem pratikte çalışır ama kırılgandır: yanlış bir hook betiği ana makineyi ekransız bırakabilir. Bu yüzden işlemi SSH'tan veya ikinci bir cihazdan yönetin ve betiği önce test edin.",
              "en": "If you have a single graphics card and your host desktop also uses it, you cannot bind it to vfio-pci from boot. Instead you use libvirt's qemu hook mechanism: just before the VM starts, the display manager is stopped, the GPU driver is unloaded, and the card is bound to vfio-pci; after the VM shuts down the reverse is done and the desktop is restored. This works in practice but is fragile: a bad hook script can leave the host without a screen. Manage it over SSH or from a second device and test the script first."
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "Kullanacağınız kartın PCI adresini ve mevcut sürücüsünü kaydedin: lspci -nnk -s 01:00.0.",
                "en": "Record the PCI address and current driver of the card you will use: lspci -nnk -s 01:00.0."
              },
              {
                "tr": "Masaüstü yöneticinizi öğrenin (GDM, SDDM veya LightDM) ve servis adını doğrulayın.",
                "en": "Identify your display manager (GDM, SDDM, or LightDM) and confirm its service name."
              },
              {
                "tr": "/etc/libvirt/hooks/qemu dosyasını oluşturun; prepare/begin ve release/ended olaylarını yakalayın.",
                "en": "Create /etc/libvirt/hooks/qemu and handle the prepare/begin and release/ended events."
              },
              {
                "tr": "Betiği çalıştırılabilir yapın (chmod +x) ve VM'yi SSH üzerinden başlatıp test edin.",
                "en": "Make the script executable (chmod +x) and test it by starting the VM over SSH."
              },
              {
                "tr": "VM kapanınca sürücünün geri yüklendiğini ve ekranın döndüğünü doğrulayın.",
                "en": "After the VM stops, verify that the driver is restored and the display returns."
              },
              {
                "tr": "Her başarısız denemeden sonra sistem günlüklerini (journalctl -b -u libvirtd) inceleyin.",
                "en": "After every failed attempt inspect the system logs (journalctl -b -u libvirtd)."
              }
            ]
          },
          {
            "type": "code",
            "label": {
              "tr": "Tek GPU için libvirt hook iskeleti",
              "en": "A libvirt hook skeleton for single-GPU passthrough"
            },
            "text": "#!/bin/bash\n# /etc/libvirt/hooks/qemu\n# Runs as root for every libvirt domain event. English comments only by convention.\nGUEST_NAME=\"win11\"\nGPU_PCI=\"0000:01:00.0\"\nAUDIO_PCI=\"0000:01:00.1\"\n\nif [ \"$1\" = \"$GUEST_NAME\" ]; then\n  case \"$2\" in\n    prepare/begin)\n      # Stop the display manager and unload the host GPU driver\n      systemctl stop gdm || systemctl stop sddm || systemctl stop lightdm\n      modprobe -r nvidia_drm nvidia_modeset nvidia_uvm nvidia || true\n      # Bind the GPU to vfio-pci\n      echo \"vfio-pci\" > /sys/bus/pci/devices/$GPU_PCI/driver_override\n      echo \"$GPU_PCI\" > /sys/bus/pci/drivers/vfio-pci/bind || true\n      echo \"vfio-pci\" > /sys/bus/pci/devices/$AUDIO_PCI/driver_override\n      echo \"$AUDIO_PCI\" > /sys/bus/pci/drivers/vfio-pci/bind || true\n      ;;\n    release/ended)\n      # Unbind from vfio-pci and reload the normal driver\n      echo \"$GPU_PCI\" > /sys/bus/pci/drivers/vfio-pci/unbind || true\n      echo \"$AUDIO_PCI\" > /sys/bus/pci/drivers/vfio-pci/unbind || true\n      echo > /sys/bus/pci/devices/$GPU_PCI/driver_override\n      echo > /sys/bus/pci/devices/$AUDIO_PCI/driver_override\n      modprobe nvidia_drm nvidia_modeset nvidia_uvm nvidia || true\n      systemctl start gdm || systemctl start sddm || systemctl start lightdm\n      ;;\n  esac\nfi\nexit 0",
            "note": {
              "tr": "Bu iskelet örnektir; sürücü adları (nvidia, amdgpu, nouveau) ve masaüstü servisiniz farklı olabilir. VM başlarken libvirt hook'u bloke edebilir; uzun süren işlemlerde (örneğin NVIDIA sürücü kaldırma sorunları) dikkatli olun ve gerekirse betiğe zaman aşımı ve günlük kaydı ekleyin.",
              "en": "This skeleton is an example; driver names (nvidia, amdgpu, nouveau) and your desktop service may differ. libvirt waits for the hook while the VM starts, so be careful with slow operations (for example, NVIDIA driver removal issues) and add timeouts and logging if needed."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Dizüstü bilgisayarlarda genellikle iki GPU vardır: düşük güçlü bir iGPU (Intel veya AMD) ve güçlü bir dGPU (çoğunlukla NVIDIA). Harici HDMI/DisplayPort çıkışı çoğu modelde dGPU'ya bağlıdır; bu yüzden sanal makineye dGPU verirken harici monitörü doğrudan VM'ye bağlamak mümkündür. MUX anahtarı olan modellerde BIOS veya üretici aracından grafik modunu değiştirmek gerekebilir. Pil ve ısı yönetimi, sürücü uyumluluğu ve uyku/uyandırma davranışı masaüstüne göre daha kırılgandır; önce basit bir Linux misafiriyle deneme yapın.",
              "en": "Laptops usually have two GPUs: a low-power iGPU (Intel or AMD) and a powerful dGPU (often NVIDIA). The external HDMI/DisplayPort output is wired to the dGPU on many models, so when you pass the dGPU to a VM you can connect the external monitor directly to it. Models with a MUX switch may require changing the graphics mode in BIOS or the vendor tool. Battery and thermal management, driver compatibility, and suspend/resume behaviour are more fragile than on desktops; test with a simple Linux guest first."
            }
          }
        ]
      },
      {
        "id": "performance-tuning",
        "icon": "zap",
        "title": {
          "tr": "Performans: CPU pinning, hugepages, Hyper-V ve ölçüm",
          "en": "Performance: CPU pinning, hugepages, Hyper-V, and measurement"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Varsayılan ayarlar çoğu iş için yeterlidir; ancak düşük gecikmeli oyun, ses üretimi veya ağır derleme işlerinde kaynakları daha bilinçli dağıtmak gerekir. CPU topolojisini misafire doğru yansıtmak (sockets, dies, cores, threads) işletim sisteminin çekirdekleri doğru görmesini sağlar. vcpupin ve emulatorpin ile sanal CPU'ları belirli fiziksel çekirdeklere sabitleyebilirsiniz; ancak çekirdek sayısı azsa bu ayar beklenmedik yavaşlamalara yol açabilir. Hugepages bellek erişimini hızlandırır, IOThread disk G/Ç'sini ana iş parçacığından ayırır.",
              "en": "Default settings are enough for most work, but low-latency gaming, audio production, or heavy compilation benefit from distributing resources deliberately. Presenting the correct CPU topology to the guest (sockets, dies, cores, threads) lets the operating system see the cores accurately. With vcpupin and emulatorpin you can pin virtual CPUs to specific physical cores, though on machines with few cores this can cause unexpected slowdowns. Hugepages speed up memory access and IOThread separates disk I/O from the main thread."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "CPU, bellek ve disk için performans ayarları (XML)",
              "en": "Performance settings for CPU, memory, and disk (XML)"
            },
            "text": "<!-- CPU topology and pinning inside the <domain> definition -->\n<vcpu placement='static'>8</vcpu>\n<cputune>\n  <vcpupin vcpu='0' cpuset='2'/>\n  <vcpupin vcpu='1' cpuset='3'/>\n  <vcpupin vcpu='2' cpuset='4'/>\n  <vcpupin vcpu='3' cpuset='5'/>\n  <vcpupin vcpu='4' cpuset='6'/>\n  <vcpupin vcpu='5' cpuset='7'/>\n  <vcpupin vcpu='6' cpuset='8'/>\n  <vcpupin vcpu='7' cpuset='9'/>\n  <emulatorpin cpuset='10-11'/>\n  <iothreadpin iothread='1' cpuset='10-11'/>\n</cputune>\n<cpu mode='host-passthrough' check='none' migratable='on'>\n  <topology sockets='1' dies='1' cores='4' threads='2'/>\n</cpu>\n\n<!-- Hugepages for lower memory overhead -->\n<memory unit='GiB'>16</memory>\n<memoryBacking>\n  <hugepages/>\n</memoryBacking>\n\n<!-- virtio-scsi disk with a dedicated IOThread -->\n<controller type='scsi' index='0' model='virtio-scsi'>\n  <driver iothread='1'/>\n</controller>\n<disk type='file' device='disk'>\n  <driver name='qemu' type='qcow2' cache='none' io='native' discard='unmap'/>\n  <source file='/var/lib/libvirt/images/win11.qcow2'/>\n  <target dev='sda' bus='scsi'/>\n</disk>",
            "note": {
              "tr": "cpuset numaralarını lscpu -e çıktısına göre kendi sisteminize uyarlayın. Hugepages için ana makinede ayrılmış sayfa sayısı yeterli değilse VM başlamaz; grub satırına hugepagesz=2M hugepages=8192 gibi bir ayar eklemek gerekir. Bu ayarları ölçmeden önce ve sonra virsh domstats ile karşılaştırın.",
              "en": "Adapt the cpuset numbers to your system using the lscpu -e output. If the host has not reserved enough hugepages, the VM will not start; add something like hugepagesz=2M hugepages=8192 to the GRUB line. Compare before and after with virsh domstats instead of guessing."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Ağ için virtio-net ve gerekirse multiqueue kullanın; disk için cache=none + io=native çoğu Linux ve Windows kurulumunda iyi dengeyi verir. Windows'ta Hyper-V aydınlatmaları (time, vpindex, runtime, synic, stimer, reset, vendor_id) ve doğru saat kaynağı performansı ve kararlılığı artırır. Misafir içinde qemu-guest-agent çalıştırın; dışarıdan balonlaşan bellek (ballooning) veya düşük bellek uyarılarını izleyin. Ölçüm yapmadan 'hızlandırma' ayarı eklemeyin: aynı senaryoyu iki kez çalıştırıp sonuçları karşılaştırmak, forumlardan kopyalanan ayarlardan daha değerlidir.",
              "en": "Use virtio-net for networking and multiqueue when needed; cache=none + io=native gives a good balance for most Linux and Windows guests. In Windows the Hyper-V enlightenments (time, vpindex, runtime, synic, stimer, reset, vendor_id) and the right timer source improve performance and stability. Run qemu-guest-agent inside the guest and watch for ballooning or low-memory warnings. Never add a 'speed-up' setting without measuring: running the same scenario twice and comparing the results is worth more than settings copied from forums."
            }
          }
        ]
      },
      {
        "id": "security-and-isolation",
        "icon": "shield-check",
        "title": {
          "tr": "Güvenlik: izolasyon, libvirt sVirt, ağ duvarı ve yedekleme",
          "en": "Security: isolation, libvirt sVirt, network walls, and backup"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Sanal makineler kolayca izole edilebilir ama varsayılan olarak sihirli bir güvenlik duvarı yoktur. libvirt, QEMU süreçlerini AppArmor veya SELinux profilleriyle (sVirt) sınırlar; bu korumayı açık tutun ve ana makinede libvirt'i yalnızca güvenilir kullanıcıların yönetmesine izin verin. qemu:///system bağlantısı root yetkisiyle çalışır; normal kullanıcı için qemu:///session daha sınırlıdır ancak köprü ağları ve bazı aygıtlar için ek yapılandırma gerekir. Sanal makineye USB veya paylaşılan klasör verirken yalnızca gerekeni paylaşın.",
              "en": "Virtual machines can be isolated easily, but there is no magic firewall by default. libvirt confines QEMU processes with AppArmor or SELinux profiles (sVirt); keep that protection on and let only trusted users manage libvirt on the host. The qemu:///system connection runs with root privileges; qemu:///session is more limited for regular users but needs extra configuration for bridged networks and some devices. When giving a VM USB devices or shared folders, share only what is needed."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "GPU passthrough misafire doğrudan donanım erişimi verir; IOMMU izolasyonu doğru kurulduğunda GPU kendi DMA alanından başka yere erişemez. Yine de güvenilmeyen imajları çalıştıran makineleri ayrı bir ağda tutun, ana makine dizinlerini paylaşmayın ve misafir disklerini şifreleyin (Linux'ta LUKS, Windows'ta BitLocker). Anlık görüntüler yedek değildir; düzenli olarak kapalı disk kopyası veya uygulama tutarlı yedek alın, yedekleri şifreleyin ve geri yükleme tatbikatı yapın. Sanal makinenin tanımını (dumpxml) ve varsa TPM NVRAM dosyasını da yedeklemeyi unutmayın.",
              "en": "GPU passthrough gives the guest direct hardware access; with correct IOMMU isolation the GPU cannot reach beyond its own DMA domain. Still, keep machines running untrusted images on a separate network, do not share host directories, and encrypt guest disks (LUKS on Linux, BitLocker on Windows). Snapshots are not backups; take regular offline disk copies or application-consistent backups, encrypt the backups, and rehearse restores. Remember to back up the VM definition (dumpxml) and, if present, the TPM NVRAM file."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Risk",
                "Önlem"
              ],
              "en": [
                "Risk",
                "Mitigation"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Güvenilmeyen ISO veya imaj",
                  "SHA-256 doğrulaması yapın, yalnızca resmî kaynaktan indirin, gerekiyorsa ayrı ağda test edin."
                ],
                [
                  "Ana makineye sızan misafir",
                  "sVirt'i açık tutun, Güncellemeleri takip edin, paylaşımları en aza indirin; hassas işleri ayrı VM'de yapın."
                ],
                [
                  "Açık kalan yönetim arayüzü",
                  "Yönetim portlarını dışarıya açmayın; SSH anahtarı ve güvenlik duvarı kullanın."
                ],
                [
                  "Fidye yazılımı",
                  "Çevrimdışı/erişimi kısıtlı yedekler ve anlık görüntülerden ayrı kopyalar tutun."
                ],
                [
                  "Kaybolan şifre veya TPM",
                  "Kurtarma anahtarlarını ve LUKS/BitLocker kurtarma bilgilerini ayrı yerde saklayın."
                ]
              ],
              "en": [
                [
                  "Untrusted ISO or image",
                  "Verify SHA-256, download only from official sources, and test in a separate network if needed."
                ],
                [
                  "Guest escaping to the host",
                  "Keep sVirt enabled, track updates, minimize shares, and run sensitive work in a dedicated VM."
                ],
                [
                  "Exposed management interface",
                  "Do not expose management ports to the internet; use SSH keys and a firewall."
                ],
                [
                  "Ransomware",
                  "Keep offline or restricted-access backups and copies separate from snapshots."
                ],
                [
                  "Lost passphrase or TPM",
                  "Store recovery keys and LUKS/BitLocker recovery information in a separate safe place."
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Yedekleme için sanal makineyi kapatıp disk dosyasını ve XML tanımını kopyalamak en tutarlı yöntemdir; çalışan makinede yedek alacaksanız qemu-guest-agent ve dosya sistemi senkronizasyonu ya da uygulamanın kendi yedekleme aracını kullanın. Yedeklerinizi restic veya borg gibi şifreli ve sürümlemeli bir araçla ayrı bir diske veya uzak depoya gönderin; yedek dosyalarını ana makinedeki aynı LUKS/şifreli diskte tutmak fidye yazılımına karşı yeterli değildir. Bu konunun ayrıntıları için sitedeki yedekleme rehberine bakabilirsiniz.",
              "en": "For backups, shutting down the VM and copying the disk file plus the XML definition is the most consistent method; if you back up a running machine, use qemu-guest-agent with filesystem sync or the application's own backup tool. Send your backups to a separate disk or remote store with an encrypted, versioned tool such as restic or borg; keeping backups on the same LUKS-encrypted disk as the host is not enough against ransomware. See the site's backup guide for the full details."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: açılmayan VM, siyah ekran, Kod 43 ve IOMMU hataları",
          "en": "Troubleshooting: VMs that will not start, black screens, Code 43, and IOMMU errors"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Sorunları çözerken önce hangi katmanda olduğunuzu belirleyin: libvirt tanımı mı, QEMU süreci mi, çekirdek/IOMMU mu, yoksa misafir işletim sistemi mi? virsh, journalctl ve dmesg üçlüsü çoğu sorunu dakikalar içinde gösterir. Aşağıdaki tablo sık görülen belirtileri ve ilk kontrolleri özetler; ardından tanılama komutlarını kullanın.",
              "en": "When diagnosing a problem, first find the layer: the libvirt definition, the QEMU process, the kernel/IOMMU, or the guest operating system? The trio of virsh, journalctl, and dmesg reveals most issues within minutes. The table below summarizes common symptoms and first checks; then use the diagnostic commands."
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
                  "Permission denied: /dev/kvm",
                  "Kullanıcı kvm grubunda değil veya oturum yenilenmedi.",
                  "Grupları kontrol edin, oturumu kapatıp açın; ls -l /dev/kvm izinlerine bakın."
                ],
                [
                  "Açılışta 'no bootable device'",
                  "BIOS/UEFI uyumsuzluğu veya önyükleme sırası yanlış.",
                  "OSINFO'yu ve --boot uefi seçeneğini kontrol edin; OVMF kurulu olsun."
                ],
                [
                  "GPU passthrough'da siyah ekran",
                  "Kart ana makinede kullanılıyor, IOMMU kapalı veya ses işlevi eklenmemiş.",
                  "lspci -nnk ile vfio-pci bağlantısını, dmesg IOMMU satırlarını ve XML hostdev kayıtlarını kontrol edin."
                ],
                [
                  "Windows'ta Kod 43",
                  "Sürücü/bağlama sorunu, eksik ses işlevi veya reset hatası.",
                  "Ses işlevini ekleyin, güncel NVIDIA sürücüsünü deneyin, vendor-reset ihtiyacını araştırın."
                ],
                [
                  "Sanal makine çok yavaş",
                  "CPU topolojisi yanlış, bellek yetersiz veya disk cache ayarı uygun değil.",
                  "virsh domstats ve misafir içi görev yöneticisiyle ölçün; CPU modelini host-passthrough yapın."
                ],
                [
                  "Ağ bağlantısı yok",
                  "Köprü/NAT ağı kapalı veya güvenlik duvarı yönlendirmeyi engelliyor.",
                  "virsh net-list, virsh domiflist ve ip a çıktılarını kontrol edin; default ağı başlatın."
                ],
                [
                  "Anlık görüntü oluşturulamıyor",
                  "Disk raw biçiminde veya yetersiz alan var.",
                  "Disk biçimini qemu-img info ile kontrol edin; qcow2'ye geçin veya yer açın."
                ]
              ],
              "en": [
                [
                  "Permission denied: /dev/kvm",
                  "User is not in the kvm group or the session was not refreshed.",
                  "Check groups, log out and in; inspect ls -l /dev/kvm permissions."
                ],
                [
                  "'no bootable device' at start",
                  "BIOS/UEFI mismatch or wrong boot order.",
                  "Check osinfo and the --boot uefi option; make sure OVMF is installed."
                ],
                [
                  "Black screen in GPU passthrough",
                  "Card in use by host, IOMMU off, or audio function missing.",
                  "Check vfio-pci binding with lspci -nnk, IOMMU lines in dmesg, and XML hostdev entries."
                ],
                [
                  "Code 43 in Windows",
                  "Driver/binding issue, missing audio function, or reset bug.",
                  "Add the audio function, try a current NVIDIA driver, and research vendor-reset."
                ],
                [
                  "VM is very slow",
                  "Wrong CPU topology, insufficient memory, or unsuitable disk cache.",
                  "Measure with virsh domstats and guest Task Manager; set CPU model to host-passthrough."
                ],
                [
                  "No network connectivity",
                  "Bridge/NAT network down or firewall blocking forwarding.",
                  "Inspect virsh net-list, virsh domiflist, and ip a; start the default network."
                ],
                [
                  "Snapshot creation fails",
                  "Disk is raw or space is insufficient.",
                  "Check the format with qemu-img info; switch to qcow2 or free space."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Tanılama komutları",
              "en": "Diagnostic commands"
            },
            "text": "# Libvirt and VM state\nvirsh -c qemu:///system list --all\nvirsh -c qemu:///system dominfo win11\nvirsh -c qemu:///system domblklist win11\nvirsh -c qemu:///system domiflist win11\n\n# Recent libvirt and QEMU errors\nsudo journalctl -u libvirtd --since '30 minutes ago' --no-pager\nsudo journalctl -k --since '10 minutes ago' | grep -iE 'iommu|vfio|kvm|pci|dmar'\n\n# Check that the GPU is bound to vfio-pci (not nvidia/amdgpu/nouveau)\nlspci -nnk -s 01:00.0\n\n# Guest agent addresses and graceful shutdown test\nvirsh -c qemu:///system domifaddr win11 --source agent\nvirsh -c qemu:///system shutdown win11\n\n# Validate the host virtualization configuration again\nvirt-host-validate",
            "note": {
              "tr": "Bir sanal makine başlamıyorsa 'virsh start --debug' veya 'virsh console' yardımcı olabilir. Loglarda 'Operation not permitted' görürseniz SELinux/AppArmor (sVirt) engelliyor olabilir; test için profili kapatmak yerine denetim günlüklerini (audit.log) inceleyin.",
              "en": "If a VM will not start, 'virsh start --debug' or 'virsh console' can help. If you see 'Operation not permitted', SELinux/AppArmor (sVirt) may be blocking it; inspect audit.log instead of disabling the profile for testing."
            }
          }
        ]
      },
      {
        "id": "checklist-and-next-steps",
        "icon": "check",
        "title": {
          "tr": "Kontrol listesi ve ileri adımlar",
          "en": "Checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Donanım sanallaştırma (VT-x/AMD-V) ve IOMMU BIOS/UEFI'de açık; dmesg temiz.",
                "en": "Hardware virtualization (VT-x/AMD-V) and IOMMU are enabled in BIOS/UEFI; dmesg is clean."
              },
              {
                "tr": "KVM, QEMU, libvirt, OVMF, swtpm ve virt-manager kurulu; virt-host-validate geçiyor.",
                "en": "KVM, QEMU, libvirt, OVMF, swtpm, and virt-manager are installed; virt-host-validate passes."
              },
              {
                "tr": "Kullanıcı libvirt ve kvm gruplarında; default ağ otomatik başlıyor.",
                "en": "The user is in the libvirt and kvm groups; the default network starts automatically."
              },
              {
                "tr": "İlk VM UEFI + VirtIO disk/ağ ile kuruldu; qemu-guest-agent çalışıyor.",
                "en": "The first VM is installed with UEFI + VirtIO disk/network; qemu-guest-agent is running."
              },
              {
                "tr": "Depolama ve anlık görüntü politikası belirlendi; disk alanı izleniyor.",
                "en": "Storage and snapshot policy are defined; disk space is monitored."
              },
              {
                "tr": "GPU passthrough için IOMMU grupları, vfio-pci bağlantısı ve XML hostdev kayıtları doğrulandı.",
                "en": "For GPU passthrough, IOMMU groups, vfio-pci binding, and XML hostdev entries are verified."
              },
              {
                "tr": "Tek GPU veya dizüstü senaryosunda hook betiği test edildi ve geri dönüş yolu var.",
                "en": "In a single-GPU or laptop scenario the hook script is tested and there is a rollback path."
              },
              {
                "tr": "Yedek planı ve geri yükleme tatbikatı yapıldı; yedekler ana makineden ayrı ve şifreli.",
                "en": "A backup plan and restore drill are in place; backups are separate from the host and encrypted."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu rehberi tamamladıktan sonra sıradaki adımlar: sanal makineleri kapsayıcılarla karşılaştırmak için Docker rehberine, ağ kurallarını sıkılaştırmak için Linux güvenlik duvarı rehberine, yedekleme ve şifreleme düzenini oturtmak için yedekleme rehberine göz atın. Proxmox VE veya k3s gibi üst katmanlara geçmeden önce burada öğrendiğiniz depolama, ağ ve izolasyon kavramları sağlam bir temel sağlar.",
              "en": "After finishing this guide, the next steps are: the Docker guide to compare VMs with containers, the Linux firewall guide to tighten network rules, and the backup guide to establish your backup and encryption routine. Before moving to higher layers such as Proxmox VE or k3s, the storage, networking, and isolation concepts you learned here provide a solid foundation."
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
                  "tr": "Sanal makineler ile konteynerler arasındaki farkı ve konteyner güvenliğini inceleyin.",
                  "en": "Compare virtual machines with containers and review container security."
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
                  "tr": "Köprü ve NAT ağlarınızı nftables/UFW ile sıkılaştırın.",
                  "en": "Harden your bridged and NAT networks with nftables/UFW."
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
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak QEMU/KVM temellerini ve ilk sanal makineyi anlatır; ikinci video Türkçe olarak sıfırdan QEMU/KVM kurulumunu, sanal makineleri ve ağ ayarlarını gösterir. Ek videolarda ise İngilizce tek GPU passthrough rehberi ile Türkçe single GPU passthrough rehberi yer alır.",
              "en": "Use the two videos below if you want to follow the steps visually. The first explains QEMU/KVM basics and the first virtual machine in English; the second shows a from-scratch QEMU/KVM installation with virtual machines and network settings in Turkish. The extra videos cover single-GPU passthrough in English and in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "BgZHbCDFODk",
                "url": "https://www.youtube.com/watch?v=BgZHbCDFODk",
                "title": {
                  "tr": "QEMU/KVM for absolute beginners",
                  "en": "QEMU/KVM for absolute beginners"
                },
                "source": {
                  "tr": "Veronica Explains (İngilizce)",
                  "en": "Veronica Explains (English)"
                },
                "description": {
                  "tr": "QEMU/KVM'nin ne olduğunu, libvirt ve virt-manager ile ilk sanal makinenin nasıl kurulacağını sade bir dille anlatır.",
                  "en": "Explains what QEMU/KVM is and how to create the first virtual machine with libvirt and virt-manager in plain language."
                }
              },
              {
                "id": "zWYvPTJaSto",
                "url": "https://www.youtube.com/watch?v=zWYvPTJaSto",
                "title": {
                  "tr": "Sıfırdan QEMU/KVM Kurulumu, Sanal Makineler ve Network Ayarları (Debian,Rocky,UbuntuServer) [2026]",
                  "en": "Sıfırdan QEMU/KVM Kurulumu, Sanal Makineler ve Network Ayarları (Debian,Rocky,UbuntuServer) [2026]"
                },
                "source": {
                  "tr": "Ahmet The Tech (Türkçe)",
                  "en": "Ahmet The Tech (Turkish)"
                },
                "description": {
                  "tr": "Debian, Rocky ve Ubuntu Server üzerinde QEMU/KVM kurulumunu, sanal makine oluşturmayı ve ağ ayarlarını uygulamalı gösterir.",
                  "en": "Hands-on walkthrough of installing QEMU/KVM on Debian, Rocky, and Ubuntu Server, creating VMs, and configuring networking."
                }
              }
            ]
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "eTWf5D092VY",
                "url": "https://www.youtube.com/watch?v=eTWf5D092VY",
                "title": {
                  "tr": "Single GPU Passthrough Tutorial - KVM/VFIO",
                  "en": "Single GPU Passthrough Tutorial - KVM/VFIO"
                },
                "source": {
                  "tr": "BlandManStudios (İngilizce)",
                  "en": "BlandManStudios (English)"
                },
                "description": {
                  "tr": "Tek ekran kartı olan sistemde KVM/VFIO ile GPU passthrough için hook ve sürücü bağlama adımlarını gösterir.",
                  "en": "Shows hook scripts and driver binding steps for GPU passthrough with KVM/VFIO on a single-GPU system."
                }
              },
              {
                "id": "urK-IP_tllE",
                "url": "https://www.youtube.com/watch?v=urK-IP_tllE",
                "title": {
                  "tr": "Bütün Windows Uygulamalarını Çalıştır! - Single GPU Passthrough Rehberi",
                  "en": "Bütün Windows Uygulamalarını Çalıştır! - Single GPU Passthrough Rehberi"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Linux'ta tek GPU ile Windows sanal makinesine ekran kartı aktarma sürecini Türkçe ve uygulamalı anlatır.",
                  "en": "A hands-on Turkish walkthrough of passing a single GPU to a Windows virtual machine on Linux."
                }
              }
            ],
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "GPU passthrough'a geçmeden önce mutlaka izleyin: ilk videoda tek GPU'da hook mantığı, ikincisinde ise Türkçe uygulamalı kurulum adımları var.",
              "en": "Watch these before attempting passthrough: the first covers single-GPU hook logic, the second shows the setup steps in Turkish."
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
              "tr": "Kurulum ve sorun giderme sırasında resmî belgeleri ve topluluk kaynaklarını kullanın. Aşağıdaki sekiz güvenilir bağlantı, bu rehberdeki komutların ve ayarların arkasındaki asıl kaynaklardır; sürüme özel davranışlar için önce bu belgelere bakın.",
              "en": "Use official documentation and community references during installation and troubleshooting. The eight trusted links below are the authoritative sources behind the commands and settings in this guide; check them first for version-specific behaviour."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://www.qemu.org/docs/master/",
                "external": true,
                "label": "QEMU Documentation",
                "text": {
                  "tr": "QEMU'nun resmî kılavuzu: sanal makineler, aygıtlar, depolama ve performans seçenekleri.",
                  "en": "Official QEMU manual: virtual machines, devices, storage, and performance options."
                }
              },
              {
                "href": "https://libvirt.org/docs.html",
                "external": true,
                "label": "libvirt Documentation",
                "text": {
                  "tr": "libvirt API'si, araçları, ağları, depolama havuzları ve yönetim belgeleri.",
                  "en": "libvirt API, tools, networks, storage pools, and management documentation."
                }
              },
              {
                "href": "https://libvirt.org/formatdomain.html",
                "external": true,
                "label": "libvirt Domain XML Format",
                "text": {
                  "tr": "Sanal makine XML'inde CPU, bellek, disk, ağ ve hostdev ayarlarının tam referansı.",
                  "en": "Complete reference for CPU, memory, disk, network, and hostdev settings in the domain XML."
                }
              },
              {
                "href": "https://wiki.archlinux.org/title/QEMU",
                "external": true,
                "label": "Arch Wiki — QEMU",
                "text": {
                  "tr": "Pratik kurulum notları, VirtIO, grafik ve performans ipuçları.",
                  "en": "Practical setup notes, VirtIO, graphics, and performance tips."
                }
              },
              {
                "href": "https://wiki.archlinux.org/title/PCI_passthrough_via_OVMF",
                "external": true,
                "label": "Arch Wiki — PCI passthrough via OVMF",
                "text": {
                  "tr": "IOMMU, VFIO, OVMF ve GPU passthrough için ayrıntılı topluluk kılavuzu.",
                  "en": "Detailed community guide for IOMMU, VFIO, OVMF, and GPU passthrough."
                }
              },
              {
                "href": "https://docs.kernel.org/driver-api/vfio.html",
                "external": true,
                "label": "Linux Kernel — VFIO",
                "text": {
                  "tr": "VFIO çerçevesinin çekirdek belgeleri: IOMMU grupları ve aygıt bağlama.",
                  "en": "Kernel documentation for the VFIO framework: IOMMU groups and device binding."
                }
              },
              {
                "href": "https://docs.fedoraproject.org/en-US/quick-docs/virtualization-getting-started/",
                "external": true,
                "label": "Fedora Docs — Virtualization",
                "text": {
                  "tr": "Fedora üzerinde sanallaştırma araçlarının kurulumu ve ilk adımlar.",
                  "en": "Installing virtualization tools on Fedora and taking the first steps."
                }
              },
              {
                "href": "https://documentation.ubuntu.com/server/how-to/virtualisation/",
                "external": true,
                "label": "Ubuntu Server — Virtualisation",
                "text": {
                  "tr": "Ubuntu Server üzerinde QEMU/KVM ve sanallaştırma nasıl yapılır belgeleri.",
                  "en": "Ubuntu Server documentation for QEMU/KVM and virtualization how-tos."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
