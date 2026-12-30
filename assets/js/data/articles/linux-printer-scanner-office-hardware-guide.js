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

  var guideOfficeHardware = {
    id: "linux-printer-scanner-office-hardware-guide",
    category: "install-hardware",
    order: 43,
    icon: "printer",
    tone: "teal",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingTime: 29,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Linux'ta Yazıcı, Tarayıcı ve Ofis Donanımı: CUPS, SANE, AirScan ve Ağ Yazıcıları",
      "Printers, Scanners and Office Hardware on Linux: CUPS, SANE, AirScan and Network Printers"
    ),
    summary: L(
      "USB ve ağ yazıcılarını CUPS ve sürücüsüz IPP Everywhere ile ekleyin; tarayıcıları SANE, eSCL ve AirScan ile çalıştırın; çok işlevli cihazları, paylaşımı, güvenliği ve yaygın arızaları adım adım yönetin.",
      "Add USB and network printers with CUPS and driverless IPP Everywhere, run scanners with SANE, eSCL and AirScan, and manage multifunction devices, sharing, security and common failures step by step."
    ),
    highlights: L(
      [
        "CUPS, IPP, SANE, eSCL/AirScan ve Avahi katmanlarını doğru tanıma",
        "Yazıcıyı ve tarayıcıyı sürücüsüz yöntemlerle ekleyip test etme",
        "Ağ yazıcısı paylaşımını, güvenlik duvarını ve erişim sınırlarını yapılandırma",
        "Çok işlevli cihazları, tarama iş akışlarını ve sorun giderme adımlarını uygulama"
      ],
      [
        "Understanding CUPS, IPP, SANE, eSCL/AirScan and Avahi layers correctly",
        "Adding and testing printers and scanners with driverless methods",
        "Configuring network printer sharing, firewalls and access boundaries",
        "Handling multifunction devices, scanning workflows and troubleshooting steps"
      ]
    ),
    tags: L(
      ["Linux", "CUPS", "SANE", "AirScan", "Yazıcı", "Tarayıcı", "Ofis Donanımı"],
      ["Linux", "CUPS", "SANE", "AirScan", "Printers", "Scanners", "Office Hardware"]
    ),
    sections: [
      section(
        "printing-stack",
        "printer",
        "Linux yazdırma ve tarama yığını",
        "The Linux printing and scanning stack",
        [
          p(
            `Linux'ta yazıcı ve tarayıcı sorunlarının çoğu, cihazın arızalı olmasından değil, hangi katmanın ne yaptığının bilinmemesinden kaynaklanır. Yazdırma tarafında CUPS (Common UNIX Printing System) iş kuyruklarını yönetir, IPP (Internet Printing Protocol) üzerinden yazıcılarla konuşur ve belgeyi yazıcının anladığı biçime dönüştürür. Tarama tarafında ise SANE (Scanner Access Now Easy) arka uçları USB veya ağ üzerindeki tarayıcılara erişir; modern cihazlar ayrıca eSCL (AirScan) ve WSD protokollerini kullanır. Avahi, mDNS/DNS-SD ile ağdaki yazıcı ve tarayıcıları duyurur ve bulur.`,
            `Most printer and scanner problems on Linux come not from faulty hardware but from not knowing which layer does what. On the printing side CUPS (Common UNIX Printing System) manages job queues, speaks to printers over IPP (Internet Printing Protocol) and converts documents into a format the printer understands. On the scanning side SANE (Scanner Access Now Easy) backends access scanners over USB or the network; modern devices also use eSCL (AirScan) and WSD protocols. Avahi advertises and discovers printers and scanners on the network through mDNS/DNS-SD.`
          ),
          table(
            ["Katman", "Görevi", "Linux bileşeni", "Kontrol aracı"],
            ["Layer", "Role", "Linux component", "Check tool"],
            [
              ["Uygulama", "Belgeyi yazdırma veya tarama isteği gönderir", "LibreOffice, tarayıcı, simple-scan", "Uygulama yazdırma penceresi"],
              ["Kuyruk yöneticisi", "Yazdırma işlerini sıraya alır ve filtreler", "CUPS, cupsd", "lpstat, lpadmin"],
              ["Yazdırma protokolü", "Yazıcıyla standart iletişim kurar", "IPP, IPPS, LPD", "lpinfo -v"],
              ["Sürücü veya filtre", "Belgeyi cihaz diline çevirir", "IPP Everywhere, PPD, cups-filters", "lpinfo -m"],
              ["Tarama arka ucu", "Tarayıcı donanımına erişir", "SANE, sane-airscan, ipp-usb", "scanimage -L"],
              ["Keşif", "Ağdaki cihazları bulur ve duyurur", "Avahi, mDNS, DNS-SD", "avahi-browse"],
              ["Taşıma", "Veriyi USB veya TCP/IP üzerinden taşır", "USB, TCP 631, TCP 9100, TLS", "lsusb, ss -tulpn"]
            ],
            [
              ["Application", "Sends a print or scan request", "LibreOffice, browser, simple-scan", "Application print dialog"],
              ["Queue manager", "Queues and filters print jobs", "CUPS, cupsd", "lpstat, lpadmin"],
              ["Print protocol", "Communicates with the printer using a standard", "IPP, IPPS, LPD", "lpinfo -v"],
              ["Driver or filter", "Converts the document to the device language", "IPP Everywhere, PPD, cups-filters", "lpinfo -m"],
              ["Scan backend", "Accesses scanner hardware", "SANE, sane-airscan, ipp-usb", "scanimage -L"],
              ["Discovery", "Finds and advertises devices on the network", "Avahi, mDNS, DNS-SD", "avahi-browse"],
              ["Transport", "Moves data over USB or TCP/IP", "USB, TCP 631, TCP 9100, TLS", "lsusb, ss -tulpn"]
            ]
          ),
          p(
            `Bu rehberde önce cihazı tanıyacak, ardından sürücüsüz yöntemleri tercih edeceğiz. 2010 sonrası üretilen çoğu ağ yazıcısı IPP Everywhere standardını, çoğu ağ tarayıcısı ve çok işlevli cihaz da eSCL/AirScan protokolünü destekler. Bu standartlar çalıştığında üreticiye özel kapalı sürücü kurmaya gerek kalmaz; cihaz hem daha kararlı çalışır hem de güncelleme yüzeyi küçülür.`,
            `In this guide we will first identify the device and then prefer driverless methods. Most network printers made after 2010 support IPP Everywhere, and most network scanners and multifunction devices support eSCL/AirScan. When these standards work you do not need proprietary vendor drivers; the device runs more reliably and the update surface becomes smaller.`
          ),
          callout(
            "info",
            "Önce standart, sonra üretici sürücüsü",
            "Standard first, vendor driver second",
            "Cihaz kendini IPP Everywhere veya eSCL olarak duyuruyorsa önce bunu deneyin. Yalnızca eski, eksik özellikli veya yalnızca USB üzerinden çalışan cihazlarda HPLIP, Epson ESC/P-R ya da OpenPrinting PPD gibi ek sürücülere yönelin.",
            "If the device advertises itself as IPP Everywhere or eSCL, try that first. Move to additional drivers such as HPLIP, Epson ESC/P-R or an OpenPrinting PPD only for older, feature-limited or USB-only devices."
          )
        ]
      ),
      section(
        "inventory",
        "search",
        "Cihazı tanımlama ve envanter",
        "Identifying the device and inventory",
        [
          p(
            `Herhangi bir ayar değiştirmeden önce cihazın USB'de mi yoksa ağda mı göründüğünü, hangi protokolleri konuştuğunu ve hangi adreslere sahip olduğunu kaydedin. Bu envanter hem doğru sürücüyü seçmeyi hem de sonradan ortaya çıkan sorunlarda değişen bir şey olup olmadığını anlamayı kolaylaştırır. Ağ cihazları için yazıcının yönetim arayüzünden statik IP veya DHCP rezervasyonu ayarlamak en sağlam adımdır.`,
            `Before changing any setting, record whether the device appears on USB or on the network, which protocols it speaks and which addresses it uses. This inventory makes driver selection easier and helps you notice later whether something changed during troubleshooting. For network devices, setting a static IP or a DHCP reservation from the printer's management interface is the most reliable step.`
          ),
          code(
            "Cihaz ve protokol envanteri",
            "Device and protocol inventory",
            `lsusb
lpinfo -v
lpinfo -m | grep -i -E 'everywhere|driverless'
avahi-browse -art | grep -i -E 'ipp|printer|scanner|escl'
sane-find-scanner
scanimage -L
ss -tulpn | grep -E '631|5353'`,
            "lsusb USB cihazlarını, lpinfo -v CUPS'un gördüğü yazıcı adreslerini, lpinfo -m kullanılabilir sürücüleri listeler. avahi-browse ağ duyurularını, sane-find-scanner düşük seviyeli tarayıcı erişimini, scanimage -L ise SANE'nin kullanılabilir tarayıcılarını gösterir. Komutlardan biri bulunamazsa ilgili paketi kurun.",
            "lsusb lists USB devices, lpinfo -v lists printer addresses CUPS can see and lpinfo -m lists available drivers. avahi-browse shows network advertisements, sane-find-scanner tests low-level scanner access and scanimage -L shows scanners available to SANE. If a command is missing, install the corresponding package."
          ),
          p(
            `Çıktıyı bir not dosyasına kaydedin: cihaz modeli, seri numarası, USB kimliği, IP adresi, açık portlar ve cihazın yönetim arayüzü adresi. Özellikle ofis ortamında aynı modelden birden fazla cihaz varsa yazıcı adlarını odalarına göre adlandırın; böylece yanlış cihaza belge gönderme riski azalır.`,
            `Save the output to a note: device model, serial number, USB ID, IP address, open ports and the management interface address. Especially in an office with several devices of the same model, name printers after their rooms to reduce the risk of sending documents to the wrong device.`
          )
        ]
      ),
      section(
        "install-cups-sane",
        "download",
        "CUPS, SANE ve keşif paketlerini kurma",
        "Installing CUPS, SANE and discovery packages",
        [
          p(
            `Dağıtımınızın paket deposundan CUPS istemcisi, CUPS sunucusu, SANE araçları, sürücüsüz tarama arka ucu, Avahi ve USB IPP köprüsünü kurun. Masaüstü ortamları genellikle yazıcı ayarları için kendi arayüzünü sunar; ancak arkada yine CUPS çalışır. Komut satırı araçları, arayüzün gösterdiği hatayı ayrıntılı olarak incelemenizi sağlar.`,
            `Install the CUPS client, CUPS server, SANE tools, driverless scan backend, Avahi and the USB IPP bridge from your distribution's package repository. Desktop environments usually provide their own printer settings panel, but CUPS still runs underneath. Command-line tools let you inspect the errors hidden by the graphical interface.`
          ),
          code(
            "Debian ve Ubuntu kurulumu",
            "Debian and Ubuntu installation",
            `sudo apt update
sudo apt install cups cups-client printer-driver-all system-config-printer sane-utils simple-scan sane-airscan avahi-daemon avahi-utils ipp-usb
sudo systemctl enable --now cups avahi-daemon
sudo usermod -aG lpadmin,scanner $USER
lpstat -t`,
            "Kurulumdan sonra kullanıcıyı lpadmin ve scanner gruplarına eklemek yönetim ve tarama izinlerini verir; grup değişikliği için oturumu kapatıp açmanız gerekir. ipp-usb, USB üzerinden bağlanan sürücüsüz yazıcıları yerel IPP adresi olarak sunar. CUPS servisi başarısız olursa journalctl -u cups çıktısını inceleyin.",
            "After installation, adding the user to the lpadmin and scanner groups grants administration and scanning permissions; you must log out and back in for group changes. ipp-usb exposes driverless USB printers as a local IPP address. If the CUPS service fails, inspect the output of journalctl -u cups."
          ),
          code(
            "Fedora, Arch Linux ve doğrulama",
            "Fedora, Arch Linux and verification",
            `sudo dnf install cups cups-client cups-filters printer-driver-all sane-backends sane-airscan simple-scan avahi avahi-tools ipp-usb
sudo systemctl enable --now cups avahi-daemon
sudo pacman -Syu cups cups-pdf sane sane-airscan simple-scan avahi ipp-usb
sudo systemctl enable --now cups avahi-daemon
systemctl status cups --no-pager
lpstat -r`,
            "Fedora'da printer-driver-all paketi bazen ayrı bir depoda bulunur; yoksa cihazınıza uygun sürücü paketini ekleyin. Arch Linux'ta CUPS kurulumdan sonra cups.socket birimini etkinleştirir; systemctl enable --now cups yeterlidir. lpstat -r yazdırma servisinin çalışıp çalışmadığını gösterir.",
            "On Fedora the printer-driver-all package may live in a separate repository; if absent, add the driver package for your device. On Arch Linux CUPS activates the cups.socket unit after installation; systemctl enable --now cups is sufficient. lpstat -r reports whether the printing service is running."
          )
        ]
      ),
      section(
        "driverless-printing",
        "printer",
        "Sürücüsüz IPP Everywhere ile yazıcı ekleme",
        "Adding a printer with driverless IPP Everywhere",
        [
          p(
            `Sürücüsüz yazdırma, yazıcının IPP Everywhere desteğini kullanır. CUPS yazıcıya bağlanıp yeteneklerini sorgular, kâğıt boyutlarından çift taraflı baskıya kadar seçenekleri otomatik alır ve PPD üretir. Bu yöntemde kaynak URI, mDNS adı yerine mümkünse sabit IP adresiyle yazılır; böylece ağdaki isim çözümleme sorunları yazdırmayı kesmez.`,
            `Driverless printing uses the printer's IPP Everywhere support. CUPS connects to the printer, queries its capabilities, automatically receives options from paper sizes to duplex printing and generates a PPD. With this method the URI is written with a stable IP address rather than an mDNS name where possible, so name-resolution problems on the network do not break printing.`
          ),
          code(
            "IPP Everywhere yazıcısı ekleme",
            "Adding an IPP Everywhere printer",
            `lpinfo -v
lpadmin -p OfficePrinter -E -v ipp://192.168.1.50/ipp/print -m everywhere
lpadmin -d OfficePrinter
lpstat -t
lp -d OfficePrinter /usr/share/cups/data/testprint`,
            "lpinfo -v çıktısındaki URI'yi kullanın; adres ipp:// veya ipps:// ile başlayabilir. -m everywhere, CUPS'un yazıcı yeteneklerini IPP üzerinden sorgulamasını sağlar. lpadmin -d komutu varsayılan yazıcıyı belirler; lp komutu ise belirtilen dosyayı kuyruğa gönderir. Test sayfası basılmıyorsa lpstat -l -p OfficePrinter çıktısına bakın.",
            "Use the URI from lpinfo -v output; the address may start with ipp:// or ipps://. -m everywhere makes CUPS query the printer capabilities over IPP. lpadmin -d sets the default printer, while lp queues the given file. If the test page does not print, inspect the output of lpstat -l -p OfficePrinter."
          ),
          p(
            `Yazıcı yalnızca belirli bir kuyruk adıyla çalışıyorsa veya paylaşılan bir sunucuya bağlanıyorsa URI, sunucunun IPP adresini ve kuyruk adını içerir. Örneğin başka bir Linux makinesinde paylaşılan kuyruk `+ "`ipp://192.168.1.10:631/printers/OfficePrinter`" + ` biçimindedir. Kimlik doğrulama isteyen bir sunucuda kullanıcı adı ve parola yalnızca ilgili kuyruk için CUPS'a eklenmelidir.`,
            `If the printer works only with a specific queue name or you are connecting to a shared server, the URI contains the server's IPP address and queue name. For example a queue shared on another Linux machine has the form `+ "`ipp://192.168.1.10:631/printers/OfficePrinter`" + `. On a server requiring authentication, the username and password should be stored only for that queue in CUPS.`
          ),
          callout(
            "tip",
            "Yazıcı seçeneklerini yazdırmadan önce doğrulayın",
            "Check printer options before printing",
            "Arayüzde veya `lpoptions -p OfficePrinter -l` çıktısında medya boyutu, iki yönlü baskı ve renk seçeneklerini kontrol edin. Varsayılanları `lpadmin -p OfficePrinter -o media=A4 -o sides=two-sided-long-edge` gibi ayarlarla sabitlemek, her belgede yanlış seçim yapılmasını önler.",
            "Check media size, duplex printing and colour options in the interface or with `lpoptions -p OfficePrinter -l`. Fixing defaults with settings such as `lpadmin -p OfficePrinter -o media=A4 -o sides=two-sided-long-edge` prevents wrong choices on every document."
          )
        ]
      ),
      section(
        "usb-printers",
        "cpu",
        "USB yazıcılar, HPLIP ve firmware",
        "USB printers, HPLIP and firmware",
        [
          p(
            `USB üzerinden bağlanan modern yazıcılar çoğunlukla ipp-usb aracılığıyla sürücüsüz çalışır. Eski veya yalnızca üretici dilini konuşan yazıcılarda HPLIP, OpenPrinting PPD'si ya da dağıtımın printer-driver paketi gerekir. Cihaz takıldığında `+ "`dmesg`" + ` çıktısında görünüp görünmediğini ve `+ "`/dev/usb/lp*`" + ` aygıtının oluşup oluşmadığını kontrol edin.`,
            `Modern USB printers usually work driverlessly through ipp-usb. Older printers or devices that speak only a vendor language need HPLIP, an OpenPrinting PPD or the distribution's printer-driver package. When the device is plugged in, check whether it appears in `+ "`dmesg`" + ` output and whether a `+ "`/dev/usb/lp*`" + ` device is created.`
          ),
          code(
            "USB yazıcı kontrolü ve HPLIP",
            "USB printer checks and HPLIP",
            `lsusb
ls -l /dev/usb/lp*
sudo apt install hplip hplip-gui
hp-check -r
hp-setup -i
lpstat -p -d
lp -d OfficePrinter /etc/hostname`,
            "hp-check bağımlılıkları ve izinleri denetler; hp-setup yazıcıyı ve gerekiyorsa özel firmware'i yükler. Bazı HP modelleri firmware'i yalnızca ağ bağlantısıyla veya üretici aracıyla indirir; bu işlem sırasında kapalı kaynak bileşenlerin lisansını kontrol edin. Firmware yüklemesi yarıda kalırsa cihazı yeniden başlatıp işlemi tekrarlayın.",
            "hp-check audits dependencies and permissions; hp-setup configures the printer and loads proprietary firmware if required. Some HP models download firmware only over a network connection or with a vendor utility; check the licence of proprietary components during this step. If firmware installation is interrupted, restart the device and repeat the operation."
          ),
          p(
            `Yazıcı yönetim yazılımlarını yalnızca resmî kaynaktan ve tercihen dağıtım paketi olarak kurun. İnternetten indirilen üretici betiklerini çalıştırmadan önce içeriğini okuyun; `+ "`curl ... | sudo bash`" + ` gibi doğrudan kök yetkisiyle çalışan komutlardan kaçının. Cihaz USB kablosuyla bağlıysa uzun ve kalitesiz kablolar zaman aşımına veya baskı bozulmalarına yol açabilir.`,
            `Install printer management software only from official sources and preferably as distribution packages. Read vendor scripts downloaded from the internet before running them; avoid commands such as `+ "`curl ... | sudo bash`" + ` that immediately execute with root privileges. If the device is connected by USB, long or poor-quality cables can cause timeouts or corrupted prints.`
          )
        ]
      ),
      section(
        "network-sharing",
        "network",
        "Ağ yazıcıları, paylaşım ve güvenlik duvarı",
        "Network printers, sharing and the firewall",
        [
          p(
            `Bir Linux makinesi diğer bilgisayarlara yazıcı paylaşacaksa CUPS'un ağ arayüzünde dinlemesi gerekir. CUPS varsayılan olarak 631 numaralı TCP portunu kullanır ve yönetim arayüzü genellikle yalnızca yerel makineden erişilebilir olmalıdır. Paylaşımı açmadan önce hangi alt ağın erişeceğini netleştirin; ofis dışına veya internete açık bir 631 portu ciddi bir risk oluşturur.`,
            `If a Linux machine will share a printer with other computers, CUPS must listen on a network interface. CUPS uses TCP port 631 by default and the administration interface should generally be reachable only from the local machine. Clarify which subnet will have access before enabling sharing; a port 631 exposed outside the office or to the internet is a serious risk.`
          ),
          code(
            "CUPS paylaşımı ve güvenlik duvarı",
            "CUPS sharing and firewall",
            `sudo cupsctl --share-printers
sudo cupsctl --remote-admin
sudo ufw allow from 192.168.1.0/24 to any port 631 proto tcp
sudo firewall-cmd --permanent --add-rich-rule='rule family="ipv4" source address="192.168.1.0/24" port protocol="tcp" port="631" accept'
sudo firewall-cmd --reload
lpstat -t`,
            "ufw ve firewall-cmd aynı anda kullanılmaz; dağıtımınızda hangisi etkinse onu seçin. --remote-admin yalnızca yönetim arayüzünü uzaktan açar; yönetici parolası olmayan hesaplarla erişimi kapatmak için CUPS yapılandırmasında kimlik doğrulamayı etkin tutun. Paylaşımı yalnızca gerekli alt ağa sınırlamak, tüm ağa açmaktan daha güvenlidir.",
            "Do not use ufw and firewall-cmd together; choose whichever is active on your distribution. --remote-admin only opens the administration interface remotely; keep authentication enabled in the CUPS configuration so accounts without an administrator password cannot access it. Restricting sharing to the necessary subnet is safer than opening it to the entire network."
          ),
          code(
            "CUPS dinleme ve erişim ayarı",
            "CUPS listen and access configuration",
            `sudo cp /etc/cups/cupsd.conf /etc/cups/cupsd.conf.backup
sudo nano /etc/cups/cupsd.conf
sudo systemctl restart cups
ss -tulpn | grep 631`,
            "cupsd.conf dosyasında Listen satırını yalnızca gerekli arayüze, Location bloklarında Allow satırlarını ise yalnızca yerel ve ofis alt ağına ayarlayın. Değişiklikten önce yedek almak ve yeniden başlatmadan sonra ss çıktısıyla dinleme adresini doğrulamak gerekir. Yönetim arayüzüne yalnızca HTTPS üzerinden erişilecekse sertifika ayarlarını ayrıca yapılandırın.",
            "In cupsd.conf, set the Listen line to the required interface only and the Allow lines in the Location blocks to localhost and the office subnet only. Back up the file before changing it and verify the listening address with ss after restarting. If the administration interface will be accessed only over HTTPS, configure certificates separately."
          ),
          p(
            `Yazıcıların çoğu ham TCP 9100 portunu da açar; bu protokol kimlik doğrulama ve şifreleme sunmaz. Mümkünse IPPS (631/TLS) tercih edin, 9100 portunu yalnızca gerekli sunucuya sınırlayın ve yazıcının yönetim arayüzünün varsayılan parolasını değiştirin. Guest ağı ile ofis yazıcıları farklı VLAN'larda tutulmalıdır.`,
            `Many printers also expose raw TCP port 9100, a protocol without authentication or encryption. Prefer IPPS (631/TLS) where possible, restrict port 9100 to the required server only and change the default password on the printer's management interface. Guest networks and office printers should be kept on different VLANs.`
          )
        ]
      ),
      section(
        "scanner-sane",
        "image",
        "SANE ile tarayıcı kurulumu",
        "Setting up scanners with SANE",
        [
          p(
            `SANE kurulduktan sonra `+ "`scanimage -L`" + ` komutu kullanılabilir tarayıcıları listeler. USB tarayıcılarda izin hatası alırsanız kullanıcıyı scanner grubuna ekleyin, cihazı yeniden takın ve udev kurallarının yüklendiğinden emin olun. Tarama işlemini komut satırında test etmek, grafik uygulamadaki hatanın tarayıcıdan mı yoksa uygulamadan mı kaynaklandığını ayırır.`,
            `After SANE is installed, `+ "`scanimage -L`" + ` lists available scanners. If you get a permission error on USB scanners, add the user to the scanner group, reconnect the device and ensure udev rules are loaded. Testing the scan from the command line separates a scanner fault from an application fault.`
          ),
          code(
            "Tarayıcı testi ve sayfa tarama",
            "Scanner test and page scanning",
            `scanimage -L
scanimage -A
scanimage --format=png --resolution 300 -o scan-page1.png
scanimage --format=png --resolution 300 --batch=page-%02d.png --batch-start=1 --batch-count=3
scanimage --source "ADF Duplex" --format=pdf -o scan-duplex.pdf`,
            "scanimage -A cihazın desteklediği kaynak, çözünürlük ve mod seçeneklerini listeler. --batch seçeneği her sayfayı ayrı dosyaya yazar; ADF kaynak adı cihazdan cihaza değişir. Tarama yavaşsa çözünürlüğü düşürün veya renk modunu gri tona çevirin; belge arşivi için 300 dpi genellikle yeterlidir.",
            "scanimage -A lists the source, resolution and mode options supported by the device. --batch writes each page to a separate file; ADF source names vary by device. If scanning is slow, lower the resolution or switch colour mode to grayscale; 300 dpi is usually sufficient for document archiving."
          ),
          p(
            `Grafik arayüz olarak simple-scan veya tarayıcınızın desteklediği bir uygulamayı kullanabilirsiniz. Belge arşivi oluşturuyorsanız dosya adlandırma düzenini, hedef klasörü ve OCR ihtiyacını önceden belirleyin. OCR gerekiyorsa Tesseract ile toplu işlem yapılabilir; ancak taranan görsellerin ve PDF dosyalarının meta verilerinde belge içeriği hakkında bilgi kalmamasına dikkat edin.`,
            `You can use simple-scan or another application supported by your scanner as the graphical interface. If you are building a document archive, decide the file naming scheme, destination folder and OCR needs in advance. OCR can be batched with Tesseract when needed, but make sure scanned images and PDF metadata do not retain unnecessary information about the document contents.`
          ),
          callout(
            "warn",
            "Tarayıcı izinlerini genişletmeyin",
            "Do not broaden scanner permissions",
            "Sorunu çözmek için cihaz düğümlerini `chmod 777` yapmak yerine scanner grubunu ve dağıtımın udev kurallarını kullanın. Gereksiz geniş izinler, çok kullanıcılı sistemlerde başka hesapların tarayıcıya erişmesine yol açar.",
            "Instead of running `chmod 777` on device nodes, use the scanner group and the distribution's udev rules. Unnecessarily broad permissions let other accounts access the scanner on multi-user systems."
          )
        ]
      ),
      section(
        "airscan-escl",
        "wifi",
        "AirScan, eSCL ve sürücüsüz ağ taraması",
        "AirScan, eSCL and driverless network scanning",
        [
          p(
            `sane-airscan arka ucu, eSCL ve WSD protokollerini konuşan ağ tarayıcılarını ve çok işlevli cihazları destekler. Cihaz aynı ağda olduğunda Avahi üzerinden duyuru alınır; ancak mDNS trafiği VLAN'lar arasında engellenmişse cihaz otomatik bulunamaz. Bu durumda cihazın IP adresini `+ "`airscan-discover`" + ` çıktısından veya yönetim arayüzünden öğrenip doğrudan HTTP/HTTPS adresiyle test yapabilirsiniz.`,
            `The sane-airscan backend supports network scanners and multifunction devices that speak eSCL and WSD. When the device is on the same network it is discovered through Avahi; however, if mDNS traffic is blocked between VLANs the device is not found automatically. In that case you can obtain its IP address from `+ "`airscan-discover`" + ` output or the management interface and test it directly with an HTTP/HTTPS address.`
          ),
          code(
            "AirScan keşfi ve ağ taraması",
            "AirScan discovery and network scanning",
            `airscan-discover
sane-airscan-test 192.168.1.60
scanimage -d "escl:http://192.168.1.60:443" --format=png --resolution 300 -o scan-network.png
scanimage -d "escl:https://192.168.1.60:443" --format=png --resolution 300 -o scan-network-tls.png`,
            "Cihazın desteklediği protokol ve port modeline göre değişir; eSCL genellikle 443 veya 8080 portunu kullanır. sane-airscan-test bağlantıyı ve yetenekleri sınar. Aynı tarayıcı hem SANE arka ucuyla hem de AirScan ile görünüyorsa çıktıda iki kayıt olabilir; hangisinin çalıştığını test edip gereksiz olanı yapılandırmadan çıkarın.",
            "The protocol and port depend on the model; eSCL commonly uses port 443 or 8080. sane-airscan-test probes connectivity and capabilities. If the same scanner appears through both a SANE backend and AirScan, the output may contain two entries; test which one works and remove the unnecessary one from configuration."
          ),
          p(
            `Geçici olarak ya da yerel güvenlik kuralları nedeniyle mDNS kullanılamıyorsa `+ "`/etc/sane.d/airscan.conf`" + ` dosyasında cihazı elle tanımlayabilirsiniz. Kalıcı bir çözüm için ağ yöneticinizden mDNS trafiğinin yalnızca gerekli cihaz ve istemciler arasında geçmesini isteyin. Tarayıcının bulut özelliklerini kapatmak, belgelerin üçüncü taraf sunuculara gitmesini engeller.`,
            `If mDNS is temporarily unavailable or blocked by local security rules, you can define the device manually in `+ "`/etc/sane.d/airscan.conf`" + `. For a permanent fix, ask your network administrator to allow mDNS traffic only between the required devices and clients. Disabling the scanner's cloud features prevents documents from being sent to third-party servers.`
          )
        ]
      ),
      section(
        "office-peripherals",
        "package",
        "Çok işlevli cihazlar, ADF ve diğer ofis donanımı",
        "Multifunction devices, ADF and other office hardware",
        [
          p(
            `Ofis ortamında yazıcı ve tarayıcı genellikle aynı gövdede birleşir; bu cihazlarda yazdırma, tarama, faks ve bazen e-posta gönderme özellikleri bulunur. Çok işlevli cihazlarda her işlevin ayrı ağ servisi açabileceğini unutmayın. Kullanmadığınız tarama, e-posta ve bulut servislerini cihaz yönetim arayüzünden kapatmak saldırı yüzeyini azaltır.`,
            `In an office, printer and scanner are often combined in one unit with printing, scanning, fax and sometimes email features. Remember that each function on a multifunction device may expose a separate network service. Disable unused scanning, email and cloud services from the device management interface to reduce the attack surface.`
          ),
          table(
            ["Cihaz", "Linux arayüzü", "Doğrulama", "Dikkat"],
            ["Device", "Linux interface", "Verification", "Caveat"],
            [
              ["ADF tarayıcı", "SANE veya eSCL", "scanimage --source", "Kaynak adı modele göre değişir"],
              ["Çift taraflı tarama", "SANE veya eSCL", "scanimage -A", "Her model dupleks desteklemez"],
              ["Etiket ve barkod yazıcı", "CUPS, ZPL veya ESC/POS", "lpstat -p", "Üretici dili ve kağıt boyutu ayrı ayarlanır"],
              ["UPS", "USB HID, NUT veya upower", "upower -d, upsc", "Kapatma senaryosu ayrı test edilmelidir"],
              ["Web kamerası ve mikrofon", "UVC, PipeWire", "wpctl status, lsusb", "İzinler ve gizlilik kapağı kontrol edilir"],
              ["Dock, USB hub, kart okuyucu", "Çekirdek sürücüleri", "lsusb -t, dmesg", "Güç bütçesi ve port sayısı yeterli olmalıdır"]
            ],
            [
              ["ADF scanner", "SANE or eSCL", "scanimage --source", "Source name varies by model"],
              ["Duplex scanning", "SANE or eSCL", "scanimage -A", "Not every model supports duplex"],
              ["Label and barcode printer", "CUPS, ZPL or ESC/POS", "lpstat -p", "Vendor language and media size are set separately"],
              ["UPS", "USB HID, NUT or upower", "upower -d, upsc", "Shutdown scenario must be tested separately"],
              ["Webcam and microphone", "UVC, PipeWire", "wpctl status, lsusb", "Check permissions and privacy shutter"],
              ["Dock, USB hub, card reader", "Kernel drivers", "lsusb -t, dmesg", "Power budget and port count must be sufficient"]
            ]
          ),
          code(
            "USB ve çevre birimi envanteri",
            "USB and peripheral inventory",
            `lsusb
lsusb -t
ls -l /dev/input/by-id
upower -d
wpctl status
dmesg --level=err,warn | tail -n 50`,
            "lsusb -t cihazların hangi USB hızında ve hangi kök göbek üzerinden bağlandığını gösterir. upower -d UPS ve batarya durumunu, wpctl status ses aygıtlarını listeler. dmesg çıktısındaki hatalar özellikle dock ve hub bağlantılarında güç veya kablo sorununa işaret edebilir.",
            "lsusb -t shows which USB speed and root hub each device uses. upower -d lists UPS and battery status, wpctl status lists audio devices. Errors in dmesg output may indicate power or cable problems, especially with docks and hubs."
          ),
          p(
            `Barkod ve etiket yazıcılarında işletim sistemi sürücüsü tek başına yeterli olmayabilir; yazıcının kendi komut dili (ZPL, EPL, ESC/POS) ve etiket boyutu doğru ayarlanmalıdır. Test baskısı yapmadan önce etiket genişliğini ve yönünü CUPS seçeneklerinde sabitleyin. UPS bağlantısı varsa güç kesintisinde hangi süre içinde kapanacağınızı ve kritik servislerin nasıl durdurulacağını önceden planlayın.`,
            `For barcode and label printers an operating system driver alone may not be sufficient; the printer's command language (ZPL, EPL, ESC/POS) and label size must be set correctly. Fix label width and orientation in CUPS options before printing a test page. If a UPS is connected, plan in advance how long you have during an outage and how critical services will be stopped.`
          )
        ]
      ),
      section(
        "privacy-security",
        "shield-check",
        "Gizlilik, güvenlik ve yönetişim",
        "Privacy, security and governance",
        [
          p(
            `Ofis yazıcıları ve tarayıcıları yalnızca çevre birimi değil, aynı zamanda veri işleyen cihazlardır. Birçok yazıcı son basılan işleri bellekte veya dahili diskte saklar, tarayıcılar taranan belgeleri bulut hesabına yükleyebilir ve cihaz yönetim arayüzleri zayıf parolalarla açık kalabilir. Bu nedenle cihazları ağ segmentasyonu, güncel firmware, güçlü yönetici parolası ve mümkünse yerel işleme ile koruyun.`,
            `Office printers and scanners are not just peripherals; they are devices that process data. Many printers retain recent jobs in memory or internal storage, scanners can upload scanned documents to a cloud account and device management interfaces can remain open with weak passwords. Protect devices with network segmentation, current firmware, strong administrator passwords and local-only processing where possible.`
          ),
          table(
            ["Risk", "Etkisi", "Önlem"],
            ["Risk", "Impact", "Mitigation"],
            [
              ["631 veya yönetim arayüzü internete açık", "Yetkisiz yazdırma ve yapılandırma değişikliği", "Yalnızca yerel ağ erişimi, güvenlik duvarı kuralı, VPN"],
              ["Varsayılan yönetici parolası", "Cihaz ele geçirme ve ağ içinde yatay hareket", "Benzersiz güçlü parola, gerekiyorsa iki adımlı doğrulama"],
              ["Kuyrukta bekleyen belgeler", "Hassas içeriğin yetkisiz kişilerce alınması", "Kişisel kuyruk, iş sonrası temizleme, kuyruk süresi sınırı"],
              ["Bulut tarama veya e-posta", "Belgelerin üçüncü tarafa sızması", "Bulut özelliklerini kapatma, yerel ağ paylaşımı"],
              ["Güncellenmemiş firmware", "Bilinen açıkların istismarı", "Üretici bildirimlerini izleme, kontrollü güncelleme"],
              ["Güvenilmeyen sürücü veya betik", "Kök yetkisiyle zararlı çalıştırma", "Dağıtım paketi ve resmî kaynak, betiği okuma"]
            ],
            [
              ["Port 631 or admin UI exposed to the internet", "Unauthorised printing and configuration changes", "Local network only, firewall rule, VPN"],
              ["Default administrator password", "Device compromise and lateral movement", "Unique strong password, two-factor authentication where available"],
              ["Documents waiting in the queue", "Sensitive content collected by unauthorised people", "Private queue, job cleanup, queue timeout"],
              ["Cloud scanning or email", "Documents leaking to third parties", "Disable cloud features, use local network sharing"],
              ["Unpatched firmware", "Exploitation of known vulnerabilities", "Track vendor advisories, controlled updates"],
              ["Untrusted driver or script", "Malicious execution with root privileges", "Distribution packages and official sources, read scripts first"]
            ]
          ),
          callout(
            "warn",
            "Yazıcıyı güvenilir ağ cihazı saymayın",
            "Do not treat the printer as a trusted network device",
            "Yazıcılar genellikle güncelleme almayan, gömülü işletim sistemi çalıştıran cihazlardır. Onları sunucu ve iş istasyonlarından ayrı bir VLAN'a koymak, yalnızca gerekli portlara izin vermek ve yönetim arayüzünü kısıtlamak en etkili savunmadır.",
            "Printers are usually embedded devices that do not receive regular updates. Placing them on a separate VLAN from servers and workstations, allowing only required ports and restricting the management interface is the most effective defence."
          )
        ]
      ),
      section(
        "troubleshooting",
        "activity",
        "Sorun giderme: belirti, neden, çözüm",
        "Troubleshooting: symptom, cause, fix",
        [
          p(
            `Yazdırma veya tarama başarısız olduğunda önce servis durumunu, kuyruk durumunu ve son günlük kayıtlarını kontrol edin. Sorunun kaynağını tek seferde değiştirdiğiniz tek bir ayarla sınırlamak, hangi değişikliğin sorunu çözdüğünü görmenizi sağlar. Ağ cihazlarında IP adresinin değişip değişmediğini kontrol etmek ilk adımlardan biri olmalıdır.`,
            `When printing or scanning fails, first check service status, queue status and recent log entries. Limiting each step to one change lets you see which change fixed the problem. For network devices, checking whether the IP address changed should be one of the first steps.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Kuyruk duraklatılmış veya devre dışı", "Önceki iş hatası veya manuel durdurma", "cupsenable ve cupsaccept çalıştırın"],
              ["Yazıcı bulunamıyor", "Ağ veya IP değişmiş, mDNS engelli", "Sabit IP ve doğrudan IPP URI kullanın"],
              ["İş hemen iptal oluyor", "Eksik filtre veya sürücü hatası", "cups error_log ve journalctl -u cups inceleyin"],
              ["Tarayıcı izin hatası", "Kullanıcı scanner grubunda değil", "Gruba ekleyip oturumu yenileyin"],
              ["AirScan cihazı görünmüyor", "mDNS VLAN engeli veya yanlış port", "airscan-discover ve doğrudan eSCL testi"],
              ["HP firmware uyarısı", "Plugin veya firmware eksik", "hp-plugin ve hp-check -r çalıştırın"],
              ["Belge bozuk basılıyor", "Yanlış PPD, sürücü veya medya ayarı", "PPD'yi kaldırıp IPP Everywhere ile yeniden ekleyin"],
              ["Ağ yazıcısına erişilemiyor", "Güvenlik duvarı 631 veya alt ağ engeli", "Kaynak adres ve port kurallarını doğrulayın"]
            ],
            [
              ["Queue paused or disabled", "Previous job failure or manual stop", "Run cupsenable and cupsaccept"],
              ["Printer not found", "Network or IP changed, mDNS blocked", "Use a static IP and direct IPP URI"],
              ["Job cancels immediately", "Missing filter or driver error", "Inspect cups error_log and journalctl -u cups"],
              ["Scanner permission error", "User is not in the scanner group", "Add to the group and refresh the session"],
              ["AirScan device not visible", "mDNS VLAN block or wrong port", "airscan-discover and direct eSCL test"],
              ["HP firmware warning", "Plugin or firmware missing", "Run hp-plugin and hp-check -r"],
              ["Document prints corrupted", "Wrong PPD, driver or media setting", "Remove the PPD and re-add with IPP Everywhere"],
              ["Network printer unreachable", "Firewall blocks port 631 or subnet", "Verify source address and port rules"]
            ]
          ),
          code(
            "Günlük ve kuyruk teşhisi",
            "Log and queue diagnostics",
            `lpstat -t
lpstat -l -p OfficePrinter
sudo journalctl -u cups --since "10 minutes ago"
sudo cupsctl --debug-logging
sudo tail -n 120 /var/log/cups/error_log
cupsenable OfficePrinter
cupsaccept OfficePrinter
sudo systemctl restart cups
scanimage -v -L
sudo cupsctl LogLevel=info`,
            "Önce kuyruk durumunu ve son günlükleri okuyun; ayrıntılı günlük kaydı için --debug-logging açılabilir. Sorun çözüldükten sonra LogLevel=info ile günlük seviyesini normale döndürün. Tarayıcıda -v seçeneği arka uç iletişimini ayrıntılı gösterir; gerekiyorsa SANE_DEBUG_DLL gibi ortam değişkenleriyle ilgili arka ucun hata ayıklama çıktısını artırın.",
            "Read the queue state and recent logs first; enable --debug-logging for verbose output. After resolving the issue, return the log level to normal with LogLevel=info. For scanners, -v shows backend communication details; if needed, raise debug output for the relevant backend with environment variables such as SANE_DEBUG_DLL."
          )
        ]
      ),
      section(
        "checklist",
        "check",
        "Uygulama kontrol listesi",
        "Implementation checklist",
        [
          checklist([
            ["Cihazın USB veya ağ bağlantısını ve modelini kaydettim", "I recorded the device connection type, network or USB, and its model"],
            ["CUPS, SANE, Avahi ve ipp-usb paketlerini kurdum", "I installed CUPS, SANE, Avahi and ipp-usb packages"],
            ["Ağ yazıcısına sabit IP veya DHCP rezervasyonu verdim", "I assigned a static IP or DHCP reservation to the network printer"],
            ["Yazıcıyı önce sürücüsüz IPP Everywhere ile ekledim", "I added the printer with driverless IPP Everywhere first"],
            ["Test sayfası yazdırdım ve kuyruk durumunu doğruladım", "I printed a test page and verified the queue state"],
            ["Tarayıcıyı scanimage ve AirScan ile ayrı ayrı test ettim", "I tested the scanner separately with scanimage and AirScan"],
            ["Kullanıcıyı lpadmin ve scanner gruplarına ekledim", "I added the user to the lpadmin and scanner groups"],
            ["CUPS yönetim arayüzünü yalnızca gerekli ağa sınırladım", "I restricted the CUPS administration interface to the required network"],
            ["Yazıcının varsayılan parolasını değiştirdim ve gereksiz servisleri kapattım", "I changed the printer's default password and disabled unused services"],
            ["Firmware ve güncellemeleri için üretici bildirimlerini takip ediyorum", "I follow vendor advisories for firmware and updates"],
            ["Kuyruk ve hata günlüklerini incelemeyi öğrendim", "I learned to inspect queue and error logs"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Linux'ta yazıcı kurulumu, yönetimi ve ağ üzerinden paylaşımını gösterir; ikincisi Türkçe olarak Pardus üzerinde yazıcı yönetimini ve CUPS ayarlarını anlatır. Ek videolar İngilizce olarak CUPS, yazdırma ve taramayı birlikte ele alır, Türkçe olarak Pardus'ta yazıcı kurulumunu adım adım gösterir.`,
            `The two main videos cover the topic in two languages: the first demonstrates printer setup, management and network sharing on Linux in English; the second explains printer management and CUPS settings on Pardus in Turkish. The extras cover CUPS, printing and scanning together in English and show printer setup on Pardus step by step in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "mvBWFqON2LE",
              "Setup, manage, and share printers in Linux",
              "Setup, manage, and share printers in Linux",
              "Ed Goad (İngilizce)",
              "Ed Goad (English)",
              "Linux'ta yazıcı eklemeyi, CUPS ile yönetmeyi ve yazıcıyı diğer bilgisayarlarla paylaşmayı uygulamalı olarak gösterir.",
              "Demonstrates adding a printer on Linux, managing it with CUPS and sharing it with other computers."
            ),
            video(
              "-PJv5s5dx1M",
              "Pardus Eğitimi - 12 : Yazıcı Yönetimi",
              "Pardus Eğitimi - 12 : Yazıcı Yönetimi",
              "Şenol ALDIBAŞ (Türkçe)",
              "Şenol ALDIBAŞ (Turkish)",
              "Pardus masaüstünde yazıcı kurulumunu, CUPS yönetimini ve yazıcı ayarlarını Türkçe olarak anlatır.",
              "Explains printer setup, CUPS management and printer settings on the Pardus desktop in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak CUPS, yazdırma ve tarama kurulumunu birlikte ele alır; ikincisi Türkçe olarak Pardus'ta yazıcı kurulumunu adım adım gösterir.`,
            `Two extras: the first covers CUPS, printing and scanning setup together in English; the second shows printer setup on Pardus step by step in Turkish.`,
            [
              video(
                "En2DJAMpwmY",
                "Installing Printers in Linux | CUPS, Printing, and Scanning",
                "Installing Printers in Linux | CUPS, Printing, and Scanning",
                "Chris Titus Tech (İngilizce)",
                "Chris Titus Tech (English)",
                "Linux'ta CUPS kullanarak yazıcı kurmayı ve çok işlevli cihazlarda tarama yapmayı gösterir.",
                "Shows installing printers with CUPS on Linux and scanning on multifunction devices."
              ),
              video(
                "24aA_J1nFn0",
                "Pardus Yazıcı Kurulumu",
                "Pardus Yazıcı Kurulumu",
                "Nuri TIRAŞ (Türkçe)",
                "Nuri TIRAŞ (Turkish)",
                "Pardus Etap 23 üzerinde yazıcı tanıtmayı ve arka planda çalışan CUPS ayarlarını gösterir.",
                "Shows adding a printer on Pardus Etap 23 and the CUPS settings working behind the scenes."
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
            `Aşağıdaki sekiz resmî kaynak CUPS, IPP, SANE, AirScan, Avahi ve yazıcı sürücüleri konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve cihazınıza özel ayrıntıları kendi dağıtımınızın belgelerinden doğrulayın.`,
            `The eight official resources below are primary references for CUPS, IPP, SANE, AirScan, Avahi and printer drivers. Verify version differences and device-specific details in your own distribution's documentation.`
          ),
          links("", "", [
            ext("https://openprinting.github.io/cups/", "OpenPrinting CUPS", "CUPS'un güncel geliştirme sayfası, sürüm notları ve kaynak deposu.", "Current development page, release notes and source repository for CUPS."),
            ext("https://github.com/OpenPrinting/cups", "CUPS Repository", "CUPS kaynak kodu, sorun takibi ve belge bağlantıları.", "CUPS source code, issue tracker and documentation links."),
            ext("https://openprinting.github.io/", "OpenPrinting", "Sürücüsüz yazdırma, PPD veritabanı ve yazıcı sürücüleri hakkında topluluk kaynağı.", "Community resource on driverless printing, the PPD database and printer drivers."),
            ext("https://www.pwg.org/ipp/", "Printer Working Group: IPP", "IPP standardı, IPP Everywhere ve yazdırma protokolleri hakkında resmî belgeler.", "Official documents on the IPP standard, IPP Everywhere and printing protocols."),
            ext("https://gitlab.com/sane-project", "SANE Project", "SANE kaynak kodları, desteklenen tarayıcılar ve arka uç belgeleri.", "SANE source repositories, supported scanners and backend documentation."),
            ext("https://github.com/alexpevzner/sane-airscan", "sane-airscan", "eSCL ve WSD destekli ağ tarayıcıları için arka uç belgeleri ve sürüm notları.", "Backend documentation and release notes for eSCL and WSD network scanners."),
            ext("https://avahi.org/", "Avahi", "mDNS ve DNS-SD tabanlı ağ servisi keşfi için resmî proje sayfası.", "Official project page for mDNS and DNS-SD based network service discovery."),
            ext("https://developers.hp.com/hp-linux-imaging-and-printing", "HPLIP", "HP yazıcıları için Linux sürücüleri, firmware araçları ve destek belgeleri.", "Linux drivers, firmware tools and support documentation for HP printers.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideOfficeHardware]);
})();
