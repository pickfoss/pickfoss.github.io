# PickFOSS — Açık Kaynak ve Özgür Yazılım Rehberi

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/README-English-0A4D47?style=for-the-badge&logo=googletranslate&logoColor=white" alt="English README"></a>
  <a href="https://pickfoss.org/"><img src="https://img.shields.io/badge/Live%20site-pickfoss.org-0A4D47?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Live site"></a>
  <a href="https://pickfoss.org/tr/"><img src="https://img.shields.io/badge/T%C3%BCrk%C3%A7e%20site-pickfoss.org%2Ftr%2F-C8102E?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Türkçe site"></a>
</p>

**İngilizce sürüm için** yukarıdaki **English README** düğmesine bas ya da [README.md](README.md) dosyasını aç.

PickFOSS açık kaynak ve özgür yazılım için bağımsız bir rehber; Linux dağıtımları, özel ROM'lar ve açık kaynak uygulamaları kapsar. İki dilli, Türkçe ve İngilizce. Şu an 1142 uygulama, 60 kurulum rehberiyle birlikte 60 dağıtım, 18 yazılım kategorisi, 68 uzun rehber, 32 ayrıntılı kullanım alanı (her biri kendi sayfasında), 12 soruluk hızlı testiyle 22 soruluk detaylı testi olan bir Linux seçici ve 16 özel ROM, 324 desteklenen telefon, 12 kategoride 926 açık kaynak mobil uygulama ile 15 soruluk ROM seçici içeren bir Mobil bölümü var. Bu depoda sitenin kaynağı ve build sırasında her sayfayı gerçek HTML'e çeviren statik site hattı duruyor.

Site GitHub Pages'te tamamen statik olarak yayınlanıyor. `main` dalına gelen her push'ta yeniden build alınıyor, çıktı kontrol ediliyor ve yayınlanıyor. Yeni bir rehber, uygulama, dağıtım ya da kullanım alanı eklediğinde sonraki build'de kendi prerender sayfası, sitemap kaydı, RSS öğesi ve schema.org verisi otomatik geliyor.

- Canlı site (İngilizce): https://pickfoss.org/
- Canlı site (Türkçe): https://pickfoss.org/tr/

## Sayılarla PickFOSS

| Ölçüt | Değer |
| --- | --- |
| Açık kaynak uygulama | 1142 |
| Linux dağıtımı | 60 |
| Yazılım kategorisi | 18 |
| Dağıtım kurulum rehberi | 60 (her dağıtım için bir tane) |
| Özel ROM | 16 |
| Desteklenen telefon | 324 (25 marka, 17 POCO X modeli dahil) |
| Mobil uygulama kategorisi | 12 |
| Açık kaynak mobil uygulama | 926 (F-Droid dizini ve resmî kaynaklardan) |
| Linux seçici sorusu | 12 hızlı veya 22 detaylı |
| ROM seçici sorusu | 15 |
| Ayrıntılı kullanım alanı | 32 (her biri için ayrı iki dilli sayfa) |
| Dil | 2 (İngilizce `/` altında, Türkçe `/tr/` altında) |
| İndekslenebilir prerender URL | 5.358 (2.679 rota × 2 dil) |
| Üretilen HTML sayfası | 5.359 (5.358 indekslenebilir sayfa ve `/404.html`) |
| Eski URL yönlendirme sayfası | 12 |

## Site turu

Her sayfanın ne verdiğine kısa bir bakış. Her İngilizce URL'nin Türkçesi `/tr/` altında aynı İngilizce slug ile duruyor.

| Sayfa | İngilizce | Türkçe | Ziyaretçi ne buluyor? |
| --- | --- | --- | --- |
| Ana sayfa | [`/`](https://pickfoss.org/) | [`/tr/`](https://pickfoss.org/tr/) | Kategori, uygulama ve dağıtım sayılarıyla açık kaynak sözünü gösteren canlı sayaçlar. Terminal tarzı kurulum demosu, Pardus rozeti, dağıtımlar, seçici ve uygulama araması için üç araç kartı, kategori ızgarası, Neden FOSS tanıtımı, öne çıkan uygulamalar, rehber paneli ve üç temel ilke. |
| Kategoriler | [`/categories/`](https://pickfoss.org/categories/) | [`/tr/categories/`](https://pickfoss.org/tr/categories/) | 18 yazılım kategorisinin hepsi. Kısa açıklamalar, alt kategori dağılımı ve uygulama sayıları var. Her kart ilgili kategori sayfasına gider. |
| Uygulamalar kataloğu | [`/apps/`](https://pickfoss.org/apps/) | [`/tr/apps/`](https://pickfoss.org/tr/apps/) | 1142 açık kaynak uygulama tek sayfada. Anında arama, 18 kategorilik filtre çipleri ve uygulama detay sayfalarına bağlantılar; `?q=` ve `?category=` desteklenir. |
| Kategori detayı | `/categories/{category-id}/` | `/tr/categories/{category-id}/` | Kategori tanıtımı, alt kategori gezinmesi ve o kategorideki tüm uygulamalar. Her uygulamada özet, lisans, tür etiketi ve detay sayfasına bağlantı var. Ayrıca boş durum ve breadcrumb da var. |
| Uygulama detayı | `/apps/{app-id}/` | `/tr/apps/{app-id}/` | Uygulama özeti, lisans ve tür bilgisi, hızlı başlangıç adımları ve ipuçları, uygun paketleme yöntemleri için doğrulanmış kurulum komutları (APT, DNF, Flatpak, snap, pip, Cargo, Docker, betik veya kaynak), kopyalama düğmeleri, resmi site ve doküman bağlantıları, benzer uygulamalar ve `SoftwareApplication` yapılandırılmış verisi. |
| Arama | [`/search/`](https://pickfoss.org/search/) | [`/tr/search/`](https://pickfoss.org/tr/search/) | Katalog ve Flathub üzerinde anında arama. Uygulama bilgileri, doğrulanmış ve katalog rozetleri, geliştirici ve lisans bilgisi, kurulum komutları, PickFOSS rehber sayfasına bağlantı ve tescilli araçlar için açık kaynak alternatifleri gösterilir. Flathub'a ulaşılamazsa çevrimdışı görünüme düşer. `?q=` sorguları çalışır. |
| Dağıtımlar | [`/distros/`](https://pickfoss.org/distros/) | [`/tr/distros/`](https://pickfoss.org/tr/distros/) | 60 dağıtımın hepsi. Taban, paket yöneticisi, masaüstü, sürüm modeli, kolaylık puanı ve kimler için uygun etiketleri var. Tümü, yeni başlayan, rolling, kurumsal, gizlilik ve oyun için hızlı filtreler. Ayrıca arama, önerilen dağıtımlar karuseli, Pardus rozeti ve seçici bağlantısı. |
| Dağıtım detayı | `/distros/{distro-id}/` | `/tr/distros/{distro-id}/` | Genel bakış, dağıtımın kimler için uygun olduğu, öne çıkan özellikler, ilk adım tavsiyesi, teknik özellikler, resmi site, benzer dağıtımlar, seçiciye yönlendirme ve kurulum rehberi bağlantısı. |
| Dağıtım kurulum rehberi | `/distros/{distro-id}/install/` | `/tr/distros/{distro-id}/install/` | Her dağıtım için adım adım kurulum rehberi: indirme ve doğrulama, USB medyası, kurulum adımları, sürücüler, paket yöneticisi komutları, önerilen uygulamalar, kurulum sonrası kontrol listesi, sorun giderme ve resmi kaynaklar. |
| Linuxunu Seç | [`/chooser/`](https://pickfoss.org/chooser/) | [`/tr/chooser/`](https://pickfoss.org/tr/chooser/) | İki seçenek var: 12 soruluk hızlı test ya da 22 soruluk detaylı test. İkisi de taban dağıtım ve init sistemi tercihlerini sorar; detaylı mod ayrıca paket yöneticisi, özelleştirme, özgür yazılım politikası, yeni donanım, oyun, bakım ve görme engeli dahil erişilebilirlik soruları ekler. İkisi de en uygun beş dağıtımı gerekçeleriyle sıralar; seçilen her yanıt Öncelikli veya Önceliğim Değil olarak işaretlenip sıralamada ağırlıklandırılabilir ve her sonucun bir paylaş düğmesi vardır; bu düğme PickFOSS logolu kart ile aynı sonucu açan bağlantı üretir. |
| Neden FOSS? | [`/why/`](https://pickfoss.org/why/) | [`/tr/why/`](https://pickfoss.org/tr/why/) | On iki bağlantılı bölüm: `#open-source` (terimler, tanımlar ve açık kaynakla karıştırılan kavramlar), `#why-it-matters` (dokuz fayda, dört özgürlük ve on satırlık kapalı/açık kaynak karşılaştırması), `#closed-source` (kapalı kaynak ekosistemlerin yedi yapısal riski, gerçek dünyadan dersler, dengeli bakış ve etkileşimli öz değerlendirme), `#public-sector` (bağımsızlık ve altı kamu alım ilkesi), `#linux` (bileşenler ve dağıtım aileleri), `#pardus`, `#choosing` (önerilen seçimler ve ihtiyaca göre hızlı seçim), `#myths` (yedi efsane ve gerçek), `#everyday` (bir haftada özgür yazılım), `#contribute`, `#getting-started` ve `#faq` (SSS yapılandırılmış verisiyle). |
| Rehberler | [`/articles/`](https://pickfoss.org/articles/) | [`/tr/articles/`](https://pickfoss.org/tr/articles/) | Rehber kütüphanesi. Sabitlenmiş rehberler en üstte. Seviye rozetleri, okuma süreleri ve öne çıkan rehber paneli var. Uygulama ve dağıtım sayfalarına bağlantı verir. |
| Rehber detayı | `/articles/{article-id}/` | `/tr/articles/{article-id}/` | Breadcrumb, başlık, seviye, okuma süresi, yayın ve güncelleme tarihleri, öne çıkan maddeler, içindekiler, tam metin, kopyalanabilir kod blokları, tablolar, çağrı kutuları, gömülü videolar, dış kaynaklar, kaynakça, ilgili rehberler ve `Article` ile `BreadcrumbList` yapılandırılmış verisi. |
| Kullanım alanları | [`/use-cases/`](https://pickfoss.org/use-cases/) | [`/tr/use-cases/`](https://pickfoss.org/tr/use-cases/) | Meslek, sektör ve amaçlara göre 32 ayrıntılı başlangıç paketi; arama ve grup filtreleri. Her kart kendi ayrı sayfasına gider; üst bölümde katalog sayaçları tekrarlanmadan 32 ayrıntılı kullanım alanı vurgulanır. |
| Kullanım alanı detayı | `/use-cases/{use-case-id}/` | `/tr/use-cases/{use-case-id}/` | İki dilli tam paket: 4 paragraf genel bakış ve 6 hedef, 6 önerilen dağıtım, 14-18 açık kaynak uygulama ve doğrulanmış kurulum komutları, 6 ek araç, 12 adımlı geçiş rehberi, 6 hızlı başlangıç komutu, 10 maddelik kontrol listesi, 6 tuzak, 8-12 ilgili rehber, 6 kategori, 6 ilgili paket, diğer 31 kullanım alanına bağlantılar ve `Article` ile `BreadcrumbList` JSON-LD. |
| Mobil ve Özel ROM'lar | [`/mobile/`](https://pickfoss.org/mobile/) | [`/tr/mobile/`](https://pickfoss.org/tr/mobile/) | Canlı sayaçlar (ROM, telefon, kategori, uygulama), Mobil araçlar, F-Droid ve türev istemci bilgisi, 12 mobil uygulama kategorisi, önerilen uygulamalar, öne çıkan ROM'lar, güncel ROM'lar, marka kısayolları ve ROM seçici tanıtımı. |
| Özel ROM'lar | [`/mobile/roms/`](https://pickfoss.org/mobile/roms/) | [`/tr/mobile/roms/`](https://pickfoss.org/tr/mobile/roms/) | 16 özel ROM'un tamamı; arama ve gizlilik, güvenlik, özelleştirme, Google'sız, Pixel benzeri, oyun ve aktif projeler filtreleriyle. |
| Özel ROM detayı | `/mobile/roms/{rom-id}/` | `/tr/mobile/roms/{rom-id}/` | Kaynak ve lisans atıflı gerçek ekran görüntüsü galerisi, genel bakış, artılar ve eksiler, puanlar, aranabilir desteklenen telefonlar, kurulum notu, uyarılar, bağlantılar, benzer ROM'lar ve `SoftwareApplication` yapılandırılmış verisi. |
| Desteklenen telefonlar | [`/mobile/devices/`](https://pickfoss.org/mobile/devices/) | [`/tr/mobile/devices/`](https://pickfoss.org/tr/mobile/devices/) | Marka ikonu butonları, arama, ROM desteği filtresi ve çıkış yılı filtresiyle 324 telefon. |
| Telefon detayı | `/mobile/devices/{device-id}/` | `/tr/mobile/devices/{device-id}/` | Ayrıntılı teknik özellikler, resmi desteklenen özel ROM'lar, atıflı gerçek cihaz görseli, kurulum uyarıları, aynı markadan telefonlar ve `Product` yapılandırılmış verisi. |
| Mobil uygulamalar | [`/mobile/apps/`](https://pickfoss.org/mobile/apps/) | [`/tr/mobile/apps/`](https://pickfoss.org/tr/mobile/apps/) | F-Droid ve resmî kaynaklardan seçilmiş 12 kategoride 926 açık kaynak Android uygulaması; arama, kategori filtreleri, lisanslar, kaynak kodu bağlantıları ve F-Droid sayfaları. |
| Mobil uygulama detayı | `/mobile/apps/{app-id}/` | `/tr/mobile/apps/{app-id}/` | Uygulama özeti, kategori, lisans, kaynak kodu, web sitesi, F-Droid bağlantısı, kurulum notu ve aynı kategoriden ilgili uygulamalar. |
| ROM seçici | [`/mobile/chooser/`](https://pickfoss.org/mobile/chooser/) | [`/tr/mobile/chooser/`](https://pickfoss.org/tr/mobile/chooser/) | En uygun beş ROM'u gerekçeleriyle sıralayan 15 soruluk test; en fazla 3 öncelik, 2 arayüz tarzı ve 2 Google servis tercihi seçilebilir, yanıtlar Öncelikli veya Önceliğim Değil olarak işaretlenebilir; PickFOSS logolu paylaşım kartı (PNG indirme), kopyalanabilir sonuç bağlantısı ve yerel paylaşım. |
| Mobil görsel kaynakları | [`/mobile/credits/`](https://pickfoss.org/mobile/credits/) | [`/tr/mobile/credits/`](https://pickfoss.org/tr/mobile/credits/) | Mobil bölümündeki tüm ROM ekran görüntüleri, telefon görselleri, marka ikonları ve uygulama ikonları için kaynak, yazar, lisans ve telif bildirimi. |
| Hakkında | [`/about/`](https://pickfoss.org/about/) | [`/tr/about/`](https://pickfoss.org/tr/about/) | Amaç, Kullanım Alanları kartı dahil özellik kartları, özgür yazılım tanımı ve faydaları, Pardus ve kamu sektörü bağlamı, yöntem, kaynaklar (FSF, GNU, OSI), ikonlar ve kaynaklar ile katkı bilgileri. |
| Geliştiriciler | [`/developers/`](https://pickfoss.org/developers/) | [`/tr/developers/`](https://pickfoss.org/tr/developers/) | PickFOSS ekibi ve ne yaptıkları. |
| 404 | `/404.html` | bilinmeyen yollarda gösterilir | Rehbere dönüş bağlantıları olan basit bir bulunamadı sayfası. `noindex` olarak işaretli. |

### Rehber kütüphanesi

Rehberler İngilizce ve Türkçe olarak yayınlanıyor ve zamanla yenileri ekleniyor. Sabitlenmiş rehberler listede en üstte duruyor. İşte birkaç örnek:

| Rehber | İngilizce | Türkçe | Seviye | Kapsam |
| --- | --- | --- | --- | --- |
| Linux kurulum rehberi | [`/articles/linux-installation-guide/`](https://pickfoss.org/articles/linux-installation-guide/) | [`/tr/articles/linux-installation-guide/`](https://pickfoss.org/tr/articles/linux-installation-guide/) | Başlangıç | Linux kurulumuna dair uzun bir başlangıç rehberi. USB yazma araçları, dağıtım seçimi, ISO doğrulama, Secure Boot, disk izinleri, canlı USB, ikili önyükleme, ilk açılış ve sorun giderme. |
| Linux'u kurduktan sonra: ilk 10 adım | [`/articles/linux-post-install-first-10-steps/`](https://pickfoss.org/articles/linux-post-install-first-10-steps/) | [`/tr/articles/linux-post-install-first-10-steps/`](https://pickfoss.org/tr/articles/linux-post-install-first-10-steps/) | Başlangıç | Güncellemeler, sürücüler, dil ve klavye, Flatpak ve Flathub, temel uygulamalar, terminale başlangıç, dosya sistemi, yedekleme, güvenlik ve gizlilik, Windows karşılıkları. |
| Açık kaynak yapay zekayı kendi bilgisayarında çalıştırma | [`/articles/run-open-source-ai-locally/`](https://pickfoss.org/articles/run-open-source-ai-locally/) | [`/tr/articles/run-open-source-ai-locally/`](https://pickfoss.org/tr/articles/run-open-source-ai-locally/) | Başlangıç | Açık kaynak modelleri yerelde çalıştırmaya dair 15 dakikalık bir rehber. Donanım ve RAM ya da VRAM planlama, açık ağırlık lisansları, Ollama, llama.cpp, Jan, GPT4All, AnythingLLM, Open WebUI, kuantizasyon, kendi belgelerinle RAG ve güvenlik. |
| Kendi ev sunucunu kur | [`/articles/build-your-own-home-server/`](https://pickfoss.org/articles/build-your-own-home-server/) | [`/tr/articles/build-your-own-home-server/`](https://pickfoss.org/tr/articles/build-your-own-home-server/) | Başlangıç | Eski bir PC, mini PC ya da Raspberry Pi ile açık kaynak ev sunucusu kurmaya dair 38 dakikalık rehber. Donanım planlama, Debian ve Ubuntu kurulumu, SSH güvenliği, Docker Compose, Nextcloud, Immich, Pi-hole, Jellyfin, Vaultwarden, Tailscale ve WireGuard, Caddy HTTPS, 3-2-1 yedekleme, güncellemeler ve güvenlik. |
| Linux oyun rehberi | [`/articles/linux-gaming-guide/`](https://pickfoss.org/articles/linux-gaming-guide/) | [`/tr/articles/linux-gaming-guide/`](https://pickfoss.org/tr/articles/linux-gaming-guide/) | Başlangıç | Linux'ta oyun oynamaya dair 34 dakikalık rehber. Steam ve Steam Play, Proton sürümleri, Wine 11 ve önekler, Protontricks, Lutris, Heroic Games Launcher, Bottles, MangoHud, GameMode ve Gamescope, Bazzite ile CachyOS ve Nobara karşılaştırması, anti-cheat gerçeği ve sorun giderme. |
| Gizlilik ve güvenlik rehberi | [`/articles/privacy-and-security-guide/`](https://pickfoss.org/articles/privacy-and-security-guide/) | [`/tr/articles/privacy-and-security-guide/`](https://pickfoss.org/tr/articles/privacy-and-security-guide/) | Orta | Verinden donanıma kadar gizliliğe dair 41 dakikalık rehber. Tehdit modelleme, veri envanteri, parola yöneticileri ve 2FA ya da passkey, tarayıcı ve arama motoru sertleştirme, e-posta ve mesajlaşma, işletim sistemi telemetrisi, DNS ile VPN ve Tor, disk ve dosya şifreleme, ağ güvenliği, izolasyon, telefonlar, sosyal medya, yedekler, güvenli imha, fiziksel ve donanım güvenliği, olay yönetimi. |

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
| [Yapay Zeka ve LLM](https://pickfoss.org/tr/categories/ai/) | Yerel çalıştırma ortamları, sohbet arayüzleri, görsel üretim, makine öğrenmesi araçları |
| [Ağ ve Sunucular](https://pickfoss.org/tr/categories/networking/) | Uzak erişim, ağ analizi, web sunucuları ve proxy, izleme ve otomasyon |
| [İnternet ve İletişim](https://pickfoss.org/tr/categories/internet/) | Tarayıcılar, e-posta, mesajlaşma, torrent ve RSS |
| [Ofis ve Üretkenlik](https://pickfoss.org/tr/categories/office/) | Ofis paketleri, notlar ve bilgi yönetimi, PDF araçları, planlama ve finans |
| [3B ve Görselleştirme](https://pickfoss.org/tr/categories/graphics3d/) | Modelleme ve animasyon, CAD ve mühendislik, görselleştirme |
| [Hacking ve Sızma Testi](https://pickfoss.org/tr/categories/hacking/) | Keşif ve tarama, sömürü ve parola denetimi, adli analiz ve tersine mühendislik |
| [Eğitim ve Bilim](https://pickfoss.org/tr/categories/education/) | Öğrenme ve çalışma, bilim ve matematik, başvuru kaynakları ve sözlükler |
| [Sanallaştırma ve Bulut](https://pickfoss.org/tr/categories/virtualization/) | Hipervizörler ve sanal makineler, konteynerler ve orkestrasyon, bulut ve kendi sunucunu barındırma |
| [Haritalar ve Coğrafi Veri](https://pickfoss.org/tr/categories/maps/) | Navigasyon ve harita görüntüleyiciler, CBS ve mekânsal analiz, OpenStreetMap ve saha haritacılığı |
| [Akıllı Ev ve IoT](https://pickfoss.org/tr/categories/smarthome/) | Otomasyon ve merkezler, cihaz yazılımı ve sensörler, kamera, ses ve güvenlik |
| [Kişisel Sağlık ve Takip](https://pickfoss.org/tr/categories/health/) | Spor ve aktivite, sağlık ve alışkanlık takibi, tıbbi kayıt ve görüntüleme |

İngilizce kategori sayfaları kökte aynı slug ile duruyor, örnek olarak `/categories/terminal/`. Tüm slug'lar iki dilde de İngilizce. Sadece `/tr/` öneki değişiyor.

## Öne çıkanlar

- **Prerender:** her URL build sırasında tam HTML olarak yazılıyor. Arama motorları JavaScript çalıştırmadan içeriğin tamamını görüyor. Tarayıcıda görünüm aynı. CSS, fontlar, tema ve işaretleme değişmiyor.
- **Temiz URL'ler:** normal sayfalarda sorgu dizesi yok (`/apps/firefox/`, `/categories/`). İngilizce kökte, Türkçe `/tr/` altında. Tüm yol parçaları ve slug'lar iki dilde de İngilizce.
- **SEO:** benzersiz başlık ve meta açıklamalar, kendine referans veren canonical URL'ler, `hreflang` (`en`, `tr`, `x-default`), Open Graph ve Twitter kartları, `article:*` meta etiketleri, JSON-LD (WebSite, Organization, WebPage, CollectionPage, BreadcrumbList, ItemList, offers içeren SoftwareApplication ve Article), `robots.txt`, 5.358 URL'lik `sitemap.xml`, iki dilli RSS akışları ve `llms.txt`.
- **Kullanım alanları:** Her biri kendi sayfasında 32 ayrıntılı iki dilli başlangıç paketi: 6 önerilen dağıtım, doğrulanmış kurulum komutlarıyla 14-18 uygulama, 6 ek araç, 12 adımlı geçiş rehberi, 6 hızlı başlangıç komutu, 10 maddelik kontrol listesi, 6 tuzak, 8-12 ilgili rehber, 6 kategori, 6 ilgili paket ve diğer tüm kullanım alanlarına bağlantılar.
- **Mobil bölümü:** Gerçek ekran görüntüleri ve atıflarıyla 16 özel ROM, marka ikonları ve filtreleriyle 324 telefon, F-Droid istemci ve türev bilgisiyle 12 kategoride 926 açık kaynak mobil uygulama ve indirilebilir PNG paylaşım kartı ile paylaşılabilir sonuç bağlantısı sunan 15 soruluk ROM seçici.
- **Tema ayarlayıcı:** üst çubuktaki palet menüsü açık ve koyu mod ile altı renk teması (Turkuaz & Kehribar, Lavanta & Gül, Okyanus & Mercan, Orman & Altın, Gül & Turkuaz, Füme & Bakır) arasında geçiş yapar. Seçim tüm sayfalarda ve iki dilde kayıtlı kalır, sayfa açılışında titreme olmaz.
- **Eski URL desteği:** `app.html?id=...`, `category.html?k=...` ve `index.html?lang=tr` gibi eski adresler hâlâ çalışıyor. `noindex, follow` bir sayfaya düşüyor oradan temiz adrese gidiyorsun. GitHub Pages sunucu tarafında 301 gönderemediği için yönlendirme tarayıcıda oluyor.
- **Sürekli teslim:** `main` dalına her push'ta GitHub Actions build alıyor, doğruluyor ve yayınlıyor.
- **Statik varlıklar yerinde kalıyor:** `assets/` altındaki dosyalar `dist/` içine bayt bayt kopyalanıyor. Doğrulama betiği her build'de SHA-256 kontrolü yapıyor.

## URL yapısı

İngilizce kökte:

| Sayfa | URL |
| --- | --- |
| Ana sayfa | `/` |
| Kategoriler | `/categories/` |
| Uygulamalar kataloğu | `/apps/` (`?q=...`, `?category=...` destekler) |
| Kategori | `/categories/{category-id}/` |
| Uygulama | `/apps/{app-id}/` |
| Arama | `/search/` (`?q=...` destekler) |
| Dağıtımlar | `/distros/` |
| Dağıtım | `/distros/{distro-id}/` |
| Dağıtım kurulum rehberi | `/distros/{distro-id}/install/` |
| Seçici | `/chooser/` |
| Neden FOSS? | `/why/` |
| Hakkında | `/about/` |
| Geliştiriciler | `/developers/` |
| Rehberler | `/articles/` |
| Rehber | `/articles/{article-id}/` |
| Kullanım alanları | `/use-cases/` |
| Kullanım alanı | `/use-cases/{use-case-id}/` |
| Mobil ana sayfa | `/mobile/` |
| Özel ROM'lar | `/mobile/roms/` |
| Özel ROM | `/mobile/roms/{rom-id}/` |
| Desteklenen telefonlar | `/mobile/devices/` |
| Telefon | `/mobile/devices/{device-id}/` |
| Mobil uygulamalar | `/mobile/apps/` |
| Mobil uygulama | `/mobile/apps/{app-id}/` |
| ROM seçici | `/mobile/chooser/` |
| Mobil görsel kaynakları | `/mobile/credits/` |
| 404 | `/404.html` |

Türkçe `/tr/` altında ve tüm parçalar İngilizce:

| Sayfa | URL |
| --- | --- |
| Ana sayfa | `/tr/` |
| Kategoriler | `/tr/categories/` |
| Uygulamalar kataloğu | `/tr/apps/` (`?q=...`, `?category=...` destekler) |
| Kategori | `/tr/categories/{category-id}/` |
| Uygulama | `/tr/apps/{app-id}/` |
| Arama | `/tr/search/` (`?q=...` destekler) |
| Dağıtımlar | `/tr/distros/` |
| Dağıtım | `/tr/distros/{distro-id}/` |
| Dağıtım kurulum rehberi | `/tr/distros/{distro-id}/install/` |
| Seçici | `/tr/chooser/` |
| Neden FOSS? | `/tr/why/` |
| Hakkında | `/tr/about/` |
| Geliştiriciler | `/tr/developers/` |
| Rehberler | `/tr/articles/` |
| Rehber | `/tr/articles/{article-id}/` |
| Kullanım alanları | `/tr/use-cases/` |
| Kullanım alanı | `/tr/use-cases/{use-case-id}/` |
| Mobil ana sayfa | `/tr/mobile/` |
| Özel ROM'lar | `/tr/mobile/roms/` |
| Özel ROM | `/tr/mobile/roms/{rom-id}/` |
| Desteklenen telefonlar | `/tr/mobile/devices/` |
| Telefon | `/tr/mobile/devices/{device-id}/` |
| Mobil uygulamalar | `/tr/mobile/apps/` |
| Mobil uygulama | `/tr/mobile/apps/{app-id}/` |
| ROM seçici | `/tr/mobile/chooser/` |
| Mobil görsel kaynakları | `/tr/mobile/credits/` |

Her sayfa iki dilde de var. 2.679 rota çarpı 2 eşittir 5.358 indekslenebilir URL. Üstüne `/404.html` ve 12 eski URL yönlendirme sayfası ekleniyor.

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
| `assets/js/data/apps/*.js` | Kategoriye göre gruplanmış uygulama kataloğu. Toplam 1142 uygulama. |
| `assets/js/data/distros.js` | Dağıtım kataloğu ve karşılaştırma verileri. 60 dağıtım. |
| `assets/js/data/categories.js` | Alt kategorileriyle 18 kategori. |
| `assets/js/data/articles/*.js` | Uzun rehberlerin iki dilli içeriği ve meta verileri; her rehber kimliği için ayrı bir modül. |
| `assets/js/data/developers.js` | Proje üyeleri. |
| `assets/js/data/flatpak.js` | Arama için Flathub yardımcı verileri. |
| `assets/js/data/ui.js` | İngilizce ve Türkçe arayüz metinleri ile Linux seçici soruları. |
| `assets/js/data/mobile-ui.js` | Mobil bölümünün İngilizce ve Türkçe arayüz metinleri, 15 soruluk ROM seçici soruları ve paylaşım kartı metinleri. |
| `assets/js/data/mobile-roms.js` | İki dilli açıklamaları, puanları, özellikleri ve atıflı gerçek ekran görüntüleriyle 16 özel ROM. |
| `assets/js/data/mobile-devices.js` | Teknik özellikleri, gerçek cihaz görselleri, görsel atıfları ve desteklenen ROM bağlantılarıyla 324 telefon. |
| `assets/js/data/mobile-brands.js` | İkon yolları ve ikon atıflarıyla 25 marka kaydı. |
| `assets/js/data/mobile-apps.js`, `assets/js/data/mobile-app-categories.js` | F-Droid ve resmî kaynaklardan 926 açık kaynak mobil uygulama ve 12 kategorisi. |
| `assets/js/data/distro-guides/*.js` | 60 Linux dağıtımının tamamı için kurulum rehberi verileri. |
| `assets/js/data/use-cases-*.js` | Dağıtım, uygulama, adım, komut ve kontrol listesi verileriyle 32 ayrıntılı iki dilli kullanım alanı. |
| `assets/img/mobile/` | Mobil bölümünde kullanılan gerçek ROM ekran görüntüleri, telefon görselleri, marka ikonları ve uygulama ikonları. |
| `assets/js/pages/` | Sayfa modülleri: home, categories, category, app, search, distros, distro, distro-install, chooser, articles, article, why, about, developers, not-found, mobile, mobile-roms, mobile-rom, mobile-devices, mobile-device, mobile-apps, mobile-app, mobile-chooser, mobile-credits, usecases ve use-case. |
| `scripts/build.mjs` | JSDOM prerender hattı, sitemap, akışlar, robots.txt ve eski URL sayfaları. |
| `scripts/verify.mjs` | Bağlantı, meta, şema, akış, sitemap ve varlık denetimi. |
| `.github/workflows/deploy.yml` | `main` push'ta build, doğrulama ve GitHub Pages yayını. |
| `.github/workflows/ci.yml` | Pull request'ler ve `main` dışı dallar için sadece build ve doğrulama. |
| `site.webmanifest` | Simgeler ve kısayollar içeren PWA manifesti. |
| `llms.txt` | Site ve içeriği hakkında LLM'ler için kısa bir genel bakış. |
| `robots.txt`, `sitemap.xml` | Tarayıcı politikası ve rota listesi. |
| `dist/` | Üretilen çıktı. Git tarafından yok sayılıyor ve CI'da üretiliyor. |

## Build hattı nasıl çalışıyor?

1. **Site verisini yükleme.** `build.mjs` içeride JSDOM çalıştırıp `config.js`, `routes.js`, `store.js` ve `data/` dosyalarını okur. Sonra uygulamaları, dağıtımları, kategorileri, rehberleri, dağıtım kurulum rehberlerini, mobil ROM, telefon, marka ve uygulama verilerini ve kullanım alanlarını toplar.
2. **Prerender.** Her sayfa türü ve dil için bir JSDOM penceresi açılır. Bu pencerede `history.replaceState` ve `LP.boot.render(page)` her kayıt için gerçek sayfa kodunu çalıştırır. Sonuç `document.documentElement.outerHTML` ile yazılır. Tarayıcının gördüğü işaretlemenin aynısı çıkar.
3. **Son işlem.** Sayfa içindeki varlık yolları köke göre mutlak hale gelir (`/assets/...`). Script'lere `defer` eklenir. Eski URL yönlendirme betiği `<head>` içine konur. RSS autodiscovery bağlantıları eklenir. Artık gereksiz olan "JavaScript gerekli" `<noscript>` notu kaldırılır.
4. **Dosyaları yazma.** `dist/` içine tüm HTML sayfaları, 5.358 URL'lik `sitemap.xml` ve `hreflang` alternatifleriyle `lastmod` değerleri, `robots.txt`, `feed.xml`, `tr/feed.xml`, `llms.txt`, `site.webmanifest`, gerekiyorsa `CNAME`, `.nojekyll`, eski URL yönlendirme sayfaları, `legacy-redirect.js` ve `assets/` kopyası yazılır.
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

- Build yaklaşık on dakika sürüyor ve 5.359 HTML sayfası üretiyor.
- Kökteki `*.html` dosyaları geliştirme şablonu. Depo kökünü sunmak yerine `dist/` çıktısını önizle.
- Build `CNAME` dosyasını `assets/js/core/config.js` içindeki `LP.config.siteUrl` değerinden alıyor. Şu an `https://pickfoss.org`. Host `.github.io` ise `CNAME` dosyası hiç yazılmıyor. Başka bir alan adına geçersen bu değeri değiştir.
- Sitemap `lastmod` değerleri rehberlerde `published` ve `updated` tarihlerinden, diğer sayfalarda git geçmişinden geliyor. `fetch-depth: 0` olmadan yapılan shallow clone build tarihine düşer. Workflow tam geçmişi çekiyor.

## GitHub Pages'e ilk kurulum

1. Depoyu GitHub'a push et. `pickfoss-site` gibi bir isim olabilir. Varsayılan dal `main` kalsın.
2. Depo ayarlarından **Pages** bölümüne gir. **Build and deployment** altında **Source** kısmını **GitHub Actions** yap.
3. Build özel alan adları için `CNAME` dosyasını kendisi ayarlıyor. `pickfoss.org` için ekstra bir şey yapmana gerek yok.
4. Özel alan adı kullanıyorsan **Enforce HTTPS** seçeneğini aç.
5. `main` dalına push yap ya da **Actions → Deploy to GitHub Pages → Run workflow** ile başlat. Build ve doğrulama geçince site yayına giriyor.

Yayına girdikten sonra:

- `https://pickfoss.org/sitemap.xml` ve `https://pickfoss.org/robots.txt` açılmalı.
- `sitemap.xml` dosyasını Google Search Console ve Bing Webmaster Tools'a gönder. `https://pickfoss.org/` ve `https://pickfoss.org/tr/` adreslerini ekle.
- Eski `.html` adresleri 301 ile değil tarayıcıda yönleniyor. Search Console'da yeni adreslerin oturması birkaç hafta sürebilir. Ziyaretçiler yine doğru yere gidiyor.

## Yeni içerik ekleme

### Yeni rehber ya da makale

1. `assets/js/data/articles/{id}.js` konumunda yeni bir rehber modülü ekle; dosya adı rehberin `id` değeriyle aynı olmalı ve betik etiketini `index.html`, `articles.html` ve `article.html` dosyalarına aynı sırayla ekle. İçinde `id`, `published`, `updated`, `title.tr` ve `title.en`, `summary.tr` ve `summary.en`, `level`, `tags`, `sections` ve ilgili alanlar olmalı. Var olan bir modülü kopyalayıp düzenlemek en kolay yol. `id` küçük harf ASCII ve tireli olsun.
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

### Yeni mobil ROM, telefon, mobil uygulama ya da kurulum rehberi

- **Özel ROM:** `assets/js/data/mobile-roms.js` içine iki dilli metinler, puanlar, özellikler ve ekran görüntüsü atıflarıyla yeni bir kayıt ekle. Görseller `assets/img/mobile/roms/{id}/` altına konur; kaynak, yazar ve lisans bilgisi zorunludur.
- **Telefon:** `assets/js/data/mobile-devices.js` içine teknik özellikler, görsel atfı ve desteklenen ROM kimlikleriyle kayıt ekle; gerçek görseli `assets/img/mobile/devices/{id}.webp` olarak koy.
- **Mobil uygulama:** `assets/js/data/mobile-apps.js` içine kayıt ekle; kategori `assets/js/data/mobile-app-categories.js` dosyasından gelir. Uygulamalar açık kaynak olmalı ve lisans ile kaynak bağlantısı içermelidir.
- **Dağıtım kurulum rehberi:** `assets/js/data/distro-guides/` altındaki ilgili dosyayı düzenle ya da dağıtım için yeni bir rehber nesnesi ekle; build her iki dilde `/distros/{id}/install/` sayfasını üretir.

### Yeni kullanım alanı

`assets/js/data/use-cases-public.js`, `use-cases-society.js`, `use-cases-tech.js` veya `use-cases-creative.js` dosyalarından ilgili grubu düzenle. Her alanda `tr` ve `en` metni bulundur, mevcut uygulama, dağıtım, makale, kategori ve kullanım alanı kimliklerini kullan ve sayıları build öncesi kontrol et. Build yeni kartı `/use-cases/` sayfasına ekler, `/use-cases/{id}/` ve `/tr/use-cases/{id}/` sayfalarını tam meta ve şemayla üretir ve sitemap'i otomatik günceller.

Her değişiklikten sonra `npm run build && npm run verify` çalıştır.

## Doğrulama ve kalite kontrolleri

`npm run verify` her build'den sonra şunlara bakıyor:

- 5.359 HTML sayfası (5.358 sitemap URL'si ve 404), 246.190 iç bağlantı, 1.971 statik varlık ve 5.359 JSON-LD bloğu.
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
- Kullanım alanı rotaları `/use-cases/` altında temiz URL'lerdir: `/use-cases/` ana sayfa, `/use-cases/{use-case-id}/` ise iki dilde detay sayfasıdır. Her detay sayfası diğer 31 kullanım alanını listeler ve ana sayfaya geri bağlantı verir.
- Mobil rotalar `/mobile/` altındaki iç içe temiz URL'lerdir (`/mobile/roms/{id}/`, `/mobile/devices/{id}/`, `/mobile/apps/{id}/`). Hepsi `LP.routes.href` ile üretilir ve `LP.routes.parsePath` tarafından çözülür.
- ROM seçici 15 sorudan oluşur; cevapları oturumda ve paylaşılabilir `?a=` bağlantısında saklar. Paylaşım modalı Linux seçicisiyle aynı arayüzü kullanır ve canvas üzerinde PickFOSS logolu PNG kartı oluşturur.
- Mobil uygulama verileri F-Droid dizininden gelir; uygulama ikonları geliştiricilerine aittir ve Mobil kaynaklar sayfasında belirtilir. ROM ekran görüntüleri ve telefon görselleri görsel başına kaynak, yazar ve lisans bilgisi taşır.

## Lisans

- Kaynak kodu (build betikleri, JavaScript, CSS, HTML şablonları ve araçlar) **GNU Genel Kamu Lisansı v2.0** ile lisanslanmıştır — bkz. [LICENSE](LICENSE).
- Site içeriği (rehberler, makaleler, açıklamalar, çeviriler ve veriler) **Creative Commons Attribution-ShareAlike 4.0 International** ile lisanslanmıştır — bkz. [LICENSE-CONTENT](LICENSE-CONTENT).
