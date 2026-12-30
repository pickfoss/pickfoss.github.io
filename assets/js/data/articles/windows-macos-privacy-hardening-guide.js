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

  var guideOsPrivacy = {
    id: "windows-macos-privacy-hardening-guide",
    category: "privacy-security",
    order: 45,
    icon: "shield-check",
    tone: "plum",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingTime: 38,
    level: L("Orta", "Intermediate"),
    title: L(
      "Windows ve macOS Gizlilik Sertleştirme Rehberi",
      "Windows and macOS Privacy Hardening Guide"
    ),
    summary: L(
      "Windows 11 ve macOS'ta hesapları, telemetriyi, disk şifrelemeyi, güvenlik duvarını, tarayıcıyı, DNS ve VPN ayarlarını, yedekleri ve veri minimizasyonunu denetim komutlarıyla birlikte adım adım sertleştirin.",
      "Harden Windows 11 and macOS step by step with audit commands covering accounts, telemetry, disk encryption, firewalls, browsers, DNS and VPN settings, backups and data minimisation."
    ),
    highlights: L(
      [
        "Windows 11 ve macOS için tehdit modeli ve sertleştirme öncelikleri",
        "Hesap, kimlik doğrulama, BitLocker ve FileVault ayarlarının doğrulanması",
        "Windows telemetri politikaları, Recall, Copilot ve gereksiz özelliklerin kapatılması",
        "macOS gizlilik izinleri, Gatekeeper, Lockdown Mode ve arka plan servisleri",
        "Tarayıcı, DNS, VPN, yedekleme ve veri imhası için uygulanabilir komutlar"
      ],
      [
        "Threat model and hardening priorities for Windows 11 and macOS",
        "Verifying accounts, authentication, BitLocker and FileVault settings",
        "Disabling Windows telemetry policies, Recall, Copilot and unnecessary features",
        "macOS privacy permissions, Gatekeeper, Lockdown Mode and background services",
        "Actionable commands for browser, DNS, VPN, backups and data disposal"
      ]
    ),
    tags: L(
      ["Windows 11", "macOS", "Gizlilik", "Sertleştirme", "BitLocker", "FileVault", "Güvenlik"],
      ["Windows 11", "macOS", "Privacy", "Hardening", "BitLocker", "FileVault", "Security"]
    ),
    sections: [
      section(
        "threat-model-baseline",
        "circle-help",
        "Tehdit modeli, öncelikler ve değişiklik öncesi temel",
        "Threat model, priorities and the pre-change baseline",
        [
          p(
            `Gizlilik sertleştirmesi yalnızca ayar kapatmak değildir; hangi verinin kimden korunacağını netleştirmektir. Günlük kullanıcı için öncelik hesap güvenliği, disk şifrelemesi, güncellemeler ve tarayıcı hijyenidir. Kurumsal veya yüksek riskli kullanımda ise telemetri politikaları, uygulama denetimi, ağ segmentasyonu ve olay sonrası inceleme günlükleri öne çıkar. Her sertleştirme adımı bir bakım ve uyumluluk maliyeti getirir; ölçmeden uygulamayın.`,
            `Privacy hardening is not only turning settings off; it means clarifying which data you are protecting and from whom. For everyday users the priorities are account security, disk encryption, updates and browser hygiene. For organisational or high-risk use, telemetry policies, application control, network segmentation and post-incident logs move to the foreground. Every hardening step carries a maintenance and compatibility cost; do not apply it without measurement.`
          ),
          table(
            ["Öncelik", "Windows 11", "macOS", "Doğrulama"],
            ["Priority", "Windows 11", "macOS", "Verification"],
            [
              ["Hesap ve kimlik", "Yerel veya iş hesabı, Windows Hello, MFA", "Apple ID ayrımı, güçlü parola, Touch ID", "Hesaplar ve oturum ayarları"],
              ["Disk şifreleme", "BitLocker ve kurtarma anahtarı", "FileVault ve kurtarma anahtarı", "manage-bde -status, fdesetup status"],
              ["Güncelleme", "Windows Update ve Defender imzaları", "Yazılım Güncellemeleri ve XProtect", "Güncelleme geçmişi, softwareupdate -l"],
              ["Uygulama kaynağı", "Smart App Control, Defender, Store", "Gatekeeper, Notarization, Sandbox", "spctl --status, imza denetimi"],
              ["Ağ ve DNS", "Güvenlik duvarı, DoH, VPN", "Uygulama güvenlik duvarı, Private Relay", "scutil --dns, firewall durumu"],
              ["Veri minimizasyonu", "Telemetri ve reklam kimliği", "Analitik, Siri, Spotlight, izinler", "Politika ve gizlilik ayarları"],
              ["Yedek ve geri dönüş", "File History, imaj, kurtarma anahtarı", "Time Machine, şifreli harici disk", "Geri yükleme denemesi"]
            ],
            [
              ["Account and identity", "Local or work account, Windows Hello, MFA", "Separate Apple ID, strong password, Touch ID", "Accounts and sign-in settings"],
              ["Disk encryption", "BitLocker and recovery key", "FileVault and recovery key", "manage-bde -status, fdesetup status"],
              ["Update", "Windows Update and Defender signatures", "Software Update and XProtect", "Update history, softwareupdate -l"],
              ["Application source", "Smart App Control, Defender, Store", "Gatekeeper, notarisation, sandbox", "spctl --status, signature check"],
              ["Network and DNS", "Firewall, DoH, VPN", "Application firewall, Private Relay", "scutil --dns, firewall state"],
              ["Data minimisation", "Telemetry and advertising ID", "Analytics, Siri, Spotlight, permissions", "Policies and privacy settings"],
              ["Backup and rollback", "File History, image, recovery key", "Time Machine, encrypted external disk", "Restore attempt"]
            ]
          ),
          p(
            `Değişiklik yapmadan önce yedek alın ve mevcut durumu kaydedin. Windows'ta kayıt defteri anahtarlarını dışa aktarın, BitLocker kurtarma anahtarının hesapta ve çevrimdışı bir yerde bulunduğunu doğrulayın. macOS'ta FileVault kurtarma anahtarını güvenli bir yerde saklayın ve Time Machine yedeğinin çalıştığını kontrol edin. Sertleştirme sonrası bir şey bozulursa en son değiştirdiğiniz ayarı geri almak, tüm sistemi yeniden kurmaktan çok daha hızlıdır.`,
            `Before changing anything, back up and record the current state. On Windows export registry keys and confirm the BitLocker recovery key is stored in your account and offline. On macOS store the FileVault recovery key securely and verify Time Machine is working. If something breaks after hardening, reverting the last change you made is much faster than reinstalling the entire system.`
          )
        ]
      ),
      section(
        "accounts-updates",
        "users",
        "Hesaplar, kimlik doğrulama ve güncellemeler",
        "Accounts, authentication and updates",
        [
          p(
            `Günlük kullanım için yönetici olmayan bir hesap kullanın; yönetici yetkisi yalnızca kurulum ve sistem ayarları gerektiğinde istenmeli. Windows'ta Windows Hello, parola yöneticisiyle üretilmiş benzersiz parolalar ve mümkünse güvenlik anahtarı veya passkey kullanın. macOS'ta Apple ID'yi kritik veri ve cihaz yönetimi için ayrı değerlendirin; iCloud'da Gelişmiş Veri Koruması'nı destekleyen bölgelerde etkinleştirin.`,
            `Use a non-administrator account for daily work; administrator rights should be requested only for installation and system settings. On Windows use Windows Hello, unique passwords from a password manager and a security key or passkey where possible. On macOS evaluate Apple ID separately for critical data and device management; enable Advanced Data Protection for iCloud where supported in your region.`
          ),
          code(
            "Windows hesap, şifreleme ve güncelleme denetimi",
            "Windows account, encryption and update checks",
            `Get-LocalUser | Select-Object Name, Enabled, PasswordRequired
Get-BitLockerVolume | Select-Object MountPoint, VolumeStatus, ProtectionStatus, EncryptionPercentage
Get-MpComputerStatus | Select-Object AMServiceEnabled, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated
Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\\Microsoft\\Windows\\DeviceGuard | Select-Object -ExpandProperty SecurityServicesRunning
Confirm-SecureBootUEFI
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 5
manage-bde -status`,
            "BitLocker açık değilse Denetim Masası'ndan veya yönetici PowerShell'de Enable-BitLocker komutuyla etkinleştirin ve kurtarma anahtarını güvenli biçimde saklayın. SecurityServicesRunning değerinde 2 bulunması bellek bütünlüğünün etkin olduğunu gösterir; sanal makinelerde bu kontrol farklılık gösterebilir. Confirm-SecureBootUEFI yalnızca UEFI sistemlerde çalışır.",
            "If BitLocker is not enabled, turn it on from Control Panel or with Enable-BitLocker in an administrator PowerShell and store the recovery key securely. A value of 2 in SecurityServicesRunning indicates memory integrity is enabled; this check can differ on virtual machines. Confirm-SecureBootUEFI works only on UEFI systems."
          ),
          code(
            "macOS şifreleme, gatekeeper ve güncelleme denetimi",
            "macOS encryption, Gatekeeper and update checks",
            `fdesetup status
csrutil status
spctl --status
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate
sudo systemsetup -getremotelogin
softwareupdate -l
sw_vers
pmset -g batt`,
            "FileVault kapalıysa Sistem Ayarları > Gizlilik ve Güvenlik > FileVault bölümünden açın veya sudo fdesetup enable çalıştırın; kurtarma anahtarını çevrimdışı saklayın. csrutil status Sistem Bütünlüğü Koruması'nın açık olduğunu, spctl --status Gatekeeper değerlendirmesinin etkin olduğunu göstermelidir. softwareupdate -l bekleyen güncellemeleri listeler.",
            "If FileVault is off, enable it from System Settings > Privacy & Security > FileVault or run sudo fdesetup enable; store the recovery key offline. csrutil status should show System Integrity Protection enabled and spctl --status should show Gatekeeper assessment enabled. softwareupdate -l lists pending updates."
          ),
          callout(
            "warn",
            "Kurtarma anahtarını kaybetmek veri kaybıdır",
            "Losing the recovery key means losing data",
            "BitLocker veya FileVault açıkken kurtarma anahtarını yalnızca cihazın üzerinde tutmak, disk arızasında veya anakart değişiminde veriye erişimi imkânsız kılabilir. Anahtarı şifreli bir parola yöneticisinde ve çevrimdışı güvenli bir yerde saklayın.",
            "With BitLocker or FileVault enabled, keeping the recovery key only on the device can make data inaccessible after a disk failure or motherboard replacement. Store the key in an encrypted password manager and in a secure offline location."
          )
        ]
      ),
      section(
        "windows-telemetry",
        "activity",
        "Windows 11 telemetri, Recall ve gereksiz özellikler",
        "Windows 11 telemetry, Recall and unnecessary features",
        [
          p(
            `Windows 11'de gizlilik ayarları Ayarlar > Gizlilik ve güvenlik altında toplanmıştır; ancak bazı politikalar yalnızca Grup İlkesi, kayıt defteri veya PowerShell ile yönetilebilir. Tanılama verilerini kurumsal sürümlerde en aza indirebilir, tüketici özelliklerini ve önerileri kapatabilir, reklam kimliğini devre dışı bırakabilirsiniz. Windows 11 24H2 ve sonrasında Copilot+ bilgisayarlarda Recall'un ayrıca kapatılması gerekir.`,
            `In Windows 11 privacy settings are grouped under Settings > Privacy & security, but some policies can be managed only through Group Policy, the registry or PowerShell. On enterprise editions you can minimise diagnostic data, turn off consumer features and suggestions and disable the advertising ID. On Windows 11 24H2 and later Copilot+ PCs, Recall must also be disabled separately.`
          ),
          steps([
              "Ayarlar > Gizlilik ve güvenlik > Tanılama ve geri bildirim bölümünde isteğe bağlı tanılama verilerini kapatın ve geri bildirim sıklığını asla yapın.",
              "Ayarlar > Kişiselleştirme > Başlangıç bölümünde önerileri, ipuçlarını ve mağaza önerilerini kapatın.",
              "Ayarlar > Gizlilik ve güvenlik > Arama izinleri bölümünde bulut içeriği aramasını ve arama vurgularını kapatın.",
              "Ayarlar > Uygulamalar > Yüklü uygulamalar bölümünde kullanmadığınız arka plan uygulamalarını ve başlangıç öğelerini kaldırın.",
              "Recall kullanılabilir değilse veya istemiyorsanız Ayarlar > Gizlilik ve güvenlik > Recall bölümünden kapatın ve anlık görüntüleri silin.",
              "Office gibi uygulamalarda isteğe bağlı bağlı deneyimleri kapatın; cihaz telemetrisi politikasının uygulama telemetrisini tamamen kapatmadığını unutmayın."
            ]),
          code(
            "Windows telemetri ve tüketici özellikleri politikaları",
            "Windows telemetry and consumer feature policies",
            `New-Item -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection' -Force
Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection' -Name 'AllowTelemetry' -Type DWord -Value 0
New-Item -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\CloudContent' -Force
Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\CloudContent' -Name 'DisableWindowsConsumerFeatures' -Type DWord -Value 1
Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\CloudContent' -Name 'DisableConsumerAccountStateContent' -Type DWord -Value 1
New-Item -Path 'HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\AdvertisingInfo' -Force
Set-ItemProperty -Path 'HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\AdvertisingInfo' -Name 'Enabled' -Type DWord -Value 0
gpupdate /force`,
            "AllowTelemetry değeri 0 yalnızca Enterprise ve Education sürümlerinde isteğe bağlı veriyi tamamen kapatır; Pro sürümünde en düşük değer 1'dir. Bu kayıtlar yönetici PowerShell'de uygulanmalıdır ve değişikliklerin etkili olması için oturum kapatılıp açılmalıdır. Kurumsal cihazlarda grup ilkesi merkezi olarak yönetiliyorsa yerel kayıtların üzerine yazılabileceğini dikkate alın.",
            "AllowTelemetry value 0 completely disables optional data only on Enterprise and Education editions; the minimum value on Pro is 1. These registry entries should be applied in an administrator PowerShell and the session should be signed out and back in for changes to take effect. On managed devices central Group Policy may overwrite local entries."
          ),
          code(
            "Recall, Copilot ve etkinlik geçmişi ayarları",
            "Recall, Copilot and activity history settings",
            `Get-WindowsOptionalFeature -Online -FeatureName Recall
Disable-WindowsOptionalFeature -Online -FeatureName Recall -NoRestart
New-Item -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\WindowsAI' -Force
Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\WindowsAI' -Name 'DisableAIDataAnalysis' -Type DWord -Value 1
New-Item -Path 'HKCU:\\Software\\Policies\\Microsoft\\Windows\\WindowsCopilot' -Force
Set-ItemProperty -Path 'HKCU:\\Software\\Policies\\Microsoft\\Windows\\WindowsCopilot' -Name 'TurnOffWindowsCopilot' -Type DWord -Value 1
New-Item -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\System' -Force
Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\System' -Name 'EnableActivityFeed' -Type DWord -Value 0
Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\System' -Name 'PublishUserActivities' -Type DWord -Value 0
Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\System' -Name 'UploadUserActivities' -Type DWord -Value 0`,
            "Recall özelliği cihazda yoksa Get-WindowsOptionalFeature hata döndürebilir; bu durumda ilgili kayıt defteri politikası yine de zararsızdır. Kayıt defteri değişikliklerinden önce ilgili anahtarları reg export ile yedekleyin. Recall anlık görüntülerini kapatmak, mevcut kayıtları otomatik olarak silmez; Ayarlar üzerinden Recall verilerini ayrıca temizleyin.",
            "If the Recall feature is absent on the device, Get-WindowsOptionalFeature may return an error; the registry policy is still harmless. Back up the relevant keys with reg export before changing the registry. Disabling Recall snapshots does not automatically delete existing data; clear Recall data separately from Settings."
          ),
          callout(
            "info",
            "Gizlilik ayarlarını işlevsellikle dengeleyin",
            "Balance privacy settings with functionality",
            "Tanılama verilerini kapatmak bazı sorun giderme ve güncelleme özelliklerini sınırlayabilir; Store, Windows Update veya kurumsal yönetim araçları beklenmedik davranabilir. Her değişikliği not edin, bir hafta gözlemleyin ve gerekirse tek tek geri alın.",
            "Disabling diagnostic data may limit some troubleshooting and update features; Store, Windows Update or management tools may behave unexpectedly. Note every change, observe for a week and revert individually if needed."
          )
        ]
      ),
      section(
        "windows-security",
        "shield-check",
        "Windows güvenlik yüzeyini daraltma",
        "Reducing the Windows security surface",
        [
          p(
            `Windows'ta gizlilik ile güvenlik birbirini destekler; saldırgan bir kez kod çalıştırdığında telemetri ayarları ikinci plana düşer. Microsoft Defender'ın gerçek zamanlı korumasını, bulut tabanlı korumayı ve davranış izlemeyi açık tutun. Güvenlik duvarının tüm profillerde etkin olduğundan emin olun, Uzak Masaüstü'nü kullanmıyorsanız kapatın, SMBv1 gibi eski protokolleri devre dışı bırakın ve PowerShell günlüklerini incelemeyi öğrenin.`,
            `On Windows, privacy and security reinforce each other; once an attacker executes code, telemetry settings become secondary. Keep Microsoft Defender real-time protection, cloud-delivered protection and behaviour monitoring enabled. Ensure the firewall is active on every profile, disable Remote Desktop if unused, turn off legacy protocols such as SMBv1 and learn to inspect PowerShell logs.`
          ),
          code(
            "Windows güvenlik denetimi ve sertleştirme",
            "Windows security audit and hardening",
            `Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction, DefaultOutboundAction
Set-NetFirewallProfile -Profile Domain, Public, Private -Enabled True -DefaultInboundAction Block
Get-MpComputerStatus | Select-Object RealTimeProtectionEnabled, BehaviorMonitorEnabled, CloudBlockLevel, TamperProtectionSource
Set-ItemProperty -Path 'HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server' -Name 'fDenyTSConnections' -Type DWord -Value 1
Set-SmbServerConfiguration -EnableSMB1Protocol $false -Force
Disable-WindowsOptionalFeature -Online -FeatureName SMB1Protocol -NoRestart
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All | Select-Object FeatureName, State`,
            "Güvenlik duvarı kurallarında gelen trafiği varsayılan olarak engellemek, yalnızca gerekli portları açmanızı zorlar. Uzak Masaüstü'nü kapatmak 3389 portunu kullanmadığınız sürece saldırı yüzeyini azaltır. SMBv1 eski NAS ve yazıcılarla uyumluluk gerektirebilir; kapatmadan önce ağınızdaki eski cihazları kontrol edin.",
            "Blocking inbound traffic by default in firewall rules forces you to open only required ports. Disabling Remote Desktop reduces attack surface as long as you do not use port 3389. SMBv1 may be required for older NAS devices and printers; check legacy devices on your network before disabling it."
          ),
          p(
            `Smart App Control yalnızca yeni Windows kurulumlarında etkin olabilir ve imzasız uygulamaları engelleyerek fidye yazılımı riskini azaltır; eski uygulamalarınız varsa kapatma veya yalnızca denetim moduyla başlama kararını test edin. Çekirdek yalıtımı altındaki bellek bütünlüğü (HVCI) sürücü uyumluluğu gerektirir; etkinleştirmeden önce üretici sürücülerinin desteklediğini doğrulayın. Kurumsal ortamda uygulama kontrolü için Windows Defender Application Control veya AppLocker politikalarını değerlendirin.`,
            `Smart App Control can be enabled only on new Windows installations and reduces ransomware risk by blocking unsigned applications; if you have older applications, test before deciding to turn it off or start with evaluation mode. Memory integrity (HVCI) under core isolation requires driver compatibility; confirm vendor drivers support it before enabling. For application control in organisations evaluate Windows Defender Application Control or AppLocker policies.`
          ),
          code(
            "Şüpheli etkinlik ve oturum açma günlükleri",
            "Suspicious activity and sign-in logs",
            `Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20 | Select-Object TimeCreated, Message
Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-PowerShell/Operational'; Id=4104} -MaxEvents 10 | Select-Object TimeCreated, Message
Get-LocalGroupMember -Group 'Administrators'
Get-LocalUser | Where-Object Enabled -eq $true | Select-Object Name, LastLogon
Get-SmbShare | Select-Object Name, Path, CurrentUsers`,
            "Başarısız oturum açma olayları (4625) art arda geliyorsa parola saldırısı veya yanlış yapılandırılmış bir servis olabilir. PowerShell 4104 günlükleri çalıştırılan betik bloklarını gösterir; kurumsal ortamda merkezi toplama için Sysmon veya olay iletimi düşünün. Yerel yönetici grubunda beklenmeyen hesaplar varsa hemen inceleyin.",
            "Repeated failed sign-in events (4625) may indicate a password attack or a misconfigured service. PowerShell 4104 logs show executed script blocks; consider Sysmon or event forwarding for central collection in organisations. Investigate immediately if the local administrators group contains unexpected accounts."
          )
        ]
      ),
      section(
        "macos-accounts-filevault",
        "lock",
        "macOS hesap, FileVault ve sistem bütünlüğü",
        "macOS account, FileVault and system integrity",
        [
          p(
            `macOS'ta Apple silicon ve T2 çipli Mac'lerde disk şifrelemesi donanım tarafından desteklenir; yine de FileVault'un etkin ve kurtarma anahtarının sizin kontrolünüzde olduğundan emin olun. Günlük kullanımda yönetici olmayan bir hesap kullanın, otomatik oturum açmayı kapatın ve ekran kilidini kısa bir süreye ayarlayın. Gatekeeper, Sistem Bütünlüğü Koruması (SIP) ve XProtect açık kalmalıdır; bunları kapatmak yalnızca geliştirme veya kurtarma gibi özel durumlarda ve geçici olarak düşünülmelidir.`,
            `On macOS with Apple silicon and T2 chips disk encryption is supported by hardware; still ensure FileVault is enabled and the recovery key is under your control. Use a non-administrator account for daily work, disable automatic login and set a short screen lock timeout. Gatekeeper, System Integrity Protection (SIP) and XProtect must stay enabled; disabling them should be considered only temporarily for special development or recovery cases.`
          ),
          code(
            "macOS güvenlik durumu denetimi",
            "macOS security posture check",
            `fdesetup status
sudo fdesetup enable
csrutil status
spctl --status
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --setglobalstate on
sudo systemsetup -setremotelogin off
softwareupdate -l
system_profiler SPHardwareDataType | grep -E 'Chip|Model|Serial'`,
            "sudo fdesetup enable FileVault'u açar ve kurtarma anahtarı üretir; bu komut yönetici parolası ister ve üretilen anahtar mutlaka güvenli bir yerde saklanmalıdır. Uygulama güvenlik duvarını açmak gelen bağlantıları uygulama bazında denetler; sistem ayarlarında gizli servislerin izinlerini de gözden geçirin. Uzak oturum açma kapalı olmalıdır, ancak uzaktan destek için ayrı bir yöntem kullanıyorsanız bunu belgeleyin.",
            "sudo fdesetup enable turns on FileVault and generates a recovery key; this command asks for the administrator password and the generated key must be stored securely. Enabling the application firewall controls incoming connections per application; also review hidden service permissions in System Settings. Remote login should be disabled unless you use a separate documented method for remote support."
          ),
          p(
            `Apple ID ve iCloud, cihazlar arasında veri eşitlemeyi kolaylaştırır ancak aynı zamanda veri toplama yüzeyini genişletir. Kritik veriler için Gelişmiş Veri Koruması'nı etkinleştirin, iCloud yedeklerinin uçtan uca şifreli olduğundan emin olun ve hangi uygulamaların iCloud'a eriştiğini düzenli olarak gözden geçirin. Kayıp cihazda hesabı kilitleme ve Uydu üzerinden acil durum gibi kurtarma seçeneklerini önceden test edin.`,
            `Apple ID and iCloud make syncing across devices easy but also expand the data collection surface. Enable Advanced Data Protection for critical data, ensure iCloud backups are end-to-end encrypted and regularly review which applications access iCloud. Test recovery options such as locking the account on a lost device and emergency features in advance.`
          )
        ]
      ),
      section(
        "macos-privacy",
        "shield-check",
        "macOS gizlilik izinleri ve arka plan servisleri",
        "macOS privacy permissions and background services",
        [
          p(
            `Sistem Ayarları > Gizlilik ve Güvenlik bölümünde hangi uygulamanın kamera, mikrofon, konum, kişiler, takvim, tam disk erişimi veya ekran kaydı iznine sahip olduğunu tek tek gözden geçirin. Gereksiz izinleri kaldırın; ekran kaydı ve erişilebilirlik izinleri özellikle güçlü yetkilerdir. Analitik ve iyileştirmeler, reklam, Siri ve Spotlight önerileri bölümlerinde veri paylaşımını azaltın.`,
            `In System Settings > Privacy & Security review which applications have permission for camera, microphone, location, contacts, calendars, full disk access or screen recording. Remove unnecessary permissions; screen recording and accessibility permissions are especially powerful. Reduce data sharing in Analytics & Improvements, Advertising, Siri and Spotlight suggestions.`
          ),
          table(
            ["Ayar", "Yol", "Öneri", "Etkisi"],
            ["Setting", "Path", "Recommendation", "Impact"],
            [
              ["Konum hizmetleri", "Gizlilik ve Güvenlik > Konum Servisleri", "Yalnızca gerekli uygulamalar", "Harita ve hava durumu sınırlanabilir"],
              ["Analitik", "Gizlilik ve Güvenlik > Analitik ve İyileştirmeler", "Paylaşımı kapat", "Tanılama verisi azalır"],
              ["Reklam", "Gizlilik ve Güvenlik > Reklam", "Kişiselleştirilmiş reklamları kapat", "Reklam profili zayıflar"],
              ["Siri ve Spotlight", "Siri ve Spotlight", "Önerileri ve Siri iyileştirmelerini kapat", "Arama önerileri azalır"],
              ["Tam Disk Erişimi", "Gizlilik ve Güvenlik > Tam Disk Erişimi", "Yalnızca gerekli araçlar", "Yedekleme ve güvenlik araçları etkilenir"],
              ["Ekran Kaydı", "Gizlilik ve Güvenlik > Ekran ve Sistem Sesi Kaydı", "Yalnızca güvenilir uygulamalar", "Uzaktan destek ve toplantılar etkilenir"],
              ["Lockdown Mode", "Gizlilik ve Güvenlik > Lockdown Mode", "Yüksek risk varsa aç", "Bazı özellikler ve eklentiler sınırlanır"]
            ],
            [
              ["Location Services", "Privacy & Security > Location Services", "Only required apps", "Maps and weather features may be limited"],
              ["Analytics", "Privacy & Security > Analytics & Improvements", "Turn sharing off", "Diagnostic data decreases"],
              ["Advertising", "Privacy & Security > Advertising", "Turn off personalised ads", "Advertising profile weakens"],
              ["Siri and Spotlight", "Siri & Spotlight", "Disable suggestions and Siri improvements", "Search suggestions decrease"],
              ["Full Disk Access", "Privacy & Security > Full Disk Access", "Only required tools", "Backup and security tools are affected"],
              ["Screen Recording", "Privacy & Security > Screen & System Audio Recording", "Only trusted apps", "Remote support and meetings are affected"],
              ["Lockdown Mode", "Privacy & Security > Lockdown Mode", "Enable for high-risk use", "Some features and extensions are restricted"]
            ]
          ),
          code(
            "macOS arka plan öğeleri ve güvenlik duvarı",
            "macOS background items and firewall",
            `launchctl list | grep -v com.apple
ls -la ~/Library/LaunchAgents
ls -la /Library/LaunchAgents
sudo ls -la /Library/LaunchDaemons
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --listapps
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --getstealthmode
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --setstealthmode on`,
            "Üçüncü taraf arka plan servislerini hem kullanıcı hem sistem dizinlerinde inceleyin; tanımadığınız bir ajan varsa uygulamasını kaldırmadan önce kaynağını araştırın. Gizli mod açıkken sistem gelen isteklere yanıt vermez, bu sayaç ve ağ teşhis araçlarını etkileyebilir. Sistem Ayarları > Genel > Oturum Açma ve Uzantılar bölümünden arka plan öğelerini de kontrol edin.",
            "Inspect third-party background services in both user and system directories; if you find an unknown agent, research its source before removing the application. With stealth mode enabled the system does not respond to unsolicited requests, which may affect counters and network diagnostics. Also check background items under System Settings > General > Login Items & Extensions."
          )
        ]
      ),
      section(
        "browsers-extensions",
        "globe",
        "Tarayıcı, eklenti ve kimlik hijyeni",
        "Browser, extension and identity hygiene",
        [
          p(
            `Masaüstünde en çok dış veriyle temas eden uygulama tarayıcıdır. Chrome, Edge, Firefox ve Safari'de reklam ve izleyici engellemeyi etkinleştirin; Firefox'ta gelişmiş izleme korumasını sıkı, Safari'de çapraz site izlemeyi engelle ve IP adresini gizle seçeneklerini açın. Eklentileri en aza indirin, kaynağı bilinmeyen eklentilere geniş izin vermeyin ve her siteye aynı hesapla giriş yapmayın.`,
            `On the desktop the browser is the application with the most exposure to external data. Enable ad and tracker blocking in Chrome, Edge, Firefox and Safari; use strict tracking protection in Firefox and enable Prevent Cross-Site Tracking and Hide IP Address in Safari. Minimise extensions, avoid granting broad permissions to unknown extensions and do not sign in to every site with the same identity.`
          ),
          bulletList([
            ["Parolaları tarayıcı yerine açık kaynak veya denetlenmiş bir parola yöneticisinde saklayın ve tüm hesaplarda tekil parola kullanın", "Store passwords in an open-source or audited password manager instead of the browser and use unique passwords on every account"],
            ["Kritik hesaplarda passkey, güvenlik anahtarı veya iki adımlı doğrulamayı etkinleştirin", "Enable passkeys, security keys or two-factor authentication on critical accounts"],
            ["Tarayıcı profillerini kişisel, iş ve anonim kullanım için ayırın; profil senkronizasyonunu bilinçli açın", "Separate browser profiles for personal, work and anonymous use; enable profile sync deliberately"],
            ["Gelişmeciler için gerekli olmayan eklentileri kaldırın ve her güncellemede izinlerini kontrol edin", "Remove extensions that are not required and review their permissions after every update"],
            ["Gizli sekme yalnızca yerel geçmişi temizler; ağ, işveren veya site tarafında anonimlik sağlamaz", "Private browsing only clears local history; it does not provide anonymity from the network, employer or website"],
            ["Şifreli DNS veya VPN kullanırken tarayıcının kendi güvenli DNS ayarının çakışmadığını kontrol edin", "When using encrypted DNS or a VPN check that the browser's secure DNS setting does not conflict"]
          ]),
          p(
            `Kurumsal cihazlarda tarayıcı politikalarını merkezi olarak yönetmek, eklenti izin listesi ve güncelleme zorunluluğu getirmek daha etkilidir. Kişisel cihazlarda ise her eklentinin yayıncısını, izinlerini ve son güncelleme tarihini kontrol etmek temel alışkanlık olmalıdır. Tarayıcı senkronizasyonu hesap ele geçirildiğinde geçmişi, yer imlerini ve kayıtlı parolaları riske atabilir; kritik parolaları tarayıcıda tutmayın.`,
            `On organisational devices, central browser policy management, an extension allowlist and mandatory updates are more effective. On personal devices, checking every extension's publisher, permissions and last update date should be a basic habit. Browser sync can expose history, bookmarks and saved passwords if the account is compromised; do not keep critical passwords in the browser.`
          )
        ]
      ),
      section(
        "network-dns",
        "wifi",
        "Ağ, DNS, VPN ve güvenlik duvarı",
        "Network, DNS, VPN and firewall",
        [
          p(
            `Gizlilik için ağ trafiğini şifrelemek ve DNS sorgularının nereye gittiğini bilmek gerekir. Ev yönlendiricisinde yönetici parolasını değiştirin, uzaktan yönetimi kapatın, WPA3 veya WPA2 kullanın ve misafir ağı ile akıllı ev cihazlarını ayrı tutun. İşletim sisteminde DNS-over-HTTPS veya DNS-over-TLS destekleyen bir çözümleyici seçin; VPN kullanıyorsanız çıkış IP'sini, DNS sızıntısını ve bağlantı kesildiğinde trafiğin durduğunu test edin.`,
            `For privacy you need to encrypt network traffic and know where DNS queries go. Change the home router administrator password, disable remote management, use WPA3 or WPA2 and separate guest and smart-home devices. On the operating system choose a resolver supporting DNS-over-HTTPS or DNS-over-TLS; when using a VPN test the exit IP, DNS leaks and that traffic stops if the connection drops.`
          ),
          code(
            "DNS, bağlantı ve sızıntı kontrolleri",
            "DNS, connection and leak checks",
            `Resolve-DnsName example.com -Type A
Get-DnsClientServerAddress -AddressFamily IPv4
curl.exe -s https://www.cloudflare.com/cdn-cgi/trace
scutil --dns
nslookup example.com
curl -s https://www.cloudflare.com/cdn-cgi/trace
ipconfig /all`,
            "Windows'ta Resolve-DnsName ve Get-DnsClientServerAddress etkin DNS sunucularını, macOS'ta scutil --dns çözümleyici yapılandırmasını gösterir. cloudflare.com/cdn-cgi/trace yanıtındaki ip satırı çıkış adresinizi verir; VPN açıkken bu adres değişmeli ve DNS sunucusu VPN içindeki çözümleyici olmalıdır. ipconfig /all her arayüzün DNS ayarını listeler.",
            "On Windows Resolve-DnsName and Get-DnsClientServerAddress show active DNS servers, while scutil --dns shows resolver configuration on macOS. The ip line in cloudflare.com/cdn-cgi/trace output gives your exit address; with a VPN active this address should change and the DNS server should be the resolver inside the VPN. ipconfig /all lists DNS settings for every interface."
          ),
          callout(
            "warn",
            "Ücretsiz VPN'lerin iş modelini sorun",
            "Question the business model of free VPNs",
            "Reklamsız ve ücretsiz bir VPN genellikle veri satışı, reklam enjeksiyonu veya kullanıcı trafiğinin analiziyle finanse edilir. Sağlayıcının merkezî olmaması, açık kaynak istemcisi, bağımsız denetimi ve net gizlilik politikası yoksa hassas işlemler için kullanmayın.",
            "A free VPN without ads is usually funded by data sales, ad injection or analysis of user traffic. Do not use it for sensitive activity unless the provider offers decentralisation, an open-source client, independent audits and a clear privacy policy."
          )
        ]
      ),
      section(
        "data-backups",
        "hard-drive",
        "Yedekleme, veri minimizasyonu ve güvenli imha",
        "Backups, data minimisation and secure disposal",
        [
          p(
            `Şifreleme ve gizlilik ayarları yedeğin yerine geçmez. Windows'ta File History veya kurumsal yedekleme, macOS'ta Time Machine kullanın ve yedeği şifreli bir harici diskte ya da uçtan uca şifreli bir bulut konumunda tutun. 3-2-1 kuralını uygulayın: en az üç kopya, iki farklı ortam, biri depolarında. Yedekten geri yüklemeyi belirli aralıklarla test edin.`,
            `Encryption and privacy settings do not replace backups. Use File History or organisational backup on Windows and Time Machine on macOS, and keep the backup on an encrypted external disk or an end-to-end encrypted cloud location. Apply the 3-2-1 rule: at least three copies, two different media and one offsite. Test restoring from backup periodically.`
          ),
          code(
            "Yedek ve meta veri araçları",
            "Backup and metadata tools",
            `wbadmin get versions
Get-BitLockerVolume | Select-Object MountPoint, ProtectionStatus
tmutil listlocalsnapshots /
tmutil destinationinfo
exiftool -all= -overwrite_original photo.jpg
exiftool -a -G1 -s document.pdf`,
            "Windows'ta wbadmin kullanılabilir yedekleri listeler; BitLocker açık bir harici disk yedeğin de şifreli kalmasını sağlar. macOS'ta tmutil yerel anlık görüntüleri ve Time Machine hedeflerini gösterir. exiftool ile paylaşmadan önce fotoğraflardan konum, cihaz ve tarih meta verilerini kaldırabilir; belgelerde hangi meta verilerin kaldığını inceleyebilirsiniz.",
            "On Windows wbadmin lists available backups; BitLocker on an external disk keeps the backup encrypted as well. On macOS tmutil shows local snapshots and Time Machine destinations. exiftool can remove location, device and date metadata from photos before sharing, and inspect what metadata remains in documents."
          ),
          p(
            `Veri minimizasyonu, toplanan veriyi azaltmakla başlar: kullanmadığınız hesapları kapatın, eski dosyaları arşivleyin veya silin, tarayıcı ve uygulama izinlerini düzenli gözden geçirin. Cihazı elden çıkarırken yalnızca dosya silmek yeterli değildir; tam disk şifrelemesi açıksa şifreleme anahtarını yok etmek (crypto-erase) ve fabrika ayarlarına dönmek modern disklerde en güvenilir yöntemdir.`,
            `Data minimisation starts with collecting less: close unused accounts, archive or delete old files and regularly review browser and application permissions. Deleting files alone is not enough when disposing of a device; with full-disk encryption enabled, destroying the encryption key (crypto-erase) and resetting to factory settings is the most reliable method on modern drives.`
          )
        ]
      ),
      section(
        "verification-audit",
        "activity",
        "Sertleştirme sonrası doğrulama ve denetim",
        "Post-hardening verification and audit",
        [
          p(
            `Sertleştirme bir kerelik işlem değildir; güncellemeler, yeni uygulamalar ve politika değişiklikleri ayarları geri getirebilir. Aşağıdaki komutları düzenli olarak çalıştırıp çıktıları bir yerde saklayın. Beklenen değerlerden sapma varsa son değişiklikleri ve son yüklenen uygulamaları inceleyin. Kurumsal ortamda bu kontrolleri merkezi bir yapılandırma yönetimi veya uç nokta güvenliği platformuyla otomatikleştirin.`,
            `Hardening is not a one-time task; updates, new applications and policy changes can restore settings. Run the commands below regularly and keep the outputs somewhere. If values deviate from expectations, inspect recent changes and newly installed applications. In organisations automate these checks with central configuration management or an endpoint security platform.`
          ),
          table(
            ["Kontrol", "Windows 11", "macOS", "Beklenen"],
            ["Check", "Windows 11", "macOS", "Expected"],
            [
              ["Disk şifreleme", "manage-bde -status", "fdesetup status", "Etkin / On"],
              ["Güvenlik duvarı", "Get-NetFirewallProfile", "socketfilterfw --getglobalstate", "Tüm profiller açık"],
              ["Kötü amaçlı yazılım", "Get-MpComputerStatus", "XProtect sürümü", "Gerçek zamanlı koruma açık"],
              ["Güncelleme", "Get-HotFix", "softwareupdate -l", "Kritik güncellemeler yüklü"],
              ["Uzak erişim", "fDenyTSConnections", "systemsetup -getremotelogin", "Kapalı / Off"],
              ["Tarayıcı eklentileri", "chrome://extensions", "Safari Uzantıları", "Yalnızca gerekli eklentiler"],
              ["Gizlilik ayarları", "Ayarlar > Gizlilik", "Sistem Ayarları > Gizlilik", "Politika ile uyumlu"]
            ],
            [
              ["Disk encryption", "manage-bde -status", "fdesetup status", "On"],
              ["Firewall", "Get-NetFirewallProfile", "socketfilterfw --getglobalstate", "All profiles enabled"],
              ["Malware protection", "Get-MpComputerStatus", "XProtect version", "Real-time protection on"],
              ["Updates", "Get-HotFix", "softwareupdate -l", "Critical updates installed"],
              ["Remote access", "fDenyTSConnections", "systemsetup -getremotelogin", "Off"],
              ["Browser extensions", "chrome://extensions", "Safari Extensions", "Only required extensions"],
              ["Privacy settings", "Settings > Privacy", "System Settings > Privacy", "Policy compliant"]
            ]
          ),
          p(
            `Değişiklik günlüğü tutun: tarih, değiştirilen ayar, gerekçe, geri alma komutu ve test sonucu. Bu kayıt, bir sorun çıktığında hangi adımın geri alınacağını gösterir ve ekip içinde yapılan sertleştirmenin tekrar üretilebilir olmasını sağlar. Kurumsal ortamda değişikliklerin onay sürecinden geçmesi ve bakım penceresinde uygulanması beklenir.`,
            `Keep a change log: date, setting changed, reason, rollback command and test result. This record shows which step to revert when a problem appears and makes hardening reproducible within a team. In organisations changes are expected to go through an approval process and be applied in a maintenance window.`
          )
        ]
      ),
      section(
        "troubleshooting-rollback",
        "alert-circle",
        "Sorun giderme ve geri alma",
        "Troubleshooting and rollback",
        [
          p(
            `Aşırı sertleştirme uygulamaların çalışmasını engelleyebilir. Windows'ta Store, yazıcı veya ağ paylaşımı sorunları genellikle telemetri, güvenlik duvarı veya SMB politikalarından kaynaklanır. macOS'ta Lockdown Mode bazı eklentileri ve web özelliklerini kısıtlar, izin kaldırma ise yedekleme veya toplantı uygulamalarını bozabilir. Her sorunda son değişikliği geri alın ve tekrar deneyin.`,
            `Over-hardening can stop applications from working. On Windows, Store, printer or file-sharing problems usually come from telemetry, firewall or SMB policies. On macOS Lockdown Mode restricts some extensions and web features, while removing permissions can break backup or meeting applications. For every problem revert the last change and try again.`
          ),
          table(
            ["Belirti", "Olası neden", "Geri alma veya çözüm"],
            ["Symptom", "Likely cause", "Rollback or fix"],
            [
              ["Windows Store açılmıyor", "Aşırı telemetri veya tüketici politikası", "İlgili kayıt değerini kaldırıp gpupdate çalıştırın"],
              ["BitLocker kurtarma ekranı", "Donanım veya firmware değişikliği", "Kurtarma anahtarını girin, firmware ayarlarını kontrol edin"],
              ["Yazıcı veya paylaşım çalışmıyor", "SMBv1 kapalı veya güvenlik duvarı kuralı", "Gerekli port ve protokol istisnasını ekleyin"],
              ["macOS uygulaması açılmıyor", "Gatekeeper veya izin reddi", "Gizlilik izinlerini ve imza durumunu kontrol edin"],
              ["Time Machine yedeklenmiyor", "Tam Disk Erişimi izni eksik", "Yedekleme uygulamasına diske erişim izni verin"],
              ["Toplantıda kamera çalışmıyor", "Kamera izni kaldırılmış", "İlgili uygulamaya kamera ve mikrofon izni verin"],
              ["Güncelleme sonrası ayar döndü", "Politika veya sürüm yükseltmesi", "Değişiklik günlüğünden ayarı yeniden uygulayın"]
            ],
            [
              ["Windows Store will not open", "Over-aggressive telemetry or consumer policy", "Remove the registry value and run gpupdate"],
              ["BitLocker recovery screen", "Hardware or firmware change", "Enter the recovery key and check firmware settings"],
              ["Printer or sharing stops working", "SMBv1 disabled or firewall rule", "Add the required port and protocol exception"],
              ["macOS app will not open", "Gatekeeper or denied permission", "Check privacy permissions and signature status"],
              ["Time Machine does not back up", "Full Disk Access permission missing", "Grant disk access to the backup application"],
              ["Camera fails in meetings", "Camera permission removed", "Grant camera and microphone permission to the application"],
              ["Setting reverts after update", "Policy or version upgrade", "Reapply the setting from the change log"]
            ]
          ),
          code(
            "Windows kayıt defteri yedeği ve geri yükleme",
            "Windows registry backup and restore",
            `reg export "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows" policies-backup.reg /y
reg export "HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\AdvertisingInfo" advertising-backup.reg /y
reg import policies-backup.reg
reg query "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection" /v AllowTelemetry
Get-WinEvent -FilterHashtable @{LogName='System'; Level=2} -MaxEvents 20 | Select-Object TimeCreated, ProviderName, Message`,
            "Değişiklikten önce dışa aktarılan .reg dosyası, sorun çıktığında yalnızca ilgili kayıt anahtarlarını geri yüklemek için kullanılır; tüm sistemi geri almaz. reg query mevcut değeri doğrular. Sistem günlüğündeki kritik hatalar sürücü, güncelleme veya donanım kaynaklı sorunları ayırt etmeye yardımcı olur.",
            "A .reg file exported before the change is used only to restore the relevant registry keys if a problem appears; it does not roll back the whole system. reg query verifies the current value. Critical errors in the System log help distinguish driver, update or hardware problems."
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
            ["Değişiklik öncesi yedek aldım ve mevcut ayarları kaydettim", "I backed up and recorded current settings before changing anything"],
            ["Windows'ta yönetici olmayan günlük hesap ve Windows Hello kullanıyorum", "I use a non-administrator daily account and Windows Hello on Windows"],
            ["BitLocker açık ve kurtarma anahtarı güvenli bir yerde", "BitLocker is on and the recovery key is stored securely"],
            ["Windows telemetri, Recall ve reklam kimliği ayarlarını politikaya uygun yapılandırdım", "I configured Windows telemetry, Recall and advertising ID settings according to policy"],
            ["Defender, güvenlik duvarı ve bellek bütünlüğü etkin", "Defender, firewall and memory integrity are enabled"],
            ["macOS'ta FileVault, SIP, Gatekeeper ve uygulama güvenlik duvarı açık", "FileVault, SIP, Gatekeeper and the application firewall are on in macOS"],
            ["Gizlilik izinlerini uygulama bazında gözden geçirdim", "I reviewed privacy permissions per application"],
            ["Tarayıcı eklentilerini ve profillerini sadeleştirdim", "I simplified browser extensions and profiles"],
            ["DNS, VPN ve ağ sızıntı testlerini yaptım", "I performed DNS, VPN and network leak tests"],
            ["Yedeği şifreli tuttum ve geri yüklemeyi test ettim", "I kept backups encrypted and tested restoration"],
            ["Değişiklik günlüğü ve geri alma komutlarını kaydettim", "I recorded the change log and rollback commands"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Windows 11 sertleştirmesini güncel güvenlik ve gizlilik ayarlarıyla gösterir; ikincisi Türkçe olarak Windows 11'de takip ve izin ayarlarını kapatmayı anlatır. Ek videolar İngilizce olarak macOS gizlilik ve güvenlik sertleştirmesini, Türkçe olarak Mac'te iCloud, Time Machine ve temel güvenlik ayarlarını ele alır.`,
            `The two main videos cover the topic in two languages: the first demonstrates Windows 11 hardening with current security and privacy settings in English; the second explains turning off tracking and permission settings in Windows 11 in Turkish. The extras cover macOS privacy and security hardening in English and iCloud, Time Machine and basic security settings on Mac in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "dP-qNXRrRpA",
              "Windows Hardening Guide | 2025 Edition",
              "Windows Hardening Guide | 2025 Edition",
              "Ken Harris (İngilizce)",
              "Ken Harris (English)",
              "Windows 11'de güncelleme, şifreleme, güvenlik duvarı, gizlilik ayarları ve gereksiz özelliklerin kapatılmasını adım adım gösterir.",
              "Walks through updates, encryption, firewall, privacy settings and disabling unnecessary features on Windows 11."
            ),
            video(
              "viekTfeGfSU",
              "Windows 11 Sizi Takip Ediyor Olabilir! Bu 4 Ayarı Kapatın",
              "Windows 11 Sizi Takip Ediyor Olabilir! Bu 4 Ayarı Kapatın",
              "WEBKONU TV (Türkçe)",
              "WEBKONU TV (Turkish)",
              "Windows 11'de hangi verilerin paylaşıldığını ve uygulama izinlerinin nasıl kapatılacağını Türkçe olarak açıklar.",
              "Explains in Turkish which data Windows 11 shares and how to turn off application permissions."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak macOS gizlilik ve güvenlik ayarlarını kapsamlı biçimde ele alır; ikincisi Türkçe olarak Mac'te iCloud, Time Machine ve temel güvenlik ayarlarını gösterir.`,
            `Two extras: the first covers macOS privacy and security settings comprehensively in English; the second shows iCloud, Time Machine and basic security settings on Mac in Turkish.`,
            [
              video(
                "EA4KyQBdSu8",
                "The ULTIMATE macOS Privacy & Security Guide!",
                "The ULTIMATE macOS Privacy & Security Guide!",
                "Techlore (İngilizce)",
                "Techlore (English)",
                "macOS'ta şifreleme, kimlik doğrulama, tarayıcı, VPN, izinler ve gizlilik ayarlarını kapsamlı bir rehberde ele alır.",
                "Covers encryption, authentication, browser, VPN, permissions and privacy settings on macOS in a comprehensive guide."
              ),
              video(
                "SOCrT8-9WCA",
                "MacBook Pro M5 – iCloud, Time Machine ve Temel Güvenlik Ayarları",
                "MacBook Pro M5 – iCloud, Time Machine ve Temel Güvenlik Ayarları",
                "HardReset_tr (Türkçe)",
                "HardReset_tr (Turkish)",
                "macOS'ta gizlilik ve güvenlik menüsünü, güvenlik duvarını, arka plan güncellemelerini ve Time Machine yedeğini gösterir.",
                "Shows the macOS privacy and security menu, firewall, background updates and Time Machine backup."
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
            `Aşağıdaki sekiz resmî ve güvenilir kaynak Windows ile macOS gizlilik ve güvenlik ayarları için birincil başvuru noktalarıdır. İşletim sistemi sürümüne göre ayar adları ve yolları değişebilir; uygulamadan önce kendi sürümünüzün belgelerini doğrulayın.`,
            `The eight official and trusted resources below are primary references for Windows and macOS privacy and security settings. Setting names and paths can change between OS versions; verify against your own version's documentation before applying.`
          ),
          links("", "", [
            ext("https://www.microsoft.com/en-us/privacy/privacydashboard", "Microsoft Privacy Dashboard", "Microsoft hesabınızın gizlilik ayarlarını ve tanılama verisi tercihlerini yönetin.", "Manage your Microsoft account privacy settings and diagnostic data preferences."),
            ext("https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/windows-security-baselines", "Microsoft Security Baselines", "Windows güvenlik temelleri, grup ilkesi ve sertleştirme önerileri.", "Windows security baselines, Group Policy and hardening recommendations."),
            ext("https://learn.microsoft.com/en-us/windows/privacy/", "Windows Privacy Documentation", "Windows tanılama verileri, gizlilik ilkeleri ve kurumsal yönetim belgeleri.", "Windows diagnostic data, privacy policies and enterprise management documentation."),
            ext("https://support.apple.com/guide/mac-help/change-privacy-security-settings-mchlp2111/mac", "Apple: Change Privacy & Security settings", "macOS gizlilik ve güvenlik ayarlarının resmî kullanıcı kılavuzu.", "Official user guide for macOS privacy and security settings."),
            ext("https://support.apple.com/guide/security/welcome/web", "Apple Platform Security", "Apple donanım ve yazılım güvenliği, şifreleme ve veri koruması belgeleri.", "Apple hardware and software security, encryption and data protection documentation."),
            ext("https://support.apple.com/guide/mac-help/use-filevault-to-encrypt-data-on-mac-mh11421/mac", "Apple: Use FileVault", "FileVault şifrelemesini açma, kurtarma anahtarı ve yönetim adımları.", "Enabling FileVault encryption, recovery keys and management steps."),
            ext("https://ssd.eff.org/", "EFF Surveillance Self-Defense", "Gizlilik, güvenlik ve tehdit modelleme için adım adım çok dilli rehberler.", "Step-by-step multilingual guides on privacy, security and threat modelling."),
            ext("https://www.privacyguides.org/", "Privacy Guides", "İşletim sistemleri, tarayıcılar, DNS, VPN ve iletişim araçları için topluluk tarafından bakımı yapılan öneriler.", "Community-maintained recommendations for operating systems, browsers, DNS, VPNs and communication tools.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideOsPrivacy]);
})();
