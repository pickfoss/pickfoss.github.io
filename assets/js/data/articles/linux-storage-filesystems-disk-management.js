window.LP = window.LP || {};

(function () {
  "use strict";

  function L(tr, en) {
    return { tr: tr, en: en };
  }

  function p(tr, en) {
    return { type: "p", text: L(tr, en) };
  }

  function checklist(items) {
    return {
      type: "checklist",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function bulletList(items) {
    return {
      type: "list",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function steps(items) {
    return {
      type: "steps",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function code(labelTr, labelEn, text, noteTr, noteEn) {
    return {
      type: "code",
      label: L(labelTr, labelEn),
      text: text,
      note: L(noteTr || "", noteEn || "")
    };
  }

  function callout(tone, titleTr, titleEn, textTr, textEn) {
    return {
      type: "callout",
      tone: tone,
      title: L(titleTr, titleEn),
      text: L(textTr, textEn)
    };
  }

  function table(headersTr, headersEn, rowsTr, rowsEn) {
    return {
      type: "table",
      headers: L(headersTr, headersEn),
      rows: L(rowsTr, rowsEn)
    };
  }

  function ext(href, label, textTr, textEn) {
    return {
      href: href,
      external: true,
      label: label,
      text: L(textTr, textEn)
    };
  }

  function pageLink(page, id, labelTr, labelEn, textTr, textEn) {
    var item = { page: page, label: L(labelTr, labelEn), text: L(textTr, textEn) };
    if (id) item.id = id;
    return item;
  }

  function links(titleTr, titleEn, items) {
    var block = { type: "links", items: items };
    if (titleTr || titleEn) block.title = L(titleTr, titleEn);
    return block;
  }

  function videos(titleTr, titleEn, textTr, textEn, items) {
    var block = { type: "videos", items: items };
    if (titleTr || titleEn) block.title = L(titleTr, titleEn);
    if (textTr || textEn) block.text = L(textTr, textEn);
    return block;
  }

  function video(id, titleTr, titleEn, sourceTr, sourceEn, descTr, descEn) {
    return {
      id: id,
      url: "https://www.youtube.com/watch?v=" + id,
      title: L(titleTr, titleEn),
      source: L(sourceTr, sourceEn),
      description: L(descTr, descEn)
    };
  }

  function section(id, icon, titleTr, titleEn, blocks) {
    return {
      id: id,
      icon: icon,
      title: L(titleTr, titleEn),
      blocks: blocks
    };
  }

  var guideStorage = {
    id: "linux-storage-filesystems-disk-management",
    category: "terminal-containers",
    order: 40,
    icon: "database",
    tone: "plum",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 52,
    level: L("İleri", "Advanced"),
    title: L(
      "Linux Depolama, Dosya Sistemleri ve Disk Yönetimi: Btrfs, ext4, ZFS, LUKS Şifreleme ve Otomatik Yedekleme",
      "Linux Storage, Filesystems & Disk Management: Btrfs, ext4, ZFS, LUKS Encryption & Automated Backups"
    ),
    summary: L(
      "Blok aygıtlarından GPT bölümlemeye, ext4/Btrfs/ZFS karşılaştırmasından LVM ve LUKS2 şifrelemeye, fstab ve mount güvenliğinden restic/Borg/Btrfs send/ZFS send ile otomatik yedeklemeye, SMART izlemeden veri kaybı olmadan sorun gidermeye kadar kapsamlı ileri seviye depolama rehberi.",
      "A comprehensive advanced storage guide covering block devices to GPT partitioning, ext4/Btrfs/ZFS comparison, LVM and LUKS2 encryption, fstab and mount safety, automated backups with restic/Borg/Btrfs send/ZFS send, SMART monitoring and troubleshooting without data loss."
    ),
    highlights: L(
      [
        "Doğru diski tanıma, GPT/MBR farkları ve güvenli bölümleme",
        "ext4, Btrfs ve ZFS'nin iç yapısı, snapshots, send/receive ve RAID uyarıları",
        "LVM ile esnek birim yönetimi, çevrimiçi büyütme ve snapshot sınırları",
        "LUKS2 ile disk şifreleme, başlık yedeği, crypttab ve kurtarma",
        "fstab, systemd mount birimleri, 3-2-1 yedekleme ve geri yükleme testi"
      ],
      [
        "Identify the right disk, GPT/MBR differences and safe partitioning",
        "Internals of ext4, Btrfs and ZFS, snapshots, send/receive and RAID caveats",
        "Flexible volume management with LVM, online growth and snapshot limits",
        "Disk encryption with LUKS2, header backup, crypttab and recovery",
        "fstab, systemd mount units, 3-2-1 backups and restore testing"
      ]
    ),
    tags: L(
      ["Linux", "Depolama", "Dosya sistemi", "Btrfs", "ext4", "ZFS", "LUKS", "LVM", "Yedekleme", "Restic"],
      ["Linux", "Storage", "Filesystem", "Btrfs", "ext4", "ZFS", "LUKS", "LVM", "Backup", "Restic"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Depolama yığınına bakış ve veri kaybına karşı ilk kurallar",
        "An overview of the storage stack and first rules against data loss",
        [
          p(
            `Linux'ta bir dosyanın diske yazılması birkaç katmandan geçer: fiziksel disk veya NVMe aygıtı, bölüm tablosu (GPT/MBR), isteğe bağlı mantıksal birim yöneticisi (LVM), isteğe bağlı şifreleme katmanı (LUKS/dm-crypt), dosya sistemi (ext4, Btrfs, XFS, ZFS) ve bağlama noktası (mount). Her katman kendi aracını ve kendi hata türünü getirir. Bu rehber her katmanı ayrı ayrı ele alır, ancak dikkat: buradaki komutların çoğu yanlış aygıt adı verildiğinde diski geri dönüşsüz biçimde siler.`,
            `Writing a file to disk on Linux passes through several layers: the physical disk or NVMe device, the partition table (GPT/MBR), optional logical volume management (LVM), optional encryption (LUKS/dm-crypt), the filesystem (ext4, Btrfs, XFS, ZFS) and the mount point. Each layer brings its own tools and failure modes. This guide covers each layer separately, but note: most commands here irreversibly destroy the disk if you supply the wrong device name.`
          ),
          p(
            `Çalışma kuralı basittir: önce tanı, sonra yedek, sonra tek bir değişiklik, sonra doğrulama. Bir disk işlemine başlamadan önce lsblk ve findmnt çıktısını kaydedin, önemli verilerin başka bir fiziksel ortamda kopyası olduğundan emin olun ve mümkünse sanal makinede veya yedek bir aygıtta deneme yapın.`,
            `The working rule is simple: identify first, back up second, make one change, then verify. Before a disk operation, save the output of lsblk and findmnt, make sure important data has a copy on another physical medium and, where possible, rehearse on a virtual machine or spare device.`
          ),
          callout(
            "warn",
            "Yanlış aygıt adı geri döndürülemez veri kaybıdır",
            "The wrong device name means irreversible data loss",
            `Komutları kopyalarken /dev/sda, /dev/sdb veya /dev/nvme0n1 gibi adları kendi sisteminize göre değiştirdiğinizden emin olun. Kalıcı yapılandırmalarda aygıt adı yerine /dev/disk/by-id veya UUID kullanın; böylece yeniden başlatmada veya yeni disk takıldığında adlar karışmaz.`,
            `When copying commands, make sure you replace names such as /dev/sda, /dev/sdb or /dev/nvme0n1 with your own system's devices. In persistent configuration use /dev/disk/by-id or UUID instead of device names so names do not swap after a reboot or a new disk.`
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "linux-backup-and-data-recovery",
              "Linux yedekleme ve veri kurtarma",
              "Linux backup and data recovery",
              "Restic, Borg, Timeshift, SnapRAID ve kurtarma senaryoları.",
              "Restic, Borg, Timeshift, SnapRAID and recovery scenarios."
            ),
            pageLink(
              "article",
              "virtual-machines-kvm-qemu-gpu-passthrough",
              "KVM/QEMU ve GPU geçişi",
              "KVM/QEMU and GPU passthrough",
              "Sanal diskler, qcow2 ve depolama havuzları.",
              "Virtual disks, qcow2 and storage pools."
            ),
            pageLink(
              "article",
              "linux-installation-guide",
              "Linux kurulumuna detaylı başlangıç",
              "A detailed guide to installing Linux",
              "Bölümleme, EFI, swap ve kurulum diskleri.",
              "Partitioning, EFI, swap and installation disks."
            ),
            pageLink(
              "article",
              "advanced-network-security-lab-guide",
              "İleri ağ güvenliği laboratuvarı",
              "Advanced network security lab",
              "Yedek sunucusu, izole depolama ve 3-2-1 kuralı.",
              "Backup server, isolated storage and the 3-2-1 rule."
            )
          ])
        ]
      ),
      section(
        "discovery",
        "search",
        "Aygıtları tanıma: hangi disk, hangi bölüm, hangi dosya sistemi?",
        "Identifying devices: which disk, which partition, which filesystem?",
        [
          p(
            `Bir disk işlemine başlamadan önce sistemde kaç disk olduğunu, hangi bölümlerin bağlı olduğunu ve her birinin ne işe yaradığını netleştirin. lsblk ağaç yapısını ve bağlama noktalarını gösterir; findmnt aktif bağlamaları, blkid ise dosya sistemi UUID ve türlerini listeler. Kalıcı yapılandırmada kullanacağınız kalıcı aygıt kimliği /dev/disk/by-id altındadır.`,
            `Before any disk operation, establish how many disks the system has, which partitions are mounted and what each is used for. lsblk shows the tree and mount points; findmnt lists active mounts, and blkid lists filesystem UUIDs and types. The stable device identifier you use in persistent configuration lives under /dev/disk/by-id.`
          ),
          code(
            "Disk, bölüm, bağlama ve UUID envanterini çıkarma",
            "Producing an inventory of disks, partitions, mounts and UUIDs",
            `lsblk -o NAME,SIZE,TYPE,FSTYPE,FSVER,LABEL,UUID,MOUNTPOINTS,MODEL,SERIAL,ROTA
sudo fdisk -l
sudo parted -l
sudo blkid
findmnt --real
findmnt -T /srv
ls -l /dev/disk/by-id | grep -v -E "part|wwn"
sudo smartctl -a /dev/nvme0n1 | head -n 40
sudo smartctl -a /dev/sda | head -n 40
cat /proc/partitions`,
            `Bu çıktıları bir dosyaya yönlendirip saklayın. Özellikle /dev/sdX adları sisteme yeni disk takıldığında veya farklı önyükleme sırasında değişebilir; fstab, crypttab ve komutlarda /dev/disk/by-id veya PARTUUID/UUID kullanın.`,
            `Redirect this output to a file and keep it. In particular /dev/sdX names can change when a new disk is attached or boot order differs; use /dev/disk/by-id or PARTUUID/UUID in fstab, crypttab and commands.`
          ),
          table(
            ["Aygıt adı", "Anlamı", "Kalıcı kimlik örneği"],
            ["Device name", "Meaning", "Stable identifier example"],
            [
              ["/dev/sda", "SATA/SAS/USB disk (tüm disk)", "/dev/disk/by-id/ata-..."],
              ["/dev/sda1", "İlk bölüm", "/dev/disk/by-id/ata-...-part1 veya UUID"],
              ["/dev/nvme0n1", "NVMe disk", "/dev/disk/by-id/nvme-..."],
              ["/dev/nvme0n1p1", "NVMe ilk bölüm", "/dev/disk/by-id/nvme-...-part1"],
              ["/dev/mapper/...", "LUKS veya LVM sanal aygıtı", "UUID veya /dev/vg/lv"],
              ["/dev/loop0", "Döngü aygıtı, squashfs veya imaj", "Genellikle geçici"]
            ],
            [
              ["/dev/sda", "SATA/SAS/USB disk (whole disk)", "/dev/disk/by-id/ata-..."],
              ["/dev/sda1", "First partition", "/dev/disk/by-id/ata-...-part1 or UUID"],
              ["/dev/nvme0n1", "NVMe disk", "/dev/disk/by-id/nvme-..."],
              ["/dev/nvme0n1p1", "First NVMe partition", "/dev/disk/by-id/nvme-...-part1"],
              ["/dev/mapper/...", "LUKS or LVM virtual device", "UUID or /dev/vg/lv"],
              ["/dev/loop0", "Loop device, squashfs or image", "Usually temporary"]
            ]
          ),
          callout(
            "tip",
            "Diskin fiziksel kimliğini etiketleyin",
            "Label the physical identity of the disk",
            `Çok diskli sistemlerde karışıklığı önlemek için lsblk çıktısındaki SERIAL ve MODEL bilgisini not edin veya diskin seri numarasını etiketleyin. Sunucuda sökülecek diski belirlerken /dev/sdX adı yerine by-id yolu ve seri numarası kullanın.`,
            `To avoid confusion on multi-disk systems, note SERIAL and MODEL from lsblk or label the drive's serial number. When choosing a disk to remove on a server, use the by-id path and serial number rather than /dev/sdX.`
          )
        ]
      ),
      section(
        "partitioning",
        "grid-2x2",
        "GPT bölümleme ve dosya sistemi oluşturma: güvenli sıra",
        "GPT partitioning and filesystem creation: the safe sequence",
        [
          p(
            `Modern UEFI sistemlerde GPT bölüm tablosu kullanılır. GPT, MBR'nin 2 TB sınırını aşar, bölüm adları ve GUID türlerini destekler ve birincil bölüm sayısı sınırı koymaz. UEFI önyükleme için EFI System Partition (ESP) olarak 512 MB-1 GB arası FAT32 bir bölüm gerekir; kök dosya sistemi, ayrı veri bölümü ve isteğe bağlı takas bölümü bunu izler.`,
            `Modern UEFI systems use the GPT partition table. GPT overcomes the 2 TB limit of MBR, supports partition names and GUID types and does not limit primary partitions. UEFI boot needs a 512 MB to 1 GB FAT32 partition marked as EFI System Partition (ESP); the root filesystem, a separate data partition and an optional swap partition follow.`
          ),
          table(
            ["Bölüm", "Boyut", "Tür / kod", "Dosya sistemi", "Amaç"],
            ["Partition", "Size", "Type / code", "Filesystem", "Purpose"],
            [
              ["1", "1 GB", "EFI System (ef00 / EF00)", "FAT32", "UEFI önyükleme dosyaları"],
              ["2", "40-100 GB", "Linux filesystem (8300)", "ext4 veya Btrfs", "Kök dosya sistemi /"],
              ["3", "Kalan alan", "Linux filesystem (8300)", "Btrfs/ZFS/ext4/LUKS+LVM", "Veri, sanal makineler, yedek"],
              ["İsteğe bağlı", "4-16 GB", "Linux swap (8200)", "swap", "Hibernation veya acil takas"]
            ],
            [
              ["1", "1 GB", "EFI System (ef00 / EF00)", "FAT32", "UEFI boot files"],
              ["2", "40-100 GB", "Linux filesystem (8300)", "ext4 or Btrfs", "Root filesystem /"],
              ["3", "Remaining", "Linux filesystem (8300)", "Btrfs/ZFS/ext4/LUKS+LVM", "Data, virtual machines, backup"],
              ["Optional", "4-16 GB", "Linux swap (8200)", "swap", "Hibernation or emergency swap"]
            ]
          ),
          code(
            "GPT bölümlerini sgdisk ile oluşturma ve doğrulama",
            "Creating and verifying GPT partitions with sgdisk",
            `lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS,MODEL /dev/nvme0n1
sudo sgdisk --print /dev/nvme0n1
sudo sgdisk --zap-all /dev/nvme0n1
sudo sgdisk -n 1:0:+1G -t 1:ef00 -c 1:EFI /dev/nvme0n1
sudo sgdisk -n 2:0:+80G -t 2:8300 -c 2:root /dev/nvme0n1
sudo sgdisk -n 3:0:0 -t 3:8300 -c 3:data /dev/nvme0n1
sudo partprobe /dev/nvme0n1
sudo udevadm settle
lsblk -f /dev/nvme0n1
sudo sgdisk --verify /dev/nvme0n1`,
            `sgdisk --zap-all mevcut tüm bölümleri ve imzaları siler; bu diskin boş olduğundan veya verilerin yedeklendiğinden kesin emin olun. partprobe ve udevadm settle yeni bölüm aygıtlarının çekirdek tarafından tanınmasını bekler.`,
            `sgdisk --zap-all erases all existing partitions and signatures; be absolutely sure the disk is empty or backed up. partprobe and udevadm settle wait for the kernel to recognise the new partition devices.`
          ),
          code(
            "Bölümleri biçimlendirme ve kalıcı yol ile bağlama",
            "Formatting partitions and mounting with a persistent path",
            `sudo mkfs.vfat -F 32 -n EFI /dev/nvme0n1p1
sudo mkfs.ext4 -L data -m 1 /dev/nvme0n1p3
sudo mkdir -p /mnt/data
sudo mount /dev/disk/by-id/nvme-EXAMPLE-part3 /mnt/data
findmnt /mnt/data
sudo blkid /dev/nvme0n1p1 /dev/nvme0n1p3
sudo fsck -n /dev/nvme0n1p3`,
            `Kök dosya sistemi yerine ayrı veri bölümünü biçimlendiriyoruz. mkfs komutları o bölümdeki tüm veriyi siler; yanlış bölüm numarası kullanmayın. UEFI bölümünü biçimlendirdikten sonra mevcut EFI dosyalarınızı kaybetmemek için yalnızca yeni kurulumda veya doğru bölümde biçimlendirin.`,
            `We format a separate data partition rather than the root filesystem. mkfs commands erase all data on that partition; avoid the wrong partition number. After formatting the UEFI partition, be careful not to lose existing EFI files; only format it on a new install or the correct partition.`
          ),
          callout(
            "warn",
            "wipefs ve mkfs geri dönüşü yoktur",
            "wipefs and mkfs are irreversible",
            `Bir bölümde eski dosya sistemi imzaları kalması yeni dosya sisteminin tanınmamasına neden olabilir; wipefs -a bölüm imzalarını temizler ama yalnızca doğru bölümde ve yedekten sonra kullanılmalıdır. Komutu çalıştırmadan önce lsblk çıktısında hedefin bağlı olmadığını doğrulayın.`,
            `Old filesystem signatures left on a partition can prevent the new filesystem from being recognised; wipefs -a clears partition signatures but must only be used on the correct partition after a backup. Before running it, confirm in lsblk that the target is not mounted.`
          )
        ]
      ),
      section(
        "ext4",
        "folder",
        "ext4: olgun, öngörülebilir ve bakımı kolay",
        "ext4: mature, predictable and easy to maintain",
        [
          p(
            `ext4, Linux'un en yaygın kullanılan dosya sistemidir. Günlükleme (journaling) ile ani kapanmalarda tutarlılık sağlar, sonlu (extent) tabanlı dosya düzeni büyük dosyalarda performanslıdır, çevrimiçi büyütme ve küçültme (küçültme çevrimdışı) destekler. Hata ayıklama araçları olgun ve çok iyi belgelenmiştir. Btrfs veya ZFS'nin snapshot, checksum ve send/receive gibi gelişmiş özelliklerine ihtiyacınız yoksa ext4 hâlâ güvenli bir varsayılandır.`,
            `ext4 is the most widely used Linux filesystem. Journaling provides consistency after sudden power loss, extent-based allocation performs well on large files and it supports online growth and offline shrinking. Its debugging tools are mature and very well documented. If you do not need advanced features of Btrfs or ZFS such as snapshots, checksums and send/receive, ext4 remains a safe default.`
          ),
          code(
            "ext4 dosya sistemini inceleme, denetleme ve güvenli büyütme",
            "Inspecting, checking and safely growing an ext4 filesystem",
            `sudo tune2fs -l /dev/nvme0n1p3 | grep -E "Filesystem volume name|Filesystem UUID|Filesystem features|Block count|Free blocks|Mount count|Last checked"
sudo dumpe2fs -h /dev/nvme0n1p3 | head -n 40
sudo fsck -n /dev/nvme0n1p3
sudo umount /mnt/data
sudo e2fsck -f -y /dev/nvme0n1p3
sudo mount /mnt/data
sudo lvextend -r -l +100%FREE /dev/vgdata/lvdata
sudo resize2fs /dev/mapper/vgdata-lvdata
df -hT /mnt/data`,
            `e2fsck yalnızca bağlı olmayan bir dosya sisteminde çalıştırılmalıdır; -n yalnızca kontrol eder, -y soruları evet sayar. resize2fs çevrimiçi büyütme yapabilir ancak LVM veya bölüm genişletmesi önce yapılmalıdır. Shrink işlemi veri kaybı riski taşır ve mutlaka çevrimdışı yapılmalıdır.`,
            `e2fsck must only run on an unmounted filesystem; -n only checks and -y answers yes to prompts. resize2fs can grow online but the LVM volume or partition must be expanded first. Shrinking carries data loss risk and must be done offline.`
          ),
          p(
            `ext4 bağlama seçeneklerinde noatime gereksiz yazmaları azaltır, errors=remount-ro hata durumunda dosya sistemini salt okunur yapar ve data=ordered varsayılan güvenli günlükleme modudur. SSD'lerde TRIM için fstrim.timer'ı açık tutun; periyodik fstrim, sürekli discard bağlama seçeneğinden daha öngörülebilirdir.`,
            `In ext4 mount options, noatime reduces unnecessary writes, errors=remount-ro remounts read-only on errors and data=ordered is the safe default journaling mode. On SSDs keep fstrim.timer enabled for TRIM; periodic fstrim is more predictable than the continuous discard mount option.`
          )
        ]
      ),
      section(
        "btrfs",
        "layers",
        "Btrfs: copy-on-write, alt birimler, snapshot ve gönderme",
        "Btrfs: copy-on-write, subvolumes, snapshots and send/receive",
        [
          p(
            `Btrfs, copy-on-write (CoW) yapısıyla çalışan modern bir dosya sistemidir. Veri ve üst veri blokları değiştirilmeden önce yeni yerlere yazılır; bu sayede anlık görüntüler (snapshot) neredeyse anında alınır ve az yer kaplar. Alt birimler (subvolume) tek bir havuz içinde bağımsız dizin ağaçları oluşturur; snapshots, send/receive ve farklı bağlama seçenekleri alt birim düzeyinde uygulanır.`,
            `Btrfs is a modern filesystem built on copy-on-write (CoW). Data and metadata blocks are written to new locations before the old ones are released; snapshots are therefore nearly instant and use little space. Subvolumes create independent directory trees inside one pool; snapshots, send/receive and different mount options apply at subvolume level.`
          ),
          code(
            "Btrfs dosya sistemi, alt birim, snapshot ve scrub işlemleri",
            "Btrfs filesystem, subvolume, snapshot and scrub operations",
            `sudo mkfs.btrfs -f -L data /dev/disk/by-id/nvme-EXAMPLE-part3
sudo mkdir -p /mnt/data
sudo mount -o compress=zstd:3,noatime,space_cache=v2 /dev/disk/by-id/nvme-EXAMPLE-part3 /mnt/data
sudo btrfs subvolume create /mnt/data/@data
sudo btrfs subvolume create /mnt/data/@snapshots
sudo btrfs subvolume snapshot -r /mnt/data/@data /mnt/data/@snapshots/2026-12-27
sudo btrfs filesystem usage /mnt/data
sudo btrfs filesystem df /mnt/data
sudo btrfs device stats /mnt/data
sudo btrfs scrub start -B /mnt/data
sudo btrfs balance start -dusage=50 /mnt/data`,
            `Btrfs RAID5/6 uzun süre kararlı sayılmadı; kritik veride RAID1 veya RAID1C3 gibi aynalı profiller tercih edin. Balance komutu boş alanı yeniden düzenler; dolu bir dosya sisteminde önce btrfs filesystem usage çıktısını inceleyin ve gerekirse filtre kullanın.`,
            `Btrfs RAID5/6 has long been considered unstable; for critical data prefer mirrored profiles such as RAID1 or RAID1C3. The balance command redistributes free space; on a full filesystem inspect btrfs filesystem usage first and use filters if needed.`
          ),
          code(
            "Btrfs snapshot'ını uzak veya harici diske gönderme ve geri alma",
            "Sending a Btrfs snapshot to a remote or external disk and restoring",
            `sudo btrfs subvolume snapshot -r /mnt/data/@data /mnt/data/@snapshots/2026-12-28
sudo btrfs send /mnt/data/@snapshots/2026-12-28 | sudo btrfs receive /mnt/backup/btrfs/
sudo btrfs send -p /mnt/data/@snapshots/2026-12-27 /mnt/data/@snapshots/2026-12-28 | sudo btrfs receive /mnt/backup/btrfs/
sudo btrfs subvolume list /mnt/data
sudo btrfs subvolume delete /mnt/data/@snapshots/2026-12-20
sudo btrfs check --readonly /dev/nvme0n1p3`,
            `Gönderme işlemi için hedefte de Btrfs dosya sistemi bulunmalıdır. Artımlı send (-p) yalnızca üst snapshot hedefte aynı ada varsa çalışır; zincir bozulursa tam gönderim yapmanız gerekir. btrfs check --readonly bağlı olmayan aygıtta çalıştırılmalıdır; onarım komutlarını denemeden önce yedek alın.`,
            `Sending requires a Btrfs filesystem on the target too. Incremental send (-p) only works if the parent snapshot exists with the same name on the target; if the chain breaks you need a full send. btrfs check --readonly must run on an unmounted device; back up before trying repair commands.`
          ),
          callout(
            "warn",
            "Snapshot yedek değildir",
            "A snapshot is not a backup",
            `Aynı disk üzerindeki Btrfs snapshot'ı yanlışlıkla silinen dosyayı veya eski sürümü kurtarır; disk arızası, dosya sistemi bozulması veya fidye yazılımı aynı diski vurursa snapshot da kaybolur. Snapshot'ları düzenli olarak btrfs send/receive veya restic/Borg ile başka bir ortama taşıyın.`,
            `A Btrfs snapshot on the same disk recovers accidentally deleted files or old versions; if disk failure, filesystem corruption or ransomware hits the same disk the snapshot is lost too. Regularly ship snapshots to another medium with btrfs send/receive or restic/Borg.`
          )
        ]
      ),
      section(
        "zfs",
        "database",
        "ZFS: havuz, veri kümesi, checksum ve kurumsal özellikler",
        "ZFS: pools, datasets, checksums and enterprise features",
        [
          p(
            `ZFS bir dosya sistemi ve mantıksal birim yöneticisini tek çatı altında birleştirir. Disklere doğrudan havuz (pool) olarak sahip olur; zpool oluşturmadan önce diskleri donanım RAID denetleyicisinden geçirmek yerine JBOD/HBA modunda kullanmak gerekir. Her blok checksum ile korunur, snapshot ve klonlar ucuzdur, send/receive ile artımlı replikasyon yapılabilir ve yerel şifreleme desteklenir. Karşılığında RAM (ARC) tüketimi ve öğrenme eğrisi yüksektir.`,
            `ZFS combines a filesystem and logical volume manager under one roof. It owns disks directly as pools; before creating a zpool, expose disks in JBOD/HBA mode rather than through a hardware RAID controller. Every block is protected by a checksum, snapshots and clones are cheap, incremental replication works with send/receive and native encryption is available. In return, RAM (ARC) consumption and the learning curve are high.`
          ),
          code(
            "ZFS havuzu, veri kümesi, snapshot, scrub ve gönderme işlemleri",
            "ZFS pool, dataset, snapshot, scrub and send operations",
            `sudo apt install zfsutils-linux
ls -l /dev/disk/by-id | grep -E "wwn|ata|nvme"
sudo zpool create -o ashift=12 -O compression=lz4 -O atime=off tank mirror /dev/disk/by-id/ata-DISK1 /dev/disk/by-id/ata-DISK2
sudo zfs create tank/data
sudo zfs set quota=2T tank/data
sudo zpool status -v
sudo zpool list
sudo zfs list -o name,used,avail,refer,compression,quota,mountpoint
sudo zfs snapshot tank/data@2026-12-27
sudo zpool scrub tank
sudo zpool status -v tank
zfs list -t snapshot
sudo zfs destroy tank/data@2026-12-20`,
            `Linux'ta ZFS çekirdek modülü dağıtım dışı olduğundan zfs-dkms veya kutunun sağladığı zfsutils-linux paketini kurmak ve çekirdek güncellemelerinden sonra modülün derlendiğini doğrulamak gerekir. ARC belleği toplam RAM'in yarısına kadar büyüyebilir; sanal makine veya düşük RAM'li sistemde zfs_arc_max parametresiyle sınırlayın.`,
            `On Linux the ZFS kernel module is out-of-tree, so install zfs-dkms or the distribution's zfsutils-linux package and verify the module builds after kernel updates. ARC can grow up to half of total RAM; limit it with zfs_arc_max on VMs or low-RAM systems.`
          ),
          code(
            "ZFS snapshot'ını SSH üzerinden yedek havuza gönderme",
            "Sending a ZFS snapshot to a backup pool over SSH",
            `sudo zfs snapshot tank/data@2026-12-28
sudo zfs send -L -i tank/data@2026-12-27 tank/data@2026-12-28 | ssh backup@backup.example zfs receive -F backup/data
sudo zfs list -t snapshot -o name,used,creation tank/data
sudo zpool status -x tank
sudo zpool iostat -v tank 5
cat /proc/spl/kstat/zfs/arcstats | grep -E "size|hits|misses"
sudo zfs get all tank/data | grep -E "encryption|compression|atime|recordsize"`,
            `Artımlı gönderim (-i) yalnızca hedefte aynı üst snapshot varsa çalışır. ZFS şifrelemesi kullanıyorsanız zfs send -w veya -L seçeneklerinin anahtar yönetimiyle uyumunu kontrol edin; şifreli snapshot'ı başka havuza aktarırken anahtarın da güvenli biçimde yedeklenmesi gerekir.`,
            `Incremental send (-i) only works if the target has the same parent snapshot. If you use ZFS encryption check that -w or -L options align with your key management; when moving encrypted snapshots to another pool, back up the key securely too.`
          ),
          table(
            ["Özellik", "ext4", "Btrfs", "ZFS", "XFS"],
            ["Feature", "ext4", "Btrfs", "ZFS", "XFS"],
            [
              ["Olgunluk", "Çok yüksek", "Yüksek", "Yüksek (Linux'ta dış modül)", "Yüksek"],
              ["Snapshot", "Yok (LVM ile dolaylı)", "Yerel, anında", "Yerel, anında", "Yok"],
              ["Checksum / veri bütünlüğü", "Sınırlı (metadata)", "Veri + metadata", "Veri + metadata", "Metadata"],
              ["Dahili RAID", "Yok", "RAID0/1/10/1c3 (RAID5/6 dikkat)", "RAIDZ1/2/3, mirror", "Yok"],
              ["Şifreleme", "LUKS katmanıyla", "LUKS katmanıyla", "Yerel şifreleme", "LUKS katmanıyla"],
              ["Küçültme", "Çevrimdışı", "Çevrimiçi", "Veri kümesi yeniden oluşturma", "Yok"],
              ["Kullanım", "Genel amaçlı varsayılan", "Snapshot, yedek, masaüstü", "Sunucu, NAS, veri bütünlüğü", "Büyük dosyalar, RHEL varsayılanı"]
            ],
            [
              ["Maturity", "Very high", "High", "High (out-of-tree on Linux)", "High"],
              ["Snapshots", "None (indirect via LVM)", "Native, instant", "Native, instant", "None"],
              ["Checksum / integrity", "Limited (metadata)", "Data + metadata", "Data + metadata", "Metadata"],
              ["Built-in RAID", "None", "RAID0/1/10/1c3 (careful with RAID5/6)", "RAIDZ1/2/3, mirror", "None"],
              ["Encryption", "With LUKS layer", "With LUKS layer", "Native encryption", "With LUKS layer"],
              ["Shrinking", "Offline", "Online", "Dataset rebuild", "None"],
              ["Use case", "General-purpose default", "Snapshots, backup, desktop", "Server, NAS, data integrity", "Large files, RHEL default"]
            ]
          )
        ]
      ),
      section(
        "lvm",
        "box",
        "LVM: fiziksel birim, birim grubu ve mantıksal birimler",
        "LVM: physical volumes, volume groups and logical volumes",
        [
          p(
            `LVM, disk bölümlerini fiziksel birimlere (PV), bunları birim gruplarında (VG) havuzlar ve mantıksal birimler (LV) olarak keser. Bu soyutlama sayesinde dosya sistemlerini yeniden bölümlemeden büyütebilir, yeni disk ekleyebilir ve snapshot alabilirsiniz. Özellikle kök bölümünü LUKS + LVM üzerine kurmak, şifreli diskte esnek bölümleme sağlar.`,
            `LVM turns disk partitions into physical volumes (PV), pools them in volume groups (VG) and carves logical volumes (LV). This abstraction lets you grow filesystems without repartitioning, add new disks and take snapshots. In particular, putting the root partition on LUKS + LVM provides flexible partitioning on encrypted disks.`
          ),
          code(
            "LVM birim grubu oluşturma, mantıksal birim büyütme ve durum kontrolü",
            "Creating an LVM volume group, growing a logical volume and checking status",
            `sudo pvcreate /dev/disk/by-id/nvme-EXAMPLE-part3
sudo vgcreate vgdata /dev/disk/by-id/nvme-EXAMPLE-part3
sudo lvcreate -L 100G -n lvdata vgdata
sudo mkfs.ext4 -L lvdata /dev/vgdata/lvdata
sudo mkdir -p /mnt/data
sudo mount /dev/vgdata/lvdata /mnt/data
sudo pvs
sudo vgs -o +free_count,free_size
sudo lvs -a -o +devices,segtype
sudo lvextend -r -l +100%FREE /dev/vgdata/lvdata
df -hT /mnt/data
sudo lvcreate -s -L 10G -n lvdata-snap /dev/vgdata/lvdata`,
            `lvextend -r, dosya sistemini de büyütmek için uygun komutu (resize2fs, xfs_growfs, btrfs filesystem resize) çağırır. Klasik LVM snapshot'ı sabit boyutludur ve dolarsa geçersiz olur; uzun süreli yedek için uygun değildir. Thin pool kullanıyorsanız doluluk oranını ve metadata alanını ayrıca izleyin.`,
            `lvextend -r invokes the right filesystem grow command (resize2fs, xfs_growfs, btrfs filesystem resize). A classic LVM snapshot has a fixed size and becomes invalid when it fills; it is not suitable for long-term backups. If using a thin pool, monitor its usage and metadata space separately.`
          ),
          callout(
            "warn",
            "LVM snapshot'ı yedek yerine koymayın",
            "Do not use an LVM snapshot as a backup",
            `LVM snapshot'ı aynı birim grubunda yer alır ve ana birim bozulursa ondan etkilenebilir. Ayrıca snapshot dolarsa sessizce geçersiz hale gelir. Snapshot'ı yalnızca kısa süreli tutarlılık penceresi (örneğin veritabanı dumped alırken) için kullanın, kalıcı yedeği harici ortama alın.`,
            `An LVM snapshot lives in the same volume group and can be affected if the origin fails. Also a snapshot silently becomes invalid when it fills. Use snapshots only for short consistency windows (for example taking a database dump), and send permanent backups to external media.`
          )
        ]
      ),
      section(
        "luks",
        "lock",
        "LUKS2 şifreleme: format, açma, crypttab ve başlık yedeği",
        "LUKS2 encryption: format, open, crypttab and header backup",
        [
          p(
            `LUKS (Linux Unified Key Setup), disk ve bölümleri dm-crypt üzerinden şifrelemek için standart biçimdir. LUKS2, Argon2id anahtar türetme ve daha esnek başlık yapısı sunar. Şifreleme, bölümün ham içeriğini korur; üzerine ext4, Btrfs veya LVM koyabilirsiniz. Anahtar yönetimi kritik önemdedir: baş parola kaybolursa veya LUKS başlığı bozulursa veriler kurtarılamaz.`,
            `LUKS (Linux Unified Key Setup) is the standard format for encrypting disks and partitions through dm-crypt. LUKS2 offers Argon2id key derivation and a more flexible header layout. Encryption protects the raw contents of the partition; you can place ext4, Btrfs or LVM on top. Key management is critical: if the passphrase is lost or the LUKS header is damaged, the data cannot be recovered.`
          ),
          code(
            "LUKS2 bölümü oluşturma, açma, dosya sistemi kurma ve başlığı yedekleme",
            "Creating, opening and formatting a LUKS2 partition and backing up its header",
            `lsblk -o NAME,FSTYPE,SIZE,MOUNTPOINTS /dev/nvme0n1
sudo cryptsetup luksFormat --type luks2 --pbkdf argon2id --cipher aes-xts-plain64 --key-size 512 /dev/nvme0n1p3
sudo cryptsetup luksDump /dev/nvme0n1p3
sudo cryptsetup open /dev/nvme0n1p3 cryptdata
sudo mkfs.ext4 -L cryptdata /dev/mapper/cryptdata
sudo mkdir -p /mnt/cryptdata
sudo mount /dev/mapper/cryptdata /mnt/cryptdata
sudo chmod 700 /root
sudo cryptsetup luksHeaderBackup /dev/nvme0n1p3 --header-backup-file /root/luks-nvme0n1p3-header.img
sudo chmod 600 /root/luks-nvme0n1p3-header.img
sudo cryptsetup luksUUID /dev/nvme0n1p3`,
            `Başlık yedeği şifreli veriyi açmaz ama başlığı kurtarmak için gereklidir; bu dosyayı harici ve güvenli bir ortamda saklayın. Baş parolayı en az iki yere güvenli biçimde kaydedin; unutulan parola için kurtarma yoktur.`,
            `The header backup does not decrypt the data but is required to recover the header; store this file on external secure media. Store the passphrase securely in at least two places; there is no recovery for a forgotten passphrase.`
          ),
          code(
            "crypttab ve fstab ile açılışta şifreli birimi bağlama",
            "Mounting an encrypted volume at boot with crypttab and fstab",
            `sudo blkid /dev/nvme0n1p3
sudo blkid /dev/mapper/cryptdata
sudo tee -a /etc/crypttab >/dev/null <<'CONF'
cryptdata UUID=REPLACE-WITH-LUKS-UUID none luks,discard
CONF
sudo tee -a /etc/fstab >/dev/null <<'FSTAB'
UUID=REPLACE-WITH-FILESYSTEM-UUID /mnt/cryptdata ext4 defaults,noatime,nofail 0 2
FSTAB
sudo systemctl daemon-reload
sudo findmnt --verify
sudo mount -a
sudo cryptsetup status cryptdata
sudo cryptsetup luksDump /dev/nvme0n1p3 | grep -E "Version|Cipher|Key|PBKDF|Keyslots"`,
            `crypttab satırındaki UUID LUKS bölümünün UUID'sidir (lsblk -o UUID veya blkid /dev/nvme0n1p3); fstab satırındaki UUID ise açıldıktan sonra oluşan dosya sisteminin UUID'sidir. Parola yerine anahtar dosyası kullanacaksanız none yerine dosya yolunu yazın ve anahtar dosyasının izinlerini 400 yapın.`,
            `The UUID in crypttab is the LUKS partition UUID (lsblk -o UUID or blkid /dev/nvme0n1p3); the UUID in fstab is the filesystem UUID created after opening. If using a key file instead of a passphrase, replace none with the file path and set key file permissions to 400.`
          ),
          bulletList([
            ["Başlık yedeğini şifreli veriyle aynı diskte tutmayın; ayrı bir ortamda ve erişim kontrollü saklayın", "Do not keep the header backup on the same disk as the encrypted data; store it on separate media with access control"],
            ["Anahtar dosyası veya ek parola için cryptsetup luksAddKey komutunu kullanın; eski parolayı luksRemoveKey ile kaldırın", "Use cryptsetup luksAddKey for a key file or additional passphrase; remove old keys with luksRemoveKey"],
            ["discard/TRIM seçeneği SSD'de performans ve aşınma avantajı sağlar ama şifreli blokların diskte bırakılmasını azaltır; tehdit modelinize göre değerlendirin", "The discard/TRIM option helps SSD performance and wear but leaks which blocks are in use; evaluate against your threat model"],
            ["Hibernation kullanıyorsanız takas alanının da şifreli olması gerekir; aksi halde RAM içeriği şifresiz diske yazılır", "If you use hibernation the swap area must be encrypted too; otherwise RAM contents are written unencrypted to disk"]
          ])
        ]
      ),
      section(
        "mounting",
        "link",
        "fstab, mount seçenekleri ve systemd bağlama birimleri",
        "fstab, mount options and systemd mount units",
        [
          p(
            `fstab, açılışta hangi aygıtın nereye bağlanacağını ve hangi seçeneklerle bağlanacağını tanımlar. Hatalı bir fstab satırı sistemin açılmamasına yol açabileceği için değişiklikten önce kopya alın, UUID kullanın, veri disklerine nofail ekleyin ve mount -a ile mutlaka test edin. findmnt --verify komutu satırları ve aygıtların varlığını kontrol eder.`,
            `fstab defines which device mounts where at boot and with which options. A bad fstab line can prevent the system from booting, so back up before editing, use UUIDs, add nofail for data disks and always test with mount -a. The findmnt --verify command checks lines and device existence.`
          ),
          code(
            "fstab satırı örnekleri, doğrulama ve geri alma",
            "Example fstab lines, validation and rollback",
            `sudo cp /etc/fstab /etc/fstab.bak-$(date +%F)
sudo findmnt --verify
sudo mount -a
sudo systemctl daemon-reload
findmnt --real
sed -n '1,80p' /etc/fstab
cat /etc/fstab.bak-$(date +%F) | tail -n 10`,
            `Aşağıdaki örnek satırları kendi UUID değerlerinizle değiştirdikten sonra dosyaya ekleyin. nofail, aygıt açılışta yoksa sistemin beklemesini veya kurtarma moduna düşmesini engeller; x-systemd.automount ise bağlamayı ilk erişime erteler.`,
            `Replace the UUID values in the example lines below with your own before adding them. nofail prevents boot from waiting or dropping to emergency mode if the device is absent; x-systemd.automount defers the mount until first access.`
          ),
          code(
            "Ayrı veri bölümü ve şifreli birim için güvenli fstab satırları",
            "Safe fstab lines for a separate data partition and encrypted volume",
            `UUID=11111111-2222-3333-4444-555555555555 /mnt/data ext4 defaults,noatime,nofail 0 2
UUID=66666666-7777-8888-9999-000000000000 /mnt/cryptdata ext4 defaults,noatime,nofail 0 2
UUID=AAAAAAAA-BBBB-CCCC-DDDD-EEEEEEEEEEEE /mnt/vm btrfs defaults,noatime,compress=zstd:3,nofail 0 0
UUID=FFFFFFFF-0000-1111-2222-333333333333 /mnt/archive ext4 defaults,noatime,nofail,x-systemd.automount,x-systemd.device-timeout=10s 0 2`,
            `Bu satırlardaki UUID'ler yalnızca örnektir; gerçek değerleri blkid veya lsblk -o UUID ile öğrenin. Noktalı virgül, boşluk veya yanlış sütun sırası fstab'ı geçersiz kılar; her alan boşluk veya sekme ile ayrılır ve altı alan bulunur.`,
            `The UUIDs in these lines are examples only; obtain real values from blkid or lsblk -o UUID. Semicolons, spaces or wrong column order make fstab invalid; each field is separated by whitespace or tabs and there are six fields.`
          ),
          p(
            `Bağlama izinleri ve sahipliği de veri güvenliğinin parçasıdır: yeni bir veri bölümü root:root ve 755 ile gelir; uygulama kullanıcısının yazması gereken dizinlerde chown ve chmod ile en az ayrıcalık verin. systemd mount birimleri (.mount) daha karmaşık bağımlılık ve otomatik bağlama senaryolarında fstab'a alternatif olabilir; ancak tek bir aygıtı iki farklı mekanizmayla yönetmek çakışma yaratır.`,
            `Mount permissions and ownership are part of data security too: a new data partition comes as root:root with 755; on directories where an application user needs to write, grant least privilege with chown and chmod. systemd mount units (.mount) can be an alternative to fstab for complex dependencies and automount scenarios; however managing the same device with two mechanisms causes conflicts.`
          )
        ]
      ),
      section(
        "backup",
        "archive",
        "Otomatik yedekleme: 3-2-1 kuralı, restic, Borg ve systemd zamanlayıcıları",
        "Automated backups: the 3-2-1 rule, restic, Borg and systemd timers",
        [
          p(
            `Yedeklemenin altın kuralı 3-2-1'dir: verinin en az üç kopyası, iki farklı ortam (örneğin bilgisayar + harici disk/NAS) ve bir kopya başka bir konumda (çevrimdışı veya bulut). Snapshot ve RAID disk arızasına karşı yardımcı olur ama yanlışlıkla silme, fidye yazılımı, sel veya hırsızlığa karşı yedek değildir. Yedek ancak geri yükleme testi yapıldıysa güvenilirdir.`,
            `The golden rule of backup is 3-2-1: at least three copies of the data, two different media (for example computer + external disk/NAS) and one copy off-site (offline or cloud). Snapshots and RAID help against disk failure but are not a backup against accidental deletion, ransomware, flood or theft. A backup is only trustworthy if a restore has been tested.`
          ),
          code(
            "restic ile şifreli yedek deposu oluşturma, yedekleme ve doğrulama",
            "Creating an encrypted restic repository, backing up and verifying",
            `sudo apt install restic
sudo install -d -m 700 /root/.config/restic
openssl rand -base64 32 | sudo tee /root/.config/restic/password >/dev/null
sudo chmod 600 /root/.config/restic/password
export RESTIC_REPOSITORY=/mnt/backup/restic
export RESTIC_PASSWORD_FILE=/root/.config/restic/password
sudo -E restic init
sudo -E restic backup /home /srv /etc --exclude-caches --exclude='*.tmp' --tag daily
sudo -E restic snapshots --compact
sudo -E restic check --read-data-subset=5%
sudo -E restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune
sudo -E restic restore latest --target /srv/restore-test --include /srv/data`,
            `RESTIC_PASSWORD_FILE parola dosyasını gösterir; bu dosyayı yedek deposundan ayrı ve erişim kontrollü saklayın, kaybolursa yedek açılmaz. Geri yükleme testini düzenli aralıklarla ayrı bir dizine yapın ve açılan dosyaların checksum değerlerini doğrulayın.`,
            `RESTIC_PASSWORD_FILE points to the password file; store it separately from the backup repository with access control, because without it the backup cannot be opened. Run restore tests regularly into a separate directory and verify checksums of restored files.`
          ),
          code(
            "restic yedeğini systemd servis ve zamanlayıcısıyla otomatikleştirme",
            "Automating restic backup with a systemd service and timer",
            `sudo tee /etc/systemd/system/restic-backup.service >/dev/null <<'UNIT'
[Unit]
Description=Encrypted restic backup
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
Environment=RESTIC_REPOSITORY=/mnt/backup/restic
Environment=RESTIC_PASSWORD_FILE=/root/.config/restic/password
ExecStart=/usr/bin/restic backup /home /srv /etc --exclude-caches --tag daily
ExecStartPost=/usr/bin/restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune
UNIT
sudo tee /etc/systemd/system/restic-backup.timer >/dev/null <<'UNIT'
[Unit]
Description=Daily restic backup timer

[Timer]
OnCalendar=daily
Persistent=true
RandomizedDelaySec=30m

[Install]
WantedBy=timers.target
UNIT
sudo systemctl daemon-reload
sudo systemctl enable --now restic-backup.timer
systemctl list-timers restic-backup.timer --no-pager
journalctl -u restic-backup.service -n 40 --no-pager`,
            `Zamanlayıcı yalnızca makine açıksa çalışır; Persistent=true kaçırılan çalışmayı açılışta telafi eder. Kurumsal ortamda yedek deposuna erişim için ayrı kullanıcı ve anahtar kullanın, anında görüşmeye gerek kalmadan şifreli depoyu çevrimdışı kopyalayın.`,
            `The timer only runs when the machine is on; Persistent=true catches up missed runs at boot. In organisational settings use a dedicated user and key for the backup repository, and copy the encrypted repository offline regularly.`
          ),
          code(
            "Borg ile yerel kayıt noktası ve Btrfs/ZFS snapshot'ını farklı ortama taşıma",
            "Creating a local Borg checkpoint and shipping a Btrfs/ZFS snapshot off-site",
            `sudo apt install borgbackup
sudo borg init --encryption=repokey /mnt/backup/borg
sudo BORG_PASSPHRASE_FILE=/root/.config/borg/passphrase borg create --stats /mnt/backup/borg::daily-2026-12-27 /srv /etc
sudo BORG_PASSPHRASE_FILE=/root/.config/borg/passphrase borg list /mnt/backup/borg
sudo BORG_PASSPHRASE_FILE=/root/.config/borg/passphrase borg check /mnt/backup/borg
sudo btrfs send /mnt/data/@snapshots/2026-12-28 | ssh backup@backup.example "sudo btrfs receive /srv/backup/btrfs"
sudo zfs send -L tank/data@2026-12-28 | ssh backup@backup.example "sudo zfs receive -F backup/data"`,
            `Borg'un repokey şifrelemesinde anahtar depo içinde şifreli olarak saklanır; yine de parola ve kurtarma anahtarını ayrı yedekleyin. Uzak hedefe gönderimden önce SSH anahtar tabanlı erişim ve host anahtar doğrulaması yapılandırılmış olmalıdır.`,
            `In Borg repokey encryption the key is stored encrypted inside the repository; still back up the passphrase and recovery key separately. Before sending to a remote target configure SSH key-based access and host key verification.`
          ),
          callout(
            "warn",
            "Geri yükleme testi yapılmayan yedek yok sayılır",
            "A backup that has never been restored counts as no backup",
            `Depo doldu mu, sürüm uyumu bozuldu mu, parola doğru mu, yedek dışında kalan dosya var mı? Bu soruların cevabını ancak düzenli geri yükleme testi verir. Ayda bir kez temsili bir dosyayı ayrı bir dizine geri yükleyip açıldığını doğrulayın.`,
            `Is the repository full, did version compatibility break, is the password correct, are any files excluded? Only a regular restore test answers these. Monthly, restore a representative file into a separate directory and verify it opens.`
          )
        ]
      ),
      section(
        "monitoring",
        "activity",
        "İzleme: SMART, scrub, doluluk ve sessiz arızalar",
        "Monitoring: SMART, scrub, capacity and silent failures",
        [
          p(
            `Depolama arızaları çoğu zaman yavaş başlar: yeniden atanan sektörler artar, SMART testi başarısız olur, zpool DEGRADED durumuna düşer veya Btrfs checksum hatası verir. Bu sinyalleri düzenli kontrol etmek, veri kaybına yol açmadan diski değiştirme şansı verir. smartd servisi disk sağlık uyarılarını günlüğe ve e-postaya gönderebilir.`,
            `Storage failures often begin slowly: reallocated sectors increase, a SMART test fails, a zpool drops to DEGRADED or Btrfs reports a checksum error. Checking these signals regularly gives you a chance to replace a disk before data loss. The smartd service can send disk health alerts to logs and email.`
          ),
          code(
            "SMART, dosya sistemi sağlığı ve kapasite kontrollerini çalıştırma",
            "Running SMART, filesystem health and capacity checks",
            `sudo smartctl -a /dev/nvme0n1 | grep -E "Overall|Temperature|Available Spare|Percentage Used|Media and Data Integrity"
sudo smartctl -a /dev/sda | grep -E "SMART overall-health|Reallocated_Sector|Current_Pending|Offline_Uncorrectable|Temperature"
sudo smartctl -t short /dev/sda
sudo smartctl -l selftest /dev/sda
sudo btrfs scrub status /mnt/data
sudo zpool status -v
sudo zpool scrub tank
df -hT
df -ih
sudo findmnt --verify
journalctl -k -p err --no-pager | tail -n 60`,
            `SMART değerlerinin tek seferlik okumasına değil zaman içindeki eğilime bakın. Örneğin Reallocated_Sector_Ct artıyorsa disk yakında arızalanabilir; hemen yedek alın ve değiştirme planı yapın. Btrfs ve ZFS'de scrub, sessiz veri bozulmasını (bit rot) checksum sayesinde yakalar.`,
            `Look at trends over time rather than a single SMART reading. For example if Reallocated_Sector_Ct increases, the disk may fail soon; back up immediately and plan replacement. On Btrfs and ZFS scrubs detect silent data corruption (bit rot) through checksums.`
          ),
          code(
            "smartd ve zamanlanmış scrub için temel systemd zamanlayıcısı",
            "A basic systemd timer for smartd and scheduled scrub",
            `sudo apt install smartmontools
sudo systemctl enable --now smartd
systemctl status smartd --no-pager
sudo systemctl list-timers --all | grep -E "fstrim|btrfs|zfs|smart"
sudo tee /etc/systemd/system/btrfs-scrub.service >/dev/null <<'UNIT'
[Unit]
Description=Scrub Btrfs data filesystem
[Service]
Type=oneshot
ExecStart=/usr/bin/btrfs scrub start -B /mnt/data
UNIT
sudo tee /etc/systemd/system/btrfs-scrub.timer >/dev/null <<'UNIT'
[Unit]
Description=Monthly Btrfs scrub
[Timer]
OnCalendar=monthly
Persistent=true
[Install]
WantedBy=timers.target
UNIT
sudo systemctl daemon-reload
sudo systemctl enable --now btrfs-scrub.timer`,
            `/etc/smartd.conf dosyasına disklerin by-id yolunu ve uyarı seçeneklerini eklemek gerekir; dağıtımınızın varsayılan yapılandırmasını kontrol edin. Scrub ayda bir kez yeterlidir; çok sık çalıştırmak disk yükünü gereksiz artırır.`,
            `You need to add the by-id paths of your disks and alert options to /etc/smartd.conf; check your distribution's default configuration. Scrub once a month is enough; running it too frequently adds unnecessary disk load.`
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: dolu disk, bozuk dosya sistemi, fstab ve kurtarma",
        "Troubleshooting: full disk, corrupt filesystem, fstab and recovery",
        [
          table(
            ["Sorun", "Olası neden", "Çözüm"],
            ["Problem", "Likely cause", "Fix"],
            [
              ["Disk dolu görünüyor ama df az kullanım gösteriyor", "Silinmiş ama açık dosyalar veya snapshot/rezerve bloklar", "lsof +L1 ve du çıktısını kontrol edin, journal'ları temizleyin, Btrfs balance/LVM thin doluluğunu inceleyin"],
              ["ext4 açılışta bozuk", "Ani kapanma veya disk hatası", "Sistemi kurtarma modunda açın, bağlı değilken e2fsck -f -y çalıştırın, SMART kontrol edin"],
              ["Btrfs üzerinde ENOSPC", "Metadata veya veri rezervi tükendi", "btrfs filesystem usage, balance -dusage/musage ile yer açın, snapshot'ları silin"],
              ["zpool DEGRADED", "Disk arızası veya bağlantı", "zpool status -v, arızalı diski yeni diskle zpool replace edin, resilver bitince scrub yapın"],
              ["LUKS bölümü açılmıyor", "Yanlış parola, bozuk başlık veya yanlış UUID", "luksDump, cryptsetup luksHeaderRestore ile yedek başlığı geri yükleyin"],
              ["Açılış fstab hatasıyla kurtarma moduna düşüyor", "Yanlış UUID veya olmayan aygıt", "Konsolda mount -o remount,rw /, fstab'ı düzeltin, systemctl daemon-reload, reboot"],
              ["I/O hatası ve sistem takılması", "Disk kablosu, güç veya bozuk sektör", "SMART ve dmesg çıktısına bakın, yedek alın, diski değiştirin, dosya sistemini kontrol edin"],
              ["Genişletme sonrası boyut artmadı", "Dosya sistemi büyütmesi yapılmadı", "resize2fs, xfs_growfs veya btrfs filesystem resize çalıştırın"]
            ],
            [
              ["Disk looks full but df shows low usage", "Deleted open files or snapshot/reserved blocks", "Check lsof +L1 and du, clean journals, inspect Btrfs balance/LVM thin usage"],
              ["ext4 corrupt at boot", "Sudden power loss or disk error", "Boot to recovery, run e2fsck -f -y while unmounted, check SMART"],
              ["ENOSPC on Btrfs", "Metadata or data reserve exhausted", "btrfs filesystem usage, free space with balance -dusage/musage, delete snapshots"],
              ["zpool DEGRADED", "Disk failure or connection", "zpool status -v, replace failed disk with zpool replace, scrub after resilver"],
              ["LUKS volume will not open", "Wrong passphrase, damaged header or wrong UUID", "luksDump, restore header with cryptsetup luksHeaderRestore from backup"],
              ["Boot drops to emergency mode on fstab error", "Wrong UUID or missing device", "At console mount -o remount,rw /, fix fstab, systemctl daemon-reload, reboot"],
              ["I/O errors and system stalls", "Cable, power or bad sectors", "Inspect SMART and dmesg, back up, replace disk, check filesystem"],
              ["Size did not grow after extending", "Filesystem resize not performed", "Run resize2fs, xfs_growfs or btrfs filesystem resize"]
            ]
          ),
          code(
            "Disk alanı, açık silinmiş dosyalar ve dosya sistemi hatalarını inceleme",
            "Inspecting disk space, open deleted files and filesystem errors",
            `df -hT
df -ih
sudo du -xhd1 / | sort -h | tail -n 20
sudo du -xhd1 /var /home /srv 2>/dev/null | sort -h | tail -n 30
sudo lsof +L1 | head -n 40
sudo btrfs filesystem usage /mnt/data
sudo btrfs balance start -dusage=50 /mnt/data
sudo zpool status -v
sudo dmesg --level=err,warn | tail -n 80
sudo journalctl -k -p err --no-pager | tail -n 80`,
            `Bir dosya silindiği halde açık bir süreç tarafından tutuluyorsa df hâlâ dolu görünür; lsof +L1 bu dosyaları listeler ve süreci yeniden başlatmak alanı serbest bırakır. Btrfs balance komutunu dolu sistemde filtre olmadan çalıştırmayın; kullanım oranına bakarak -dusage ve -musage değerlerini seçin.`,
            `If a file is deleted but still held open by a process, df still shows full; lsof +L1 lists these files and restarting the process frees the space. Do not run Btrfs balance without filters on a full system; pick -dusage and -musage values after checking usage.`
          ),
          callout(
            "warn",
            "Kurtarma modunda acele etmeyin",
            "Do not rush in recovery mode",
            `Açılış hatasında ilk refleks fstab'daki satırı silmek veya diski biçimlendirmek olmamalıdır. Önce mount -o remount,rw / ile kökü yazılabilir yapın, hatayı journalctl -xb veya systemd günlüklerinden okuyun, yalnızca ilgili satırı düzeltin ve değişiklikten önce /etc/fstab.bak dosyasını koruyun.`,
            `On a boot failure the first reflex should not be deleting the fstab line or formatting a disk. First remount root read-write with mount -o remount,rw /, read the error from journalctl -xb or systemd logs, fix only the affected line and keep /etc/fstab.bak before changing anything.`
          )
        ]
      ),
      section(
        "checklist",
        "list",
        "Son kontrol listesi",
        "Final checklist",
        [
          checklist([
            ["Hedef diski lsblk, findmnt, seri numarası ve by-id yolu ile doğruladım", "Verified the target disk with lsblk, findmnt, serial number and by-id path"],
            ["Önemli verilerin başka bir fiziksel ortamda yedeği var", "Important data has a backup on another physical medium"],
            ["Bölümleme ve dosya sistemi seçimini kullanım senaryosuna göre yaptım", "Chose partitioning and filesystem for the actual use case"],
            ["Btrfs/ZFS snapshot'larını ayrı ortama gönderiyorum ve geri yükleme testi yapıyorum", "Sending Btrfs/ZFS snapshots to a separate medium and testing restores"],
            ["LUKS başlık yedeğini ve anahtar/parolayı güvenli ikinci bir yerde saklıyorum", "Keep the LUKS header backup and key/passphrase in a secure second location"],
            ["fstab satırlarını UUID ile yazdım, nofail test ettim ve findmnt --verify çalıştırdım", "Used UUIDs in fstab, tested nofail and ran findmnt --verify"],
            ["restic/Borg yedeği şifreli ve systemd zamanlayıcısıyla otomatik çalışıyor", "The restic/Borg backup is encrypted and runs automatically with a systemd timer"],
            ["SMART, scrub ve kapasite uyarılarını düzenli kontrol ediyorum", "Regularly check SMART, scrub and capacity alerts"]
          ])
        ]
      ),
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            `Aşağıdaki iki ana video dosya sistemlerini iki dilde karşılaştırır: ilki İngilizce olarak ZFS, Btrfs ve ext4 arasındaki farkı ve hangi senaryoda hangisinin seçileceğini anlatır; ikincisi Türkçe olarak Linux'un diskteki veriyi nasıl koruduğunu ve ext4 ile Btrfs dosya sistemlerini açıklar. Ek videolar, İngilizce olarak LUKS disk şifrelemesini uçtan uca gösterir; Türkçe olarak LVM oluşturma, genişletme ve bağlama işlemlerini uygulamalı anlatır.`,
            `The two main videos compare filesystems in two languages: the first explains the differences between ZFS, Btrfs and ext4 and which to choose in which scenario in English; the second explains how Linux protects data on disk and covers ext4 and Btrfs filesystems in Turkish. The extras show LUKS disk encryption end to end in English and demonstrate creating, extending and mounting LVM volumes in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "HdEozE2gN9I",
              "File Systems | Which One is the Best? ZFS, BTRFS, or EXT4",
              "File Systems | Which One is the Best? ZFS, BTRFS, or EXT4",
              "Chris Titus Tech (İngilizce)",
              "Chris Titus Tech (English)",
              "ZFS, Btrfs ve ext4 dosya sistemlerinin özelliklerini, güçlü ve zayıf yönlerini karşılaştırır.",
              "Compares the features, strengths and weaknesses of ZFS, Btrfs and ext4 filesystems."
            ),
            video(
              "NTHpVPRq0dY",
              "Linux Diskteki Verilerinizi Nasıl Koruyor? 🐧Exr4 ve Btrfs Dosya Sistemi Nedir?",
              "Linux Diskteki Verilerinizi Nasıl Koruyor? 🐧Exr4 ve Btrfs Dosya Sistemi Nedir?",
              "Umut Ve (Türkçe)",
              "Umut Ve (Turkish)",
              "Linux'ta ext4 ve Btrfs dosya sistemlerinin veri bütünlüğü ve günlükleme açısından nasıl çalıştığını Türkçe anlatır.",
              "Explains how ext4 and Btrfs filesystems work for data integrity and journaling on Linux in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak LUKS ile tam disk şifrelemesini, açma ve bağlama adımlarını gösterir; ikincisi Türkçe olarak Linux LVM oluşturma, genişletme ve bağlama işlemlerini uygulamalı anlatır.`,
            `Two extras: the first demonstrates full disk encryption with LUKS, opening and mounting it in English; the second demonstrates creating, extending and mounting Linux LVM volumes in Turkish.`,
            [
              video(
                "5rlZtasM-Pk",
                "How To Use Linux LUKS Full Disk Encryption For Internal / External / Boot Drives",
                "How To Use Linux LUKS Full Disk Encryption For Internal / External / Boot Drives",
                "Lawrence Systems (İngilizce)",
                "Lawrence Systems (English)",
                "LUKS2 ile dahili, harici ve önyükleme disklerini şifreleme, açma ve yönetme adımlarını gösterir.",
                "Demonstrates encrypting, opening and managing internal, external and boot drives with LUKS2."
              ),
              video(
                "351zKSfoOjg",
                "Linux LVM Create, Extend ve Mount İşlemleri",
                "Linux LVM Create, Extend ve Mount İşlemleri",
                "Veri Tabanı Eğitimleri (Türkçe)",
                "Veri Tabanı Eğitimleri (Turkish)",
                "Linux'ta LVM birim grubu ve mantıksal birim oluşturma, genişletme ve bağlama işlemlerini uygulamalı gösterir.",
                "Practically demonstrates creating, extending and mounting LVM volume groups and logical volumes on Linux."
              )
            ]
          )
        ]
      ),
      section(
        "additional-resources",
        "link",
        "Ek kaynaklar ve güvenilir bağlantılar",
        "Extra resources and trusted links",
        [
          p(
            `Aşağıdaki sekiz resmi kaynak; Btrfs, ext4, OpenZFS, cryptsetup/LUKS, LVM2, restic ve Borg hakkında birincil teknik başvurudur. Sürüm farklarını ve geri dönüşü olmayan komutları çalıştırmadan önce ilgili belgenin güncel sürümünü okuyun.`,
            `The eight official resources below are primary technical references for Btrfs, ext4, OpenZFS, cryptsetup/LUKS, LVM2, restic and Borg. Read the current version of the relevant document before running version-specific or irreversible commands.`
          ),
          links("", "", [
            ext("https://btrfs.readthedocs.io/en/latest/", "Btrfs Documentation", "Btrfs alt birimler, snapshot, send/receive, scrub, balance ve onarım belgeleri.", "Documentation for Btrfs subvolumes, snapshots, send/receive, scrub, balance and repair."),
            ext("https://docs.kernel.org/filesystems/ext4/index.html", "Linux Kernel: ext4 Documentation", "ext4 çekirdek belgeleri, özellikler ve bağlama seçenekleri.", "Linux kernel documentation for ext4 features and mount options."),
            ext("https://openzfs.github.io/openzfs-docs/", "OpenZFS Documentation", "ZFS havuzları, veri kümeleri, şifreleme, send/receive ve performans ayarları.", "Documentation for ZFS pools, datasets, encryption, send/receive and performance tuning."),
            ext("https://wiki.archlinux.org/title/Btrfs", "Arch Wiki: Btrfs", "Btrfs kurulumu, snapshot şablonları, RAID ve sorun giderme için pratik topluluk rehberi.", "Practical community guide to Btrfs setup, snapshot layouts, RAID and troubleshooting."),
            ext("https://gitlab.com/cryptsetup/cryptsetup/-/wikis/FrequentlyAskedQuestions", "cryptsetup FAQ", "LUKS2, dm-crypt, başlık yedekleme, anahtar yönetimi ve kurtarma hakkında resmi SSS.", "Official FAQ on LUKS2, dm-crypt, header backup, key management and recovery."),
            ext("https://restic.readthedocs.io/en/stable/", "restic Documentation", "restic şifreli yedekleme, depo yönetimi, geri yükleme ve doğrulama belgeleri.", "Documentation for restic encrypted backups, repository management, restore and verification."),
            ext("https://borgbackup.readthedocs.io/en/stable/", "BorgBackup Documentation", "Borg şifreli yedekleme, arşiv yönetimi, sıkıştırma ve doğrulama belgeleri.", "Documentation for Borg encrypted backups, archive management, compression and verification."),
            ext("https://sourceware.org/lvm2/", "LVM2", "LVM2 projesinin resmi sayfası, araçlar ve belge bağlantıları.", "Official LVM2 project page with tools and documentation links.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideStorage]);
})();
