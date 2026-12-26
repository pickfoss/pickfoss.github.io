(function () {
  "use strict";

  var D = LP.data.dg;
  var L = D.L;

  LP.data.addDistroGuides([
    {
      id: "gentoo",
      level: L("İleri", "Advanced"),
      time: L("2–6 saat (donanıma göre)", "2–6 hours (hardware dependent)"),
      disk: L("20 GB+ (masaüstü için 40 GB+)", "20 GB+ (40 GB+ for desktop)"),
      ram: L("2 GB+ (derleme için 4 GB+)", "2 GB+ (4 GB+ for compiling)"),
      method: L("Manuel kurulum: stage3 tarball, Portage ve chroot", "Manual installation: stage3 tarball, Portage and chroot"),
      summary: L(
        "Gentoo Linux'u stage3 tarball ile sıfırdan kurun; disk bölümleme, make.conf, chroot, Portage profili, çekirdek, GRUB, OpenRC/systemd servisleri, masaüstü ve NVIDIA dahil eksiksiz ve komut odaklı rehber.",
        "Install Gentoo Linux from scratch with a stage3 tarball; a complete command-driven guide covering partitioning, make.conf, chroot, Portage profile, kernel, GRUB, OpenRC/systemd services, desktop and NVIDIA."
      ),
      secureBoot: L(
        "Gentoo kurulum imajı Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın. Kurulumdan sonra kendi anahtarınızı kaydederek yeniden açabilirsiniz.",
        "The Gentoo installation image is unsigned for Secure Boot; disable Secure Boot in BIOS/UEFI. You can re-enable it after installation by enrolling your own keys."
      ),
      boot: L(
        "Önyükleme menüsünde 'gentoo' girişini seçin. Minimal imajda kablosuz ağ için iwctl veya net-setup kullanabilirsiniz.",
        "Choose the 'gentoo' entry in the boot menu. On the minimal image you can use iwctl or net-setup for wireless networking."
      ),
      iso: {
        page: "https://www.gentoo.org/downloads/",
        name: "install-amd64-minimal-*.iso",
        verify: L(
          "İmajla birlikte indirilen .iso.asc imzasını Gentoo sürüm anahtarlarıyla doğrulayın: gpg --verify install-amd64-minimal-*.iso.asc install-amd64-minimal-*.iso. Ayrıca stage3 dosyasının .DIGESTS ve .DIGESTS.asc dosyalarını kontrol edin.",
          "Verify the .iso.asc signature that accompanies the image with Gentoo release keys: gpg --verify install-amd64-minimal-*.iso.asc install-amd64-minimal-*.iso. Also check the stage3 file's .DIGESTS and .DIGESTS.asc files."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("ortam", "terminal", "1. Canlı ortam, ağ ve disk bölümleme", "1. Live environment, network and partitioning", [
          D.p(
            "Gentoo kurulumu tamamen komut satırından yapılır. Bu rehber UEFI sistemde tek diske (örnek: /dev/nvme0n1) kurulumu anlatır; BIOS'lu sistemde GRUB adımındaki küçük farkı ayrıca belirtiriz. Root olarak çalıştığınızı doğrulayın.",
            "Gentoo installation is entirely command-line driven. This guide installs to a single disk on a UEFI system (example: /dev/nvme0n1) and notes the small GRUB difference for BIOS systems. Confirm you are working as root."
          ),
          D.code("Klavye, ağ ve diskleri görme", "Keyboard, network and disks", "loadkeys trq\nip link\nping -c 3 gentoo.org\nlsblk -o NAME,SIZE,MODEL", "Kablosuz ağ için: iwctl station wlan0 connect SSID_ADI. Bağlanamazsanız net-setup komutunu deneyin.", "For wireless: iwctl station wlan0 connect SSID_NAME. If that fails try net-setup."),
          D.code("Bölümleme (parted, UEFI)", "Partitioning (parted, UEFI)", "parted -a optimal /dev/nvme0n1\nmklabel gpt\nunit mib\nmkpart primary fat32 1 1025\nname 1 efi\nset 1 esp on\nmkpart primary ext4 1025 -1\nname 2 root\nprint\nquit", "Bu işlem diski siler. Windows'la çift önyükleme yapacaksanız mevcut EFI bölümünü koruyup yalnızca boş alana yeni bölüm oluşturun.", "This wipes the disk. For dual-boot with Windows keep the existing EFI partition and create new partitions only in free space."),
          D.code("Dosya sistemleri ve bağlama", "Filesystems and mounting", "mkfs.fat -F 32 /dev/nvme0n1p1\nmkfs.ext4 /dev/nvme0n1p2\nmount /dev/nvme0n1p2 /mnt/gentoo\nmkdir -p /mnt/gentoo/efi\nmount /dev/nvme0n1p1 /mnt/gentoo/efi", "Kök için btrfs veya xfs de kullanabilirsiniz; GRUB kurulumunu etkilemez. Bağlama noktası olarak /efi seçtik.", "You can use btrfs or xfs for root; GRUB installation is unaffected. We use /efi as the ESP mount point."),
          D.callout("warn", "BIOS (Legacy) sistemlerde bölümleme", "Partitioning on BIOS (Legacy) systems", "BIOS'lu sistemde EFI bölümü yerine 1 MiB'lik bir BIOS boot bölümü oluşturun (parted: mkpart primary 1 3; set 1 bios_grub on) ve GRUB'u MBR'ye kurun. Bu rehberin ilerleyen adımında grub-install /dev/nvme0n1 komutunu kullanırsınız.", "On a BIOS system create a 1 MiB BIOS boot partition instead of the EFI partition (parted: mkpart primary 1 3; set 1 bios_grub on) and install GRUB to the MBR. Later in this guide use grub-install /dev/nvme0n1.")
        ]),
        D.section("stage3", "download", "2. Stage3 tarball ve Portage yapılandırması", "2. Stage3 tarball and Portage configuration", [
          D.p(
            "Stage3, Gentoo'nun derlenmiş temel sistemidir. Masaüstü için desktop profilini (ör. stage3-amd64-desktop-openrc veya systemd) veya sunucu için standart stage3 seçebilirsiniz. Aşağıdaki örnek OpenRC istemci profilini kullanır; systemd tercih ederseniz dosya adındaki openrc yerine systemd yazın.",
            "Stage3 is Gentoo's prebuilt base system. Choose the desktop profile for a workstation (e.g. stage3-amd64-desktop-openrc or systemd) or the standard stage3 for a server. The example below uses the OpenRC client profile; if you prefer systemd, replace openrc with systemd in the file name."
          ),
          D.code("Stage3 indirme ve açma", "Downloading and extracting stage3", "cd /mnt/gentoo\nlinks https://distfiles.gentoo.org/releases/amd64/autobuilds/current-stage3-amd64-desktop-openrc/\ntar xpvf stage3-*.tar.xz --xattrs-include='*.*' --numeric-owner", "links yerine wget <dosya-adı> kullanabilirsiniz. Aynı dizindeki latest-stage3-amd64-desktop-openrc.txt güncel dosya adını ve SHA-512 özetini listeler. İndirdikten sonra sha512sum -c stage3-*.tar.xz.sha512 ile doğrulayın.", "You can use wget <file name> instead of links. latest-stage3-amd64-desktop-openrc.txt in the same directory lists the current file name and SHA-512 digest. After downloading verify with sha512sum -c stage3-*.tar.xz.sha512."),
          D.code("Bağlama noktaları ve make.conf", "Mount points and make.conf", "mount --types proc /proc /mnt/gentoo/proc\nmount --rbind /sys /mnt/gentoo/sys\nmount --make-rslave /mnt/gentoo/sys\nmount --rbind /dev /mnt/gentoo/dev\nmount --make-rslave /mnt/gentoo/dev\nmount --bind /run /mnt/gentoo/run\nmount --make-slave /mnt/gentoo/run\nnano -w /mnt/gentoo/etc/portage/make.conf", "make.conf içine COMMON_FLAGS=\"-march=native -O2 -pipe\", MAKEOPTS=\"-j8\" (çekirdek sayınıza göre) ve isteğe bağlı ACCEPT_LICENSE=\"*\" satırlarını ekleyin. 2 GB RAM varsa -j değerini 2 veya 3 yapın.", "In make.conf add COMMON_FLAGS=\"-march=native -O2 -pipe\", MAKEOPTS=\"-j8\" (match your CPU threads) and optionally ACCEPT_LICENSE=\"*\" for proprietary software. With 2 GB RAM keep -j at 2 or 3."),
          D.code("chroot içine girme", "Entering the chroot", "cp --dereference /etc/resolv.conf /mnt/gentoo/etc/\nchroot /mnt/gentoo /bin/bash\nsource /etc/profile\nexport PS1=\"(chroot) ${PS1}\"", "Artık tüm komutlar kurulacak sistemin içinde çalışır. Geri dönmek için exit yazın.", "All subsequent commands run inside the target system. Type exit to leave.")
        ]),
        D.section("portage", "package", "3. Portage, profil ve sistem güncellemesi", "3. Portage, profile and system update", [
          D.code("Portage ağacını güncelleme", "Updating the Portage tree", "emerge-webrsync\nemerge --sync\neselect news read", "emerge --sync genellikle yeterlidir; ağ kısıtlıysa emerge-webrsync anlık görüntüsünü kullanın. Haberleri okumak büyük değişikliklerden önce zorunludur.", "emerge --sync is usually enough; use the emerge-webrsync snapshot on restricted networks. Reading news is mandatory before major changes."),
          D.code("Profil seçimi", "Choosing a profile", "eselect profile list\neselect profile set <numara>\nemerge --ask --verbose --update --deep --newuse @world", "Masaüstü için plasma/systemd veya plasma/openrc, GNOME için gnome profillerinden birini seçin. @world güncellemesi ilk kurulumda uzun sürebilir; sabırlı olun ve çıktıyı okuyun.", "For a desktop pick a plasma/systemd or plasma/openrc profile, for GNOME a gnome profile. The first @world update can take a long time; be patient and read the output."),
          D.code("İsteğe bağlı: CPU bayrakları ve binary paketler", "Optional: CPU flags and binary packages", "emerge --ask app-portage/cpuid2cpuflags\ncpuid2cpuflags >> /etc/portage/make.conf\nemerge --ask --getbinpkg sys-apps/ripgrep", "cpuid2cpuflags çıktısındaki CPU_FLAGS_X86 satırını make.conf dosyasına ekleyin. Gentoo ikili paket sunucusu derleme süresini kısaltır.", "Add the CPU_FLAGS_X86 line from cpuid2cpuflags output to make.conf. Gentoo's binary package host shortens compile times.")
        ]),
        D.section("cekirdek", "cpu", "4. Çekirdek, firmware ve fstab", "4. Kernel, firmware and fstab", [
          D.code("Çekirdek kurulumu", "Installing the kernel", "emerge --ask sys-kernel/gentoo-kernel-bin sys-kernel/linux-firmware", "gentoo-kernel-bin hazır çekirdek ve modülleri kurar; ilk kurulum için en hızlı yoldur. Kendi çekirdeğinizi derlemek için sys-kernel/gentoo-kernel veya genkernel --install all kullanabilirsiniz. NVIDIA gibi dış modüller için çekirdek kaynağı gerekir.", "gentoo-kernel-bin installs a prebuilt kernel and modules; it is the fastest path for a first install. To compile your own use sys-kernel/gentoo-kernel or genkernel --install all. Out-of-tree modules such as NVIDIA need kernel sources."),
          D.code("initramfs (gerekiyorsa)", "initramfs (if needed)", "emerge --ask sys-kernel/installkernel sys-kernel/dracut\ndracut --force", "Kök dosya sistemi LUKS, LVM veya ayrı btrfs alt birimlerinde ise initramfs zorunludur. installkernel paketi çekirdek kurulumunda initramfs üretimini otomatikleştirir.", "An initramfs is mandatory if root lives on LUKS, LVM or separate btrfs subvolumes. The installkernel package automates initramfs generation on kernel installs."),
          D.code("fstab oluşturma", "Creating fstab", "blkid\nnano -w /etc/fstab", "blkid çıktısındaki UUID değerlerini kullanın. Örnek satırlar: UUID=<kök-uuid> / ext4 defaults 0 1 ve UUID=<efi-uuid> /efi vfat umask=0077 0 2. Takas bölümü varsa UUID=<swap-uuid> none swap sw 0 0 ekleyin.", "Use the UUID values from blkid. Example lines: UUID=<root-uuid> / ext4 defaults 0 1 and UUID=<efi-uuid> /efi vfat umask=0077 0 2. Add UUID=<swap-uuid> none swap sw 0 0 if you have swap."),
          D.callout("tip", "Sabit disk adları değişebilir", "Disk names can change", "fstab ve önyükleyicide /dev/sda gibi adlar yerine her zaman UUID kullanın; aksi halde ikinci bir disk takıldığında sistem açılmayabilir.", "Always use UUIDs instead of names like /dev/sda in fstab and the bootloader; otherwise the system may fail to boot when another disk is attached.")
        ]),
        D.section("sistem", "key", "5. Ağ, kullanıcılar, önyükleyici ve ilk açılış", "5. Network, users, bootloader and first boot", [
          D.code("Ana makine adı ve ağ", "Hostname and network", "echo 'gentoo-pc' > /etc/hostname\nemerge --ask net-misc/networkmanager\nrc-update add NetworkManager default", "systemd profilinde rc-update yerine systemctl enable NetworkManager kullanın. Kablosuz için NetworkManager yeterlidir; alternatif olarak net-wireless/iwd kurabilirsiniz.", "On the systemd profile use systemctl enable NetworkManager instead of rc-update. NetworkManager handles wireless; alternatively install net-wireless/iwd."),
          D.code("Root parolası, kullanıcı ve sudo", "Root password, user and sudo", "passwd\nuseradd -m -G wheel,audio,video,usb,portage -s /bin/bash kullanici\npasswd kullanici\nemerge --ask app-admin/sudo\nEDITOR=nano visudo", "visudo içinde %wheel ALL=(ALL:ALL) ALL satırının başındaki # işaretini kaldırın.", "In visudo remove the # at the start of %wheel ALL=(ALL:ALL) ALL."),
          D.code("GRUB (UEFI)", "GRUB (UEFI)", "echo 'GRUB_PLATFORMS=\"efi-64\"' > /etc/portage/make.conf\necho 'sys-boot/grub:2' >> /etc/portage/package.use/grub\nemerge --ask sys-boot/grub:2\ngrub-install --target=x86_64-efi --efi-directory=/efi --bootloader-id=Gentoo\ngrub-mkconfig -o /boot/grub/grub.cfg", "Çift önyükleme için sys-boot/os-prober kurun ve /etc/default/grub içinde GRUB_DISABLE_OS_PROBER=false ayarlayın; grub-mkconfig komutunu tekrar çalıştırın.", "For dual-boot install sys-boot/os-prober and set GRUB_DISABLE_OS_PROBER=false in /etc/default/grub; rerun grub-mkconfig."),
          D.callout("info", "BIOS'ta GRUB", "GRUB on BIOS", "BIOS sistemde make.conf içinde GRUB_PLATFORMS değerini ayarlamanız gerekmez; grub-install /dev/nvme0n1 komutuyla diske kurulum yapın ve ardından grub-mkconfig -o /boot/grub/grub.cfg çalıştırın. Önyükleme bölümü için 1 MiB bios_grub bölümü oluşturmuş olmalısınız.", "On BIOS you do not need to set GRUB_PLATFORMS in make.conf; run grub-install /dev/nvme0n1 and then grub-mkconfig -o /boot/grub/grub.cfg. You must have created the 1 MiB bios_grub partition."),
          D.code("Çıkış ve yeniden başlatma", "Exit and reboot", "exit\numount -l /mnt/gentoo/dev{/shm,/pts,}\numount -R /mnt/gentoo\nreboot", "USB'yi çıkarın ve GRUB menüsünden Gentoo'yu seçin. İlk açılışta root ile oturum açıp kullanıcınızla devam edin.", "Remove the USB and choose Gentoo in GRUB. Log in as root on first boot and continue with your user.")
        ])
      ],
      drivers: {
        intro: L(
          "Gentoo'da sürücüler çekirdek modülleri ve USE bayraklarıyla yönetilir. Çekirdek değiştirdiğinizde dış modülleri @module-rebuild ile yeniden derleyin.",
          "Gentoo manages drivers as kernel modules and USE flags. After a kernel change rebuild external modules with @module-rebuild."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "echo 'x11-drivers/nvidia-drivers' >> /etc/portage/package.accept_keywords/nvidia\nemerge --ask x11-drivers/nvidia-drivers\nemerge @module-rebuild", note: L("ACCEPT_LICENSE=\"*\" veya nvidia-drivers lisansını kabul etmeniz gerekir. Yeni kartlarda açık çekirdek modülü için NVIDIA_MODULES=\"nvidia nvidia_modeset nvidia_uvm nvidia_drm\" ayarlarını ilgili sürüm notlarından doğrulayın.", "You must accept the nvidia-drivers licence (ACCEPT_LICENSE=\"*\"). For newer cards check the release notes for the open kernel module settings such as NVIDIA_MODULES.") },
          { label: L("AMD ekran kartı", "AMD graphics"), cmd: "sed -i 's/^VIDEO_CARDS=.*/VIDEO_CARDS=\"amdgpu radeonsi\"/' /etc/portage/make.conf\nemerge --ask media-libs/mesa", note: L("Sistemde VIDEO_CARDS satırı yoksa make.conf sonuna ekleyin. Vulkan için media-libs/vulkan-loader ve ilgili RADV sürücüsünü kurun.", "If VIDEO_CARDS is missing add it to make.conf. For Vulkan install media-libs/vulkan-loader and the RADV driver.") },
          { label: L("Intel ekran kartı", "Intel graphics"), cmd: "sed -i 's/^VIDEO_CARDS=.*/VIDEO_CARDS=\"intel\"/' /etc/portage/make.conf\nemerge --ask media-libs/mesa", note: L("Mikrokod için sys-firmware/intel-microcode paketini kurun (AMD'de sys-firmware/amd-ucode).", "Install sys-firmware/intel-microcode for microcode (sys-firmware/amd-ucode on AMD).") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "emerge --ask net-wireless/bluez\nrc-update add bluetooth default\nrc-service bluetooth start", note: L("systemd'de systemctl enable --now bluetooth. Arayüz için net-wireless/blueman paketini ekleyin.", "On systemd use systemctl enable --now bluetooth. Add net-wireless/blueman for the GUI.") },
          { label: L("Yazıcı", "Printing"), cmd: "emerge --ask net-print/cups\nrc-update add cupsd default", note: L("Yazıcı arayüzü için net-print/cups-pk-helper ve app-admin/system-config-printer kurabilirsiniz.", "Install net-print/cups-pk-helper and app-admin/system-config-printer for the GUI.") }
        ]
      },
      desktop: {
        intro: L(
          "Masaüstü ortamı seçtiğiniz profille birlikte gelmez; aşağıdaki paketlerle ayrıca kurulur. Kurulumdan sonra görüntü yöneticisi servisini etkinleştirin.",
          "A desktop environment is not included by your profile alone; install it with the packages below. Enable the display manager service afterwards."
        ),
        rows: [
          { label: L("KDE Plasma", "KDE Plasma"), cmd: "emerge --ask kde-plasma/plasma-meta kde-apps/kde-apps-meta x11-misc/sddm\nrc-update add display-manager default", note: L("/etc/conf.d/display-manager içinde DISPLAYMANAGER=\"sddm\" ayarlayın. systemd'de systemctl enable sddm kullanın.", "Set DISPLAYMANAGER=\"sddm\" in /etc/conf.d/display-manager. On systemd use systemctl enable sddm.") },
          { label: L("GNOME", "GNOME"), cmd: "emerge --ask gnome-base/gnome gnome-extra/gnome-apps-essential gnome-base/gdm\nrc-update add xdm default", note: L("/etc/conf.d/xdm içinde DISPLAYMANAGER=\"gdm\" ayarlayın. GNOME'un tamamı için gnome-base/gnome-light yerine gnome paketini kullanın.", "Set DISPLAYMANAGER=\"gdm\" in /etc/conf.d/xdm. The gnome package pulls the full desktop; gnome-base/gnome-light is smaller.") },
          { label: L("XFCE", "XFCE"), cmd: "emerge --ask xfce-base/xfce4-meta xfce-extra/xfce4-notifyd x11-misc/lightdm lightdm-gtk-greeter", note: L("Hafif ve hızlı bir seçenek; lightdm servisini display-manager üzerinden etkinleştirin.", "A light, fast option; enable lightdm through display-manager.") }
        ]
      },
      pkg: "emerge",
      pkgExtras: [
        { label: L("Yapılandırma birleştirme", "Merge configuration files"), cmd: "dispatch-conf", note: L("Güncellemelerden sonra ._cfg0000_ dosyalarını birleştirmek için kullanın.", "Use after updates to merge ._cfg0000_ files.") },
        { label: L("İkili paket kullanımı", "Use binary packages"), cmd: "emerge --ask --getbinpkg <paket>", note: L("Gentoo ikili sunucusu hazır paketleri indirir; lisans ve imza ayarları için belgeleri okuyun.", "Gentoo's binary host downloads prebuilt packages; read the docs for licence and key settings.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("emerge --sync ve emerge -avuDN @world komutlarını düzenli çalıştırın; haberleri okumadan güncelleme yapmayın.", "Run emerge --sync and emerge -avuDN @world regularly; do not update without reading the news."),
        L("Kurulu paketlerin lisanslarını kontrol etmek için emerge --info ve /var/db/pkg altındaki kayıtları inceleyebilirsiniz.", "Review emerge --info and records under /var/db/pkg to check installed package licences.")
      ],
      problems: [
        { title: L("Derleme çok uzun sürüyor", "Compiling takes far too long"), text: L("MAKEOPTS değerini çekirdek sayısına göre ayarlayın ve ikili paket sunucusunu kullanın (emerge --getbinpkg). Büyük paketlerde emerge çıktısındaki USE bayraklarını azaltmak süreyi kısaltır.", "Set MAKEOPTS to your CPU threads and use the binary package host (emerge --getbinpkg). Reducing USE flags shown in emerge output shortens builds for large packages.") },
        { title: L("emerge --sync başarısız", "emerge --sync fails"), text: L("Ağ ve DNS ayarlarını kontrol edin; ardından emerge-webrsync ile anlık görüntüden senkronize edin. Saat dilimi ve sistem saatinin doğru olması gerekir.", "Check network and DNS; then sync from a snapshot with emerge-webrsync. The system clock must be correct.") },
        { title: L("Sistem açılmıyor: initramfs veya modül hatası", "System does not boot: initramfs or module error"), text: L("Canlı USB'den chroot'a girip dracut --force çalıştırın veya sys-kernel/installkernel ile initramfs üretin. Gerekirse genkernel --install all ile çekirdeği ve initramfs'i yeniden kurun.", "Chroot from the live USB and run dracut --force, or generate an initramfs with sys-kernel/installkernel. If needed rebuild the kernel and initramfs with genkernel --install all.") },
        { title: L("NVIDIA modülü derlenmiyor", "NVIDIA module fails to build"), text: L("Çekirdek kaynağının (sys-kernel/gentoo-sources veya gentoo-kernel) kurulu ve /usr/src/linux bağlantısının doğru çekirdeğe işaret ettiğinden emin olun; ardından emerge @module-rebuild çalıştırın. ACCEPT_LICENSE ayarını kontrol edin.", "Make sure kernel sources (sys-kernel/gentoo-sources or gentoo-kernel) are installed and /usr/src/linux points to the kernel; then run emerge @module-rebuild. Check ACCEPT_LICENSE.") }
      ],
      docs: [
        { label: L("Gentoo El Kitabı (AMD64)", "Gentoo Handbook (AMD64)"), href: "https://wiki.gentoo.org/wiki/Handbook:AMD64", text: L("Resmî kurulum adımları ve Portage açıklamaları.", "Official installation steps and Portage explanations.") },
        { label: L("Gentoo ikili paket rehberi", "Gentoo binary package guide"), href: "https://wiki.gentoo.org/wiki/Binary_package_guide", text: L("İkili paket sunucusu yapılandırması.", "Binary package host configuration.") }
      ]
    },
    {
      id: "void",
      level: L("Orta", "Intermediate"),
      time: L("30–70 dakika", "30–70 minutes"),
      disk: L("15 GB+ (masaüstü için 25 GB+)", "15 GB+ (25 GB+ for desktop)"),
      ram: L("256 MB+ (masaüstü için 2 GB+)", "256 MB+ (2 GB+ for desktop)"),
      method: L("void-installer (TUI) veya elle XBPS chroot kurulumu", "void-installer (TUI) or manual XBPS chroot installation"),
      summary: L(
        "Void Linux'u void-installer metin arayüzüyle ya da elle xbps-install, xchroot ve GRUB adımlarıyla kurun; runit servis yönetimi, glibc/musl farkı, masaüstü ortamları ve NVIDIA sürücüleri dahil ayrıntılı rehber.",
        "Install Void Linux with the void-installer text UI or manually with xbps-install, xchroot and GRUB; a detailed guide covering runit service management, glibc/musl differences, desktop environments and NVIDIA drivers."
      ),
      secureBoot: L(
        "Void Linux imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Void Linux images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      boot: L(
        "Void önyükleme menüsünde 'Void Linux' canlı girişini seçin. Canlı ortamın root parolası voidlinux'tır.",
        "Choose the 'Void Linux' live entry in the boot menu. The live environment's root password is voidlinux."
      ),
      iso: {
        page: "https://voidlinux.org/download/",
        name: "void-live-x86_64-*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 değerleri ve varsa .sig imza dosyasıyla imajı doğrulayın. Masaüstü seçiminize göre Xfce, KDE veya temel canlı imajı indirin.",
          "Verify the image with the SHA-256 values and optional .sig signature on the download page. Download the Xfce, KDE or base live image according to your desktop choice."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("void-installer", "download", "Yol 1: void-installer (metin arayüzü)", "Route 1: void-installer (text interface)", [
          D.p(
            "Void canlı imajı açıldığında root parolası voidlinux olarak ayarlanmıştır (veya doğrudan root oturumu açıktır). Kurulumcu tam ekran bir metin arayüzüdür ve yön tuşları, Tab ve Enter ile kullanılır.",
            "The Void live image uses the root password voidlinux (or opens a root session directly). The installer is a full-screen text interface navigated with arrow keys, Tab and Enter."
          ),
          D.steps([
            ["Terminalde void-installer komutunu çalıştırın.", "Run void-installer in a terminal."],
            ["Keyboard: Türkçe Q düzenini seçin. Network: kablolu bağlantıyı seçin; Wi-Fi için arayüzü ve SSID/parolayı girin.", "Keyboard: choose the Turkish Q layout. Network: choose Ethernet or enter Wi-Fi interface, SSID and password."],
            ["Source: yerel ortam için 'Local' seçeneğini kullanın; güncel paketler isteniyorsa 'Network' seçeneğini seçin.", "Source: use 'Local' for the live medium, or 'Network' for current packages."],
            ["Disk: hedef diski seçip otomatik bölümlendirmeyi kabul edin veya manuel olarak EFI (en az 512 MB, FAT32) ve kök (ext4) bölümleri oluşturun.", "Disk: select the target disk and accept automatic partitioning, or create an EFI (at least 512 MB, FAT32) and root (ext4) partition manually."],
            ["Filesystem ve bootloader: ext4 ve GRUB seçin; UEFI sistemde ESP bölümünü doğru atadığınızdan emin olun.", "Filesystem and bootloader: choose ext4 and GRUB; on UEFI make sure the ESP is assigned correctly."],
            ["Hostname, locale, timezone (Europe/Istanbul), root password ve kullanıcı hesabını girin.", "Enter hostname, locale, timezone (Europe/Istanbul), root password and the user account."],
            ["Review ekranında seçimleri kontrol edip Install'ı başlatın; tamamlanınca reboot edin ve USB'yi çıkarın.", "Check the summary on the Review screen and start the install; reboot when done and remove the USB."]
          ]),
          D.callout("warn", "Sistem dili", "System language", "void-installer dil seçimini kurucu dili ve sistem yerel ayarı için kullanır. Türkçe için tr_TR.UTF-8 seçeneğini seçin; musl imajda locale desteği sınırlıdır ve LANG genellikle en_US.UTF-8 kalır.", "void-installer uses the language selection for the installer and system locale. Choose tr_TR.UTF-8 for Turkish; on musl images locale support is limited and LANG usually stays en_US.UTF-8.")
        ]),
        D.section("elle", "terminal", "Yol 2: Elle XBPS kurulumu", "Route 2: Manual XBPS installation", [
          D.p(
            "Elle kurulum, void-installer'ın yaptıklarını adım adım görmenizi sağlar. Bu bölüm glibc tabanlı live imaj ve UEFI sistem içindir; musl için depo adresindeki current yerine musl dizinini kullanın.",
            "A manual install shows exactly what void-installer does. This section targets the glibc live image on UEFI; for musl use the musl repository directory instead of current."
          ),
          D.code("1. Klavye, ağ ve diskler", "1. Keyboard, network and disks", "loadkeys trq\nip link\nping -c 3 repo-default.voidlinux.org\nlsblk", "Wi-Fi için wpa_supplicant veya canlı imajdaki ağ aracını kullanın; ardından dhcpcd wlan0 çalıştırın.", "For Wi-Fi use wpa_supplicant or the live image's network tool, then run dhcpcd wlan0."),
          D.code("2. Bölümleme, biçimlendirme ve bağlama", "2. Partitioning, formatting and mounting", "cfdisk /dev/nvme0n1\nmkfs.fat -F 32 /dev/nvme0n1p1\nmkfs.ext4 /dev/nvme0n1p2\nmkdir -p /mnt/boot/efi\nmount /dev/nvme0n1p2 /mnt\nmount /dev/nvme0n1p1 /mnt/boot/efi", "GPT oluşturun: 512 MB EFI System (p1) ve kalan alan Linux filesystem (p2). BIOS sistemde yalnızca kök bölümü oluşturup GRUB'u diske kurun.", "Create GPT: a 512 MB EFI System (p1) and remaining space as Linux filesystem (p2). On BIOS create only root and install GRUB to the disk."),
          D.code("3. Temel sistemi kurma", "3. Installing the base system", "mkdir -p /mnt/var/db/xbps/keys\ncp /var/db/xbps/keys/* /mnt/var/db/xbps/keys/\nxbps-install -Sy -r /mnt -R https://repo-default.voidlinux.org/current base-system\ncp /etc/resolv.conf /mnt/etc/", "base-system çekirdek, dracut, xtools ve temel araçları getirir. Ağ yoksa yerel depo kullanmak için -R adresini çıkarın.", "base-system brings the kernel, dracut, xtools and base tools. Without network omit -R to use the local repository."),
          D.code("4. chroot hazırlığı ve xchroot", "4. Preparing chroot and entering it", "mount --rbind /proc /mnt/proc\nmount --rbind /sys /mnt/sys\nmount --rbind /dev /mnt/dev\nmount --rbind /run /mnt/run\nxchroot /mnt /bin/bash", "xchroot bulunamazsa chroot /mnt /bin/bash kullanın ve /etc/resolv.conf kopyalandığından emin olun.", "If xchroot is unavailable use chroot /mnt /bin/bash and make sure /etc/resolv.conf was copied."),
          D.code("5. Temel ayarlar", "5. Base configuration", "echo 'void-pc' > /etc/hostname\nln -sf /usr/share/zoneinfo/Europe/Istanbul /etc/localtime\necho 'LANG=tr_TR.UTF-8' > /etc/locale.conf\necho 'KEYMAP=\"trq\"' >> /etc/rc.conf\npasswd\nuseradd -m -G wheel,audio,video,input,plugdev -s /bin/bash kullanici\npasswd kullanici\nxbps-install -S sudo\nEDITOR=nano visudo", "visudo içinde %wheel ALL=(ALL:ALL) ALL satırını etkinleştirin. systemd tabanlı Void sürümünde klavye için localectl set-keymap trq kullanın.", "Enable %wheel ALL=(ALL:ALL) ALL in visudo. On systemd-based Void use localectl set-keymap trq for the keyboard."),
          D.code("6. fstab, ağ ve servisler", "6. fstab, network and services", "blkid\nnano -w /etc/fstab\nxbps-install -S NetworkManager\nln -s /etc/sv/NetworkManager /var/service\nln -s /etc/sv/dbus /var/service", "fstab için UUID=<kök> / ext4 defaults 0 1 ve UUID=<efi> /boot/efi vfat umask=0077 0 0 satırlarını kullanın. runit'te servisler /var/service altına bağlantıyla etkinleşir.", "Use UUID=<root> / ext4 defaults 0 1 and UUID=<efi> /boot/efi vfat umask=0077 0 0 in fstab. On runit services are enabled by linking into /var/service."),
          D.code("7. Initramfs ve GRUB", "7. initramfs and GRUB", "xbps-reconfigure -fa\nxbps-install -S grub grub-x86_64-efi\ngrub-install --target=x86_64-efi --efi-directory=/boot/efi --bootloader-id=void\ngrub-mkconfig -o /boot/grub/grub.cfg", "BIOS için grub-x86_64-efi yerine grub-i386-pc kurun ve grub-install /dev/nvme0n1 çalıştırın. Çift önyükleme için os-prober paketini ekleyip grub-mkconfig komutunu tekrar çalıştırın.", "For BIOS install grub-i386-pc instead of grub-x86_64-efi and run grub-install /dev/nvme0n1. For dual-boot install os-prober and rerun grub-mkconfig."),
          D.code("8. Çıkış ve yeniden başlatma", "8. Exit and reboot", "exit\numount -R /mnt\nreboot", "USB'yi çıkarın; GRUB menüsünde Void Linux girişini seçin.", "Remove the USB; select Void Linux in the GRUB menu.")
        ]),
        D.section("runit", "layers", "runit servis yönetimi", "runit service management", [
          D.p(
            "Void Linux varsayılan olarak runit init sistemini kullanır. Servis tanımları /etc/sv altındadır ve etkinleştirmek için /var/service dizinine sembolik bağlantı oluşturulur.",
            "Void Linux uses the runit init system by default. Service definitions live in /etc/sv and are enabled by symlinking them into /var/service."
          ),
          D.table(["İşlem", "Komut"], ["Task", "Command"], [
            ["Servisi açma", "sudo ln -s /etc/sv/<servis> /var/service"],
            ["Servisi durdurma", "sudo touch /var/service/<servis>/down"],
            ["Başlatma / durdurma", "sudo sv up <servis> / sudo sv down <servis>"],
            ["Durum", "sudo sv status <servis>"],
            ["Tüm servisler", "ls /var/service"]
          ], [
            ["Enable a service", "sudo ln -s /etc/sv/<service> /var/service"],
            ["Disable a service", "sudo touch /var/service/<service>/down"],
            ["Start / stop", "sudo sv up <service> / sudo sv down <service>"],
            ["Status", "sudo sv status <service>"],
            ["All services", "ls /var/service"]
          ])
        ])
      ],
      drivers: {
        intro: L(
          "Void, Linux çekirdeği ve linux-firmware paketiyle gelir. Grafik ve ek donanım sürücüleri XBPS depolarından kurulur; servisler runit bağlantılarıyla etkinleştirilir.",
          "Void ships the Linux kernel and linux-firmware. Graphics and extra hardware drivers come from the XBPS repositories; services are enabled through runit symlinks."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo xbps-install -S nvidia", note: L("Kurulumdan sonra initramfs'i yenileyin: sudo xbps-reconfigure -f linux<seri>. Eski kartlar için nvidia390/nvidia470 gibi sürüm paketlerine bakın.", "Regenerate the initramfs afterwards: sudo xbps-reconfigure -f linux<series>. For older cards check versioned packages such as nvidia390/nvidia470.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo xbps-install -S mesa vulkan-loader", note: L("AMD için vulkan-radeon, Intel için mesa-vulkan-intel paketlerini ekleyin. Video hızlandırma için mesa-vaapi kurabilirsiniz.", "Add vulkan-radeon for AMD and mesa-vulkan-intel for Intel. Install mesa-vaapi for video acceleration.") },
          { label: L("Mikrokod", "Microcode"), cmd: "sudo xbps-install -S intel-ucode", note: L("AMD için amd-ucode kurun; dracut initramfs'i otomatik günceller.", "Install amd-ucode on AMD; dracut updates the initramfs automatically.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo xbps-install -S bluez blueman\nsudo ln -s /etc/sv/bluetoothd /var/service", note: L("Servis adı bluetoothd'dir. Kurulumdan sonra sv status bluetoothd ile kontrol edin.", "The service is named bluetoothd. Check it with sv status bluetoothd after enabling.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo xbps-install -S cups cups-pk-helper system-config-printer\nsudo ln -s /etc/sv/cupsd /var/service", note: L("Yazıcıları Ayarlar veya system-config-printer ile ekleyin.", "Add printers from Settings or system-config-printer.") }
        ]
      },
      desktop: {
        intro: L(
          "Void canlı imajları Xfce veya başka masaüstleriyle gelebilir; temel sistem kurduysanız masaüstünü aşağıdaki komutlarla ekleyin. Görüntü yöneticisi servisini runit bağlantısıyla etkinleştirin.",
          "Void live images may ship Xfce or another desktop; if you installed the base system add a desktop with the commands below. Enable the display manager service with a runit symlink."
        ),
        rows: [
          { label: L("XFCE", "XFCE"), cmd: "sudo xbps-install -S xfce4 xfce4-goodies lightdm lightdm-gtk-greeter\nsudo ln -s /etc/sv/lightdm /var/service", note: L("Hafif ve Void ile iyi test edilmiş seçenek.", "Lightweight and well-tested on Void.") },
          { label: L("KDE Plasma", "KDE Plasma"), cmd: "sudo xbps-install -S kde-plasma kde-applications sddm\nsudo ln -s /etc/sv/sddm /var/service", note: L("Paket adları depo sürümüne göre değişebilir; xbps-query -Rs plasma ile doğrulayın.", "Package names may vary by repository release; verify with xbps-query -Rs plasma.") },
          { label: L("GNOME", "GNOME"), cmd: "sudo xbps-install -S gnome gnome-apps gdm\nsudo ln -s /etc/sv/gdm /var/service", note: L("GNOME için elogind ve dbus servislerini etkinleştirmeyi unutmayın.", "Remember to enable the elogind and dbus services for GNOME.") },
          { label: L("Ses (PipeWire)", "Audio (PipeWire)"), cmd: "sudo xbps-install -S pipewire wireplumber alsa-pipewire", note: L("PipeWire kullanıcı oturumunda başlar; masaüstü ortamıyla birlikte gelir.", "PipeWire starts in the user session and comes with the desktop environment.") }
        ]
      },
      pkg: "xbps",
      pkgExtras: [
        { label: L("Depoları güncelleme", "Update repositories"), cmd: "sudo xbps-install -Syu", note: L("Hem depo dizinini hem sistemi günceller.", "Updates both repository indexes and the system.") },
        { label: L("Multilib / nonfree", "Multilib / nonfree"), cmd: "sudo xbps-install -S void-repo-multilib void-repo-nonfree\nsudo xbps-install -Syu", note: L("Steam, Wine ve NVIDIA paketleri için gerekebilir.", "May be required for Steam, Wine and NVIDIA packages.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo xbps-install -S flatpak", note: L("Flathub'ı eklemek için flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo.", "Add Flathub with flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "steam", "transmission"],
      post: [
        L("İlk açılıştan sonra sudo xbps-install -Syu ile sistemi güncelleyin.", "After first boot update the system with sudo xbps-install -Syu."),
        L("Etkinleştirdiğiniz servisleri ls /var/service ve sv status ile kontrol edin.", "Check enabled services with ls /var/service and sv status.")
      ],
      problems: [
        { title: L("xbps-install paket bulamıyor veya 404 veriyor", "xbps-install cannot find a package or returns 404"), text: L("Önce sudo xbps-install -Syu çalıştırın. Musl imajda glibc paketleri kurulamaz; glibc gerekiyorsa glibc imajına geçin. Multilib/nonfree paketleri için ilgili depoları etkinleştirin.", "Run sudo xbps-install -Syu first. glibc packages cannot be installed on a musl image; switch to the glibc image if needed. Enable the multilib/nonfree repositories for those packages.") },
        { title: L("Servis açılışta başlamıyor", "Service does not start at boot"), text: L("Servis dizininin /var/service içine bağlandığından emin olun: ln -s /etc/sv/<servis> /var/service. sv status <servis> ve /var/service/<servis>/down dosyası olup olmadığını kontrol edin.", "Make sure the service directory is linked into /var/service: ln -s /etc/sv/<service> /var/service. Check sv status <service> and whether /var/service/<service>/down exists.") },
        { title: L("Sistem açılmıyor: GRUB veya initramfs hatası", "System does not boot: GRUB or initramfs error"), text: L("Canlı USB'den bağlayıp chroot'a girin; xbps-reconfigure -fa ile initramfs'i yenileyin ve grub-mkconfig komutunu tekrar çalıştırın. NVIDIA kurduysanız initramfs'i mutlaka yenileyin.", "Boot the live USB, enter the chroot and run xbps-reconfigure -fa to regenerate the initramfs, then rerun grub-mkconfig. If you installed NVIDIA, always regenerate the initramfs.") }
      ],
      docs: [
        { label: L("Void Linux El Kitabı", "Void Linux Handbook"), href: "https://docs.voidlinux.org/installation/index.html", text: L("Resmî kurulum ve yapılandırma belgeleri.", "Official installation and configuration documentation.") },
        { label: L("Void Linux XBPS belgeleri", "Void Linux XBPS documentation"), href: "https://docs.voidlinux.org/xbps/index.html", text: L("Paket yönetimi ve depolar.", "Package management and repositories.") }
      ]
    },
    {
      id: "alpine",
      level: L("Orta", "Intermediate"),
      time: L("20–45 dakika", "20–45 minutes"),
      disk: L("10 GB+ (masaüstü için 20 GB+)", "10 GB+ (20 GB+ for desktop)"),
      ram: L("128 MB+ (masaüstü için 1 GB+)", "128 MB+ (1 GB+ for desktop)"),
      method: L("setup-alpine ile metin tabanlı kurulum", "Text-based installation with setup-alpine"),
      summary: L(
        "Alpine Linux'u setup-alpine ile kurun; disk modu, ağ, OpenRC servisleri, apk paket yönetimi, XFCE masaüstü, ses, Wi-Fi bellenimi ve musl uyumluluk notları dahil ayrıntılı rehber.",
        "Install Alpine Linux with setup-alpine; detailed steps cover disk mode, networking, OpenRC services, apk package management, an XFCE desktop, audio, Wi-Fi firmware and musl compatibility notes."
      ),
      secureBoot: L(
        "Alpine imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Alpine images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      boot: L(
        "Alpine önyükleme menüsünde 'alpine' girişini seçin. Canlı ortamda root kullanıcısının parolası yoktur; doğrudan oturum açılır.",
        "Choose the 'alpine' entry in the boot menu. The live environment's root account has no password; you are logged in directly."
      ),
      iso: {
        page: "https://alpinelinux.org/downloads/",
        name: "alpine-standard-*.iso",
        verify: L(
          "İmajın .asc imza dosyasını alpina anahtarlarıyla doğrulayın. Masaüstü kuracaksanız daha geniş paket seti için alpine-extended imajını tercih edebilirsiniz.",
          "Verify the image's .asc signature with Alpine keys. For a desktop install you may prefer the alpine-extended image with a wider package set."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("setup-alpine", "terminal", "1. setup-alpine ile temel kurulum", "1. Base installation with setup-alpine", [
          D.p(
            "Alpine'de otomatik bir grafik kurucu yoktur; setup-alpine betiği tüm adımları sırayla sorar. Kurulum sırasında disk silinir. Örnek hedef disk /dev/nvme0n1, arayüz eth0'dır.",
            "Alpine has no graphical installer; the setup-alpine script asks every step in order. The target disk is wiped during installation. The example target is /dev/nvme0n1 and interface eth0."
          ),
          D.steps([
            ["root olarak oturum açın ve setup-alpine komutunu çalıştırın.", "Log in as root and run setup-alpine."],
            ["Keyboard: Türkçe Q düzenini seçin; Variant sorusunda varsayılanı kabul edin.", "Keyboard: choose the Turkish Q layout; accept the default variant."],
            ["Hostname: alpine-pc gibi bir ad girin.", "Hostname: enter a name such as alpine-pc."],
            ["Network interface: kablolu için eth0 (veya enp... adı) seçin; IP'yi dhcp ile alın. Wi-Fi için wlan0 seçip SSID ve parolayı girin.", "Network interface: choose eth0 for Ethernet (or your enp... name) and obtain IP via dhcp. For Wi-Fi choose wlan0 and enter SSID and password."],
            ["Root password: güçlü bir parola belirleyin. Timezone: Europe/Istanbul. Proxy: none. NTP: chrony.", "Root password: set a strong password. Timezone: Europe/Istanbul. Proxy: none. NTP: chrony."],
            ["Mirror: resmî depo aynası seçin. SSH server: istemiyorsanız none, uzaktan yönetim için openssh.", "Mirror: choose an official mirror. SSH server: none unless you need remote access, then openssh."],
            ["Disk: nvme0n1 (veya sda) seçin. Layout: sys. Filesystem: ext4. Erase disk onayını verin.", "Disk: choose nvme0n1 (or sda). Layout: sys. Filesystem: ext4. Confirm erasing the disk."],
            ["Kurulum tamamlanınca reboot yazın ve USB'yi çıkarın.", "When installation finishes type reboot and remove the USB drive."]
          ]),
          D.callout("info", "sys, data ve lvm modları", "sys, data and lvm modes", "sys modu sistemi diske kurar ve önyükleyiciyi ekler. data modu yalnızca /var verisi tutar (canlı sistem gerekir), lvm ise LVM bölümleri oluşturur. Kalıcı ve önyüklenebilir sistem için sys modunu kullanın.", "sys installs the system to disk and adds a bootloader. data only stores /var data (requires a live system), lvm creates LVM partitions. Use sys for a persistent bootable system.")
        ]),
        D.section("masaustu-kurulumu", "monitor", "2. Masaüstü ortamı ve ses", "2. Desktop environment and audio", [
          D.p(
            "Alpine minimal bir temel sistem kurar. Masaüstü için topluluk deposundan Xorg, bir masaüstü ortamı, görüntü yöneticisi ve ses altyapısını kurmanız gerekir. Önce depoları kontrol edin: /etc/apk/repositories dosyasında main ve community satırları açık olmalıdır.",
            "Alpine installs a minimal base system. For a desktop install Xorg, a desktop environment, a display manager and audio from the community repository. First check repositories: main and community must be enabled in /etc/apk/repositories."
          ),
          D.code("Depoları güncelleme", "Updating repositories", "cat /etc/apk/repositories\napk update\napk upgrade", "community satırı yorumluysa setup-apkrepos -c komutuyla açabilir veya dosyayı düzenleyebilirsiniz.", "If the community line is commented out, enable it with setup-apkrepos -c or edit the file."),
          D.code("Xorg ve XFCE kurulumu", "Installing Xorg and XFCE", "setup-xorg-base\napk add xfce4 xfce4-terminal xfce4-panel xfce4-session lightdm lightdm-gtk-greeter dbus elogind polkit\nrc-update add dbus default\nrc-update add elogind default\nrc-update add lightdm default", "setup-xorg-base video ve giriş aygıtı sürücülerini kurar. dbus ve elogind masaüstü oturumu için gereklidir.", "setup-xorg-base installs video and input drivers. dbus and elogind are required for the desktop session."),
          D.code("Ses (PipeWire) ve ağ", "Audio (PipeWire) and network", "apk add pipewire wireplumber pipewire-pulse alsa-utils\nrc-update add networking default\nrc-service networking start", "Wi-Fi için apk add iwd ve rc-update add iwd default; nmtui için networkmanager kurulabilir.", "For Wi-Fi install iwd with apk add iwd and enable it with rc-update add iwd default; or install networkmanager for nmtui."),
          D.callout("tip", "Diğer masaüstleri", "Other desktops", "GNOME veya KDE Plasma gibi daha ağır ortamlar için apk search gnome ve apk search plasma komutlarıyla paket adlarını doğrulayıp kurun; Alpine'un musl yapısı nedeniyle bazı uygulamalar çalışmayabilir.", "For heavier desktops such as GNOME or KDE Plasma, verify package names with apk search gnome and apk search plasma; some applications may not run because Alpine uses musl.")
        ])
      ],
      drivers: {
        intro: L(
          "Alpine çekirdek ve bellenim paketlerini ayrı sunar. Donanımınıza göre firmware ve Mesa paketlerini ekleyin; gerekli paket adlarını apk search ile doğrulayabilirsiniz.",
          "Alpine splits kernel and firmware packages. Add firmware and Mesa packages for your hardware; verify exact names with apk search."
        ),
        rows: [
          { label: L("Bellenim", "Firmware"), cmd: "apk search linux-firmware\napk add linux-firmware", note: L("Paket adı sürüme göre linux-firmware-i915, linux-firmware-amdgpu, linux-firmware-rtw89 gibi parçalara ayrılmış olabilir; arama çıktısına göre kurun.", "Depending on release the firmware may be split into packages such as linux-firmware-i915, linux-firmware-amdgpu or linux-firmware-rtw89; install what the search output shows.") },
          { label: L("AMD / Intel ekran kartı", "AMD / Intel graphics"), cmd: "apk add mesa mesa-dri-gallium vulkan-radeon", note: L("Intel için vulkan-intel, video hızlandırma için mesa-va-gallium paketini ekleyin.", "Add vulkan-intel for Intel and mesa-va-gallium for video acceleration.") },
          { label: L("NVIDIA", "NVIDIA"), cmd: "apk search nvidia\napk add nvidia nvidia-uvm", note: L("NVIDIA desteği topluluk deposundadır ve her çekirdekle uyumlu olmayabilir; kurulumdan önce arama sonucunu ve Alpine wiki sayfasını kontrol edin.", "NVIDIA support lives in the community repository and may lag behind kernels; check the search result and the Alpine wiki page before installing.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "apk add bluez blueman\nrc-update add bluetooth default", note: L("Servisi başlatmak için rc-service bluetooth start.", "Start the service with rc-service bluetooth start.") },
          { label: L("Yazıcı", "Printing"), cmd: "apk add cups cups-client cups-filters\nrc-update add cupsd default", note: L("Yazıcı sürücüsü gerekebilir; üretici sürücüsü yoksa AirPrint/IPP yazıcıları deneyin.", "Printer drivers may be required; for printers without vendor drivers try AirPrint/IPP.") },
          { label: L("Mikrokod", "Microcode"), cmd: "apk add intel-ucode", note: L("AMD için amd-ucode kurun.", "Install amd-ucode on AMD.") }
        ]
      },
      desktop: {
        intro: L(
          "Masaüstü paketleri yukarıdaki 2. bölümde ayrıntılı olarak anlatılmıştır. Alternatif olarak hafif bir pencere yöneticisi (i3, sway) veya XFCE kullanabilirsiniz.",
          "Desktop packages are covered in detail in section 2 above. Alternatively use a lightweight window manager such as i3 or sway, or XFCE."
        ),
        blocks: [
          D.callout("tip", "Alpine masaüstü ipuçları", "Alpine desktop tips", "Masaüstünde uygulamaları Flatpak ile kurmak musl uyumsuzluklarını azaltır: apk add flatpak ve flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo. Türkçe klavye için Xorg'da setxkbmap tr komutunu oturum başlangıcına ekleyin.", "Installing apps as Flatpaks on the desktop reduces musl incompatibilities: apk add flatpak and flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo. For a Turkish keyboard add setxkbmap tr to your session startup.")
        ]
      },
      pkg: "apk",
      pkgExtras: [
        { label: L("Depo yapılandırması", "Repository configuration"), cmd: "setup-apkrepos", note: L("Resmî ayna seçmek veya community deposunu açmak için.", "Choose an official mirror or enable the community repository.") },
        { label: L("Flatpak", "Flatpak"), cmd: "apk add flatpak", note: L("Masaüstü uygulamaları için musl uyumluluğu sorunlarını azaltır.", "Reduces musl compatibility problems for desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "transmission", "htop"],
      post: [
        L("apk update && apk upgrade ile güncellemeleri düzenli uygulayın.", "Apply updates regularly with apk update && apk upgrade."),
        L("Kurulu servisleri rc-status ve rc-update show ile kontrol edin.", "Check installed services with rc-status and rc-update show.")
      ],
      problems: [
        { title: L("setup-alpine disk bulamıyor", "setup-alpine cannot find a disk"), text: L("lsblk ve dmesg | grep -i -E 'nvme|sda' çıktılarını kontrol edin. BIOS'ta RAID/Intel RST modu varsa AHCI'ye geçin. Disk şifreliyse önce cryptsetup ile açmanız gerekir.", "Check lsblk and dmesg | grep -i -E 'nvme|sda'. If BIOS uses RAID/Intel RST switch to AHCI. If the disk is encrypted open it with cryptsetup first.") },
        { title: L("Paket bulunamıyor", "Package not found"), text: L("community deposunun açık olduğundan emin olun (cat /etc/apk/repositories) ve apk update çalıştırın. Bazı paketler testing deposundadır; kararlı sistemde gerekmedikçe eklemeyin.", "Make sure community is enabled (cat /etc/apk/repositories) and run apk update. Some packages live in testing; avoid enabling it on a stable system unless necessary.") },
        { title: L("Wi-Fi çalışmıyor", "Wi-Fi does not work"), text: L("linux-firmware parçasını kurun, rfkill unblock wifi çalıştırın ve iwd servisini başlatın (rc-service iwd start). iwctl ile ağa bağlanın.", "Install the firmware package, run rfkill unblock wifi and start iwd (rc-service iwd start). Connect with iwctl.") }
      ],
      docs: [
        { label: L("Alpine kurulum wiki", "Alpine installation wiki"), href: "https://wiki.alpinelinux.org/wiki/Installation", text: L("Resmî kurulum ve setup-alpine açıklamaları.", "Official installation and setup-alpine explanation.") },
        { label: L("Alpine setup-alpine", "Alpine setup-alpine"), href: "https://wiki.alpinelinux.org/wiki/Setup-alpine", text: L("Kurulum betiği adımları.", "Installer script steps.") }
      ]
    },
    {
      id: "nixos",
      level: L("İleri", "Advanced"),
      time: L("45–90 dakika", "45–90 minutes"),
      disk: L("20 GB+ (masaüstü için 30 GB+)", "20 GB+ (30 GB+ for desktop)"),
      ram: L("2 GB+ (masaüstü için 4 GB+)", "2 GB+ (4 GB+ for desktop)"),
      method: L("Grafik ISO kurucusu veya elle nixos-generate-config + nixos-install", "Graphical ISO installer or manual nixos-generate-config + nixos-install"),
      summary: L(
        "NixOS'u grafik kurucuyla ya da elle kurun; configuration.nix içinde önyükleyici, ağ, kullanıcı, masaüstü, PipeWire, NVIDIA ve Flatpak ayarları, nixos-rebuild ve geri alma adımları dahil.",
        "Install NixOS with the graphical installer or manually; covers bootloader, network, users, desktop, PipeWire, NVIDIA and Flatpak in configuration.nix, plus nixos-rebuild and rollback."
      ),
      secureBoot: L(
        "NixOS kurulum imajı Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın. Kurulumdan sonra lanzaboote ile Secure Boot etkinleştirilebilir.",
        "The NixOS installation image is unsigned for Secure Boot; disable Secure Boot in BIOS/UEFI. After installation Secure Boot can be enabled with lanzaboote."
      ),
      iso: {
        page: "https://nixos.org/download/",
        name: "nixos-graphical-*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetini karşılaştırın ve .iso.sig imzasını NixOS sürüm anahtarlarıyla doğrulayın. Grafik ISO çalışmazsa minimal imajı kullanıp elle kurabilirsiniz.",
          "Compare the SHA-256 digest on the download page and verify the .iso.sig signature with NixOS release keys. If the graphical ISO fails, use the minimal image and install manually."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("grafik", "monitor", "Yol 1: Grafik kurucu ile NixOS", "Route 1: NixOS with the graphical installer", [
          D.p(
            "Grafik ISO, Calamares tabanlı bir kurucu içerir. Bu yol disk, kullanıcı ve masaüstünü tek seferde ayarlar; sonrasında /etc/nixos/configuration.nix dosyasını düzenleyerek sistemi kalıcı olarak özelleştirirsiniz.",
            "The graphical ISO includes a Calamares-based installer. It sets up disk, user and desktop in one pass; afterwards you customise the system persistently by editing /etc/nixos/configuration.nix."
          ),
          D.steps([
            ["USB'den açılışta 'NixOS Graphical ISO' girişini seçin ve masaüstü açılınca Install NixOS uygulamasını başlatın.", "Choose the NixOS Graphical ISO entry at boot and launch the Install NixOS application on the desktop."],
            ["Kurulum dilini ve klavye düzenini seçin (Türkçe Q).", "Choose installation language and keyboard layout (Turkish Q)."],
            ["Dilim ve saat dilimi ekranında Europe/Istanbul seçin.", "On the locale and timezone screen choose Europe/Istanbul."],
            ["Disk bölümlendirme ekranında diski silin veya manuel bölümleme yapın; LUKS şifreleme seçeneğini işaretleyebilirsiniz.", "On partitioning erase the disk or partition manually; you can tick LUKS encryption."],
            ["Kullanıcı hesabı, root parolası ve makine adını belirleyin.", "Set the user account, root password and hostname."],
            ["Masaüstü ortamını seçin (GNOME, KDE Plasma, Xfce veya None).", "Choose the desktop environment (GNOME, KDE Plasma, Xfce or None)."],
            ["Özeti kontrol edip kurulumu başlatın; tamamlanınca yeniden başlatın ve USB'yi çıkarın.", "Review the summary and start the installation; reboot when done and remove the USB drive."]
          ]),
          D.callout("warn", "Grafik kurucu deneysel olabilir", "The graphical installer can be experimental", "NixOS grafik kurucusu bazı sürümlerde sınırlı seçenek sunar veya hata verebilir. Sorun yaşarsanız minimal imajla aşağıdaki elle kurulum adımlarını izleyin.", "The NixOS graphical installer is limited or may fail on some releases. If you hit problems follow the manual steps below with the minimal image.")
        ]),
        D.section("elle-kurulum", "terminal", "Yol 2: Elle kurulum ve configuration.nix", "Route 2: Manual installation and configuration.nix", [
          D.p(
            "Elle kurulumda disk bölümlerini oluşturup NixOS'u bağlar, yapılandırma dosyasını düzenler ve nixos-install ile kurarsınız. Bu rehber UEFI sistem ve systemd-boot kullanır; örnek disk /dev/nvme0n1'dir.",
            "The manual route creates partitions, mounts the target, edits the configuration and installs with nixos-install. This guide uses UEFI and systemd-boot; the example disk is /dev/nvme0n1."
          ),
          D.code("1. Disk bölümleme ve bağlama", "1. Partitioning and mounting", "sudo parted /dev/nvme0n1 -- mklabel gpt\nsudo parted /dev/nvme0n1 -- mkpart ESP fat32 1MiB 1GiB\nsudo parted /dev/nvme0n1 -- set 1 esp on\nsudo parted /dev/nvme0n1 -- mkpart root ext4 1GiB 100%\nsudo mkfs.fat -F 32 -n boot /dev/nvme0n1p1\nsudo mkfs.ext4 -L nixos /dev/nvme0n1p2\nsudo mount /dev/nvme0n1p2 /mnt\nsudo mkdir -p /mnt/boot\nsudo mount /dev/nvme0n1p1 /mnt/boot", "Bu işlem diski siler. Windows'la çift önyükleme yapacaksanız mevcut EFI bölümünü kullanın ve yalnızca boş alana kök bölümü oluşturun.", "This wipes the disk. For dual-boot keep the existing EFI partition and create the root partition only in free space."),
          D.code("2. Yapılandırma iskeleti", "2. Configuration skeleton", "sudo nixos-generate-config --root /mnt\nsudo nano /mnt/etc/nixos/configuration.nix", "Bu komut hardware-configuration.nix dosyasını donanımınıza göre oluşturur. Aşağıdaki örneği kendi kullanıcı adınız ve sürümünüze göre düzenleyin.", "This generates hardware-configuration.nix for your hardware. Adapt the example below to your username and release."),
          D.code("3. Örnek configuration.nix", "3. Example configuration.nix", "{ config, pkgs, ... }:\n{\n  imports = [ ./hardware-configuration.nix ];\n  boot.loader.systemd-boot.enable = true;\n  boot.loader.efi.canTouchEfiVariables = true;\n  networking.hostName = \"nixpc\";\n  networking.networkmanager.enable = true;\n  time.timeZone = \"Europe/Istanbul\";\n  i18n.defaultLocale = \"tr_TR.UTF-8\";\n  console.keyMap = \"trq\";\n  hardware.graphics.enable = true;\n  services.xserver.enable = true;\n  services.xserver.desktopManager.plasma6.enable = true;\n  services.displayManager.sddm.enable = true;\n  services.pipewire.enable = true;\n  services.pipewire.alsa.enable = true;\n  services.pipewire.pulse.enable = true;\n  security.rtkit.enable = true;\n  services.flatpak.enable = true;\n  users.users.kullanici = {\n    isNormalUser = true;\n    extraGroups = [ \"wheel\" \"networkmanager\" ];\n    initialPassword = \"degistir\";\n  };\n  nixpkgs.config.allowUnfree = true;\n  system.stateVersion = \"25.11\";\n}", "system.stateVersion değerini kurduğunuz NixOS sürümüne göre ayarlayın (nixos-version çıktısına bakın). Xfce için plasma6 yerine xfce.enable = true; kullanın. GNOME için gnome.enable = true; ve services.displayManager.gdm.enable = true; gerekir.", "Set system.stateVersion to the NixOS release you installed (see nixos-version). For Xfce use xfce.enable = true; instead of plasma6. For GNOME set gnome.enable = true; and services.displayManager.gdm.enable = true;."),
          D.code("4. Kurulumu başlatma", "4. Starting the installation", "sudo nixos-install\nreboot", "nixos-install root parolası ister ve sonunda yeniden başlatmanızı söyler. Kurulum sırasında ağ bağlantısı gerekir.", "nixos-install asks for a root password and prompts you to reboot. Network access is required during installation."),
          D.callout("info", "Sistemi değiştirmek", "Changing the system", "İlk açılıştan sonra tüm değişiklikleri /etc/nixos/configuration.nix dosyasında yapıp sudo nixos-rebuild switch komutunu çalıştırın. Hatalı bir değişiklik sistemi bozarsa önyükleme menüsünden önceki nesli seçebilir veya sudo nixos-rebuild switch --rollback kullanabilirsiniz.", "After first boot make all changes in /etc/nixos/configuration.nix and run sudo nixos-rebuild switch. If a change breaks the system choose an earlier generation in the boot menu or use sudo nixos-rebuild switch --rollback.")
        ])
      ],
      drivers: {
        intro: L(
          "NixOS'ta sürücüler configuration.nix içinde açılır. Değişiklikten sonra sudo nixos-rebuild switch çalıştırın. Özgür olmayan bellenim ve sürücüler için nixpkgs.config.allowUnfree = true gerekir.",
          "On NixOS drivers are enabled in configuration.nix. Run sudo nixos-rebuild switch after changes. Non-free firmware and drivers require nixpkgs.config.allowUnfree = true."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "services.xserver.videoDrivers = [ \"nvidia\" ];\nhardware.nvidia.open = true;", note: L("RTX 20 ve üzeri kartlarda open çekirdek modülü önerilir; eski kartlarda hardware.nvidia.open = false yapın. Değişiklikten sonra yeniden oluşturun.", "The open kernel module is recommended for RTX 20 and newer; set hardware.nvidia.open = false on older cards. Rebuild after the change.") },
          { label: L("Bellenim", "Firmware"), cmd: "hardware.enableAllFirmware = true;", note: L("Bazı bellenim paketleri unfree lisanslıdır; allowUnfree ayarını açın.", "Some firmware packages are unfree; enable allowUnfree.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "hardware.bluetooth.enable = true;\nhardware.bluetooth.powerOnBoot = true;", note: L("Kurulumdan sonra bluetoothctl veya GNOME/KDE arayüzünü kullanın.", "After rebuilding use bluetoothctl or the GNOME/KDE interface.") },
          { label: L("Yazıcı", "Printing"), cmd: "services.printing.enable = true;", note: L("Sürücüsüz yazıcılar otomatik algılanır; ek sürücüler için services.printing.drivers listesine paket ekleyin.", "Driverless printers are detected automatically; add packages to services.printing.drivers for extra drivers.") },
          { label: L("Dizüstü güç yönetimi", "Laptop power management"), cmd: "services.thermald.enable = true;\nservices.tlp.enable = true;", note: L("Intel işlemciler için thermald; TLP pil ömrünü iyileştirir.", "thermald for Intel CPUs; TLP improves battery life.") }
        ]
      },
      desktop: {
        intro: L(
          "Masaüstü ortamı configuration.nix içinde açılır. Aşağıdaki satırlardan yalnızca birini seçin; services.xserver.enable = true; satırı hepsi için gereklidir.",
          "Desktop environments are enabled in configuration.nix. Choose only one of the blocks below; services.xserver.enable = true; is required for all."
        ),
        rows: [
          { label: L("KDE Plasma 6", "KDE Plasma 6"), cmd: "services.xserver.enable = true;\nservices.xserver.desktopManager.plasma6.enable = true;\nservices.displayManager.sddm.enable = true;", note: L("Wayland oturumu varsayılandır.", "The Wayland session is the default.") },
          { label: L("GNOME", "GNOME"), cmd: "services.xserver.enable = true;\nservices.xserver.desktopManager.gnome.enable = true;\nservices.displayManager.gdm.enable = true;", note: L("GNOME için ek paketleri environment.systemPackages listesine ekleyebilirsiniz.", "Add extra GNOME applications to environment.systemPackages.") },
          { label: L("Xfce", "Xfce"), cmd: "services.xserver.enable = true;\nservices.xserver.desktopManager.xfce.enable = true;\nservices.displayManager.lightdm.enable = true;", note: L("Hafif sistemler için uygundur.", "Suitable for lighter systems.") },
          { label: L("Niri / Hyprland gibi Wayland bileşimleri", "Wayland compositors such as Niri or Hyprland"), cmd: "programs.hyprland.enable = true;", note: L("Ekran yöneticisi gerekmez; oturumu .wayland-sessions veya greetd ile başlatın.", "No display manager is needed; start the session from .wayland-sessions or greetd.") }
        ]
      },
      pkg: "nix",
      pkgExtras: [
        { label: L("Flakes", "Flakes"), cmd: "nix.settings.experimental-features = [ \"nix-command\" \"flakes\" ];", note: L("Flake kullanacaksanız configuration.nix içine ekleyip yeniden oluşturun.", "Add to configuration.nix and rebuild if you use flakes.") },
        { label: L("Kanal güncelleme", "Channel update"), cmd: "sudo nix-channel --update", note: L("Kanal tabanlı kurulumda nixos-rebuild --upgrade komutundan önce çalıştırın.", "Run before nixos-rebuild --upgrade on channel-based installs.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "steam", "obs-studio"],
      post: [
        L("configuration.nix içindeki system.stateVersion değerini değiştirmeyin; kurulum sürümüyle kalmalıdır.", "Do not change system.stateVersion in configuration.nix; it should stay at the installed release."),
        L("Eski nesilleri temizlemek için sudo nix-collect-garbage -d çalıştırabilirsiniz.", "You can clean old generations with sudo nix-collect-garbage -d.")
      ],
      problems: [
        { title: L("nixos-rebuild sonrası oturum açılmıyor", "Cannot log in after nixos-rebuild"), text: L("Önyükleme menüsünden önceki NixOS neslini seçin veya TTY'de sudo nixos-rebuild switch --rollback çalıştırın. Hatalı ayarı configuration.nix içinden düzeltin.", "Choose the previous NixOS generation in the boot menu, or run sudo nixos-rebuild switch --rollback from a TTY. Fix the faulty setting in configuration.nix.") },
        { title: L("unfree paket hatası", "Unfree package error"), text: L("configuration.nix içine nixpkgs.config.allowUnfree = true; ekleyin. Kurumsal/ticari lisanslar için allowUnfreePredicate ile seçim yapabilirsiniz.", "Add nixpkgs.config.allowUnfree = true; to configuration.nix. For corporate licences use allowUnfreePredicate.") },
        { title: L("Sistem önyüklenmiyor", "System does not boot"), text: L("Canlı ISO'dan chroot benzeri ortama girip (nixos-enter --root /mnt) önyükleyici ayarını kontrol edin. systemd-boot için boot.loader.systemd-boot.enable = true; ve ESP'nin /boot'a bağlı olması gerekir.", "Boot the live ISO, enter the target with nixos-enter --root /mnt and check the bootloader settings. systemd-boot needs boot.loader.systemd-boot.enable = true; and the ESP mounted at /boot.") }
      ],
      docs: [
        { label: L("NixOS El Kitabı", "NixOS Manual"), href: "https://nixos.org/manual/nixos/stable/", text: L("Kurulum, yapılandırma ve seçenekler.", "Installation, configuration and options.") },
        { label: L("NixOS seçenek araması", "NixOS option search"), href: "https://search.nixos.org/options", text: L("Tüm configuration.nix seçenekleri.", "Every configuration.nix option.") }
      ]
    },
    {
      id: "guix-system",
      level: L("İleri", "Advanced"),
      time: L("45–90 dakika", "45–90 minutes"),
      disk: L("20 GB+ (masaüstü için 30 GB+)", "20 GB+ (30 GB+ for desktop)"),
      ram: L("2 GB+ (masaüstü için 4 GB+)", "2 GB+ (4 GB+ for desktop)"),
      method: L("Guix System grafik kurucu veya guix system init", "Guix System graphical installer or guix system init"),
      summary: L(
        "Guix System'i grafik kurucuyla ya da /etc/config.scm yazarak kurun; işletim sistemi tanımı, GNOME/Xfce servisleri, özgür olmayan bellenim kanalı, guix pull ve reconfigure ile sistem yönetimi dahil.",
        "Install Guix System with the graphical installer or by writing /etc/config.scm; covers the operating-system declaration, GNOME/Xfce services, the non-free firmware channel, and system management with guix pull and reconfigure."
      ),
      secureBoot: L(
        "Guix System imajı Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "The Guix System image is unsigned for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://guix.gnu.org/download/",
        name: "guix-system-install-*-x86_64-linux.iso",
        verify: L(
          "İndirme sayfasındaki .iso.sig imzasını guix.gnu.org sürüm anahtarlarıyla doğrulayın: gpg --verify guix-system-install-*.iso.sig. Kurucu arayüzü İngilizce, Fransızca ve Almanca dillerini destekler.",
          "Verify the .iso.sig signature on the download page with the guix.gnu.org release key: gpg --verify guix-system-install-*.iso.sig. The installer interface supports English, French and German."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("grafik", "monitor", "Yol 1: Grafik kurucu", "Route 1: Graphical installer", [
          D.p(
            "Guix System kurulum imajı, menü tabanlı bir grafik kurucu içerir. Kurucu; dil, klavye, ağ, disk bölümleme, kullanıcı, masaüstü ve ek servisleri sorar ve sonunda /etc/config.scm dosyasını oluşturur.",
            "The Guix System installation image includes a menu-driven graphical installer. It asks for language, keyboard, network, disk partitioning, user, desktop and extra services, then generates /etc/config.scm."
          ),
          D.steps([
            ["USB'den açılışta kurulum imajını seçin ve dil ekranında English seçeneğini kullanın.", "Boot the installation image from USB and choose English on the language screen."],
            ["Klavye düzeninde Türkçe Q seçeneğini belirleyin.", "Select Turkish Q on the keyboard layout screen."],
            ["Ağ bağlantınızı seçin; Wi-Fi için ağ adı ve parolayı girin.", "Select your network; for Wi-Fi enter SSID and password."],
            ["Bölümlendirme ekranında rehberli bölümlendirmeyi kabul edin veya manuel düzenleyin; şifreleme için LUKS seçeneğini işaretleyin.", "Accept guided partitioning or partition manually; tick LUKS encryption if required."],
            ["Kullanıcı hesabı ve parolayı girin; root için ayrı parola belirleyin.", "Enter the user account and password; set a separate root password."],
            ["Masaüstü ortamı olarak GNOME veya Xfce seçin; ek servisleri (SSH, Cups gibi) ihtiyacınıza göre işaretleyin.", "Choose GNOME or Xfce as the desktop; tick extra services such as SSH or Cups as needed."],
            ["Özeti onaylayıp kurulumu başlatın; tamamlanınca yeniden başlatın ve USB'yi çıkarın.", "Confirm the summary and start the installation; reboot when finished and remove the USB drive."]
          ]),
          D.callout("info", "Türkçe arayüz", "Turkish interface", "Grafik kurucuda Türkçe arayüz olmayabilir; English ile devam edip kurulumdan sonra config.scm içinde locale ve keyboard-layout ayarlarını Türkçe yapabilirsiniz.", "The graphical installer may not offer Turkish; continue in English and set Turkish locale and keyboard-layout in config.scm afterwards.")
        ]),
        D.section("elle-kurulum", "terminal", "Yol 2: Elle kurulum ve config.scm", "Route 2: Manual installation and config.scm", [
          D.p(
            "Elle kurulumda disk bölümlerini bağlar, örnek bir işletim sistemi tanımı yazar ve guix system init ile sistemi kurarsınız. Aşağıdaki örnek UEFI sistemde GNOME masaüstü kurar; dosya sistemi etiketlerini blkid çıktınıza göre değiştirin.",
            "The manual route mounts partitions, writes an operating-system declaration and installs with guix system init. The example below installs GNOME on UEFI; adjust filesystem labels to your blkid output."
          ),
          D.code("1. Disk bölümleme ve bağlama", "1. Partitioning and mounting", "parted -a optimal /dev/nvme0n1\nmklabel gpt\nunit mib\nmkpart primary fat32 1 1025\nset 1 esp on\nmkpart primary ext4 1025 -1\nprint\nquit\nmkfs.fat -F 32 -n EFI /dev/nvme0n1p1\nmkfs.ext4 -L guix /dev/nvme0n1p2\nmount /dev/nvme0n1p2 /mnt\nmkdir -p /mnt/boot/efi\nmount /dev/nvme0n1p1 /mnt/boot/efi", "Bu işlem diski siler. Kurulum imajında root olarak çalışın; gerekirse sudo kullanın.", "This wipes the disk. Work as root on the installation image, or use sudo."),
          D.code("2. Örnek /mnt/etc/config.scm", "2. Example /mnt/etc/config.scm", "mkdir -p /mnt/etc\nnano /mnt/etc/config.scm", "Dosya içeriği için aşağıdaki şablonu kullanın; UUID veya etiketleri kendi diskinize göre düzeltin.", "Use the template below as the file content and adjust UUIDs or labels to your disk."),
          D.code("3. config.scm şablonu", "3. config.scm template", "(use-modules (gnu)\n             (gnu system nss)\n             (gnu services desktop)\n             (gnu packages certs)\n             (gnu packages gnome))\n\n(operating-system\n  (host-name \"guixpc\")\n  (timezone \"Europe/Istanbul\")\n  (locale \"tr_TR.utf8\")\n  (keyboard-layout (keyboard-layout \"tr\" \"q\"))\n  (bootloader (bootloader-configuration\n                (bootloader grub-efi-bootloader)\n                (targets '(\"/boot/efi\"))\n                (keyboard-layout keyboard-layout)))\n  (file-systems (cons* (file-system\n                         (mount-point \"/\")\n                         (device (file-system-label \"guix\"))\n                         (type \"ext4\"))\n                       (file-system\n                         (mount-point \"/boot/efi\")\n                         (device (file-system-label \"EFI\"))\n                         (type \"vfat\"))\n                       %base-file-systems))\n  (users (cons* (user-account\n                  (name \"kullanici\")\n                  (group \"users\")\n                  (supplementary-groups '(\"wheel\" \"netdev\" \"audio\" \"video\")))\n                %base-user-accounts))\n  (packages (append (map specification->package\n                         '(\"nss-certs\" \"firefox\" \"libreoffice\"))\n                    %base-packages))\n  (services (append (list (service gnome-desktop-service-type))\n                    %desktop-services)))", "Bu şablon GNOME masaüstü, ağ yöneticisi ve ses servislerini içeren %desktop-services tabanını kullanır. Xfce için (service xfce-desktop-service-type) ekleyin. Hata alırsanız guix system --help ve resmî örnek config dosyalarına bakın.", "This template uses the %desktop-services base including GNOME, NetworkManager and audio. For Xfce add (service xfce-desktop-service-type). If it errors check guix system --help and the official example configs."),
          D.code("4. Kurulum", "4. Installation", "guix system init /mnt/etc/config.scm /mnt\nreboot", "İşlem paketleri indirip derleyebilir; ilk kurulum 20–60 dakika sürebilir. Bitince USB'yi çıkarıp GRUB menüsünden Guix System'i seçin.", "The command downloads and may build packages; a first install can take 20–60 minutes. Afterwards remove the USB and select Guix System in GRUB."),
          D.callout("warn", "Özgür yazılım politikası", "Free software policy", "Guix System yalnızca özgür yazılım içerir. Wi-Fi, NVIDIA veya yazıcı gibi özgür olmayan donanımlar için nongnu kanalını eklemeniz gerekir; aşağıdaki sürücü bölümüne bakın.", "Guix System contains free software only. Non-free hardware such as Wi-Fi, NVIDIA or printers requires the nongnu channel; see the driver section below.")
        ])
      ],
      drivers: {
        intro: L(
          "Guix System yalnızca özgür yazılım ve linux-libre çekirdeği kullanır. Birçok Wi-Fi kartı ve NVIDIA için özgür olmayan bellenim gerekir; bu durumda nongnu kanalını etkinleştirip firmware paketlerini ekleyin.",
          "Guix System uses free software only with the linux-libre kernel. Many Wi-Fi cards and NVIDIA need non-free firmware; enable the nongnu channel and add firmware packages in that case."
        ),
        rows: [
          { label: L("nongnu kanalı", "nongnu channel"), cmd: "guix archive --authorize < /etc/guix/signing-key.pub", note: L("Resmî nongnu kanalını ~/.config/guix/channels.scm dosyasına ekleyin: (channel (name 'nongnu) (url \"https://git.savannah.nongnu.org/git/guix.git\") (branch \"nongnu\")). Ardından guix pull çalıştırın.", "Add the official nongnu channel to ~/.config/guix/channels.scm: (channel (name 'nongnu) (url \"https://git.savannah.nongnu.org/git/guix.git\") (branch \"nongnu\")), then run guix pull.") },
          { label: L("Wi-Fi bellenimi", "Wi-Fi firmware"), cmd: "(firmware (list (specification->package \"linux-firmware\")))", note: L("nongnu kanalındaki linux-firmware paketini operating-system kaydındaki firmware alanına ekleyip yeniden yapılandırın.", "Add the linux-firmware package from nongnu to the firmware field of the operating-system record and reconfigure.") },
          { label: L("NVIDIA", "NVIDIA"), cmd: "guix install nvda", note: L("Özgür olmayan NVIDIA sürücüsü için nongnu kanalından nvda paketine bakın; Wayland/X11 uyumluluğu sürüme göre değişir.", "Look at the nvda package in the nongnu channel for the non-free NVIDIA driver; Wayland/X11 support varies by release.") },
          { label: L("Yazıcı", "Printing"), cmd: "(service cups-service-type)", note: L("Yazıcı sürücüsü gerekiyorsa cups-service-type içindeki extensions listesine ekleyin.", "If printer drivers are needed add them to the extensions list of cups-service-type.") }
        ]
      },
      desktop: {
        intro: L(
          "Masaüstü ortamı config.scm içindeki services alanında açılır. %desktop-services tabanı görüntü yöneticisi ve ağ servislerini sağlar; masaüstü servisini ayrıca eklemeniz yeterlidir.",
          "Desktop environments are enabled in the services field of config.scm. The %desktop-services base provides the display manager and network services; add the desktop service itself."
        ),
        rows: [
          { label: L("GNOME", "GNOME"), cmd: "(service gnome-desktop-service-type)", note: L("Örnek config.scm içinde hazır gelir.", "Already included in the example config.scm.") },
          { label: L("Xfce", "Xfce"), cmd: "(service xfce-desktop-service-type)", note: L("GNOME servisiyle birlikte kullanmayın; yalnızca birini seçin.", "Do not combine with the GNOME service; choose one.") },
          { label: L("Değişikliği uygulama", "Applying changes"), cmd: "guix pull\nsudo guix system reconfigure /etc/config.scm", note: L("Yeni paketler ve servisler bu komutla etkinleşir. Önceki nesle dönmek için sudo guix system roll-back.", "New packages and services activate with this command. Revert with sudo guix system roll-back.") }
        ]
      },
      pkg: "guix",
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "transmission", "htop"],
      post: [
        L("guix pull ve sudo guix system reconfigure /etc/config.scm komutlarını düzenli çalıştırın.", "Run guix pull and sudo guix system reconfigure /etc/config.scm regularly."),
        L("Özgür olmayan donanım için nongnu kanalını güncellemeyi unutmayın.", "Remember to update the nongnu channel for non-free hardware.")
      ],
      problems: [
        { title: L("Kurucu ağ bulamıyor", "Installer cannot find a network"), text: L("Özgür olmayan Wi-Fi bellenimi gerekebilir; kablolu Ethernet ile kurulum yapıp nongnu kanalından bellenimi ekleyin. Kurulum sonrası aynı adımı config.scm firmware alanına uygulayın.", "Non-free Wi-Fi firmware may be required; install over Ethernet and add the firmware from the nongnu channel afterwards. Apply the same step to the firmware field in config.scm.") },
        { title: L("guix system reconfigure hata veriyor", "guix system reconfigure fails"), text: L("Hata mesajındaki paket veya servis adını düzeltin. Önceki çalışan yapılandırmaya dönmek için sudo guix system roll-back çalıştırın. Otomatik olarak oluşturulan /etc/config.scm yedeklerine bakabilirsiniz.", "Fix the package or service name in the error. Return to the previous working configuration with sudo guix system roll-back. Check the automatically saved /etc/config.scm backups.") },
        { title: L("Sistem açılmıyor", "System does not boot"), text: L("GRUB menüsünde önceki sistem neslini seçin. Canlı imajdan /mnt'ye bağlanıp guix system init komutunu yeniden çalıştırmak da seçenektir. Önyükleyici hedefinin /boot/efi olduğundan emin olun.", "Choose the previous system generation in GRUB. You can also boot the live image, mount the target and rerun guix system init. Make sure the bootloader target is /boot/efi.") }
      ],
      docs: [
        { label: L("Guix System El Kitabı", "Guix System Manual"), href: "https://guix.gnu.org/manual/en/html_node/Installation.html", text: L("Kurulum ve yapılandırma belgeleri.", "Installation and configuration documentation.") },
        { label: L("Guix Cookbook", "Guix Cookbook"), href: "https://guix.gnu.org/cookbook/en/html_node/", text: L("Örnek yapılandırmalar ve tarifler.", "Example configurations and recipes.") }
      ]
    },
    {
      id: "slackware",
      level: L("İleri", "Advanced"),
      time: L("40–90 dakika", "40–90 minutes"),
      disk: L("15 GB+ (tam kurulum için 30 GB+)", "15 GB+ (30 GB+ for full installation)"),
      ram: L("512 MB+ (masaüstü için 2 GB+)", "512 MB+ (2 GB+ for desktop)"),
      method: L("setup komutuyla metin tabanlı kurulum", "Text-based installation with the setup command"),
      summary: L(
        "Slackware Linux'u setup betiğiyle kurun; bölümleme, paket serileri, ELILO/LILO önyükleyici, ağ yapılandırması, xwmconfig ile masaüstü seçimi, slackpkg güncellemeleri ve NVIDIA sürücü notları.",
        "Install Slackware Linux with the setup script; covers partitioning, package series, ELILO/LILO bootloader, network configuration, desktop selection with xwmconfig, slackpkg updates and NVIDIA notes."
      ),
      secureBoot: L(
        "Slackware imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Slackware images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      boot: L(
        "Önyükleme menüsünde kurulum medyasını seçin; açılış isteminde Enter'a basıp root olarak oturum açın (parola yoktur).",
        "Choose the installation medium at boot, press Enter at the boot prompt and log in as root (no password)."
      ),
      iso: {
        page: "https://www.slackware.com/getslack/",
        name: "slackware64-*-install-dvd.iso",
        verify: L(
          "İndirme sayfasındaki MD5/SHA değerleri ve .asc imza dosyasıyla imajı doğrulayın. DVD imajı tüm paket serilerini içerdiği için tam kurulum için önerilir.",
          "Verify the image with the MD5/SHA values and .asc signature on the download page. The DVD image contains all package series and is recommended for a full installation."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("setup", "terminal", "1. setup ile temel kurulum", "1. Base installation with setup", [
          D.p(
            "Slackware'de grafik kurucu yoktur; root olarak oturum açtıktan sonra setup komutu menü tabanlı bir sihirbaz başlatır. Kurulum sırasında hedef disk silinir. Örnek disk /dev/nvme0n1'dir.",
            "Slackware has no graphical installer; after logging in as root the setup command starts a menu-driven wizard. The target disk is wiped. The example disk is /dev/nvme0n1."
          ),
          D.steps([
            ["root olarak oturum açtıktan sonra setup komutunu çalıştırın.", "Run setup after logging in as root."],
            ["KEYMAP: klavye düzeni listesinden Türkçe Q (trq) seçeneğini seçin.", "KEYMAP: choose Turkish Q (trq) from the keymap list."],
            ["ADDSWAP: takas bölümü oluşturduysanız seçin; yoksa none seçeneğini kullanın.", "ADDSWAP: select your swap partition if you created one, otherwise choose none."],
            ["TARGET: kök bölümünü seçin (ör. /dev/nvme0n1p2) ve biçimlendirme için ext4 seçin. UEFI sistemde EFI bölümünü (FAT32) ayrıca oluşturmuş olmalısınız.", "TARGET: choose the root partition (e.g. /dev/nvme0n1p2) and format it ext4. On UEFI you should already have a FAT32 EFI partition."],
            ["SOURCE: kurulum kaynağı olarak DVD/USB medyanızı seçin.", "SOURCE: choose your DVD/USB installation media."],
            ["SELECT: FULL installation seçeneğini işaretleyin (KDE, Xfce, geliştirme araçları ve belgeler dahil). Sunucu için A, AP, D, N ve L serileri yeterlidir.", "SELECT: choose FULL installation (includes KDE, Xfce, development tools and docs). For a server A, AP, D, N and L series are enough."],
            ["INSTALL: seçilen paketlerin kurulmasını onaylayın ve bitmesini bekleyin.", "INSTALL: confirm package installation and wait for it to finish."],
            ["CONFIGURE: ağ (netconfig), root parolası, saat dilimi ve servisleri yapılandırın.", "CONFIGURE: set up network (netconfig), root password, timezone and services."],
            ["EXIT setup ve ardından önyükleyici kurulumu için ELILO (UEFI) veya LILO (BIOS) seçeneğini çalıştırın.", "EXIT setup, then run ELILO (UEFI) or LILO (BIOS) for the bootloader."]
          ]),
          D.code("Kullanıcı, güncelleme ve masaüstü", "User, updates and desktop", "adduser kullanici\nusermod -aG wheel,audio,video,plugdev,scanner,cdrom kullanici\nnano /etc/slackpkg/mirrors\nslackpkg update\nslackpkg install-new\nslackpkg upgrade-all\nxwmconfig\nsed -i 's/^id:3:initdefault:/id:4:initdefault:/' /etc/inittab", "/etc/slackpkg/mirrors içindeki size en yakın aynanın başındaki # işaretini kaldırın. xwmconfig ile KDE Plasma veya Xfce seçin; böylece açılış grafik oturuma (runlevel 4) geçer.", "Uncomment the nearest mirror in /etc/slackpkg/mirrors. Use xwmconfig to choose KDE Plasma or Xfce; runlevel 4 in /etc/inittab then starts the graphical login."),
          D.callout("warn", "Önyükleyici: ELILO ve LILO", "Bootloader: ELILO and LILO", "UEFI sistemlerde ELILO kurun ve EFI bölümünü (/boot/efi) doğru seçin. BIOS sistemlerde LILO'yu MBR'ye kurun. Kurulumdan sonra önyükleyiciyi değiştirmek için canlı medyadan chroot yapıp eliloconfig veya liloconfig komutlarını çalıştırabilirsiniz.", "On UEFI install ELILO and select the right EFI partition (/boot/efi). On BIOS install LILO to the MBR. To change the bootloader later chroot from the live media and run eliloconfig or liloconfig.")
        ])
      ],
      drivers: {
        intro: L(
          "Slackware çekirdek ve bellenim paketlerini varsayılan kurulumda getirir. Ekran kartı, ses ve yazıcı sürücüleri çoğunlukla elle yapılandırılır; servisler /etc/rc.d altındaki betiklerle yönetilir.",
          "Slackware includes the kernel and firmware packages by default. Graphics, audio and printer drivers usually need manual configuration; services are managed by scripts under /etc/rc.d."
        ),
        rows: [
          { label: L("Ses (ALSA)", "Audio (ALSA)"), cmd: "alsaconf\nalamixer sset Master unmute\nalsactl store", note: L("alsaconf kartınızı algılar; alsamixer ile ses seviyesini açıp alsactl store ile kaydedin. KDE/Xfce ses denetimini de kullanabilirsiniz.", "alsaconf detects your card; unmute in alsamixer and save with alsactl store. You can also use the KDE/Xfce volume control.") },
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo sh NVIDIA-Linux-x86_64-*.run", note: L("NVIDIA'nın resmî .run dosyasını veya slackbuilds.org'daki nvidia-driver betiğini kullanın. Kurulumdan önce nouveau sürücüsünü /etc/modprobe.d/blacklist-nouveau.conf içine blacklist nouveau satırıyla engelleyin ve initramfs'i yenileyin (mkinitrd -F).", "Use NVIDIA's official .run file or the nvidia-driver script from slackbuilds.org. Blacklist nouveau in /etc/modprobe.d/blacklist-nouveau.conf and regenerate initramfs (mkinitrd -F) before installing.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo slackpkg install mesa", note: L("Mesa sürücüleri tam kurulumda gelir; eksikse slackpkg ile kurun ve glxinfo -B ile doğrulayın.", "Mesa drivers are included in a full install; install them with slackpkg if missing and verify with glxinfo -B.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo sh -c 'chmod +x /etc/rc.d/rc.cups && /etc/rc.d/rc.cups start'", note: L("Yazıcı eklemek için KDE/Xfce yazıcı ayarlarını veya http://localhost:631 arayüzünü kullanın.", "Add printers through KDE/Xfce printer settings or http://localhost:631.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo sh -c 'chmod +x /etc/rc.d/rc.bluetooth && /etc/rc.d/rc.bluetooth start'", note: L("bluez paketi tam kurulumda gelir; kulaklık eşleştirmek için bluetoothctl kullanın.", "The bluez package is included in a full install; use bluetoothctl to pair devices.") }
        ]
      },
      desktop: {
        intro: L(
          "Slackware tam kurulumda KDE Plasma ve Xfce masaüstlerini birlikte getirir. Varsayılan masaüstünü xwmconfig ile seçer, grafik oturumu /etc/inittab içindeki initdefault değerini 4 yaparak açarsınız.",
          "A full Slackware installation includes both KDE Plasma and Xfce. Choose the default desktop with xwmconfig and start the graphical session by setting initdefault to 4 in /etc/inittab."
        ),
        rows: [
          { label: L("Masaüstü seçimi", "Desktop selection"), cmd: "xwmconfig", note: L("KDE Plasma, Xfce veya başka bir oturum türünü seçin. Seçim kullanıcı bazlıdır; her kullanıcı ayrı çalıştırabilir.", "Choose KDE Plasma, Xfce or another session. The choice is per user; each user can pick a different desktop.") },
          { label: L("Grafik açılış", "Graphical login"), cmd: "sed -i 's/^id:3:initdefault:/id:4:initdefault:/' /etc/inittab\nreboot", note: L("Grafik oturum istemiyorsanız runlevel 3'te kalıp startx komutunu elle çalıştırabilirsiniz.", "If you do not want a graphical login stay at runlevel 3 and run startx manually.") }
        ]
      },
      pkg: "slackpkg",
      pkgExtras: [
        { label: L("Ayna seçimi", "Mirror selection"), cmd: "nano /etc/slackpkg/mirrors", note: L("Size en yakın resmî aynanın başındaki # işaretini kaldırın.", "Uncomment the nearest official mirror.") },
        { label: L("Topluluk paketleri (SBo)", "Community packages (SBo)"), cmd: "sudo sbopkg -r", note: L("sbopkg slackbuilds.org deposunu okur; önce sbopkg paketini kurmanız gerekir.", "sbopkg reads the slackbuilds.org repository; install the sbopkg package first.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("İlk açılıştan sonra slackpkg update, install-new ve upgrade-all komutlarını çalıştırın.", "After first boot run slackpkg update, install-new and upgrade-all."),
        L("Yapılandırma dosyalarını pkgtool > Setup veya elle düzenleyin; .new uzantılı dosyaları birleştirin.", "Edit configuration files with pkgtool > Setup or manually; merge .new files.")
      ],
      problems: [
        { title: L("Önyükleyici ELILO/LILO hata veriyor", "ELILO/LILO bootloader fails"), text: L("Canlı medyadan başlayıp sistemi bağlayın (chroot /mnt /bin/bash), eliloconfig veya liloconfig komutlarını yeniden çalıştırın. UEFI'de EFI bölümünün FAT32 ve doğru cihaz olduğundan emin olun.", "Boot the live media, mount the system (chroot /mnt /bin/bash) and rerun eliloconfig or liloconfig. On UEFI confirm the EFI partition is FAT32 and the correct device.") },
        { title: L("Grafik arayüz açılmıyor", "Graphical interface does not start"), text: L("root olarak xwmconfig ile masaüstünü yeniden seçin ve startx çalıştırın; hata için /var/log/Xorg.0.log dosyasını okuyun. NVIDIA kartlarda sürücünün kurulu ve nouveau'nun engellenmiş olduğundan emin olun.", "As root reselect the desktop with xwmconfig and run startx; read /var/log/Xorg.0.log for errors. On NVIDIA make sure the driver is installed and nouveau is blacklisted.") },
        { title: L("Ağ veya internet yok", "No network or internet"), text: L("netconfig komutunu tekrar çalıştırın; kablosuz için /etc/rc.d/rc.inet1.conf dosyasını veya canlı medyadaki iwconfig/wpa_supplicant araçlarını kullanın. /etc/resolv.conf içinde geçerli bir DNS sunucusu olduğundan emin olun.", "Rerun netconfig; for wireless edit /etc/rc.d/rc.inet1.conf or use iwconfig/wpa_supplicant. Make sure /etc/resolv.conf points to a valid DNS server.") }
      ],
      docs: [
        { label: L("Slackware kurulum belgeleri", "Slackware installation documentation"), href: "https://docs.slackware.com/slackware:install", text: L("Resmî kurulum rehberi.", "Official installation guide.") },
        { label: L("Slackware ana sayfa", "Slackware homepage"), href: "https://www.slackware.com/", text: L("Sürümler, aynalar ve duyurular.", "Releases, mirrors and announcements.") }
      ]
    },
    {
      id: "chimera-linux",
      level: L("İleri", "Advanced"),
      time: L("40–90 dakika", "40–90 minutes"),
      disk: L("15 GB+ (masaüstü için 25 GB+)", "15 GB+ (25 GB+ for desktop)"),
      ram: L("512 MB+ (masaüstü için 2 GB+)", "512 MB+ (2 GB+ for desktop)"),
      method: L("Manuel kurulum: chimera-bootstrap ve chimera-chroot", "Manual installation: chimera-bootstrap and chimera-chroot"),
      summary: L(
        "Chimera Linux'u canlı imajdan chimera-bootstrap, chimera-chroot, apk, initramfs ve GRUB adımlarıyla kurun; bölümleme, kullanıcı, dinit servisleri, masaüstü ve sürücüler dahil ayrıntılı rehber.",
        "Install Chimera Linux from the live image with chimera-bootstrap, chimera-chroot, apk, initramfs and GRUB; detailed steps cover partitioning, users, dinit services, desktop and drivers."
      ),
      secureBoot: L(
        "Chimera imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Chimera images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      boot: L(
        "Canlı imajda root parolası chimera'dır; su - komutuyla root olun. Kurulum komutları root olarak çalıştırılır.",
        "The live image's root password is chimera; use su - to become root. Installation commands run as root."
      ),
      iso: {
        page: "https://chimera-linux.org/download/",
        name: "chimera-linux-x86_64-*.iso",
        verify: L(
          "Medya paketindeki sha256sums.txt dosyasıyla indirdiğiniz imajın SHA-256 özetini karşılaştırın: sha256sum -c sha256sums.txt. Masaüstü istiyorsanız GNOME, KDE veya Xfce canlı imajını seçin.",
          "Compare the image digest with sha256sums.txt in the media bundle: sha256sum -c sha256sums.txt. Choose the GNOME, KDE or Xfce live image if you want a desktop."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("kurulum", "hard-drive", "Kurulum: bootstrap, chroot ve GRUB", "Installation: bootstrap, chroot and GRUB", [
          D.p(
            "Chimera Linux Alpine'in apk paket yöneticisini ve dinit init sistemini kullanan bağımsız bir dağıtımdır. Canlı imajda grafik kurucu yerine komut satırı araçları bulunur: chimera-bootstrap hedef sistemi hazırlar, chimera-chroot ise chroot ortamına girip ağ ve sözde dosya sistemlerini ayarlar.",
            "Chimera Linux is an independent distribution using Alpine's apk package manager and the dinit init system. The live image provides command-line tools instead of a graphical installer: chimera-bootstrap prepares the target and chimera-chroot enters a chroot with networking and pseudo-filesystems configured."
          ),
          D.code("1. Root olma, ağ ve diskler", "1. Becoming root, network and disks", "su -\nip link\nping -c 3 chimera-linux.org\nlsblk", "Canlı masaüstünde NetworkManager varsa nmcli device wifi connect SSID password PAROLA kullanabilirsiniz. Root parolası chimera'dır.", "If the live desktop has NetworkManager use nmcli device wifi connect SSID password PASSWORD. The root password is chimera."),
          D.code("2. Bölümleme, biçimlendirme ve bağlama", "2. Partitioning, formatting and mounting", "cfdisk /dev/nvme0n1\nmkfs.vfat -F 32 /dev/nvme0n1p1\nmkfs.ext4 /dev/nvme0n1p2\nmkdir -p /media/root\nmount /dev/nvme0n1p2 /media/root\nmkdir -p /media/root/boot/efi\nmount /dev/nvme0n1p1 /media/root/boot/efi\nchmod 755 /media/root", "GPT oluşturun: en az 512 MB EFI System (p1) ve kalan alan Linux filesystem (p2). BIOS sistemde yalnızca kök bölümü oluşturup GRUB'u diske kurun.", "Create GPT: at least 512 MB EFI System (p1) and remaining space as Linux filesystem (p2). On BIOS create only root and install GRUB to the disk."),
          D.code("3. Sistemi kopyalama veya ağdan kurma", "3. Copying the system or installing from network", "chimera-bootstrap -l /media/root\nchimera-chroot /media/root", "Canlı imajdan yerel kurulum -l ile masaüstü dosyalarıyla birlikte kopyalanır. Ağ kurulumu için -l olmadan chimera-bootstrap /media/root çalıştırın; ardından temel paketleri ve masaüstünü apk ile ekleyin.", "Local installation with -l copies the live desktop files. For a network install run chimera-bootstrap /media/root without -l, then add base packages and desktop with apk."),
          D.code("4. chroot içinde güncelleme, çekirdek ve mikrokod", "4. Update, kernel and microcode inside chroot", "apk update\napk upgrade --available\napk add chimera-repo-contrib\napk update\napk add linux-stable ucode-intel\napk add base-full", "Ağ kurulumu yaptıysanız linux-stable ve base-full paketlerini eklemeniz gerekir. AMD işlemci için ucode-intel yerine ucode-amd kurun. Yerel kurulumda çekirdek zaten gelebilir; yine de güncel olduğundan emin olun.", "After a network install you must add linux-stable and base-full. Use ucode-amd instead of ucode-intel on AMD. A local install includes a kernel already; confirm it is current."),
          D.code("5. fstab, kullanıcı ve parolalar", "5. fstab, users and passwords", "genfstab -U /media/root > /media/root/etc/fstab\npasswd root\nuseradd -m -G wheel -s /bin/sh kullanici\npasswd kullanici\napk add doas\nprintf 'permit persist :wheel\\n' > /etc/doas.conf", "genfstab bulunamazsa /etc/fstab dosyasını blkid UUID değerleriyle elle oluşturun. doas.conf izinlerini chmod 600 /etc/doas.conf ile koruyun.", "If genfstab is unavailable create /etc/fstab manually with blkid UUIDs. Protect doas.conf permissions with chmod 600 /etc/doas.conf."),
          D.code("6. Ağ servisi (dinit)", "6. Network service (dinit)", "apk add networkmanager\ndinitctl --offline enable NetworkManager", "Chimera dinit kullanır: systemctl yoktur. Ağ için NetworkManager paketini kurup servisini dinitctl enable NetworkManager ile etkinleştirin (chroot içinde --offline bayrağıyla).", "Chimera uses dinit: there is no systemctl. Install networkmanager and enable it with dinitctl enable NetworkManager (with --offline inside the chroot)."),
          D.code("7. Initramfs ve GRUB", "7. initramfs and GRUB", "update-initramfs -c -k all\napk add grub-x86_64-efi\ngrub-install --efi-directory=/boot/efi --bootloader-id=Chimera\nupdate-grub", "BIOS sistemde grub-x86_64-efi yerine grub-i386-pc kurun ve grub-install /dev/nvme0n1 çalıştırın. update-grub komutu grub-mkconfig -o /boot/grub/grub.cfg eşdeğeridir.", "On BIOS install grub-i386-pc instead of grub-x86_64-efi and run grub-install /dev/nvme0n1. update-grub is equivalent to grub-mkconfig -o /boot/grub/grub.cfg."),
          D.code("8. Çıkış ve ilk açılış", "8. Exit and first boot", "exit\numount -R /media/root\nreboot", "USB'yi çıkarın ve GRUB menüsünden Chimera Linux'u seçin. Ağ servisi açılmazsa dinitctl enable NetworkManager komutunu tekrar çalıştırın.", "Remove the USB and choose Chimera Linux in GRUB. If networking does not start, run dinitctl enable NetworkManager again.")
        ])
      ],
      drivers: {
        intro: L(
          "Chimera apk depolarını kullanır; paket adları Alpine'e benzer ancak her paket aynı değildir. Donanımınız için paket ararken apk search kullanın ve çekirdek modüllerini lsmod ile kontrol edin.",
          "Chimera uses apk repositories; package names resemble Alpine but are not identical. Use apk search for your hardware and check kernel modules with lsmod."
        ),
        rows: [
          { label: L("Bellenim", "Firmware"), cmd: "apk search firmware\napk add linux-firmware", note: L("Paket adı farklıysa arama çıktısındaki uygun firmware paketini kurun.", "If the package name differs install the matching firmware package from the search output.") },
          { label: L("AMD / Intel ekran kartı", "AMD / Intel graphics"), cmd: "apk add mesa\napk add mesa-vulkan-radeon", note: L("Intel için mesa-vulkan-intel paketini deneyin.", "Try mesa-vulkan-intel for Intel.") },
          { label: L("NVIDIA", "NVIDIA"), cmd: "apk search nvidia", note: L("NVIDIA desteği depo durumuna göre sınırlıdır; sürücü yoksa açık kaynak nouveau ile açmayı deneyin veya resmî paketleri bekleyin.", "NVIDIA support depends on repository status; without a driver try the open-source nouveau or wait for official packages.") },
          { label: L("Wi-Fi ve Bluetooth", "Wi-Fi and Bluetooth"), cmd: "apk add networkmanager bluez", note: L("NetworkManager servisini dinitctl enable NetworkManager ile etkinleştirin; Bluetooth için dinitctl enable bluetooth deneyin.", "Enable NetworkManager with dinitctl enable NetworkManager; for Bluetooth try dinitctl enable bluetooth.") }
        ]
      },
      desktop: {
        intro: L(
          "Yerel kurulumda canlı imajdaki masaüstü (GNOME, KDE veya Xfce) sisteme kopyalanır. Ağ kurulumu yaptıysanız masaüstü paket grubunu apk ile eklemeniz gerekir; görüntü yöneticisi servisini dinitctl enable <servis> ile etkinleştirin.",
          "A local install copies the live image's desktop (GNOME, KDE or Xfce). After a network install add the desktop package group with apk; enable the display manager with dinitctl enable <service>."
        ),
        blocks: [
          D.callout("tip", "Servis yönetimi", "Service management", "Chimera'da systemctl yoktur; servisler dinitctl start/stop/enable komutlarıyla yönetilir. Chroot içinde servis etkinleştirirken --offline bayrağını kullanın ve ilk açılıştan sonra dinitctl list ile durumu doğrulayın.", "Chimera has no systemctl; services are managed with dinitctl start/stop/enable. Use --offline when enabling inside the chroot and verify with dinitctl list after first boot.")
        ]
      },
      pkg: "apk",
      pkgExtras: [
        { label: L("Güncelleme", "Update"), cmd: "sudo apk update && sudo apk upgrade --available", note: L("Chimera'da apk 3 kullanılır; --available bayrağı yükseltmeleri etkinleştirir.", "Chimera uses apk 3; --available enables upgrades.") },
        { label: L("Katkı deposu", "Contrib repository"), cmd: "sudo apk add chimera-repo-contrib", note: L("Daha fazla paket için contrib deposunu ekleyin.", "Add the contrib repository for more packages.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "transmission", "htop"],
      post: [
        L("İlk açılışta dinitctl list ile servislerin durumunu kontrol edin.", "Check service status with dinitctl list on first boot."),
        L("apk update && apk upgrade --available komutlarını düzenli çalıştırın.", "Run apk update && apk upgrade --available regularly.")
      ],
      problems: [
        { title: L("chimera-bootstrap ağ hatası veriyor", "chimera-bootstrap fails with a network error"), text: L("Canlı ortamda ping ile bağlantıyı doğrulayın; ağ yoksa -l ile yerel kurulum yapın. Ağ kurulumunda ayna/release bilgisini --release ve --mirror bayraklarıyla belirtebilirsiniz.", "Verify connectivity with ping in the live environment; without network perform a local install with -l. For network installs specify release/mirror with --release and --mirror.") },
        { title: L("GRUB çekirdeği bulamıyor", "GRUB cannot find the kernel"), text: L("chroot içinde linux-stable paketinin kurulu olduğundan emin olun ve update-initramfs -c -k all komutunu çalıştırın. /boot/efi bağlantısını ve update-grub çıktısını kontrol edin.", "Ensure linux-stable is installed in the chroot and run update-initramfs -c -k all. Check the /boot/efi mount and update-grub output.") },
        { title: L("Servis başlamıyor", "Service does not start"), text: L("Servis adını dinitctl list çıktısından doğrulayın. Chroot içinde etkinleştirme çalışmadıysa ilk açılıştan sonra dinitctl enable <servis> komutunu çalıştırın.", "Verify the service name in dinitctl list. If enabling failed inside the chroot run dinitctl enable <service> after first boot.") }
      ],
      docs: [
        { label: L("Chimera Linux kurulum belgeleri", "Chimera Linux installation documentation"), href: "https://chimera-linux.org/docs/installation", text: L("Resmî medya hazırlama, bootstrap ve önyükleme adımları.", "Official media preparation, bootstrap and boot steps.") },
        { label: L("Chimera Linux apk belgeleri", "Chimera Linux apk documentation"), href: "https://chimera-linux.org/docs/apk", text: L("Paket yönetimi ve depolar.", "Package management and repositories.") }
      ]
    },
    {
      id: "bedrock-linux",
      level: L("İleri", "Advanced"),
      time: L("40–90 dakika", "40–90 minutes"),
      disk: L("15 GB+ (taban dağıtıma göre)", "15 GB+ (depends on base distribution)"),
      ram: L("512 MB+ (masaüstü için 2 GB+)", "512 MB+ (2 GB+ for desktop)"),
      method: L("Geleneksel bir dağıtım kurup Bedrock hijack betiğini çalıştırma", "Install a traditional distribution then run the Bedrock hijack script"),
      summary: L(
        "Bedrock Linux'i iki aşamada kurun: önce Debian, Arch veya Void gibi geleneksel bir dağıtım kurun, ardından resmî --hijack betiğiyle sistemi Bedrock'a dönüştürün ve brl fetch ile Arch, Debian, Void gibi katmanları ekleyin.",
        "Install Bedrock Linux in two stages: first install a traditional distribution such as Debian, Arch or Void, then convert the system to Bedrock with the official --hijack script and add strata such as Arch, Debian and Void using brl fetch."
      ),
      secureBoot: L(
        "Bedrock doğrudan önyüklenmez; taban dağıtımın önyükleyicisi kullanılır. Taban dağıtım kurulurken Secure Boot'u kapatın.",
        "Bedrock does not boot directly; the base distribution's bootloader is used. Disable Secure Boot while installing the base distribution."
      ),
      iso: {
        page: "https://bedrocklinux.org/download.html",
        name: "bedrock-linux-0.7-x86_64.sh",
        verify: L(
          "Betiği yalnızca bedrocklinux-userland 0.7 releases sayfasından indirin ve çalıştırmadan önce içeriğini okuyun. Resmî releases sayfasındaki sağlama toplamlarıyla karşılaştırın.",
          "Download the script only from the bedrocklinux-userland 0.7 releases page and read it before running. Compare it with the checksums on the official releases page."
        )
      },
      skipUsb: true,
      installer: {
        kind: "none"
      },
      sections: [
        D.section("taban", "hard-drive", "1. Taban dağıtımı kurun", "1. Install the base distribution", [
          D.p(
            "Bedrock Linux'in kendi ISO'su yoktur; kurulu bir geleneksel dağıtımı ele geçirerek (hijack) onun yerine geçer. Bu yüzden önce sade, yeni bir Debian, Arch veya Void kurulumu yapın. Dosya sistemi genişletilmiş öznitelikleri desteklemelidir; ext4, btrfs ve xfs uygundur.",
            "Bedrock Linux has no ISO of its own; it takes over (hijacks) an existing traditional distribution. Start with a clean, fresh install of Debian, Arch or Void. The filesystem must support extended attributes; ext4, btrfs and xfs are suitable."
          ),
          D.checklist([
            ["Kurulumu yeni ve temiz yapın; hijack işlemi geri alınamaz, önemli verilerinizi yedekleyin.", "Start from a clean, fresh installation; hijack is not reversible, so back up important data."],
            ["Ağ bağlantısı, kullanıcı hesabı ve güncellemeler çalışır durumda olsun.", "Network access, the user account and updates are working."],
            ["Masaüstü istiyorsanız taban dağıtımda bir masaüstü ve görüntü yöneticisi kurun.", "If you want a desktop, install a desktop environment and display manager in the base distribution."],
            ["Taban dağıtımın önyükleyicisi (GRUB) çalışsın; Bedrock aynı önyükleyiciyi kullanır.", "The base distribution's bootloader (GRUB) works; Bedrock uses the same bootloader."]
          ]),
          D.callout("warn", "Hijack geri alınamaz", "Hijack is not reversible", "Resmî belgeler hijack işleminin geri alınmasının amaçlanmadığını belirtir. Önce yedek alın ve mümkünse boş bir disk veya sanal makinede deneyin.", "Official documentation states hijack is not intended to be reversible. Back up first and try on an empty disk or virtual machine if possible."),
          D.links("Taban dağıtım için sitedeki kurulum rehberleri", "Installation guides on this site for the base distribution", [
            { label: L("Debian kurulum rehberi", "Debian installation guide"), text: L("Kararlı ve sade taban; genişletilmiş öznitelik desteğiyle ext4 kurun.", "A stable, plain base; install ext4 with extended attribute support."), page: "distroinstall", id: "debian" },
            { label: L("Arch Linux kurulum rehberi", "Arch Linux installation guide"), text: L("Güncel paketler ve systemd tabanı.", "Current packages and a systemd base."), page: "distroinstall", id: "arch" },
            { label: L("Void Linux kurulum rehberi", "Void Linux installation guide"), text: L("runit ve XBPS tabanı; hafif bir başlangıç.", "A runit and XBPS base; a lightweight start."), page: "distroinstall", id: "void" }
          ])
        ]),
        D.section("hijack", "terminal", "2. Bedrock'a dönüştürme (hijack)", "2. Converting to Bedrock (hijack)", [
          D.code("Betiği indirme ve çalıştırma", "Downloading and running the script", "curl -LO https://raw.githubusercontent.com/bedrocklinux/bedrocklinux-userland/0.7/releases/bedrock-linux-0.7.29-x86_64.sh\nless bedrock-linux-0.7.29-x86_64.sh\nsudo sh bedrock-linux-0.7.29-x86_64.sh --hijack", "Sürüm numarası zamanla değişebilir; releases sayfasındaki güncel dosya adını kullanın. Betiği root olarak çalıştırın ve soruları okuyun.", "The version number changes over time; use the current file name from the releases page. Run the script as root and read the prompts."),
          D.steps([
            ["Betik mevcut dağıtımı Bedrock'a dönüştürür ve eski kurulumu ilk katman (stratum) olarak korur.", "The script converts the current distribution to Bedrock and keeps the previous install as the first stratum."],
            ["İşlem tamamlanınca yeniden başlatın.", "Reboot when the script completes."],
            ["Önyükleme menüsünde yeni Bedrock girişini seçin; sistem açıldığında terminalde brl komutunun çalıştığını doğrulayın.", "Choose the new Bedrock entry in the boot menu; once booted verify that the brl command works."]
          ]),
          D.callout("info", "Hijack ne yapar?", "What does hijack do?", "Bedrock taban dağıtımın dosyalarını kendi yapısına taşır ve eski kurulumu bir katman olarak tutar. Böylece önceki dağıtımın paket yöneticisi hâlâ kullanılabilir; sistemin init'i ve çekirdeği başlangıçta bu katmandan gelir.", "Bedrock moves the base distribution's files into its own layout and keeps the old install as a stratum. The previous package manager remains usable; the system init and kernel initially come from that stratum.")
        ]),
        D.section("strata", "layers", "3. Diğer dağıtımları katman olarak ekleme", "3. Adding other distributions as strata", [
          D.code("Katman listesi ve ekleme", "Listing and fetching strata", "brl fetch --list\nsudo brl fetch arch debian void\nbrl list", "brl fetch komutu ilgili dağıtımın dosyalarını indirir ve kendi paket yöneticisini kullanılabilir hale getirir. Ağ hatası olursa --release ve --mirror bayraklarıyla sürüm ve ayna belirtin.", "brl fetch downloads the distribution's files and makes its package manager available. On network errors specify a release and mirror with --release and --mirror."),
          D.code("Katmanda komut çalıştırma", "Running commands in a stratum", "sudo strat debian apt update\nsudo strat arch pacman -Syu\nsudo brl remove void", "Bir komutu belirli bir katmanın araçlarıyla çalıştırmak için strat <katman> <komut> kullanın. Paketlerin hangi katmandan geldiğini brl which <komut> ile görebilirsiniz.", "Use strat <stratum> <command> to run a command with a specific stratum's tools. Check where a command comes from with brl which <command>.")
        ])
      ],
      drivers: {
        intro: L(
          "Sürücüler ve çekirdek, sistemin init'ini ve çekirdeğini sağlayan katmandan gelir. Ekran kartı veya Wi-Fi sürücüsünü, o pakete sahip bir katmanda kurup sistem genelinde kullanılabilir hale getirebilirsiniz.",
          "Drivers and the kernel come from the stratum that provides the system init and kernel. You can install a graphics or Wi-Fi driver in a stratum that packages it and make it available system-wide."
        ),
        rows: [
          { label: L("Hangi katman?", "Which stratum?"), cmd: "brl which <komut>\nbrl list", note: L("Bir komutun hangi katmandan geldiğini görmek için brl which kullanın.", "Use brl which to see which stratum provides a command.") },
          { label: L("Arch katmanında NVIDIA", "NVIDIA in the Arch stratum"), cmd: "sudo brl fetch arch\nsudo strat arch pacman -Syu\nsudo strat arch pacman -S nvidia-open-dkms nvidia-utils linux-headers", note: L("Çekirdek Arch katmanından gelmiyorsa modül uyumsuzluğu olabilir; çekirdek ve modülleri aynı katmanda tutun.", "If the kernel does not come from the Arch stratum the module may mismatch; keep kernel and modules in the same stratum.") },
          { label: L("Debian katmanında bellenim", "Firmware in the Debian stratum"), cmd: "sudo strat debian apt update\nsudo strat debian apt install firmware-linux", note: L("firmware-linux Debian'ın non-free deposundadır; /etc/apt/sources.list içinde non-free etkin olmalıdır.", "firmware-linux lives in Debian's non-free repository; enable non-free in /etc/apt/sources.list.") }
        ]
      },
      desktop: {
        intro: L(
          "Masaüstü ortamını tek bir katmanda kurmak en temiz yoldur. Taban dağıtımınızda zaten bir masaüstü varsa değiştirmeniz gerekmez; yeni masaüstü için ilgili katmanda paketleri kurup görüntü yöneticisi servisini init katmanında etkinleştirin.",
          "Installing a desktop environment inside one stratum is cleanest. If your base distribution already has a desktop you can keep it; for a new desktop install packages in the relevant stratum and enable the display manager in the init stratum."
        ),
        blocks: [
          D.callout("tip", "Komut çakışmaları", "Command conflicts", "Birden fazla katmanda aynı komut varsa brl which ve strat komutlarıyla hangisini kullanacağınızı kontrol edin. Sistem genelinde bir komutu tercih etmek için resmî belgelerdeki katman önceliği ayarlarına bakın.", "When several strata provide the same command use brl which and strat to decide which one to call. To prefer a command system-wide see the stratum priority settings in the official documentation.")
        ]
      },
      pkg: "bedrock",
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "distrobox", "htop"],
      post: [
        L("brl fetch ile eklediğiniz katmanları brl list ile kontrol edin ve kullanmadıklarınızı kaldırın.", "Check strata added with brl fetch using brl list and remove unused ones."),
        L("Bedrock daha geniş bir saldırı yüzeyi sunar; güvenlik güncellemelerini her katmanda ayrı ayrı uygulayın.", "Bedrock has a larger attack surface; apply security updates separately in every stratum.")
      ],
      problems: [
        { title: L("brl fetch indirme hatası veriyor", "brl fetch fails to download"), text: L("Ağ ve DNS bağlantınızı kontrol edin. --release ve --mirror bayraklarıyla sürüm ve ayna belirtin; brl fetch --help çıktısını inceleyin. Bazı dağıtımlar için release adları güncellenmiş olabilir.", "Check network and DNS. Specify release and mirror with --release and --mirror; inspect brl fetch --help. Release names for some distributions may have changed.") },
        { title: L("Sistem açılmıyor", "System does not boot"), text: L("Hijack sonrası önyükleyici menüsünde yeni Bedrock girişini seçtiğinizden emin olun. Açılmazsa taban dağıtımın canlı medyasından önyükleyiciyi onarın; hijack işlemi geri alınamaz, yedekten dönmeniz gerekebilir.", "After hijack make sure you choose the new Bedrock entry in the boot menu. If it fails repair the bootloader from the base distribution's live media; hijack is not reversible and you may need to restore a backup.") },
        { title: L("Katmandaki paket yöneticisi çalışmıyor", "Package manager in a stratum fails"), text: L("Komutu strat <katman> ile çalıştırdığınızdan emin olun ve o katmanın deposunu güncelleyin. Bazı katmanların init veya servis gerektiren işlemleri için ilgili init katmanını kullanın.", "Make sure you run the command through strat <stratum> and update that stratum's repositories. For operations that need init or services use the relevant init stratum.") }
      ],
      docs: [
        { label: L("Bedrock kurulum talimatları", "Bedrock installation instructions"), href: "https://bedrocklinux.org/0.7/installation-instructions.html", text: L("Resmî hijack adımları.", "Official hijack steps.") },
        { label: L("Bedrock SSS", "Bedrock FAQ"), href: "https://bedrocklinux.org/faq.html", text: L("Hijack ve katmanlar hakkında sık sorulan sorular.", "Frequently asked questions about hijack and strata.") }
      ]
    },
    {
      id: "opensuse-leap",
      level: L("Kolay", "Easy"),
      time: L("30–45 dakika", "30–45 minutes"),
      disk: L("30 GB+ (Btrfs snapshot için 40 GB+)", "30 GB+ (40 GB+ for Btrfs snapshots)"),
      ram: L("4 GB+", "4 GB+"),
      method: L("Agama (Leap 16+) veya YaST (Leap 15.x) grafik kurucu", "Agama (Leap 16+) or YaST (Leap 15.x) graphical installer"),
      summary: L(
        "openSUSE Leap'i kurun; Agama ve YaST kurucu adımları, Btrfs snapshot ve rollback, zypper güncellemeleri, Packman codec'leri, NVIDIA sürücüleri ve KDE/GNOME seçimi dahil.",
        "Install openSUSE Leap; covers Agama and YaST installer steps, Btrfs snapshots and rollback, zypper updates, Packman codecs, NVIDIA drivers and KDE/GNOME choice."
      ),
      secureBoot: L(
        "openSUSE imajları Microsoft UEFI CA ve SUSE anahtarlarıyla imzalanmıştır; çoğu UEFI sistemde Secure Boot açıkken kurulabilir.",
        "openSUSE images are signed with the Microsoft UEFI CA and SUSE keys; they install on most UEFI systems with Secure Boot enabled."
      ),
      iso: {
        page: "https://get.opensuse.org/leap/",
        name: "openSUSE-Leap-*-DVD-x86_64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özeti ve .sha256 dosyasıyla imajı doğrulayın. Kurumsal kullanım için resmî indirme sayfasındaki imzalı imajları tercih edin.",
          "Verify the image against the SHA-256 digest and .sha256 file on the download page. For organisational use prefer the signed images on the official download page."
        )
      },
      installer: {
        kind: "agama",
        intro: L(
          "Leap 16 ve sonrası Agama tabanlı yeni kurucuyu kullanır; Leap 15.x sürümlerinde klasik YaST ekranları görülür. Her iki kurucuda da dil, masaüstü, bölümlendirme, kullanıcı ve ağ adımları benzerdir.",
          "Leap 16 and later use the new Agama-based installer; Leap 15.x editions show the classic YaST screens. Both cover language, desktop, partitioning, user and network in a similar order."
        ),
        extra: [
          L("Ürün seçiminde KDE Plasma veya GNOME masaüstünü işaretleyin.", "Tick KDE Plasma or GNOME on the product selection screen."),
          L("Bölümlendirmede önerilen Btrfs + snapshot yapısını kabul edin; Windows'la çift önyükleme yapacaksanız mevcut EFI bölümünü koruyun.", "Accept the proposed Btrfs + snapshot layout; for dual-boot with Windows keep the existing EFI partition."),
          L("Kurulum sırasında çevrimiçi depolarla güncellemeleri indirmeyi seçebilirsiniz.", "You can choose to download updates from online repositories during installation.")
        ],
        blocks: [
          D.callout("warn", "Leap 15.x'te YaST görürseniz", "If you see YaST on Leap 15.x", "YaST sırası: dil ve lisans onayı, ağ ve çevrimiçi depolar, masaüstü seçimi (KDE Plasma veya GNOME), bölümlendirme (önerilen yapı veya Uzman bölümlendirici), saat dilimi, kullanıcı ve root parolası, kurulum özeti. Adımlar Agama ile aynı hedeflere hizmet eder.", "YaST order: language and licence, network and online repositories, desktop selection (KDE Plasma or GNOME), partitioning (proposed layout or Expert Partitioner), timezone, user and root password, installation summary. The steps serve the same goals as Agama."),
          D.code("Kurulum sonrası ilk güncelleme", "First update after installation", "sudo zypper refresh\nsudo zypper update", "Leap'te küçük sürüm güncellemeleri zypper update ile yapılır. Yeni bir Leap sürümüne geçiş için resmî yükseltme kılavuzunu izleyin.", "On Leap apply maintenance updates with zypper update. For a new Leap release follow the official upgrade guide."),
          D.code("Snapshot durumu", "Snapshot status", "sudo snapper list\nsudo snapper rollback", "snapper rollback komutu yalnızca salt okunur bir snapshot'tan başlatılan sistemde çalışır. GRUB menüsündeki snapshot girişlerini kullanarak geri dönebilirsiniz.", "snapper rollback only works when booted from a read-only snapshot. Use the snapshot entries in the GRUB menu to roll back.")
        ]
      },
      drivers: {
        intro: L(
          "openSUSE Leap donanım sürücülerini çekirdek ve kernel-firmware paketleriyle getirir. NVIDIA, codec ve yazıcı gibi ek bileşenler resmî depolardan veya Packman'dan kurulur.",
          "openSUSE Leap includes hardware drivers through the kernel and kernel-firmware packages. Extra components such as NVIDIA, codecs and printers come from official repositories or Packman."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo zypper addrepo --refresh https://download.nvidia.com/opensuse/leap/16.0 nvidia\nsudo zypper install nvidia-video-G06", note: L("Leap 15.6 kullanıyorsanız URL'deki 16.0 yerine 15.6 yazın. Kurulumdan sonra yeniden başlatın.", "On Leap 15.6 replace 16.0 in the URL with 15.6. Reboot after installation.") },
          { label: L("Paket sürücüleri", "Package drivers"), cmd: "sudo zypper install kernel-firmware-all", note: L("Wi-Fi ve Bluetooth bellenimlerinin çoğu bu pakettedir.", "Most Wi-Fi and Bluetooth firmware is in this package.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo zypper install bluez blueman\nsudo systemctl enable --now bluetooth", note: L("Kulaklık ve oyun kumandaları için blueman arayüzünü kullanın.", "Use the blueman interface for headsets and controllers.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo zypper install cups cups-filters system-config-printer\nsudo systemctl enable --now cups", note: L("Yazıcıları YaST veya sistem ayarlarından ekleyin.", "Add printers from YaST or system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Leap, KDE Plasma ve GNOME masaüstlerini resmî olarak destekler; kurulumda birini seçersiniz. Xfce gibi diğer ortamlar pattern paketleriyle eklenebilir.",
          "Leap officially supports KDE Plasma and GNOME; choose one during installation. Other desktops such as Xfce can be added with pattern packages."
        ),
        rows: [
          { label: L("KDE Plasma", "KDE Plasma"), cmd: "sudo zypper install -t pattern kde", note: L("Varsayılan olarak önerilir; KDE uygulamaları için kde_plasma pattern'ini de kurabilirsiniz.", "Recommended by default; you can also install the kde_plasma pattern for KDE applications.") },
          { label: L("GNOME", "GNOME"), cmd: "sudo zypper install -t pattern gnome", note: L("GNOME kurulumunda gdm görüntü yöneticisi gelir.", "The GNOME pattern includes the gdm display manager.") },
          { label: L("Xfce", "Xfce"), cmd: "sudo zypper install -t pattern xfce", note: L("Hafif bir masaüstü isteyenler için.", "For those who want a lighter desktop.") }
        ]
      },
      pkg: "zypper",
      pkgExtras: [
        { label: L("Packman deposu (codec'ler)", "Packman repository (codecs)"), cmd: "sudo zypper ar -cfp 90 https://ftp.gwdg.de/pub/linux/misc/packman/suse/openSUSE_Leap_16.0/ packman\nsudo zypper dup --from packman --allow-vendor-change", note: L("Leap 15.6'da URL'deki 16.0 yerine 15.6 yazın. Multimedya codec'leri ve bazı sürücüler için gerekir.", "On Leap 15.6 replace 16.0 with 15.6. Required for multimedia codecs and some drivers.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo zypper install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Masaüstü uygulamaları için ek seçenek.", "An extra option for desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("sudo zypper refresh && sudo zypper update komutlarını düzenli çalıştırın.", "Run sudo zypper refresh && sudo zypper update regularly."),
        L("Btrfs snapshot'larını snapper list ile kontrol edin ve disk alanını izleyin.", "Monitor snapshots with snapper list and watch disk usage.")
      ],
      problems: [
        { title: L("Sistem güncellemeden sonra açılmıyor", "System fails to boot after an update"), text: L("GRUB menüsündeki 'Read-only snapshot' girişlerinden önceki çalışan snapshot'ı seçin ve açıldıktan sonra sudo snapper rollback çalıştırın. Böylece önceki duruma dönersiniz.", "Choose an earlier working snapshot from the 'Read-only snapshot' entries in GRUB and run sudo snapper rollback once booted. This restores the previous state.") },
        { title: L("Codec veya video oynatma sorunu", "Codec or video playback problems"), text: L("Packman deposunu ekleyip sudo zypper dup --from packman --allow-vendor-change çalıştırın. Ardından ffmpeg ve gstreamer paketlerini packman'dan kurun.", "Add Packman and run sudo zypper dup --from packman --allow-vendor-change. Then install ffmpeg and gstreamer packages from Packman.") },
        { title: L("NVIDIA sürücüsü çekirdek güncellemesinden sonra çalışmıyor", "NVIDIA driver stops working after a kernel update"), text: L("sudo zypper install --force nvidia-video-G06 komutuyla sürücüyü yeni çekirdek için yeniden kurun ve yeniden başlatın. Secure Boot açıksa sürücü modülünün imzalı olduğundan emin olun.", "Reinstall the driver for the new kernel with sudo zypper install --force nvidia-video-G06 and reboot. With Secure Boot on make sure the module is signed.") }
      ],
      docs: [
        { label: L("openSUSE Leap kurulum portalı", "openSUSE Leap installation portal"), href: "https://en.opensuse.org/Portal:Installation", text: L("Kurulum belgeleri ve ipuçları.", "Installation documentation and tips.") },
        { label: L("openSUSE belgeleri", "openSUSE documentation"), href: "https://doc.opensuse.org/", text: L("Sürüm notları, yönetim ve referans.", "Release notes, administration and reference.") }
      ]
    },
    {
      id: "opensuse-tumbleweed",
      level: L("Orta", "Intermediate"),
      time: L("30–45 dakika", "30–45 minutes"),
      disk: L("30 GB+ (Btrfs snapshot için 50 GB+)", "30 GB+ (50 GB+ for Btrfs snapshots)"),
      ram: L("4 GB+", "4 GB+"),
      method: L("Agama grafik kurucu (eski anlık görüntülerde YaST)", "Agama graphical installer (YaST on older snapshots)"),
      summary: L(
        "openSUSE Tumbleweed'i Agama ile kurun; yuvarlanan sürüm güncellemeleri (zypper dup), Btrfs snapshot ve rollback, Packman codec'leri, NVIDIA sürücüleri, masaüstü seçimi ve sorun giderme adımları.",
        "Install openSUSE Tumbleweed with Agama; rolling updates (zypper dup), Btrfs snapshots and rollback, Packman codecs, NVIDIA drivers, desktop choice and troubleshooting steps."
      ),
      secureBoot: L(
        "Tumbleweed imajları imzalıdır ve çoğu UEFI sistemde Secure Boot açıkken çalışır; sorun olursa BIOS'ta Secure Boot'u kapatın.",
        "Tumbleweed images are signed and work on most UEFI systems with Secure Boot enabled; disable Secure Boot in BIOS if you hit problems."
      ),
      iso: {
        page: "https://get.opensuse.org/tumbleweed/",
        name: "openSUSE-Tumbleweed-DVD-x86_64-*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özeti ve .sha256 dosyasıyla imajı doğrulayın. Ağ kurulumu için NET imajını tercih edebilirsiniz.", 
          "Verify the image against the SHA-256 digest and .sha256 file on the download page. The NET image is an option for network installs."
        )
      },
      installer: {
        kind: "agama",
        intro: L(
          "Tumbleweed güncel anlık görüntülerde Agama tabanlı kurucuyu kullanır; daha eski anlık görüntülerde YaST ekranları görülür. Kurucu; ürün, masaüstü, depolama, kullanıcı ve ağ adımlarını içerir.",
          "Current Tumbleweed snapshots use the Agama-based installer; older snapshots show YaST screens. It covers product, desktop, storage, user and network."
        ),
        extra: [
          L("Ürün seçiminde KDE Plasma, GNOME veya Xfce masaüstlerinden birini işaretleyin.", "Choose KDE Plasma, GNOME or Xfce on the product screen."),
          L("Depolama ekranında Btrfs + snapshot önerilir; snapshot'lar için disk alanının en az %20'sini boş bırakın.", "Btrfs with snapshots is recommended; leave at least 20% of the disk free for snapshots."),
          L("Kurulumdan sonra ilk güncellemeyi mutlaka sudo zypper dup ile yapın.", "After installation always run the first update with sudo zypper dup.")
        ],
        blocks: [
          D.callout("warn", "YaST görürseniz", "If you see YaST", "YaST sırası: dil ve lisans, ağ ve çevrimiçi depolar, masaüstü seçimi, bölümlendirme, saat dilimi, kullanıcı ve root parolası, özet. Agama ile aynı hedeflere ulaşır.", "YaST order: language and licence, network and online repositories, desktop, partitioning, timezone, user and root password, summary. It reaches the same goals as Agama."),
          D.code("Tumbleweed güncellemesi", "Tumbleweed update", "sudo zypper refresh\nsudo zypper dup", "Tumbleweed'de tam yükseltme için her zaman zypper dup kullanın; zypper update yuvarlanan sürümde önerilmez.", "Always use zypper dup for a full upgrade on Tumbleweed; zypper update is not recommended on the rolling release."),
          D.code("Snapshot ve geri alma", "Snapshots and rollback", "sudo snapper list\nsudo snapper rollback", "snapper rollback yalnızca salt okunur snapshot'tan açıldığında çalışır. GRUB menüsündeki snapshot girişlerini kullanın.", "snapper rollback only works when booted from a read-only snapshot. Use the snapshot entries in GRUB.")
        ]
      },
      drivers: {
        intro: L(
          "Tumbleweed güncel çekirdek ve Mesa sürücülerini getirir. NVIDIA sürücüleri resmî NVIDIA deposundan, codec'ler Packman'dan kurulur. Yuvarlanan sürümde çekirdek sık güncellendiği için NVIDIA modülünün yeniden derlenmesi gerekebilir.",
          "Tumbleweed ships current kernels and Mesa drivers. NVIDIA drivers come from the official NVIDIA repository and codecs from Packman. Because the kernel updates often on the rolling release, the NVIDIA module may need rebuilding."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo zypper addrepo --refresh https://download.nvidia.com/opensuse/tumbleweed nvidia\nsudo zypper install nvidia-video-G06", note: L("Kurulumdan sonra yeniden başlatın. Her çekirdek güncellemesinden sonra sürücüyü yeniden kurmak gerekebilir.", "Reboot after installation. The driver may need reinstalling after each kernel update.") },
          { label: L("Bellenim", "Firmware"), cmd: "sudo zypper install kernel-firmware-all", note: L("Wi-Fi ve Bluetooth bellenimlerinin çoğunu içerir.", "Includes most Wi-Fi and Bluetooth firmware.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo zypper install bluez blueman\nsudo systemctl enable --now bluetooth", note: L("blueman arayüzünü kullanarak eşleştirme yapın.", "Pair devices using the blueman interface.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo zypper install cups cups-filters system-config-printer\nsudo systemctl enable --now cups", note: L("Sürücüsüz yazıcılar otomatik algılanır.", "Driverless printers are detected automatically.") }
        ]
      },
      desktop: {
        intro: L(
          "Tumbleweed KDE Plasma, GNOME, Xfce ve daha birçok masaüstünü destekler. Kurulumda birini seçin veya sonradan pattern paketleriyle ekleyin.",
          "Tumbleweed supports KDE Plasma, GNOME, Xfce and many more desktops. Choose one during installation or add it later with pattern packages."
        ),
        rows: [
          { label: L("KDE Plasma", "KDE Plasma"), cmd: "sudo zypper install -t pattern kde", note: L("Tumbleweed'in en çok test edilen masaüstü.", "The most tested desktop on Tumbleweed.") },
          { label: L("GNOME", "GNOME"), cmd: "sudo zypper install -t pattern gnome", note: L("gdm görüntü yöneticisiyle gelir.", "Comes with the gdm display manager.") },
          { label: L("Xfce", "Xfce"), cmd: "sudo zypper install -t pattern xfce", note: L("Daha hafif bir seçenek.", "A lighter option.") }
        ]
      },
      pkg: "zypper",
      pkgExtras: [
        { label: L("Packman deposu", "Packman repository"), cmd: "sudo zypper ar -cfp 90 https://ftp.gwdg.de/pub/linux/misc/packman/suse/openSUSE_Tumbleweed/ packman\nsudo zypper dup --from packman --allow-vendor-change", note: L("Multimedya codec'leri için gerekir.", "Required for multimedia codecs.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo zypper install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Masaüstü uygulamaları için ek seçenek.", "An extra option for desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "steam", "obs-studio"],
      post: [
        L("Güncellemeleri düzenli aralıklarla sudo zypper dup ile yapın; haftalarca güncellemeden bırakmayın.", "Update regularly with sudo zypper dup; do not leave the system unpatched for weeks."),
        L("snapper list ve df -h çıktılarıyla snapshot'ların disk kullanımını izleyin.", "Watch snapshot disk usage with snapper list and df -h.")
      ],
      problems: [
        { title: L("zypper dup çakışma bildiriyor", "zypper dup reports conflicts"), text: L("Çıktıyı dikkatle okuyun ve çözüm seçeneklerini (vendor değişimi, paket kaldırma) değerlendirin. Packman ile resmî depolar arasında paket değişimi için --allow-vendor-change kullanın. Emin değilseniz işlemi iptal edip önce snapshot alın.", "Read the output carefully and review the solution options (vendor change, package removal). Use --allow-vendor-change to switch packages between Packman and official repositories. If unsure cancel and take a snapshot first.") },
        { title: L("NVIDIA sürücüsü güncellemeden sonra yüklenmiyor", "NVIDIA driver fails to load after an update"), text: L("sudo zypper install --force nvidia-video-G06 komutuyla sürücüyü yeniden kurun ve yeniden başlatın; sürekli sorun yaşıyorsanız NVIDIA deposunun Tumbleweed ile uyumlu olduğundan emin olun.", "Reinstall the driver with sudo zypper install --force nvidia-video-G06 and reboot; if problems persist make sure the NVIDIA repository matches Tumbleweed.") },
        { title: L("Sistem açılmıyor", "System does not boot"), text: L("GRUB menüsünden önceki snapshot'ı salt okunur açın ve sudo snapper rollback çalıştırın. Gerekirse canlı medyadan root olarak girip snapper list ile çalışan snapshot'ı bulun.", "Boot the previous snapshot read-only from GRUB and run sudo snapper rollback. If needed boot the live media and use snapper list to find a working snapshot.") }
      ],
      docs: [
        { label: L("openSUSE Tumbleweed kurulum portalı", "openSUSE Tumbleweed installation portal"), href: "https://en.opensuse.org/Portal:Tumbleweed", text: L("Tumbleweed belgeleri ve ipuçları.", "Tumbleweed documentation and tips.") },
        { label: L("openSUSE belgeleri", "openSUSE documentation"), href: "https://doc.opensuse.org/", text: L("Yönetim, snapshot ve referans.", "Administration, snapshots and reference.") }
      ]
    },
    {
      id: "qubes",
      level: L("İleri", "Advanced"),
      time: L("45–90 dakika", "45–90 minutes"),
      disk: L("64 GB+ SSD (VM'ler için 128 GB+ önerilir)", "64 GB+ SSD (128 GB+ recommended for VMs)"),
      ram: L("6 GB+ (16 GB+ önerilir)", "6 GB+ (16 GB+ recommended)"),
      method: L("Qubes OS grafik kurucu (Anaconda tabanlı) ve ilk yapılandırma", "Qubes OS graphical installer (Anaconda-based) and initial setup"),
      summary: L(
        "Qubes OS'u sanallaştırma donanımı gereksinimleriyle birlikte kurun; BIOS ayarları, LUKS şifreli disk, sys-net/sys-firewall/sys-usb servis VM'leri, şablon güncellemeleri, Xfce/KDE masaüstü ve HCL uyumluluk kontrolleri.",
        "Install Qubes OS with its hardware virtualisation requirements; BIOS settings, LUKS-encrypted disk, sys-net/sys-firewall/sys-usb service VMs, template updates, Xfce/KDE desktop and HCL compatibility checks."
      ),
      secureBoot: L(
        "Qubes imajı Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın. Intel VT-x/AMD-V, VT-d/AMD-Vi ve IOMMU seçeneklerini açın.",
        "The Qubes image is unsigned for Secure Boot; disable Secure Boot in BIOS/UEFI. Enable Intel VT-x/AMD-V, VT-d/AMD-Vi and IOMMU."
      ),
      iso: {
        page: "https://www.qubes-os.org/downloads/",
        name: "Qubes-R*-x86_64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özeti ve .asc imza dosyasıyla imajı doğrulayın. Kurulumdan önce donanımınızı Qubes HCL listesinde kontrol edin; uyumsuz Wi-Fi, ses veya GPU donanımları sorun çıkarabilir.",
          "Verify the image with the SHA-256 digest and .asc signature on the download page. Check your hardware against the Qubes HCL list first; incompatible Wi-Fi, audio or GPU hardware can cause problems."
        )
      },
      installer: {
        kind: "anaconda",
        intro: L(
          "Qubes OS, Xen hipervizörü üzerinde çalışan güvenlik odaklı bir işletim sistemidir. Kurucu Anaconda tabanlıdır; disk şifreleme, kullanıcı ve şablon VM'lerin kurulumunu içerir.",
          "Qubes OS is a security-focused operating system running on the Xen hypervisor. Its installer is Anaconda-based and covers disk encryption, user creation and template VMs."
        ),
        extra: [
          L("Yazılım seçiminde 'Qubes OS' yükleme kaynağını seçin (varsayılan).", "On software selection keep the 'Qubes OS' installation source (default)."),
          L("Disk şifreleme (LUKS) seçeneğini güçlü bir parolayla etkinleştirin; parolayı kaybetmek tüm verilerin kaybı demektir.", "Enable disk encryption (LUKS) with a strong passphrase; losing it means losing all data."),
          L("Kurulum sonrası ilk açılışta Qubes Initial Setup çalışır: şablonlar ve sys-net, sys-firewall, sys-usb gibi servis VM'leri oluşturulur.", "Qubes Initial Setup runs on first boot: templates and service VMs such as sys-net, sys-firewall and sys-usb are created.")
        ],
        blocks: [
          D.callout("warn", "Donanım uyumluluğu kritiktir", "Hardware compatibility is critical", "Qubes, Wi-Fi, ses ve ekran kartlarını VM'lere ayırdığı için rastgele donanımda sorun çıkarabilir. Kurulumdan önce qubes-os.org/hcl sayfasında modelinizi arayın ve BIOS'ta sanallaştırma ile IOMMU'nun açık olduğundan emin olun.", "Qubes assigns Wi-Fi, audio and graphics to VMs, so arbitrary hardware can cause problems. Search your model on qubes-os.org/hcl before installing and make sure virtualisation and IOMMU are enabled in BIOS.")
        ]
      },
      sections: [
        D.section("ilk-yapilandirma", "shield-check", "İlk yapılandırma ve servis VM'leri", "Initial setup and service VMs", [
          D.p(
            "Qubes'ta her işlev ayrı bir VM'de çalışır: ağ için sys-net, güvenlik duvarı için sys-firewall, USB aygıtları için sys-usb. Uygulamalar şablon VM'lerden türetilen AppVM'lerde çalışır; dom0 yönetim alanıdır ve mümkün olduğunca boş tutulur.",
            "On Qubes each function runs in a separate VM: sys-net for networking, sys-firewall for the firewall and sys-usb for USB devices. Applications run in AppVMs based on template VMs; dom0 is the administrative domain and is kept minimal."
          ),
          D.steps([
            ["İlk açılışta Qubes Initial Setup penceresindeki adımları izleyin; sisteminize uygun servis VM'lerini (sys-net, sys-firewall, sys-usb) seçin.", "Follow the Qubes Initial Setup window on first boot and select the service VMs appropriate for your hardware (sys-net, sys-firewall, sys-usb)."],
            ["Kurulum tamamlandıktan sonra Qubes Updater'ı çalıştırarak dom0 ve şablon güncellemelerini yükleyin.", "After setup run Qubes Updater to install dom0 and template updates."],
            ["Qube Manager'dan yeni bir AppVM oluşturun (ör. kişisel işler için 'personal', iş için 'work') ve şablon olarak Fedora veya Debian tabanlı şablonu seçin.", "Create a new AppVM from Qube Manager (e.g. 'personal' and 'work') using a Fedora or Debian based template."]
          ]),
          D.code("Durum kontrolü ve güncelleme", "Status checks and updates", "qvm-ls\nsudo qubes-dom0-update\nqvm-template list", "qvm-ls tüm VM'leri gösterir. qubes-dom0-update dom0'ı günceller; şablon güncellemeleri için Qubes Updater'ı kullanın.", "qvm-ls lists all VMs. qubes-dom0-update updates dom0; use Qubes Updater for template updates."),
          D.code("Şablon kurulumu ve yeni AppVM", "Installing templates and creating an AppVM", "qvm-template search debian\nsudo qvm-template install <sablon-adi>\nqvm-create --template <sablon-adi> --label red work\nqvm-run work xterm", "Şablon adları sürüme göre değişir; qvm-template list çıktısındaki tam adı kullanın. Uygulamaları şablon VM içinde kurun.", "Template names vary by release; use the exact name from qvm-template list. Install applications inside the template VM.")
        ])
      ],
      drivers: {
        intro: L(
          "Qubes'ta donanım sürücüleri dom0 yerine servis VM'lerinde çalışır. Kurulum öncesi donanım uyumluluğu kontrolü ve BIOS'ta sanallaştırma ayarları en önemli adımlardır.",
          "On Qubes hardware drivers run in service VMs rather than dom0. Pre-install compatibility checks and BIOS virtualisation settings matter most."
        ),
        rows: [
          { label: L("Sanallaştırma", "Virtualisation"), text: L("BIOS'ta Intel VT-x/AMD-V, VT-d/AMD-Vi ve IOMMU açık olmalıdır. Linux'ta lscpu | grep Virtualization ve dmesg | grep -i -E 'DMAR|AMD-Vi' çıktılarıyla doğrulayabilirsiniz.", "Intel VT-x/AMD-V, VT-d/AMD-Vi and IOMMU must be enabled in BIOS. Verify on Linux with lscpu | grep Virtualization and dmesg | grep -i -E 'DMAR|AMD-Vi'.") },
          { label: L("Wi-Fi", "Wi-Fi"), text: L("Kablosuz kart sys-net VM'ine atanır. Qube Manager > sys-net > Settings > Devices bölümünden PCI aygıtını ekleyin; sürücü şablonda yoksa sys-net terminalinde kurun: qvm-run -u root sys-net xterm.", "The wireless card is assigned to sys-net. Add the PCI device in Qube Manager > sys-net > Settings > Devices; if the driver is missing in the template install it from a sys-net terminal: qvm-run -u root sys-net xterm.") },
          { label: L("Ekran kartı", "Graphics"), text: L("NVIDIA ekran kartları dom0'da desteklenmez; entegre Intel/AMD grafik kullanın. Ayrık GPU'yu yalnızca bir VM'e atamak (PCI passthrough) mümkündür ancak ileri düzey bilgi gerektirir.", "NVIDIA graphics are not supported in dom0; use integrated Intel/AMD graphics. Assigning a discrete GPU to a single VM (PCI passthrough) is possible but advanced.") },
          { label: L("Yazıcı ve USB", "Printing and USB"), text: L("USB yazıcıları sys-usb üzerinden bir AppVM'e bağlayın. Ağ yazıcıları için ayrı bir yazdırma VM'i (sys-print) kurabilirsiniz.", "Attach USB printers to an AppVM through sys-usb. For network printers you can create a dedicated printing VM (sys-print).") }
        ]
      },
      desktop: {
        intro: L(
          "Qubes dom0 varsayılan olarak Xfce masaüstüyle gelir. KDE Plasma da resmî olarak desteklenir ve giriş ekranında oturum türü seçilebilir.",
          "Qubes dom0 ships with the Xfce desktop by default. KDE Plasma is also officially supported and can be selected at the login screen."
        ),
        rows: [
          { label: L("KDE Plasma (dom0)", "KDE Plasma (dom0)"), cmd: "sudo qubes-dom0-update kde-settings-qubes", note: L("Kurulumdan sonra oturumu kapatıp giriş ekranında Plasma oturumunu seçin. dom0'a gereksiz paket kurmaktan kaçının.", "After installing log out and choose the Plasma session at the login screen. Avoid installing unnecessary packages in dom0.") }
        ]
      },
      pkg: "qubes",
      apps: ["firefox", "keepassxc", "thunderbird", "vscodium", "element", "veracrypt"],
      post: [
        L("Qubes Updater'ı düzenli çalıştırın; dom0 ve şablonlar güncel olmadan güvenlik güncellemeleri uygulanmaz.", "Run Qubes Updater regularly; security updates are not applied unless dom0 and templates are current."),
        L("Qubes Backup aracıyla düzenli şifreli yedek alın ve yedeği ayrı bir diskte saklayın.", "Take regular encrypted backups with Qubes Backup and store them on a separate disk."),
        L("Her iş için ayrı AppVM kullanın; gereksiz yazılımları AppVM yerine şablonlarda yönetin.", "Use a separate AppVM for each activity; manage software in templates rather than individual AppVMs.")
      ],
      problems: [
        { title: L("sys-net başlamıyor veya ağ yok", "sys-net does not start or there is no network"), text: L("Qubes HCL listesinde cihazınızı kontrol edin. BIOS'ta IOMMU ve sanallaştırma açık mı? sys-net ayarlarında doğru PCI aygıtı atanmış mı? qvm-run -u root sys-net xterm ile sürücü ve ağ durumunu inceleyin.", "Check your device in the Qubes HCL. Are IOMMU and virtualisation enabled in BIOS? Is the right PCI device assigned in sys-net settings? Inspect drivers and networking via qvm-run -u root sys-net xterm.") },
        { title: L("USB aygıtları çalışmıyor", "USB devices do not work"), text: L("sys-usb servis VM'inin çalıştığından emin olun. Qube Manager > sys-usb > Settings > Devices bölümünden denetleyiciyi atayın; klavye/fare USB ise ilk açılışta erişim sorunları için Qubes belgelerindeki sys-usb notlarını okuyun.", "Make sure the sys-usb service VM is running. Assign the controller in Qube Manager > sys-usb > Settings > Devices; if keyboard/mouse are USB read the sys-usb notes in the Qubes docs for first-boot access issues.") },
        { title: L("Ekran çözünürlüğü düşük", "Screen resolution is low"), text: L("dom0 terminalinde xrandr komutuyla kullanılabilir çözünürlükleri listeleyip xrandr --output <çıkış> --mode <çözünürlük> ile ayarlayın. Kalıcı yapmak için dom0'daki Xfce görüntü ayarlarını kullanın.", "In a dom0 terminal list modes with xrandr and set one with xrandr --output <output> --mode <mode>. Use Xfce display settings in dom0 to make it persistent.") }
      ],
      docs: [
        { label: L("Qubes kurulum rehberi", "Qubes installation guide"), href: "https://www.qubes-os.org/doc/installation-guide/", text: L("Resmî kurulum ve ilk adımlar.", "Official installation and first steps.") },
        { label: L("Qubes donanım uyumluluğu listesi", "Qubes hardware compatibility list"), href: "https://www.qubes-os.org/hcl/", text: L("Kurulum öncesi cihaz uyumluluğu.", "Device compatibility before installing.") }
      ]
    },
    {
      id: "puppy-linux",
      level: L("Orta", "Intermediate"),
      time: L("15–35 dakika", "15–35 minutes"),
      disk: L("2 GB+ (frugal kurulum)", "2 GB+ (frugal install)"),
      ram: L("512 MB+ (1 GB+ önerilir)", "512 MB+ (1 GB+ recommended)"),
      method: L("Frugal kurulum (FrugalPup / Puppy Installer)", "Frugal installation (FrugalPup / Puppy Installer)"),
      summary: L(
        "Puppy Linux'u USB'den canlı çalıştırın ve FrugalPup ile diske frugal kurulum yapın; GParted ile bölüm hazırlama, GRUB2/Grub4Dos önyükleyici, pupsave dosyası, sürücüler ve sık sorunlar dahil.",
        "Run Puppy Linux live from USB and install it frugally with FrugalPup; covers preparing partitions with GParted, GRUB2/Grub4Dos bootloader, the pupsave file, drivers and common issues."
      ),
      secureBoot: L(
        "Puppy imajları Secure Boot için imzalanmamıştır; BIOS'ta Secure Boot'u kapatın. FrugalPup'un GRUB2 seçeneği MOK kaydıyla Secure Boot desteği sunabilir.",
        "Puppy images are not signed for Secure Boot; disable Secure Boot in BIOS. FrugalPup's GRUB2 option may offer Secure Boot support through MOK enrolment."
      ),
      iso: {
        page: "https://puppylinux-woof-ce.github.io/",
        name: "bookwormpup64-*.iso",
        verify: L(
          "İndirme sayfasındaki veya forum duyurusundaki SHA-256 özetiyle imajı doğrulayın. Farklı Puppy sürümleri (BookwormPup64, F96-CE, Slacko64 gibi) farklı paket yöneticileri kullanır; bu rehber BookwormPup64 temelli anlatır.",
          "Verify the image against the SHA-256 digest on the download page or forum announcement. Different Puppy releases (BookwormPup64, F96-CE, Slacko64) use different package managers; this guide is based on BookwormPup64."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("canli", "download", "1. Canlı oturum ve ilk ayarlar", "1. Live session and first settings", [
          D.steps([
            ["USB'den açılış menüsünde varsayılan Puppy girişini seçin. Puppy RAM'e yüklenerek açılır.", "Choose the default Puppy entry in the USB boot menu. Puppy loads into RAM."],
            ["Ekran bozuk veya düşük çözünürlükteyse menüden xorgwizard komutunu çalıştırın ve sürücü/çözünürlük seçin.", "If the display is garbled or low resolution run xorgwizard from the menu and pick a driver/resolution."],
            ["İlk açılışta Quick Setup penceresinde klavye, saat dilimi ve ağ ayarlarını yapın.", "Complete keyboard, timezone and network in the Quick Setup window on first boot."],
            ["Ağ bağlantısını test edin: terminalde ping -c 3 puppylinux.com çalıştırın. Wi-Fi için Frisbee veya ConnMan arayüzünü kullanın.", "Test networking with ping -c 3 puppylinux.com. For Wi-Fi use the Frisbee or ConnMan interface."]
          ]),
          D.code("Sistem bilgisi", "System information", "lsblk\nlspci -nnk | grep -A 3 -E 'VGA|Network'\nip a", "Kurulumdan önce hedef diski ve ağ arayüzünü doğrulayın.", "Verify the target disk and network interface before installing.")
        ]),
        D.section("frugal", "hard-drive", "2. Frugal kurulum: FrugalPup", "2. Frugal installation: FrugalPup", [
          D.p(
            "Puppy'nin önerilen kurulum yöntemi frugal kurulumdur: sistem dosyaları bir klasöre kopyalanır ve önyükleyici eklenir. Tam kurulum (full) önerilmez çünkü sfs paketleri çalışmaz. FrugalPup işlemi iki ayrı adımdan oluşur: Puppy dosyalarını kopyalamak ve önyükleyiciyi kurmak.",
            "Puppy's recommended installation method is frugal: system files are copied into a folder and a bootloader is added. A full install is not recommended because sfs packages stop working. FrugalPup has two separate steps: copying Puppy files and installing the bootloader."
          ),
          D.steps([
            ["GParted'i açın (Menü > Sistem > GParted) ve hedef diskte en az 2–4 GB'lık bir bölüm hazırlayın. Frugal kurulum için ext4 önerilir; Windows yanına kurulumda FAT32/NTFS de kullanılabilir.", "Open GParted (Menu > System > GParted) and prepare a partition of at least 2–4 GB on the target disk. ext4 is recommended for frugal installs; FAT32/NTFS also works alongside Windows."],
            ["Menü > Setup > FrugalPup Installers > FrugalPup seçeneğini açın.", "Open Menu > Setup > FrugalPup Installers > FrugalPup."],
            ["Puppy butonuna basın; kaynak olarak 'This Puppy' veya ISO dosyasını, hedef olarak hazırladığınız bölümde bir klasör seçin (ör. /puppy).", "Press the Puppy button; choose 'This Puppy' or the ISO as source and a folder on your prepared partition as destination (e.g. /puppy)."],
            ["Dosya kopyalama tamamlanınca FrugalPup ana penceresine dönün ve Boot butonuna basın.", "When copying finishes return to the FrugalPup main window and press the Boot button."],
            ["UEFI sistemde FAT32 önyükleme bölümünü ve GRUB2 seçeneğini seçin. Legacy BIOS sistemde Grub4DosConfig (Menü > Setup) kullanın.", "On UEFI choose the FAT32 boot partition and GRUB2. On legacy BIOS use Grub4DosConfig (Menu > Setup)."],
            ["İşlem bitince yeniden başlatın, USB'yi çıkarın ve önyükleme menüsünden Puppy girişini seçin.", "When done reboot, remove the USB and choose the Puppy entry in the boot menu."]
          ]),
          D.callout("warn", "Tam kurulum önerilmez", "Full installation is not recommended", "Puppy'nin resmî belgeleri full kurulumu önermez; sfs paketleri ve bazı Puppy araçları full kurulumda çalışmaz. Frugal kurulumda değişiklikler pupsave dosyasında saklanır ve sistem kolayca yedeklenebilir.", "Official Puppy documentation advises against full installs; sfs packages and some Puppy tools do not work in full mode. In a frugal install changes are stored in a pupsave file and the system is easy to back up.")
        ]),
        D.section("kaydetme", "archive", "3. Oturumu kaydetme (pupsave)", "3. Saving the session (pupsave)", [
          D.p(
            "Frugal kurulumda yaptığınız değişiklikler (ayarlar, kurulan paketler, dosyalar) kapanışta oluşturulan pupsave dosyasında veya klasöründe saklanır. İlk kapatmada Puppy size Save File mı Save Folder mı istediğinizi sorar.",
            "In a frugal install your changes (settings, installed packages, files) are stored in a pupsave file or folder created at shutdown. On the first shutdown Puppy asks whether you want a Save File or Save Folder."
          ),
          D.checklist([
            ["Ext4 bölümde Save Folder (klasör) seçeneği daha esnektir ve boyut sınırı yoktur.", "On ext4 partitions the Save Folder option is more flexible and has no fixed size limit."],
            ["FAT32/NTFS bölümde Save File seçeneğini kullanın ve yeterli boyut (en az 1–2 GB) ayırın.", "On FAT32/NTFS partitions use Save File and allocate enough space (at least 1–2 GB)."],
            ["Önemli pupsave dosyanızı harici bir diske düzenli yedekleyin.", "Back up your pupsave file to an external drive regularly."]
          ])
        ])
      ],
      drivers: {
        intro: L(
          "Puppy çekirdek ve sürücüleri RAM'e yüklenen bir sistem olarak getirir. Ekran, ağ ve yazıcı sorunları çoğunlukla Puppy'ye özgü sihirbazlarla çözülür.",
          "Puppy loads its kernel and drivers into RAM. Display, network and printer issues are usually resolved with Puppy-specific wizards."
        ),
        rows: [
          { label: L("Ekran sürücüsü", "Display driver"), cmd: "xorgwizard", note: L("Çözünürlük veya sürücü sorunlarında xorgwizard'ı çalıştırın; değişiklikleri kaydetmek için oturumu kapatın.", "Run xorgwizard for resolution or driver problems; save the session to keep changes.") },
          { label: L("Wi-Fi ve ağ", "Wi-Fi and network"), cmd: "rfkill list\nip a", note: L("Frisbee veya ConnMan arayüzünü kullanın; engelli aygıtı rfkill unblock wifi ile açın. Puppy forumundaki sürücü paketleri bazı kartlar için gerekebilir.", "Use Frisbee or ConnMan; unblock devices with rfkill unblock wifi. Driver packages on the Puppy forum may be needed for some cards.") },
          { label: L("Ek sürücüler", "Extra drivers"), cmd: "lspci -nnk", note: L("Çekirdek modülünün yüklü olup olmadığını kontrol edin. Quickpet (bazı sürümlerde) tarayıcı, codec ve sürücü paketlerini kurar.", "Check whether the kernel module is loaded. Quickpet (in some releases) installs browsers, codecs and driver packages.") },
          { label: L("Yazıcı", "Printing"), cmd: "Menu > Setup > CUPS Printer Wizard", note: L("Yazıcı sürücüsü gerekiyorsa üreticinin PPD dosyasını CUPS sihirbazında gösterin.", "If a driver is needed point the CUPS wizard to the vendor PPD file.") }
        ]
      },
      desktop: {
        intro: L(
          "Puppy sürümleri genellikle JWM + ROX veya Xfce masaüstüyle gelir. Masaüstü öğeleri Menü > Desktop ve Puppy Setup araçlarından özelleştirilir.",
          "Puppy releases usually ship with JWM + ROX or Xfce. Desktop items are customised from Menu > Desktop and Puppy Setup tools."
        ),
        blocks: [
          D.callout("tip", "Sistem bakımı", "System maintenance", "Puppy Setup > Puppy Package Manager, SFS-Load ve Save araçlarıyla sisteminizi yönetin. Frugal kurulumda DiskPup aracı tek Puppy'yi, FrugalPup ise birden fazla Puppy'yi aynı diske kurmak için kullanılır.", "Manage the system with Puppy Setup > Puppy Package Manager, SFS-Load and save tools. In frugal installs DiskPup handles a single Puppy and FrugalPup several Puppies on the same disk.")
        ]
      },
      pkg: "ppm",
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "transmission", "vscodium", "htop"],
      post: [
        L("İlk kapanışta pupsave dosyanızı veya klasörünüzü oluşturun ve yedeğini alın.", "Create your pupsave file or folder at the first shutdown and back it up."),
        L("Puppy Package Manager > Configure > Update ile paket listelerini güncelleyin.", "Refresh package lists with Puppy Package Manager > Configure > Update.")
      ],
      problems: [
        { title: L("Açılışta Puppy girişi görünmüyor", "Puppy entry does not appear at boot"), text: L("UEFI sistemde GRUB2'nin FAT32 önyükleme bölümüne kurulduğundan emin olun; BIOS'ta Grub4DosConfig kullanın. BIOS önyükleme sırasını ve Secure Boot'un kapalı olduğunu kontrol edin.", "On UEFI make sure GRUB2 was installed to the FAT32 boot partition; on BIOS use Grub4DosConfig. Check boot order and that Secure Boot is disabled.") },
        { title: L("Değişiklikler yeniden başlatınca kayboluyor", "Changes disappear after reboot"), text: L("Kapanışta Save seçeneğini kullanmadıysanız veya pupsave dosyası yazılamadıysa değişiklikler kaybolur. Diskin dolu olmadığını kontrol edin ve Menu > System > Puppy Event Manager üzerinden kaydetme davranışını inceleyin.", "Changes are lost if you did not choose Save at shutdown or the pupsave file could not be written. Check that the disk is not full and review save behaviour in Menu > System > Puppy Event Manager.") },
        { title: L("Wi-Fi ağı görmüyor", "Wi-Fi network is not visible"), text: L("Frisbee veya ConnMan ile ağı yenileyin; rfkill list çıktısını kontrol edin. Bazı kartlar için Puppy forumundaki firmware paketini SFS olarak yüklemeniz gerekir.", "Refresh networks with Frisbee or ConnMan and check rfkill list. Some cards need a firmware package from the Puppy forum loaded as an SFS.") }
      ],
      docs: [
        { label: L("Puppy Linux kurulum", "Puppy Linux installation"), href: "https://puppylinux-woof-ce.github.io/install.html", text: L("Resmî frugal, USB ve full kurulum açıklamaları.", "Official frugal, USB and full install explanations.") },
        { label: L("Puppy Linux forumu", "Puppy Linux forum"), href: "https://forum.puppylinux.com/", text: L("Sürücü paketleri ve topluluk desteği.", "Driver packages and community support.") }
      ]
    },
    {
      id: "solus",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("20 GB+ (UEFI'de en az 2 GiB EFI bölümü)", "20 GB+ (at least a 2 GiB EFI partition on UEFI)"),
      ram: L("2 GB+ (4 GB+ önerilir)", "2 GB+ (4 GB+ recommended)"),
      method: L("Solus grafik kurucu (Install System)", "Solus graphical installer (Install System)"),
      summary: L(
        "Solus'u kendi grafik kurucusuyla kurun; dil, ağ, codec ve sürücü seçimi, disk bölümlendirme, kullanıcı, eopkg paket yönetimi, masaüstü edisyonları ve ilk güncellemeler dahil.",
        "Install Solus with its graphical installer; covers language, network, codec and driver selection, disk partitioning, user, eopkg package management, desktop editions and first updates."
      ),
      secureBoot: L(
        "Solus imajları Secure Boot ile imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın ve USB'yi UEFI modunda başlatın.",
        "Solus images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI and boot the USB in UEFI mode."
      ),
      iso: {
        page: "https://getsol.us/download/",
        name: "Solus-*-Release-*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Budgie, GNOME, KDE Plasma, MATE gibi edisyonlardan birini seçebilirsiniz.",
          "Verify the image against the SHA-256 digest on the download page. Choose an edition such as Budgie, GNOME, KDE Plasma or MATE."
        )
      },
      installer: {
        kind: "solus",
        intro: L(
          "Solus'un grafik kurucusu 'Install System' adıyla canlı masaüstünde bulunur. Kurucu; dil, ağ, codec ve sürücü seçimi, disk, kullanıcı ve özet adımlarından oluşur.",
          "Solus's graphical installer is called 'Install System' on the live desktop. It covers language, network, codecs and drivers, disk, user and summary."
        ),
        extra: [
          L("UEFI kurulumda EFI Sistem Bölümü en az 2 GiB olmalıdır; mevcut Windows EFI bölümünüz daha küçükse genişletmeden kurulum yapmayı deneyin veya disk düzenini kontrol edin.", "On UEFI the EFI System Partition should be at least 2 GiB; if an existing Windows EFI partition is smaller try installing without resizing it or review the layout."),
          L("Kurulum sonrası ilk açılışta Solus Welcome ve Software Center araçlarını kullanabilirsiniz.", "After installation use the Solus Welcome and Software Center tools on first boot.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo eopkg upgrade", "Solus yuvarlanan bir dağıtımdır; güncellemeleri düzenli uygulayın.", "Solus is rolling; apply updates regularly.")
        ]
      },
      drivers: {
        intro: L(
          "Solus donanım sürücülerini Hardware Drivers aracı ve eopkg depolarıyla yönetir. Ekran kartı sürücüsünü kurduktan sonra yeniden başlatın.",
          "Solus manages hardware drivers with the Hardware Drivers tool and eopkg repositories. Reboot after installing a graphics driver."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo eopkg install nvidia-glx-driver-current", note: L("Solus Ayarlar > Hardware Drivers aracından önerilen NVIDIA sürücüsünü de seçebilirsiniz. Eski kartlar için depodaki diğer nvidia-glx-driver paketlerine bakın.", "You can also pick the recommended NVIDIA driver in Solus Settings > Hardware Drivers. For older cards check other nvidia-glx-driver packages in the repository.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo eopkg install mesa", note: L("Mesa sürücüleri çoğu kartta kurulu gelir; eksikse yükleyin.", "Mesa drivers are usually installed; add them if missing.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo eopkg install bluez blueman\nsudo systemctl enable --now bluetooth", note: L("Solus systemd kullanır.", "Solus uses systemd.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo eopkg install cups\nsudo systemctl enable --now cups", note: L("Yazıcıları sistem ayarlarından ekleyin.", "Add printers from system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Solus edisyonları masaüstü ortamına göre ayrı imajlar olarak sunulur: Budgie (varsayılan), GNOME, KDE Plasma, MATE gibi. Kurucu seçtiğiniz edisyonun masaüstünü kurar.",
          "Solus editions are separate images by desktop: Budgie (default), GNOME, KDE Plasma, MATE and more. The installer sets up the desktop of the edition you booted."
        ),
        blocks: [
          D.callout("tip", "Paketler ve mağaza", "Packages and store", "Solus Software Center grafik uygulama mağazasıdır; eopkg ile aynı depoları kullanır. Flatpak da desteklenir: sudo eopkg install flatpak.", "Solus Software Center is the graphical app store and uses the same repositories as eopkg. Flatpak is also supported: sudo eopkg install flatpak.")
        ]
      },
      pkg: "eopkg",
      pkgExtras: [
        { label: L("Flatpak", "Flatpak"), cmd: "sudo eopkg install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Flathub uygulamaları için.", "For Flathub applications.") },
        { label: L("Depolar", "Repositories"), cmd: "sudo eopkg list-repo", note: L("Etkin depoları listeler.", "Lists enabled repositories.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "obs-studio", "steam"],
      post: [
        L("Solus Welcome penceresinden dil paketleri ve ek uygulamaları kurabilirsiniz.", "Install language packs and extra applications from the Solus Welcome window."),
        L("sudo eopkg upgrade komutunu düzenli çalıştırın.", "Run sudo eopkg upgrade regularly.")
      ],
      problems: [
        { title: L("EFI modunda kurulmuyor", "Cannot install in EFI mode"), text: L("USB'yi Rufus'ta DD moduyla yazın ve firmware menüsünden UEFI girişini seçin. Kurucu, önyüklendiği modda kurulum yapar; Legacy modda önyüklendiyseniz UEFI önyükleyici kurulmaz.", "Write the USB in Rufus DD mode and choose the UEFI entry in the firmware menu. The installer installs in the mode it booted in; if you booted Legacy it will not install a UEFI bootloader.") },
        { title: L("NVIDIA sürücüsünden sonra siyah ekran", "Black screen after NVIDIA driver"), text: L("Hardware Drivers aracından farklı bir sürücü profili seçin veya nomodeset ile açıp sürücüyü kaldırın. Wayland yerine X11 oturumunu deneyin.", "Choose a different driver profile in Hardware Drivers, or boot with nomodeset and remove the driver. Try an X11 session instead of Wayland.") },
        { title: L("Paket güncellemesi çakışıyor", "Package update conflicts"), text: L("sudo eopkg upgrade çıktısındaki çakışan paketleri okuyun; gerekirse sudo eopkg remove-orphans ve sudo eopkg check çalıştırın. Sorun sürerse Solus forumunda paket adıyla arama yapın.", "Read the conflicting packages in sudo eopkg upgrade output; run sudo eopkg remove-orphans and sudo eopkg check if needed. If it persists search the Solus forum for the package name.") }
      ],
      docs: [
        { label: L("Solus kurulum yardımı", "Solus installation help"), href: "https://help.getsol.us/docs/user/quick-start/installation", text: L("Resmî kurulum ve disk bölümleme belgeleri.", "Official installation and disk partitioning documentation.") },
        { label: L("Solus forumu", "Solus forum"), href: "https://discuss.getsol.us/", text: L("Topluluk desteği.", "Community support.") }
      ]
    },
    {
      id: "whonix",
      level: L("Orta", "Intermediate"),
      time: L("15–35 dakika", "15–35 minutes"),
      disk: L("30 GB+ (sanal diskler)", "30 GB+ (virtual disks)"),
      ram: L("4 GB+ (host için 8 GB+ önerilir)", "4 GB+ (8 GB+ recommended for the host)"),
      method: L("VirtualBox, KVM veya Qubes üzerinde Gateway + Workstation sanal makineleri", "Whonix Gateway + Workstation virtual machines on VirtualBox, KVM or Qubes"),
      summary: L(
        "Whonix'i VirtualBox, KVM veya Qubes üzerinde kurun; imza doğrulama, Gateway ve Workstation import sırası, Whonix Setup Wizard, Tor bağlantı kontrolü, güncellemeler ve güvenli kullanım kuralları.",
        "Install Whonix on VirtualBox, KVM or Qubes; signature verification, Gateway and Workstation import order, Whonix Setup Wizard, Tor connectivity checks, updates and safe usage rules."
      ),
      secureBoot: L(
        "Whonix sanal makine olarak çalışır; BIOS'ta sanallaştırma (VT-x/AMD-V) açık olmalıdır. Qubes kullanıyorsanız IOMMU ve sanallaştırma ayarlarını kontrol edin.",
        "Whonix runs as virtual machines; enable virtualisation (VT-x/AMD-V) in BIOS. On Qubes check IOMMU and virtualisation settings."
      ),
      skipUsb: true,
      iso: {
        page: "https://www.whonix.org/wiki/Download",
        name: "Whonix-XFCE-*.ova",
        verify: L(
          "İndirdiğiniz OVA ve imza dosyalarını Whonix imza anahtarlarıyla doğrulayın. Doğrulanmamış imajları içe aktarmayın; Whonix'in güvenlik modeli bellenim ve imaj bütünlüğüne dayanır.",
          "Verify the downloaded OVA and signature files with Whonix signing keys. Do not import unverified images; Whonix's security model depends on image integrity."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("kurulum", "download", "1. Gateway ve Workstation'ı içe aktarma", "1. Importing Gateway and Workstation", [
          D.p(
            "Whonix iki sanal makineden oluşur: Whonix-Gateway tüm trafiği Tor üzerinden yönlendirir, Whonix-Workstation ise uygulamaları izole eder. Workstation'ın internet erişimi yalnızca Gateway üzerinden olmalıdır; bu yüzden önce Gateway başlatılır.",
            "Whonix consists of two virtual machines: Whonix-Gateway routes all traffic through Tor and Whonix-Workstation isolates applications. Workstation must reach the internet only through Gateway, so start Gateway first."
          ),
          D.steps([
            ["VirtualBox kullanıyorsanız Whonix-Gateway ve Whonix-Workstation OVA dosyalarını File > Import Appliance ile ayrı ayrı içe aktarın.", "With VirtualBox import the Whonix-Gateway and Whonix-Workstation OVA files separately via File > Import Appliance."],
            ["Gateway ayarlarında ağ bağdaştırıcısının NAT veya köprü olarak internet erişimi olduğundan emin olun.", "In Gateway settings make sure the network adapter has internet access through NAT or bridged mode."],
            ["Workstation ayarlarında ağ bağdaştırıcısını 'Internal Network' ve ad olarak 'Whonix' seçin; Gateway ikinci bağdaştırıcısı da aynı iç ağda olmalıdır.", "In Workstation settings set the adapter to 'Internal Network' named 'Whonix'; Gateway's second adapter must be on the same internal network."],
            ["KVM kullanıyorsanız Whonix'in sağladığı libvirt XML veya qcow2 imajlarını virt-manager ile içe aktarın ve ağları Whonix iç ağına bağlayın.", "With KVM import the libvirt XML or qcow2 images provided by Whonix using virt-manager and attach networks to the Whonix internal network."],
            ["Qubes kullanıyorsanız Whonix Gateway ve Workstation şablonlarını qvm-template install ile kurup AppVM'leri oluşturun.", "On Qubes install the Whonix Gateway and Workstation templates with qvm-template install and create the AppVMs."]
          ]),
          D.callout("warn", "Sadece resmî kaynak", "Official sources only", "Whonix imajlarını yalnızca whonix.org/wiki/Download sayfasından indirin ve imzalarını doğrulayın. Üçüncü taraf sitelerden gelen imajlar tüm anonimlik garantisini geçersiz kılar.", "Download Whonix images only from whonix.org/wiki/Download and verify signatures. Images from third-party sites invalidate every anonymity guarantee.")
        ]),
        D.section("ilk-acilis", "key", "2. İlk açılış, güncelleme ve Tor testi", "2. First boot, updates and Tor check", [
          D.steps([
            ["Önce Whonix-Gateway'i başlatın ve açılmasını bekleyin.", "Start Whonix-Gateway first and wait for it to boot."],
            ["Ardından Whonix-Workstation'ı başlatın; Whonix Setup Wizard açılır.", "Then start Whonix-Workstation; the Whonix Setup Wizard appears."],
            ["Sihirbazda dil, saat dilimi ve güncellemeleri yapılandırın; varsayılan kullanıcı parolası değiştirilecekse güçlü bir parola belirleyin.", "Configure language, timezone and updates in the wizard; set a strong password if changing the default user password."],
            ["Gateway ve Workstation'da sistem güncellemelerini çalıştırın; güncellemeler Tor üzerinden yapılır ve zaman alabilir.", "Run system updates in Gateway and Workstation; updates travel over Tor and can take time."],
            ["Gateway'de systemcheck aracını çalıştırarak Tor bağlantısını ve saat ayarını doğrulayın.", "Run the systemcheck tool in Gateway to verify Tor connectivity and the clock."]
          ]),
          D.code("Güncelleme komutları", "Update commands", "sudo apt update && sudo apt full-upgrade", "Bu komutları hem Whonix-Gateway hem de Whonix-Workstation içinde çalıştırın. Güncellemeler bitince yeniden başlatın.", "Run these commands inside both Whonix-Gateway and Whonix-Workstation. Reboot when updates finish."),
          D.code("Tor bağlantı kontrolü", "Tor connectivity check", "systemcheck", "systemcheck Whonix-Gateway üzerinde çalıştırılır; Tor devreleri, saat ve güncelleme durumunu raporlar.", "systemcheck runs on Whonix-Gateway and reports Tor circuits, clock and update status.")
        ]),
        D.section("guvenlik", "shield-check", "3. Güvenli kullanım kuralları", "3. Safe usage rules", [
          D.checklist([
            ["Kişisel hesaplarınızla giriş yapmayın; Whonix anonimlik sağlar, kimlik açığa çıkarmayı önlemez.", "Do not log into personal accounts; Whonix provides anonymity, not identity protection."],
            ["Uygulamaları Workstation TemplateVM içinde kurun ve Workstation'ı temiz tutun.", "Install applications in the Workstation TemplateVM and keep the Workstation clean."],
            ["Önemli işler için tek kullanımlık (Disposable) VM'ler kullanın.", "Use Disposable VMs for sensitive tasks."],
            ["Host işletim sisteminizi güncel tutun ve paylaşılan pano (clipboard) ile klasörleri dikkatli kullanın.", "Keep the host operating system updated and use clipboard and shared folders cautiously."]
          ]),
          D.callout("info", "Whonix varsayılan parolası", "Whonix default password", "Whonix belgelerinde varsayılan kullanıcı user, parola changeme olarak geçer. İlk açılışta parolayı değiştirin; ancak parolanızı yalnızca Workstation içinde güvenli bir parola yöneticisinde saklayın.", "Whonix documentation lists the default user as user with password changeme. Change it on first boot; store passwords only in a password manager inside Workstation.")
        ])
      ],
      drivers: {
        intro: L(
          "Whonix'te donanım sürücüleri host işletim sistemi ve hipervizör tarafından yönetilir; konuk sistemlerde ek sürücü kurulumu genellikle gerekmez. Ağ yapılandırması güvenlik açısından kritiktir.",
          "On Whonix hardware drivers are handled by the host and hypervisor; guest systems rarely need extra drivers. Network configuration is critical for security."
        ),
        rows: [
          { label: L("Hipervizör", "Hypervisor"), text: L("BIOS'ta Intel VT-x/AMD-V açık olmalıdır. VirtualBox için Extension Pack gerekmez; KVM için libvirt ve virt-manager kullanabilirsiniz.", "Intel VT-x/AMD-V must be enabled in BIOS. VirtualBox does not need the Extension Pack; for KVM use libvirt and virt-manager.") },
          { label: L("Ağ", "Networking"), text: L("Gateway'in bir bağdaştırıcısı internete (NAT/köprü), diğeri Whonix iç ağına bağlıdır. Workstation yalnızca Whonix iç ağına bağlanmalıdır; doğrudan internet erişimi verilmemelidir.", "Gateway has one adapter on the internet (NAT/bridged) and one on the Whonix internal network. Workstation must only connect to the Whonix internal network and never directly to the internet.") },
          { label: L("Ses ve USB", "Audio and USB"), text: L("USB aygıtları host üzerinden geçirilir; hassas işlerde paylaşımı sınırlayın. Ses ve pano paylaşımı anonimlik için risk oluşturabilir.", "USB devices are passed through from the host; limit sharing for sensitive work. Audio and clipboard sharing can pose anonymity risks.") }
        ]
      },
      desktop: {
        intro: L(
          "Whonix Xfce masaüstüyle gelir. Workstation içinde Tor Browser, Thunderbird ve KeePassXC gibi araçlar bulunur; uygulamalar Tor üzerinden çalışacak şekilde yapılandırılmıştır.",
          "Whonix ships with the Xfce desktop. Workstation includes tools such as Tor Browser, Thunderbird and KeePassXC configured to use Tor."
        ),
        blocks: [
          D.callout("tip", "Uygulama kurulumu", "Installing applications", "Workstation'a doğrudan paket kurmak yerine Workstation TemplateVM'i güncelleyip uygulamaları orada kurun; böylece yeni AppVM'ler de aynı yazılımı alır.", "Instead of installing packages directly into Workstation, update the Workstation TemplateVM and install apps there so new AppVMs inherit them.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Tam yükseltme", "Full upgrade"), cmd: "sudo apt update && sudo apt full-upgrade", note: L("Gateway, Workstation ve şablon VM'lerde ayrı ayrı çalıştırın.", "Run separately in Gateway, Workstation and template VMs.") },
        { label: L("Güncelleme durumu", "Update status"), cmd: "systemcheck", note: L("Gateway üzerinde Tor ve güncelleme durumunu raporlar.", "Reports Tor and update status on Gateway.") }
      ],
      apps: ["keepassxc", "thunderbird", "element", "veracrypt", "transmission"],
      post: [
        L("Gateway ve Workstation'ın ikisini de güncel tutun; yalnızca birini güncellemek yeterli değildir.", "Keep both Gateway and Workstation updated; updating only one is not enough."),
        L("Whonix yedeği alıyorsanız şifreli ve çevrimdışı bir ortamda saklayın.", "If you back up Whonix store backups encrypted and offline.")
      ],
      problems: [
        { title: L("Tor bağlantısı kurulamıyor", "Tor cannot connect"), text: L("Gateway'in çalıştığından ve internet erişimi olduğundan emin olun. Host ve Gateway saatlerini senkronize edin; systemcheck çıktısını inceleyin. Sansürlü ağlarda köprü (bridge) kullanımı için Whonix Tor dokümanlarına bakın.", "Make sure Gateway is running and has internet access. Synchronise host and Gateway clocks and inspect systemcheck output. For censored networks see the Whonix Tor documentation on bridges.") },
        { title: L("Workstation'da internet yok", "No internet in Workstation"), text: L("Workstation ağ bağdaştırıcısının Internal Network / Whonix olduğundan ve Gateway'in ikinci bağdaştırıcısının aynı iç ağda bulunduğunu kontrol edin. Gateway çalışmadan Workstation internete çıkamaz.", "Check that Workstation's adapter is Internal Network / Whonix and Gateway's second adapter is on the same internal network. Workstation cannot reach the internet without Gateway.") },
        { title: L("Sistem çok yavaş", "System is very slow"), text: L("Sanal makineye yeterli RAM ve CPU çekirdeği atayın (en az 2 GB Gateway, 2 GB Workstation). Host'ta yeterli boş RAM olduğundan emin olun; Whonix Tor üzerinden çalıştığı için ağ gecikmesi normaldir.", "Assign enough RAM and CPU cores to the VMs (at least 2 GB Gateway, 2 GB Workstation). Ensure the host has free RAM; network latency is expected because Whonix runs over Tor.") }
      ],
      docs: [
        { label: L("Whonix belgeleri", "Whonix documentation"), href: "https://www.whonix.org/wiki/Documentation", text: L("Kurulum, güncelleme ve güvenlik rehberleri.", "Installation, update and security guides.") },
        { label: L("Whonix imza doğrulama", "Whonix signature verification"), href: "https://www.whonix.org/wiki/Verify_the_Whonix_images", text: L("İmaj ve imza doğrulama adımları.", "Image and signature verification steps.") }
      ]
    },
    {
      id: "clear-linux",
      level: L("Orta", "Intermediate"),
      time: L("20–45 dakika", "20–45 minutes"),
      disk: L("20 GB+ (masaüstü için 30 GB+)", "20 GB+ (30 GB+ for desktop)"),
      ram: L("2 GB+ (masaüstü için 4 GB+)", "2 GB+ (4 GB+ for desktop)"),
      method: L("Clear Linux OS canlı imajı ve clr-installer", "Clear Linux OS live image and clr-installer"),
      summary: L(
        "Clear Linux OS'u canlı imajdan clr-installer ile kurun; bundle tabanlı swupd yönetimi, masaüstü kurulumu, sürücü durumu, arşivlenmiş proje notları ve sorun giderme adımları.",
        "Install Clear Linux OS from the live image with clr-installer; bundle-based swupd management, desktop setup, driver status, archived-project notes and troubleshooting."
      ),
      secureBoot: L(
        "Clear Linux imajları Secure Boot ile açılabilir; sorun yaşarsanız BIOS/UEFI'de Secure Boot'u kapatın.",
        "Clear Linux images can boot with Secure Boot; disable Secure Boot in BIOS/UEFI if you hit problems."
      ),
      iso: {
        page: "https://www.clearlinux.org/",
        name: "clear-*-live-desktop.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Intel, Clear Linux OS projesini 2025'te arşivledi; indirme bağlantıları ve aynalar değişebilir, bu yüzden imajı mümkünse resmî arşivden alın.",
          "Verify the image against the SHA-256 digest on the download page. Intel archived the Clear Linux OS project in 2025; download links and mirrors may change, so obtain images from official archives where possible."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("kurulum", "terminal", "clr-installer ile kurulum", "Installation with clr-installer", [
          D.p(
            "Clear Linux canlı masaüstü GNOME ile gelir. Kurulum hem grafik araçla hem de terminalden clr-installer komutuyla yapılabilir. Proje arşivlendiği için yeni sürümlerde arayüz ve bundle adları değişebilir.",
            "The Clear Linux live desktop ships with GNOME. Installation is available through the graphical tool or clr-installer in a terminal. Since the project is archived, the interface and bundle names may vary between images."
          ),
          D.steps([
            ["USB'den açılışta canlı masaüstünü başlatın; bir süre sonra GNOME oturumu açılır.", "Boot the live desktop from USB; the GNOME session opens after a moment."],
            ["Masaüstündeki Install Clear Linux OS kısayolunu veya terminalde sudo clr-installer komutunu başlatın.", "Launch the Install Clear Linux OS shortcut on the desktop, or run sudo clr-installer in a terminal."],
            ["Dil ve klavye düzenini seçin (Türkçe Q).", "Choose language and keyboard layout (Turkish Q)."],
            ["Ağ bağlantınızı doğrulayın; kurulum sırasında güncel paketler indirilebilir.", "Verify your network; updated packages can be downloaded during installation."],
            ["Disk seçiminde hedef diski seçin ve otomatik bölümlendirmeyi kullanın; manuel düzen için gelişmiş seçeneklere geçin.", "Select the target disk and use automatic partitioning; use advanced options for manual layouts."],
            ["Bundle seçiminde masaüstü için desktop ve istediğiniz ek bileşenleri işaretleyin (arayüzde mevcut bundle listesi görünür).", "In bundle selection tick desktop and any extra components you need (the available bundle list is shown in the interface)."],
            ["Kullanıcı hesabı ve parolayı belirleyin, özeti onaylayıp kurulumu başlatın.", "Set the user account and password, confirm the summary and start the installation."],
            ["Kurulum tamamlanınca yeniden başlatın ve USB'yi çıkarın.", "When installation finishes reboot and remove the USB drive."]
          ]),
          D.callout("info", "Proje arşivlendi", "Project archived", "Intel Clear Linux OS projesini 2025'te arşivledi; yeni güvenlik güncellemeleri gelmeyebilir. Üretim ortamında uzun süreli kullanım düşünüyorsanız Fedora, openSUSE veya Debian gibi aktif dağıtımları değerlendirin.", "Intel archived the Clear Linux OS project in 2025; new security updates may stop. For long-term production use consider active distributions such as Fedora, openSUSE or Debian."),
          D.code("İlk güncelleme ve bundle'lar", "First update and bundles", "sudo swupd update\nsudo swupd bundle-add desktop\nsudo swupd bundle-add devtools", "Bundle adları imaja göre değişebilir; swupd bundle-list ve swupd search-file ile doğrulayın.", "Bundle names vary by image; verify with swupd bundle-list and swupd search-file.")
        ])
      ],
      drivers: {
        intro: L(
          "Clear Linux Intel donanımı için optimize edilmiştir; grafik ve Wi-Fi sürücüleri imajla gelir. Diğer üreticilerin donanımlarında destek seviyesi sınırlıdır.",
          "Clear Linux is optimised for Intel hardware; graphics and Wi-Fi drivers ship with the image. Support for other vendors is limited."
        ),
        rows: [
          { label: L("Intel ekran kartı", "Intel graphics"), text: L("Intel grafik sürücüleri ve Mesa imajla gelir; ek kurulum gerekmez.", "Intel graphics drivers and Mesa ship in the image; no extra install is needed.") },
          { label: L("AMD ekran kartı", "AMD graphics"), text: L("AMD kartlar Mesa ile genellikle çalışır; oyun ve Vulkan için güncel imaj kullanın.", "AMD cards usually work through Mesa; use a current image for gaming and Vulkan.") },
          { label: L("NVIDIA", "NVIDIA"), text: L("NVIDIA sürücüleri resmî olarak desteklenmez. Topluluk çözümleri risklidir; NVIDIA gerekiyorsa başka bir dağıtım daha güvenilirdir.", "NVIDIA drivers are not officially supported. Community workarounds are risky; if you need NVIDIA another distribution is safer.") },
          { label: L("Bellenim", "Firmware"), text: L("Wi-Fi ve Bluetooth bellenimleri linux-firmware ile gelir; eksik donanım için swupd search-file <aygıt> kullanın.", "Wi-Fi and Bluetooth firmware comes with linux-firmware; for missing hardware use swupd search-file <device>.") }
        ]
      },
      desktop: {
        intro: L(
          "Canlı imaj GNOME masaüstüyle gelir. Kurulumda masaüstü bundle'larını seçmezseniz sistem sunucu/minimal olarak açılır; sonradan swupd ile ekleyebilirsiniz.",
          "The live image uses GNOME. If you do not select desktop bundles during installation the system boots minimal/server; add them later with swupd."
        ),
        rows: [
          { label: L("GNOME", "GNOME"), cmd: "sudo swupd bundle-add desktop", note: L("Masaüstü ve gerekli görüntü yöneticisi bileşenlerini kurar.", "Installs the desktop and required display manager components.") },
          { label: L("Diğer masaüstleri", "Other desktops"), cmd: "swupd bundle-list | grep -i -E 'kde|xfce|gnome'", note: L("Mevcut bundle adlarını listeleyin ve uygun olanı bundle-add ile kurun.", "List available bundle names and install the matching one with bundle-add.") }
        ]
      },
      pkg: "swupd",
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "obs-studio", "docker"],
      post: [
        L("sudo swupd update komutunu düzenli çalıştırın; proje arşivlendiği için güncelleme akışını takip edin.", "Run sudo swupd update regularly and monitor update availability given the archived project."),
        L("swupd bundle-list ile kurulu bundle'ları kontrol edin, gereksiz olanları bundle-remove ile kaldırın.", "Review installed bundles with swupd bundle-list and remove unneeded ones with bundle-remove.")
      ],
      problems: [
        { title: L("swupd update hata veriyor", "swupd update fails"), text: L("Ağ ve saat ayarını kontrol edin. Proje arşivlendiği için bazı aynalar kapanmış olabilir; farklı bir ayna veya arşiv imajı deneyin. Uzun vadede aktif bir dağıtıma geçmeyi düşünün.", "Check network and clock. Some mirrors may be gone because the project is archived; try another mirror or archive image. Consider migrating to an active distribution for the long term.") },
        { title: L("Masaüstü açılmıyor", "Desktop does not start"), text: L("Kurulumda desktop bundle'ı seçilmemiş olabilir. TTY'de oturum açıp sudo swupd bundle-add desktop çalıştırın ve yeniden başlatın.", "The desktop bundle may not have been selected. Log in on a TTY, run sudo swupd bundle-add desktop and reboot.") }
      ],
      docs: [
        { label: L("Clear Linux belgeleri", "Clear Linux documentation"), href: "https://docs.clearlinux.org/", text: L("Kurulum, swupd ve bundle belgeleri.", "Installation, swupd and bundle documentation.") },
        { label: L("Clear Linux ana sayfa", "Clear Linux homepage"), href: "https://www.clearlinux.org/", text: L("İndirme bağlantıları ve proje durumu.", "Download links and project status.") }
      ]
    }
  ]);
})();
