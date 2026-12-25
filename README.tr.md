# PickFOSS — Açık Kaynak ve Linux Rehberi

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/README-English-0A4D47?style=for-the-badge&logo=googletranslate&logoColor=white" alt="English README"></a>
  <a href="https://pickfoss.github.io/"><img src="https://img.shields.io/badge/Live%20site-pickfoss.github.io-0A4D47?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Live site"></a>
  <a href="https://pickfoss.github.io/tr/"><img src="https://img.shields.io/badge/T%C3%BCrk%C3%A7e%20site-pickfoss.github.io%2Ftr%2F-C8102E?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Türkçe site"></a>
</p>

**İngilizce sürüm için** yukarıdaki **English README** düğmesine bas ya da [README.md](README.md) dosyasını aç.

PickFOSS açık kaynak yazılım ve Linux için bağımsız bir rehber. İki dilli, Türkçe ve İngilizce. Şu an 660 uygulama, 60 dağıtım, 18 yazılım kategorisi, zamanla artan uzun rehberler ve 10 soruluk hızlı testiyle 20 soruluk detaylı testi olan bir Linux seçici var. Bu depoda sitenin kaynağı ve build sırasında her sayfayı gerçek HTML'e çeviren statik site hattı duruyor.

Site GitHub Pages'te tamamen statik olarak yayınlanıyor. `main` dalına gelen her push'ta yeniden build alınıyor, çıktı kontrol ediliyor ve yayınlanıyor. Yeni bir rehber, uygulama ya da dağıtım eklediğinde sonraki build'de kendi prerender sayfası, sitemap kaydı, RSS öğesi ve schema.org verisi otomatik geliyor.

- Canlı site (İngilizce): https://pickfoss.github.io/
- Canlı site (Türkçe): https://pickfoss.github.io/tr/

## Sayılarla PickFOSS

| Ölçüt | Değer |
| --- | --- |
| Açık kaynak uygulama | 660 |
| Linux dağıtımı | 60 |
| Yazılım kategorisi | 18 |
| Linux seçici sorusu | 10 hızlı veya 20 detaylı |
| Dil | 2 (İngilizce `/` altında, Türkçe `/tr/` altında) |
| İndekslenebilir prerender URL | 1.538 (769 rota × 2 dil) |
| Üretilen HTML sayfası | 1.539 (1.538 indekslenebilir sayfa ve `/404.html`) |
| Eski URL yönlendirme sayfası | 12 |

## Site turu

Her sayfanın ne verdiğine kısa bir bakış. Her İngilizce URL'nin Türkçesi `/tr/` altında aynı İngilizce slug ile duruyor.

| Sayfa | İngilizce | Türkçe | Ziyaretçi ne buluyor? |
| --- | --- | --- | --- |
| Ana sayfa | [`/`](https://pickfoss.github.io/) | [`/tr/`](https://pickfoss.github.io/tr/) | Kategori, uygulama ve dağıtım sayılarıyla açık kaynak sözünü gösteren canlı sayaçlar. Terminal tarzı kurulum demosu, Pardus rozeti, dağıtımlar, seçici ve uygulama araması için üç araç kartı, kategori ızgarası, Neden FOSS tanıtımı, öne çıkan uygulamalar, rehber paneli ve üç temel ilke. |
| Kategoriler | [`/categories/`](https://pickfoss.github.io/categories/) | [`/tr/categories/`](https://pickfoss.github.io/tr/categories/) | 18 yazılım kategorisinin hepsi. Kısa açıklamalar, alt kategori dağılımı ve uygulama sayıları var. Her kart ilgili kategori sayfasına gider. |
| Kategori detayı | `/categories/{category-id}/` | `/tr/categories/{category-id}/` | Kategori tanıtımı, alt kategori gezinmesi ve o kategorideki tüm uygulamalar. Her uygulamada özet, lisans, tür etiketi ve detay sayfasına bağlantı var. Ayrıca boş durum ve breadcrumb da var. |
| Uygulama detayı | `/apps/{app-id}/` | `/tr/apps/{app-id}/` | Uygulama özeti, lisans ve tür bilgisi, hızlı başlangıç adımları ve ipuçları, uygun paketleme yöntemleri için doğrulanmış kurulum komutları (APT, DNF, Flatpak, snap, pip, Cargo, Docker, betik veya kaynak), kopyalama düğmeleri, resmi site ve doküman bağlantıları, benzer uygulamalar ve `SoftwareApplication` yapılandırılmış verisi. |
| Arama | [`/search/`](https://pickfoss.github.io/search/) | [`/tr/search/`](https://pickfoss.github.io/tr/search/) | Katalog ve Flathub üzerinde anında arama. Uygulama bilgileri, doğrulanmış ve katalog rozetleri, geliştirici ve lisans bilgisi, kurulum komutları, PickFOSS rehber sayfasına bağlantı ve tescilli araçlar için açık kaynak alternatifleri gösterilir. Flathub'a ulaşılamazsa çevrimdışı görünüme düşer. `?q=` sorguları çalışır. |
| Dağıtımlar | [`/distros/`](https://pickfoss.github.io/distros/) | [`/tr/distros/`](https://pickfoss.github.io/tr/distros/) | 60 dağıtımın hepsi. Taban, paket yöneticisi, masaüstü, sürüm modeli, kolaylık puanı ve kimler için uygun etiketleri var. Tümü, yeni başlayan, rolling, kurumsal, gizlilik ve oyun için hızlı filtreler. Ayrıca arama, önerilen dağıtımlar karuseli, Pardus rozeti ve seçici bağlantısı. |
| Dağıtım detayı | `/distros/{distro-id}/` | `/tr/distros/{distro-id}/` | Genel bakış, dağıtımın kimler için uygun olduğu, öne çıkan özellikler, ilk adım tavsiyesi, teknik özellikler, resmi site, benzer dağıtımlar ve seçiciye yönlendirme. |
| Linuxunu Seç | [`/chooser/`](https://pickfoss.github.io/chooser/) | [`/tr/chooser/`](https://pickfoss.github.io/tr/chooser/) | İki seçenek var: 10 soruluk hızlı test ya da 20 soruluk detaylı test. Detaylı mod paket yöneticisi, özelleştirme, özgür yazılım politikası, yeni donanım, oyun, bakım ve görme engeli dahil erişilebilirlik soruları ekler. İkisi de en uygun beş dağıtımı gerekçeleriyle sıralar; her sonucun bir paylaş düğmesi vardır ve bu düğme PickFOSS logolu kart ile aynı sonucu açan bağlantı üretir. |
| Neden FOSS? | [`/why/`](https://pickfoss.github.io/why/) | [`/tr/why/`](https://pickfoss.github.io/tr/why/) | Yedi bağlantılı bölüm: `#open-source` (terimler ve tanımlar), `#why-it-matters` (dört özgürlük, faydalar ve tescilli ile açık kaynak karşılaştırması), `#linux`, `#public-sector` (bağımsızlık ve geçiş), `#pardus`, `#choosing` ve `#getting-started`. |
| Rehberler | [`/articles/`](https://pickfoss.github.io/articles/) | [`/tr/articles/`](https://pickfoss.github.io/tr/articles/) | Rehber kütüphanesi. Sabitlenmiş rehberler en üstte. Seviye rozetleri, okuma süreleri ve öne çıkan rehber paneli var. Uygulama ve dağıtım sayfalarına bağlantı verir. |
| Rehber detayı | `/articles/{article-id}/` | `/tr/articles/{article-id}/` | Breadcrumb, başlık, seviye, okuma süresi, yayın ve güncelleme tarihleri, öne çıkan maddeler, içindekiler, tam metin, kopyalanabilir kod blokları, tablolar, çağrı kutuları, gömülü videolar, dış kaynaklar, kaynakça, ilgili rehberler ve `Article` ile `BreadcrumbList` yapılandırılmış verisi. |
| Hakkında | [`/about/`](https://pickfoss.github.io/about/) | [`/tr/about/`](https://pickfoss.github.io/tr/about/) | Amaç, özellik kartları, özgür yazılım tanımı ve faydaları, Pardus ve kamu sektörü bağlamı, yöntem, kaynaklar (FSF, GNU, OSI), ikonlar ve kaynaklar ile katkı bilgileri. |
| Geliştiriciler | [`/developers/`](https://pickfoss.github.io/developers/) | [`/tr/developers/`](https://pickfoss.github.io/tr/developers/) | PickFOSS ekibi ve ne yaptıkları. |
| 404 | `/404.html` | bilinmeyen yollarda gösterilir | Rehbere dönüş bağlantıları olan basit bir bulunamadı sayfası. `noindex` olarak işaretli. |

### Rehber kütüphanesi

Rehberler İngilizce ve Türkçe olarak yayınlanıyor ve zamanla yenileri ekleniyor. Sabitlenmiş rehberler listede en üstte duruyor. İşte birkaç örnek:

| Rehber | İngilizce | Türkçe | Seviye | Kapsam |
| --- | --- | --- | --- | --- |
| Linux kurulum rehberi | [`/articles/linux-installation-guide/`](https://pickfoss.github.io/articles/linux-installation-guide/) | [`/tr/articles/linux-installation-guide/`](https://pickfoss.github.io/tr/articles/linux-installation-guide/) | Başlangıç | Linux kurulumuna dair uzun bir başlangıç rehberi. USB yazma araçları, dağıtım seçimi, ISO doğrulama, Secure Boot, disk izinleri, canlı USB, ikili önyükleme, ilk açılış ve sorun giderme. |
| Linux'u kurduktan sonra: ilk 10 adım | [`/articles/linux-post-install-first-10-steps/`](https://pickfoss.github.io/articles/linux-post-install-first-10-steps/) | [`/tr/articles/linux-post-install-first-10-steps/`](https://pickfoss.github.io/tr/articles/linux-post-install-first-10-steps/) | Başlangıç | Güncellemeler, sürücüler, dil ve klavye, Flatpak ve Flathub, temel uygulamalar, terminale başlangıç, dosya sistemi, yedekleme, güvenlik ve gizlilik, Windows karşılıkları. |
| Açık kaynak yapay zekayı kendi bilgisayarında çalıştırma | [`/articles/run-open-source-ai-locally/`](https://pickfoss.github.io/articles/run-open-source-ai-locally/) | [`/tr/articles/run-open-source-ai-locally/`](https://pickfoss.github.io/tr/articles/run-open-source-ai-locally/) | Başlangıç | Açık kaynak modelleri yerelde çalıştırmaya dair 15 dakikalık bir rehber. Donanım ve RAM ya da VRAM planlama, açık ağırlık lisansları, Ollama, llama.cpp, Jan, GPT4All, AnythingLLM, Open WebUI, kuantizasyon, kendi belgelerinle RAG ve güvenlik. |
| Kendi ev sunucunu kur | [`/articles/build-your-own-home-server/`](https://pickfoss.github.io/articles/build-your-own-home-server/) | [`/tr/articles/build-your-own-home-server/`](https://pickfoss.github.io/tr/articles/build-your-own-home-server/) | Başlangıç | Eski bir PC, mini PC ya da Raspberry Pi ile açık kaynak ev sunucusu kurmaya dair 38 dakikalık rehber. Donanım planlama, Debian ve Ubuntu kurulumu, SSH güvenliği, Docker Compose, Nextcloud, Immich, Pi-hole, Jellyfin, Vaultwarden, Tailscale ve WireGuard, Caddy HTTPS, 3-2-1 yedekleme, güncellemeler ve güvenlik. |
| Linux oyun rehberi | [`/articles/linux-gaming-guide/`](https://pickfoss.github.io/articles/linux-gaming-guide/) | [`/tr/articles/linux-gaming-guide/`](https://pickfoss.github.io/tr/articles/linux-gaming-guide/) | Başlangıç | Linux'ta oyun oynamaya dair 34 dakikalık rehber. Steam ve Steam Play, Proton sürümleri, Wine 11 ve önekler, Protontricks, Lutris, Heroic Games Launcher, Bottles, MangoHud, GameMode ve Gamescope, Bazzite ile CachyOS ve Nobara karşılaştırması, anti-cheat gerçeği ve sorun giderme. |
| Gizlilik ve güvenlik rehberi | [`/articles/privacy-and-security-guide/`](https://pickfoss.github.io/articles/privacy-and-security-guide/) | [`/tr/articles/privacy-and-security-guide/`](https://pickfoss.github.io/tr/articles/privacy-and-security-guide/) | Orta | Verinden donanıma kadar gizliliğe dair 41 dakikalık rehber. Tehdit modelleme, veri envanteri, parola yöneticileri ve 2FA ya da passkey, tarayıcı ve arama motoru sertleştirme, e-posta ve mesajlaşma, işletim sistemi telemetrisi, DNS ile VPN ve Tor, disk ve dosya şifreleme, ağ güvenliği, izolasyon, telefonlar, sosyal medya, yedekler, güvenli imha, fiziksel ve donanım güvenliği, olay yönetimi. |

### Kategorilere bakış

| Kategori | Kapsadığı alt kategoriler |
| --- | --- |
| [Terminal ve Kabuklar](https://pickfoss.github.io/tr/categories/terminal/) | Uçbirim öykünücüleri, kabuklar ve istemler, çoklayıcılar ve CLI araçları |
| [Sistem Araçları](https://pickfoss.github.io/tr/categories/system/) | Sistem izleyiciler, diskler ve bölümleme, yedekleme ve eşitleme, paketler ve aygıtlar |
| [Masaüstü](https://pickfoss.github.io/tr/categories/desktop/) | Pencere yöneticileri, masaüstü ortamları, çubuklar ve başlatıcılar, temalar ve simgeler |
| [Gizlilik ve Güvenlik](https://pickfoss.github.io/tr/categories/privacy/) | Parola yöneticileri, güvenlik duvarları ve VPN, şifreleme ve gizlilik |
| [Multimedya](https://pickfoss.github.io/tr/categories/multimedia/) | Video ve ekran kaydı, görsel ve vektör tasarım, ses ve müzik, medya oynatıcılar |
| [Geliştirme](https://pickfoss.github.io/tr/categories/development/) | Kod düzenleyiciler, sürüm kontrolü ve derleme, konteynerler, API'ler ve veritabanları |
| [Oyun ve Öykünme](https://pickfoss.github.io/tr/categories/gaming/) | Başlatıcılar ve uyumluluk, öykünücüler, performans araçları |
| [Yapay Zeka ve LLM](https://pickfoss.github.io/tr/categories/ai/) | Yerel çalıştırma ortamları, sohbet arayüzleri, görsel üretim, makine öğrenmesi araçları |
| [Ağ ve Sunucular](https://pickfoss.github.io/tr/categories/networking/) | Uzak erişim, ağ analizi, web sunucuları ve proxy, izleme ve otomasyon |
| [İnternet ve İletişim](https://pickfoss.github.io/tr/categories/internet/) | Tarayıcılar, e-posta, mesajlaşma, torrent ve RSS |
| [Ofis ve Üretkenlik](https://pickfoss.github.io/tr/categories/office/) | Ofis paketleri, notlar ve bilgi yönetimi, PDF araçları, planlama ve finans |
| [3B ve Görselleştirme](https://pickfoss.github.io/tr/categories/graphics3d/) | Modelleme ve animasyon, CAD ve mühendislik, görselleştirme |
| [Hacking ve Sızma Testi](https://pickfoss.github.io/tr/categories/hacking/) | Keşif ve tarama, sömürü ve parola denetimi, adli analiz ve tersine mühendislik |
| [Eğitim ve Bilim](https://pickfoss.github.io/tr/categories/education/) | Öğrenme ve çalışma, bilim ve matematik, başvuru kaynakları ve sözlükler |
| [Sanallaştırma ve Bulut](https://pickfoss.github.io/tr/categories/virtualization/) | Hipervizörler ve sanal makineler, konteynerler ve orkestrasyon, bulut ve kendi sunucunu barındırma |
| [Haritalar ve Coğrafi Veri](https://pickfoss.github.io/tr/categories/maps/) | Navigasyon ve harita görüntüleyiciler, CBS ve mekânsal analiz, OpenStreetMap ve saha haritacılığı |
| [Akıllı Ev ve IoT](https://pickfoss.github.io/tr/categories/smarthome/) | Otomasyon ve merkezler, cihaz yazılımı ve sensörler, kamera, ses ve güvenlik |
| [Kişisel Sağlık ve Takip](https://pickfoss.github.io/tr/categories/health/) | Spor ve aktivite, sağlık ve alışkanlık takibi, tıbbi kayıt ve görüntüleme |

İngilizce kategori sayfaları kökte aynı slug ile duruyor, örnek olarak `/categories/terminal/`. Tüm slug'lar iki dilde de İngilizce. Sadece `/tr/` öneki değişiyor.

## Öne çıkanlar

- **Prerender:** her URL build sırasında tam HTML olarak yazılıyor. Arama motorları JavaScript çalıştırmadan içeriğin tamamını görüyor. Tarayıcıda görünüm aynı. CSS, fontlar, tema ve işaretleme değişmiyor.
- **Temiz URL'ler:** normal sayfalarda sorgu dizesi yok (`/apps/firefox/`, `/categories/`). İngilizce kökte, Türkçe `/tr/` altında. Tüm yol parçaları ve slug'lar iki dilde de İngilizce.
- **SEO:** benzersiz başlık ve meta açıklamalar, kendine referans veren canonical URL'ler, `hreflang` (`en`, `tr`, `x-default`), Open Graph ve Twitter kartları, `article:*` meta etiketleri, JSON-LD (WebSite, Organization, WebPage, CollectionPage, BreadcrumbList, ItemList, offers içeren SoftwareApplication ve Article), `robots.txt`, 1.538 URL'lik `sitemap.xml`, iki dilli RSS akışları ve `llms.txt`.
- **Eski URL desteği:** `app.html?id=...`, `category.html?k=...` ve `index.html?lang=tr` gibi eski adresler hâlâ çalışıyor. `noindex, follow` bir sayfaya düşüyor oradan temiz adrese gidiyorsun. GitHub Pages sunucu tarafında 301 gönderemediği için yönlendirme tarayıcıda oluyor.
- **Sürekli teslim:** `main` dalına her push'ta GitHub Actions build alıyor, doğruluyor ve yayınlıyor.
- **Statik varlıklar yerinde kalıyor:** `assets/` altındaki dosyalar `dist/` içine bayt bayt kopyalanıyor. Doğrulama betiği her build'de SHA-256 kontrolü yapıyor.

## URL yapısı

İngilizce kökte:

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

Türkçe `/tr/` altında ve tüm parçalar İngilizce:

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

Her sayfa iki dilde de var. 769 rota çarpı 2 eşittir 1.538 indekslenebilir URL. Üstüne `/404.html` ve 12 eski URL yönlendirme sayfası ekleniyor.

### Yönlendirmeler ve dil davranışı

- Eski `.html` adresleri (`*.html?id=...`, `*.html?k=...`, `*.html?lang=tr`, `/index.html`) `noindex, follow` sayfalar üzerinden temiz karşılıklarına gidiyor. GitHub Pages 301 gönderemediği için yönlendirme tarayıcı tarafında. Sayfalar yine de tam HTML içeriyor.
- Temiz URL'lerde dil yoldan geliyor. `/tr/...` Türkçe, kök İngilizce. `/tr/` dışındaki her parça İngilizce, örnek olarak `/tr/apps/firefox/` ve `/tr/articles/...`. Kayıtlı tercih (`lp-lang`) sadece kök `/` adresini `/tr/`'ye göndermek ve eski `.html` adreslerini çözmek için kullanılıyor. Dil değiştirme düğmesi karşılık gelen temiz URL'ye gidiyor ve tercihi güncelliyor.
- Arama sonuç sayfaları (`?q=...`) `noindex, follow` alıyor ve `robots.txt` içinde engelleniyor.
- Bilinmeyen yollar GitHub Pages'ten gerçek bir HTTP 404 alıyor ve `/404.html` gösteriliyor. Soft 404 yok.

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
| `assets/css/` | Görsel katman: temel, düzen ve bileşenler. |
| `assets/fonts/`, `assets/img/` | Yerel fontlar, simgeler, dağıtım logoları ve Open Graph görselleri. |
| `assets/js/boot.js` | İstemci başlatma ve render akışı. |
| `assets/js/core/routes.js` | Temiz URL çözümleme, `href` üretimi ve eski URL eşleme. |
| `assets/js/core/config.js` | `LP.param`, `LP.prefs` ve `siteUrl` dahil `LP.config`. |
| `assets/js/core/i18n.js` | Dil kurulumu ve senkronizasyonu. |
| `assets/js/core/layout.js` | Üst bilgi, alt bilgi, gezinme, dil ve tema kontrolleri. |
| `assets/js/core/seo.js` | Meta etiketleri, canonical, hreflang, Open Graph ve JSON-LD. |
| `assets/js/core/ui.js`, `store.js`, `theme.js`, `icons.js` | Ortak arayüz yardımcıları, depolama, tema yönetimi ve SVG simgeleri. |
| `assets/js/data/apps/*.js` | Kategoriye göre gruplanmış uygulama kataloğu. Toplam 660 uygulama. |
| `assets/js/data/distros.js` | Dağıtım kataloğu ve karşılaştırma verileri. 60 dağıtım. |
| `assets/js/data/categories.js` | Alt kategorileriyle 18 kategori. |
| `assets/js/data/articles.js` | Uzun rehberlerin iki dilli içeriği ve meta verileri. |
| `assets/js/data/developers.js` | Proje üyeleri. |
| `assets/js/data/flatpak.js` | Arama için Flathub yardımcı verileri. |
| `assets/js/data/ui.js` | İngilizce ve Türkçe arayüz metinleri ile seçici soruları. |
| `assets/js/pages/` | Sayfa modülleri: home, categories, category, app, search, distros, distro, chooser, articles, article, why, about, developers ve not-found. |
| `scripts/build.mjs` | JSDOM prerender hattı, sitemap, akışlar, robots.txt ve eski URL sayfaları. |
| `scripts/verify.mjs` | Bağlantı, meta, şema, akış, sitemap ve varlık denetimi. |
| `.github/workflows/deploy.yml` | `main` push'ta build, doğrulama ve GitHub Pages yayını. |
| `.github/workflows/ci.yml` | Pull request'ler ve `main` dışı dallar için sadece build ve doğrulama. |
| `site.webmanifest` | Simgeler ve kısayollar içeren PWA manifesti. |
| `llms.txt` | Site ve içeriği hakkında LLM'ler için kısa bir genel bakış. |
| `robots.txt`, `sitemap.xml` | Tarayıcı politikası ve rota listesi. |
| `dist/` | Üretilen çıktı. Git tarafından yok sayılıyor ve CI'da üretiliyor. |

## Build hattı nasıl çalışıyor?

1. **Site verisini yükleme.** `build.mjs` içeride JSDOM çalıştırıp `config.js`, `routes.js`, `store.js` ve `data/` dosyalarını okur. Sonra uygulamaları, dağıtımları, kategorileri ve rehberleri toplar.
2. **Prerender.** Her sayfa türü ve dil için bir JSDOM penceresi açılır. Bu pencerede `history.replaceState` ve `LP.boot.render(page)` her kayıt için gerçek sayfa kodunu çalıştırır. Sonuç `document.documentElement.outerHTML` ile yazılır. Tarayıcının gördüğü işaretlemenin aynısı çıkar.
3. **Son işlem.** Sayfa içindeki varlık yolları köke göre mutlak hale gelir (`/assets/...`). Script'lere `defer` eklenir. Eski URL yönlendirme betiği `<head>` içine konur. RSS autodiscovery bağlantıları eklenir. Artık gereksiz olan "JavaScript gerekli" `<noscript>` notu kaldırılır.
4. **Dosyaları yazma.** `dist/` içine tüm HTML sayfaları, 1.538 URL'lik `sitemap.xml` ve `hreflang` alternatifleriyle `lastmod` değerleri, `robots.txt`, `feed.xml`, `tr/feed.xml`, `llms.txt`, `site.webmanifest`, gerekiyorsa `CNAME`, `.nojekyll`, eski URL yönlendirme sayfaları, `legacy-redirect.js` ve `assets/` kopyası yazılır.
5. **Doğrulama.** `verify.mjs` sitemap dosyalarının varlığını, canonical, hreflang, Open Graph, robots ve JSON-LD değerlerinin tutarlılığını, kırık iç bağlantı olup olmadığını, RSS ve sitemap XML'inin geçerliliğini ve statik varlıkların kaynak dosyalarla bayt bayt aynı olduğunu kontrol eder.

## Yerel geliştirme

Node.js 20 ya da üstü gerekiyor. CI Node 22 kullanıyor. GitHub Pages için başka bir araca gerek yok.

```bash
npm ci
npm run build
npm run verify
npm run preview
```

- `npm ci` bağımlılıkları kurar, yani `jsdom` ve `node-html-parser`.
- `npm run build` tüm sayfaları `dist/` içine üretir.
- `npm run verify` SEO, bağlantı, akış ve varlık kontrolü yapar.
- `npm run preview` `dist/` klasörünü http://localhost:8080 adresinden açar.

Birkaç not:

- Build yaklaşık 17-20 saniye sürüyor ve 1.539 HTML sayfası üretiyor.
- Kökteki `*.html` dosyaları geliştirme şablonu. Depo kökünü sunmak yerine `dist/` çıktısını önizle.
- Build `CNAME` dosyasını `assets/js/core/config.js` içindeki `LP.config.siteUrl` değerinden alıyor. Şu an `https://pickfoss.github.io`. Host `.github.io` ise `CNAME` dosyası hiç yazılmıyor. Başka bir alan adına geçersen bu değeri değiştir.
- Sitemap `lastmod` değerleri rehberlerde `published` ve `updated` tarihlerinden, diğer sayfalarda git geçmişinden geliyor. `fetch-depth: 0` olmadan yapılan shallow clone build tarihine düşer. Workflow tam geçmişi çekiyor.

## GitHub Pages'e ilk kurulum

1. Depoyu GitHub'a push et. `pickfoss-site` gibi bir isim olabilir. Varsayılan dal `main` kalsın.
2. Depo ayarlarından **Pages** bölümüne gir. **Build and deployment** altında **Source** kısmını **GitHub Actions** yap.
3. Build özel alan adları için `CNAME` dosyasını kendisi ayarlıyor. `pickfoss.github.io` için ekstra bir şey yapmana gerek yok.
4. Özel alan adı kullanıyorsan **Enforce HTTPS** seçeneğini aç.
5. `main` dalına push yap ya da **Actions → Deploy to GitHub Pages → Run workflow** ile başlat. Build ve doğrulama geçince site yayına giriyor.

Yayına girdikten sonra:

- `https://pickfoss.github.io/sitemap.xml` ve `https://pickfoss.github.io/robots.txt` açılmalı.
- `sitemap.xml` dosyasını Google Search Console ve Bing Webmaster Tools'a gönder. `https://pickfoss.github.io/` ve `https://pickfoss.github.io/tr/` adreslerini ekle.
- Eski `.html` adresleri 301 ile değil tarayıcıda yönleniyor. Search Console'da yeni adreslerin oturması birkaç hafta sürebilir. Ziyaretçiler yine doğru yere gidiyor.

## Yeni içerik ekleme

### Yeni rehber ya da makale

1. `assets/js/data/articles.js` içine yeni bir makale nesnesi ekle. İçinde `id`, `published`, `updated`, `title.tr` ve `title.en`, `summary.tr` ve `summary.en`, `level`, `tags`, `sections` ve ilgili alanlar olmalı. Var olan bir kaydı kopyalayıp düzenlemek en kolay yol. `id` küçük harf ASCII ve tireli olsun.
2. Yerelde `npm run build && npm run verify` çalıştır.
3. Commit'leyip `main` dalına push et.

GitHub Actions gerisini hallediyor:

- `/articles/{id}/` ve `/tr/articles/{id}/` sayfalarını tam HTML olarak üretir.
- `<title>`, meta açıklama, `og:type=article`, `article:published_time`, `article:modified_time`, `article:section`, `article:tag`, `Article` ve `BreadcrumbList` JSON-LD ile RSS öğesini ekler.
- Rehber listesi sayfalarındaki `ItemList` şemasını günceller.
- İki dildeki URL'yi alternatifleriyle `sitemap.xml` dosyasına ekler ve `feed.xml` ile `tr/feed.xml` dosyalarını yeniler.
- Siteyi yayınlar.

### Yeni uygulama, dağıtım ya da kategori

İlgili veri dosyasını düzenleyip push etmen yeterli. Yani `assets/js/data/apps/*.js`, `assets/js/data/distros.js` ya da `assets/js/data/categories.js`. Build yeni sayfaları, kategori listelerini, arama dizini kayıtlarını, sitemap kayıtlarını, akış öğelerini ve `ItemList` ya da `SoftwareApplication` JSON-LD verisini senin için üretir.

## Doğrulama ve kalite kontrolleri

`npm run verify` her build'den sonra şunlara bakıyor:

- 1.539 HTML sayfası (1.538 sitemap URL'si ve 404), 52.775 iç bağlantı, 123 statik varlık ve 1.539 JSON-LD bloğu.
- Her sayfada doğru `lang`, `<title>`, meta açıklama, `robots`, canonical, `hreflang` (`en`, `tr`, `x-default`), `og:url`, `og:title`, `og:description`, `og:image` ve `twitter:card`.
- Sayfaya özel JSON-LD: `SoftwareApplication`, `Article`, `CollectionPage` ve `SearchResultsPage` gibi.
- Sitemap `loc`, `lastmod` ve alternatif değerlerinin tutarlılığı ve dosya eşleşmesi. RSS geçerliliği. `robots.txt`. Yönlendirme sayfalarında `noindex, follow`.
- `assets/` altındaki her dosyanın `dist/assets/` kopyasıyla SHA-256 eşitliği. Bu statik katmanın değiştirilmeden kopyalandığını gösteriyor.

Geliştirme sırasında görsel kontrol için kaynak sayfaları ve `dist/` sayfalarını farklı portlarda sunup headless Firefox ile tam sayfa ekran görüntülerini karşılaştırabilirsin. En son 1280×900 masaüstü ve 390×844 mobil boyutta baktık. Koyu ve açık tema, İngilizce ve Türkçe, tüm sayfa türleri. Sonuç piksel piksel aynıydı.

## Teknik notlar

- `assets/js/core/routes.js` içindeki `LP.routes` temiz URL'leri çözer ve tüm iç bağlantıları `href(page, id, lang)` ile üretir. `legacyToClean` rehber içeriğindeki eski `.html` bağlantılarını çalışma anında temiz URL'ye çevirir.
- `LP.param` temiz URL'lerde `id`, `k` ve `lang` değerlerini yoldan okur. Eski sorgu parametreleri hâlâ çalışıyor.
- `seo.js` canonical ve şema URL'lerini her zaman `LP.config.siteUrl` üzerinden mutlak üretir. Böylece alt dizinlerde ve önizleme ortamlarında bozulmuyor.
- Build sırasında JSDOM'un gerçek bir `localStorage`'ı olmuyor. Dil ve tema varsayılan olarak İngilizce ve koyuya düşüyor. Gerçek tarayıcıda ilk açılışta görünen de bu.
- Arama sayfası Flathub API'sine istek atıyor. Ulaşamazsa 9 saniye sonra çevrimdışı sonuç görünümünü gösteriyor.

## Lisans

- Kaynak kodu (build betikleri, JavaScript, CSS, HTML şablonları ve araçlar) **GNU Genel Kamu Lisansı v2.0** ile lisanslanmıştır — bkz. [LICENSE](LICENSE).
- Site içeriği (rehberler, makaleler, açıklamalar, çeviriler ve veriler) **Creative Commons Attribution-ShareAlike 4.0 International** ile lisanslanmıştır — bkz. [LICENSE-CONTENT](LICENSE-CONTENT).
