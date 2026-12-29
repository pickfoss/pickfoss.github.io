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

  var guideCensorship = {
    id: "digital-censorship-bypass-guide",
    category: "privacy-security",
    order: 41,
    icon: "globe",
    tone: "plum",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingTime: 32,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Dijital Sansür ve Engellere Karşı Çözümler: Başlangıçtan İtibaren Uygulamalı Rehber",
      "Digital Censorship and Internet Blocks: A Practical Beginner's Guide to Solutions"
    ),
    summary: L(
      "İnternet engellerinin nasıl çalıştığını anlayın; şifreli DNS, güvenilir VPN, Tor köprüleri, güvenli mesajlaşma, çevrimdışı kaynaklar ve sorun giderme adımlarıyla baskılara karşı bilinçli ve güvenli çözümler geliştirin.",
      "Understand how internet blocks work and build deliberate, safe responses using encrypted DNS, trustworthy VPNs, Tor bridges, secure messaging, offline resources and practical troubleshooting."
    ),
    highlights: L(
      [
        "DNS, IP, SNI, DPI ve bant daraltma gibi engel türlerini belirtilerinden ayırt etme",
        "Şifreli DNS, güvenilir VPN, Tor köprüleri ve sansür aşma araçlarını güvenli biçimde seçme",
        "Güvenli mesajlaşma, kaynak doğrulama, çevrimdışı erişim ve günlük OPSEC alışkanlıkları",
        "Engelleri test etme, sorun giderme ve dayanıklı bir erişim planı kurma"
      ],
      [
        "Recognising DNS, IP, SNI, DPI and throttling blocks from their symptoms",
        "Choosing encrypted DNS, trustworthy VPNs, Tor bridges and circumvention tools safely",
        "Secure messaging, source verification, offline access and everyday OPSEC habits",
        "Testing blocks, troubleshooting failures and building a resilient access plan"
      ]
    ),
    tags: L(
      ["Dijital Sansür", "İnternet Özgürlüğü", "VPN", "Tor", "DNS", "Gizlilik"],
      ["Digital Censorship", "Internet Freedom", "VPN", "Tor", "DNS", "Privacy"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Dijital sansür nedir, ne değildir?",
        "What digital censorship is and what it is not",
        [
          p(
            `Dijital sansür, internete erişimi veya içeriği yasal, teknik ya da idari yollarla kısıtlamak anlamına gelir. Bazen bir alan adı DNS üzerinden çözümlenmez, bazen bir IP adresi veya tüm bir protokol engellenir, bazen de trafik yavaşlatılır veya belirli içerikler platformlardan kaldırılır. Kullanıcı açısından sonuç çoğu zaman aynı görünür: sayfa açılmaz, bağlantı zaman aşımına uğrar ya da hizmet beklenmedik biçimde yavaşlar. Oysa hangi engel türüyle karşı karşıya olduğunuzu bilmek, doğru çözümü seçmenin ilk adımıdır.`,
            `Digital censorship means restricting internet access or content through legal, technical or administrative measures. Sometimes a domain does not resolve through DNS, sometimes an IP address or an entire protocol is blocked, and sometimes traffic is throttled or content is removed from platforms. For the user the result often looks the same: a page does not open, a connection times out, or a service becomes unexpectedly slow. Knowing which kind of block you face is the first step to choosing the right response.`
          ),
          p(
            `Bu rehber bir anda her engeli aşacağınızı vaat etmez. Amaç, internetin nasıl çalıştığını öğrenmek, engelleri teşhis etmek, güvenilir araçları güvenilir olmayanlardan ayırmak ve kendi durumunuza uygun, sürdürülebilir bir erişim planı kurmaktır. Unutmayın: sansür aşma araçları da güvenlik ve gizlilik araçlarıdır; yanlış seçilmiş bir araç, sorunu çözmek yerine hesap bilgilerinizi veya cihazınızı riske atabilir.`,
            `This guide does not promise that you will defeat every block instantly. Its goal is to help you understand how the internet works, diagnose blocks, separate trustworthy tools from untrustworthy ones and build a sustainable access plan suited to your situation. Remember that circumvention tools are also security and privacy tools; a poorly chosen tool can put your accounts or device at risk instead of solving the problem.`
          ),
          table(
            ["Engel türü", "Kullanıcıya görünen belirti", "İlk denenecek çözüm"],
            ["Type of block", "Symptom the user sees", "First solution to try"],
            [
              ["DNS engeli veya zehirleme", "Alan adı çözümlenmiyor; başka bir ağda aynı site açılıyor", "Şifreli DNS veya güvenilir bir DNS çözümleyici"],
              ["IP adresi engeli", "Site IP ile de açılmıyor; bağlantı zaman aşımına uğruyor", "VPN, Tor veya farklı çıkış noktası"],
              ["SNI / DPI tabanlı engel", "Site bazen açılıyor, bazen bağlantı sıfırlanıyor", "Köprü, ECH destekli tarayıcı veya farklı protokol"],
              ["Bant daraltma", "Video ve indirme çok yavaş; site açılıyor", "VPN ile tünel veya farklı ağ"],
              ["Protokol veya port engeli", "Belirli uygulama çalışmıyor, diğerleri çalışıyor", "Alternatif port, köprü veya protokol"],
              ["Platform veya içerik kaldırma", "İçerik arama sonuçlarında yok veya silinmiş", "Arşiv, ayna site, resmî olmayan kopyayı doğrulama"]
            ],
            [
              ["DNS block or poisoning", "Domain does not resolve; the same site opens on another network", "Encrypted DNS or a trusted DNS resolver"],
              ["IP address block", "Site does not open even by IP; connection times out", "VPN, Tor or another exit point"],
              ["SNI / DPI-based block", "Site sometimes opens, sometimes the connection resets", "Bridge, ECH-capable browser or a different protocol"],
              ["Throttling", "Video and downloads are very slow while the site opens", "Tunnelling through a VPN or using another network"],
              ["Protocol or port block", "A specific application fails while others work", "Alternative port, bridge or protocol"],
              ["Platform or content removal", "Content is missing from search results or deleted", "Archive, mirror site, verifying an unofficial copy"]
            ]
          ),
          callout(
            "warn",
            "Yasal ve kişisel güvenlik sınırlarınızı bilin",
            "Know your legal and personal safety boundaries",
            "Ülkeden ülkeye kurallar değişir; bazı yerlerde belirli araçları kullanmak, paylaşmak veya dağıtmak yasal risk taşıyabilir. İş yerinizde veya okulunuzda ağ politikaları farklı olabilir. Kritik bir durumdaysanız önce güvenilir bir hukuk veya insan hakları kaynağından bilgi alın; teknik araç sizi koruyacak tek katman değildir.",
            "Rules vary by country; in some places using, sharing or distributing certain tools may carry legal risk. Network policies at work or school may also differ. If your situation is critical, consult a trusted legal or human rights resource first; technology is not the only layer that protects you."
          )
        ]
      ),
      section(
        "how-blocks-work",
        "network",
        "Engeller nasıl çalışır? DNS, IP, SNI ve DPI",
        "How blocks work: DNS, IP, SNI and DPI",
        [
          p(
            `Bir siteye girmek istediğinizde bilgisayarınız önce alan adını IP adresine çevirir, sonra o adrese şifreli veya şifresiz bir bağlantı kurar. Engeller bu zincirin herhangi bir halkasına uygulanabilir. DNS engelinde alan adı yanlış veya boş bir yanıt alır. IP engelinde adres yönlendirilmez veya paketler düşürülür. SNI ve DPI engellerinde ise bağlantı kurulurken gönderilen açık bilgiler incelenir; hedef alan adı veya protokol tanındığında bağlantı kesilir ya da yavaşlatılır.`,
            `When you visit a site, your computer first turns the domain name into an IP address and then opens an encrypted or unencrypted connection to that address. Blocks can be applied to any link in this chain. In a DNS block the domain receives a wrong or empty answer. In an IP block the address is unreachable or packets are dropped. In SNI and DPI blocks, plaintext information sent while establishing the connection is inspected; when the target domain or protocol is recognised, the connection is reset or throttled.`
          ),
          p(
            `Teşhis için önce aynı adresi farklı yollarla deneyin: sistem DNS'i, genel bir DNS çözümleyici, doğrudan IP ve HTTPS. Bu karşılaştırma size sorunun ad çözümlemede mi, yoksa bağlantı katmanında mı olduğunu gösterir. Ancak şunu unutmayın: bazı ağlarda tüm dış DNS sorguları zorla yerel çözümleyiciye yönlendirilir; bu durumda şifreli DNS bile çalışmayabilir ve VPN veya köprü gerekir.`,
            `For diagnosis, first try the same destination through different paths: the system DNS, a public DNS resolver, a direct IP and HTTPS. This comparison shows whether the problem is name resolution or the connection layer. Keep in mind that some networks force all external DNS queries to a local resolver; in that case even encrypted DNS may fail and a VPN or bridge is needed.`
          ),
          code(
            "Temel engel tanılama komutları",
            "Basic block diagnosis commands",
            `getent hosts example.com
dig +short example.com
dig @1.1.1.1 example.com
curl -I --max-time 10 https://example.com
curl -v --max-time 10 https://example.com 2>&1 | head -n 30
traceroute -n example.com
resolvectl status`,
            "İlk iki komut sisteminizin ad çözümlemesini, üçüncü komut genel bir DNS sunucusunu dener. curl çıktısı bağlantı kurulumunu ve sertifika aşamasını gösterir; traceroute paketlerin nerede durduğunu anlamaya yardımcı olur. resolvectl yalnızca systemd-resolved kullanan sistemlerde bulunur.",
            "The first two commands test your system's name resolution and the third tests a public DNS server. The curl output shows connection setup and the certificate stage; traceroute helps you see where packets stop. resolvectl exists only on systems using systemd-resolved."
          ),
          table(
            ["Gözlem", "Olası neden", "Nasıl doğrulanır?"],
            ["Observation", "Likely cause", "How to confirm"],
            [
              ["getent boş dönüyor, dig @1.1.1.1 yanıt veriyor", "Yerel DNS engeli veya yanlış DNS ayarı", "Şifreli DNS veya başka çözümleyici deneyin"],
              ["DNS çalışıyor, curl bağlantı zaman aşımı veriyor", "IP engeli veya yönlendirme sorunu", "Başka ağda ve VPN ile karşılaştırın"],
              ["TLS el sıkışması başlayıp bağlantı sıfırlanıyor", "SNI/DPI tabanlı engel", "Köprü, ECH veya farklı protokol deneyin"],
              ["Bağlantı kuruluyor ama çok yavaş", "Bant daraltma veya QoS", "Hız testini farklı saatlerde ve ağlarda tekrarlayın"],
              ["Yalnızca tek uygulama çalışmıyor", "Port veya protokol engeli", "Alternatif port ve taşıma protokolü deneyin"]
            ],
            [
              ["getent returns nothing while dig @1.1.1.1 answers", "Local DNS block or wrong DNS setting", "Try encrypted DNS or another resolver"],
              ["DNS works but curl times out", "IP block or routing problem", "Compare on another network and through a VPN"],
              ["TLS handshake starts and the connection resets", "SNI/DPI-based block", "Try a bridge, ECH or a different protocol"],
              ["Connection succeeds but is very slow", "Throttling or QoS", "Repeat speed tests at different times and networks"],
              ["Only one application fails", "Port or protocol block", "Try an alternative port and transport protocol"]
            ]
          ),
          callout(
            "info",
            "HTTPS her şeyi gizlemez",
            "HTTPS does not hide everything",
            "HTTPS içeriği şifreler ama bağlantının başında hedef alan adı SNI olarak açık gidebilir; ayrıca DNS sorguları da varsayılan olarak şifresizdir. Bu yüzden yalnızca HTTPS kullanmak sizi DNS veya SNI tabanlı engellerden korumaz. Şifreli DNS ve gerektiğinde tünelleme birlikte düşünülmelidir.",
            "HTTPS encrypts content, but the target domain may still travel in plaintext as SNI at connection setup, and DNS queries are unencrypted by default. Using HTTPS alone therefore does not protect you from DNS or SNI-based blocks. Encrypted DNS and tunnelling when needed must be considered together."
          )
        ]
      ),
      section(
        "preparation",
        "shield-check",
        "Hazırlık: tehdit modeli, yedek iletişim ve güvenli test",
        "Preparation: threat model, backup communication and safe testing",
        [
          p(
            `Bir araç indirmeden önce neyden korunmak istediğinizi ve kimin görebileceğini düşünün. Yalnızca merak ettiğiniz bir siteye erişmek mi istiyorsunuz, yoksa kimliğinizin görünmemesi mi gerekiyor? Bu iki hedef farklı araçlar gerektirir. İnternet servis sağlayıcınızın hangi siteleri ziyaret ettiğinizi görmesini engellemek istemek ile devletin veya işverenin kim olduğunuzu bilmesini engellemek istemek aynı şey değildir. Kendinize şu soruları sorun: Hangi bilgiyi koruyorum, olası gözlemci kim, yanlış bir şey olursa hesabım veya cihazım nasıl etkilenir?`,
            `Before downloading a tool, consider what you are protecting against and who might be watching. Do you only want to reach a site you are curious about, or must your identity stay hidden? Those goals require different tools. Preventing your internet provider from seeing which sites you visit is not the same as preventing a government or employer from knowing who you are. Ask yourself: what information am I protecting, who is the likely observer, and how would my account or device be affected if something went wrong?`
          ),
          p(
            `İkinci adım yedek iletişim kanalları kurmaktır. Tek bir uygulamaya veya tek bir bağlantıya bağımlı kalmayın. Aileniz veya ekibinizle kullanacağınız ikinci bir mesajlaşma yolu, önemli belgelerin çevrimdışı bir kopyası ve gerekirse çevrimdışı haritalar veya ansiklopediler hazırda bulunsun. Testleri ana hesabınızla değil, mümkünse ikincil bir hesapla ve önemsiz bir siteler listesiyle yapın; böylece yanlış yapılandırmanın etkisi sınırlı kalır.`,
            `The second step is to establish backup communication channels. Do not depend on a single application or a single connection. Keep a second messaging path for family or your team, an offline copy of important documents and, if needed, offline maps or encyclopedias ready. Run tests with a secondary account where possible and a list of unimportant sites rather than your main account, so a misconfiguration has limited impact.`
          ),
          checklist([
            ["Neyi korumak istediğimi ve olası gözlemciyi biliyorum", "I know what I am protecting and who the likely observer is"],
            ["Önemli hesaplarım için iki adımlı doğrulama ve yedek kodlarım var", "My important accounts use two-factor authentication and I have backup codes"],
            ["Ailem veya ekibimle yedek bir iletişim yöntemi belirledim", "I have agreed on a backup communication method with family or my team"],
            ["Araçları yalnızca resmî sitelerden veya doğrulanmış uygulama mağazalarından indireceğim", "I will download tools only from official sites or verified app stores"],
            ["Test için ikincil hesap ve önemsiz hedefler kullanıyorum", "I use a secondary account and low-risk targets for testing"],
            ["Çalıştığım yerdeki kuralları ve yerel yasal durumu kontrol ettim", "I have checked workplace rules and the local legal situation"]
          ]),
          callout(
            "tip",
            "Küçük, geri alınabilir adımlarla ilerleyin",
            "Proceed in small, reversible steps",
            "Aynı anda birden fazla ayar değiştirmeyin. Önce DNS ayarını deneyin, çalışmazsa eski haline döndürün. Sonra VPN veya köprü deneyin. Her adımda neyi değiştirdiğinizi ve nasıl geri alacağınızı not edin; böylece bir sorun çıktığında cihazınızı kilitli bırakmazsınız.",
            "Do not change multiple settings at once. Try the DNS setting first and restore it if it does not work. Then try a VPN or bridge. At every step note what you changed and how to undo it, so a problem does not leave your device locked down."
          )
        ]
      ),
      section(
        "dns-solutions",
        "server",
        "DNS engelleri ve şifreli DNS çözümleri",
        "DNS blocks and encrypted DNS solutions",
        [
          p(
            `DNS, alan adlarını IP adreslerine çeviren sistemdir. Varsayılan DNS sorguları çoğu ağda şifresiz gider; bu yüzden ağ sağlayıcısı hem hangi siteleri ziyaret ettiğinizi görebilir hem de yanıtları değiştirebilir. DNS-over-HTTPS (DoH) ve DNS-over-TLS (DoT), sorguları şifreleyerek bu gözlemi ve basit müdahaleyi zorlaştırır. Ancak şifreli DNS yalnızca ad çözümleme katmanını korur; sitenin IP adresi veya SNI bilgisi üzerinden engellendiği durumlarda tek başına yeterli olmaz.`,
            `DNS is the system that turns domain names into IP addresses. Default DNS queries travel unencrypted on most networks, so the network provider can both see which sites you visit and alter the answers. DNS-over-HTTPS (DoH) and DNS-over-TLS (DoT) encrypt queries, making that observation and simple tampering harder. Encrypted DNS protects only the name resolution layer, though; it is not enough on its own when a site is blocked by IP address or SNI information.`
          ),
          p(
            `Çözümleyici seçerken hız kadar gizlilik politikasına ve güvenilirliğe de bakın. Cloudflare, Quad9, Mullvad DNS ve AdGuard DNS gibi seçenekler DoH ve DoT sunar. Kurumsal ağlarda veya bazı ülkelerde DoT/DoH portları engellenebilir; bu durumda farklı bir sağlayıcı, farklı bir bağlantı noktası ya da VPN gerekir. Mümkünse DNS ayarını yalnızca kendi cihazınızda değiştirin ve değiştirdiğiniz yeri unutmayın.`,
            `When choosing a resolver, look at privacy policy and reliability as well as speed. Options such as Cloudflare, Quad9, Mullvad DNS and AdGuard DNS offer DoH and DoT. DoT/DoH ports may be blocked on corporate networks or in some countries; in that case you need a different provider, a different endpoint or a VPN. Where possible change DNS only on your own device and remember where you changed it.`
          ),
          code(
            "systemd-resolved ile şifreli DNS",
            "Encrypted DNS with systemd-resolved",
            `sudo mkdir -p /etc/systemd/resolved.conf.d
sudo tee /etc/systemd/resolved.conf.d/dns.conf >/dev/null <<'EOF'
[Resolve]
DNS=1.1.1.1#cloudflare-dns.com 9.9.9.9#dns.quad9.net
FallbackDNS=94.140.14.14#dns.adguard-dns.com
DNSOverTLS=yes
DNSSEC=allow-downgrade
Cache=yes
EOF
sudo systemctl restart systemd-resolved
resolvectl status
resolvectl query example.com`,
            "Bu ayar DNS-over-TLS kullanır; sunucu adı sertifika doğrulaması için gereklidir. Bazı ağlarda 853 portu kapalı olabilir; resolvectl status çıktısında bağlantı durumunu ve kullanılan sunucuyu kontrol edin. Ayarları geri almak için oluşturduğunuz dosyayı silip servisi yeniden başlatın.",
            "This setting uses DNS-over-TLS; the server name is needed for certificate validation. Port 853 may be blocked on some networks; check the connection status and active server in resolvectl status. To revert, remove the file you created and restart the service."
          ),
          code(
            "Tarayıcıda ve komutta şifreli DNS",
            "Encrypted DNS in the browser and on the command line",
            `curl --doh-url https://cloudflare-dns.com/dns-query https://example.com -I
curl --doh-url https://dns.quad9.net/dns-query https://example.com -I
dig +short example.com @1.1.1.1
dig +tls +short example.com @one.one.one.one`,
            "Modern tarayıcılarda güvenli DNS ayarı da bulunur; ancak tarayıcı ayarı yalnızca o tarayıcıyı kapsar. Sistem genelinde DNS değiştirmek diğer uygulamaları da etkiler. dig +tls komutu DoT desteği olan bir dig sürümü gerektirir.",
            "Modern browsers also have a secure DNS setting, but a browser setting covers only that browser. Changing DNS system-wide affects other applications too. The dig +tls command requires a dig build with DoT support."
          ),
          table(
            ["Çözümleyici", "DoH / DoT", "Not"],
            ["Resolver", "DoH / DoT", "Note"],
            [
              ["Cloudflare 1.1.1.1", "Evet / Evet", "Hızlı; günlükleri kısa süre tuttuğunu belirtir"],
              ["Quad9 9.9.9.9", "Evet / Evet", "Zararlı alan adlarını engellemeye odaklanır"],
              ["Mullvad DNS", "Evet / Evet", "Gizlilik odaklı; bazı ağlarda ek engel olabilir"],
              ["AdGuard DNS", "Evet / Evet", "Reklam ve izleyici engelleme seçenekleri sunar"],
              ["Yerel ISS DNS", "Genellikle hayır", "Hızlı olabilir ama müdahaleye ve gözleme açıktır"]
            ],
            [
              ["Cloudflare 1.1.1.1", "Yes / Yes", "Fast; states it keeps logs only briefly"],
              ["Quad9 9.9.9.9", "Yes / Yes", "Focused on blocking malicious domains"],
              ["Mullvad DNS", "Yes / Yes", "Privacy-focused; may be blocked on some networks"],
              ["AdGuard DNS", "Yes / Yes", "Offers ad and tracker blocking options"],
              ["Local ISP DNS", "Usually no", "Can be fast but open to tampering and observation"]
            ]
          ),
          callout(
            "warn",
            "Şifreli DNS tek başına sansür çözümü değildir",
            "Encrypted DNS alone is not a censorship solution",
            "DNS ayarını değiştirdikten sonra site hâlâ açılmıyorsa sorun büyük olasılıkla IP veya SNI katmanındadır. Bu durumda VPN, Tor köprüsü veya farklı bir tünelleme yöntemi gerekir. Ayrıca kurumsal cihazlarda DNS değişikliği yönetim politikasına aykırı olabilir.",
            "If a site still does not open after changing DNS, the problem is most likely at the IP or SNI layer. In that case a VPN, Tor bridge or another tunnelling method is required. On managed devices, changing DNS may also violate administrative policy."
          )
        ]
      )
      ,
      section(
        "vpn",
        "lock",
        "VPN: güvenilir tünel seçimi ve kurulum",
        "VPN: choosing a trustworthy tunnel and setting it up",
        [
          p(
            `VPN, cihazınızdan çıkan trafiği şifreli bir tünelden başka bir sunucuya taşır. Bu sayede yerel ağınız veya internet servis sağlayıcınız hedef sitenin adresini görmez; yalnızca VPN sunucusuyla kurduğunuz şifreli bağlantıyı görür. VPN, IP ve SNI tabanlı birçok engeli aşar ve genel gizliliği artırır. Ancak VPN sizi görünmez yapmaz: trafiğin çıktığı sunucu sizi ve hedefi görebilir, VPN sağlayıcısı günlük tutabilir ve VPN trafiği de engellenebilir.`,
            `A VPN carries traffic leaving your device through an encrypted tunnel to another server. Your local network or internet provider therefore does not see the destination site; it only sees the encrypted connection to the VPN server. A VPN bypasses many IP and SNI-based blocks and improves general privacy. It does not make you invisible, however: the server where traffic exits can see you and the destination, the VPN provider may keep logs and VPN traffic itself can be blocked.`
          ),
          p(
            `Ücretsiz VPN uygulamalarının önemli bir kısmı gelirini reklam, veri toplama veya üçüncü taraflara satıştan sağlar. Bu nedenle güvenilirliği ve gizlilik politikasını doğrulayamadığınız bir VPN'i yalnızca "engel aşmak" için kurmak risklidir. Mümkünse ücretli ve denetlenmiş bir sağlayıcı, kendi kendinize kurduğunuz WireGuard sunucusu veya kurumsal olarak güvendiğiniz bir hizmeti tercih edin. VPN uygulaması istediği izinleri de okuyun; gereksiz konum, kişi veya dosya erişimi isteyen uygulamalardan uzak durun.`,
            `A significant share of free VPN apps earn money from ads, data collection or selling information to third parties. Installing a VPN whose trustworthiness and privacy policy you cannot verify just to bypass a block is risky. Prefer a paid, audited provider, a WireGuard server you run yourself, or a service you trust as an organisation where possible. Also read the permissions a VPN app requests; avoid apps demanding unnecessary location, contacts or file access.`
          ),
          table(
            ["Seçenek", "Avantajı", "Dikkat edilecek nokta"],
            ["Option", "Advantage", "What to watch"],
            [
              ["Kendi WireGuard sunucunuz", "Trafik sizin kontrolünüzde; günlük tutulmaz", "Sunucu kurulumu ve güncelleme sizde"],
              ["Ücretli güvenilir VPN", "Kolay kurulum, birden fazla cihaz", "Gizlilik politikası, merkez ve sahiplik yapısı"],
              ["Ücretsiz VPN", "Hızlı erişim", "Veri toplama, reklam, sınırlı hız ve güvenilmezlik"],
              ["Kurumsal VPN", "İş kurallarına uygun olabilir", "Kurum trafiğinizi görebilir; kişisel kullanım sınırlı"]
            ],
            [
              ["Your own WireGuard server", "Traffic stays under your control; no logs", "You handle server setup and updates"],
              ["Paid trustworthy VPN", "Easy setup on multiple devices", "Privacy policy, jurisdiction and ownership"],
              ["Free VPN", "Quick access", "Data collection, ads, limited speed and trust issues"],
              ["Corporate VPN", "May comply with workplace rules", "The organisation can see your traffic; personal use is limited"]
            ]
          ),
          code(
            "WireGuard istemci yapılandırması",
            "WireGuard client configuration",
            `[Interface]
PrivateKey = <CLIENT_PRIVATE_KEY>
Address = 10.8.0.2/32
DNS = 10.8.0.1

[Peer]
PublicKey = <SERVER_PUBLIC_KEY>
Endpoint = vpn.example.org:51820
AllowedIPs = 0.0.0.0/0, ::/0
PersistentKeepalive = 25`,
            "Köşeli parantez içindeki değerleri sunucu yapılandırmanızdaki gerçek anahtarlar ve adresle değiştirin. AllowedIPs satırındaki 0.0.0.0/0 ve ::/0 tüm trafiği tünele yönlendirir; yalnızca belirli ağları tünellemek istiyorsanız bu satırı daraltın. Yapılandırma dosyası özel anahtar içerdiği için yalnızca sahibi okuyabilmelidir.",
            "Replace the values in angle brackets with the real keys and addresses from your server configuration. The 0.0.0.0/0 and ::/0 entries in AllowedIPs route all traffic through the tunnel; narrow this line if you only want specific networks tunnelled. Because the configuration contains a private key, only its owner should be able to read it."
          ),
          code(
            "WireGuard'ı bağlama ve güvenlik kontrolü",
            "Bringing up WireGuard and checking security",
            `sudo install -m 600 wg0.conf /etc/wireguard/wg0.conf
sudo wg-quick up wg0
sudo systemctl enable --now wg-quick@wg0
sudo wg show
ip route
curl -s --max-time 10 https://www.cloudflare.com/cdn-cgi/trace`,
            "wg show tünelin el sıkışmasını ve son veri alışverişini gösterir. cloudflare.com/cdn-cgi/trace yanıtındaki ip satırı VPN çıkış adresinizi doğrulamaya yardımcı olur. Tüneli kapatmak için sudo wg-quick down wg0 komutunu kullanın.",
            "wg show displays the tunnel handshake and last data exchange. The ip line in the cloudflare.com/cdn-cgi/trace response helps confirm your VPN exit address. Use sudo wg-quick down wg0 to bring the tunnel down."
          ),
          callout(
            "warn",
            "VPN engellenirse ne yapmalı?",
            "What if the VPN itself is blocked?",
            "Bazı ağlar WireGuard veya OpenVPN portlarını, hatta VPN sunucularının IP aralıklarını engeller. Bu durumda farklı bir port, farklı bir taşıma protokolü, Tor köprüsü veya genel trafiğinizle karışan bir tünel çözümü gerekir. Ayrıca VPN'i açık bırakıp tüm hesaplarınızda oturum açmak, hesap güvenliğiniz için ek risk oluşturabilir; kritik işlemlerde iki adımlı doğrulamayı açık tutun.",
            "Some networks block WireGuard or OpenVPN ports, or even VPN server IP ranges. In that case you need a different port, a different transport protocol, a Tor bridge or a tunnel that blends with ordinary traffic. Also leaving a VPN on while signing in to all your accounts can add risk to account security; keep two-factor authentication enabled for sensitive actions."
          )
        ]
      ),
      section(
        "tor-bridges",
        "layers",
        "Tor, köprüler ve sansür aşma araçları",
        "Tor, bridges and circumvention tools",
        [
          p(
            `Tor, trafiğinizi üç farklı gönüllü sunucudan geçirerek kaynağınızı ve hedefinizi birbirinden ayıran bir anonimlik ağıdır. Tor Browser bu ağı kullanmak için hazırlanmış, parmak izini azaltmaya çalışan bir tarayıcıdır. Normal Tor bağlantıları bazı ülkelerde engellendiğinde köprüler devreye girer: köprüler, Tor ağına giriş noktalarıdır ve herkese açık Tor sunucuları gibi listelenmedikleri için engellenmeleri daha zordur. obfs4, Snowflake, meek ve WebTunnel gibi aktarım türleri trafiği farklı biçimlerde gizler.`,
            `Tor is an anonymity network that routes your traffic through three different volunteer relays, separating its origin from its destination. Tor Browser is a browser built to use this network while trying to reduce fingerprinting. When ordinary Tor connections are blocked in some countries, bridges step in: bridges are entry points into the Tor network that are not listed like public Tor relays, making them harder to block. Transports such as obfs4, Snowflake, meek and WebTunnel disguise traffic in different ways.`
          ),
          p(
            `Tor Browser'ı yalnızca resmî torproject.org adresinden veya mobil mağazalardaki resmî yayıncı hesabından indirin. Bağlantı ayarlarında "Sansürlü" veya "Köprü kullan" seçeneğini açıp yerleşik köprü türlerinden birini deneyebilirsiniz. Köprü çalışmazsa köprü talebi alabilir veya topluluk tarafından paylaşılan köprü adreslerini kullanabilirsiniz. Tor genellikle VPN'den yavaştır ve bazı siteler Tor çıkışlarını engelleyebilir; bu normaldir. Anonimlik istiyorsanız Tor penceresini küçültmeyin, tarayıcı parmak izini değiştirecek eklentiler kurmayın ve aynı oturumda kişisel hesaplarınızla giriş yapmayın.`,
            `Download Tor Browser only from the official torproject.org site or the official publisher account in mobile stores. In the connection settings, enable the censored or bridge option and try one of the built-in bridge types. If a bridge fails, you can request bridges or use community-shared bridge addresses. Tor is usually slower than a VPN and some sites block Tor exits; that is normal. If you need anonymity, do not resize the Tor window, do not install extensions that change the browser fingerprint and do not sign in with personal accounts in the same session.`
          ),
          code(
            "Tor servisini ve bağlantıyı doğrulama",
            "Checking the Tor service and connection",
            `sudo systemctl status tor
sudo systemctl enable --now tor
curl --socks5-hostname 127.0.0.1:9050 --max-time 20 https://check.torproject.org/api/ip
ss -ltnp | grep 9050`,
            "Bu komutlar Tor arka plan servisini ve yerel SOCKS bağlantı noktasını doğrular. Masaüstünde Tor Browser kullanıyorsanız ayrıca tor servisini kurmanız gerekmez; tarayıcı kendi bağlantısını kurar. Mobilde Orbot uygulaması Tor'u diğer uygulamalarla paylaşmayı sağlar.",
            "These commands verify the Tor background service and local SOCKS port. If you use Tor Browser on the desktop you do not need a separate tor service; the browser establishes its own connection. On mobile, Orbot lets you share Tor with other apps."
          ),
          code(
            "Köprü satırı biçimi",
            "Bridge line format",
            `obfs4 <IP_ADDRESS>:<PORT> <FINGERPRINT> cert=<CERTIFICATE> iat-mode=0
snowflake <FINGERPRINT> url=https://snowflake-broker.torproject.net/ front=cdn.snowflake.torproject.net`,
            "Bu satırlar birer şablondur; gerçek köprü bilgilerini Tor Browser'ın köprü ayarlarından veya bridges.torproject.org adresinden alın. Köprü satırını doğrudan paylaşmayın; kişisel köprüleriniz zamanla geçersiz olabilir ve yenilenmeleri gerekir.",
            "These lines are templates; obtain real bridge details from Tor Browser's bridge settings or bridges.torproject.org. Do not share your bridge lines openly; personal bridges may expire over time and need refreshing."
          ),
          table(
            ["Köprü türü", "Nasıl görünür?", "Ne zaman dene?"],
            ["Bridge type", "How does it look?", "When to try it"],
            [
              ["obfs4", "Rastgele görünen şifreli trafik", "Genel Tor engellerinde ilk seçenek"],
              ["Snowflake", "WebRTC benzeri geçici bağlantılar", "obfs4 engellendiğinde veya yeni köprü bulunamadığında"],
              ["meek", "CDN üzerinden HTTPS trafiği", "Ağ yalnızca birkaç büyük siteye izin veriyorsa"],
              ["WebTunnel", "Normal HTTPS web sitesi trafiği", "Derin paket incelemesi güçlüyse"]
            ],
            [
              ["obfs4", "Random-looking encrypted traffic", "First choice for general Tor blocks"],
              ["Snowflake", "Temporary WebRTC-like connections", "When obfs4 is blocked or no new bridges are available"],
              ["meek", "HTTPS traffic through a CDN", "When the network allows only a few major sites"],
              ["WebTunnel", "Ordinary HTTPS website traffic", "When deep packet inspection is strong"]
            ]
          ),
          callout(
            "tip",
            "Tor güvenliği köprüyle değil, kullanım alışkanlığıyla da ilgilidir",
            "Tor safety is also about habits, not only bridges",
            "Tor ağı bağlantıyı gizler ama siz kendi kimliğinizi yazarsanız kimse sizi koruyamaz. Anonim bir oturumda gerçek adınızla e-posta göndermeyin, telefon numaranızı vermeyin ve aynı hesabı Tor dışında da kullanmayın. Yalnızca sansürü aşmak ve normal sitelerde gezinmek istiyorsanız Tor'un yavaşlığına katlanmak zorunda değilsiniz; güvenilir bir VPN daha rahat olabilir.",
            "The Tor network hides the connection, but if you type your own identity nobody can protect you. Do not send email under your real name in an anonymous session, do not give your phone number and do not use the same account outside Tor. If you only want to bypass censorship and browse ordinary sites, you do not have to tolerate Tor's slowness; a trustworthy VPN may be more comfortable."
          )
        ]
      ),
      section(
        "circumvention-tools",
        "zap",
        "Psiphon, Lantern, Outline ve diğer araçlar",
        "Psiphon, Lantern, Outline and other tools",
        [
          p(
            `Tor ve VPN dışında, belirli engelleri aşmak için tasarlanmış araçlar da vardır. Psiphon, trafiği farklı protokoller ve sunucular üzerinden taşıyarak çalışır; yönetilen bir ağ olduğu için ücretsiz sürümünde hız ve veri sınırı bulunur. Lantern, benzer şekilde ağ üzerinden erişim sağlar ve bazı ülkelerde ek özellikler sunar. Outline, Jigsaw tarafından geliştirilen ve kendi sunucunuza bağlanan bir istemcidir; sunucu erişim anahtarını güvenilir birinden almanız gerekir. Snowflake ise tarayıcıdan veya uygulamadan Tor köprüsü olarak kullanılabilir.`,
            `Besides Tor and VPNs, some tools are designed specifically to get around particular blocks. Psiphon carries traffic through different protocols and servers; because it is a managed network, its free tier has speed and data limits. Lantern similarly provides access through its network and offers extra features in some countries. Outline is a client developed by Jigsaw that connects to a server you control; you need a server access key from someone you trust. Snowflake can be used from a browser or app as a Tor bridge.`
          ),
          p(
            `Bu araçların hiçbiri sihirli değildir ve hepsi sizin trafiğinizi bir sunucudan geçirir; dolayısıyla sağlayıcının güvenilirliği en az teknik özellikler kadar önemlidir. Uygulamayı yalnızca resmî web sitesinden, Google Play'de doğrulanmış geliştirici hesabından veya F-Droid'den indirin. Kaynağı belirsiz APK dosyaları, sahte "VPN" uygulamaları ve ücretsiz sınırsız vaat eden servisler cihazınız için ciddi risk taşır.`,
            `None of these tools is magic, and all of them carry your traffic through a server; the provider's trustworthiness therefore matters as much as the technical features. Download the app only from its official website, a verified developer account on Google Play or F-Droid. APK files of unknown origin, fake VPN apps and services promising unlimited free access pose serious risks to your device.`
          ),
          table(
            ["Araç", "Model", "Uygun kullanım"],
            ["Tool", "Model", "Suitable use"],
            [
              ["Psiphon", "Yönetilen ağ, çoklu protokol", "Hızlı deneme ve mobil erişim; ücretsiz sürüm sınırlı"],
              ["Lantern", "Yönetilen ağ", "Bölgesel engellerde pratik erişim; hesap ve gizlilik politikasına dikkat"],
              ["Outline", "Kendi sunucunuz veya güvenilir sağlayıcı", "Kurumsal veya kişisel özel tünel; anahtar paylaşımı güvenli olmalı"],
              ["Snowflake", "Tarayıcı eklentisi veya uygulama", "Tor köprüsü olarak gönüllü bağlantı; yavaş olabilir"],
              ["Signal proxy", "Sunucu üzerinden mesajlaşma köprüsü", "Signal engellendiğinde mesajlaşmaya devam etmek"]
            ],
            [
              ["Psiphon", "Managed network, multiple protocols", "Quick trials and mobile access; free tier is limited"],
              ["Lantern", "Managed network", "Practical access under regional blocks; review account and privacy policy"],
              ["Outline", "Your own server or a trusted provider", "Private organisational or personal tunnel; key sharing must be secure"],
              ["Snowflake", "Browser extension or app", "Volunteer connection as a Tor bridge; may be slow"],
              ["Signal proxy", "Messaging bridge through a server", "Keep messaging when Signal is blocked"]
            ]
          ),
          callout(
            "info",
            "Araç seçimi tehdit modelinize bağlıdır",
            "Tool choice depends on your threat model",
            "Yalnızca bir haber sitesini okumak istiyorsanız basit bir VPN veya Psiphon yeterli olabilir. Kimliğinizi gizlemeniz gerekiyorsa Tor ve dikkatli kullanım alışkanlıkları gerekir. Kurumsal verileri koruyorsanız kendi yönettiğiniz WireGuard veya Outline sunucusu daha uygun olabilir. Tek bir araca bağlı kalmayın; birincil çözüm engellendiğinde çalışacak ikinci bir yönteminiz olsun.",
            "If you only want to read a news site, a simple VPN or Psiphon may be enough. If you need to hide your identity, Tor and careful usage habits are required. If you are protecting organisational data, a WireGuard or Outline server you manage yourself may be more suitable. Do not depend on one tool; keep a second method that works when your primary solution is blocked."
          )
        ]
      ),
      section(
        "messaging-and-apps",
        "message-square",
        "Güvenli mesajlaşma, sosyal medya ve uygulama erişimi",
        "Secure messaging, social media and app access",
        [
          p(
            `Engeller yalnızca web sitelerini değil, mesajlaşma uygulamalarını, sosyal medyayı ve uygulama mağazalarını da etkileyebilir. Mesajlaşmada Signal gibi uçtan uca şifreleme kullanan ve kaynak kodu denetlenebilen uygulamaları tercih edin. Signal engellenirse resmî olarak sunulan proxy ayarını veya güvenilir bir Signal proxy sunucusunu kullanabilirsiniz; üçüncü taraf "modlu" sürümler ise güvenilir değildir ve cihazınıza zararlı yazılım bulaştırabilir.`,
            `Blocks can affect not only websites but messaging apps, social media and app stores. For messaging, prefer apps with end-to-end encryption and auditable source code such as Signal. If Signal is blocked you can use its officially provided proxy setting or a trusted Signal proxy server; third-party modified builds are not trustworthy and can infect your device.`
          ),
          p(
            `Sosyal medya engellendiğinde resmî mobil uygulamalar bazen web arayüzünden farklı çalışabilir; ancak hesabınızın güvenliğini korumak için her zaman resmî uygulamayı veya resmî web sitesini kullanın. Alternatif ön yüzler ve aynalar içeriğe erişim sağlayabilir ama sizi taklit eden kimlik avı sitelerine karşı dikkatli olun. Uygulama mağazası yoksa F-Droid gibi açık kaynak depoları kullanın, APK dosyalarını yalnızca geliştiricinin resmî sürüm imzasıyla doğrulayın ve bilinmeyen kaynaklardan uygulama yüklemeyin.`,
            `When social media is blocked, official mobile apps sometimes behave differently from the web interface; always use the official app or website to protect your account security. Alternative front-ends and mirrors may provide access, but watch out for phishing sites impersonating them. If the app store is unavailable, use open-source repositories such as F-Droid, verify APK files against the developer's official release signature and avoid installing apps from unknown sources.`
          ),
          code(
            "İndirilen dosyanın bütünlüğünü doğrulama",
            "Verifying the integrity of a downloaded file",
            `sha256sum application.apk
sha256sum -c application.apk.sha256
gpg --verify application.apk.asc application.apk`,
            "Geliştirici resmî bir SHA-256 özeti veya GPG imzası yayınlıyorsa indirdiğiniz dosyanın özetini karşılaştırın. Yalnızca aynı siteden indirilen bir özet dosyası tek başına yeterli değildir; özeti veya imzayı tercihen ayrı, güvenilir bir kanaldan doğrulayın. Eşleşmeyen dosyayı kurmayın.",
            "If the developer publishes an official SHA-256 digest or GPG signature, compare the hash of the file you downloaded. A digest downloaded from the same site is not sufficient on its own; verify the digest or signature through a separate trusted channel where possible. Do not install a file that does not match."
          ),
          callout(
            "warn",
            "Modlu uygulamalar ve sahte VPN'ler",
            "Modded apps and fake VPNs",
            `Sosyal medya veya mesajlaşma uygulamalarının "sansürsüz" veya "reklamsız" modlu sürümleri genellikle imzasız ve denetimsizdir. Bu dosyalar hesap bilgilerinizi çalabilir, arka planda reklam ağı çalıştırabilir veya cihazınızı ele geçirebilir. Aynı şekilde rastgele bir VPN uygulaması tüm trafiğinizi okuyabilir. Resmî kaynaklar ve açık kaynak doğrulaması olmadan bu tür yazılımları kurmayın.`,
            `Modified "unblocked" or "ad-free" versions of social media and messaging apps are usually unsigned and unaudited. They can steal account credentials, run ad networks in the background or compromise your device. A random VPN app can likewise read all your traffic. Do not install such software without official sources and open-source verification.`
          )
        ]
      ),
      section(
        "offline-access",
        "book-open",
        "Çevrimdışı ve düşük bağlantılı erişim: Kiwix, arşivler, aynalar",
        "Offline and low-connectivity access: Kiwix, archives and mirrors",
        [
          p(
            `Bağlantı tamamen kesildiğinde veya çok yavaşladığında ihtiyaç duyabileceğiniz bilgileri önceden çevrimdışına almak en güçlü çözümlerden biridir. Kiwix, Vikipedi, Wiktionary, tıbbi kaynaklar ve birçok eğitim içeriğini ZIM dosyası olarak çevrimdışı okumanızı sağlar. Önemli belgelerinizi, reçete ve iletişim bilgilerinizi şifreli bir diskte veya güvenli bir yedekte tutun. Harita, sağlık ve temel başvuru içerikleri için çevrimdışı kopyalar bulundurun.`,
            `When connectivity disappears or becomes very slow, keeping information you may need offline in advance is one of the strongest solutions. Kiwix lets you read Wikipedia, Wiktionary, medical references and much educational content offline as ZIM files. Keep important documents, prescriptions and contact information on an encrypted disk or in a secure backup. Store offline copies of maps, health information and basic references.`
          ),
          p(
            `Çevrimdışı kaynakları güncellemek için fırsat bulduğunuzda güvenilir bağlantılar kullanın; eski bir arşiv yanıltıcı olabilir. Kiwix dosyaları büyüktür, bu yüzden yalnızca ihtiyaç duyduğunuz konuları indirin. Kurumsal veya topluluk ağlarında içerik aynalama (mirroring) yöntemleri de kullanılabilir; ancak indirdiğiniz arşivin imzasını veya özetini doğrulamadan çalıştırmayın.`,
            `Use trustworthy connections when you get a chance to update offline material; an old archive can be misleading. Kiwix files are large, so download only the topics you need. Content mirroring methods are also useful on organisational or community networks, but do not run an archive without verifying its signature or checksum.`
          ),
          code(
            "Kiwix arşivini yerelde sunma",
            "Serving a Kiwix archive locally",
            `ls -lh *.zim
kiwix-serve --port=8080 wikipedia_tr_all_maxi.zim
curl -I http://127.0.0.1:8080/`,
            "Kiwix ZIM dosyalarını library.kiwix.org adresinden indirebilirsiniz. kiwix-serve yalnızca yerel ağda kullanılacaksa --port değerini güvenlik duvarıyla sınırlayın; herkese açık bir sunucuda kimlik doğrulama olmadan yayınlamayın.",
            "You can download Kiwix ZIM files from library.kiwix.org. If kiwix-serve is only for a local network, restrict the port with a firewall; do not expose it on a public server without authentication."
          ),
          callout(
            "tip",
            "Acil durum iletişim planı hazırlayın",
            "Prepare an emergency communication plan",
            "Aile üyelerinizle internet kesildiğinde hangi yolları deneyeceğinizi, hangi buluşma noktasını kullanacağınızı ve hangi güvenilir kişiye haber bırakacağınızı önceden konuşun. SMS, telefon ve yüz yüze iletişim de birer kanaldır; planınız yalnızca internete bağlı olmasın.",
            "Agree in advance with family members which channels you will try during an outage, which meeting point you will use and which trusted person you will leave a message with. SMS, phone calls and face-to-face contact are channels too; do not let your plan depend only on the internet."
          )
        ]
      )
      ,
      section(
        "daily-practice",
        "lock",
        "Günlük güvenli kullanım ve OPSEC temelleri",
        "Everyday safe use and OPSEC basics",
        [
          p(
            `Sansür aşma araçları sizi yalnızca ağ katmanında korur; günlük alışkanlıklarınız bu korumayı güçlendirir veya boşa çıkarır. Anonimlik veya gizlilik önemliyse aynı cihazda hem kişisel hem de anonim hesapları karıştırmamak, tarayıcı parmak izini değiştirmemek ve oturumlar arasında çerezleri temiz tutmak gerekir. Bir VPN veya Tor kullanıyor olsanız bile gerçek adınızla giriş yaptığınız bir hesap, o oturumun kimliğini ortaya koyar.`,
            `Circumvention tools protect you only at the network layer; your daily habits strengthen or defeat that protection. If anonymity or privacy matters, avoid mixing personal and anonymous accounts on the same device, do not alter your browser fingerprint and keep cookies clean between sessions. Even when using a VPN or Tor, an account you sign in to under your real name reveals the identity of that session.`
          ),
          p(
            `Cihazınızı ve uygulamalarınızı güncel tutun. İşletim sistemi, tarayıcı ve VPN/Tor istemcisi güncellemeleri güvenlik açıklarını kapatır. Uygulama izinlerini gözden geçirin: bir VPN uygulamasının kişilerinize, mikrofonunuza veya konumunuza ihtiyacı yoktur. Paylaştığınız ekran görüntülerinde adres, telefon, konum veya kullanıcı adı gibi meta veriler olabileceğini unutmayın. Hassas işler için ayrı bir tarayıcı profili veya ayrı bir cihaz kullanmak çoğu zaman tek bir araçtan daha etkilidir.`,
            `Keep your device and applications up to date. Operating system, browser and VPN/Tor client updates close security gaps. Review app permissions: a VPN app does not need your contacts, microphone or location. Remember that screenshots and files you share may contain metadata such as addresses, phone numbers, locations or usernames. For sensitive work, using a separate browser profile or a separate device is often more effective than any single tool.`
          ),
          checklist([
            ["Önemli hesaplarımda güçlü ve tekil parolalar ile iki adımlı doğrulama kullanıyorum", "I use strong unique passwords and two-factor authentication on important accounts"],
            ["Anonim oturumlarda kişisel hesaplarımla giriş yapmıyorum", "I do not sign in with personal accounts in anonymous sessions"],
            ["Tarayıcı ve işletim sistemi güncellemelerini düzenli yapıyorum", "I install browser and operating system updates regularly"],
            ["İndirdiğim araçların kaynağını ve izinlerini kontrol ediyorum", "I check the source and permissions of tools I download"],
            ["Hassas belgeleri şifreli bir diskte veya güvenli yedekte tutuyorum", "I keep sensitive documents on an encrypted disk or secure backup"],
            ["Paylaşmadan önce fotoğraf ve dosya meta verilerini temizliyorum", "I remove photo and file metadata before sharing"],
            ["Acil durumda kullanacağım yedek bağlantı ve kişileri biliyorum", "I know my backup connection and emergency contacts"]
          ]),
          callout(
            "warn",
            "Yanlış güven daha büyük risk yaratır",
            "False confidence creates greater risk",
            "Bir araç sizi tamamen koruyor sanıp dikkatsiz davranmak, hiç araç kullanmamaktan daha riskli olabilir. VPN sağlayıcınız günlük tutuyor olabilir, Tor çıkışı kötü niyetli olabilir veya cihazınızda casus yazılım bulunabilir. Güvenlik katmanlarını birleştirin ve her aracın sınırlarını bilin.",
            "Assuming a tool protects you completely and acting carelessly can be more risky than using no tool at all. Your VPN provider may keep logs, a Tor exit may be malicious or your device may contain spyware. Combine security layers and understand each tool's limits."
          )
        ]
      ),
      section(
        "testing-troubleshooting",
        "activity",
        "Engelleri test etme ve sorun giderme",
        "Testing blocks and troubleshooting",
        [
          p(
            `Bir çözümün gerçekten çalışıp çalışmadığını anlamak için yalnızca "site açıldı" demek yeterli değildir; DNS sızıntısı, yanlış çıkış IP'si veya yalnızca tek sitenin çalışması gibi durumlar olabilir. Testlerinizi farklı ağlarda, farklı saatlerde ve mümkünse farklı cihazlarda tekrarlayın. Test sonuçlarını not edin; böylece hangi ayarın işe yaradığını ve hangisinin sorunu daha da kötüleştirdiğini görürsünüz.`,
            `To know whether a solution really works, "the site opened" is not enough; there can be DNS leaks, a wrong exit IP or only one site working. Repeat your tests on different networks, at different times and ideally on different devices. Note the results so you can see which setting worked and which made the problem worse.`
          ),
          code(
            "Bağlantı, DNS ve çıkış adresi testleri",
            "Connection, DNS and exit address tests",
            `curl -s --max-time 15 https://www.cloudflare.com/cdn-cgi/trace
resolvectl query example.com
curl --doh-url https://cloudflare-dns.com/dns-query -I --max-time 15 https://example.com
curl --socks5-hostname 127.0.0.1:9050 -s --max-time 25 https://check.torproject.org/api/ip
curl -s --max-time 15 https://api.myip.com
dig +short TXT o-o.myaddr.l.google.com @ns1.google.com`,
            "İlk komut bağlantınızın çıkışını ve TLS durumunu, ikinci komut sistem DNS'ini, üçüncü komut DoH erişimini gösterir. Dördüncü komut Tor üzerinden çıkışı doğrular; beşinci ve altıncı komut açık IP adresinizi görmenize yardımcı olur. VPN açıkken bu adreslerin sağlayıcınızın çıkışına ait olması gerekir.",
            "The first command shows your connection exit and TLS status, the second tests system DNS and the third checks DoH access. The fourth verifies the exit through Tor; the fifth and sixth help you see your public IP address. While a VPN is connected these addresses should belong to your provider's exit."
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["VPN bağlandı ama site yine açılmıyor", "DNS sızıntısı veya yalnızca tarayıcı önbelleği", "DNS'yi tünel içindeki sunucuya yönlendir, önbelleği ve oturumu temizle"],
              ["Tor bağlanmıyor", "Köprü gerekli veya saat dilimi hatalı", "Köprü seç, sistem saatini doğrula, yeni köprü talep et"],
              ["Site yavaş ama açılıyor", "Bant daraltma veya VPN mesafesi", "Yakın bir sunucu dene, başka bir araçla karşılaştır"],
              ["Mobil veri çalışıyor, Wi-Fi çalışmıyor", "Ağın DNS veya port engeli", "Wi-Fi'de şifreli DNS veya VPN dene, mobil hotspot kullan"],
              ["Yalnızca bir uygulama bağlanmıyor", "Uygulama proxy ayarı veya port engeli", "Proxy ayarını kontrol et, alternatif port dene"],
              ["Bağlantı sık kopuyor", "DPI veya engelleyici yeniden bağlantıyı kesiyor", "Köprü türünü değiştir, paket kaybını incele"]
            ],
            [
              ["VPN connects but the site still fails", "DNS leak or browser cache", "Point DNS to the tunnel server, clear cache and session"],
              ["Tor will not connect", "Bridge required or wrong clock", "Select a bridge, check system time, request new bridges"],
              ["Site is slow but opens", "Throttling or VPN distance", "Try a closer server and compare with another tool"],
              ["Mobile data works but Wi-Fi does not", "Network DNS or port block", "Try encrypted DNS or a VPN on Wi-Fi, use mobile hotspot"],
              ["Only one application fails", "App proxy setting or port block", "Check the proxy setting and try an alternative port"],
              ["Connection keeps dropping", "DPI or blocker resetting connections", "Change bridge type and inspect packet loss"]
            ]
          ),
          callout(
            "tip",
            "Küçük testlerle başlayın",
            "Start with small tests",
            "Önemli bir işinizi yeni bir araca emanet etmeden önce habersiz bir test sitesinde veya ikincil bir hesapla deneyin. Bağlantıyı test etmek için yalnızca HTTPS sayfası açmak yeterli değildir; DNS, Tor ve çıkış IP kontrollerini birlikte yapın. Sorun çıkarsa aynı anda değiştirdiğiniz ayarları teker teker geri alın.",
            "Before trusting an important task to a new tool, test it on an inconspicuous test site or with a secondary account. Opening an HTTPS page alone is not enough; check DNS, Tor and exit IP together. If something fails, revert the settings you changed one by one."
          )
        ]
      ),
      section(
        "maintenance",
        "shield-check",
        "Güncelleme, yedek plan ve dayanıklılık alışkanlıkları",
        "Updates, backup plans and resilience habits",
        [
          p(
            `Sansür koşulları zamanla değişir: bir araç engellenebilir, bir köprü geçersiz olabilir veya bir sağlayıcının politikası değişebilir. Bu yüzden tek bir çözüme bağlı kalmamak gerekir. Birincil aracınızın yanında ikinci bir yöntem, güncel bir yedek yapılandırma ve hangi adımı nasıl geri alacağınızı anlatan kısa bir not bulundurun. Aile veya ekip kullanıyorsanız yedek iletişim planını düzenli olarak gözden geçirin.`,
            `Censorship conditions change over time: a tool may be blocked, a bridge may expire or a provider's policy may change. Do not depend on a single solution. Keep a second method beside your primary tool, an up-to-date backup configuration and a short note explaining how to undo each change. If family or a team relies on the plan, review the backup communication plan regularly.`
          ),
          bulletList([
            ["Birincil araç yanında ikinci bir erişim yöntemi bulundurun", "Keep a second access method beside your primary tool"],
            ["Yapılandırma dosyalarınızı şifreli bir yedekte saklayın", "Store your configuration files in an encrypted backup"],
            ["Kullandığınız araçların sürümlerini ve kaynaklarını takip edin", "Track the versions and sources of the tools you use"],
            ["Köprüleri ve proxy adreslerini düzenli olarak yenileyin", "Refresh bridges and proxy addresses regularly"],
            ["Aile veya ekibinizle yedek iletişim planını test edin", "Test the backup communication plan with family or your team"],
            ["Hassas hesaplarda oturum açmadan önce hangi araçları kullandığınızı kontrol edin", "Check which tools are active before signing in to sensitive accounts"],
            ["Yerel yasal değişiklikleri ve kurum politikalarını takip edin", "Follow local legal changes and organisational policies"]
          ]),
          callout(
            "info",
            "Dayanıklılık tek araç değil, plandır",
            "Resilience is a plan, not a single tool",
            "En iyi çözüm, hangi aracın ne zaman kullanılacağını bilen ve engellendiğinde hızlıca alternatife geçebilen bir plandır. DNS, VPN, Tor köprüsü ve çevrimdışı kaynaklar birbirinin yerine geçmez; birlikte kullanıldığında daha güçlü bir savunma oluşturur. Amaç internetin her koşulda kesintisiz olması değil, önemli iletişimi ve bilgiye erişimi sürdürebilmektir.",
            "The best solution is a plan that knows which tool to use when and can switch to an alternative quickly when blocked. DNS, VPN, Tor bridges and offline resources do not replace each other; used together they form a stronger defence. The goal is not uninterrupted internet under every condition but sustaining important communication and access to information."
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Tor köprüleriyle sansürün nasıl aşıldığını resmî Tor Project anlatımıyla gösterir; ikincisi Türkçe olarak VPN, DNS ve Tor'un ne olduğunu ve nelere dikkat edilmesi gerektiğini açıklar. Ek videolar İngilizce olarak OONI'nin Tor ile sansür aşma oturumunu, Türkçe olarak engelleme yöntemleri ve DPI hakkındaki açıklayıcı videoyu sunar.`,
            `The two main videos cover the topic in two languages: the first shows how Tor bridges bypass censorship in English from the official Tor Project; the second explains VPN, DNS and Tor and what to watch out for in Turkish. The extras present OONI's session on circumventing censorship with Tor in English and an explanatory video on blocking methods and DPI in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "8mdtSgHWhXY",
              "Unlock the Web with Tor Bridges! [Bypassing Censorship with Tor - EN]",
              "Unlock the Web with Tor Bridges! [Bypassing Censorship with Tor - EN]",
              "The Tor Project (İngilizce)",
              "The Tor Project (English)",
              "Tor Browser'da köprülerin nasıl seçileceğini ve sansürlü ağlarda Tor bağlantısının nasıl kurulacağını resmî kaynaktan anlatır.",
              "Explains how to choose bridges in Tor Browser and establish a Tor connection on censored networks from the official source."
            ),
            video(
              "XxF0EDYDVSI",
              "VPN Nedir? DNS Nedir? Nasıl Çalışır? Nelere dikkat etmeliyiz?",
              "VPN Nedir? DNS Nedir? Nasıl Çalışır? Nelere dikkat etmeliyiz?",
              "Teknolojiden Anlamayan Adam (Türkçe)",
              "Teknolojiden Anlamayan Adam (Turkish)",
              "VPN, DNS ve Tor Browser'ın ne işe yaradığını ve kullanırken dikkat edilmesi gereken güvenlik noktalarını sade bir dille açıklar.",
              "Explains in plain language what VPN, DNS and Tor Browser do and which security points to watch when using them."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak OONI tarafından düzenlenen Tor ile internet sansürünü aşma oturumudur; ikincisi Türkçe olarak web sitelerinin nasıl yasaklandığını, DPI'yi ve çözüm yollarını teknik ama anlaşılır biçimde ele alır.`,
            `Two extras: the first is OONI's session on circumventing internet censorship with Tor in English; the second discusses how websites are blocked, DPI and possible solutions in Turkish in an accessible technical way.`,
            [
              video(
                "g6xEfNHkFKY",
                "Circumventing Internet Censorship with Tor",
                "Circumventing Internet Censorship with Tor",
                "OONI (İngilizce)",
                "OONI (English)",
                "Tor ağının sansürü aşmak için nasıl kullanılabileceğini, köprüleri ve ölçüm yöntemlerini ayrıntılı bir oturumda ele alır.",
                "A detailed session on how the Tor network can be used to circumvent censorship, including bridges and measurement methods."
              ),
              video(
                "TrtUh1njQgA",
                "Websiteleri Nasıl Yasaklanıyor? Geçmişi, Geleceği ve Çözümü (DPI)",
                "Websiteleri Nasıl Yasaklanıyor? Geçmişi, Geleceği ve Çözümü (DPI)",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Alan adı engellerinden derin paket incelemesine kadar yasaklama yöntemlerini ve bunlara karşı kullanılan çözümleri anlatır.",
                "Covers blocking methods from domain blocks to deep packet inspection and the solutions used against them."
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
            `Aşağıdaki sekiz resmî kaynak sansür aşma, gizlilik, ölçüm ve dijital haklar konusunda birincil başvuru noktalarıdır. Araçları indirmeden önce resmî sitelerini ve güncel yönergelerini kontrol edin; bağlantı adreslerini tarayıcınıza elle yazarak doğrulayın.`,
            `The eight official resources below are primary references for circumvention, privacy, measurement and digital rights. Before downloading tools, check their official sites and current guidance, and verify addresses by typing them manually into your browser.`
          ),
          links("", "", [
            ext("https://www.torproject.org/", "Tor Project", "Tor ağı, Tor Browser, köprüler ve sansür aşma araçları hakkında resmî kaynak.", "Official source for the Tor network, Tor Browser, bridges and circumvention tools."),
            ext("https://support.torproject.org/censorship/", "Tor Support: Censorship", "Tor bağlantısı engellendiğinde köprü kullanımı ve bağlantı sorunları için resmî destek belgeleri.", "Official support documentation on using bridges and fixing connections when Tor is blocked."),
            ext("https://ooni.org/", "OONI", "İnternet sansürünü ölçen açık kaynak test araçları ve küresel engelleme verileri.", "Open-source measurement tools and global blocking data on internet censorship."),
            ext("https://ssd.eff.org/", "EFF Surveillance Self-Defense", "Gizlilik, güvenlik ve tehdit modelleme için adım adım, çok dilli rehberler.", "Step-by-step, multilingual guides on privacy, security and threat modelling."),
            ext("https://www.accessnow.org/", "Access Now", "Dijital haklar, internet kapanmaları ve acil dijital güvenlik desteği konusunda savunuculuk ve kaynaklar.", "Advocacy and resources on digital rights, internet shutdowns and urgent digital security support."),
            ext("https://psiphon.ca/", "Psiphon", "Sansür aşma için çoklu protokol kullanan Psiphon ağının resmî sitesi.", "Official site of the Psiphon network, which uses multiple protocols for circumvention."),
            ext("https://lantern.io/", "Lantern", "Sansürlü ağlarda erişim sağlayan Lantern uygulaması ve hizmeti hakkında resmî bilgi.", "Official information about the Lantern app and service for access on censored networks."),
            ext("https://protonvpn.com/", "Proton VPN", "Gizlilik politikası, denetim raporları ve istemci kurulum rehberleriyle VPN hizmeti.", "VPN service with a privacy policy, audit reports and client setup guides.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideCensorship]);
})();
