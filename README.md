# PickFOSS — Statik, Prerender Edilmiş Site (GitHub Pages)

PickFOSS; 555 açık kaynak uygulama, 60 Linux dağıtımı, 15 yazılım kategorisi, 8 rehber ve 12 soruluk dağıtım seçicisi için iki dilli (İngilizce + Türkçe) bir rehberdir. Bu depo, sitenin kaynak kodunu ve **build sırasında tüm sayfaları gerçek HTML olarak üreten** statik site hattını içerir.

Site GitHub Pages'e **tamamen statik** olarak yayınlanır. Her `main` push'unda GitHub Actions siteyi yeniden üretir, doğrular ve yayınlar; yeni eklenen makaleler, uygulamalar ve dağıtımlar otomatik olarak prerender edilmiş sayfaları, sitemap'i, RSS feed'lerini ve schema.org verisini alır.

## Öne çıkanlar

- **Prerender:** Her URL için tam HTML çıktısı üretilir (arama motorları JavaScript çalıştırmadan içeriği görür). Sayfa görünümü tarayıcıda birebir aynıdır; CSS, fontlar, tema ve işaretleme değiştirilmemiştir.
- **Temiz, yol tabanlı URL'ler:** `/apps/firefox/`, `/categories/` gibi sorgu dizesi olmayan URL'ler. İngilizce kök dizinde, Türkçe `/tr/` öneki altında; tüm yol adları ve slug'lar İngilizcedir.
- **SEO:** Benzersiz `<title>` ve meta açıklamalar, self-referencing canonical, `hreflang` (`en`, `tr`, `x-default`), Open Graph/Twitter kartları, `article:*` meta etiketleri, zengin JSON-LD (WebSite, Organization, WebPage, CollectionPage, BreadcrumbList, ItemList, SoftwareApplication + `offers`, Article), `robots.txt`, 1.294 URL'lik `sitemap.xml`, iki dilli RSS feed'leri, `llms.txt`.
- **Eski URL uyumluluğu:** `app.html?id=...`, `category.html?k=...`, `index.html?lang=tr` gibi eski URL'ler `noindex, follow` bir yönlendirme sayfasıyla yeni temiz URL'lerine taşınır.
- **Sürekli güncelleme:** `main` dalına her push'ta Actions build → verify → deploy.
- **Sıfır görsel değişiklik:** `assets/css/*` ve diğer statik dosyalar kaynakla bayt bayt aynıdır; doğrulama betiği bunu her build'de kontrol eder.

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

Türkçe (`/tr/` öneki altında, tüm segmentler İngilizce):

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

Her sayfa iki dilde de üretilir: 647 rota × 2 = 1.294 indekslenebilir URL, ayrıca `/404.html` ve 12 eski URL yönlendirme sayfası.

### Yönlendirmeler ve dil davranışı

- Eski `.html` adresleri (`*.html?id=...`, `*.html?k=...`, `*.html?lang=tr`) `noindex, follow` sayfalarla temiz karşılıklarına yönlenir (GitHub Pages sunucu taraflı 301 veremediği için istemci taraflı; sayfa içeriği tam HTML'dir).
- Temiz URL'lerde dil daima **yoldan** gelir (`/tr/...` Türkçe, kök İngilizce). `/tr/` dışındaki tüm segmentler İngilizcedir (ör. `/tr/apps/firefox/`, `/tr/articles/...`). Kayıtlı dil tercihi (`lp-lang`) yalnızca `/` kök adresini `/tr/`'ye yönlendirmek için ve eski `.html` URL'lerinde kullanılır. Dil değiştirme düğmesi karşılık gelen temiz URL'ye gider ve tercihi günceller.
- Arama sonuç sayfaları (`?q=...`) `noindex, follow` meta etiketi alır ve `robots.txt` ile taranmaz.
- Bilinmeyen yollar GitHub Pages tarafından gerçek HTTP 404 durumuyla `/404.html` sayfasına düşürülür (soft 404 yok).

## Klasör yapısı

```
.
├─ *.html                    # Kaynak HTML şablonları (geliştirme / JSDOM şablonları)
├─ assets/
│  ├─ css/                   # Görsel katman — değiştirilmez
│  ├─ fonts/, img/
│  └─ js/
│     ├─ boot.js
│     ├─ core/
│     │  ├─ routes.js        # Temiz URL çözümleme, href üretimi, eski URL dönüşümü
│     │  ├─ config.js        # LP.param, LP.prefs, LP.config (siteUrl vb.)
│     │  ├─ i18n.js          # Dil başlatma/senkronizasyon
│     │  ├─ layout.js        # Header, footer, navigasyon, dil/tema düğmeleri
│     │  ├─ seo.js           # Meta, canonical, hreflang, Open Graph, JSON-LD
│     │  └─ ui.js, store.js, theme.js, icons.js
│     ├─ data/               # Uygulama, dağıtım, kategori, rehber, UI verisi
│     └─ pages/              # Sayfa modülleri (home, app, article, ...)
├─ scripts/
│  ├─ build.mjs              # JSDOM ile prerender + sitemap, feed, stub üretimi
│  └─ verify.mjs             # Build çıktısı denetimi (link, meta, şema, varlıklar)
├─ .github/workflows/
│  ├─ deploy.yml             # main push → build + verify + GitHub Pages deploy
│  └─ ci.yml                 # PR ve diğer dallar → build + verify
├─ site.webmanifest
├─ llms.txt
├─ robots.txt
├─ sitemap.xml
└─ dist/                     # Build çıktısı (git'e eklenmez; CI üretir)
```

## Build hattı nasıl çalışır?

1. **Veri yükleme:** `build.mjs`, `config.js`, `routes.js`, `store.js` ve `data/` dosyalarını JSDOM içinde çalıştırır; uygulamaları, dağıtımları, kategorileri ve rehberleri okur.
2. **Prerender:** Her sayfa türü ve dil için bir JSDOM penceresi açılır (yaklaşık 28 pencere). Pencere içinde `history.replaceState` + `LP.boot.render(page)` ile her varlık için gerçek sayfa kodu çalıştırılır ve `document.documentElement.outerHTML` yazılır. Böylece çıktı, tarayıcının çalıştırdığı kodun aynısıdır.
3. **Son işlem:** Sayfa içi varlık yolları köke göre mutlak hale getirilir (`/assets/...`), script'lere `defer` eklenir, eski URL yönlendirme betiği `<head>`'e eklenir, RSS autodiscovery bağlantıları eklenir, artık gereksiz olan "JavaScript gerekli" `<noscript>` notu çıkarılır.
4. **Üretilen dosyalar:** `dist/` altında tüm HTML sayfaları, `sitemap.xml` (1.294 URL, `hreflang` alternatifleri ve `lastmod` ile), `robots.txt`, `feed.xml`, `tr/feed.xml`, `llms.txt`, `site.webmanifest`, `CNAME`, `.nojekyll`, eski URL yönlendirme sayfaları ve `assets/` kopyası.
5. **Doğrulama:** `verify.mjs`; sitemap dosyalarının varlığını, canonical/hreflang/OG/robots/JSON-LD tutarlılığını, kırık iç bağlantı olmamasını, RSS ve sitemap XML geçerliliğini ve statik varlıkların kaynakla bayt bayt aynı olduğunu denetler.

## Yerel geliştirme

Gereksinimler: Node.js 20+ (CI'da Node 22 kullanılır). GitHub Pages'e deploy için ek araç gerekmez.

```bash
npm ci                 # bağımlılıkları kur (jsdom, node-html-parser)
npm run build          # dist/ üret (tüm sayfaları prerender eder)
npm run verify         # SEO ve link denetimi
npm run preview        # dist/ klasörünü http://localhost:8080 üzerinden sun
```

Notlar:

- `npm run build` yaklaşık 17–20 saniye sürer; 1.295 HTML sayfası üretir.
- Kaynak kökteki `*.html` dosyaları geliştirme şablonlarıdır; doğrudan kökten sunucu çalıştırmak yerine `dist/` önizlemesi kullanılmalıdır.
- Build, `CNAME` dosyasını `assets/js/core/config.js` içindeki `LP.config.siteUrl` alanından türetir (`https://pickfoss.org` → `CNAME: pickfoss.org`). Farklı bir alan adı kullanacaksanız bu değeri güncelleyin.
- Sitemap `lastmod` değerleri rehberlerde `published`/`updated` tarihlerinden; diğer sayfalarda git geçmişinden gelir. Shallow clone (`fetch-depth: 0` olmadan) tarihleri build gününe düşürür; workflow tam geçmişi çeker.

## GitHub Pages'e ilk kurulum

1. Kodları GitHub'da bir depoya (ör. `pickfoss-site`) push edin; varsayılan dal `main` olsun.
2. Depoda **Settings → Pages → Build and deployment → Source** ayarını **GitHub Actions** yapın.
3. **Settings → Pages → Custom domain** alanına `pickfoss.org` yazın ve DNS'te alan adını GitHub Pages'e yönlendirin:
   - Apex alan adı için `A` kayıtları: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - İsteğe bağlı `www` için `CNAME`: `<kullanıcı-adı>.github.io`
   - Build zaten `dist/CNAME` dosyasını üretir; Actions deploy sonrası alan adı bağlanır.
4. **Enforce HTTPS** seçeneğini açın.
5. `main` dalına bir push yapın (veya **Actions → Deploy to GitHub Pages → Run workflow**). İş akışı build + verify tamamlanınca siteyi yayınlar.

İlk deploy'dan sonra:

- `https://pickfoss.org/sitemap.xml` ve `https://pickfoss.org/robots.txt` erişilebilir olmalıdır.
- Google Search Console / Bing Webmaster Tools'a `sitemap.xml` gönderin; `https://pickfoss.org/` ve `https://pickfoss.org/tr/` mülklerini ekleyin.
- Eski `.html` URL'leri için 301 olmadığından, Search Console'da değişiklik sonrası birkaç hafta içinde yeni URL'lerin oturması normaldir; eski URL'ler yönlendirme sayfalarıyla kullanıcıları doğru yere taşır.

## Yeni içerik ekleme (otomatik SEO dahil)

### Yeni rehber / makale

1. `assets/js/data/articles.js` içine yeni makale nesnesini ekleyin (`id`, `published`, `updated`, `title.tr/en`, `summary.tr/en`, `level`, `tags`, `sections` ...). Mevcut kayıtlardan birini kopyalayıp güncellemek en kolayıdır; `id` küçük harf, tire ve ASCII olmalıdır.
2. `npm run build && npm run verify` ile yerelde deneyin.
3. Commit'leyip `main` dalına push edin.

Push sonrası Actions otomatik olarak:

- `/articles/{id}/` ve `/tr/articles/{id}/` sayfalarını tam HTML olarak üretir,
- makale başlığı/açıklaması/tarihleriyle `<title>`, meta açıklama, `og:type=article`, `article:published_time` / `article:modified_time` / `article:section` / `article:tag`, `Article` + `BreadcrumbList` JSON-LD ve RSS öğelerini ekler,
- rehber listesi sayfalarının `ItemList` şemasını günceller,
- `sitemap.xml`'e her iki dilde URL'yi alternatifleriyle ekler, `feed.xml` ve `tr/feed.xml`'i yeniler,
- siteyi yayınlar.

### Yeni uygulama / dağıtım / kategori

İlgili veri dosyasını güncelleyip push etmeniz yeterlidir (`assets/js/data/apps/*.js`, `assets/js/data/distros.js`, `assets/js/data/categories.js`). Build, yeni sayfaları, kategori listelerini, arama dizinini, sitemap'i, feed'leri ve JSON-LD `ItemList` / `SoftwareApplication` düğümlerini otomatik üretir.

## Doğrulama ve kalite güvencesi

`npm run verify` aşağıdakileri denetler (build sonrası zorunlu adım):

- 1.295 HTML sayfası (1.294 sitemap URL'si + 404), 46.000+ iç bağlantı, 120 statik varlık, 1.295 JSON-LD bloğu
- her sayfada doğru `lang`, `<title>`, meta açıklama, `robots`, canonical, `hreflang` (`en`/`tr`/`x-default`), `og:url`, `og:title`, `og:description`, `og:image`, `twitter:card`
- sayfa türüne göre JSON-LD (`SoftwareApplication`, `Article`, `CollectionPage`, `SearchResultsPage`, ...)
- sitemap `loc`/`lastmod`/alternatif tutarlılığı ve dosya eşleşmesi; RSS feed geçerliliği; `robots.txt`; yönlendirme sayfalarında `noindex, follow`
- tüm `assets/` dosyalarının `dist/assets/` kopyasıyla SHA-256 eşitliği (görsel katmanın değişmediğinin makinece kanıtı)

Geliştirme sırasında görsel regresyon kontrolü için kaynak sayfalar (`*.html?...`) ile `dist/` sayfaları farklı portlarda sunulup headless Firefox ile tam sayfa ekran görüntüleri karşılaştırılabilir. Bu projede yapılan son karşılaştırmada 1280×900 masaüstü ve 390×844 mobil boyutlarda, koyu/açık temada, İngilizce ve Türkçe tüm sayfa türlerinde çıktılar piksel piksel aynıdır.

## Teknik notlar

- `LP.routes` (`assets/js/core/routes.js`) hem temiz URL'leri çözer hem de `href(page, id, lang)` ile tüm iç bağlantıları üretir; `legacyToClean` rehber içeriğindeki eski `.html` bağlantılarını çalışma anında temiz URL'ye çevirir.
- `LP.param` temiz URL'lerde `id`/`k`/`lang` değerlerini yoldan okur; eski sorgu parametreleri geriye dönük uyumlu kalır.
- `seo.js` canonical ve şema URL'lerini daima `LP.config.siteUrl` üzerinden mutlak üretir; böylece alt dizinlerde veya önizleme ortamlarında bozulmaz.
- Build sırasında JSDOM'un gerçek `localStorage`'ı olmadığından dil ve tema tercihleri varsayılan (İngilizce, koyu) kabul edilir; bu, statik HTML'in tarayıcıda ilk boyamada görünen halidir.
- Arama sayfası harici Flathub API'sine istek atar; API'ye ulaşılamazsa 9 saniyelik zaman aşımından sonra çevrimdışı sonuç/alternatif görünümüne düşer.
