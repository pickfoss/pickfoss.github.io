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

  var installerScript = `#!/usr/bin/env bash
set -Eeuo pipefail

LOG_FILE="\${XDG_STATE_HOME:-\$HOME/.local/state}/bulk-install.log"
DRY_RUN=0
FLATPAK_APPS=(
  "org.mozilla.firefox"
  "com.valvesoftware.Steam"
  "com.github.tchx84.Flatseal"
  "org.videolan.VLC"
  "org.gimp.GIMP"
)
OVERRIDES=(
  "org.mozilla.firefox|--filesystem=xdg-download"
  "com.valvesoftware.Steam|--filesystem=xdg-download"
  "com.valvesoftware.Steam|--device=all"
  "org.videolan.VLC|--filesystem=xdg-videos"
  "org.gimp.GIMP|--filesystem=xdg-pictures"
)

mkdir -p "\$(dirname "\$LOG_FILE")"

log() {
  printf "[%s] %s\\n" "\$(date +%H:%M:%S)" "\$*" | tee -a "\$LOG_FILE" >&2
}

die() {
  log "ERROR: \$*"
  exit 1
}

cleanup() {
  local code=\$?
  if (( code != 0 )); then
    log "Aborted with exit code \$code. See \$LOG_FILE"
  fi
}
trap cleanup EXIT
trap 'die "Command failed on line \$LINENO: \$BASH_COMMAND"' ERR

usage() {
  printf "Usage: %s [--dry-run] [--help]\\n" "\$0"
}

while (( \$# > 0 )); do
  case "\$1" in
    --dry-run) DRY_RUN=1 ;;
    -h|--help) usage; exit 0 ;;
    *) die "Unknown option: \$1" ;;
  esac
  shift
done

run() {
  if (( DRY_RUN )); then
    log "DRY-RUN: \$*"
    return 0
  fi
  "\$@"
}

retry() {
  local attempts=\$1
  local delay=\$2
  shift 2
  local count=1
  while true; do
    if "\$@"; then
      return 0
    fi
    if (( count >= attempts )); then
      return 1
    fi
    log "Retry \$count/\$attempts in \${delay}s: \$*"
    sleep "\$delay"
    count=\$((count + 1))
    delay=\$((delay * 2))
  done
}

detect_pm() {
  local candidate
  for candidate in apt-get dnf pacman; do
    if command -v "\$candidate" >/dev/null 2>&1; then
      printf "%s\\n" "\$candidate"
      return 0
    fi
  done
  return 1
}

install_native() {
  local pm=\$1
  shift
  if (( \$# == 0 )); then
    return 0
  fi
  case "\$pm" in
    apt-get)
      run sudo env DEBIAN_FRONTEND=noninteractive apt-get update
      run sudo env DEBIAN_FRONTEND=noninteractive apt-get install -y "\$@"
      ;;
    dnf)
      run sudo dnf install -y "\$@"
      ;;
    pacman)
      run sudo pacman -S --needed --noconfirm "\$@"
      ;;
  esac
}

PM="\$(detect_pm || true)"
if [[ -z "\$PM" ]]; then
  die "No supported package manager found"
fi
log "Package manager: \$PM"

if ! command -v flatpak >/dev/null 2>&1; then
  log "Installing Flatpak"
  install_native "\$PM" flatpak ca-certificates curl
fi

run flatpak remote-add --user --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
if (( ! DRY_RUN )) && ! flatpak remote-list --user --columns=name | grep -qx flathub; then
  die "Flathub remote is not available"
fi

installed_apps() {
  flatpak list --app --columns=application 2>/dev/null || true
}

install_flatpak_app() {
  local app=\$1
  if installed_apps | grep -qx "\$app"; then
    log "Already installed: \$app"
    return 0
  fi
  log "Installing \$app"
  run retry 3 4 flatpak install --user -y --noninteractive flathub "\$app"
}

apply_override() {
  local entry=\$1
  local app options
  IFS="|" read -r app options <<< "\$entry"
  if [[ -z "\$app" || -z "\$options" ]]; then
    die "Invalid override entry: \$entry"
  fi
  if (( ! DRY_RUN )) && ! installed_apps | grep -qx "\$app"; then
    log "Skipping override for missing app: \$app"
    return 0
  fi
  read -r -a flags <<< "\$options"
  log "Applying permission override to \$app: \${flags[*]}"
  run retry 2 3 flatpak override --user "\$app" "\${flags[@]}"
}

for app in "\${FLATPAK_APPS[@]}"; do
  install_flatpak_app "\$app"
done

for entry in "\${OVERRIDES[@]}"; do
  apply_override "\$entry"
done

log "Installed applications:"
installed_apps | sort | tee -a "\$LOG_FILE"
log "Finished. Log file: \$LOG_FILE"
`;

  var guideBulk = {
    id: "linux-bulk-app-install-permissions-guide",
    category: "terminal-containers",
    pinned: true,
    order: 7,
    icon: "download",
    tone: "ink",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingTime: 21,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Linux'ta Toplu Program İndirme, Kurulum ve İzin Yönetimi Rehberi",
      "Bulk App Download, Installation and Permission Management on Linux: A Script-Based Guide"
    ),
    summary: L(
      "Tek bir hata yönetimli betikle Firefox, Steam ve benzeri uygulamaları toplu kuran, Flatpak izinlerini yöneten ve sistem izinlerinin sınırlarını öğreten uygulamalı bir başlangıç rehberi.",
      "A hands-on beginner guide to installing Firefox, Steam and similar apps in bulk with one error-handled script, managing Flatpak permissions and understanding the limits of system permissions."
    ),
    highlights: L(
      [
        "Hata yönetimli, yeniden denenebilir ve kuru çalıştırma destekli toplu kurulum betiği",
        "Firefox, Steam, Flatseal ve benzeri uygulamaların Flatpak kimlikleriyle betiğe eklenmesi",
        "Flatpak sandbox izinleri, Flatseal ve komut satırı override yönetimi",
        "Kullanıcı, grup, sudo, polkit ve dosya izinlerinde en az yetki ilkesi"
      ],
      [
        "An error-handled, retryable bulk installer script with a dry-run mode",
        "Adding Firefox, Steam, Flatseal and similar apps to the script with their Flatpak IDs",
        "Flatpak sandbox permissions, Flatseal and command-line override management",
        "Least privilege for users, groups, sudo, polkit and file permissions"
      ]
    ),
    tags: L(
      ["Linux", "Flatpak", "Kabuk Betiği", "İzinler", "Toplu Kurulum"],
      ["Linux", "Flatpak", "Shell Script", "Permissions", "Bulk Install"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Toplu kurulum ve izin yönetimi neden önemli?",
        "Why bulk installation and permission management matter",
        [
          p(
            `Yeni bir Linux bilgisayarını ilk kez hazırlarken tarayıcı, oyun istemcisi, medya oynatıcı, resim düzenleyici ve birkaç yardımcı uygulamayı tek tek aramak zaman alır. Aynı işi tekrarlayan bir betikle yapmak hem daha hızlıdır hem de her kurulumda aynı sonucu verir. Ancak toplu kurulumun ikinci yarısı, kurulan uygulamaların hangi dosyalara, aygıtlara ve ağa erişebileceğini bilinçli olarak belirlemektir. Linux'ta bu iki konu birbirinden ayrılamaz: uygulamayı kurmak kolaydır, doğru sınırlarla çalıştırmak ise asıl beceridir.`,
            `Preparing a new Linux computer for the first time means looking up a browser, a game client, a media player, an image editor and a few utilities one by one. Doing the same work with a repeatable script is faster and gives the same result every time. The second half of bulk installation, however, is deciding deliberately which files, devices and networks each app may access. On Linux these two concerns cannot be separated: installing an app is easy, running it with the right boundaries is the real skill.`
          ),
          p(
            `Bu rehber başlangıç seviyesindedir; komut satırına yabancı olsanız bile takip edebilirsiniz. Önce neden betik kullandığımızı, hangi paket kaynağının ne işe yaradığını ve Flatpak sandbox mantığını göreceksiniz. Ardından hata yönetimi, yeniden deneme, kuru çalıştırma ve günlük kaydı içeren bir kurulum betiği yazacaksınız. Son bölümlerde Flatpak izinlerini komut satırından ve Flatseal ile yönetmeyi, sistem izinlerini ise kullanıcı, grup, sudo, polkit ve dosya izinleri düzeyinde güvenli biçimde ayarlamayı öğreneceksiniz.`,
            `This guide is for beginners; you can follow it even if you are new to the command line. You will start with why we use scripts, what each package source does and how the Flatpak sandbox model works. Then you will write an installer script with error handling, retries, a dry-run mode and logging. The final sections cover managing Flatpak permissions from the command line and with Flatseal, and handling system permissions safely at the user, group, sudo, polkit and file level.`
          ),
          table(
            ["Yöntem", "Ne zaman uygun?", "Dikkat edilecek nokta"],
            ["Method", "When is it suitable?", "What to watch out for"],
            [
              ["APT / DNF / Pacman", "Dağıtımın resmi paketleri ve sistem araçları", "Sürümler dağıtıma göre eski kalabilir; paket adları farklıdır"],
              ["Flatpak + Flathub", "Masaüstü uygulamaları, tarayıcı, oyun istemcisi, güncel sürümler", "Sandbox izinleri ayrıca yönetilmelidir; disk kullanımı daha yüksektir"],
              ["Resmi indirilen ikili / .deb / .rpm", "Paket kaynağında olmayan araçlar", "Kaynak doğrulanmalı, imza ve güncelleme yolu bilinmelidir"],
              ["Kaynaktan derleme", "Özel yapılandırma veya en yeni sürüm", "Bağımlılık ve güncelleme yükü kullanıcıya aittir"]
            ],
            [
              ["APT / DNF / Pacman", "Distribution packages and system tools", "Versions may lag behind; package names differ"],
              ["Flatpak + Flathub", "Desktop apps, browsers, game clients, newer releases", "Sandbox permissions must be managed separately; disk use is higher"],
              ["Official binaries / .deb / .rpm", "Tools missing from the repositories", "Verify the source and understand its signature and update path"],
              ["Building from source", "Custom builds or the newest release", "Dependency and update maintenance falls on you"]
            ]
          ),
          callout(
            "info",
            "Bu rehber ne yapar, ne yapmaz?",
            "What this guide does and does not do",
            `Betik örnekleri Flatpak'ı tercih eder çünkü tek komutla birçok dağıtımda çalışır ve uygulamaları sistemden izole eder. Betik hiçbir uygulamaya otomatik olarak tüm dosya sistemine erişim vermez; izinleri listeye siz eklersiniz. Üretim sunucusu yönetimi, kurumsal politika veya güvenlik denetimi yerine geçmez.`,
            `The script examples prefer Flatpak because it works across many distributions with one command and isolates apps from the system. The script never grants an app access to the entire filesystem automatically; you add permissions to the list yourself. It is not a replacement for production server management, organisational policy or a security audit.`
          )
        ]
      ),
      section(
        "prerequisites",
        "monitor",
        "Hazırlık: sistem, araçlar ve güvenli çalışma alanı",
        "Preparation: system, tools and a safe workspace",
        [
          p(
            `Betiği çalıştırmadan önce hangi dağıtımı ve paket yöneticisini kullandığınızı, yönetici parolanızı ve diskinizde yeterli alan olup olmadığını bilmelisiniz. Betiği ev dizininizde ayrı bir klasörde tutun; doğrudan root olarak çalıştırmayın. Script kendisi gerektiğinde sudo ister, böylece hangi adımın yönetici yetkisi kullandığını görürsünüz.`,
            `Before running the script, know which distribution and package manager you use, have your administrator password ready and check free disk space. Keep the script in a separate folder in your home directory and do not run it as root directly. The script asks for sudo only when needed, so you can see which step uses administrator privileges.`
          ),
          code(
            "Sistem ve araç kontrolü",
            "Check the system and tools",
            `printf "Kernel: %s\\n" "$(uname -r)"
printf "Distribution: %s\\n" "$(cat /etc/os-release)"
command -v flatpak || printf "Flatpak is not installed yet\\n"
command -v shellcheck || printf "ShellCheck is optional\\n"
df -h "$HOME"
id
sudo -v`,
            "Bu komutlar dağıtımı, çekirdeği, disk alanını, kullanıcı kimliğinizi ve sudo yetkinizi gösterir. sudo -v parolanızı önbelleğe alır; betiği çalıştırmadan önce yetkinizi doğrulamak için yeterlidir.",
            "These commands show your distribution, kernel, disk space, user identity and sudo access. sudo -v caches your password; it is enough to confirm access before running the script."
          ),
          checklist([
            ["Dağıtımımı ve paket yöneticimi biliyorum; APT, DNF veya Pacman komutlarını tanıyorum", "I know my distribution and package manager; I recognise APT, DNF or Pacman commands"],
            ["Önemli dosyalarımın yedeği var ve betiği ev dizinimde ayrı bir klasörde tutuyorum", "My important files are backed up and I keep the script in a separate folder in my home directory"],
            ["Yönetici parolamı biliyorum; gerekmedikçe root kabuğu açmıyorum", "I know my administrator password and avoid opening a root shell unless needed"],
            ["İnternet bağlantım ve Flathub'a erişimim var", "I have an internet connection and can reach Flathub"],
            ["Kurulu uygulamaların listesini alarak başlangıç durumunu kaydettim", "I recorded the starting state by listing installed applications"]
          ]),
          code(
            "Başlangıç durumunu kaydetme",
            "Record the starting state",
            `flatpak list --app --columns=application,origin,version > ~/flatpak-before.txt
cat ~/flatpak-before.txt
du -sh ~/.local/share/flatpak 2>/dev/null || true`,
            "Bu çıktıyı saklarsanız sonradan hangi uygulamaların eklendiğini karşılaştırabilir ve gerekirse yalnızca eklenenleri kaldırabilirsiniz.",
            "If you keep this output, you can later compare which apps were added and remove only those if needed."
          ),
          callout(
            "tip",
            "Parolayı betiğe yazmayın",
            "Never put passwords inside the script",
            "sudo parolanızı, API anahtarını veya kişisel bilgileri betik dosyasına gömmeyin. Betik parola gerektiğinde sudo'ya sorsun; gizli değerler gerekiyorsa ortam değişkeni veya ayrı bir izinli dosya kullanın.",
            "Do not embed your sudo password, API keys or personal data in the script file. Let sudo prompt when a password is needed; for secrets use environment variables or a separate restricted file."
          )
        ]
      ),
      section(
        "sources-and-ids",
        "package",
        "Paket kaynakları ve uygulama kimlikleri",
        "Package sources and application IDs",
        [
          p(
            `Toplu kurulum betiğinin doğru çalışması için önce her uygulamanın hangi kaynaktan geleceğini belirlemelisiniz. Masaüstü uygulamalarında Flatpak kimliği ters alan adı biçimindedir: örneğin Firefox için org.mozilla.firefox, Steam için com.valvesoftware.Steam, Flatseal için com.github.tchx84.Flatseal. Bu kimlikler Flathub sayfasındaki adresin son parçasıdır; uygulamanın görünen adı değil kimliği kullanılır.`,
            `For a bulk installer to work correctly, first decide where each app comes from. For desktop apps the Flatpak ID is a reverse-DNS string: Firefox is org.mozilla.firefox, Steam is com.valvesoftware.Steam and Flatseal is com.github.tchx84.Flatseal. These IDs are the final segment of the Flathub page address; use the app ID rather than its display name.`
          ),
          table(
            ["Uygulama", "Flatpak kimliği", "Not"],
            ["Application", "Flatpak ID", "Note"],
            [
              ["Firefox", "org.mozilla.firefox", "Flathub üzerinden güncel tarayıcı; indirme ve portal izinleri"],
              ["Steam", "com.valvesoftware.Steam", "Oyun kitaplığı ve denetleyici erişimi için ek izin gerekebilir"],
              ["Flatseal", "com.github.tchx84.Flatseal", "Flatpak izinlerini grafik arayüzden incelemek ve değiştirmek için"],
              ["VLC", "org.videolan.VLC", "Video klasörüne erişim isteğe bağlı"],
              ["GIMP", "org.gimp.GIMP", "Resim klasörüne erişim isteğe bağlı"],
              ["Thunderbird", "org.mozilla.Thunderbird", "E-posta ve ek dosya erişimi"]
            ],
            [
              ["Firefox", "org.mozilla.firefox", "Current browser from Flathub; download and portal permissions"],
              ["Steam", "com.valvesoftware.Steam", "May need extra permissions for game libraries and controllers"],
              ["Flatseal", "com.github.tchx84.Flatseal", "For inspecting and changing Flatpak permissions in a GUI"],
              ["VLC", "org.videolan.VLC", "Video folder access is optional"],
              ["GIMP", "org.gimp.GIMP", "Pictures folder access is optional"],
              ["Thunderbird", "org.mozilla.Thunderbird", "Email and attachment access"]
            ]
          ),
          code(
            "Flathub kimliğini bulma",
            "Find a Flathub app ID",
            `flatpak search firefox
flatpak search steam
flatpak remote-info --user flathub org.mozilla.firefox | head -n 20`,
            "flatpak search çıktısında Application ID sütunu aranır. Birden fazla sonuç çıkarsa Flathub sayfasındaki doğrulanmış uygulamayı ve güncel sürümü seçin.",
            "Look for the Application ID column in flatpak search output. If several results appear, choose the verified app and current release shown on its Flathub page."
          ),
          p(
            `Bazı uygulamalar Flatpak yerine dağıtımın kendi deposunda daha iyi çalışır. Örneğin sürücüler, çekirdek modülleri, masaüstü entegrasyon araçları veya yazı tipleri sistem paketi olarak kurulmalıdır. Betikte Flatpak listesini varsayılan olarak masaüstü uygulamalarıyla sınırlı tutmak, gereksiz izin genişlemesini ve çakışmayı önler. Aynı uygulamanın hem yerel hem Flatpak sürümünü aynı anda kurmamaya çalışın.`,
            `Some apps work better from the distribution repositories than as Flatpak. Drivers, kernel modules, desktop integration tools and fonts should be installed as system packages. Keeping the Flatpak list limited to desktop apps prevents unnecessary permission expansion and conflicts. Avoid installing both a native and a Flatpak version of the same app at once.`
          )
        ]
      ),
      section(
        "script-foundations",
        "terminal",
        "Güvenli betik iskeleti: hata yönetimi ve idempotency",
        "A safe script skeleton: error handling and idempotency",
        [
          p(
            `İyi bir kurulum betiği hata olduğunda sessizce devam etmez, nerede durduğunu söyler ve yarım kalan işi tekrar çalıştırıldığında güvenle tamamlar. Bunun için Bash'te set -Eeuo pipefail, ERR trap, anlamlı çıkış kodları ve adım günlüğü kullanılır. set -e tek başına boru hatlarındaki hataları her zaman yakalamaz; pipefail bu boşluğu kapatır. set -u tanımsız değişkeni hata yapar, böylece yanlış yazılan bir değişken sessizce boş değerle çalışmaz.`,
            `A good installer does not silently continue after an error; it reports where it stopped and can safely finish the remaining work when run again. In Bash that means set -Eeuo pipefail, an ERR trap, meaningful exit codes and step logging. set -e alone does not always catch failures inside pipelines; pipefail closes that gap. set -u turns an undefined variable into an error so a typo cannot silently evaluate to an empty value.`
          ),
          code(
            "Betik güvenlik başlığı",
            "Script safety header",
            `#!/usr/bin/env bash
set -Eeuo pipefail

log() {
  printf "[%s] %s\\n" "$(date +%H:%M:%S)" "$*" >&2
}

die() {
  log "ERROR: $*"
  exit 1
}

trap 'die "Failed on line $LINENO: $BASH_COMMAND"' ERR`,
            "Bu başlık her hatada hangi satırın ve hangi komutun başarısız olduğunu gösterir. Daha uzun betiklerde hata mesajını dosyaya da yazmak ve çıkışta özet vermek faydalıdır.",
            "This header reports which line and command failed on any error. In longer scripts it also helps to write the error to a file and print a summary on exit."
          ),
          table(
            ["Kavram", "Betikte karşılığı", "Neden gerekli?"],
            ["Concept", "How the script handles it", "Why it matters"],
            [
              ["Idempotency", "Kurulu uygulamayı atla, tekrar çalıştırınca bozma", "Betiği yarıda kaldıktan sonra yeniden çalıştırabilmek için"],
              ["Retry", "Geçici ağ hatalarında sınırlı sayıda tekrar", "Flathub veya ağ kesintilerinde gereksiz başarısızlığı önler"],
              ["Dry-run", "Komutları çalıştırmadan yazdırma", "Önce ne kurulacağını ve hangi izinlerin verileceğini görmek için"],
              ["Logging", "Zaman damgalı adım kaydı", "Hatanın hangi uygulamada olduğunu sonradan bulmak için"],
              ["Exit code", "Başarıda 0, hatada sıfır dışı değer", "Cron veya başka betiklerin sonucu anlayabilmesi için"]
            ],
            [
              ["Idempotency", "Skip installed apps and stay safe on reruns", "So you can rerun the script after it stops halfway"],
              ["Retry", "A bounded number of retries for transient network errors", "Avoids pointless failure during temporary Flathub outages"],
              ["Dry-run", "Print commands without executing them", "Preview what will be installed and which permissions will be granted"],
              ["Logging", "Timestamped step records", "Find later which app caused a failure"],
              ["Exit code", "0 on success, non-zero on failure", "So cron or other scripts can understand the result"]
            ]
          ),
          callout(
            "warn",
            "Kopyala-yapıştır komutlarını okumadan çalıştırmayın",
            "Do not run copy-pasted commands without reading them",
            "İnternette bulduğunuz curl ile indirilen betikler veya tanımadığınız depoların kurulum komutları zararlı olabilir. Betiği önce bir metin düzenleyicide açın, indirdiği adresleri ve sudo kullanan satırları kontrol edin. Bu rehberdeki betiği de kendi listenize göre uyarlayın.",
            "Scripts downloaded with curl from the internet or install commands from unknown repositories can be harmful. Open a script in a text editor first and inspect the URLs it downloads and the lines that use sudo. Adapt the script in this guide to your own list as well."
          )
        ]
      ),
      section(
        "installer-script",
        "code",
        "Toplu kurulum betiği: install-apps.sh",
        "The bulk installer script: install-apps.sh",
        [
          p(
            `Aşağıdaki betik tek dosyadır ve üç işi birlikte yapar: gerekli paket yöneticisini bulur, Flatpak yoksa kurar, Flathub deposunu ekler, listedeki uygulamaları kullanıcı düzeyinde yükler ve ardından izin geçersiz kılmalarını uygular. Uygulamalar zaten kuruluysa yeniden yüklemez. İşlemlerin her biri günlüğe yazılır. --dry-run seçeneği hiçbir şeyi değiştirmeden planı gösterir.`,
            `The script below is a single file and does three jobs together: it detects the package manager, installs Flatpak if missing, adds the Flathub remote, installs the listed apps at user level and then applies permission overrides. It skips apps that are already installed. Every step is written to a log. The --dry-run option shows the plan without changing anything.`
          ),
          code(
            "install-apps.sh",
            "install-apps.sh",
            installerScript,
            "Betiği kaydettikten sonra chmod +x install-apps.sh yapın. Önce --dry-run ile çalıştırın; planı beğendiyseniz normal çalıştırın. İzin listesindeki her satır uygulama kimliği, | ve Flatpak override seçeneklerinden oluşur; seçenekleri aynı satırda boşlukla ayırabilirsiniz.",
            "After saving the file run chmod +x install-apps.sh. Start with --dry-run; if the plan looks right, run it normally. Each permission line contains an app ID, a | separator and Flatpak override options; options can be separated by spaces on the same line."
          ),
          code(
            "Betiği çalıştırma",
            "Running the script",
            `chmod +x install-apps.sh
./install-apps.sh --dry-run
./install-apps.sh
shellcheck install-apps.sh`,
            "ShellCheck statik olarak sözdizimi ve tehlikeli kalıpları yakalar; kurulu değilse dağıtımın paket deposundan ekleyebilirsiniz. Günlük dosyası ~/.local/state/bulk-install.log konumundadır.",
            "ShellCheck catches syntax issues and risky patterns statically; install it from your distribution repositories if it is missing. The log file lives at ~/.local/state/bulk-install.log."
          ),
          steps([
            ["Betiği ev dizininde bir klasöre kaydedin ve --dry-run ile çalıştırın", "Save the script in a folder under your home directory and run it with --dry-run"],
            ["Çıktıda istenmeyen uygulama veya fazla geniş izin varsa listeyi düzenleyin", "Edit the list if an unwanted app or overly broad permission appears in the output"],
            ["Normal çalıştırıp parola istendiğinde sudo parolanızı girin", "Run it normally and enter your sudo password when prompted"],
            ["Kurulum bittikten sonra flatpak list --app çıktısını kontrol edin", "After installation check the output of flatpak list --app"],
            ["Uygulamaları menüden veya terminalden açıp dosya kaydetme gibi temel izinleri test edin", "Open the apps from the menu or terminal and test basic permissions such as saving a file"]
          ])
        ]
      ),
      section(
        "flatpak-permissions",
        "lock",
        "Flatpak izinleri: sandbox, override ve Flatseal",
        "Flatpak permissions: sandbox, overrides and Flatseal",
        [
          p(
            `Flatpak uygulamaları varsayılan olarak sınırlı bir sandbox içinde çalışır. Uygulama yalnızca manifestinde belirtilen ve kullanıcının sonradan izin verdiği kaynaklara erişebilir. Örneğin bir uygulama indirme klasörünüzü görüyorsa ama belgeler klasörünüzü görmüyorsa bu bir hata değil, sandbox tasarımının sonucudur. İzinleri incelerken üç katmanı ayırın: Flatpak sandbox izinleri, portal üzerinden istenen anlık izinler ve işletim sisteminin kullanıcı/grup dosya izinleri.`,
            `Flatpak apps run inside a restricted sandbox by default. An app can access only the resources declared in its manifest and the permissions granted later by the user. If an app can see your Downloads folder but not your Documents folder, that is not a bug; it follows from the sandbox design. When reviewing permissions, separate three layers: Flatpak sandbox permissions, on-demand portal permissions and the operating system's user, group and file permissions.`
          ),
          table(
            ["Ayar", "Ne açar?", "Örnek"],
            ["Setting", "What it enables", "Example"],
            [
              ["filesystem", "Belirli klasör veya yola okuma/yazma erişimi", "flatpak override --user org.gimp.GIMP --filesystem=xdg-pictures"],
              ["device", "Donanım aygıtlarına erişim", "flatpak override --user com.valvesoftware.Steam --device=all"],
              ["share", "Ağ, IPC gibi paylaşılan kaynaklar", "flatpak override --user org.mozilla.firefox --share=network"],
              ["socket", "X11, Wayland, PulseAudio, oturum veri yolu", "flatpak override --user org.mozilla.firefox --socket=wayland"],
              ["env", "Uygulamaya özel ortam değişkeni", "flatpak override --user org.mozilla.firefox --env=MOZ_ENABLE_WAYLAND=1"],
              ["talk-name / own-name", "D-Bus servisleriyle konuşma veya servis sahibi olma", "flatpak override --user --talk-name=org.freedesktop.Notifications"]
            ],
            [
              ["filesystem", "Read or write access to a specific folder or path", "flatpak override --user org.gimp.GIMP --filesystem=xdg-pictures"],
              ["device", "Access to hardware devices", "flatpak override --user com.valvesoftware.Steam --device=all"],
              ["share", "Shared resources such as network and IPC", "flatpak override --user org.mozilla.firefox --share=network"],
              ["socket", "X11, Wayland, PulseAudio, session bus", "flatpak override --user org.mozilla.firefox --socket=wayland"],
              ["env", "App-specific environment variable", "flatpak override --user org.mozilla.firefox --env=MOZ_ENABLE_WAYLAND=1"],
              ["talk-name / own-name", "Talking to D-Bus services or owning a name", "flatpak override --user --talk-name=org.freedesktop.Notifications"]
            ]
          ),
          code(
            "İzinleri inceleme, değiştirme ve sıfırlama",
            "Inspect, change and reset permissions",
            `flatpak info --show-permissions org.mozilla.firefox
flatpak override --user --show org.mozilla.firefox
flatpak override --user org.mozilla.firefox --filesystem=xdg-download
flatpak override --user org.gimp.GIMP --filesystem=xdg-pictures
flatpak override --user --reset org.mozilla.firefox
flatpak override --user --show org.mozilla.firefox`,
            "override --user yalnızca sizin kullanıcınız için geçerlidir ve sudo gerektirmez. --reset uygulamanın kullanıcı düzeyindeki tüm geçersiz kılmalarını kaldırır; sistem düzeyindeki varsayılanlara döner. Değişikliklerin etkili olması için uygulamayı tamamen kapatıp yeniden açın.",
            "override --user applies only to your user and needs no sudo. --reset removes all user-level overrides for the app and returns to system defaults. Close and reopen the app for changes to take effect."
          ),
          p(
            `Flatseal aynı işi grafik arayüzden yapmanızı sağlar. Sol listeden uygulamayı seçip dosya sistemi, ağ, aygıtlar ve oturum ver yolu izinlerini açıp kapatabilirsiniz. Yeni başlayanlar için önerilen yol, komut satırındaki override komutunu öğrenmek ve Flatseal'i yalnızca görsel kontrol ve tek seferlik düzeltmeler için kullanmaktır. Flatseal'in gösterdiği her seçenek belirli bir kullanıcı veya uygulama içindir; genel tüm uygulamalar sekmesinde toplu izin açmak sandbox güvenliğini büyük ölçüde azaltır.`,
            `Flatseal lets you do the same work in a graphical interface. Select an app on the left and toggle filesystem, network, device and session bus permissions. For beginners the recommended path is to learn the override command and use Flatseal for visual inspection and one-off fixes. Every option Flatseal shows belongs to a specific user or app; enabling broad permissions on the all-applications tab greatly weakens the sandbox.`
          ),
          callout(
            "warn",
            "Tüm dosya sistemi iznini son çare yapın",
            "Make full filesystem access a last resort",
            `--filesystem=host veya Flatseal'de All system files seçeneği uygulamanın ev dizininiz, harici diskleriniz ve sistem dosyalarınız dahil her yeri okumasına izin verir. Bunun yerine yalnızca ihtiyaç duyulan klasörü verin: xdg-download, xdg-documents, xdg-pictures veya belirli bir yol. Harici disk için --filesystem=/mnt/disk:create gibi dar bir yol kullanın.`,
            `--filesystem=host or the All system files option in Flatseal lets an app read your home directory, external disks and system files. Grant only the folder that is needed instead: xdg-download, xdg-documents, xdg-pictures or a specific path. For an external disk use a narrow path such as --filesystem=/mnt/disk:create.`
          ),
          code(
            "Ortam değişkeni ve portal farkı",
            "Environment variables and the portal difference",
            `flatpak override --user org.mozilla.firefox --env=MOZ_ENABLE_WAYLAND=1
flatpak override --user --unset-env=MOZ_ENABLE_WAYLAND org.mozilla.firefox
flatpak run --env=MOZ_ENABLE_WAYLAND=1 org.mozilla.firefox
flatpak info --show-permissions org.mozilla.firefox`,
            "Ortam değişkenleri uygulamanın başlangıç ayarlarını etkiler; dosya erişim izni vermez. Ekran paylaşımı, yazdırma ve dosya seçme pencereleri çoğu zaman Flatpak izni yerine xdg-desktop-portal üzerinden çalışır. Portal hizmeti arka planda çalışmıyorsa izin doğru görünse bile dosya seçici açılmayabilir.",
            "Environment variables change an app's startup settings; they do not grant file access. Screen sharing, printing and file chooser dialogs usually work through xdg-desktop-portal rather than a Flatpak permission. If the portal service is not running, a file picker may fail even when the permission looks correct."
          )
        ]
      ),
      section(
        "system-permissions",
        "shield-check",
        "Sistem izinleri: kullanıcı, grup, sudo, polkit ve dosya izinleri",
        "System permissions: users, groups, sudo, polkit and files",
        [
          p(
            `Flatpak izinleri uygulamanın sandbox sınırlarını belirlerken işletim sisteminin kendi izin sistemi ayrı çalışır. Normal bir kullanıcı yalnızca kendi dosyalarına yazabilir; yönetici işlemleri sudo veya polkit üzerinden onaylanır. Kurulum betiği yalnızca paket kurulumu gibi sınırlı adımlarda sudo kullanır. Kullanıcı hesabınızı root yapmak, sudoers dosyasını boş bırakmak veya chmod 777 uygulamak izin sorunlarını çözmez; tam tersine sistemi savunmasız bırakır.`,
            `While Flatpak permissions define an app's sandbox boundary, the operating system's own permission system works separately. A regular user can write only to their own files; administrative operations are approved through sudo or polkit. The installer uses sudo only for limited steps such as installing packages. Turning your user into root, leaving sudoers unrestricted or running chmod 777 does not fix permission problems; it makes the system vulnerable.`
          ),
          table(
            ["Katman", "Ne yönetir?", "Doğru araç"],
            ["Layer", "What it manages", "Right tool"],
            [
              ["Dosya izinleri", "Sahip, grup ve diğerleri için okuma/yazma/çalıştırma", "chmod, chown, umask, ACL"],
              ["Kullanıcı ve grup", "Aygıt ve hizmet erişimi, ortak klasörler", "usermod -aG, groups, id"],
              ["sudo", "Belirli komutlar için sınırlı yönetici yetkisi", "/etc/sudoers.d altında visudo ile doğrulanan dosya"],
              ["polkit", "Masaüstü uygulamalarında yetki isteme", "pkexec, polkit kuralları, yetkili araçlar"],
              ["Flatpak sandbox", "Uygulamanın hangi kaynağı görebileceği", "flatpak override, Flatseal, manifest"]
            ],
            [
              ["File permissions", "Read, write and execute for owner, group and others", "chmod, chown, umask, ACLs"],
              ["Users and groups", "Device and service access, shared folders", "usermod -aG, groups, id"],
              ["sudo", "Limited administrator rights for specific commands", "A file under /etc/sudoers.d validated with visudo"],
              ["polkit", "Privilege prompts for desktop apps", "pkexec, polkit rules, privileged tools"],
              ["Flatpak sandbox", "Which resources an app can see", "flatpak override, Flatseal, manifest"]
            ]
          ),
          p(
            `Steam gibi oyun uygulamaları, yazıcılar veya kameralar bazen kullanıcıyı belirli gruplara eklemeyi gerektirir. Bu işlem kullanıcıyı o grubun yetkilerine kavuşturur; örneğin video grubu ekran kartı ve kamera aygıtlarına, input grubu giriş aygıtlarına erişim sağlar. Grubu ekledikten sonra oturumu kapatıp açmak gerekir. Gereksiz gruplara üye olmak saldırı yüzeyini büyütür; yalnızca gerçekten ihtiyaç duyduğunuz grupları ekleyin.`,
            `Game apps such as Steam, printers or cameras may require adding the user to certain groups. This grants the user that group's rights; for example the video group provides access to graphics and camera devices and input provides access to input devices. Sign out and back in after adding a group. Joining unnecessary groups increases the attack surface; add only the groups you truly need.`
          ),
          code(
            "Grup üyeliğini güvenli ekleme",
            "Adding group membership safely",
            `#!/usr/bin/env bash
set -Eeuo pipefail

TARGET_USER="\${1:-$USER}"
GROUPS_TO_ADD=(video input plugdev)

for group in "\${GROUPS_TO_ADD[@]}"; do
  if getent group "$group" >/dev/null 2>&1; then
    sudo usermod -aG "$group" "$TARGET_USER"
  else
    printf "Group does not exist on this system: %s\\n" "$group" >&2
  fi
done

id "$TARGET_USER"
printf "Sign out and back in for new group memberships to apply.\\n"`,
            "usermod -aG mevcut grupları silmeden yeni grubu ekler; -a kısmını unutmayın. Bu değişiklik mevcut oturumda etkin olmaz; yeniden giriş yapın veya newgrp komutunu yalnızca o kabuk için kullanın.",
            "usermod -aG adds the new group without removing existing ones; do not forget -a. The change does not apply to the current session; sign in again or use newgrp for that shell only."
          ),
          code(
            "sudoers parçasını doğrulama",
            "Validate a sudoers drop-in",
            `sudo visudo -f /etc/sudoers.d/90-local-admin
sudo visudo -c
sudo -l -U "$USER"`,
            "sudoers dosyasını doğrudan metin düzenleyiciyle düzenlemek yerine visudo kullanın; visudo yazım hatasını kaydetmeden önce yakalar. sudo -l kullanıcının hangi komutları hangi yetkiyle çalıştırabildiğini gösterir.",
            "Use visudo instead of editing sudoers directly with a text editor; visudo catches syntax errors before saving. sudo -l shows which commands the user may run and with what privileges."
          ),
          p(
            `Polkit, yetki isteyen masaüstü işlemlerinde parola penceresini gösteren mekanizmadır. Paket kurma, disk bölümleme veya servis yönetimi gibi işlemler polkit aracılığıyla yükseltme isteyebilir. Polkit kurallarını değiştirmeden önce hangi eylemin hangi yetkiyi istediğini pkaction veya sistem günlükleriyle inceleyin. Ayrıca paylaşılan dosyalarda izinleri genişletmek yerine kullanıcıları uygun gruba eklemek veya ACL kullanmak daha güvenlidir.`,
            `Polkit is the mechanism that shows a password prompt for privileged desktop actions. Operations such as installing packages, partitioning disks or managing services may request elevation through polkit. Before changing polkit rules, inspect which action requests which privilege with pkaction or system logs. For shared files, adding users to the right group or using ACLs is safer than widening permissions.`
          ),
          code(
            "Dosya izinlerini kontrol etme",
            "Checking file permissions",
            `ls -ld ~/Documents
stat -c "%A %U %G %n" ~/Documents
getfacl ~/Documents 2>/dev/null || true
umask`,
            "Paylaşılan bir klasörde herkese yazma izni vermek için chmod 777 kullanmayın. Sahibi ve grubu doğru ayarlayın, gerekirse setgid biti veya ACL kullanın. Daha ayrıntılı dosya izni örnekleri için sitedeki Linux terminal rehberine bakabilirsiniz.",
            "Do not use chmod 777 to let others write to a shared folder. Set the owner and group correctly and use the setgid bit or ACLs if needed. For more file permission examples, see the Linux terminal guide on this site."
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "linux-terminal-guide",
              "Linux terminaline pratik başlangıç",
              "A practical introduction to the Linux terminal",
              "Komut yapısı, dosya izinleri ve sudo kullanımı hakkında daha ayrıntılı içerik.",
              "More detail on command anatomy, file permissions and using sudo."
            ),
            pageLink(
              "article",
              "linux-firewall-and-networking-basics",
              "Linux güvenlik duvarı ve ağ temelleri",
              "Linux firewall and networking basics",
              "Uygulama ve servis erişimini ağ katmanında sınırlama.",
              "Limiting app and service access at the network layer."
            )
          ])
        ]
      ),
      section(
        "adding-apps",
        "plus",
        "Betiğe yeni uygulama ekleme ve sürüm yönetimi",
        "Adding new apps to the script and managing versions",
        [
          p(
            `Betiğe yeni bir uygulama eklemek için iki listeyi düzenlemek yeterlidir. FLATPAK_APPS dizisine uygulamanın Flatpak kimliğini ekleyin; belirli bir izin gerekiyorsa OVERRIDES dizisine uygulama kimliği, | ve override seçeneklerinden oluşan satırı ekleyin. İzin gerekmiyorsa OVERRIDES satırı eklemeyin. Değişikliği kaydettikten sonra mutlaka shellcheck ve --dry-run ile deneyin.`,
            `To add a new app to the script you only edit two lists. Add the app's Flatpak ID to the FLATPAK_APPS array; if it needs a specific permission, add a line containing the app ID, a | separator and the override options to OVERRIDES. If no permission is needed, do not add an OVERRIDES line. After saving the change, always test with shellcheck and --dry-run.`
          ),
          code(
            "Yeni uygulama ve izin ekleme örneği",
            "Example of adding an app and permission",
            `FLATPAK_APPS+=(
  "org.mozilla.Thunderbird"
  "org.libreoffice.LibreOffice"
)
OVERRIDES+=(
  "org.mozilla.Thunderbird|--filesystem=xdg-download"
  "org.libreoffice.LibreOffice|--filesystem=xdg-documents"
)`,
            "Bu satırları betiğin üstündeki dizilerin hemen altına ekleyebilirsiniz. Kimliği yanlış yazarsanız flatpak install hata verir ve betik trap sayesinde durur; günlük dosyası hangi uygulamada takıldığını gösterir.",
            "You can add these lines just below the arrays at the top of the script. If you mistype an ID, flatpak install fails and the script stops through the trap; the log file shows which app failed."
          ),
          table(
            ["Uygulama", "Nasıl eklenir?", "Örnek izin"],
            ["Application", "How to add it", "Example permission"],
            [
              ["Firefox", "org.mozilla.firefox zaten listede", "xdg-download yeterli; tüm ev dizini vermeyin"],
              ["Steam", "com.valvesoftware.Steam zaten listede", "Oyun klasörü için dar yol, denetleyici için device"],
              ["Flatseal", "com.github.tchx84.Flatseal zaten listede", "İzin yönetim aracı ek izin istemez"],
              ["Thunderbird", "org.mozilla.Thunderbird ekleyin", "Ek dosya kaydetmek için xdg-download"],
              ["KeePassXC", "org.keepassxc.KeePassXC ekleyin", "Parola dosyası için tek dosya yolu yeterli"]
            ],
            [
              ["Firefox", "org.mozilla.firefox is already listed", "xdg-download is enough; do not grant the whole home directory"],
              ["Steam", "com.valvesoftware.Steam is already listed", "A narrow path for games and device for controllers"],
              ["Flatseal", "com.github.tchx84.Flatseal is already listed", "The permission manager needs no extra permission"],
              ["Thunderbird", "Add org.mozilla.Thunderbird", "xdg-download for saving attachments"],
              ["KeePassXC", "Add org.keepassxc.KeePassXC", "A single file path is enough for the password database"]
            ]
          ),
          code(
            "Güncelleme, kaldırma ve onarım",
            "Updating, removing and repairing",
            `flatpak update --user -y
flatpak uninstall --user org.libreoffice.LibreOffice
flatpak uninstall --user --unused
flatpak repair --user
flatpak list --app --columns=application,version,origin`,
            "Kaldırma işlemi uygulamanın verilerini silmez; kullanıcı verilerini de silmek istiyorsanız flatpak uninstall --delete-data seçeneğini kullanın. Kullanılmayan çalışma zamanlarını --unused temizler. Sürüm sabitlemek isterseniz belirli bir commit veya branch adı vermek yerine güncellemeleri düzenli aralıklarla kontrol etmek daha güvenlidir.",
            "Uninstalling does not delete the app's data; use flatpak uninstall --delete-data if you also want to remove user data. --unused cleans up unused runtimes. For version pinning it is safer to check updates regularly than to pin an old branch forever."
          )
        ]
      ),
      section(
        "verification",
        "check",
        "Kurulumu ve izinleri doğrulama",
        "Verifying installation and permissions",
        [
          p(
            `Kurulum betiği başarıyla bitse bile uygulamaların açıldığını ve vermek istediğiniz izinlerin gerçekten çalıştığını test etmelisiniz. Her uygulamayı bir kez açın, bir dosya kaydetmeyi deneyin ve güvenlik açısından hassas bir klasöre erişemediğini doğrulayın. Örneğin GIMP yalnızca Resimler klasörüne erişmeli; Belgelere erişememelidir.`,
            `Even after the installer script succeeds, you must test that apps open and that the permissions you intended actually work. Open each app once, try saving a file and verify that it cannot access sensitive folders outside its scope. For example GIMP should access only Pictures; it should not be able to read Documents.`
          ),
          code(
            "Doğrulama komutları",
            "Verification commands",
            `flatpak list --app --columns=application,name,version,origin
flatpak info --show-permissions com.valvesoftware.Steam
flatpak override --user --show org.mozilla.firefox
flatpak run org.mozilla.firefox
journalctl --user -b --no-pager | grep -i flatpak | tail -n 30`,
            "flatpak list kurulan uygulamaları gösterir; info --show-permissions o uygulamanın etkin sandbox izinlerini listeler. Uygulama açılmazsa terminalden flatpak run ile başlatın ve hata mesajını okuyun.",
            "flatpak list shows installed apps; info --show-permissions lists the app's effective sandbox permissions. If an app does not start, launch it from the terminal with flatpak run and read the error message."
          ),
          checklist([
            ["flatpak list --app çıktısında istediğim uygulamalar görünüyor", "The apps I wanted appear in flatpak list --app output"],
            ["Her uygulama açılıyor ve temel bir işlemi tamamlayabiliyor", "Each app opens and can complete a basic task"],
            ["Verdiğim dosya izinleri yalnızca ilgili klasörü kapsıyor; tüm ev dizini açılmadı", "Granted file permissions cover only the intended folder; the whole home directory is not exposed"],
            ["Gereksiz izin yok ve Flatseal'de tüm uygulamalar için toplu izin açılmadı", "There are no unnecessary permissions and no global all-apps permission in Flatseal"],
            ["Günlük dosyasında hata yok", "No errors appear in the log file"],
            ["Kaldırma veya geri alma adımlarını biliyorum", "I know the removal or rollback steps"]
          ])
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: yaygın hatalar ve çözümleri",
        "Troubleshooting: common errors and fixes",
        [
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["flatpak: command not found", "Flatpak kurulu değil veya yol dışında", "Betiğin ön adımını çalıştırın veya dağıtımınızda flatpak paketini kurun"],
              ["Unable to load summary from remote flathub", "Ağ kesintisi, DNS veya depo adı yanlış", "Bağlantıyı test edin; flatpak remote-list --user çıktısını kontrol edin"],
              ["No remote refs found", "Flathub deposu --user olarak eklenmemiş", "flatpak remote-add --user --if-not-exists flathub adresini çalıştırın"],
              ["Permission denied saving a file", "Uygulamanın ilgili klasöre sandbox izni yok", "flatpak override --user ile yalnızca o klasöre izin verin"],
              ["Steam denetleyiciyi görmüyor", "Aygıt izni eksik veya oturum yenilenmedi", "Gerekli device iznini ekleyip uygulamayı yeniden başlatın"],
              ["Ekran paylaşımı açılmıyor", "xdg-desktop-portal veya PipeWire sorunu", "Portal servisini ve oturum türünü kontrol edin; X11/Wayland farkını deneyin"],
              ["Disk alanı yetersiz", "Flatpak çalışma zamanları ve eski sürümler", "flatpak uninstall --unused ve du -sh ile yer açın"]
            ],
            [
              ["flatpak: command not found", "Flatpak is not installed or not in PATH", "Run the prerequisite step or install the flatpak package for your distribution"],
              ["Unable to load summary from remote flathub", "Network outage, DNS or wrong remote name", "Test connectivity and check flatpak remote-list --user output"],
              ["No remote refs found", "Flathub was not added at user level", "Run flatpak remote-add --user --if-not-exists flathub"],
              ["Permission denied saving a file", "The app lacks a sandbox permission for that folder", "Grant only that folder with flatpak override --user"],
              ["Steam does not detect the controller", "Device permission missing or session not refreshed", "Add the required device permission and restart the app"],
              ["Screen sharing does not start", "xdg-desktop-portal or PipeWire problem", "Check the portal service and session type; test X11 and Wayland"],
              ["Not enough disk space", "Flatpak runtimes and old versions", "Free space with flatpak uninstall --unused and inspect with du -sh"]
            ]
          ),
          code(
            "Ayrıntılı hata tanılama",
            "Detailed error diagnosis",
            `tail -n 80 ~/.local/state/bulk-install.log
flatpak remotes --show-disabled
flatpak history --columns=time,change,application
flatpak run --command=sh org.mozilla.firefox -c "ls -la ~/Downloads 2>/dev/null || true"
flatpak ps`,
            "Bu komutlar sırasıyla betik günlüğünü, depo listesini, son işlemleri, uygulamanın sandbox içinden ne gördüğünü ve çalışan Flatpak süreçlerini gösterir. Hata ayıklarken uygulamayı terminalden çalıştırmak en hızlı yoldur.",
            "These commands show the script log, remote list, recent transactions, what the app sees inside its sandbox and running Flatpak processes. Running an app from the terminal is the fastest debugging path."
          ),
          callout(
            "warn",
            "İzin sorununu genişleterek çözmeyin",
            "Do not solve permission errors by widening access",
            "Bir uygulama dosya kaydedemiyorsa ilk tepki --filesystem=host vermek olmamalıdır. Uygulamanın gerçekten hangi klasöre ihtiyacı olduğunu belirleyin, o klasörü verin ve izni test edin. Sorun portal veya dosya sahipliğinden kaynaklanıyorsa izin genişletmek sorunu gizler ama güvenliği azaltır.",
            "When an app cannot save a file, the first reaction should not be --filesystem=host. Identify which folder the app truly needs, grant that folder and test the permission. If the problem comes from the portal or file ownership, widening permissions hides the symptom but reduces security."
          )
        ]
      ),
      section(
        "security-and-maintenance",
        "shield-check",
        "Güvenlik, geri alma ve bakım alışkanlıkları",
        "Security, rollback and maintenance habits",
        [
          p(
            `Toplu kurulum betiğini yılda bir kez gözden geçirmek, gereksiz izinleri kaldırmak ve kullanılmayan uygulamaları temizlemek iyi bir alışkanlıktır. Her izin satırını şu soruyla test edin: Bu uygulama bu klasöre gerçekten yazmak zorunda mı? Cevap hayırsa izni kaldırın. Ayrıca betikteki uygulama kimliklerini Flathub sayfalarından doğrulayın; benzer adlı sahte uygulamalar olabilir.`,
            `Reviewing your bulk installer once a year, removing unnecessary permissions and cleaning up unused apps is a healthy habit. Test every permission line with one question: does this app really need to write to that folder? If not, remove the permission. Also verify app IDs on their Flathub pages; similarly named impostor apps can exist.`
          ),
          bulletList([
            ["Betikte yalnızca resmi veya doğrulanmış Flathub kimliklerini kullanın", "Use only official or verified Flathub IDs in the script"],
            ["Sudo yetkisini yalnızca paket kurulumu gibi sınırlı adımlara verin", "Limit sudo to narrow steps such as package installation"],
            ["Kurulumdan önce --dry-run, sonrasında flatpak list ve günlük kontrolü yapın", "Run --dry-run before installing and check flatpak list and the log afterwards"],
            ["Flatseal'de toplu tüm uygulamalar iznini açmayın", "Do not enable global all-apps permissions in Flatseal"],
            ["Güncellemeleri düzenli çalıştırın ve kullanılmayan çalışma zamanlarını temizleyin", "Run updates regularly and remove unused runtimes"],
            ["Şüpheli bir uygulamayı kaldırmak için flatpak uninstall --delete-data kullanın", "Use flatpak uninstall --delete-data to remove an untrusted app"],
            ["Betiği sürüm kontrolünde tutun; her değişikliği gözden geçirin", "Keep the script in version control and review every change"]
          ]),
          callout(
            "tip",
            "Geri alma planı hazır olsun",
            "Have a rollback plan",
            "Bir izin değişikliği uygulamayı bozarsa flatpak override --user --reset uygulama-adı komutuyla kullanıcı düzeyindeki tüm değişiklikleri geri alabilirsiniz. Uygulamayı tamamen kaldırmak için flatpak uninstall --user --delete-data uygulama-adı yeterlidir. Sistem dosyalarını düzenlemeden önce mutlaka yedek alın.",
            "If a permission change breaks an app, flatpak override --user --reset app-id reverts all user-level changes. To remove the app completely use flatpak uninstall --user --delete-data app-id. Always back up before editing system files."
          )
        ]
      ),
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            `Aşağıdaki iki ana video konuyu iki dilde anlatır: ilki İngilizce olarak Flatpak izinlerini komut satırından ve Flatseal arayüzünden yönetmeyi gösterir; ikincisi Türkçe olarak Linux'ta Flatpak kurulumunu ve Flathub deposunu anlatır. Ek videolar İngilizce olarak Bash betiklerinde temel kalıpları, Türkçe olarak Linux kabuk betiğinde ilk uygulamayı ve mantığı işler.`,
            `The two main videos cover the topic in two languages: the first demonstrates managing Flatpak permissions from the command line and in Flatseal in English; the second explains Flatpak setup and the Flathub remote on Linux in Turkish. The extras cover basic Bash scripting patterns in English and the first shell script and its logic in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "ke1nM66GtaI",
              "Flatpak Permissions - Terminal Commands and Flatseal UI",
              "Flatpak Permissions - Terminal Commands and Flatseal UI",
              "EAonLinux (İngilizce)",
              "EAonLinux (English)",
              "Flatpak izinlerini komut satırındaki override komutlarıyla ve Flatseal arayüzüyle yönetmeyi gösterir.",
              "Shows how to manage Flatpak permissions with command-line overrides and the Flatseal interface."
            ),
            video(
              "NiWsea0DZR4",
              "Linux'ta Flatpak Nasıl Kurulur",
              "Linux'ta Flatpak Nasıl Kurulur",
              "HardReset_tr (Türkçe)",
              "HardReset_tr (Turkish)",
              "Linux dağıtımında Flatpak kurulumunu, Flathub deposunu ve uygulama yüklemeyi anlatır.",
              "Explains installing Flatpak on a Linux distribution, adding Flathub and installing apps."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Bash betiklerinde hata yönetimi ve güvenli kalıpları tanıtır; ikincisi Türkçe olarak Linux kabuk betiğinin mantığını ve ilk uygulamasını anlatır.`,
            `Two extras: the first introduces error handling and safe patterns in Bash scripting in English; the second explains shell script logic and a first script in Turkish.`,
            [
              video(
                "UBxC14trlHw",
                "Master Bash Scripting: Beginner Tips for Linux Automation",
                "Master Bash Scripting: Beginner Tips for Linux Automation",
                "Rheinwerk Computing (İngilizce)",
                "Rheinwerk Computing (English)",
                "Bash betiklerinde hata kontrolü, çıkış kodları ve tekrar kullanılabilir yapılar için başlangıç ipuçları.",
                "Beginner tips on error control, exit codes and reusable structure in Bash scripts."
              ),
              video(
                "f9vpTbf-M9U",
                "16) Script Mantığı ve İlk Uygulama (Linux Shell Script Eğitimi)",
                "16) Script Mantığı ve İlk Uygulama (Linux Shell Script Eğitimi)",
                "Erdem AYTEK (Türkçe)",
                "Erdem AYTEK (Turkish)",
                "Linux kabuk betiğinin mantığını ve ilk uygulama örneğini Türkçe olarak gösterir.",
                "Demonstrates shell script logic and a first practical script in Turkish."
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
            `Aşağıdaki sekiz resmi kaynak Flatpak belgeleri, sandbox izinleri, Flatseal, Flathub, portal ve Bash güvenliği için birincil başvuru noktalarıdır. Sürüm farklarını ve dağıtımınıza özel ayrıntıları kendi belgelerinizden doğrulayın.`,
            `The eight official resources below are primary references for Flatpak documentation, sandbox permissions, Flatseal, Flathub, portals and Bash safety. Verify version differences and distribution-specific details in your own documentation.`
          ),
          links("", "", [
            ext("https://docs.flatpak.org/en/latest/", "Flatpak Documentation", "Flatpak kurulumu, komutları, paketleme ve sandbox hakkında resmi belgeler.", "Official documentation for Flatpak installation, commands, packaging and the sandbox."),
            ext("https://docs.flatpak.org/en/latest/sandbox-permissions.html", "Flatpak Sandbox Permissions", "Dosya sistemi, aygıt, soket ve ortam izinlerinin teknik başvurusu.", "Technical reference for filesystem, device, socket and environment permissions."),
            ext("https://github.com/tchx84/Flatseal", "Flatseal (GitHub)", "Flatpak izinlerini grafik arayüzden yöneten Flatseal projesinin kaynak kodu ve sürüm notları.", "Source code and releases for Flatseal, the graphical Flatpak permissions manager."),
            ext("https://flathub.org/", "Flathub", "Doğrulanmış Flatpak uygulamalarını bulma, inceleme ve güncel sürüm takibi.", "Browse, inspect and track updates for verified Flatpak applications."),
            ext("https://flatpak.org/setup/", "Flatpak Setup", "Dağıtımlara göre Flatpak kurulum adımları ve resmi başlangıç bağlantıları.", "Flatpak installation steps by distribution and official getting-started links."),
            ext("https://flatpak.github.io/xdg-desktop-portal/", "xdg-desktop-portal Documentation", "Dosya seçici, ekran paylaşımı ve diğer portal arayüzlerinin belgeleri.", "Documentation for file chooser, screen sharing and other portal interfaces."),
            ext("https://www.gnu.org/software/bash/manual/", "GNU Bash Manual", "Bash sözdizimi, özel değişkenler, tuzaklar ve betik davranışlarının resmi başvurusu.", "Official reference for Bash syntax, special variables, traps and script behaviour."),
            ext("https://www.shellcheck.net/", "ShellCheck", "Kabuk betiklerini statik olarak analiz eden ve sık hataları yakalayan araç.", "Tool that statically analyses shell scripts and catches common mistakes.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideBulk]);
})();
