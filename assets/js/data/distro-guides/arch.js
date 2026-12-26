(function () {
  "use strict";

  var D = LP.data.dg;
  var L = D.L;

  LP.data.addDistroGuides([
    {
      id: "arch",
      level: L("İleri", "Advanced"),
      time: L("45–90 dakika", "45–90 minutes"),
      disk: L("20 GB+ (masaüstü için 40 GB+)", "20 GB+ (40 GB+ for desktop)"),
      ram: L("1 GB (masaüstü için 2 GB+)", "1 GB (2 GB+ for desktop)"),
      method: L("archinstall sihirbazı veya manuel pacstrap kurulumu", "archinstall wizard or manual pacstrap installation"),
      summary: L(
        "Arch Linux'u archinstall sihirbazıyla ya da komut satırından adım adım kurun; bölümleme, çekirdek, önyükleyici, masaüstü ortamı, NVIDIA ve AUR dahil eksiksiz bir kurulum rehberi.",
        "Install Arch Linux with the archinstall wizard or step by step from the command line; a complete walkthrough covering partitioning, kernel, bootloader, desktop environment, NVIDIA and the AUR."
      ),
      secureBoot: L(
        "Arch imajı Secure Boot ile imzasızdır; BIOS/UEFI ayarlarında Secure Boot'u kapatın. Kurulumdan sonra kendi anahtarınızı sbctl ile kaydederek Secure Boot'u yeniden açabilirsiniz.",
        "The Arch image is unsigned for Secure Boot; disable Secure Boot in firmware settings. After installation you can enable it again by enrolling your own keys with sbctl."
      ),
      boot: L(
        "Önyükleme menüsünde USB sürücünün UEFI girişini seçin; menü başlığında Arch Linux install medium yazar.",
        "Pick the UEFI entry of the USB drive; the menu title reads Arch Linux install medium."
      ),
      iso: {
        page: "https://archlinux.org/download/",
        name: "archlinux-x86_64.iso",
        gpg: true,
        verify: L(
          "İndirme sayfasındaki mirror listesinden gelen .sig dosyasını imajla aynı klasöre koyun. gpg --verify komutu 'Good signature' döndürmelidir; anahtar yoksa anahtar kimliğini Arch anahtar sunucusundan alın.",
          "Place the .sig file from the download page's mirror list next to the image. gpg --verify should report 'Good signature'; if the key is missing, fetch the key ID from an Arch keyserver."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("archinstall", "terminal", "archinstall sihirbazı ile hızlı kurulum", "Quick installation with the archinstall wizard", [
          D.p(
            "Arch ISO'su artık resmî bir yönlendirilmiş kurucu olan archinstall ile gelir. İlk kez Arch kuruyorsanız bu yol daha hızlıdır; yine de disk bölümleme ekranını dikkatle okuyun. Kurulum öncesi canlı ortamda klavye düzenini ayarlayın:",
            "The Arch ISO ships with archinstall, an official guided installer. This path is faster if you are new to Arch, but read the disk configuration screen carefully. Set the keyboard layout in the live environment first:"
          ),
          D.code("Klavye ve ağ kontrolü", "Keyboard and network check", "loadkeys trq\nping -c 3 archlinux.org", "Türkçe Q için trq, İngilizce için us yazın. Kablosuz ağ için iwctl kullanın.", "Use trq for Turkish Q or us for English. Use iwctl for wireless networks."),
          D.steps([
            ["archinstall komutunu çalıştırın ve dil olarak Türkçe'yi seçin.", "Run archinstall and select your language."],
            ["Disk yapılandırmasında temiz kurulum için 'Best effort' veya 'Wipe disk' seçeneğini kullanın. Mevcut Windows'u koruyacaksanız boş alanı seçin ve manuel bölümlendirme yapın.", "In disk configuration use 'Best effort' or 'Wipe disk' for a clean install. To keep Windows, choose the free space and partition manually."],
            ["Önyükleyici olarak GRUB veya systemd-boot seçin; UEFI sistemlerde ESP otomatik oluşturulur (en az 512 MB, önerilen 1 GB).", "Choose GRUB or systemd-boot as bootloader; on UEFI an ESP is created automatically (at least 512 MB, 1 GB recommended)."],
            ["swap, hostname, root parolası ve kullanıcı hesabınızı girin; kullanıcıyı sudoers grubuna ekleyin.", "Set swap, hostname, the root password and your user account; add the user to the sudoers group."],
            ["Profil ekranında masaüstü ortamını seçin (KDE Plasma, GNOME, XFCE, Hyprland gibi) ve grafik sürücüsünü işaretleyin (Intel/AMD için açık kaynak, NVIDIA için proprietary veya open).", "On the profile screen choose a desktop environment (KDE Plasma, GNOME, XFCE, Hyprland, etc.) and select the graphics driver (open source for Intel/AMD, proprietary or open for NVIDIA)."],
            ["Audio ve network ayarlarını doğrulayın; ek paket olarak en azından 'base-devel git' ekleyin.", "Confirm audio and network settings; add at least 'base-devel git' as additional packages."],
            ["Kurulumu başlatın ve tamamlanınca yeniden başlatın.", "Start the installation and reboot when it finishes."]
          ]),
          D.callout("tip", "archinstall yapılandırmasını kaydedin", "Save your archinstall configuration", "archinstall kullandığınız cevapları /var/log/archinstall/user_configuration.json dosyasına yazar. Aynı ayarlarla yeni bir kurulum için archinstall --config <dosya> komutunu kullanabilirsiniz.", "archinstall saves your answers to /var/log/archinstall/user_configuration.json. Reuse them on a new machine with archinstall --config <file>.")
        ]),
        D.section("manuel", "hard-drive", "Manuel kurulum: diskten masaüstüne", "Manual installation: from disk to desktop", [
          D.p(
            "Aşağıdaki adımlar UEFI sistemde tek diskli, silinebilir bir kurulum içindir. /dev/nvme0n1 örnektir; SATA diskte /dev/sda, ikinci NVMe'de /dev/nvme1n1 kullanın. Her komuttan önce lsblk çıktısını doğrulayın.",
            "The following steps target a single-disk UEFI installation that wipes the disk. /dev/nvme0n1 is an example; use /dev/sda for SATA or /dev/nvme1n1 for a second NVMe drive. Verify lsblk output before every command."
          ),
          D.code("1. Klavye, ağ ve önyükleme modu", "1. Keyboard, network and boot mode", "loadkeys trq\ncat /sys/firmware/efi/fw_platform_size\niwctl station wlan0 connect SSID_ADI\nping -c 3 archlinux.org\ntimedatectl set-ntp true", "64 çıktısı UEFI, 32 çıktısı 32-bit UEFI demektir. Wi-Fi yoksa bu satırı atlayın.", "64 means UEFI and 32 means 32-bit UEFI. Skip the iwctl line if you use Ethernet."),
          D.code("2. Bölümleme (cfdisk)", "2. Partitioning (cfdisk)", "lsblk\ncfdisk /dev/nvme0n1", "GPT seçin; EFI Sistem Bölümü 1 GB (tip: EFI System), kök bölümü kalan tüm alan (tip: Linux filesystem) oluşturun.", "Choose GPT; create a 1 GB EFI System Partition and a root partition using the remaining space (type: Linux filesystem)."),
          D.table(["Bölüm", "Boyut", "Dosya sistemi", "Bağlama noktası", "Açıklama"], ["Partition", "Size", "Filesystem", "Mount point", "Purpose"], [
            ["/dev/nvme0n1p1", "1 GB", "FAT32", "/boot", "EFI Sistem Bölümü (ESP)"],
            ["/dev/nvme0n1p2", "Kalan alan", "ext4 veya btrfs", "/mnt", "Kök dosya sistemi"]
          ], [
            ["/dev/nvme0n1p1", "1 GB", "FAT32", "/boot", "EFI System Partition (ESP)"],
            ["/dev/nvme0n1p2", "Remaining", "ext4 or btrfs", "/mnt", "Root filesystem"]
          ]),
          D.code("3. Biçimlendirme ve bağlama", "3. Formatting and mounting", "mkfs.fat -F 32 /dev/nvme0n1p1\nmkfs.ext4 /dev/nvme0n1p2\nmount /dev/nvme0n1p2 /mnt\nmount --mkdir /dev/nvme0n1p1 /mnt/boot", "btrfs kullanacaksanız mkfs.ext4 yerine mkfs.btrfs -f /dev/nvme0n1p2 yazın.", "For btrfs replace mkfs.ext4 with mkfs.btrfs -f /dev/nvme0n1p2."),
          D.code("4. Temel sistemi kurma", "4. Installing the base system", "pacstrap -K /mnt base linux linux-firmware intel-ucode networkmanager grub efibootmgr sudo vim\ngenfstab -U /mnt >> /mnt/etc/fstab\narch-chroot /mnt", "AMD işlemci için intel-ucode yerine amd-ucode yazın. btrfs kullanıyorsanız btrfs-progs, XFS için xfsprogs ekleyin.", "Use amd-ucode instead of intel-ucode on AMD CPUs. Add btrfs-progs for btrfs or xfsprogs for XFS."),
          D.code("5. Saat dilimi, yerel ayarlar ve klavye", "5. Timezone, locale and keyboard", "ln -sf /usr/share/zoneinfo/Europe/Istanbul /etc/localtime\nhwclock --systohc\nsed -i 's/^#en_US.UTF-8/en_US.UTF-8/; s/^#tr_TR.UTF-8/tr_TR.UTF-8/' /etc/locale.gen\nlocale-gen\necho 'LANG=tr_TR.UTF-8' > /etc/locale.conf\necho 'KEYMAP=trq' > /etc/vconsole.conf", "İngilizce sistem için LANG=en_US.UTF-8 ve KEYMAP=us kullanın.", "For an English system use LANG=en_US.UTF-8 and KEYMAP=us."),
          D.code("6. Ana makine adı, parolalar ve kullanıcı", "6. Hostname, passwords and user", "echo 'archpc' > /etc/hostname\npasswd\nuseradd -m -G wheel -s /bin/bash kullanici\npasswd kullanici\nEDITOR=vim visudo", "visudo içinde %wheel ALL=(ALL:ALL) ALL satırının başındaki # işaretini kaldırın.", "In visudo remove the # at the start of the line %wheel ALL=(ALL:ALL) ALL."),
          D.code("7. Initramfs ve GRUB", "7. Initramfs and GRUB", "mkinitcpio -P\ngrub-install --target=x86_64-efi --efi-directory=/boot --bootloader-id=GRUB\ngrub-mkconfig -o /boot/grub/grub.cfg", "BIOS sistemde grub-install --target=i386-pc /dev/sda kullanın ve efibootmgr paketine gerek kalmaz.", "On BIOS systems use grub-install --target=i386-pc /dev/sda; efibootmgr is not needed."),
          D.code("8. Ağ ve masaüstü servisleri", "8. Network and desktop services", "systemctl enable NetworkManager\npacman -S plasma-meta kde-applications-meta sddm\nsystemctl enable sddm\nexit\numount -R /mnt\nreboot", "KDE yerine GNOME için pacman -S gnome gdm ve systemctl enable gdm; XFCE için xfce4 xfce4-goodies lightdm lightdm-gtk-greeter kullanın.", "For GNOME instead of KDE use pacman -S gnome gdm and systemctl enable gdm; for XFCE use xfce4 xfce4-goodies lightdm lightdm-gtk-greeter."),
          D.callout("warn", "Yeniden başlatmadan önce USB'yi çıkarın", "Remove the USB before rebooting", "Sistem yeniden başlarken USB takılı kalırsa kurulum medyası tekrar açılabilir. Firmware önyükleme sırasına GRUB/Arch girişini eklediğinden emin olun.", "If the USB stays attached the installer may boot again. Make sure firmware boot order includes the GRUB/Arch entry."),
          D.callout("info", "LUKS şifreleme", "LUKS encryption", "Tam disk şifrelemesi için bölümlemeyi cryptsetup ile yapın: cryptsetup luksFormat /dev/nvme0n1p2, cryptsetup open /dev/nvme0n1p2 cryptroot, mkfs.ext4 /dev/mapper/cryptroot. pacstrap sonrası /etc/crypttab dosyasına cryptroot UUID=<luks-uuid> none luks ekleyin ve GRUB_CMDLINE_LINUX değerine cryptdevice=UUID=<luks-uuid>:cryptroot root=/dev/mapper/cryptroot yazın.", "For full-disk encryption partition with cryptsetup: cryptsetup luksFormat /dev/nvme0n1p2, cryptsetup open /dev/nvme0n1p2 cryptroot, mkfs.ext4 /dev/mapper/cryptroot. After pacstrap, add cryptroot UUID=<luks-uuid> none luks to /etc/crypttab and cryptdevice=UUID=<luks-uuid>:cryptroot root=/dev/mapper/cryptroot to GRUB_CMDLINE_LINUX.")
        ])
      ],
      drivers: {
        intro: L(
          "Sürücüler Arch'ta çekirdek ve linux-firmware paketleriyle birlikte gelir; ek sürücüler depolardan kurulur. lspci -k çıktısı hangi çekirdek modülünün kullanıldığını gösterir.",
          "Drivers arrive through the kernel and linux-firmware on Arch; extra drivers are installed from the repositories. lspci -k shows which kernel module is in use."
        ),
        rows: [
          { label: L("Mikrokod", "Microcode"), cmd: "sudo pacman -S intel-ucode", note: L("AMD işlemciler için amd-ucode kurun.", "Install amd-ucode on AMD CPUs.") },
          { label: L("NVIDIA (RTX 20 ve üzeri)", "NVIDIA (RTX 20 and newer)"), cmd: "sudo pacman -S nvidia-open-dkms nvidia-utils linux-headers", note: L("DKMS sürümü her çekirdek güncellemesinde yeniden derlenir. Eski kartlar için nvidia ve linux-headers paketlerini kullanın.", "The DKMS package rebuilds for every kernel update. For older cards use nvidia and linux-headers.") },
          { label: L("AMD / Intel ekran kartı", "AMD / Intel graphics"), cmd: "sudo pacman -S mesa vulkan-radeon libva-mesa-driver", note: L("NVIDIA dışı kartlarda ek kurulum genelde gerekmez; oyun için Vulkan sürücüsünü kurun.", "Non-NVIDIA cards usually work out of the box; install the Vulkan driver for gaming.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo pacman -S bluez bluez-utils blueman\nsudo systemctl enable --now bluetooth", note: L("Kulaklık ve oyun kumandaları için blueman arayüzünü kullanabilirsiniz.", "Use the blueman interface for headsets and game controllers.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo pacman -S cups cups-pk-helper print-manager\nsudo systemctl enable --now cups", note: L("USB yazıcılar çoğunlukla otomatik algılanır; ağ yazıcısını Ayarlar > Yazıcılar'dan ekleyin.", "USB printers are usually detected automatically; add network printers from Settings > Printers.") },
          { label: L("Ses (PipeWire)", "Audio (PipeWire)"), cmd: "sudo pacman -S pipewire pipewire-pulse pipewire-alsa wireplumber", note: L("Masaüstü profiliyle birlikte gelir; oturum açtıktan sonra pactl info ile doğrulayın.", "Installed with the desktop profile; verify with pactl info after login.") }
        ]
      },
      desktop: {
        intro: L(
          "Arch kurulumunda masaüstü ortamı seçilmez; istediğinizi sonradan kurarsınız. Her masaüstü ortamı bir görüntü yöneticisi ve servis etkinleştirmesi gerektirir.",
          "The Arch base install has no desktop environment; install whichever you want. Every desktop needs a display manager and an enabled service."
        ),
        rows: [
          { label: L("KDE Plasma", "KDE Plasma"), cmd: "sudo pacman -S plasma-meta kde-applications-meta sddm\nsudo systemctl enable sddm", note: L("Wayland oturumu varsayılandır; NVIDIA'da güncel sürücüyle çalışır.", "The Wayland session is default and works with current NVIDIA drivers.") },
          { label: L("GNOME", "GNOME"), cmd: "sudo pacman -S gnome gdm\nsudo systemctl enable gdm", note: L("gnome-extra paketi ek uygulamaları getirir.", "The gnome-extra package adds extra applications.") },
          { label: L("XFCE", "XFCE"), cmd: "sudo pacman -S xfce4 xfce4-goodies lightdm lightdm-gtk-greeter\nsudo systemctl enable lightdm", note: L("Düşük kaynak kullanımı ve eski donanım için uygundur.", "Light on resources and suitable for older hardware.") }
        ]
      },
      pkg: "pacman",
      pkgExtras: [
        { label: L("AUR yardımcısı (yay)", "AUR helper (yay)"), cmd: "sudo pacman -S --needed base-devel git\ngit clone https://aur.archlinux.org/yay.git\ncd yay && makepkg -si", note: L("AUR paketleri resmî değildir; PKGBUILD dosyasını okumadan kurmayın.", "AUR packages are unofficial; review the PKGBUILD before installing.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo pacman -S flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Flathub uygulamalarını kurduktan sonra oturumu yeniden başlatın.", "Restart your session after installing Flathub applications.") },
        { label: L("Multilib (Steam/Wine)", "Multilib (Steam/Wine)"), cmd: "sudo sed -i '/^#\\[multilib\\]/s/^#//' /etc/pacman.conf\nsudo pacman -Syu", note: L("Steam, Wine ve 32-bit oyun kütüphaneleri için multilib deposu gerekir.", "The multilib repository is required for Steam, Wine and 32-bit game libraries.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "docker", "steam"],
      post: [
        L("Arch Linux duyurularını (archlinux.org/news) takip edin; büyük güncellemelerden önce elle müdahale gerekebilir.", "Follow Arch Linux news (archlinux.org/news); manual intervention may be required before major upgrades."),
        L("pacman -Qtdq ile artık bağımlılıkları bulup pacman -Rns $(pacman -Qtdq) ile temizleyebilirsiniz.", "Find orphaned dependencies with pacman -Qtdq and remove them with pacman -Rns $(pacman -Qtdq).")
      ],
      problems: [
        { title: L("archinstall diskleri görmüyor", "archinstall cannot see the disks"), text: L("BIOS'ta depolama denetleyicisi RAID/Intel RST modundaysa AHCI'ye geçirin. lsblk ve dmesg | grep -i nvme çıktılarını kontrol edin; disk şifreliyse önce cryptsetup ile açın.", "If the storage controller is in RAID/Intel RST mode switch it to AHCI in BIOS. Check lsblk and dmesg | grep -i nvme; if the disk is encrypted open it with cryptsetup first.") },
        { title: L("Kablosuz ağ görünmüyor", "Wireless network not visible"), text: L("rfkill list çıktısında engellenmiş aygıtı rfkill unblock wifi ile açın. Bazı Broadcom kartları için bcm43xx-firmware veya broadcom-wl-dkms (AUR) gerekir; iwctl device list ile arayüzü doğrulayın.", "Unblock devices shown as blocked in rfkill list with rfkill unblock wifi. Some Broadcom cards need bcm43xx-firmware or broadcom-wl-dkms (AUR); confirm the interface with iwctl device list.") },
        { title: L("NVIDIA kurulumundan sonra siyah ekran", "Black screen after NVIDIA installation"), text: L("GRUB menüsünde e tuşuyla çekirdek satırına nomodeset ekleyip açın, ardından doğru sürücüyü (yeni kartlar için nvidia-open-dkms) kurun. Wayland yerine X11 oturumunu deneyin ve mkinitcpio -P çalıştırın.", "Boot with nomodeset added via e in the GRUB menu, then install the correct driver (nvidia-open-dkms for newer cards). Try an X11 session instead of Wayland and run mkinitcpio -P.") },
        { title: L("Sistem açılmıyor: GRUB istemi", "System does not boot: GRUB prompt"), text: L("Canlı USB'den arch-chroot /mnt ile sisteme girip grub-install ve grub-mkconfig komutlarını tekrar çalıştırın. UEFI'de efibootmgr -v çıktısında Arch girişinin bulunduğunu kontrol edin.", "Boot the live USB, arch-chroot /mnt and rerun grub-install and grub-mkconfig. On UEFI check efibootmgr -v for an Arch entry.") }
      ],
      docs: [
        { label: L("Arch Linux kurulum kılavuzu (Wiki)", "Arch Linux Installation guide (Wiki)"), href: "https://wiki.archlinux.org/title/Installation_guide", text: L("Resmî adımlar ve komutlar.", "Official steps and commands.") },
        { label: L("archinstall belgeleri", "archinstall documentation"), href: "https://wiki.archlinux.org/title/Archinstall", text: L("Sihirbaz seçenekleri ve yapılandırma dosyası.", "Wizard options and configuration file.") }
      ]
    },
    {
      id: "artix",
      level: L("İleri", "Advanced"),
      time: L("45–100 dakika", "45–100 minutes"),
      disk: L("20 GB+", "20 GB+"),
      ram: L("512 MB (masaüstü için 2 GB+)", "512 MB (2 GB+ for desktop)"),
      method: L("Calamares veya elle basestrap kurulumu (OpenRC, runit, s6, dinit)", "Calamares or manual basestrap installation (OpenRC, runit, s6, dinit)"),
      summary: L(
        "systemd içermeyen Arch tabanlı Artix Linux'u OpenRC, runit, s6 veya dinit init sistemiyle kurun; indirme, bölümleme, basestrap, chroot, önyükleyici, servis yönetimi ve masaüstü kurulumu eksiksiz anlatılır.",
        "Install Arch-based Artix Linux without systemd using OpenRC, runit, s6 or dinit; download, partitioning, basestrap, chroot, bootloader, service management and desktop setup are covered in full."
      ),
      secureBoot: L(
        "Artix imajları Secure Boot için imzalanmamıştır; kurulumdan önce BIOS/UEFI ayarlarından Secure Boot'u kapatın. Kurulum sonrası sbctl ile kendi anahtarınızı ekleyebilirsiniz.",
        "Artix images are not signed for Secure Boot; disable Secure Boot in firmware settings before installing. After installation you can enrol your own keys with sbctl."
      ),
      boot: L(
        "Artix önyükleme menüsünde 'Artix Linux' girişini seçin; systemd'siz bir sistem kurduğunuz için ilk açılışta servislerin durumunu mutlaka kontrol edin.",
        "Choose the 'Artix Linux' entry in the boot menu; because the system has no systemd, verify service status after the first boot."
      ),
      iso: {
        page: "https://artixlinux.org/download.php",
        name: "artix-xfce-openrc-*.iso",
        verify: L(
          "İndirme sayfasındaki sha256sum değerleriyle imajın özetini karşılaştırın. Masaüstü ve init sistemini indirmeden önce seçin: openrc, runit, s6 veya dinit sürümlerinden birini indirmeniz gerekir.",
          "Compare the image checksum with the sha256sum values on the download page. Choose the desktop and init system before downloading: you need one of the openrc, runit, s6 or dinit editions."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Artix masaüstü ISO'ları Calamares tabanlı 'Install Artix' kurucusuyla gelir. Hızlı sonuç için Calamares'i kullanabilirsiniz; init sistemine tam hâkimiyet ve özel bölümleme için aşağıdaki elle kurulum bölümünü izleyin.",
          "Artix desktop ISOs include a Calamares-based 'Install Artix' installer. Use Calamares for a fast result, or follow the manual installation section below for full control over the init system and partitioning."
        ),
        extra: [
          L("Artix kurucusu ISO'dan hangi init sistemiyle önyüklendiyse onu kurar; farklı init sistemi için ilgili ISO'yu indirin.", "The Artix installer installs the init system the ISO booted with; download the matching ISO for a different init system."),
          L("Kurulumdan sonra açılışta ağ, ses ve oturum açma servislerini listedeki servis komutlarıyla etkinleştirmeniz gerekir.", "After installation enable network, audio and login services with the service commands listed in the table.")
        ]
      },
      sections: [
        D.section("elle", "hard-drive", "Elle kurulum: basestrap ve artix-chroot", "Manual installation: basestrap and artix-chroot", [
          D.p(
            "Bu bölüm OpenRC ISO'su üzerinden anlatılmıştır; runit, s6 ve dinit için yalnızca paket ve servis komutları değişir. Disk silinir, bu yüzden yedek aldığınızdan emin olun. Örnek disk /dev/nvme0n1'dir.",
            "This section assumes the OpenRC ISO; only package and service commands differ for runit, s6 and dinit. The disk is wiped, so make sure you have a backup. The example disk is /dev/nvme0n1."
          ),
          D.code("1. Canlı ortam: klavye, ağ ve disk görünümü", "1. Live environment: keyboard, network and disks", "loadkeys trq\nip link\nlsblk\nping -c 3 artixlinux.org", "Kablolu ağda dhcpcd eth0 (veya arayüz adı) yeterlidir. Kablosuz için nmtui varsa onu, yoksa wpa_supplicant ve dhcpcd kullanın.", "On Ethernet dhcpcd eth0 (or your interface name) is enough. For wireless use nmtui if available, otherwise wpa_supplicant and dhcpcd."),
          D.code("2. Bölümleme ve biçimlendirme", "2. Partitioning and formatting", "cfdisk /dev/nvme0n1\nmkfs.fat -F 32 /dev/nvme0n1p1\nmkfs.ext4 /dev/nvme0n1p2\nmount /dev/nvme0n1p2 /mnt\nmount --mkdir /dev/nvme0n1p1 /mnt/boot", "GPT oluşturun: 1 GB EFI System (/dev/nvme0n1p1) ve kalan alan Linux filesystem (/dev/nvme0n1p2). BIOS kurulumunda yalnızca kök bölümü oluşturup GRUB'u diske kurun.", "Create GPT: a 1 GB EFI System (/dev/nvme0n1p1) and the remaining space as Linux filesystem (/dev/nvme0n1p2). For BIOS installs create only the root partition and install GRUB to the disk."),
          D.code("3. Temel sistemi basestrap ile kurma", "3. Installing the base system with basestrap", "basestrap /mnt base base-devel openrc elogind-openrc linux linux-firmware grub efibootmgr networkmanager networkmanager-openrc sudo vim\nfstabgen -U /mnt >> /mnt/etc/fstab\nartix-chroot /mnt", "runit için openrc elogind-openrc yerine runit elogind-runit; s6 için s6 elogind-s6; dinit için dinit elogind-dinit yazın. Servis paketleri de aynı ekle kullanır: networkmanager-openrc yerine networkmanager-runit, networkmanager-s6 veya networkmanager-dinit.", "For runit replace openrc elogind-openrc with runit elogind-runit; for s6 use s6 elogind-s6; for dinit use dinit elogind-dinit. Service packages use the same suffix: networkmanager-runit, networkmanager-s6 or networkmanager-dinit."),
          D.code("4. chroot içinde temel ayarlar", "4. Base configuration inside the chroot", "ln -sf /usr/share/zoneinfo/Europe/Istanbul /etc/localtime\nhwclock --systohc\nsed -i 's/^#en_US.UTF-8/en_US.UTF-8/; s/^#tr_TR.UTF-8/tr_TR.UTF-8/' /etc/locale.gen\nlocale-gen\necho 'LANG=tr_TR.UTF-8' > /etc/locale.conf\necho 'KEYMAP=trq' > /etc/vconsole.conf\necho 'artixpc' > /etc/hostname\npasswd", "İngilizce için LANG=en_US.UTF-8 ve KEYMAP=us kullanın. root parolasını belirlemeyi atlamayın.", "Use LANG=en_US.UTF-8 and KEYMAP=us for English. Do not skip setting the root password."),
          D.code("5. Kullanıcı ve sudo", "5. User and sudo", "useradd -m -G wheel -s /bin/bash kullanici\npasswd kullanici\nEDITOR=vim visudo", "visudo içinde %wheel ALL=(ALL:ALL) ALL satırını etkinleştirin.", "Enable the line %wheel ALL=(ALL:ALL) ALL in visudo."),
          D.code("6. GRUB önyükleyici", "6. GRUB bootloader", "grub-install --target=x86_64-efi --efi-directory=/boot --bootloader-id=Artix\ngrub-mkconfig -o /boot/grub/grub.cfg", "BIOS sistemde grub-install --target=i386-pc /dev/nvme0n1 yazın. Windows çift önyükleme için os-prober paketini kurup GRUB_DISABLE_OS_PROBER=false ayarını yapın.", "On BIOS use grub-install --target=i386-pc /dev/nvme0n1. For Windows dual-boot install os-prober and set GRUB_DISABLE_OS_PROBER=false."),
          D.code("7. Masaüstü ve oturum yöneticisi paketleri", "7. Desktop and display manager packages", "pacman -S xfce4 xfce4-goodies lightdm lightdm-gtk-greeter lightdm-openrc\npacman -S pipewire pipewire-pulse wireplumber", "KDE için plasma-meta kde-applications-meta sddm sddm-openrc; GNOME için gnome gdm gdm-openrc. Servis paketlerinin son eki init sisteminize göre -openrc, -runit, -s6 veya -dinit olur.", "For KDE use plasma-meta kde-applications-meta sddm sddm-openrc; for GNOME gnome gdm gdm-openrc. Service package suffixes match your init: -openrc, -runit, -s6 or -dinit."),
          D.code("8. Servisleri etkinleştirme (init sistemine göre)", "8. Enabling services (by init system)", "rc-update add NetworkManager default\nrc-update add lightdm default\nrc-update add dbus default\nrc-service NetworkManager start", "OpenRC için yukarıdaki rc-update/rc-service komutlarını kullanın. runit: ln -s /etc/runit/sv/NetworkManager /run/runit/service. s6: s6 set enable NetworkManager; s6 set commit; s6 live install. dinit: dinitctl enable NetworkManager (chroot içinde dinitctl --offline enable NetworkManager).", "Use the rc-update/rc-service commands above for OpenRC. runit: ln -s /etc/runit/sv/NetworkManager /run/runit/service. s6: s6 set enable NetworkManager; s6 set commit; s6 live install. dinit: dinitctl enable NetworkManager (inside chroot dinitctl --offline enable NetworkManager)."),
          D.code("9. Çıkış ve yeniden başlatma", "9. Exit and reboot", "exit\numount -R /mnt\nreboot", "USB'yi çıkarın ve GRUB menüsünde Artix girişini seçin.", "Remove the USB drive and choose the Artix entry in GRUB."),
          D.callout("warn", "systemd komutları çalışmaz", "systemd commands do not exist here", "Artix'te systemctl, journalctl ve systemd-networkd yoktur. Servisler için init sisteminizin komutlarını, günlükler için OpenRC'de /var/log veya runit'te svlogd, s6'da s6-log kullanın. systemd isteyen uygulamalar için elogind ve artix-archlinux-support paketlerini inceleyin.", "Artix has no systemctl, journalctl or systemd-networkd. Use your init system's service commands; for logs see /var/log on OpenRC, svlogd on runit and s6-log on s6. For applications that expect systemd, review elogind and artix-archlinux-support.")
        ]),
        D.section("servisler", "layers", "Init sistemleri: servis yönetimi tablosu", "Init systems: service management table", [
          D.p(
            "Artix'in dört init sistemi vardır. Servis paketi adları init sistemine göre son ek alır: örneğin NetworkManager için networkmanager-openrc, networkmanager-runit, networkmanager-s6 veya networkmanager-dinit. Aşağıdaki tablo her init sisteminde servislerin nasıl yönetileceğini özetler.",
            "Artix has four init systems. Service package names take a suffix for each init: for NetworkManager that is networkmanager-openrc, networkmanager-runit, networkmanager-s6 or networkmanager-dinit. The table below summarises service management for each init."
          ),
          D.table(["İşlem", "OpenRC", "runit", "s6", "dinit"], ["Task", "OpenRC", "runit", "s6", "dinit"], [
            ["Servisi açma (kalıcı)", "rc-update add <servis> default", "ln -s /etc/runit/sv/<servis> /run/runit/service", "s6 set enable <servis>; s6 set commit; s6 live install", "dinitctl enable <servis>"],
            ["Servisi başlatma", "rc-service <servis> start", "sv up <servis>", "s6 set enable <servis>; s6 set commit; s6 live install", "dinitctl start <servis>"],
            ["Servisi durdurma", "rc-service <servis> stop", "sv down <servis>", "s6 set disable <servis>; s6 set commit; s6 live install", "dinitctl stop <servis>"],
            ["Durum", "rc-service <servis> status", "sv status <servis>", "s6 live status", "dinitctl status <servis>"]
          ], [
            ["Enable at boot", "rc-update add <service> default", "ln -s /etc/runit/sv/<service> /run/runit/service", "s6 set enable <service>; s6 set commit; s6 live install", "dinitctl enable <service>"],
            ["Start", "rc-service <service> start", "sv up <service>", "s6 set enable <service>; s6 set commit; s6 live install", "dinitctl start <service>"],
            ["Stop", "rc-service <service> stop", "sv down <service>", "s6 set disable <service>; s6 set commit; s6 live install", "dinitctl stop <service>"],
            ["Status", "rc-service <service> status", "sv status <service>", "s6 live status", "dinitctl status <service>"]
          ]),
          D.callout("tip", "chroot içinde servis etkinleştirme", "Enabling services inside a chroot", "runit, s6 ve dinit servisleri /run üzerindeki çalışma zamanı dizinlerine ihtiyaç duyar. chroot içinde sorun yaşarsanız servisleri ilk açılıştan sonra yukarıdaki komutlarla etkinleştirin. dinit için --offline, s6 için s6 set komutları chroot'ta da kullanılabilir.", "runit, s6 and dinit services rely on runtime directories under /run. If enabling fails inside the chroot, enable services after the first boot with the commands above. dinit supports --offline and s6 set works inside chroots.")
        ])
      ],
      drivers: {
        intro: L(
          "Artix, Arch depolarını ve kendi depolarını kullanır. Ekran kartı, mikrokod ve firmware paketleri Arch ile aynı adlardadır; servis paketlerinde init son ekini unutmayın.",
          "Artix uses its own repositories plus Arch-compatible packages. Graphics, microcode and firmware package names match Arch; remember the init suffix for service packages."
        ),
        rows: [
          { label: L("Mikrokod", "Microcode"), cmd: "sudo pacman -S intel-ucode", note: L("AMD için amd-ucode kurun ve GRUB yapılandırmasını yenileyin.", "Install amd-ucode on AMD and regenerate the GRUB configuration.") },
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo pacman -S nvidia-open-dkms nvidia-utils linux-headers", note: L("Eski kartlar için nvidia paketini kullanın. NVIDIA'nın Wayland performansı için nvidia-drm.modeset=1 çekirdek parametresini ekleyin.", "Use the nvidia package for older cards. Add the nvidia-drm.modeset=1 kernel parameter for NVIDIA Wayland performance.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo pacman -S mesa vulkan-radeon libva-mesa-driver", note: L("Vulkan ve video hızlandırma için gerekli paketler.", "Packages needed for Vulkan and video acceleration.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo pacman -S bluez bluez-utils blueman bluez-openrc", note: L("Servisi rc-update add bluetooth default ile etkinleştirin (init sisteminize göre karşılığını kullanın).", "Enable the service with rc-update add bluetooth default (or the matching command for your init).") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo pacman -S cups cups-pk-helper system-config-printer cups-openrc", note: L("Servisi etkinleştirip başlatın: rc-update add cupsd default && rc-service cupsd start.", "Enable and start the service: rc-update add cupsd default && rc-service cupsd start.") }
        ]
      },
      desktop: {
        intro: L(
          "Masaüstü ortamı ve görüntü yöneticisi kurulduktan sonra ilgili servis init sisteminizde etkinleştirilmelidir. Aşağıdaki komutlarda OpenRC son ekleri kullanılmıştır.",
          "After installing a desktop environment and display manager, enable the matching service in your init system. The commands below use OpenRC suffixes."
        ),
        rows: [
          { label: L("KDE Plasma", "KDE Plasma"), cmd: "sudo pacman -S plasma-meta kde-applications-meta sddm sddm-openrc\nsudo rc-update add sddm default", note: L("runit için sddm-runit kurup ln -s /etc/runit/sv/sddm /run/runit/service yapın.", "On runit install sddm-runit and link it with ln -s /etc/runit/sv/sddm /run/runit/service.") },
          { label: L("GNOME", "GNOME"), cmd: "sudo pacman -S gnome gdm gdm-openrc\nsudo rc-update add gdm default", note: L("GNOME ve systemd dışı oturumlar için elogind kurulu olmalıdır.", "elogind must be installed for GNOME and non-systemd sessions.") },
          { label: L("XFCE", "XFCE"), cmd: "sudo pacman -S xfce4 xfce4-goodies lightdm lightdm-gtk-greeter lightdm-openrc\nsudo rc-update add lightdm default", note: L("Hafif ve kararlı bir seçenek; eski donanımda iyi çalışır.", "A light and stable option that works well on old hardware.") }
        ]
      },
      pkg: "pacman",
      pkgExtras: [
        { label: L("Arch depolarını etkinleştirme", "Enable Arch repositories"), cmd: "sudo pacman -S artix-archlinux-support", note: L("Kurulumdan sonra /etc/pacman.conf içindeki Arch depolarını (extra, multilib) açıp pacman-key --populate archlinux komutunu çalıştırın.", "After installing, enable the Arch repositories (extra, multilib) in /etc/pacman.conf and run pacman-key --populate archlinux.") },
        { label: L("AUR yardımcısı", "AUR helper"), cmd: "sudo pacman -S --needed base-devel git\ngit clone https://aur.archlinux.org/paru.git\ncd paru && makepkg -si", note: L("AUR paketleri resmî değildir; PKGBUILD dosyasını inceleyin.", "AUR packages are unofficial; review the PKGBUILD.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo pacman -S flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Masaüstü uygulamaları için dağıtımdan bağımsız seçenek.", "A distribution-independent option for desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "steam", "docker"],
      post: [
        L("Tüm servislerin durumunu rc-status veya init sisteminizin durum komutuyla kontrol edin.", "Check all services with rc-status or your init system's status command."),
        L("Büyük güncellemelerden önce /etc/pacman.conf ve önemli yapılandırma dosyalarını yedekleyin.", "Back up /etc/pacman.conf and important configuration files before large upgrades.")
      ],
      problems: [
        { title: L("Bir paket systemd istiyor", "A package requires systemd"), text: L("Önce artix-archlinux-support kurup Arch depolarını etkinleştirin. Hâlâ systemd.service isteyen paketler için paketin -openrc/-runit/-s6/-dinit varyantını veya elogind uyumlu alternatifini arayın. systemctl çağıran betikler çalışmaz; servis komutlarını init sisteminize göre değiştirin.", "First install artix-archlinux-support and enable the Arch repositories. For packages still requiring systemd.service look for -openrc/-runit/-s6/-dinit variants or elogind-compatible alternatives. Scripts that call systemctl will not work; replace service commands with those of your init.") },
        { title: L("Ağ servisi açılışta başlamıyor", "Network service does not start at boot"), text: L("Doğru servis paketini kurduğunuzdan emin olun (ör. networkmanager-openrc). OpenRC'de rc-update add NetworkManager default, runit'te /run/runit/service bağlantısı, s6'da s6 set enable NetworkManager ve commit, dinit'te dinitctl enable NetworkManager gerekir. rc-status veya sv status ile durumu kontrol edin.", "Make sure the matching service package is installed (e.g. networkmanager-openrc). OpenRC needs rc-update add NetworkManager default, runit needs the /run/runit/service link, s6 needs s6 set enable NetworkManager plus commit, dinit needs dinitctl enable NetworkManager. Check rc-status or sv status.") },
        { title: L("GRUB açılmıyor", "GRUB does not start"), text: L("Canlı USB'den artix-chroot /mnt ile sisteme girip grub-install ve grub-mkconfig komutlarını tekrar çalıştırın. BIOS kurulumunda --target=i386-pc, UEFI'de --target=x86_64-efi kullanın.", "Boot the live USB, artix-chroot /mnt and rerun grub-install and grub-mkconfig. Use --target=i386-pc for BIOS and --target=x86_64-efi for UEFI.") }
      ],
      docs: [
        { label: L("Artix kurulum wiki", "Artix installation wiki"), href: "https://wiki.artixlinux.org/Main/Installation", text: L("Resmî elle kurulum ve init sistemleri.", "Official manual installation and init systems.") },
        { label: L("Artix OpenRC, runit, s6 ve dinit sayfaları", "Artix OpenRC, runit, s6 and dinit pages"), href: "https://wiki.artixlinux.org/Main/OpenRC", text: L("Servis yönetimi komutları ve ayrıntılar.", "Service management commands and details.") }
      ]
    },
    {
      id: "manjaro",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("30 GB+", "30 GB+"),
      ram: L("4 GB+", "4 GB+"),
      method: L("Calamares grafik kurucu", "Calamares graphical installer"),
      summary: L(
        "Manjaro'yu Calamares ile kurun; indirme, USB, disk bölümleme, sürücü seçimi, ilk güncelleme, MHWD sürücü aracı ve Pamac paket yöneticisi dahil tüm adımlar.",
        "Install Manjaro with Calamares; download, USB, disk partitioning, driver selection, first update, the MHWD driver tool and Pamac package manager are all covered."
      ),
      secureBoot: L(
        "Manjaro imajları Secure Boot ile açılabilir; bazı sürümlerde imza sorunu görülürse BIOS'ta Secure Boot'u geçici olarak kapatın.",
        "Manjaro images can boot with Secure Boot; if a release shows a signature problem, temporarily disable Secure Boot in BIOS."
      ),
      iso: {
        page: "https://manjaro.org/download/",
        name: "manjaro-kde-*.iso"
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Manjaro'nun tüm resmî masaüstü sürümleri Calamares kurucusuyla gelir. Kurucu; dil, disk, kullanıcı ve önyükleyicinin yanında ofis paketleri ve çekirdek seçimi de sunar.",
          "All official Manjaro desktop editions ship with the Calamares installer, which covers language, disk, user and bootloader plus optional office packages and kernel selection."
        ),
        extra: [
          L("Kurucudaki paket seçiminde ofis uygulamaları, oyun araçları ve codec'leri ihtiyacınıza göre işaretleyin.", "In the installer's package selection tick office apps, gaming tools and codecs as needed."),
          L("Çekirdek seçimi ekranında varsayılan LTS çekirdeği bırakabilir veya daha yeni bir çekirdek seçebilirsiniz.", "On the kernel screen keep the default LTS kernel or choose a newer one.")
        ],
        blocks: [
          D.code("Kurulum sonrası ilk güncelleme", "First update after installation", "sudo pacman -Syu", "Manjaro yuvarlanan ancak ertelenmiş bir model kullanır; ilk açılışta tüm güncellemeleri kurun.", "Manjaro follows a curbed rolling model; install all updates on first boot."),
          D.callout("tip", "Manjaro Hello", "Manjaro Hello", "İlk açılışta Manjaro Hello penceresi açılır. Buradan ek uygulamalar kurabilir, dil ve klavye ayarlarını doğrulayabilirsiniz.", "The Manjaro Hello window opens at first login; use it to install extra apps and verify language and keyboard settings.")
        ]
      },
      drivers: {
        intro: L(
          "Manjaro donanım algılama aracı mhwd ile ekran kartı sürücülerini yönetir. Kurulu sürücüleri mhwd -li, kullanılabilir sürücüleri mhwd -l listeler; ayrıntılı arayüz Manjaro Ayarları > Donanım Yapılandırması'dır.",
          "Manjaro manages graphics drivers with the mhwd hardware detection tool. mhwd -li lists installed drivers and mhwd -l available ones; the GUI is Manjaro Settings > Hardware Configuration."
        ),
        rows: [
          { label: L("Sürücü listesi", "List drivers"), cmd: "mhwd -li\nmhwd -l", note: L("Kurulu ve kullanılabilir sürücü profillerini gösterir.", "Shows installed and available driver profiles.") },
          { label: L("NVIDIA otomatik kurulum", "Automatic NVIDIA install"), cmd: "sudo mhwd -a pci nonfree 0300", note: L("NVIDIA ekran kartı algılanırsa önerilen sahipli sürücüyü kurar. Yeniden başlatma gerekir.", "Installs the recommended proprietary driver if an NVIDIA card is detected. A reboot is required.") },
          { label: L("NVIDIA kaldırma", "Remove NVIDIA driver"), cmd: "sudo mhwd -r pci video-nvidia", note: L("Kurulu profilin tam adını mhwd -li çıktısından alın (video-nvidia veya video-nvidia-470xx gibi).", "Take the exact profile name from mhwd -li (such as video-nvidia or video-nvidia-470xx).") },
          { label: L("Çekirdek değiştirme", "Change kernel"), cmd: "mhwd-kernel -l\nsudo mhwd-kernel -i linux612", note: L("Kurulu çekirdeği silmeden yeni çekirdek kurar; listedeki güncel sürüm adını kullanın.", "Installs a new kernel without removing the current one; use the current name from the list.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo pacman -S --needed bluez bluez-utils blueman cups print-manager\nsudo systemctl enable --now bluetooth cups", note: L("Servisleri etkinleştirdikten sonra oturumu yeniden başlatın.", "Restart the session after enabling the services.") }
        ]
      },
      desktop: {
        intro: L(
          "Manjaro KDE Plasma, Xfce veya GNOME sürümleriyle gelir; istediğiniz ortamı kurucuda seçin. Sonradan başka bir masaüstü kurmak mümkündür ancak iki görüntü yöneticisini aynı anda etkinleştirmeyin.",
          "Manjaro ships with KDE Plasma, Xfce or GNOME; choose one in the installer. Other desktops can be added later, but do not enable two display managers at once."
        ),
        rows: [
          { label: L("KDE Plasma sonradan", "KDE Plasma later"), cmd: "sudo pacman -S plasma-meta kde-applications-meta\nsudo systemctl enable sddm", note: L("Mevcut görüntü yöneticisini devre dışı bırakmayı unutmayın.", "Remember to disable the existing display manager.") },
          { label: L("Xfce sonradan", "Xfce later"), cmd: "sudo pacman -S xfce4 xfce4-goodies lightdm lightdm-gtk-greeter", note: L("Sistem ayarlarından oturum türünü seçebilirsiniz.", "You can choose the session type from system settings.") }
        ]
      },
      pkg: "pacman",
      pkgExtras: [
        { label: L("Pamac ile güncelleme", "Update with Pamac"), cmd: "sudo pamac update", note: L("Pamac hem grafik arayüz hem komut satırı sunar.", "Pamac provides both a graphical interface and a CLI.") },
        { label: L("Pamac ile kurma", "Install with Pamac"), cmd: "pamac install <paket>", note: L("Flatpak ve Snap eklentileri de Pamac üzerinden yönetilebilir.", "Flatpak and Snap plugins can also be managed through Pamac.") },
        { label: L("AUR etkinleştirme", "Enable the AUR"), cmd: "pamac build <aur-paketi>", note: L("AUR'den derleme yapar; geliştirme araçları gerekir.", "Builds from the AUR; development tools are required.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo pacman -S flatpak", note: L("Flathub mağazası Pamac içinden de eklenebilir.", "The Flathub store can also be added from Pamac.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "steam", "bottles"],
      post: [
        L("Manjaro Ayarları'ndan dil, klavye ve zaman dilimini doğrulayın.", "Verify language, keyboard and timezone in Manjaro Settings."),
        L("Zaman kaydırma (snapshot) kullanmak istiyorsanız Timeshift'i btrfs veya rsync modunda yapılandırın.", "If you want snapshots configure Timeshift in btrfs or rsync mode.")
      ],
      problems: [
        { title: L("Pamac 'veritabanı kilitli' diyor", "Pamac reports 'database is locked'"), text: L("Başka bir pacman veya pamac işlemi çalışıyor olabilir; terminalde ps aux | grep -E 'pacman|pamac' ile kontrol edin. İşlem kalmadıysa sudo rm /var/lib/pacman/db.lck komutunu kullanın.", "Another pacman or pamac process may be running; check with ps aux | grep -E 'pacman|pamac'. If none remains use sudo rm /var/lib/pacman/db.lck.") },
        { title: L("Sahiplikli NVIDIA sürücüsü sorun çıkarıyor", "Proprietary NVIDIA driver causes problems"), text: L("Manjaro Ayarları > Donanım Yapılandırması'ndan video-linux açık kaynak sürücüsüne dönün veya mhwd -r pci video-nvidia ile kaldırıp farklı bir NVIDIA profili kurun. Wayland yerine X11 oturumunu deneyin.", "Switch back to the open-source video-linux driver from Manjaro Settings > Hardware Configuration, or remove and reinstall a different NVIDIA profile with mhwd. Try an X11 session instead of Wayland.") },
        { title: L("Güncelleme sonrası açılış sorunu", "Boot problem after an update"), text: L("GRUB menüsündeki Gelişmiş seçeneklerden önceki çekirdekle açın. Pamac geçmişinden veya /var/log/pacman.log dosyasından son işlemi bulup sorunlu paketi geri alın.", "Boot the previous kernel from Advanced options in GRUB. Find the last transaction in Pamac history or /var/log/pacman.log and downgrade the problematic package.") }
      ],
      docs: [
        { label: L("Manjaro Wiki", "Manjaro Wiki"), href: "https://wiki.manjaro.org/", text: L("Kurulum, MHWD ve sorun giderme belgeleri.", "Installation, MHWD and troubleshooting documentation.") },
        { label: L("Manjaro Forum", "Manjaro Forum"), href: "https://forum.manjaro.org/", text: L("Topluluk desteği.", "Community support.") }
      ]
    },
    {
      id: "endeavouros",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("25 GB+", "25 GB+"),
      ram: L("2 GB+ (masaüstü için 4 GB+)", "2 GB+ (4 GB+ for desktop)"),
      method: L("EndeavourOS Calamares kurucusu", "EndeavourOS Calamares installer"),
      summary: L(
        "EndeavourOS'u Calamares ile kurun; masaüstü seçimi, çevrimdışı/çevrimiçi kurulum, yay/paru AUR erişimi, NVIDIA sürücüleri ve ilk sistem güncellemesi dahil ayrıntılı adımlar.",
        "Install EndeavourOS with Calamares; detailed steps cover desktop selection, offline/online installation, yay/paru AUR access, NVIDIA drivers and the first system update."
      ),
      secureBoot: L(
        "EndeavourOS imajı Secure Boot ile imzasız açılabilir; sorun yaşarsanız BIOS'ta Secure Boot'u kapatın.",
        "The EndeavourOS image is not signed for Secure Boot; if it fails to boot with Secure Boot on, disable it in BIOS."
      ),
      iso: {
        page: "https://endeavouros.com/latest-release/",
        name: "EndeavourOS-*.iso"
      },
      installer: {
        kind: "calamares",
        intro: L(
          "EndeavourOS, Arch tabanlı olmasına rağmen hazır bir masaüstü ve Calamares kurucusuyla gelir. Kurucu çevrimdışı temel sistemi kurar; çevrimiçi seçenekte güncel paketleri indirir.",
          "Although it is Arch-based, EndeavourOS ships a ready desktop and the Calamares installer. The installer can install offline from the ISO or install online with current packages."
        ),
        extra: [
          L("Masaüstü seçim ekranında KDE Plasma, Xfce, MATE, Cinnamon, GNOME veya Budgie gibi seçeneklerden birini işaretleyin.", "On the desktop selection screen tick one of KDE Plasma, Xfce, MATE, Cinnamon, GNOME or Budgie."),
          L("Kurulum türünde çevrimdışı veya çevrimiçi kurulumu seçin; internet varsa çevrimiçi kurulum en güncel paketleri getirir.", "Choose offline or online installation; with internet access the online install brings the latest packages."),
          L("Kurulumdan sonra EndeavourOS Welcome uygulaması açılır; güncellemeleri ve ek paketleri buradan yönetebilirsiniz.", "The EndeavourOS Welcome app opens after installation; manage updates and extra packages from there.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo pacman -Syu", "Arch tabanlı sistemlerde kısmi güncelleme yapmayın; her zaman -Syu kullanın.", "Never do a partial upgrade on Arch-based systems; always use -Syu."),
          D.code("AUR yardımcısı", "AUR helper", "yay -Syu", "EndeavourOS yay veya paru AUR yardımcısını hazır getirir.", "EndeavourOS ships with an AUR helper such as yay or paru.")
        ]
      },
      drivers: {
        intro: L(
          "EndeavourOS, Arch depolarını kullanır. Kurulum sonrası ekran kartınıza göre sürücüyü kurun; NVIDIA için nvidia-open-dkms, AMD/Intel için mesa yeterlidir.",
          "EndeavourOS uses the Arch repositories. Install the driver matching your GPU; nvidia-open-dkms for NVIDIA and mesa for AMD/Intel is enough."
        ),
        rows: [
          { label: L("NVIDIA (yeni kartlar)", "NVIDIA (newer cards)"), cmd: "sudo pacman -S nvidia-open-dkms nvidia-utils linux-headers", note: L("Yeniden başlatmadan önce mkinitcpio -P çalıştırın.", "Run mkinitcpio -P before rebooting.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo pacman -S mesa vulkan-radeon libva-mesa-driver", note: L("Oyun ve video hızlandırma için Vulkan paketlerini ekleyin.", "Add Vulkan packages for gaming and video acceleration.") },
          { label: L("Mikrokod", "Microcode"), cmd: "sudo pacman -S intel-ucode", note: L("AMD için amd-ucode kurun.", "Install amd-ucode on AMD.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo pacman -S bluez bluez-utils blueman\nsudo systemctl enable --now bluetooth", note: L("Servisi açtıktan sonra blueman-manager arayüzünü kullanın.", "Use the blueman-manager interface after enabling the service.") }
        ]
      },
      desktop: {
        intro: L(
          "Kurucuda seçtiğiniz masaüstü hazır gelir. Sonradan farklı bir masaüstü kurmak için Arch paket adlarını kullanın.",
          "The desktop chosen in the installer is ready to use. To add another desktop later use the Arch package names."
        ),
        rows: [
          { label: L("KDE Plasma", "KDE Plasma"), cmd: "sudo pacman -S plasma-meta kde-applications-meta sddm\nsudo systemctl enable sddm", note: L("Görüntü yöneticiniz farklıysa çakışmayı önleyin.", "Avoid conflicts if you already use a different display manager.") },
          { label: L("GNOME", "GNOME"), cmd: "sudo pacman -S gnome gdm\nsudo systemctl enable gdm", note: L("Arch depolarından kurulur.", "Installed from the Arch repositories.") }
        ]
      },
      pkg: "pacman",
      pkgExtras: [
        { label: L("yay ile AUR paketi", "AUR package with yay"), cmd: "yay -S <aur-paketi>", note: L("PKGBUILD dosyasını inceleyin.", "Review the PKGBUILD.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo pacman -S flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Flathub uygulamaları için.", "For Flathub applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "steam", "heroic"],
      post: [
        L("EndeavourOS Welcome penceresini açıp sistem güncellemelerini ve dil ayarlarını tamamlayın.", "Open the EndeavourOS Welcome window and finish system updates and language settings."),
        L("Timeshift veya snapper ile anlık görüntü almayı düşünün.", "Consider snapshots with Timeshift or snapper.")
      ],
      problems: [
        { title: L("Kurulum sonrası Wi-Fi çalışmıyor", "Wi-Fi does not work after installation"), text: L("linux-firmware paketinin kurulu olduğundan emin olun. rfkill list ile engeli kaldırın; Broadcom kartlarda bcm43xx-firmware veya broadcom-wl-dkms gerekir.", "Make sure linux-firmware is installed. Remove blocks with rfkill list; Broadcom cards may need bcm43xx-firmware or broadcom-wl-dkms.") },
        { title: L("NVIDIA siyah ekran", "NVIDIA black screen"), text: L("GRUB'da nomodeset ile açıp doğru sürücüyü kurun; ardından nomodeset parametresini kaldırın. Wayland yerine X11 oturumunu deneyin.", "Boot with nomodeset, install the correct driver, then remove the nomodeset parameter. Try an X11 session instead of Wayland.") }
      ],
      docs: [
        { label: L("EndeavourOS Discovery belgeleri", "EndeavourOS Discovery documentation"), href: "https://discovery.endeavouros.com/", text: L("Kurulum ve sorun giderme rehberleri.", "Installation and troubleshooting guides.") },
        { label: L("EndeavourOS Forum", "EndeavourOS Forum"), href: "https://forum.endeavouros.com/", text: L("Topluluk desteği.", "Community support.") }
      ]
    },
    {
      id: "garuda",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("30 GB+", "30 GB+"),
      ram: L("4 GB+", "4 GB+"),
      method: L("Garuda Calamares kurucusu", "Garuda Calamares installer"),
      summary: L(
        "Garuda Linux'u Calamares ile kurun; oyun ve performans odaklı özelleştirmeler, Btrfs snapshot'ları, Garuda Assistant, Chaotic-AUR ve NVIDIA sürücüleri hakkında her şey.",
        "Install Garuda Linux with Calamares; everything about its gaming and performance tuning, Btrfs snapshots, Garuda Assistant, Chaotic-AUR and NVIDIA drivers."
      ),
      secureBoot: L(
        "Garuda imajı Secure Boot ile imzalanmamıştır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Garuda images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://garudalinux.org/downloads",
        name: "garuda-*-linux-zen-*.iso"
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Garuda sürümleri Calamares ile gelir ve Btrfs snapshot yapılandırmasıyla kurulur. Kurucu dil, klavye, disk, kullanıcı ve önyükleyici adımlarını içerir.",
          "Garuda editions ship with Calamares and install with Btrfs snapshot configuration. The installer covers language, keyboard, disk, user and bootloader."
        ),
        extra: [
          L("Sürüm seçiminde donanımınıza uygun edisyonu indirin (Dr460nized KDE, Xfce, GNOME, Hyprland gibi).", "Download the edition matching your hardware (Dr460nized KDE, Xfce, GNOME, Hyprland, etc.)."),
          L("Bölümlendirmede Btrfs + snapshot önerilir; zaman kaydırma için yeterli disk alanı bırakın.", "Btrfs with snapshots is recommended; leave enough disk space for snapshots."),
          L("Kurulumdan sonra Garuda Assistant ve Garuda Gamer araçlarını çalıştırarak güncelleme ve oyun paketlerini yönetin.", "After installation run Garuda Assistant and Garuda Gamer to manage updates and gaming packages.")
        ],
        blocks: [
          D.code("Sistem güncellemesi", "System update", "sudo pacman -Syu", "Garuda varsayılan olarak Chaotic-AUR ve kendi depolarını kullanır.", "Garuda uses Chaotic-AUR and its own repositories by default.")
        ]
      },
      drivers: {
        intro: L(
          "Garuda, açık kaynak sürücülerle gelir. NVIDIA kartlar için Garuda Assistant üzerinden sahipli sürücüyü kurabilir veya paket yöneticisini kullanabilirsiniz.",
          "Garuda ships open-source drivers. For NVIDIA cards install the proprietary driver through Garuda Assistant or the package manager."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo pacman -S nvidia-open-dkms nvidia-utils linux-zen-headers", note: L("linux-zen-headers paketi DKMS derlemesi için gerekir; ardından yeniden başlatın.", "linux-zen-headers is required for the DKMS build; reboot afterwards.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo pacman -S mesa vulkan-radeon libva-mesa-driver", note: L("Oyun için Vulkan sürücüsünü doğrulayın.", "Verify the Vulkan driver for gaming.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo systemctl enable --now bluetooth", note: L("bluez ve blueman genellikle önceden kuruludur.", "bluez and blueman are usually preinstalled.") }
        ]
      },
      desktop: {
        intro: L(
          "Garuda edisyonları masaüstü ortamına göre gelir. Dr460nized KDE Plasma tabanlıdır; Xfce ve GNOME sürümleri daha hafiftir.",
          "Garuda editions differ by desktop. Dr460nized is based on KDE Plasma; Xfce and GNOME editions are lighter."
        ),
        blocks: [
          D.callout("tip", "Garuda Assistant", "Garuda Assistant", "Sistem bakımı, paket temizliği, snapshot yönetimi ve sürücü kurulumu için Garuda Assistant'i kullanın. Garuda Gamer ile Steam, Wine ve emülatör gruplarını tek tıkla kurabilirsiniz.", "Use Garuda Assistant for maintenance, package cleanup, snapshots and drivers. Garuda Gamer installs Steam, Wine and emulator groups in one click.")
        ]
      },
      pkg: "pacman",
      pkgExtras: [
        { label: L("Chaotic-AUR", "Chaotic-AUR"), cmd: "sudo pacman -S <paket>", note: L("Chaotic-AUR hazır gelir; AUR paketlerinin çoğu ikili olarak sunulur.", "Chaotic-AUR is preconfigured; most AUR packages are available as binaries.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo pacman -S flatpak", note: L("Flathub mağazası Garuda Welcome üzerinden de eklenebilir.", "Flathub can also be added from Garuda Welcome.") }
      ],
      apps: ["firefox", "libreoffice", "steam", "heroic", "lutris", "bottles", "obs-studio", "krita"],
      post: [
        L("Garuda Assistant ile sistem raporunu ve snapshot durumunu kontrol edin.", "Check the system report and snapshot status in Garuda Assistant."),
        L("Oyunlarda MangoHud ve GameMode paketlerini kurabilirsiniz: sudo pacman -S mangohud gamemode lib32-gamemode.", "For gaming install MangoHud and GameMode: sudo pacman -S mangohud gamemode lib32-gamemode.")
      ],
      problems: [
        { title: L("Snapshot sonrası disk doldu", "Disk full after snapshots"), text: L("Btrfs snapshot'ları zamanla alan kaplar; Garuda Assistant veya Timeshift ile eski snapshot'ları temizleyin. df -h ve sudo btrfs filesystem usage / çıktısını kontrol edin.", "Btrfs snapshots grow over time; clean old snapshots with Garuda Assistant or Timeshift. Check df -h and sudo btrfs filesystem usage /.") },
        { title: L("NVIDIA + Wayland oturumu açılmıyor", "NVIDIA + Wayland session fails"), text: L("Giriş ekranında oturum türünü X11 (Plasma X11) olarak seçin. Güncel NVIDIA sürücüsünü kurduktan sonra Wayland'ı tekrar deneyin.", "Choose the X11 session (Plasma X11) at the login screen. Retry Wayland after installing the current NVIDIA driver.") }
      ],
      docs: [
        { label: L("Garuda Wiki", "Garuda Wiki"), href: "https://wiki.garudalinux.org/", text: L("Kurulum ve araç belgeleri.", "Installation and tool documentation.") },
        { label: L("Garuda Forum", "Garuda Forum"), href: "https://forum.garudalinux.org/", text: L("Topluluk desteği.", "Community support.") }
      ]
    },
    {
      id: "cachyos",
      level: L("Orta", "Intermediate"),
      time: L("30–45 dakika", "30–45 minutes"),
      disk: L("30 GB+", "30 GB+"),
      ram: L("4 GB+", "4 GB+"),
      method: L("CachyOS Calamares kurucusu", "CachyOS Calamares installer"),
      summary: L(
        "CachyOS'u Calamares ile kurun; optimize çekirdek seçimi, masaüstü seçenekleri, dosya sistemi ve önyükleyici tercihi, CachyOS Hello, NVIDIA ve oyun performans ayarları dahil.",
        "Install CachyOS with Calamares; optimized kernel selection, desktop options, filesystem and bootloader choice, CachyOS Hello, NVIDIA and gaming performance settings are included."
      ),
      secureBoot: L(
        "CachyOS imajı Secure Boot için imzasızdır; BIOS'ta Secure Boot'u kapatın.",
        "The CachyOS image is not signed for Secure Boot; disable Secure Boot in BIOS."
      ),
      iso: {
        page: "https://cachyos.org/download/",
        name: "cachyos-desktop-linux-*.iso"
      },
      installer: {
        kind: "calamares",
        intro: L(
          "CachyOS Calamares kurucusu; masaüstü ortamı (KDE Plasma, GNOME, Xfce, Hyprland, COSMIC gibi), önyükleyici (GRUB, systemd-boot, rEFInd) ve dosya sistemi (btrfs, xfs, ext4) seçimleri sunar.",
          "The CachyOS Calamares installer offers a desktop environment (KDE Plasma, GNOME, Xfce, Hyprland, COSMIC, etc.), bootloader (GRUB, systemd-boot, rEFInd) and filesystem (btrfs, xfs, ext4)."
        ),
        extra: [
          L("Kurucudaki çekirdek seçiminde donanımınıza uygun CachyOS çekirdeğini seçin; varsayılan ayarlar çoğu sistem için uygundur.", "On the kernel screen choose the CachyOS kernel matching your hardware; defaults suit most systems."),
          L("Oyun için btrfs + snapshot veya xfs tercih edilebilir; ext4 en basit seçenektir.", "For gaming you can choose btrfs with snapshots or xfs; ext4 is the simplest option."),
          L("Kurulumdan sonra CachyOS Hello penceresi açılır; sürücü ve performans ayarlarını buradan yapabilirsiniz.", "The CachyOS Hello window opens after installation; tune drivers and performance from there.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo pacman -Syu", "CachyOS yuvarlanan sürümdür; güncellemeleri düzenli uygulayın.", "CachyOS is rolling; apply updates regularly."),
          D.code("CachyOS araçları", "CachyOS tools", "cachyos-hello\ncachyos-kernel-manager", "Çekirdek ve performans ayarları için CachyOS araçlarını kullanın.", "Use CachyOS tools for kernels and performance settings.")
        ]
      },
      drivers: {
        intro: L(
          "CachyOS, Arch depolarına ek olarak optimize paketler sunar. NVIDIA için nvidia-open-dkms veya CachyOS'un nvidia paketlerini kullanabilirsiniz.",
          "CachyOS provides optimized packages on top of the Arch repositories. For NVIDIA use nvidia-open-dkms or CachyOS's NVIDIA packages."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo pacman -S nvidia-open-dkms nvidia-utils linux-cachyos-headers", note: L("Kurduğunuz çekirdeğe uygun headers paketini seçin; CachyOS Hello sürücü kurulumunu da sunar.", "Pick the headers package matching your kernel; CachyOS Hello also offers driver installation.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo pacman -S mesa vulkan-radeon libva-mesa-driver", note: L("CachyOS'ta bu paketler genellikle kuruludur.", "These packages are usually preinstalled on CachyOS.") },
          { label: L("Oyun araçları", "Gaming tools"), cmd: "sudo pacman -S mangohud gamemode lib32-mangohud lib32-gamemode", note: L("Oyun performansı için MangoHud ve GameMode.", "MangoHud and GameMode for gaming performance.") }
        ]
      },
      desktop: {
        intro: L(
          "CachyOS kurucuda seçtiğiniz masaüstüyle gelir. KDE Plasma ve GNOME resmî seçeneklerdir; Hyprland gibi pencere yöneticileri de sunulur.",
          "CachyOS ships with the desktop chosen in the installer. KDE Plasma and GNOME are official options; window managers such as Hyprland are also offered."
        ),
        blocks: [
          D.callout("tip", "CachyOS Hello", "CachyOS Hello", "CachyOS Hello üzerinden dil paketleri, ek sürücüler, oyun paketleri ve sistem bakımını tek yerden yönetebilirsiniz.", "Manage language packs, extra drivers, gaming packages and maintenance from CachyOS Hello.")
        ]
      },
      pkg: "pacman",
      pkgExtras: [
        { label: L("paru ile AUR", "AUR with paru"), cmd: "paru -S <aur-paketi>", note: L("paru CachyOS'ta genellikle önceden kuruludur.", "paru is usually preinstalled on CachyOS.") },
        { label: L("CachyOS deposu", "CachyOS repository"), cmd: "sudo pacman -S <paket>", note: L("CachyOS depoları pacman.conf içinde hazır tanımlıdır.", "CachyOS repositories are preconfigured in pacman.conf.") }
      ],
      apps: ["firefox", "libreoffice", "steam", "heroic", "lutris", "obs-studio", "vscodium", "keepassxc"],
      post: [
        L("sudo pacman -Syu güncellemesini düzenli çalıştırın.", "Run sudo pacman -Syu regularly."),
        L("CachyOS Hello > Tweaks bölümünden istediğiniz performans ayarlarını seçin.", "Choose desired performance tweaks in CachyOS Hello > Tweaks.")
      ],
      problems: [
        { title: L("Oyunlarda düşük FPS", "Low FPS in games"), text: L("Doğru Vulkan sürücüsünün kurulu olduğundan emin olun (vulkaninfo). Steam'de Proton sürümünü güncelleyin ve MangoHud ile darboğazı ölçün.", "Make sure the right Vulkan driver is installed (vulkaninfo). Update Proton in Steam and measure bottlenecks with MangoHud.") },
        { title: L("Önyükleyici seçim ekranı gelmiyor", "Bootloader menu does not appear"), text: L("UEFI ayarlarında önyükleme sırasını ve Secure Boot durumunu kontrol edin. systemd-boot seçtiyseniz ESP'deki loader girişlerinin silinmediğinden emin olun.", "Check boot order and Secure Boot in UEFI settings. If you chose systemd-boot, verify the loader entries on the ESP are intact.") }
      ],
      docs: [
        { label: L("CachyOS Wiki", "CachyOS Wiki"), href: "https://wiki.cachyos.org/", text: L("Kurulum ve optimizasyon belgeleri.", "Installation and optimisation documentation.") },
        { label: L("CachyOS Forum", "CachyOS Forum"), href: "https://discuss.cachyos.org/", text: L("Topluluk desteği.", "Community support.") }
      ]
    },
    {
      id: "athena-os",
      level: L("İleri", "Advanced"),
      time: L("35–60 dakika", "35–60 minutes"),
      disk: L("35 GB+", "35 GB+"),
      ram: L("4 GB+ (8 GB+ önerilir)", "4 GB+ (8 GB+ recommended)"),
      method: L("Athena OS Calamares kurucusu", "Athena OS Calamares installer"),
      summary: L(
        "Siber güvenlik odaklı Arch tabanlı Athena OS'u kurun; Hyprland, KDE veya GNOME masaüstü seçimi, araç depoları, NVIDIA sürücüleri, güncelleme ve güvenli yapılandırma adımları.",
        "Install Arch-based Athena OS focused on cybersecurity; desktop choice of Hyprland, KDE or GNOME, tool repositories, NVIDIA drivers, updates and secure configuration."
      ),
      secureBoot: L(
        "Athena OS imajı Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Athena OS images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://athenaos.org/",
        name: "athena-*.iso"
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Athena OS, Arch tabanlıdır ve Calamares ile kurulur. Kurucuda masaüstü ortamı (Hyprland, KDE Plasma, GNOME), disk düzeni, kullanıcı ve önyükleyici seçilir.",
          "Athena OS is Arch-based and installed with Calamares. The installer covers the desktop environment (Hyprland, KDE Plasma, GNOME), disk layout, user and bootloader."
        ),
        extra: [
          L("Masaüstü seçiminde deneyiminize göre KDE Plasma veya GNOME'u seçin; Hyprland klavye ağırlıklı bir kullanım ister.", "Choose KDE Plasma or GNOME based on your experience; Hyprland is keyboard-centric."),
          L("Kurulumdan sonra ilk güncellemeyi yapın ve araç depolarını gözden geçirin.", "Run the first update after installation and review the tool repositories.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo pacman -Syu", "Arch tabanlı sistemlerde tam güncelleme yapın.", "Always perform a full upgrade on Arch-based systems."),
          D.callout("warn", "Siber güvenlik araçlarını dikkatli kullanın", "Use cybersecurity tools responsibly", "Port tarama, ağ dinleme ve sızma araçları yalnızca yetkili olduğunuz sistemlerde kullanılmalıdır. Athena OS'u günlük kullanım için ayrı bir kullanıcı hesabıyla çalıştırmayı düşünün.", "Port scanning, network sniffing and exploitation tools must only be used on systems you are authorised to test. Consider running Athena OS with a separate everyday user account.")
        ]
      },
      drivers: {
        intro: L(
          "Arch depoları geçerlidir. Ekran kartı sürücüsünü kurduktan sonra yeniden başlatın; siber güvenlik araçlarının bir kısmı ağ arayüzünü doğrudan kullanır.",
          "Arch repositories apply. Reboot after installing the GPU driver; some security tools access network interfaces directly."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo pacman -S nvidia-open-dkms nvidia-utils linux-headers", note: L("Hyprland'de NVIDIA için nvidia-drm.modeset=1 ve env ayarları gerekebilir.", "Hyprland on NVIDIA may need nvidia-drm.modeset=1 and environment settings.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo pacman -S mesa vulkan-radeon libva-mesa-driver", note: L("Vulkan sürücüsü oyun ve GPU araçları için.", "Vulkan driver for gaming and GPU tools.") },
          { label: L("Bluetooth ve Wi-Fi", "Bluetooth and Wi-Fi"), cmd: "sudo pacman -S bluez bluez-utils blueman\nsudo systemctl enable --now bluetooth", note: L("Kablosuz kart firmware'i linux-firmware içindedir.", "Wireless firmware ships in linux-firmware.") }
        ]
      },
      desktop: {
        intro: L(
          "Athena OS, Hyprland, KDE Plasma ve GNOME seçenekleriyle gelir. Hyprland'de yapılandırma dosyaları ~/.config/hypr altındadır; KDE ve GNOME diğer Arch kurulumlarıyla aynıdır.",
          "Athena OS is offered with Hyprland, KDE Plasma and GNOME. Hyprland configuration lives under ~/.config/hypr; KDE and GNOME match other Arch installs."
        ),
        blocks: [
          D.callout("tip", "Araç kategorileri", "Tool categories", "Athena OS'ta bilgi toplama, ağ analizi, web güvenliği, tersine mühendislik ve kriptografi araçları kategorilere ayrılmıştır. Yalnızca ihtiyacınız olan araçları güncel tutun.", "Athena OS groups reconnaissance, network analysis, web security, reverse engineering and cryptography tools by category. Keep only the tools you need updated.")
        ]
      },
      pkg: "pacman",
      pkgExtras: [
        { label: L("Athena araçları", "Athena tools"), cmd: "sudo pacman -S <athena-araci>", note: L("Athena kendi deposundan araç paketleri sunar.", "Athena provides tool packages from its own repository.") },
        { label: L("BlackArch araçları", "BlackArch tools"), cmd: "sudo pacman -S <arac>", note: L("Bazı araçlar AUR veya ek depolardan gelebilir; PKGBUILD inceleyin.", "Some tools may come from the AUR or extra repositories; review the PKGBUILD.") }
      ],
      apps: ["firefox", "keepassxc", "veracrypt", "vscodium", "element", "firejail", "wireshark"],
      post: [
        L("Güvenlik duvarını (nftables/ufw) yapılandırın ve gereksiz servisleri kapatın.", "Configure the firewall (nftables/ufw) and disable unnecessary services."),
        L("Araştırma dosyalarınızı ve ekran görüntülerini şifreli bir klasörde tutun.", "Keep research files and screenshots in an encrypted folder.")
      ],
      problems: [
        { title: L("Hyprland oturumu açılmıyor", "Hyprland session does not start"), text: L("Giriş ekranında KDE veya GNOME oturumunu seçip açın, /var/log veya journalctl -b -p err çıktısında Hyprland hatasını bulun. NVIDIA'da nvidia-open-dkms ve nvidia-drm.modeset=1 gerekir.", "Log into KDE or GNOME, check the Hyprland error in /var/log or journalctl -b -p err. On NVIDIA install nvidia-open-dkms and set nvidia-drm.modeset=1.") },
        { title: L("Ağ araçları arayüzü görmüyor", "Network tools do not see the interface"), text: L("Araçları root veya yetkili kullanıcı olarak çalıştırın; arayüz adını ip link ile doğrulayın. Monitor modu için arayüzü ayrı bir adaptörde kullanın.", "Run tools as root or an authorised user; verify the interface name with ip link. Use a separate adapter for monitor mode.") }
      ],
      docs: [
        { label: L("Athena OS belgeleri", "Athena OS documentation"), href: "https://athenaos.org/docs/", text: L("Kurulum ve araç kullanımı.", "Installation and tool usage.") }
      ]
    },
    {
      id: "blackarch",
      level: L("İleri", "Advanced"),
      time: L("60–120 dakika", "60–120 minutes"),
      disk: L("60 GB+ (tam araç seti için 200 GB+)", "60 GB+ (200 GB+ for the full tool set)"),
      ram: L("4 GB+ (8 GB+ önerilir)", "4 GB+ (8 GB+ recommended)"),
      method: L("BlackArch ISO kurucusu veya Arch üzerine strap.sh", "BlackArch ISO installer or strap.sh on top of Arch"),
      summary: L(
        "BlackArch'i iki yolla kurun: resmî BlackArch ISO'sundaki siyah ekran kurucusu ya da mevcut Arch kurulumuna strap.sh ile BlackArch deposunu ekleme. Tam araç seti ve seçmeli kurulum komutları dahil.",
        "Install BlackArch in two ways: the official BlackArch ISO's text installer, or by adding the BlackArch repository to an existing Arch installation with strap.sh. Full tool set and selective install commands included."
      ),
      secureBoot: L(
        "BlackArch imajları Secure Boot için imzasızdır; BIOS'da Secure Boot'u kapatın.",
        "BlackArch images are not signed for Secure Boot; disable Secure Boot in BIOS."
      ),
      iso: {
        page: "https://blackarch.org/downloads.html",
        name: "blackarch-linux-live-*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-1/SHA-256 değerleriyle imajı doğrulayın. BlackArch deposu için strap.sh betiğini indirdikten sonra SHA-1 özetini resmî sayfayla karşılaştırın.",
          "Verify the image against the SHA-1/SHA-256 values on the download page. After downloading the strap.sh script for the repository, compare its SHA-1 hash with the official page."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("blackarch-iso", "terminal", "Yol 1: BlackArch ISO'su ile kurulum", "Route 1: Installation with the BlackArch ISO", [
          D.p(
            "BlackArch canlı ISO'su siber güvenlik araçlarını içeren bir canlı ortam sunar. Kalıcı kurulum için canlı oturumda blackarch-installer aracını çalıştırın. Kurulum Arch tabanlıdır; disk silinir.",
            "The BlackArch live ISO provides a live environment with security tools. For a persistent installation run the blackarch-installer tool in the live session. The install is Arch-based and wipes the disk."
          ),
          D.code("Kurucuyu başlatma", "Starting the installer", "lsblk\nblackarch-installer", "Canlı oturumda ağ bağlantısını kontrol edin (ping blackarch.org). Disk adını lsblk ile doğrulayın.", "Check network connectivity in the live session (ping blackarch.org). Confirm the disk name with lsblk."),
          D.steps([
            ["Kurucuda dil, klavye ve saat dilimini seçin.", "Choose language, keyboard and timezone in the installer."],
            ["Hedef diski seçin ve bölümlemeyi onaylayın; UEFI'de EFI bölümünü, BIOS'ta önyükleme alanını doğru seçin.", "Select the target disk and confirm partitioning; pick the EFI partition on UEFI and the boot area on BIOS."],
            ["Önyükleyici olarak GRUB'u hedef diske kurun.", "Install GRUB to the target disk."],
            ["Kullanıcı adı, parola ve makine adını girin.", "Enter username, password and hostname."],
            ["Kurulum tamamlanınca yeniden başlatın ve USB'yi çıkarın.", "Reboot when finished and remove the USB drive."]
          ])
        ]),
        D.section("blackarch-strap", "package", "Yol 2: Arch üzerine BlackArch deposu ekleme", "Route 2: Adding BlackArch to an existing Arch install", [
          D.p(
            "Mevcut bir Arch Linux kurulumunuz varsa tüm sistemi yeniden kurmanız gerekmez. Resmî strap.sh betiği BlackArch anahtarlığını, depoları ve paket veritabanını ekler. Betiği çalıştırmadan önce içeriğini okuyun ve SHA-1 özetini blackarch.org/downloads.html sayfasıyla karşılaştırın.",
            "If you already run Arch Linux you do not need to reinstall. The official strap.sh script adds the BlackArch keyring, repositories and package database. Read the script before running it and compare its SHA-1 hash with blackarch.org/downloads.html."
          ),
          D.code("BlackArch deposunu ekleme", "Adding the BlackArch repository", "sudo pacman -S --needed base-devel git curl\ncurl -O https://blackarch.org/strap.sh\nsha1sum strap.sh\nchmod +x strap.sh\nsudo ./strap.sh\nsudo pacman -Syu", "sha1sum çıktısını resmî sitedeki değerle karşılaştırın. strap.sh yalnızca bir kez çalıştırılmalıdır.", "Compare the sha1sum output with the value on the official site. strap.sh should only be run once."),
          D.code("Seçmeli araç kurulumu", "Installing selected tools", "sudo pacman -S blackarch-keyring\nsudo pacman -S --needed <arac>\nsudo pacman -S --needed blackarch", "blackarch grubu tüm araç setini kurar ve 10 GB'dan fazla yer kaplar. Önce tek tek araç kurmayı tercih edin.", "The blackarch group installs the full tool set and takes more than 10 GB. Prefer installing tools individually first."),
          D.callout("warn", "Tam kurulum disk alanı ister", "Full installation needs disk space", "blackarch grubu yüzlerce araç içerir. Disk alanınız sınırlıysa yalnızca ihtiyacınız olan araçları kurun ve kullanmadıklarınızı sudo pacman -Rns ile kaldırın.", "The blackarch group contains hundreds of tools. If disk space is limited install only the tools you need and remove unused ones with sudo pacman -Rns.")
        ])
      ],
      drivers: {
        intro: L(
          "BlackArch, Arch depolarını kullanır; sürücüler Arch ile aynı şekilde kurulur. Wi-Fi kartının monitor mod desteği araç seçiminizi etkiler.",
          "BlackArch uses the Arch repositories; drivers are installed exactly as on Arch. Your Wi-Fi adapter's monitor mode support affects which tools you can use."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo pacman -S nvidia-open-dkms nvidia-utils linux-headers", note: L("CUDA gerektiren araçlar için nvidia-cuda paketlerine bakın.", "For CUDA tools look at the nvidia-cuda packages.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo pacman -S mesa vulkan-radeon libva-mesa-driver", note: L("Açık kaynak sürücüler çoğu kartta yeterlidir.", "Open-source drivers are sufficient on most cards.") },
          { label: L("Kablosuz araçlar", "Wireless tools"), cmd: "sudo pacman -S aircrack-ng Reaver wifite", note: L("Monitor modu destekleyen bir USB Wi-Fi adaptörü edinmek faydalıdır.", "A USB Wi-Fi adapter with monitor mode support is useful.") }
        ]
      },
      pkg: "pacman",
      pkgExtras: [
        { label: L("BlackArch arama", "Search BlackArch"), cmd: "pacman -Ss <arac>", note: L("Araçlar blackarch deposundadır; paket adları tools-blackarch ile de listelenebilir.", "Tools live in the blackarch repository; package names can also be browsed on tools-blackarch.") },
        { label: L("Güncelleme", "Update"), cmd: "sudo pacman -Syu", note: L("BlackArch depoları dahil tüm sistemi günceller.", "Upgrades everything including BlackArch repositories.") }
      ],
      apps: ["firefox", "keepassxc", "veracrypt", "element", "vscodium", "firejail", "wireshark"],
      post: [
        L("Kullandığınız araçları güncel tutun; kullanmadıklarınızı kaldırarak saldırı yüzeyini küçültün.", "Keep the tools you use updated; remove unused ones to reduce attack surface."),
        L("Test ortamlarını ana sistemden ayrı bir VM veya ağda çalıştırın.", "Run test targets in a separate VM or network from your main system.")
      ],
      problems: [
        { title: L("strap.sh imza hatası veriyor", "strap.sh reports a signature error"), text: L("Sistem saatini kontrol edin (timedatectl), anahtarlığı yenileyin: sudo pacman -Sy archlinux-keyring blackarch-keyring. Ardından strap.sh betiğini yeniden çalıştırmayın; gerekirse tek tek paket kurun.", "Check the system clock (timedatectl) and refresh keys: sudo pacman -Sy archlinux-keyring blackarch-keyring. Do not rerun strap.sh; install packages individually if needed.") },
        { title: L("Disk alanı yetmiyor", "Not enough disk space"), text: L("Tam kurulum yerine yalnızca ihtiyacınız olan araçları kurun. pacman -Qdtq ile artıkları bulup temizleyin ve pacman önbelleğini pacman -Sc ile silin.", "Install only the tools you need instead of the full set. Clean orphans with pacman -Qdtq and clear the package cache with pacman -Sc.") }
      ],
      docs: [
        { label: L("BlackArch kurulum belgeleri", "BlackArch installation documentation"), href: "https://blackarch.org/blackarch-install.html", text: L("Resmî ISO ve depo kurulumu.", "Official ISO and repository installation.") },
        { label: L("BlackArch araç listesi", "BlackArch tool list"), href: "https://blackarch.org/tools.html", text: L("Kategorilere göre araçlar.", "Tools by category.") }
      ]
    },
    {
      id: "steamos",
      level: L("Kolay", "Easy"),
      time: L("20–40 dakika", "20–40 minutes"),
      disk: L("64 GB+ (cihazın tamamı silinir)", "64 GB+ (the entire device is erased)"),
      ram: L("8 GB+ (Steam Deck 16 GB)", "8 GB+ (Steam Deck has 16 GB)"),
      method: L("Valve SteamOS kurtarma imajı", "Valve SteamOS recovery image"),
      summary: L(
        "SteamOS 3'ü Steam Deck'e veya AMD grafikli bir PC'ye Valve'nin resmî kurtarma imajıyla kurun; desteklenen donanım, Secure Boot, USB yazma, Wipe Device & Install SteamOS, masaüstü modu ve sorun giderme adımları.",
        "Install SteamOS 3 on a Steam Deck or an AMD graphics PC with Valve's official recovery image; supported hardware, Secure Boot, USB writing, Wipe Device & Install SteamOS, Desktop Mode and troubleshooting."
      ),
      secureBoot: L(
        "Steam Deck dışındaki cihazlarda Valve'nin kurulum adımları Secure Boot'u kapatmanızı ister; BIOS/UEFI'de Secure Boot'u kapatın.",
        "On devices other than the Steam Deck Valve's instructions require Secure Boot to be off; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://help.steampowered.com/en/faqs/view/65B4-2AA3-5F37-4227",
        name: "steamos-recovery-*.img",
        verify: L(
          "İmajı yalnızca Valve'nin Steam Support sayfasından indirin. Steam Deck için 'SteamOS Recovery Image', diğer AMD cihazlar için 'Deck/Machine/PC' imajını seçin.",
          "Download the image only from Valve's Steam Support page. Pick the SteamOS Recovery Image for Steam Deck and the Deck/Machine/PC image for other AMD devices."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("uyumluluk", "cpu", "Desteklenen donanım ve sınırlar", "Supported hardware and limits", [
          D.p(
            "SteamOS 3 resmî olarak Steam Deck, Steam Machine ve Lenovo Legion Go S üzerinde gelir. Valve, AMD grafik birimli diğer el konsolları ve masaüstü PC'ler için beta düzeyinde destek sunar. Kurulumdan önce cihazınızın uyumlu olduğundan emin olun.",
            "SteamOS 3 officially ships on Steam Deck, Steam Machine and Lenovo Legion Go S. Valve offers beta-level support for other AMD-powered handhelds and desktop PCs. Confirm your device is compatible before installing."
          ),
          D.table(["Bileşen", "Desteklenen", "Desteklenmeyen"], ["Component", "Supported", "Not supported"], [
            ["Grafik", "AMD Radeon (entegre veya ayrık)", "NVIDIA, Intel"],
            ["Depolama", "NVMe SSD", "SATA HDD/SSD, eMMC"],
            ["Önyükleme", "UEFI, Secure Boot kapalı", "Legacy BIOS"],
            ["Çift önyükleme", "Resmî olarak yok (cihazın tamamı silinir)", "Windows ile yan yana kurulum"]
          ], [
            ["Graphics", "AMD Radeon (integrated or discrete)", "NVIDIA, Intel"],
            ["Storage", "NVMe SSD", "SATA HDD/SSD, eMMC"],
            ["Boot", "UEFI with Secure Boot off", "Legacy BIOS"],
            ["Dual boot", "Not officially supported (entire device is wiped)", "Installing alongside Windows"]
          ]),
          D.callout("warn", "Kurulum cihazın tamamını siler", "Installation wipes the entire device", "SteamOS kurulumunda ayrı bölüm seçemezsiniz; dahili depolamadaki Windows, oyunlar ve dosyalar dahil her şey silinir. Önce yedek alın. Steam Deck'te de kurtarma imajı cihazı tamamen yeniden yazar.", "The SteamOS installer does not offer partition selection; everything on the internal storage including Windows, games and files is erased. Back up first. On the Steam Deck the recovery image also rewrites the whole device.")
        ]),
        D.section("kurulum", "download", "SteamOS kurulumu", "Installing SteamOS", [
          D.code("USB'yi hazırlama", "Preparing the USB drive", "lsblk\nsudo dd if=steamos-recovery.img of=/dev/sdX bs=4M status=progress oflag=sync conv=fsync", "Windows'ta Rufus, macOS/Linux'ta balenaEtcher da kullanılabilir. En az 8 GB USB gerekir.", "Rufus on Windows or balenaEtcher on macOS/Linux also work. An 8 GB USB drive is required."),
          D.steps([
            ["Cihazı kapatın, USB'yi takın ve BIOS/UEFI'de Secure Boot'u kapatıp önyükleme menüsünden USB'yi seçin.", "Power off, attach the USB, disable Secure Boot in BIOS/UEFI and boot the USB from the boot menu."],
            ["Canlı masaüstü açılana kadar bekleyin. Desteklenen bir AMD sistemde bu 1–3 dakika sürebilir.", "Wait for the live desktop. On a supported AMD system this can take 1–3 minutes."],
            ["Masaüstündeki 'Wipe Device & Install SteamOS' kısayolunu çift tıklayın ve uyarıyı onaylayın.", "Double-click 'Wipe Device & Install SteamOS' and confirm the warning."],
            ["Kurulum tamamlanınca yeniden başlatmayı seçin ve USB'yi çıkarın.", "When installation finishes choose reboot and remove the USB drive."],
            ["İlk açılışta dil, saat dilimi, Wi-Fi ve Steam hesabı adımlarını tamamlayın.", "Complete language, timezone, Wi-Fi and Steam account steps on first boot."]
          ]),
          D.callout("info", "Steam Deck'te kurtarma", "Recovery on the Steam Deck", "Steam Deck'te kurtarma imajından 'Reimage Steam Deck' seçeneği cihazı fabrika durumuna döndürür. Yalnızca sistem açılmıyorsa veya temiz kurulum istiyorsanız kullanın; microSD karttaki oyunlar silinmez.", "On the Steam Deck the 'Reimage Steam Deck' option restores the device to factory state. Use it only if the system will not boot or you want a clean install; games on the microSD card are not erased.")
        ]),
        D.section("masaustu", "monitor", "Oyun modu, masaüstü modu ve günlük kullanım", "Gaming Mode, Desktop Mode and daily use", [
          D.p(
            "SteamOS iki arayüzle gelir: gamepad ile kullanılan Oyun Modu ve KDE Plasma tabanlı Masaüstü Modu. Masaüstü Modu'na geçmek için güç menüsünden 'Masaüstüne Geç' seçeneğini kullanın (Steam Deck'te güç tuşuna basılı tutun).",
            "SteamOS has two interfaces: Gaming Mode for gamepad use and KDE Plasma-based Desktop Mode. Switch to Desktop Mode from the power menu (hold the power button on Steam Deck)."
          ),
          D.code("Masaüstü modunda Flatpak ve araçlar", "Flatpak and tools in Desktop Mode", "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo\nflatpak install flathub org.mozilla.firefox\nsudo passwd", "Masaüstü modunda uygulamaları Discover mağazasından veya Flatpak ile kurun. sudo kullanmak için önce passwd ile parola belirleyin.", "In Desktop Mode install apps from Discover or with Flatpak. Set a password with passwd before using sudo."),
          D.code("Kök dosya sistemi ve geliştirici seçenekleri", "Root filesystem and developer options", "sudo steamos-readonly status\nsudo steamos-readonly disable\nsudo pacman-key --init\nsudo pacman-key --populate archlinux", "Kök dosya sistemini yalnızca gerekliyse açın; sistem güncellemeleri bu değişiklikleri sıfırlar.", "Only unlock the root filesystem when necessary; system updates reset these changes."),
          D.callout("tip", "Steam ve Proton", "Steam and Proton", "Steam ayarlarında Steam Play'yi tüm oyunlar için etkinleştirerek Proton sürümünü seçebilirsiniz. Oyun kayıtlarınızı Steam Cloud dışında da yedeklemeyi alışkanlık edinin.", "Enable Steam Play for all titles in Steam settings to choose a Proton version. Back up game saves beyond Steam Cloud as a habit.")
        ])
      ],
      drivers: {
        intro: L(
          "SteamOS AMD Mesa ve Vulkan sürücülerini imajla birlikte getirir; ek sürücü kurulumu genelde gerekmez. Wi-Fi, Bluetooth ve ses donanımı sürücü çekirdek içinde olduğundan uyumluluk donanıma bağlıdır.",
          "SteamOS includes AMD Mesa and Vulkan drivers in the image; extra driver installation is usually unnecessary. Wi-Fi, Bluetooth and audio support depends on in-kernel drivers and hardware compatibility."
        ),
        rows: [
          { label: L("Sürücü ve sistem bilgisi", "Driver and system info"), text: L("Masaüstü modunda Konsole'da vulkaninfo --summary, lspci -k ve inxi -Fxz komutlarıyla donanımın tanındığını doğrulayın.", "In Desktop Mode verify hardware recognition with vulkaninfo --summary, lspci -k and inxi -Fxz in Konsole.") },
          { label: L("Yazıcı ve Bluetooth", "Printing and Bluetooth"), text: L("Bluetooth Masaüstü Modu'nda sistem ayarlarından yönetilir. Yazıcı eklemek için KDE Ayarlar > Yazıcılar bölümünü kullanın; sürücü paketleri için steamos-readonly açmanız gerekebilir.", "Bluetooth is managed in Desktop Mode system settings. Add printers from KDE Settings > Printers; driver packages may require unlocking steamos-readonly.") }
        ]
      },
      pkg: "steam",
      apps: ["firefox", "keepassxc", "thunderbird", "vscodium", "obs-studio"],
      post: [
        L("Steam Ayarları > Sistem > Yazılım Güncellemeleri'nden güncellemeleri denetleyin.", "Check for updates in Steam Settings > System > Software Updates."),
        L("Steam Deck'te microSD kartı biçimlendirip oyunları oraya kurabilirsiniz.", "On Steam Deck you can format a microSD card and install games there."),
        L("Masaüstü modunda önemli dosyalarınızı şifreli bir depoda tutun.", "Keep important files in an encrypted store in Desktop Mode.")
      ],
      problems: [
        { title: L("Kurulumdan sonra siyah ekran / açılış döngüsü", "Black screen or boot loop after installation"), text: L("Cihazın AMD grafik ve NVMe koşullarını karşıladığından emin olun. Önyükleme menüsünden önceki SteamOS imajını (A/B yuvaları) seçmeyi deneyin; Steam Deck'te güç tuşuna basılı tutup önyükleme menüsünü açın.", "Make sure the device meets AMD graphics and NVMe requirements. Try booting the previous SteamOS image (A/B slots) from the boot menu; on Steam Deck hold the power button to open the boot menu.") },
        { title: L("Wi-Fi veya Bluetooth çalışmıyor", "Wi-Fi or Bluetooth does not work"), text: L("Valve'nin destek listesindeki donanım uyumluluğunu kontrol edin. Yeni donanımlarda SteamOS imajındaki çekirdek sürücüsü eksik olabilir; Masaüstü Modu'nda güncellemeleri yükleyip yeniden deneyin. Desteklenmeyen kartlar için Bazzite gibi alternatifler daha uygun olabilir.", "Check hardware compatibility in Valve's support list. Newer hardware may lack a kernel driver in this SteamOS image; install updates in Desktop Mode and retry. For unsupported cards alternatives such as Bazzite may fit better.") },
        { title: L("Masaüstü modunda sudo parola soruyor", "sudo asks for a password in Desktop Mode"), text: L("SteamOS'ta ilk kullanımda parola tanımlı değildir. Konsole açıp passwd komutuyla kullanıcı parolanızı belirleyin.", "SteamOS has no password set initially. Open Konsole and set your user password with passwd.") }
      ],
      docs: [
        { label: L("Valve SteamOS kurulum ve kurtarma", "Valve SteamOS installation and recovery"), href: "https://help.steampowered.com/en/faqs/view/65B4-2AA3-5F37-4227", text: L("Resmî imaj bağlantısı ve adımlar.", "Official image download and steps.") },
        { label: L("SteamOS destek sayfası", "SteamOS support page"), href: "https://help.steampowered.com/en/faqs/view/1B71-EDF2-EB6D-2BB3", text: L("Kurtarma ve destek yanıtları.", "Recovery and support answers.") }
      ]
    }
  ]);
})();
