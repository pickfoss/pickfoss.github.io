# PickFOSS — Açık Kaynak ve Linux Rehberi

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/README-English-0A4D47?style=for-the-badge&logo=googletranslate&logoColor=white" alt="English README"></a>
  <a href="https://pickfoss.org/"><img src="https://img.shields.io/badge/Live%20site-pickfoss.org-0A4D47?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Live site"></a>
  <a href="https://pickfoss.org/tr/"><img src="https://img.shields.io/badge/T%C3%BCrk%C3%A7e%20site-pickfoss.org%2Ftr%2F-C8102E?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Türkçe site"></a>
</p>

**İngilizce sürüm için** yukarıdaki **English README** düğmesine tıklayın veya [README.md](README.md) dosyasını açın.

PickFOSS; 555 açık kaynak uygulama, 60 Linux dağıtımı, 15 yazılım kategorisi, 10 rehber ve 12 soruluk dağıtım seçicisi için iki dilli (İngilizce + Türkçe) bağımsız bir rehberdir. Bu depo, sitenin kaynak kodunu ve **build sırasında tüm sayfaları gerçek HTML olarak üreten** statik site hattını içerir.

Site GitHub Pages'e **tamamen statik** olarak yayınlanır. Her `main` push'unda GitHub Actions siteyi yeniden üretir, doğrular ve yayınlar; yeni eklenen makaleler, uygulamalar ve dağıtımlar otomatik olarak prerender edilmiş sayfaları, sitemap'i, RSS feed'lerini ve schema.org verisini alır.

- Canlı site (İngilizce): https://pickfoss.org/
- Canlı site (Türkçe): https://pickfoss.org/tr/

## Sayılarla PickFOSS

| Ölçüt | Değer |
| --- | --- |
| Açık kaynak uygulama | 555 |
| Linux dağıtımı | 60 |
| Yazılım kategorisi | 15 |
| Rehber | 10 |
| Linux seçici sorusu | 12 |
| Dil | 2 (İngilizce `/`, Türkçe `/tr/` altında) |
| İndekslenebilir prerender URL | 1.298 (649 rota × 2 dil) |
| Üretilen HTML sayfası | 1.299 (1.298 indekslenebilir sayfa + `/404.html`) |
| Eski URL yönlendirme sayfası | 12 |

## Site turu

Her sayfanın ne sunduğuna dair kısa bir fragman. Her İngilizce URL'nin Türkçe karşılığı `/tr/` altında aynı İngilizce slug ile bulunur.

| Sayfa | İngilizce | Türkçe | Ziyaretçiyi ne bekliyor? |
| --- | --- | --- | --- |
| Ana sayfa | [`/`](https://pickfoss.org/) | [`/tr/`](https://pickfoss.org/tr/) | Kategori, uygulama, dağıtım sayıları ve açık kaynak taahhüdünü gösteren canlı sayaçlar; terminal tarzı kurulum demosu; Pardus rozeti; dağıtımlar, seçici ve uygulama araması için üç araç kartı; kategori ızgarası; Neden FOSS? tanıtımı; öne çıkan uygulamalar; rehberler paneli ve üç temel ilke. |
| Kategoriler | [`/categories/`](https://pickfoss.org/categories/) | [`/tr/categories/`](https://pickfoss.org/tr/categories/) | 15 yazılım kategorisinin tamamı; açıklamalar, alt kategori dağılımı ve uygulama sayıları. Her kart ilgili kategori sayfasına gider. |
| Kategori detayı | `/categories/{category-id}/` | `/tr/categories/{category-id}/` | Kategori tanıtımı, alt kategori gezintisi ve o kategorideki tüm uygulamaların listesi; özetler, lisanslar, tür etiketleri ve uygulama detay sayfalarına bağlantılar. Boş durum ve breadcrumb gezinmesi içerir. |
| Uygulama detayı | `/apps/{app-id}/` | `/tr/apps/{app-id}/` | Uygulama özeti, lisans ve tür bilgisi, hızlı başlangıç kullanım adımları ve ipuçları, ilgili paketleme yöntemleri için doğrulanmış kurulum komutları (APT, DNF, Flatpak, Snap, pip, Cargo, Docker, betik veya kaynak), kopyalama düğmeleri, resmî site ve belge bağlantıları, benzer uygulamalar ve `SoftwareApplication` yapılandırılmış verisi. |
| Arama | [`/search/`](https://pickfoss.org/search/) | [`/tr/search/`](https://pickfoss.org/tr/search/) | Seçili katalog ve Flathub üzerinde anında uygulama araması. Uygulama meta verileri, doğrulanmış/katalog rozetleri, geliştirici ve lisans bilgisi, kurulum komutları, PickFOSS rehber sayfasına bağlantı ve tescilli araçlar için açık kaynak alternatifleri. Flathub'a ulaşılamazsa çevrimdışı sonuç görünümüne düşer. `?q=` sorgularını destekler. |
| Dağıtımlar | [`/distros/`](https://pickfoss.org/distros/) | [`/tr/distros/`](https://pickfoss.org/tr/distros/) | 60 dağıtımın tamamı; taban, paket yöneticisi, masaüstü, sürüm modeli, kolaylık puanı ve kimler için uygun etiketleriyle. Hızlı filtreler (tümü, yeni başlayan, rolling, kurumsal, gizlilik, oyun), arama, önerilen dağıtımlar karuseli, Pardus rozeti ve seçici bağlantısı. |
| Dağıtım detayı | `/distros/{distro-id}/` | `/tr/distros/{distro-id}/` | Genel bakış, dağıtımın kimler için uygun olduğu, öne çıkan özellikler, ilk adım tavsiyesi, teknik özellikler, resmî site, benzer dağıtım önerileri ve seçiciye yönlendirme. |
| Linuxunu Seç | [`/chooser/`](https://pickfoss.org/chooser/) | [`/tr/chooser/`](https://pickfoss.org/tr/chooser/) | Deneyim, kullanım amacı, donanım, masaüstü tercihi, sürüm modeli, paket yöneticisi, özelleştirme, gizlilik, uzun süreli destek, imaj tabanlı sistemler, özgür yazılım politikası ve yeni donanım konularını kapsayan 12 soruluk etkileşimli test. En uygun beş dağıtımı gerekçeleriyle sıralar ve detay sayfalarına bağlar. |
| Neden FOSS? | [`/why/`](https://pickfoss.org/why/) | [`/tr/why/`](https://pickfoss.org/tr/why/) | Yedi bağlantılı bölüm: `#open-source` (terimler ve tanımlar), `#why-it-matters` (dört özgürlük, faydalar, tescilli ve açık kaynak karşılaştırması), `#linux`, `#public-sector` (bağımsızlık ve geçiş), `#pardus`, `#choosing` ve `#getting-started`. |
| Rehberler | [`/articles/`](https://pickfoss.org/articles/) | [`/tr/articles/`](https://pickfoss.org/tr/articles/) | Sabitlenmiş rehberler en üstte; seviye rozetleri, okuma süreleri ve öne çıkan rehber paneli. Uygulama ve dağıtım sayfalarına bağlantılar. |
| Rehber detayı | `/articles/{article-id}/` | `/tr/articles/{article-id}/` | Breadcrumb, başlık, seviye, okuma süresi, yayın ve güncelleme tarihleri, öne çıkan maddeler, içindekiler, uzun anlatım bölümleri, kopyalanabilir kod blokları, tablolar, çağrı kutuları, gömülü videolar, dış kaynaklar, kaynakça, ilgili rehber bağlantıları ve `Article` + `BreadcrumbList` yapılandırılmış verisi. |
| Hakkında | [`/about/`](https://pickfoss.org/about/) | [`/tr/about/`](https://pickfoss.org/tr/about/) | Amaç, özellik kartları, özgür yazılım tanımı ve faydaları, Pardus ve kamu sektörü bağlamı, metodoloji, kaynaklar (FSF, GNU, OSI), katkılar ve katkı sağlama bilgileri. |
| Geliştiriciler | [`/developers/`](https://pickfoss.org/developers/) | [`/tr/developers/`](https://pickfoss.org/tr/developers/) | PickFOSS proje üyeleri ve görevleri. |
| 404 | `/404.html` | bilinmeyen yollarda gösterilir | Rehbere dönüş bağlantıları sunan sayfa; `noindex` olarak işaretlenir. |

### Rehber kütüphanesi

On rehberin tamamı İngilizce ve Türkçe olarak yayınlanır. Sabitlenmiş rehberler listede ilk sırada görünür.

| Rehber | İngilizce | Türkçe | Seviye | Kapsam |
| --- | --- | --- | --- | --- |
| Linux kurulum rehberi | [`/articles/linux-installation-guide/`](https://pickfoss.org/articles/linux-installation-guide/) | [`/tr/articles/linux-installation-guide/`](https://pickfoss.org/tr/articles/linux-installation-guide/) | Başlangıç | USB yazma araçları, dağıtım seçimi, ISO doğrulama, Secure Boot, disk izinleri, canlı USB, ikili önyükleme, ilk açılış ve sorun giderme dahil ayrıntılı bir Linux kurulum rehberi. |
| Linux'u kurduktan sonra: ilk 10 adım | [`/articles/linux-post-install-first-10-steps/`](https://pickfoss.org/articles/linux-post-install-first-10-steps/) | [`/tr/articles/linux-post-install-first-10-steps/`](https://pickfoss.org/tr/articles/linux-post-install-first-10-steps/) | Başlangıç | Güncellemeler, sürücüler, dil ve klavye, Flatpak/Flathub, temel uygulamalar, terminal kullanımı, dosya sistemi, yedekleme, güvenlik ve gizlilik, Windows karşılıkları. |
| Kamu kurumları için açık kaynak geçiş yol haritası | [`/articles/public-sector-open-source-migration/`](https://pickfoss.org/articles/public-sector-open-source-migration/) | [`/tr/articles/public-sector-open-source-migration/`](https://pickfoss.org/tr/articles/public-sector-open-source-migration/) | Orta | Açık kaynağa ve Linux'a geçen kamu kurumları için 12 aylık aşamalı yol haritası: envanter, öncelik matrisi, Pardus, pilot uygulama, altyapı, uygulamalar ve veri, güvenlik, eğitim, bütçe, ölçümler ve yaygın riskler. |
| Açık kaynak yapay zekâyı kendi bilgisayarında çalıştırma | [`/articles/run-open-source-ai-locally/`](https://pickfoss.org/articles/run-open-source-ai-locally/) | [`/tr/articles/run-open-source-ai-locally/`](https://pickfoss.org/tr/articles/run-open-source-ai-locally/) | Başlangıç | Açık kaynak yapay zekâ modellerini yerelde çalıştırmaya dair 15 dakikalık rehber: donanım ve RAM/VRAM boyutlandırma, açık ağırlık lisansları, Ollama, llama.cpp, Jan, GPT4All, AnythingLLM, Open WebUI, kuantizasyon, kendi belgelerinizle RAG ve güvenlik. |
| Kendi ev sunucunu kur | [`/articles/build-your-own-home-server/`](https://pickfoss.org/articles/build-your-own-home-server/) | [`/tr/articles/build-your-own-home-server/`](https://pickfoss.org/tr/articles/build-your-own-home-server/) | Başlangıç | Eski bir PC, mini PC veya Raspberry Pi'den açık kaynak ev sunucusu kurmaya dair 38 dakikalık rehber: donanım planlama, Debian/Ubuntu kurulumu, SSH güvenliği, Docker Compose, Nextcloud, Immich, Pi-hole, Jellyfin, Vaultwarden, Tailscale/WireGuard, Caddy HTTPS, 3-2-1 yedekleme, güncellemeler ve güvenlik. |
| Linux oyun rehberi | [`/articles/linux-gaming-guide/`](https://pickfoss.org/articles/linux-gaming-guide/) | [`/tr/articles/linux-gaming-guide/`](https://pickfoss.org/tr/articles/linux-gaming-guide/) | Başlangıç | Linux'ta oyuna dair 34 dakikalık rehber: Steam ve Steam Play, Proton sürümleri, Wine 11 ve önekler, Protontricks, Lutris, Heroic Games Launcher, Bottles, MangoHud/GameMode/Gamescope, Bazzite ve CachyOS ve Nobara karşılaştırması, anti-cheat gerçeği ve sorun giderme. |
| BIOS ve UEFI rehberi | [`/articles/bios-uefi-guide/`](https://pickfoss.org/articles/bios-uefi-guide/) | [`/tr/articles/bios-uefi-guide/`](https://pickfoss.org/tr/articles/bios-uefi-guide/) | Orta | BIOS/UEFI ürün yazılımına dair 23 dakikalık rehber: giriş yöntemleri, önyükleme sırası ve NVRAM, Secure Boot, shim/MOK, TPM ve BitLocker, yaygın ayarlar, güncellemeler, parola sıfırlama ve kurtarma, yanlış bilinenler. |
| Gizlilik ve güvenlik rehberi | [`/articles/privacy-and-security-guide/`](https://pickfoss.org/articles/privacy-and-security-guide/) | [`/tr/articles/privacy-and-security-guide/`](https://pickfoss.org/tr/articles/privacy-and-security-guide/) | Orta | Veriden donanıma gizliliğe dair 41 dakikalık rehber: tehdit modelleme, veri envanteri, parola yöneticileri ve 2FA/passkey, tarayıcı ve arama motoru sertleştirme, e-posta ve mesajlaşma, işletim sistemi telemetrisi, DNS/VPN/Tor, disk ve dosya şifreleme, ağ güvenliği, izolasyon, telefonlar, sosyal medya, yedekler, güvenli imha, fiziksel ve donanım güvenliği, olay yönetimi. |
| Linux terminaline pratik başlangıç | [`/articles/linux-terminal-guide/`](https://pickfoss.org/articles/linux-terminal-guide/) | [`/tr/articles/linux-terminal-guide/`](https://pickfoss.org/tr/articles/linux-terminal-guide/) | Başlangıç | Komut satırına dair 30 dakikalık uygulamalı rehber: komut yapısı ve kısayollar, gezinme, dosya işlemleri, izinler, borular ve metin arama, paket yönetimi, süreçler ve systemd günlükleri, diskler, ağ, SSH, takma adlar, modern komut satırı araçları, ilk yedekleme betiği, güvenlik kuralları, sorun giderme, komut kartı, baştan sona kontrol listesi, iki İngilizce ve iki Türkçe video ile sekiz güvenilir kaynak. |
| En İyi 40 LLM (Açık Kaynak Model) | [`/articles/best-40-open-source-llms/`](https://pickfoss.org/articles/best-40-open-source-llms/) | [`/tr/articles/best-40-open-source-llms/`](https://pickfoss.org/tr/articles/best-40-open-source-llms/) | Orta | Açık kaynak LLM’lere dair 15 dakikalık rehber: yapay zekâ ve LLM temelleri, Running Open-Source AI on Your Own Computer: A Local LLM Guide rehberine doğrudan yönlendirme ve telefondan 8–16 GB dizüstülere, 24–48 GB iş istasyonlarından 64 GB+ sunuculara 40 donanım sınıfı model önerisi; ayrıca sekiz sansürsüz topluluk sürümü, lisanslar, kuantizasyon, kopyalanabilir Ollama komutları, güvenlik notları, dört video (iki İngilizce, iki Türkçe) ve sekiz güvenilir kaynak. |

### Kategorilere bakış

| Kategori | Kapsadığı alt kategoriler |
| --- | --- |
| [Terminal ve Kabuklar](https://pickfoss.org/tr/categories/terminal/) | Uçbirim öykünücüleri, kabuklar ve istemler, çoklayıcılar ve CLI araçları |
| [Sistem Araçları](https://pickfoss.org/tr/categories/system/) | Sistem izleyiciler, diskler ve bölümleme, yedekleme ve eşitleme, paketler ve aygıtlar |
| [Masaüstü](https://pickfoss.org/tr/categories/desktop/) | Pencere yöneticileri, masaüstü ortamları, çubuklar ve başlatıcılar, temalar ve simgeler |
| [Gizlilik ve Güvenlik](https://pickfoss.org/tr/categories/privacy/) | Parola yöneticileri, güvenlik duvarları ve VPN, şifreleme ve gizlilik |
| [Multimedya](https://pickfoss.org/tr/categories/multimedia/) | Video ve ekran kaydı, görsel ve vektör tasarım, ses ve müzik, medya oynatıcılar |
| [Geliştirme](https://pickfoss.org/tr/categories/development/) | Kod düzenleyiciler, sürüm kontrolü ve derleme, konteynerler, API'ler ve veritabanları |
| [Oyun ve Öykünme](https://pickfoss.org/tr/categories/gaming/) | Başlatıcılar ve uyumluluk, öykünücüler, performans araçları |
| [Yapay Zekâ ve LLM](https://pickfoss.org/tr/categories/ai/) | Yerel çalıştırma ortamları, sohbet arayüzleri, görsel üretim, makine öğrenmesi araçları |
| [Ağ ve Sunucular](https://pickfoss.org/tr/categories/networking/) | Uzak erişim, ağ analizi, web sunucuları ve proxy, izleme ve otomasyon |
| [İnternet ve İletişim](https://pickfoss.org/tr/categories/internet/) | Tarayıcılar, e-posta, mesajlaşma, torrent ve RSS |
| [Ofis ve Üretkenlik](https://pickfoss.org/tr/categories/office/) | Ofis paketleri, notlar ve bilgi yönetimi, PDF araçları, planlama ve finans |
| [3B ve Görselleştirme](https://pickfoss.org/tr/categories/graphics3d/) | Modelleme ve animasyon, CAD ve mühendislik, görselleştirme |
| [Hacking ve Sızma Testi](https://pickfoss.org/tr/categories/hacking/) | Keşif ve tarama, sömürü ve parola denetimi, adli analiz ve tersine mühendislik |
| [Eğitim ve Bilim](https://pickfoss.org/tr/categories/education/) | Öğrenme ve çalışma, bilim ve matematik, başvuru kaynakları ve sözlükler |
| [Sanallaştırma ve Bulut](https://pickfoss.org/tr/categories/virtualization/) | Hipervizörler ve sanal makineler, konteynerler ve orkestrasyon, bulut ve kendi sunucunu barındırma |

İngilizce kategori sayfaları kökte aynı slug ile yer alır; örneğin `/categories/terminal/`. Tüm slug'lar iki dilde de İngilizcedir; yalnızca `/tr/` öneki değişir.

## Öne çıkanlar

- **Prerender:** Her URL için build sırasında tam HTML üretilir; arama motorları JavaScript çalıştırmadan içeriğin tamamını görür. Tarayıcıdaki görünüm birebir aynıdır; CSS, fontlar, tema ve işaretleme değiştirilmez.
- **Temiz, yol tabanlı URL'ler:** Normal sayfalar için sorgu dizesi yoktur (`/apps/firefox/`, `/categories/`). İngilizce kökte, Türkçe `/tr/` altında; tüm yol parçaları ve slug'lar iki dilde de İngilizcedir.
- **SEO:** Benzersiz `<title>` ve meta açıklamalar, kendine referans veren canonical URL'ler, `hreflang` (`en`, `tr`, `x-default`), Open Graph ve Twitter kartları, `article:*` meta etiketleri, zengin JSON-LD (WebSite, Organization, WebPage, CollectionPage, BreadcrumbList, ItemList, `offers` içeren SoftwareApplication, Article), `robots.txt`, 1.298 URL'lik `sitemap.xml`, iki dilli RSS feed'leri ve `llms.txt`.
- **Eski URL uyumluluğu:** `app.html?id=...`, `category.html?k=...` ve `index.html?lang=tr` gibi eski adresler, GitHub Pages sunucu tarafında 301 gönderemediği için `noindex, follow` yönlendirme sayfası üzerinden temiz karşılıklarına taşınır.
- **Sürekli teslim:** `main` dalına her push'ta GitHub Actions ile build → verify → deploy çalışır.
- **Statik varlık bütünlüğü:** `assets/css/*` ve diğer statik dosyalar `dist/` içine bayt bayt kopyalanır; doğrulama betiği her build'de SHA-256 eşitliğini kontrol eder.

## URL yapısı

İngilizce (varsayılan, kök):

| Sayfa | URL |
| --- | --- |
| Ana sayfa | `/` |
| Kategoriler | `/categories/` |
| Kategori | `/categories/{category-id}/` |
| Uygulama | `/apps/{app-id}/` |
| Arama | `/search/` (`?q=...` destekler) |
| Dağıtımlar | `/distros/` |
| Dağıtım | `/distros/{distro-id}/` |
| Seçici | `/chooser/` |
| Neden FOSS? | `/why/` |
| Hakkında | `/about/` |
| Geliştiriciler | `/developers/` |
| Rehberler | `/articles/` |
| Rehber | `/articles/{article-id}/` |
| 404 | `/404.html` |

Türkçe (`/tr/` öneki altında, tüm parçalar İngilizce kalır):

| Sayfa | URL |
| --- | --- |
| Ana sayfa | `/tr/` |
| Kategoriler | `/tr/categories/` |
| Kategori | `/tr/categories/{category-id}/` |
| Uygulama | `/tr/apps/{app-id}/` |
| Arama | `/tr/search/` (`?q=...` destekler) |
| Dağıtımlar | `/tr/distros/` |
| Dağıtım | `/tr/distros/{distro-id}/` |
| Seçici | `/tr/chooser/` |
| Neden FOSS? | `/tr/why/` |
| Hakkında | `/tr/about/` |
| Geliştiriciler | `/tr/developers/` |
| Rehberler | `/tr/articles/` |
| Rehber | `/tr/articles/{article-id}/` |

Her sayfa iki dilde de üretilir: 649 rota × 2 = 1.298 indekslenebilir URL, ayrıca `/404.html` ve 12 eski URL yönlendirme sayfası.

### Yönlendirmeler ve dil davranışı

- Eski `.html` adresleri (`*.html?id=...`, `*.html?k=...`, `*.html?lang=tr`, `/index.html`) `noindex, follow` sayfalar aracılığıyla temiz karşılıklarına yönlenir. GitHub Pages sunucu tarafında 301 veremediği için yönlendirme istemci taraflıdır; sayfalar tam HTML içerir.
- Temiz URL'lerde dil daima **yoldan** gelir (`/tr/...` Türkçe, kök İngilizce). `/tr/` dışındaki tüm parçalar İngilizcedir (örneğin `/tr/apps/firefox/` ve `/tr/articles/...`). Kayıtlı dil tercihi (`lp-lang`) yalnızca kök `/` adresini `/tr/`'ye yönlendirmek ve eski `.html` URL'lerini çözmek için kullanılır. Dil değiştirme düğmesi karşılık gelen temiz URL'ye gider ve tercihi günceller.
- Arama sonuç sayfaları (`?q=...`) `noindex, follow` alır ve `robots.txt` ile taranmaz.
- Bilinmeyen yollar GitHub Pages tarafından gerçek HTTP 404 yanıtıyla `/404.html` sayfasına yönlendirilir (soft 404 yok).

## Depo düzeni

```text
.
├── *.html
├── assets/
│   ├── css/
│   ├── fonts/
│   ├── img/
│   └── js/
│       ├── boot.js
│       ├── core/
│       ├── data/
│       │   └── apps/
│       └── pages/
├── scripts/
│   ├── build.mjs
│   └── verify.mjs
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── site.webmanifest
├── llms.txt
├── robots.txt
├── sitemap.xml
├── README.md
├── README.tr.md
└── dist/
```

| Yol | Görevi |
| --- | --- |
| `*.html` | Geliştirme ve JSDOM şablonu olarak kullanılan kaynak HTML dosyaları. |
| `assets/css/` | Görsel katman (temel, düzen, bileşenler). |
| `assets/fonts/`, `assets/img/` | Yerel fontlar, simgeler, dağıtım logoları ve Open Graph görselleri. |
| `assets/js/boot.js` | İstemci başlatma ve render akışı. |
| `assets/js/core/routes.js` | Temiz URL çözümleme, `href` üretimi ve eski URL eşleme. |
| `assets/js/core/config.js` | `LP.param`, `LP.prefs` ve `LP.config` (`siteUrl` dahil). |
| `assets/js/core/i18n.js` | Dil başlatma ve senkronizasyon. |
| `assets/js/core/layout.js` | Üst bilgi, alt bilgi, gezinme, dil ve tema kontrolleri. |
| `assets/js/core/seo.js` | Meta etiketleri, canonical, hreflang, Open Graph ve JSON-LD. |
| `assets/js/core/ui.js`, `store.js`, `theme.js`, `icons.js` | Ortak arayüz yardımcıları, depolama, tema yönetimi ve SVG simgeler. |
| `assets/js/data/apps/*.js` | Kategoriye göre gruplanmış uygulama kataloğu (555 uygulama). |
| `assets/js/data/distros.js` | Dağıtım kataloğu ve karşılaştırma verileri (60 dağıtım). |
| `assets/js/data/categories.js` | Alt kategorileriyle 15 kategori. |
| `assets/js/data/articles.js` | On uzun rehberin iki dilli içeriği ve meta verileri. |
| `assets/js/data/developers.js` | Proje üyeleri. |
| `assets/js/data/flatpak.js` | Arama için Flathub yardımcı verileri. |
| `assets/js/data/ui.js` | İngilizce ve Türkçe arayüz metinleri ile seçici soruları. |
| `assets/js/pages/` | Sayfa modülleri: home, categories, category, app, search, distros, distro, chooser, articles, article, why, about, developers, not-found. |
| `scripts/build.mjs` | JSDOM prerender hattı; sitemap, feed, robots.txt ve eski URL sayfaları. |
| `scripts/verify.mjs` | Bağlantı, meta, şema, feed, sitemap ve varlık denetimi. |
| `.github/workflows/deploy.yml` | `main` push → build + verify + GitHub Pages yayını. |
| `.github/workflows/ci.yml` | Pull request'ler ve `main` dışı dallar → build + verify. |
| `site.webmanifest` | Simgeler ve kısayollar içeren PWA manifesti. |
| `llms.txt` | Site ve içeriği hakkında LLM dostu genel bakış. |
| `robots.txt`, `sitemap.xml` | Tarayıcı politikası ve rota envanteri. |
| `dist/` | Üretilen çıktı; Git tarafından yok sayılır ve CI'da üretilir. |

## Build hattı nasıl çalışır?

1. **Site verisini yükleme:** `build.mjs`, `config.js`, `routes.js`, `store.js` ve `data/` dosyalarını JSDOM içinde çalıştırır; uygulamaları, dağıtımları, kategorileri ve rehberleri okur.
2. **Prerender:** Her sayfa türü ve dil için bir JSDOM penceresi açılır. Bu pencerede her varlık için `history.replaceState` ve `LP.boot.render(page)` gerçek sayfa kodunu çalıştırır, ardından `document.documentElement.outerHTML` yazılır. Çıktı, tarayıcının çalıştırdığı işaretlemenin aynısıdır.
3. **Son işlem:** Sayfa içi varlık yolları köke göre mutlak hale getirilir (`/assets/...`), script'lere `defer` eklenir, eski URL yönlendirme betiği `<head>` içine yerleştirilir, RSS autodiscovery bağlantıları eklenir ve artık gereksiz olan "JavaScript gerekli" `<noscript>` notu kaldırılır.
4. **Üretilen dosyalar:** `dist/` altında tüm HTML sayfaları, `sitemap.xml` (1.298 URL, `hreflang` alternatifleri ve `lastmod` ile), `robots.txt`, `feed.xml`, `tr/feed.xml`, `llms.txt`, `site.webmanifest`, `CNAME`, `.nojekyll`, eski URL yönlendirme sayfaları, `legacy-redirect.js` ve `assets/` kopyası bulunur.
5. **Doğrulama:** `verify.mjs`; sitemap dosyalarının varlığını, canonical/hreflang/OG/robots/JSON-LD tutarlılığını, kırık iç bağlantı olmamasını, RSS ve sitemap XML geçerliliğini ve statik varlıkların kaynakla bayt bayt aynı olduğunu denetler.

## Yerel geliştirme

Gereksinimler: Node.js 20+ (CI'da Node 22 kullanılır). GitHub Pages'e yayın için ek araç gerekmez.

```bash
npm ci
npm run build
npm run verify
npm run preview
```

- `npm ci` bağımlılıkları (`jsdom` ve `node-html-parser`) kurar.
- `npm run build` tüm sayfaları `dist/` içine üretir.
- `npm run verify` SEO, bağlantı, feed ve varlık denetimi yapar.
- `npm run preview` `dist/` klasörünü http://localhost:8080 adresinden sunar.

Notlar:

- `npm run build` yaklaşık 17–20 saniye sürer ve 1.299 HTML sayfası üretir.
- Kökteki `*.html` dosyaları geliştirme şablonlarıdır; depo kökünü doğrudan sunmak yerine üretilen `dist/` çıktısını önizleyin.
- Build, `CNAME` dosyasını `assets/js/core/config.js` içindeki `LP.config.siteUrl` değerinden türetir (`https://pickfoss.org` → `CNAME: pickfoss.org`). Başka bir alan adı kullanmadan önce bu değeri güncelleyin.
- Sitemap `lastmod` değerleri rehberlerde `published`/`updated` tarihlerinden, diğer sayfalarda git geçmişinden gelir. Shallow clone (`fetch-depth: 0` olmadan) build gününe düşer; workflow tam geçmişi çeker.

## GitHub Pages'e ilk kurulum

1. Depoyu GitHub'a push edin (örneğin `pickfoss-site`); varsayılan dal `main` olsun.
2. Depoda **Settings → Pages → Build and deployment → Source** ayarını **GitHub Actions** yapın.
3. **Settings → Pages → Custom domain** alanına `pickfoss.org` yazın ve DNS'i GitHub Pages'e yönlendirin:
   - Apex `A` kayıtları: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - İsteğe bağlı `www` `CNAME` kaydı: `<kullanıcı-adı>.github.io`.
   - Build zaten `dist/CNAME` dosyasını üretir; alan adı Actions yayınından sonra bağlanır.
4. **Enforce HTTPS** seçeneğini açın.
5. `main` dalına push yapın (veya **Actions → Deploy to GitHub Pages → Run workflow**). İş akışı build ve doğrulama tamamlandıktan sonra siteyi yayınlar.

İlk yayından sonra:

- `https://pickfoss.org/sitemap.xml` ve `https://pickfoss.org/robots.txt` erişilebilir olmalıdır.
- `sitemap.xml` dosyasını Google Search Console ve Bing Webmaster Tools'a gönderin; hem `https://pickfoss.org/` hem de `https://pickfoss.org/tr/` mülklerini ekleyin.
- Eski `.html` URL'leri 301 ile değil istemci taraflı yönlendirildiği için Search Console'da yeni URL'lerin birkaç haftada oturması normaldir. Yönlendirme sayfaları ziyaretçileri yine doğru adrese ulaştırır.

## Yeni içerik ekleme

### Yeni rehber / makale

1. `assets/js/data/articles.js` içine yeni bir makale nesnesi ekleyin: `id`, `published`, `updated`, `title.tr`/`title.en`, `summary.tr`/`summary.en`, `level`, `tags`, `sections` ve ilgili alanlar. Mevcut bir kaydı kopyalayıp güncellemek en kolay yoldur. `id` küçük harf, tire içeren ASCII olmalıdır.
2. Yerelde `npm run build && npm run verify` çalıştırın.
3. Commit'leyip `main` dalına push edin.

Push sonrası Actions otomatik olarak:

- `/articles/{id}/` ve `/tr/articles/{id}/` sayfalarını tam HTML olarak üretir.
- `<title>`, meta açıklama, `og:type=article`, `article:published_time`, `article:modified_time`, `article:section`, `article:tag`, `Article` + `BreadcrumbList` JSON-LD ve RSS öğelerini ekler.
- Rehber listesi sayfalarının `ItemList` şemasını günceller.
- Her iki dildeki URL'yi alternatifleriyle `sitemap.xml` dosyasına ekler ve `feed.xml` ile `tr/feed.xml` dosyalarını yeniler.
- Siteyi yayınlar.

### Yeni uygulama / dağıtım / kategori

İlgili veri dosyasını güncelleyip push etmeniz yeterlidir: `assets/js/data/apps/*.js`, `assets/js/data/distros.js` veya `assets/js/data/categories.js`. Build; yeni sayfaları, kategori listelerini, arama dizinini, sitemap kayıtlarını, feed'leri ve JSON-LD `ItemList` / `SoftwareApplication` düğümlerini otomatik üretir.

## Doğrulama ve kalite güvencesi

`npm run verify` her build'den sonra şunları denetler:

- 1.299 HTML sayfası (1.298 sitemap URL'si + 404), 47.145 iç bağlantı, 120 statik varlık ve 1.299 JSON-LD bloğu.
- Her sayfada doğru `lang`, `<title>`, meta açıklama, `robots`, canonical, `hreflang` (`en`/`tr`/`x-default`), `og:url`, `og:title`, `og:description`, `og:image` ve `twitter:card`.
- Sayfa türüne özel JSON-LD (`SoftwareApplication`, `Article`, `CollectionPage`, `SearchResultsPage` ve diğerleri).
- Sitemap `loc`/`lastmod`/alternatif tutarlılığı ve dosya eşleşmesi, RSS feed geçerliliği, `robots.txt` ve yönlendirme sayfalarında `noindex, follow`.
- Her `assets/` dosyasının `dist/assets/` kopyasıyla SHA-256 eşitliği; statik katmanın değiştirilmeden kopyalandığının kanıtı.

Geliştirme sırasında görsel regresyon kontrolü için kaynak sayfaları ve `dist/` sayfalarını farklı portlarda sunup headless Firefox ile tam sayfa ekran görüntülerini karşılaştırabilirsiniz. Bu projedeki son karşılaştırmada 1280×900 masaüstü ve 390×844 mobil boyutlarda, koyu/açık temada, İngilizce ve Türkçe tüm sayfa türlerinde çıktılar piksel piksel aynıdır.

## Teknik notlar

- `LP.routes` (`assets/js/core/routes.js`) hem temiz URL'leri çözer hem de `href(page, id, lang)` ile tüm iç bağlantıları üretir. `legacyToClean`, rehber içeriğindeki eski `.html` bağlantılarını çalışma anında temiz URL'ye çevirir.
- `LP.param`, temiz URL'lerde `id`/`k`/`lang` değerlerini yoldan okur; eski sorgu parametreleri geriye dönük uyumlu kalır.
- `seo.js`, canonical ve şema URL'lerini daima `LP.config.siteUrl` üzerinden mutlak üretir; böylece alt dizinlerde veya önizleme ortamlarında bozulmaz.
- Build sırasında JSDOM'un gerçek `localStorage`'ı olmadığından dil ve tema tercihleri varsayılan (İngilizce, koyu) kabul edilir; bu, statik HTML'in tarayıcıdaki ilk boyamasıyla aynıdır.
- Arama sayfası harici Flathub API'sine istek atar; API'ye ulaşılamazsa 9 saniyelik zaman aşımından sonra çevrimdışı sonuç/alternatif görünümüne düşer.

## Katkılar

PickFOSS bağımsız ve topluluk tarafından sürdürülen bir rehberdir. Metodoloji, kaynakça ve katkılar için [Hakkında sayfasını](https://pickfoss.org/tr/about/), proje ekibi için [Geliştiriciler sayfasını](https://pickfoss.org/tr/developers/) ziyaret edin.
