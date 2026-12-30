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

  var guideCommunication = {
    id: "open-source-communication-community-tools",
    category: "network-server",
    order: 44,
    icon: "message-square",
    tone: "teal",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingTime: 19,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Açık Kaynak İletişim ve Topluluk Araçları: Matrix/Element, Mattermost, Jitsi ve Kendi Sunucunda Sohbet",
      "Open-Source Communication and Community Tools: Matrix/Element, Mattermost, Jitsi and Self-Hosted Chat"
    ),
    summary: L(
      "Matrix/Element, Mattermost ve Jitsi arasındaki farkları öğrenin; kendi sunucunuzda güvenli, güncel ve yönetilebilir bir sohbet ve görüntülü görüşme altyapısını adım adım kurun.",
      "Understand the differences between Matrix/Element, Mattermost and Jitsi, and set up a secure, maintained and manageable chat and video conferencing service on your own server step by step."
    ),
    highlights: L(
      [
        "Matrix, Mattermost ve Jitsi'yi ihtiyaç, gizlilik ve yönetim açısından karşılaştırma",
        "Synapse, Element, Mattermost ve Jitsi için kurulum ve ilk yapılandırma adımları",
        "TLS, ters vekil sunucu, güvenlik duvarı, kalıcılık ve erişim politikaları",
        "Topluluk yönetimi, yedekleme, güncelleme ve temel sorun giderme"
      ],
      [
        "Comparing Matrix, Mattermost and Jitsi by needs, privacy and administration",
        "Installation and initial configuration steps for Synapse, Element, Mattermost and Jitsi",
        "TLS, reverse proxy, firewall, persistence and access policies",
        "Community moderation, backups, updates and basic troubleshooting"
      ]
    ),
    tags: L(
      ["Matrix", "Element", "Mattermost", "Jitsi", "Kendi Sunucun", "E2EE", "Topluluk"],
      ["Matrix", "Element", "Mattermost", "Jitsi", "Self-Hosting", "E2EE", "Community"]
    ),
    sections: [
      section(
        "scope-selection",
        "circle-help",
        "Hangi araç ne için? Matrix, Mattermost ve Jitsi",
        "Which tool for what? Matrix, Mattermost and Jitsi",
        [
          p(
            `Açık kaynak iletişim araçları farklı işleri çözer. Matrix, merkeziyetsiz bir mesajlaşma protokolüdür; Element bu protokolün en yaygın istemcisidir ve uçtan uca şifrelemeyi günlük kullanımda erişilebilir kılar. Mattermost, Slack benzeri ekip çalışma alanı sunar; kanallar, iş akışları, entegrasyonlar ve denetim özellikleriyle daha çok kurumsal ekip içi iletişime odaklanır. Jitsi Meet ise tarayıcıdan katılım sağlanan açık kaynaklı bir görüntülü konferans sistemidir.`,
            `Open-source communication tools solve different problems. Matrix is a decentralised messaging protocol; Element is its most common client and makes end-to-end encryption practical for everyday use. Mattermost provides a Slack-like team workspace focused on organisational collaboration with channels, workflows, integrations and administration features. Jitsi Meet is an open-source video conferencing system joined from the browser.`
          ),
          table(
            ["Araç", "Temel işlev", "Federasyon", "Uçtan uca şifreleme", "Tipik kullanım"],
            ["Tool", "Primary function", "Federation", "End-to-end encryption", "Typical use"],
            [
              ["Matrix / Element", "Anlık mesajlaşma, oda ve köprüleme", "Evet", "Odalarda etkinleştirilebilir", "Topluluk sohbeti, harici iletişim, köprüler"],
              ["Mattermost", "Ekip kanalları ve is akışları", "Yok", "Sunucu ve TLS düzeyinde", "Ekip içi operasyon, DevOps, destek"],
              ["Jitsi Meet", "Görüntülü ve sesli toplantı", "Sunucu özerkliği", "Oda şifresi ve TLS", "Toplantı, eğitim, kamu yayını"],
              ["XMPP", "Hafif mesajlaşma protokolü", "Evet", "OMEMO eklentisiyle", "Düşük kaynaklı sohbet, uzman topluluklar"]
            ],
            [
              ["Matrix / Element", "Instant messaging, rooms and bridging", "Yes", "Can be enabled per room", "Community chat, external contact, bridges"],
              ["Mattermost", "Team channels and workflows", "No", "At server and TLS level", "Internal operations, DevOps, support"],
              ["Jitsi Meet", "Video and audio meetings", "Server autonomy", "Room password and TLS", "Meetings, training, public events"],
              ["XMPP", "Lightweight messaging protocol", "Yes", "With the OMEMO extension", "Low-resource chat, specialist communities"]
            ]
          ),
          p(
            `Karar verirken önce şu soruları yanıtlayın: Başka sunuculardaki kullanıcılarla konuşmanız gerekiyor mu? Mesajların sunucu yöneticisi tarafından okunamaması zorunlu mu? Ekip içi kanal, dosya ve bot entegrasyonu mu öncelikli? Ya da yalnızca güvenilir bir görüntülü toplantı odası mı istiyorsunuz? Bu soruların yanıtı aracı seçer; çoğu topluluk için Matrix sohbet, Jitsi ise toplantı katmanı olarak yan yana kullanılır.`,
            `Before choosing, answer these questions: Do you need to talk to users on other servers? Must messages be unreadable by the server administrator? Are internal channels, files and bot integrations the priority? Or do you only need a trustworthy video meeting room? The answers determine the tool; many communities use Matrix for chat and Jitsi for meetings side by side.`
          ),
          callout(
            "info",
            "Kendi sunucun demek tamamen risksiz demek değildir",
            "Self-hosting does not mean zero risk",
            "Kendi sunucunuzda barındırmak veri sahipliğini ve denetimi artırır; ancak güncelleme, yedekleme, TLS sertifikası, yetki yönetimi ve olay müdahalesi de sizin sorumluluğunuza girer. Sunucuyu bakımsız bırakmak, yönetilen bir hizmetten daha riskli olabilir.",
            "Hosting on your own server increases data ownership and control; however updates, backups, TLS certificates, access management and incident response become your responsibility. Leaving a server unmaintained can be riskier than using a managed service."
          )
        ]
      ),
      section(
        "threat-model",
        "shield-check",
        "Tehdit modeli, gizlilik ve veri sahipliği",
        "Threat model, privacy and data ownership",
        [
          p(
            `İletişim sistemlerinde gizlilik yalnızca şifreleme algoritmasıyla ölçülmez. Kimlerin sunucuya yönetici olarak erişebildiği, mesajların ne kadar süreyle saklandığı, yedeklerin nerede tutulduğu, kayıt olmadan mesaj atılıp atılamadığı ve federasyonun hangi sunucularla açık olduğu da güvenlik modelinin parçasıdır. Matrix odalarında uçtan uca şifreleme açıksa sunucu yöneticisi mesaj içeriğini okuyamaz; ancak üst veri, oda listesi ve bağlantı zamanları görülebilir.`,
            `Privacy in communication systems is not measured by the encryption algorithm alone. Who can access the server as administrator, how long messages are retained, where backups are stored, whether unregistered users can message members and which servers federation is open to are all part of the security model. When end-to-end encryption is enabled in Matrix rooms the server administrator cannot read message content; however metadata, room lists and connection times remain visible.`
          ),
          table(
            ["Varlık", "Tehdit", "Azaltma"],
            ["Asset", "Threat", "Mitigation"],
            [
              ["Mesaj içeriği", "Sunucu ele geçirilmesi veya yönetici hesabının çalınması", "Uçtan uca şifreleme, cihaz doğrulaması, anahtar yedeği"],
              ["Kullanıcı hesapları", "Parola saldırısı ve oturum çalınması", "Güçlü parola, iki adımlı doğrulama, kısa oturum süresi"],
              ["Toplantı odaları", "Odaya sızma ve ekran paylaşımı ele geçirme", "Oda kilidi, bekleme odası, toplantı parolası, moderatör"],
              ["Yedekler", "Şifrelenmemiş yedeğin sızması", "Şifreli yedek, ayrı konum, erişim denetimi"],
              ["Federasyon", "İstenmeyen sunuculardan spam ve kötüye kullanım", "Federasyonu kapatma veya izin listesi"],
              ["Sunucu altyapısı", "Bilinen açıklar ve yapılandırma hatası", "Düzenli güncelleme, en az yetki, TLS, güvenlik duvarı"]
            ],
            [
              ["Message content", "Server compromise or stolen administrator account", "End-to-end encryption, device verification, key backup"],
              ["User accounts", "Password attacks and session theft", "Strong passwords, two-factor authentication, short session lifetime"],
              ["Meeting rooms", "Room intrusion and screen-share hijacking", "Room lock, lobby, meeting password, moderator"],
              ["Backups", "Leak of unencrypted backup", "Encrypted backup, separate location, access control"],
              ["Federation", "Spam and abuse from unwanted servers", "Disable federation or use an allowlist"],
              ["Server infrastructure", "Known vulnerabilities and misconfiguration", "Regular updates, least privilege, TLS, firewall"]
            ]
          ),
          p(
            `Kurumsal kullanımda veri saklama politikasını yazılı hale getirin: mesajlar kaç gün tutulacak, dosya yüklemeleri nerede saklanacak, silinen hesabın verileri ne olacak ve yasal bir talep geldiğinde hangi kayıtlar teslim edilecek? Son kullanıcılar için en az yetki ilkesini uygulayın; yönetici hesapları günlük sohbet için kullanılmamalıdır.`,
            `For organisational use, document the data retention policy: how many days messages are kept, where file uploads are stored, what happens to a deleted account's data and which records would be provided under a lawful request? Apply least privilege to end users; administrator accounts should not be used for everyday chat.`
          )
        ]
      ),
      section(
        "matrix-synapse",
        "message-square",
        "Matrix ve Synapse sunucusunu kurma",
        "Installing a Matrix and Synapse server",
        [
          p(
            `Matrix'in referans sunucusu Synapse'tir. Küçük topluluklar için tek sunucu üzerinde Docker ile Synapse, bir ters vekil sunucu ve düzenli yedekleme yeterlidir. Üretimde PostgreSQL kullanmak, SQLite'a göre daha iyi eşzamanlılık ve yedekleme esnekliği sağlar. Kurulumdan önce alan adınızın A/AAAA kaydını sunucuya yönlendirin ve 443 portu için geçerli bir TLS sertifikası hazırlayın.`,
            `Synapse is the reference server for Matrix. For small communities, Synapse on a single server with Docker, a reverse proxy and regular backups is sufficient. Using PostgreSQL in production provides better concurrency and backup flexibility than SQLite. Before installation, point your domain's A/AAAA record to the server and prepare a valid TLS certificate for port 443.`
          ),
          code(
            "Synapse yapılandırması oluşturma",
            "Generating the Synapse configuration",
            `sudo mkdir -p /opt/synapse
sudo docker run -it --rm -v /opt/synapse:/data -e SYNAPSE_SERVER_NAME=chat.example.com -e SYNAPSE_REPORT_STATS=no matrixdotorg/synapse:latest generate
sudo docker run -d --name synapse --restart unless-stopped -v /opt/synapse:/data -p 127.0.0.1:8008:8008 matrixdotorg/synapse:latest
sudo docker logs --tail 50 synapse`,
            "generate komutu homeserver.yaml, imzalama anahtarları ve gerekli dizinleri oluşturur. Container'ı yalnızca 127.0.0.1 üzerine bağlamak, 8008 portunun dışarıya açılmasını engeller; dış erişim ters vekil sunucu üzerinden HTTPS ile sağlanır. Üretimde veritabanı için PostgreSQL kullanın ve yedekleri düzenli alın.",
            "The generate command creates homeserver.yaml, signing keys and required directories. Binding the container only to 127.0.0.1 keeps port 8008 private; external access is provided over HTTPS through the reverse proxy. Use PostgreSQL for the database in production and take regular backups."
          ),
          code(
            "Ters vekil ve istemci keşif dosyaları",
            "Reverse proxy and client discovery files",
            `chat.example.com {
  reverse_proxy 127.0.0.1:8008
}
sudo mkdir -p /var/www/pickfoss-well-known/.well-known/matrix
sudo sh -c 'printf "%s" "{\"m.homeserver\":{\"base_url\":\"https://chat.example.com\"}}" > /var/www/pickfoss-well-known/.well-known/matrix/client'
sudo sh -c 'printf "%s" "{\"m.server\":\"chat.example.com:443\"}" > /var/www/pickfoss-well-known/.well-known/matrix/server'`,
            "Bu örnek Caddy sözdizimidir; nginx kullanıyorsanız 8008 portuna proxy_pass ve doğru Host başlıkları eklenmelidir. .well-known/matrix/client istemcilerin sunucu adresini bulmasını, server dosyası ise federasyonun 443 portu üzerinden yapılmasını sağlar. Alan adı kökünde bu dosyaların HTTPS ile erişilebilir olması gerekir.",
            "This example uses Caddy syntax; with nginx, proxy_pass to port 8008 and the correct Host headers are required. .well-known/matrix/client lets clients discover the server address, while the server file lets federation happen over port 443. These files must be reachable over HTTPS at the domain root."
          ),
          callout(
            "warn",
            "Federasyonu bilinçli açın",
            "Enable federation deliberately",
            "Federasyon açık olduğunda dünyadaki diğer Matrix sunucuları sizin sunucunuzdaki odalara katılmaya çalışabilir. Herkese açık bir topluluk sunucusu değilse federasyonu kapatabilir veya izin verilen sunucularla sınırlayabilirsiniz. Federasyon testini resmî federation tester aracıyla yapın.",
            "When federation is open, other Matrix servers worldwide may attempt to join rooms on your server. If this is not a public community server, you can disable federation or restrict it to allowed servers. Test federation with the official federation tester tool."
          )
        ]
      ),
      section(
        "element-client",
        "users",
        "Element istemcisi, kullanıcılar ve oda güvenliği",
        "Element client, users and room security",
        [
          p(
            `Element Web veya masaüstü istemcisini kendi sunucunuza yönlendirerek kullanabilirsiniz. Kullanıcı hesaplarını yalnızca gerekli kişiler için açın; herkese açık kayıt gerekiyorsa e-posta doğrulaması ve captcha gibi kötüye kullanım önlemlerini etkinleştirin. Yönetici hesabıyla günlük sohbet etmeyin, kullanıcı hesaplarını ayrı tutun.`,
            `You can use Element Web or the desktop client pointed at your own server. Create accounts only for the people who need them; if public registration is required, enable abuse controls such as email verification and a captcha. Do not chat daily with the administrator account; keep user accounts separate.`
          ),
          code(
            "İlk kullanıcıyı oluşturma ve doğrulama",
            "Creating and verifying the first user",
            `sudo docker exec -it synapse register_new_matrix_user -c /data/homeserver.yaml http://localhost:8008
curl -s https://chat.example.com/_matrix/client/versions | head -c 300
curl -s https://chat.example.com/.well-known/matrix/client`,
            "register_new_matrix_user komutu kullanıcı adı, parola ve yönetici olup olmayacağını sorar. İlk hesabı yönetici olarak oluşturun, ardından günlük kullanım için ayrı bir hesap açın. client/versions yanıtı sunucunun ayakta olduğunu, well-known/client dosyası ise istemci keşfinin doğru yapılandırıldığını gösterir.",
            "The register_new_matrix_user command asks for a username, password and whether the account is an administrator. Create the first account as administrator, then open a separate account for daily use. The client/versions response confirms the server is up, while well-known/client confirms client discovery is configured correctly."
          ),
          p(
            `Oda oluştururken görünürlüğü ve geçmiş kurallarını bilinçli seçin. Özel odalarda yeni katılanlara geçmişin gösterilmemesi, davetiyenin yalnızca güvenilir kişilere gitmesi ve oda adresinin rastgele olması daha güvenlidir. Uçtan uca şifrelemeyi açın, her kullanıcıdan cihazlarını doğrulamasını ve kurtarma anahtarını güvenli bir yerde saklamasını isteyin. Şifreleme açıldıktan sonra anahtar kaybı eski mesajlara erişimi kalıcı olarak kaybettirebilir.`,
            `When creating rooms, choose visibility and history rules deliberately. In private rooms it is safer to hide history from new joiners, send invitations only to trusted people and use a random room address. Enable end-to-end encryption and ask every user to verify their devices and store their recovery key securely. After encryption is enabled, losing keys can permanently cut off access to older messages.`
          )
        ]
      ),
      section(
        "mattermost",
        "message-square",
        "Mattermost ile ekip çalışma alanı",
        "A team workspace with Mattermost",
        [
          p(
            `Mattermost, ekip içi kanalları, doğrudan mesajları, dosya paylaşımını ve webhook tabanlı entegrasyonları tek arayüzde toplar. Hızlı deneme için resmî önizleme container'ı kullanılabilir; üretim ortamında ise PostgreSQL, kalıcı disk, ters vekil sunucu ve düzenli yedekleme içeren resmî kurulum tercih edilmelidir. Kurumsal ortamda Team Edition ile başlayıp ihtiyaç netleştiğinde lisans ve destek seçeneklerini değerlendirin.`,
            `Mattermost brings internal team channels, direct messages, file sharing and webhook-based integrations into one interface. The official preview container can be used for a quick trial; for production prefer the official deployment with PostgreSQL, persistent storage, a reverse proxy and regular backups. In organisations start with Team Edition and evaluate licence and support options once needs are clear.`
          ),
          code(
            "Mattermost hızlı deneme ve sağlık kontrolü",
            "Mattermost quick trial and health check",
            `sudo docker run --name mattermost-preview -d --restart unless-stopped -p 127.0.0.1:8065:8065 mattermost/mattermost-preview
sudo docker logs --tail 80 mattermost-preview
curl -I http://127.0.0.1:8065
ss -tulpn | grep 8065`,
            "Önizleme container'ı veritabanını içinde barındırır ve geliştirme ya da deneme içindir. Üretimde veritabanını ayrı bir PostgreSQL sunucusuna taşıyın, veri dizinini kalıcı bir birime bağlayın ve 8065 portunu dışarıya değil ters vekil sunucuya açın. İlk açılışta yönetici hesabını oluşturup dahili kayıt politikasını gözden geçirin.",
            "The preview container embeds its database and is intended for development or evaluation. In production move the database to a separate PostgreSQL server, mount the data directory on persistent storage and expose port 8065 only to the reverse proxy. On first launch create the administrator account and review the sign-up policy."
          ),
          p(
            `Mattermost'ta kanalları amaca göre ayırın: duyuru kanalları yalnızca yöneticilerin yazabildiği, operasyon kanalları ekip üyelerinin yazabildiği ve arşiv kanalları geçmiş kayıtların tutulduğu alanlar olabilir. Webhook ve bot hesaplarını sınırlı yetkiyle oluşturun; bot token'larını kaynak kod deposuna koymayın, ortam değişkeni veya gizli yönetimi kullanın.`,
            `Separate channels in Mattermost by purpose: announcement channels where only administrators can post, operations channels where team members can post and archive channels holding historical records. Create webhook and bot accounts with limited permissions; never put bot tokens in source repositories, use environment variables or secret management instead.`
          )
        ]
      ),
      section(
        "jitsi",
        "film",
        "Jitsi Meet ile kendi görüntülü görüşme sunucunuz",
        "Your own video conferencing server with Jitsi Meet",
        [
          p(
            `Jitsi Meet; Prosody (XMPP sinyalleşmesi), Jicofo (toplantı odak noktası) ve Jitsi Videobridge (medya aktarımı) bileşenlerinden oluşur. Resmî Docker Compose deposu bu bileşenleri birlikte kurar. Sunucunun genel bir alan adı, 443/TCP ve 10000/UDP için açık portları ile doğru saat ayarına sahip olması gerekir. Birden fazla katılımcı için TURN sunucusu ve yeterli bant genişliği planlayın.`,
            `Jitsi Meet consists of Prosody (XMPP signalling), Jicofo (conference focus) and Jitsi Videobridge (media relay). The official Docker Compose repository installs these components together. The server needs a public domain name, open ports 443/TCP and 10000/UDP and an accurate clock. Plan a TURN server and sufficient bandwidth for larger meetings.`
          ),
          code(
            "Jitsi Docker Compose kurulumu",
            "Jitsi Docker Compose installation",
            `git clone https://github.com/jitsi/docker-jitsi-meet.git /opt/jitsi
cd /opt/jitsi
cp env.example .env
./gen-passwords.sh
nano .env
sudo docker compose up -d
sudo docker compose ps
curl -I https://meet.example.com`,
            ".env dosyasında CONFIG_HOSTNAME, PUBLIC_URL, TURN ve JWT ayarlarını alan adınıza göre güncelleyin; gen-passwords.sh güçlü parolalar üretir. Güvenlik duvarında 443/TCP, 10000/UDP ve TURN kullanılacaksa ilgili portları açın. Kurulumdan sonra toplantı odasını bekleme odası ve parola ile test edin; kayıt gerekiyorsa Jibri bileşenini ayrıca planlayın.",
            "In the .env file update CONFIG_HOSTNAME, PUBLIC_URL, TURN and JWT settings for your domain; gen-passwords.sh generates strong passwords. Open 443/TCP, 10000/UDP and TURN ports if used in the firewall. After installation test a meeting room with the lobby and password; if recording is required, plan the Jibri component separately."
          ),
          p(
            `Herkese açık bir sunucuda oda adını bilen herkes toplantıya girebilir. Bu nedenle bekleme odası, oda parolası ve moderatör yetkisi temel güvenlik ayarlarıdır. Kurumsal kullanımda JWT kimlik doğrulaması veya mevcut kimlik sağlayıcınızla entegrasyon tercih edin. Toplantı bağlantılarını herkese açık kanallarda paylaşmayın; gerekirse yalnızca davet edilen katılımcıların gireceği bir politika uygulayın.`,
            `On a public server anyone who knows the room name can join the meeting. Therefore the lobby, room password and moderator controls are basic security settings. For organisational use prefer JWT authentication or integration with your existing identity provider. Do not share meeting links in public channels; where needed apply a policy that admits only invited participants.`
          )
        ]
      ),
      section(
        "community-operations",
        "users",
        "Topluluk yönetimi, moderasyon ve süreklilik",
        "Community moderation, management and continuity",
        [
          p(
            `Bir topluluk aracı kurulduktan sonra asıl iş yönetişimle başlar. Kimin yönetici olacağı, yeni üyelerin nasıl kabul edileceği, hangi davranışların sınır dışı bırakılacağı ve şikâyetlerin nasıl ele alınacağı önceden yazılı olmalıdır. Matrix'te oda yöneticileri güç simgesine sahiptir; Mattermost'ta sistem yöneticisi ve kanal yöneticisi rolleri vardır; Jitsi'de ise ilk katılımcı moderatör olur ve moderatörlüğü devredebilir.`,
            `Once a community tool is installed, the real work is governance. Decide in advance who becomes an administrator, how new members are admitted, which behaviour leads to removal and how complaints are handled. In Matrix room administrators have the power level; in Mattermost there are system administrator and channel administrator roles; in Jitsi the first participant becomes moderator and can hand over moderation.`
          ),
          table(
            ["Görev", "Matrix / Element", "Mattermost", "Jitsi"],
            ["Task", "Matrix / Element", "Mattermost", "Jitsi"],
            [
              ["Yeni üye kabulü", "Davetiye veya oda kuralı", "Kayıt politikası, davetiye", "Oda bağlantısı, bekleme odası"],
              ["Rol yönetimi", "Güç seviyeleri", "Sistem ve kanal rolleri", "Moderatör devri"],
              ["İçerik kaldırma", "Oda geçmişi ve moderasyon botları", "Mesaj silme ve arşivleme", "Katılımcıyı çıkarma, odayı kilitleme"],
              ["Veri saklama", "Oda geçmişi ve medya politikası", "Kanal saklama ve dışa aktarma", "Kayıt özelliği açıksa Jibri"],
              ["Yedekleme", "Synapse veritabanı ve medya deposu", "PostgreSQL, dosya deposu, yapılandırma", "Jitsi yapılandırması ve sertifikalar"],
              ["Güncelleme", "Synapse, Element, ters vekil", "Sunucu, veritabanı, ters vekil", "Jitsi bileşenleri, sertifikalar"]
            ],
            [
              ["Admitting new members", "Invitation or room rule", "Registration policy, invitation", "Room link, lobby"],
              ["Role management", "Power levels", "System and channel roles", "Moderator handover"],
              ["Content removal", "Room history and moderation bots", "Message deletion and archiving", "Remove participant, lock room"],
              ["Data retention", "Room history and media policy", "Channel retention and export", "Jibri if recording is enabled"],
              ["Backup", "Synapse database and media store", "PostgreSQL, file store, configuration", "Jitsi configuration and certificates"],
              ["Update", "Synapse, Element, reverse proxy", "Server, database, reverse proxy", "Jitsi components, certificates"]
            ]
          ),
          p(
            `Topluluk büyüdükçe tek kişiye bağımlı yönetim sürdürülemez. En az iki yönetici hesabı, paylaşılan bir acil durum iletişim planı ve yedeklerin nasıl geri yükleneceğini anlatan kısa bir belge bulundurun. Kullanılmayan botları, eski webhook'ları ve ayrılmış kullanıcıların yetkilerini düzenli olarak temizleyin.`,
            `As a community grows, administration depending on one person is not sustainable. Keep at least two administrator accounts, a shared emergency communication plan and a short document explaining how backups are restored. Regularly remove unused bots, old webhooks and permissions of departed users.`
          )
        ]
      ),
      section(
        "security-hardening",
        "lock",
        "Güvenlik sertleştirme ve erişim denetimi",
        "Security hardening and access control",
        [
          p(
            `Kendi iletişim sunucunuzu güvenli tutmanın temeli birkaç temel ilkeye dayanır: yönetim portlarını dışarıya açmamak, tüm trafiği TLS ile taşımak, gereksiz kayıt ve federasyon özelliklerini kapatmak, güncellemeleri düzenli uygulamak ve yedekleri şifreli tutmaktır. Sunucuya yalnızca SSH anahtarıyla erişin, parola ile SSH girişini kapatın ve yönetim panellerini VPN veya IP kısıtıyla sınırlayın.`,
            `Keeping your communication server secure rests on a few basic principles: do not expose management ports publicly, carry all traffic over TLS, disable unnecessary registration and federation features, apply updates regularly and keep backups encrypted. Access the server only with SSH keys, disable password SSH login and restrict management panels with a VPN or IP allowlist.`
          ),
          table(
            ["Risk", "Etkisi", "Önlem"],
            ["Risk", "Impact", "Mitigation"],
            [
              ["Şifresiz HTTP erişimi", "Oturum ve token ele geçirme", "HTTP'den HTTPS'e yönlendirme, HSTS"],
              ["Açık kayıt", "Spam hesapları ve kaynak tüketimi", "Davetiye, e-posta doğrulaması, captcha"],
              ["Varsayılan sırlar", "Container ve servislerin ele geçirilmesi", "Güçlü rastgele parolalar, gizli yönetimi"],
              ["Eski sürüm", "Bilinen uzaktan kod çalıştırma açıkları", "Otomatik güvenlik güncellemeleri, bakım penceresi"],
              ["Şifresiz yedek", "Veri sızıntısı ve fidye yazılımı", "Şifreli yedek, ayrı konum, erişim testi"],
              ["Aşırı yönetici hesabı", "İz bırakmadan değişiklik ve veri erişimi", "En az yetki, denetim günlüğü, ayrı yönetici hesabı"]
            ],
            [
              ["Unencrypted HTTP access", "Session and token theft", "Redirect HTTP to HTTPS, HSTS"],
              ["Open registration", "Spam accounts and resource consumption", "Invitations, email verification, captcha"],
              ["Default secrets", "Container and service compromise", "Strong random passwords, secret management"],
              ["Outdated version", "Known remote code execution flaws", "Automatic security updates, maintenance window"],
              ["Unencrypted backup", "Data leak and ransomware", "Encrypted backup, separate location, restore test"],
              ["Too many administrator accounts", "Untraceable changes and data access", "Least privilege, audit logging, separate admin account"]
            ]
          ),
          callout(
            "tip",
            "Yedeklemeyi geri yükleme testiyle doğrulayın",
            "Verify backups with a restore test",
            "Yalnızca yedek almak yeterli değildir; belirli aralıklarla ayrı bir ortamda geri yükleme yapıp kullanıcı girişini, oda geçmişini ve dosya eklerini test edin. Geri yüklenemeyen yedek yok sayılmalıdır.",
            "Taking backups is not enough; periodically restore into a separate environment and test user login, room history and file attachments. A backup that cannot be restored should be treated as nonexistent."
          )
        ]
      ),
      section(
        "troubleshooting",
        "activity",
        "Sorun giderme ve doğrulama",
        "Troubleshooting and verification",
        [
          p(
            `İletişim sistemlerinde sorunlar genellikle DNS, sertifika, ters vekil sunucu, güvenlik duvarı veya zamanlama kaynaklıdır. Toplantı ve mesajlaşma sorunlarında önce tarayıcı geliştirici araçlarındaki ağ sekmesini, ardından sunucu container günlüklerini inceleyin. Federasyon ve TURN gibi dış bağlantılar için harici test araçları ve paket yakalama gerekebilir.`,
            `Problems in communication systems usually stem from DNS, certificates, the reverse proxy, the firewall or clock settings. For meeting and messaging issues, inspect the browser developer tools network tab first and then the server container logs. External connections such as federation and TURN may require third-party test tools and packet capture.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Element sunucuya bağlanamıyor", "well-known veya TLS hatası", "client dosyası ve sertifika zincirini kontrol edin"],
              ["Federasyon başarısız", "DNS, port 443 veya imzalama anahtarı", "Federasyon test aracını ve DNS kayıtlarını inceleyin"],
              ["Jitsi'de görüntü gelmiyor", "10000/UDP kapalı veya NAT sorunu", "UDP portunu açın, TURN yapılandırın"],
              ["Mattermost yavaş", "Veritabanı veya disk yetersizliği", "Kaynak kullanımını ve PostgreSQL günlüklerini inceleyin"],
              ["Toplantıya yabancı katıldı", "Oda adı sızmış veya bekleme odası kapalı", "Odayı kilitleyin, parola ve bekleme odasını açın"],
              ["Eski mesajlar görünmüyor", "Şifreleme anahtarı veya yedek eksik", "Kurtarma anahtarını ve cihaz doğrulamasını kontrol edin"],
              ["Container sürekli yeniden başlıyor", "Bellek sınırı, izin veya yapılandırma hatası", "docker logs ve disk/izin değerlerini inceleyin"]
            ],
            [
              ["Element cannot connect to server", "well-known or TLS error", "Check client file and certificate chain"],
              ["Federation fails", "DNS, port 443 or signing key", "Inspect federation tester and DNS records"],
              ["No video in Jitsi", "10000/UDP closed or NAT issue", "Open the UDP port and configure TURN"],
              ["Mattermost is slow", "Database or disk shortage", "Inspect resource usage and PostgreSQL logs"],
              ["Stranger joined the meeting", "Room name leaked or lobby disabled", "Lock the room and enable password and lobby"],
              ["Old messages are missing", "Encryption key or backup missing", "Check recovery key and device verification"],
              ["Container restarts repeatedly", "Memory limit, permission or configuration error", "Inspect docker logs and disk/permission values"]
            ]
          ),
          code(
            "Temel doğrulama komutları",
            "Basic verification commands",
            `curl -s https://chat.example.com/_matrix/client/versions
curl -s https://chat.example.com/.well-known/matrix/server
curl -I https://meet.example.com
sudo ss -tulpn | grep -E '443|8008|8065|10000'
sudo docker ps --format 'table {{.Names}}\t{{.Status}}'
sudo docker logs --tail 100 synapse
sudo docker compose -f /opt/jitsi/docker-compose.yml logs --tail 100`,
            "curl yanıtları HTTP durum kodunu ve yapılandırmanın döndüğünü gösterir; 502 veya 504 hataları ters vekil ile arka uç servis arasındaki bağlantıya işaret eder. ss çıktısı portların dinlendiğini, docker ps servislerin ayakta olduğunu doğrular. Günlüklerde sertifika, veritabanı bağlantısı veya kimlik doğrulama hatalarını arayın.",
            "curl responses show the HTTP status code and whether configuration is returned; 502 or 504 errors indicate a problem between the reverse proxy and the backend service. ss output verifies listening ports and docker ps confirms services are running. Look for certificate, database connection or authentication errors in the logs."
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
            ["Hangi iletişim ihtiyacı için hangi aracı seçeceğimi netleştirdim", "I clarified which tool fits which communication need"],
            ["Alan adı, DNS kayıtları ve TLS sertifikasını hazırladım", "I prepared the domain, DNS records and TLS certificate"],
            ["Yönetim portlarını dışarıya açmadım, ters vekil kullandım", "I did not expose management ports and used a reverse proxy"],
            ["Yönetici hesaplarını günlük kullanımdan ayırdım", "I separated administrator accounts from daily use"],
            ["Matrix odalarında uçtan uca şifrelemeyi ve anahtar yedeğini etkinleştirdim", "I enabled end-to-end encryption and key backup in Matrix rooms"],
            ["Mattermost için kalıcı veritabanı ve yedekleme planı kurdum", "I set up a persistent database and backup plan for Mattermost"],
            ["Jitsi'de bekleme odası, oda parolası ve moderatör ayarlarını yapılandırdım", "I configured the lobby, room password and moderator settings in Jitsi"],
            ["Gereksiz kayıt, federasyon ve bulut özelliklerini kapattım", "I disabled unnecessary registration, federation and cloud features"],
            ["Şifreli yedek aldım ve geri yüklemeyi test ettim", "I took encrypted backups and tested restoration"],
            ["Güncelleme ve güvenlik bildirimlerini takip ediyorum", "I follow updates and security advisories"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Matrix ve Element tabanlı kendi sunucunuza kurulu ekip mesajlaşmasını gösterir; ikincisi Türkçe olarak Ubuntu üzerinde Jitsi Meet kurulumunu anlatır. Ek videolar İngilizce olarak Jitsi'nin kendi sunucunuzda barındırılmasını, Türkçe olarak Element ve Matrix protokolünü ele alır.`,
            `The two main videos cover the topic in two languages: the first shows self-hosted team messaging with Matrix and Element in English; the second explains installing Jitsi Meet on Ubuntu in Turkish. The extras cover self-hosting Jitsi in English and Element and the Matrix protocol in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "nPy7-yV_W-w",
              "Self-Hosted Team Messenger: Element + Matrix Setup Guide (E2E Encrypted)",
              "Self-Hosted Team Messenger: Element + Matrix Setup Guide (E2E Encrypted)",
              "HOSTKEY (İngilizce)",
              "HOSTKEY (English)",
              "Element ve Matrix sunucusunun kendi altyapınızda nasıl kurulup uçtan uca şifreli ekip mesajlaşması için yapılandırılacağını gösterir.",
              "Shows how to install and configure Element and a Matrix server on your own infrastructure for end-to-end encrypted team messaging."
            ),
            video(
              "CyebtUX3zJM",
              "Ubuntu 20.04 Jitsi Meet Kurulumu - Kendi Video Konferans Sunucunuzu Kurun",
              "Ubuntu 20.04 Jitsi Meet Kurulumu - Kendi Video Konferans Sunucunuzu Kurun",
              "Kodkoda (Türkçe)",
              "Kodkoda (Turkish)",
              "Ubuntu üzerinde Jitsi Meet sunucusunu kurma, alan adı ve sertifika ayarlarını yapma sürecini adım adım anlatır.",
              "Walks through installing a Jitsi Meet server on Ubuntu and configuring the domain and certificates step by step."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Jitsi Meet'in kendi sunucunuzda barındırılmasını gösterir; ikincisi Türkçe olarak Element istemcisini ve Matrix protokolünü tanıtır.`,
            `Two extras: the first shows self-hosting Jitsi Meet in English; the second introduces the Element client and Matrix protocol in Turkish.`,
            [
              video(
                "vxfYw-pmxDc",
                "Jitsi Meet - Self Hosting Tutorial",
                "Jitsi Meet - Self Hosting Tutorial",
                "Human Decoded (İngilizce)",
                "Human Decoded (English)",
                "Jitsi Meet sunucusunu kendi donanımınızda kurma adımlarını ve temel yapılandırmayı gösterir.",
                "Demonstrates installing a Jitsi Meet server on your own hardware and basic configuration."
              ),
              video(
                "v2iYZbW0ix8",
                "Discord Alternatifi Element Nedir? | Matrix Protokolü ile Güvenli Mesajlaşma",
                "Discord Alternatifi Element Nedir? | Matrix Protokolü ile Güvenli Mesajlaşma",
                "Furkan YILMAZ (Türkçe)",
                "Furkan YILMAZ (Turkish)",
                "Açık kaynaklı Element istemcisini ve merkeziyetsiz Matrix protokolünün güvenli mesajlaşma için nasıl çalıştığını anlatır.",
                "Explains the open-source Element client and how the decentralised Matrix protocol works for secure messaging."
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
            `Aşağıdaki sekiz resmî kaynak Matrix, Synapse, Element, Mattermost ve Jitsi kurulumları için birincil başvuru noktalarıdır. Sürüm farklarını ve güvenlik önerilerini kurulumdan önce resmî belgelerden doğrulayın.`,
            `The eight official resources below are primary references for Matrix, Synapse, Element, Mattermost and Jitsi deployments. Verify version differences and security recommendations in the official documentation before installing.`
          ),
          links("", "", [
            ext("https://matrix.org/", "Matrix.org", "Matrix protokolü, ekosistem ve topluluk hakkında resmî giriş noktası.", "Official entry point for the Matrix protocol, ecosystem and community."),
            ext("https://spec.matrix.org/", "Matrix Specification", "İstemci-sunucu, federasyon ve oda sürümü protokol belgeleri.", "Protocol specifications for client-server, federation and room versions."),
            ext("https://element.io/", "Element", "Element istemcileri ve kurumsal Matrix çözümleri hakkında resmî bilgi.", "Official information about Element clients and enterprise Matrix solutions."),
            ext("https://element-hq.github.io/synapse/latest/", "Synapse Documentation", "Synapse kurulumu, yapılandırması, federasyonu ve yükseltme belgeleri.", "Synapse installation, configuration, federation and upgrade documentation."),
            ext("https://docs.mattermost.com/", "Mattermost Documentation", "Mattermost kurulumu, yönetimi, güvenlik ve entegrasyon belgeleri.", "Mattermost deployment, administration, security and integration documentation."),
            ext("https://jitsi.org/", "Jitsi", "Jitsi Meet ve açık kaynak görüntülü konferans projeleri hakkında resmî site.", "Official site for Jitsi Meet and open-source video conferencing projects."),
            ext("https://jitsi.github.io/handbook/docs/intro", "Jitsi Handbook", "Jitsi Meet kurulumu, yapılandırması ve işletimi için resmî el kitabı.", "Official handbook for Jitsi Meet installation, configuration and operation."),
            ext("https://github.com/jitsi/docker-jitsi-meet", "docker-jitsi-meet", "Resmî Jitsi Docker Compose deposu, ortam değişkenleri ve sürüm notları.", "Official Jitsi Docker Compose repository, environment variables and release notes.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideCommunication]);
})();
