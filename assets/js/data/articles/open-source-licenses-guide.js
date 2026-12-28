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

  var guideLicenses = {
    id: "open-source-licenses-guide",
    category: "office-public",
    order: 37,
    icon: "file-text",
    tone: "amber",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 14,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Açık Kaynak Lisansları Açıklamalı: GPL, AGPL, MIT, Apache ve 'Source-Available' Tuzakları",
      "Open-Source Licenses Explained: GPL, AGPL, MIT, Apache & 'Source-Available' Traps"
    ),
    summary: L(
      "Bir yazılımın lisansını okumadan kullanmanın, dağıtmanın veya kurumsal ortama almanın bedeli ağır olabilir. MIT, BSD, Apache, GPL, LGPL, AGPL, MPL ve source-available modellerini örneklerle karşılaştıran; uyumluluk kontrolü, SPDX, SBOM ve tedarikçi soruları için pratik bir başlangıç rehberi.",
      "Using, distributing or adopting software without reading its licence can carry a heavy cost. A practical starter guide that compares MIT, BSD, Apache, GPL, LGPL, AGPL, MPL and source-available models with examples, plus compliance checks, SPDX, SBOMs and vendor questions."
    ),
    highlights: L(
      [
        "Açık kaynak, özgür yazılım, source-available ve kamu malı arasındaki farklar",
        "MIT, BSD ve Apache-2.0 gibi izin verici lisansların yükümlülükleri",
        "GPL, LGPL, AGPL ve MPL'de copyleft'in ne zaman devreye girdiği",
        "BSL, SSPL, Elastic License ve Commons Clause gibi tuzakların tanınması",
        "SPDX, SBOM ve lisans taramasıyla uyumluluk kontrolü"
      ],
      [
        "The difference between open source, free software, source-available and public domain",
        "Obligations of permissive licences such as MIT, BSD and Apache-2.0",
        "When copyleft triggers under GPL, LGPL, AGPL and MPL",
        "Recognising traps such as BSL, SSPL, Elastic License and Commons Clause",
        "Compliance checks with SPDX, SBOMs and licence scanning"
      ]
    ),
    tags: L(
      ["Lisanslar", "GPL", "AGPL", "MIT", "Apache", "Copyleft", "SPDX", "Uyumluluk", "Açık kaynak"],
      ["Licenses", "GPL", "AGPL", "MIT", "Apache", "Copyleft", "SPDX", "Compliance", "Open source"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Lisans neden okunur ve bu rehber kime hitap eder?",
        "Why read a licence and who is this guide for?",
        [
          p(
            `Bir yazılımı indirdiğinizde yalnızca dosyaları değil, onları kullanma, değiştirme ve dağıtma kurallarını da alırsınız. Bu kuralların metni lisanstır. Varsayılan olarak telif hukuku tüm hakları yazara saklar; lisans, yazarın size açıkça verdiği izinlerin ve istediği koşulların belgesidir. Bu nedenle bir uygulamayı sunucuya kurmak, mobil uygulamada kullanmak, müşteriye teslim etmek, kurumsal ağa almak veya üzerine hizmet satmak istediğinizde sorulacak ilk soru “hangi lisans?” olmalıdır.`,
            `When you download software you receive not only files but also the rules for using, modifying and distributing them. The text of those rules is the licence. By default copyright law reserves all rights to the author; a licence is the document in which the author explicitly grants you permissions and states conditions. So when you install an application on a server, embed it in a mobile app, deliver it to a customer, adopt it in a corporate network or sell a service on top of it, the first question must be “which licence?”.`
          ),
          p(
            `Bu rehber son kullanıcı, geliştirici, sistem yöneticisi ve kamu satın alma ekibine yöneliktir. Amaç hukuk danışmanı olmak değil; bir lisans metnine baktığınızda türünü tanımak, yükümlülükleri görmek, riskli ifadeleri fark etmek ve doğru soruları sormaktır. Kritik sözleşmelerde ve kurumsal dağıtımlarda mutlaka hukuk ekibinizle birlikte karar verin.`,
            `This guide is aimed at end users, developers, system administrators and public-sector procurement teams. The goal is not to replace a lawyer but to recognise the type of a licence when you read it, see its obligations, spot risky clauses and ask the right questions. For critical contracts and organisational distribution, always decide together with your legal team.`
          ),
          callout(
            "warn",
            "Bu rehber hukuki danışmanlık değildir",
            "This guide is not legal advice",
            `Lisans yorumları ülkeye, sözleşmeye ve kullanım senaryosuna göre değişir. Üretim ortamına mal olabilecek kararlar için hukuk uzmanınıza danışın ve lisans metninin orijinal dilini okuyun.`,
            `Licence interpretations vary by country, contract and usage scenario. For decisions that can cost money in production, consult your legal counsel and read the original licence text.`
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "public-sector-open-source-migration",
              "Kamu kurumları için açık kaynak göçü",
              "Open-source migration for public institutions",
              "Tedarik, dijital egemenlik ve kurumsal geçiş stratejisi.",
              "Procurement, digital sovereignty and organisational transition strategy."
            ),
            pageLink(
              "article",
              "open-source-office-productivity-guide",
              "Açık kaynak ofis ve üretkenlik rehberi",
              "Open-source office and productivity guide",
              "Lisans uyumu ve günlük araç seçimleriyle bağlantılı pratik akış.",
              "Practical workflows linked to licence compliance and everyday tool choices."
            ),
            pageLink(
              "article",
              "reverse-engineering-guide",
              "Tersine mühendislik rehberi",
              "Reverse engineering guide",
              "Lisans sınırları, birlikte çalışabilirlik ve yasal çerçeve.",
              "Licence boundaries, interoperability and the legal framework."
            ),
            pageLink(
              "article",
              "privacy-and-security-guide",
              "Gizlilik ve güvenlik rehberi",
              "Privacy and security guide",
              "Kapalı kaynak riskleri, denetlenebilirlik ve tedarik zinciri.",
              "Closed-source risks, auditability and the supply chain."
            )
          ])
        ]
      ),
      section(
        "definitions",
        "book-open",
        "Açık kaynak, özgür yazılım, source-available ve kamu malı",
        "Open source, free software, source-available and public domain",
        [
          p(
            `Açık kaynak, kaynak kodun erişilebilir olmasından fazlasını ifade eder. Open Source Initiative (OSI) tarafından yayımlanan Açık Kaynak Tanımı on maddelik bir ölçüttür: ücretsiz yeniden dağıtım, kaynak kodun birlikte verilmesi, türev çalışmalara izin, yazarın kaynak bütünlüğünü koruyabilmesi, kişi veya grup ayrımcılığı yapmaması, kullanım alanı kısıtlamaması, lisansın tüm alıcılara aynı hakları vermesi, lisansın belirli bir ürüne özel olmaması, diğer yazılımları kısıtlamaması ve teknolojiye bağlı olmaması. Bu koşullardan biri eksikse yazılım OSI anlamında açık kaynak sayılmaz.`,
            `Open source means more than accessible source code. The Open Source Definition published by the Open Source Initiative (OSI) has ten criteria: free redistribution, source code included, derived works allowed, integrity of the author's source preserved, no discrimination against persons or groups, no discrimination against fields of endeavour, rights attached to all recipients, the licence not being specific to a product, the licence not restricting other software and technology neutrality. If one of these is missing, the software is not open source in the OSI sense.`
          ),
          p(
            `Özgür yazılım (free software) FSF tarafından dört özgürlükle tanımlanır: yazılımı istediğiniz amaçla çalıştırma (0), nasıl çalıştığını inceleme ve değiştirme (1), kopyalarını dağıtma (2) ve değiştirilmiş sürümleri dağıtma (3). Buradaki “free” fiyat değil özgürlüktür; ticari kullanım da serbesttir. Açık kaynak ve özgür yazılım kümeleri büyük ölçüde örtüşür; fark daha çok felsefi vurgu ve bazı lisansların ayrıntılarıdır.`,
            `Free software is defined by the FSF through four freedoms: to run the program for any purpose (0), to study how it works and change it (1), to redistribute copies (2) and to distribute modified versions (3). Here “free” refers to freedom, not price; commercial use is allowed too. Open source and free software overlap heavily; the difference is mainly philosophical emphasis and some licence details.`
          ),
          table(
            ["Terim", "Temel anlam", "Kaynak kod", "Ticari kullanım", "Türev dağıtımı"],
            ["Term", "Core meaning", "Source code", "Commercial use", "Distributing derivatives"],
            [
              ["Açık kaynak (OSI)", "10 ölçütlü tanım; OSI onaylı lisans", "Açık", "Serbest", "Lisans koşullarıyla serbest"],
              ["Özgür yazılım (FSF)", "Dört özgürlük; kullanıcı özgürlüğü vurgusu", "Açık", "Serbest", "Lisans koşullarıyla serbest"],
              ["Source-available", "Kod görülebilir ama OSI ölçütlerini karşılamayabilir", "Görülebilir", "Kısıtlı olabilir", "Sık sık yasak veya koşullu"],
              ["Kamu malı / CC0", "Telif hakkından feragat veya serbest bırakma", "Genellikle açık", "Serbest", "Serbest"],
              ["Kapalı kaynak", "Tüm haklar saklı; lisans EULA ile sınırlı", "Kapalı", "Sözleşmeye bağlı", "Genellikle yasak"]
            ],
            [
              ["Open source (OSI)", "Ten-criterion definition; OSI-approved licence", "Open", "Allowed", "Allowed under licence terms"],
              ["Free software (FSF)", "Four freedoms; emphasis on user freedom", "Open", "Allowed", "Allowed under licence terms"],
              ["Source-available", "Code is visible but may fail OSI criteria", "Visible", "May be restricted", "Often forbidden or conditional"],
              ["Public domain / CC0", "Copyright waived or released", "Usually open", "Allowed", "Allowed"],
              ["Closed source", "All rights reserved; EULA-limited", "Closed", "Contract-bound", "Usually forbidden"]
            ]
          ),
          callout(
            "info",
            "Kaynak kodun görünmesi açık kaynak yapmaz",
            "Visible source code does not make software open source",
            `Kaynak kodunu GitHub'a koyup “bunu ticari olarak kullanamazsınız, rakip hizmet kuramazsınız” diyen lisanslar açık kaynak değil source-available'dır. Açık kaynak tanımı kullanım alanına ayrımcılık yapılmasına izin vermez.`,
            `Licences that publish code on GitHub while saying “you may not use this commercially or build a competing service” are source-available, not open source. The Open Source Definition does not allow discrimination against fields of endeavour.`
          )
        ]
      ),
      section(
        "permissive",
        "shield-check",
        "İzin verici lisanslar: MIT, BSD ve Apache-2.0",
        "Permissive licences: MIT, BSD and Apache-2.0",
        [
          p(
            `İzin verici lisanslar yazılımı neredeyse her amaçla kullanmanıza izin verir; temel yükümlülük telif bildirimini ve lisans metnini dağıtılan kopyalarda korumaktır. Bu nedenle kapalı kaynak ürünlerde, mobil uygulamalarda ve ticari SaaS hizmetlerinde rahatça tercih edilirler. Ancak “izin verici” koşulsuz demek değildir: isim kullanımı, patentler, değişikliklerin belirtilmesi ve garanti reddi gibi maddeler önemlidir.`,
            `Permissive licences allow you to use the software for almost any purpose; the core obligation is to keep the copyright notice and licence text in distributed copies. That is why they are commonly chosen for closed-source products, mobile apps and commercial SaaS. But “permissive” does not mean unconditional: clauses about name usage, patents, marking changes and warranty disclaimers still matter.`
          ),
          table(
            ["Lisans", "Öne çıkan yükümlülük", "Patent", "Ticari kullanım", "Sık görülen örnek"],
            ["Licence", "Key obligation", "Patent", "Commercial use", "Common example"],
            [
              ["MIT", "Telif ve lisans metnini koru; garanti yok", "Açık değil (imali)", "Serbest", "React, Vite, jQuery"],
              ["BSD-2-Clause", "Telif ve lisans metnini koru", "Açık değil (imali)", "Serbest", "FreeBSD bileşenleri, Go kütüphaneleri"],
              ["BSD-3-Clause", "BSD-2 + yazar adını tanıtımda kullanma", "Açık değil (imali)", "Serbest", "Flask, NumPy (BSD-3)"],
              ["Apache-2.0", "Bildirim, değişiklik notu, NOTICE dosyası, marka kısıtı", "Açık patent lisansı", "Serbest", "Kubernetes, Android, Kafka"],
              ["ISC", "MIT benzeri kısa izin", "Açık değil (imali)", "Serbest", "OpenBSD, bazı npm paketleri"]
            ],
            [
              ["MIT", "Keep copyright and licence text; no warranty", "Not explicit (implied)", "Allowed", "React, Vite, jQuery"],
              ["BSD-2-Clause", "Keep copyright and licence text", "Not explicit (implied)", "Allowed", "FreeBSD components, Go libraries"],
              ["BSD-3-Clause", "BSD-2 + no endorsement using author name", "Not explicit (implied)", "Allowed", "Flask, NumPy (BSD-3)"],
              ["Apache-2.0", "Notice, change notices, NOTICE file, trademark limits", "Explicit patent grant", "Allowed", "Kubernetes, Android, Kafka"],
              ["ISC", "Short MIT-like permission", "Not explicit (implied)", "Allowed", "OpenBSD, some npm packages"]
            ]
          ),
          p(
            `Apache-2.0 diğerlerinden ayrılır çünkü katkıda bulunanların patent haklarını açıkça lisanslar ve patent davası açılması durumunda lisansın sona ermesini düzenler. Buna karşılık NOTICE dosyasındaki bildirimleri korumak, değiştirdiğiniz dosyalarda değişikliği belirtmek ve projenin ticari markasını izinsiz kullanmamak gerekir. MIT ise daha kısa ve belirsiz patent diline sahiptir; patent riskinin yüksek olduğu kurumsal ürünlerde hukuk ekibi Apache-2.0'ı tercih edebilir.`,
            `Apache-2.0 stands out because contributors explicitly license their patent rights and terminate the licence if you sue over patents. In return you must preserve NOTICE file attributions, state changes in modified files and avoid using the project's trademarks without permission. MIT is shorter and has less explicit patent language; in corporate products with higher patent exposure, legal teams may prefer Apache-2.0.`
          ),
          code(
            "Dağıtılan bir üründe üçüncü taraf bildirimlerini denetleme",
            "Reviewing third-party notices in a shipped product",
            `mkdir -p build/third-party
python3 -m pip install --user reuse
reuse lint src/
find . -maxdepth 3 -iname "LICENSE*" -o -iname "NOTICE*" | sort
cp LICENSES/Apache-2.0.txt build/third-party/Apache-2.0.txt
python3 scripts/collect_notices.py --source . --output build/third-party/NOTICE.txt
grep -RIn "SPDX-License-Identifier" src/ | head -n 40`,
            `Ürünle birlikte giden her kopyada telif bildirimlerini ve NOTICE içeriğini koruyun. Bildirimleri elle kopyalamak yerine derleme hattında otomatik toplayın; böylece yeni bağımlılıklar unutulmaz.`,
            `Keep copyright notices and NOTICE content in every copy you ship. Collect notices automatically in the build pipeline instead of copying them by hand so new dependencies are not forgotten.`
          )
        ]
      ),
      section(
        "copyleft",
        "git-branch",
        "Copyleft lisansları: GPL, LGPL, AGPL ve MPL",
        "Copyleft licences: GPL, LGPL, AGPL and MPL",
        [
          p(
            `Copyleft, yazılımı dağıttığınızda türev çalışmanın da aynı özgürlükleri korumasını ister. GPL'de kaynak kodu alıcıya sağlama yükümlülüğü yazılımı dağıttığınız anda doğar; yalnızca kendi sunucunuzda çalıştırmak tek başına GPL kaynak paylaşımı doğurmaz. AGPL ise ağ üzerinden etkileşimli kullanımı da dağıtım gibi değerlendirir: değiştirilmiş AGPL yazılımını bir web servisi olarak sunarsanız kullanıcılara ilgili kaynak kodu sunmanız gerekir. Bu ayrım, SaaS ürünleri ve kendi bulutunu kuran kurumlar için kritiktir.`,
            `Copyleft requires derivative works to preserve the same freedoms when you distribute the software. Under the GPL the obligation to provide source code to recipients starts when you distribute the software; merely running it on your own server does not by itself trigger GPL source sharing. The AGPL also treats interactive use over a network as distribution: if you offer a modified AGPL program as a web service, you must offer users the corresponding source code. This distinction is critical for SaaS products and organisations building their own cloud.`
          ),
          table(
            ["Lisans", "Kapsam", "Kaynak paylaşımı ne zaman?", "Kapalı ürünle birleştirme", "Örnek"],
            ["Licence", "Scope", "When must source be shared?", "Combining with closed products", "Example"],
            [
              ["GPL-2.0 / GPL-3.0", "Tüm türev eser (dosya bağlantısı dahil)", "Yazılım dağıtıldığında", "Zor; ayrı süreç/iletişim sınırına dikkat", "Linux kernel (GPL-2.0-only), GIMP"],
              ["LGPL-2.1 / LGPL-3.0", "Kütüphane; dinamik bağlantıda daha esnek", "Kütüphane değiştirilip dağıtıldığında", "Dinamik bağlantı ve kaynak geri verme ile mümkün", "Bazı Qt bileşenleri, glibc"],
              ["AGPL-3.0", "GPL + ağ kullanımı (§13)", "Dağıtımda ve ağ hizmetinde", "SaaS için GPL'den daha geniş tetikleyici", "Nextcloud, Mastodon, Grafana (AGPL sürümü)"],
              ["MPL-2.0", "Dosya düzeyinde copyleft", "Değiştirilen dosyalar dağıtıldığında", "Diğer dosyalar kapalı kalabilir", "Firefox, Thunderbird"],
              ["EUPL-1.2", "Avrupa Birliği resmi lisansı; copyleft", "Dağıtımda", "Uyumluluk listesine göre", "Avrupa kamu yazılımları"]
            ],
            [
              ["GPL-2.0 / GPL-3.0", "Whole derivative work (including linking)", "When software is distributed", "Hard; mind separate process/communication boundaries", "Linux kernel (GPL-2.0-only), GIMP"],
              ["LGPL-2.1 / LGPL-3.0", "Library; more flexible with dynamic linking", "When the modified library is distributed", "Possible with dynamic linking and source offer", "Some Qt components, glibc"],
              ["AGPL-3.0", "GPL + network use (§13)", "On distribution and network service", "Broader trigger than GPL for SaaS", "Nextcloud, Mastodon, Grafana (AGPL edition)"],
              ["MPL-2.0", "File-level copyleft", "When modified files are distributed", "Other files may stay closed", "Firefox, Thunderbird"],
              ["EUPL-1.2", "EU official copyleft licence", "On distribution", "According to compatibility list", "European public-sector software"]
            ]
          ),
          callout(
            "tip",
            "AGPL ile dahili kullanımı karıştırmayın",
            "Do not confuse AGPL with internal use",
            `Bir kurumun yalnızca kendi çalışanlarına açtığı, kaynağı dışarıya dağıtılmayan bir AGPL uygulamasını değiştirmeden çalıştırması genellikle yükümlülük doğurmaz. Ancak hizmeti müşterilere veya kamuya açtığınızda ya da yazılımı değiştirdiğinizde yükümlülük doğar; sözleşmeli geliştirmede bunu baştan yazılı hale getirin.`,
            `Running an unmodified AGPL application internally for a company's own staff generally does not trigger obligations. But obligations arise when you expose the service to customers or the public, or when you modify the software; document this early in contracted development.`
          ),
          p(
            `Lisans uyumluluğu yalnızca kendi kodunuzla ilgili değildir; bağımlılık ağacındaki lisansların birbiriyle çelişmemesi gerekir. GPL-2.0-only ile Apache-2.0'ı tek bir türev eserde birleştirmek genellikle sorunludur; GPL-3.0 bu uyumsuzluğu çoğunlukla çözer. MPL-2.0 dosya düzeyinde kaldığı için kapalı kodla birlikte kullanılabilir. Emin olmadığınızda lisans ifadelerini SPDX kimlikleriyle kaydedin ve hukuk ekibine somut bir bağımlılık listesi götürün.`,
            `Licence compliance is not only about your own code; licences in the dependency tree must also be mutually compatible. Combining GPL-2.0-only with Apache-2.0 in one derivative work is generally problematic; GPL-3.0 often resolves that incompatibility. MPL-2.0 stays at file level and can be used alongside closed code. When unsure, record licence expressions with SPDX identifiers and bring a concrete dependency list to legal counsel.`
          )
        ]
      ),
      section(
        "source-available",
        "alert-circle",
        "'Source-Available' tuzakları ve kapalı modeller",
        "'Source-Available' traps and restricted models",
        [
          p(
            `Son yıllarda birçok şirket açık kaynak lisansından “source-available” modeline geçti. Kaynak kod indirilebilir ve incelenebilir; fakat lisans ticari kullanımı, barındırma hizmeti satmayı, belirli gelir eşiklerini veya rakip ürün geliştirmeyi sınırlar. Bu modeller kötü olmak zorunda değildir; sorun, bunları “açık kaynak” sanıp kurumsal politikaya eklemek veya müşteriye açık kaynak diye satmaktır.`,
            `In recent years many companies have moved from open-source licences to source-available models. The source code can be downloaded and inspected, but the licence restricts commercial use, selling hosting services, specific revenue thresholds or building competing products. These models are not inherently bad; the problem is treating them as “open source”, adding them to organisational policy or selling them to customers as open source.`
          ),
          table(
            ["Model", "Temel kısıt", "OSI onayı", "Dikkat edilecek nokta"],
            ["Model", "Main restriction", "OSI approved", "What to watch"],
            [
              ["BSL 1.1 (Business Source License)", "Üretim kullanımı ek kullanım izniyle sınırlı; belirli tarihte açık lisansa dönüşür", "Hayır", "Change Date ve Additional Use Grant maddelerini okuyun"],
              ["SSPL (Server Side Public License)", "Hizmet olarak sunanın tüm servis yığınını yayımlaması istenir", "Hayır", "Birçok kurum SSPL'yi açık kaynak politikasına almaz"],
              ["Elastic License 2.0", "Barındırma hizmeti satma ve lisans anahtarı gizleme kısıtları", "Hayır", "Ücretsiz kullanım ile açık kaynak aynı şey değildir"],
              ["Commons Clause", "Mevcut lisansın üzerine “satıştan gelir elde etme” kısıtı ekler", "Hayır", "Kısa bir ek gibi görünür ama lisansı açık kaynak olmaktan çıkarır"],
              ["PolyForm Noncommercial / Small Business", "Gelir veya kullanım ölçeğine göre ücretsiz kullanım", "Hayır", "Eşik aşıldığında ticari lisans gerekir"],
              ["Çift lisans (dual licensing)", "Açık lisans + ticari lisans seçeneği", "Bir seçenek OSI onaylıysa evet", "Hangi seçeneği seçtiğinizi ve katkı sözleşmesini netleştirin"]
            ],
            [
              ["BSL 1.1 (Business Source License)", "Production use limited by additional grant; converts to an open licence on a date", "No", "Read Change Date and Additional Use Grant terms"],
              ["SSPL (Server Side Public License)", "Service providers must release the whole service stack", "No", "Many organisations do not accept SSPL as open source"],
              ["Elastic License 2.0", "Restrictions on offering hosting and hiding licence keys", "No", "Free to use is not the same as open source"],
              ["Commons Clause", "Adds a restriction on earning revenue from sales to an existing licence", "No", "Looks like a short rider but removes open-source status"],
              ["PolyForm Noncommercial / Small Business", "Free use by revenue or usage threshold", "No", "A commercial licence is needed above the threshold"],
              ["Dual licensing", "Open licence + commercial licence option", "Yes if one option is OSI-approved", "Clarify which option you choose and the contribution agreement"]
            ]
          ),
          p(
            `Bu tür lisanslarda sık görülen tuzaklar şunlardır: “ücretsiz” kelimesini açık kaynakla eşitlemek, yalnızca README'deki özeti okuyup LICENSE dosyasını atlamak, eski sürümün açık lisanslı olduğunu varsayıp güncellemeyle lisansın değiştiğini fark etmemek, bulut hizmeti sağlayıcısının kullanım koşullarını gözden kaçırmak, katkıda bulunan lisans sözleşmesi (CLA) ile tüm hakların şirkete devredilmesini kabul etmek ve “kaynak kodu var” diye güvenlik denetimini tamamlanmış saymak.`,
            `Common traps in these licences include equating “free” with open source, reading only the README summary and skipping the LICENSE file, assuming an older release's open licence still applies after an update, overlooking cloud provider terms, accepting a contributor licence agreement (CLA) that assigns all rights to a company, and treating “the source is available” as a completed security audit.`
          ),
          callout(
            "warn",
            "Lisans değişiklikleri geriye dönük değildir ama güncellemeler yeni lisansla gelir",
            "Licence changes are not retroactive but updates arrive under the new licence",
            `Açık lisanslı bir sürümü kullanmaya devam edebilirsiniz; ancak yeni sürüme geçtiğinizde yeni lisans koşulları geçerli olur. Üretimde sürüm sabitleyin, yükseltme öncesi LICENSE dosyasını yeniden kontrol edin ve hukuk onayı olmadan ana sürüme geçmeyin.`,
            `You may continue using a release published under an open licence; however, moving to a new release brings the new licence terms. Pin versions in production, re-check the LICENSE file before upgrades and do not move to the mainline release without legal approval.`
          )
        ]
      ),
      section(
        "practice",
        "search",
        "Uyumluluk denetimi: SPDX, SBOM ve lisans taraması",
        "Compliance audit: SPDX, SBOM and licence scanning",
        [
          p(
            `Bir projeye bağımlılık eklemeden önce lisansını kaydetmek ve otomatik taramayla doğrulamak en sağlıklı yöntemdir. SPDX, lisansları makine okunur kısa kimliklerle ifade eder: MIT, Apache-2.0, GPL-3.0-or-later, AGPL-3.0-only, BSD-3-Clause gibi. REUSE aracı dosyalarda lisans bilgisinin eksiksiz olup olmadığını denetler; ScanCode Toolkit kaynak ağacını ve paketleri tarayarak lisans ve telif ifadelerini raporlar. SBOM (Software Bill of Materials), ürününüzdeki bileşenlerin ve lisanslarının listesini tedarikçiye ve müşteriye gösterebileceğiniz makine okunur belgedir.`,
            `The healthiest approach is to record a dependency's licence before adding it and verify it with automated scanning. SPDX expresses licences as short machine-readable identifiers: MIT, Apache-2.0, GPL-3.0-or-later, AGPL-3.0-only, BSD-3-Clause and so on. The REUSE tool checks whether licence information in files is complete; ScanCode Toolkit scans source trees and packages to report licence and copyright statements. An SBOM (Software Bill of Materials) is a machine-readable document listing components and their licences so you can show them to suppliers and customers.`
          ),
          code(
            "Kaynak ağacını ve bağımlılıkları lisans açısından tarama",
            "Scanning a source tree and dependencies for licences",
            `python3 -m pip install --user reuse scancode-toolkit
reuse lint
scancode -clpieu --json-pp reports/scancode.json src/
git grep -n "SPDX-License-Identifier" -- src/ | head -n 50
python3 -m pip install --user cyclonedx-bom
cyclonedx-py environment --output-format JSON --output-file reports/sbom.cdx.json
grep -RIn "SPDX-License-Identifier" --include="*.json" --include="*.csproj" . | head -n 30`,
            `Bu komutları derleme hattında düzenli çalıştırın; raporları sürüm arşivine ekleyin. Bulduğunuz lisans ifadelerini SPDX kimlikleriyle bağımlılık envanterinize işleyin ve onaysız lisansları politika kapısında durdurun.`,
            `Run these commands regularly in the build pipeline and archive the reports with each release. Record the licence expressions you find in your dependency inventory using SPDX identifiers and block unapproved licences at the policy gate.`
          ),
          code(
            "Tedarikçiye sorulacak lisans sorularını kaydetme",
            "Recording licence questions for a supplier",
            `cat > supplier-licence-questions.txt <<'TXT'
Which exact licence and SPDX identifier applies to the product?
Is the licence OSI approved? Which version and effective date?
Does the licence restrict hosting, resale, or competing services?
Is a CLA or copyright assignment required for our contributions?
Which third-party components and licences are included?
Can we receive a complete SBOM for every release?
What happens to our perpetual rights if the licence changes?
Can we self-host and audit the source without a vendor account?
TXT
cat supplier-licence-questions.txt`,
            `Bu soruları satın alma sürecinin ilk aşamasında yazılı olarak sorun ve yanıtları sözleşme dosyasına ekleyin. Sözlü güvenceler yerine lisans metni, SBOM ve sürüm sabitleme taahhüdü isteyin.`,
            `Ask these questions in writing at the start of procurement and keep the answers in the contract file. Ask for the licence text, an SBOM and a version pinning commitment instead of verbal assurances.`
          ),
          table(
            ["Yükümlülük", "MIT / BSD", "Apache-2.0", "GPL / AGPL", "Source-available"],
            ["Obligation", "MIT / BSD", "Apache-2.0", "GPL / AGPL", "Source-available"],
            [
              ["Telif ve lisans metnini koruma", "Zorunlu", "Zorunlu", "Zorunlu", "Genellikle zorunlu"],
              ["NOTICE / değişiklik bildirimi", "Yok", "Zorunlu", "Dağıtımda kaynak ile", "Sözleşmeye bağlı"],
              ["Türev kaynak kodunu paylaşma", "Yok", "Yok", "Dağıtımda / ağda", "Genellikle yok"],
              ["Patent lisansı", "İmalı", "Açık", "Açık (GPL-3 / AGPL-3)", "Sözleşmeye bağlı"],
              ["Ticari kullanım veya rakip hizmet kısıtı", "Yok", "Yok", "Yok", "Olabilir"],
              ["Marka kullanımı", "Sınırlı", "Açıkça yasak", "Sınırlı", "Sözleşmeye bağlı"]
            ],
            [
              ["Keep copyright and licence text", "Required", "Required", "Required", "Usually required"],
              ["NOTICE / change notice", "None", "Required", "With source on distribution", "Contract-dependent"],
              ["Share derivative source", "None", "None", "On distribution / network", "Usually none"],
              ["Patent licence", "Implied", "Explicit", "Explicit (GPL-3 / AGPL-3)", "Contract-dependent"],
              ["Commercial or competing-service restriction", "None", "None", "None", "May exist"],
              ["Trademark use", "Limited", "Explicitly restricted", "Limited", "Contract-dependent"]
            ]
          ),
          callout(
            "tip",
            "SBOM ve lisans envanteri sadece hukuk için değil güvenlik için de gereklidir",
            "SBOM and licence inventory are needed for security as well as legal",
            `Bir bileşende güvenlik açığı çıktığında SBOM sayesinde hangi ürün ve sürümlerin etkilendiğini dakikalar içinde bulursunuz. Lisans bilgisiyle birleşen SBOM, hem tedarik zinciri güvenliğinin hem de uyumluluğun temelidir.`,
            `When a vulnerability appears in a component, an SBOM lets you identify affected products and versions within minutes. Combined with licence data, an SBOM is the foundation of both supply-chain security and compliance.`
          )
        ]
      ),
      section(
        "choosing",
        "list",
        "Kendi projeniz için lisans seçimi ve satın alma kontrol listesi",
        "Choosing a licence for your project and a procurement checklist",
        [
          p(
            `Projeniz için lisans seçerken hedefinizi netleştirin: kodun kapalı ürünlerde en geniş biçimde kullanılmasını mı, türevlerin açık kalmasını mı, yoksa ağ hizmeti sunanların da katkı vermesini mi istiyorsunuz? Kütüphanelerde MIT veya Apache-2.0 geniş kullanım sağlar; uygulamalarda GPL veya AGPL kullanıcı özgürlüğünü ve kaynak paylaşımını güçlendirir; tasarım sistemi veya eklenti ekosisteminde MPL-2.0 dosya düzeyinde denge kurabilir. Lisans metnini değiştirmeyin, resmi metni SPDX kimliğiyle birlikte depoya ekleyin ve katkı rehberinde (CONTRIBUTING) lisansı açıkça belirtin.`,
            `When choosing a licence for your project, clarify your goal: do you want the code used as widely as possible in closed products, do you want derivatives to stay open, or do you want network service providers to contribute too? MIT or Apache-2.0 for libraries enables broad adoption; GPL or AGPL for applications strengthens user freedom and source sharing; MPL-2.0 can balance file-level requirements in plugin ecosystems. Do not alter the licence text, add the official text with its SPDX identifier to the repository and state the licence clearly in CONTRIBUTING.`
          ),
          table(
            ["İhtiyaç", "Önerilen yaklaşım", "Neden"],
            ["Need", "Suggested approach", "Why"],
            [
              ["Geniş ekosistem, kapalı ürünlerde kullanım", "MIT veya Apache-2.0", "Az yükümlülük; Apache patent güvencesi verir"],
              ["Türevlerin açık kalması", "GPL-3.0-or-later veya MPL-2.0 (dosya düzeyi)", "Copyleft geri katkıyı zorunlu kılar"],
              ["SaaS üzerinden değiştirilmiş sürümün kaynağı isteniyor", "AGPL-3.0-or-later", "Ağ kullanımı madde 13 tetikler"],
              ["Kütüphane, kapalı uygulamalarda kullanılacak", "LGPL-3.0 veya MIT/Apache-2.0", "Bağlantı modeline dikkat edin"],
              ["Kamu kurumu ve açık veri", "EUPL-1.2, MIT veya Apache-2.0", "Tedarik ve uyumluluk belgeleri net"]
            ],
            [
              ["Broad ecosystem, use in closed products", "MIT or Apache-2.0", "Few obligations; Apache provides a patent grant"],
              ["Keep derivatives open", "GPL-3.0-or-later or MPL-2.0 (file-level)", "Copyleft requires contributions back"],
              ["Require source for modified SaaS versions", "AGPL-3.0-or-later", "Network use triggers section 13"],
              ["Library used in closed applications", "LGPL-3.0 or MIT/Apache-2.0", "Mind the linking model"],
              ["Public institution and open data", "EUPL-1.2, MIT or Apache-2.0", "Clear procurement and compliance records"]
            ]
          ),
          checklist([
            ["Kullanacağınız her yeni bağımlılığın lisansını ve SPDX kimliğini kaydettim", "Recorded the licence and SPDX identifier of every new dependency"],
            ["LICENSE, NOTICE ve telif bildirimlerini dağıtılan kopyada koruyorum", "Preserve LICENSE, NOTICE and copyright notices in distributed copies"],
            ["Türev çalışmada lisans uyumluluğunu ve copyleft tetikleyicilerini değerlendirdim", "Assessed licence compatibility and copyleft triggers in derivative works"],
            ["AGPL veya source-available bir bileşen için ağ/sunucu kullanımını hukuk ekibiyle kontrol ettim", "Checked network/server use of any AGPL or source-available component with legal"],
            ["SBOM ve lisans raporunu her sürümde arşivliyorum", "Archive an SBOM and licence report for every release"],
            ["Tedarikçiden yazılı lisans yanıtı, SBOM ve sürüm sabitleme taahhüdü aldım", "Obtained written licence answers, an SBOM and version pinning from suppliers"],
            ["Üretimde lisansı değişebilecek bileşenlerin sürümünü sabitledim ve yükseltme onayı tanımladım", "Pinned versions of components whose licence may change and defined upgrade approval"],
            ["Kullanıcıya gösterilen lisans ve atıf sayfasını güncelledim", "Updated the licence and attribution page shown to users"]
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
            `Aşağıdaki iki ana video lisans konusunu iki dilde anlatır: ilki İngilizce olarak özgür ve açık kaynak yazılım lisanslarının mantığını ve yaygın seçenekleri karşılaştırır; ikincisi Türkçe olarak GPL, MIT, Apache gibi lisans türlerini, FSF ile OSI arasındaki farkı ve avantajları ele alır. Ek videolar, İngilizce olarak “kod erişilebilir” ile “açık kaynak” arasındaki farkı ve Türkçe olarak MIT, GPL, Apache lisanslarını İngilizce terimleriyle açıklar.`,
            `The two main videos explain licensing in two languages: the first compares the logic and common options of free and open-source software licences in English; the second covers licence types such as GPL, MIT and Apache, the difference between FSF and OSI and their advantages in Turkish. The extras explain the difference between “code is available” and open source in English, and MIT, GPL and Apache licences with their English terminology in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "UMIG4KnM8xw",
              "Free and Open Source software licenses explained",
              "Free and Open Source software licenses explained",
              "The Linux Experiment (İngilizce)",
              "The Linux Experiment (English)",
              "Özgür ve açık kaynak lisansların temel mantığını, izin verici ve copyleft modelleri günlük örneklerle karşılaştırır.",
              "Compares the core logic of free and open-source licences and permissive versus copyleft models with everyday examples."
            ),
            video(
              "GZIsAR2S7l4",
              "Açık Kaynak İşletim Sistemleri - Ünite 4 | Lisans Türleri (GPL, MIT, Apache), FSF vs OSI ve Avantajlar",
              "Açık Kaynak İşletim Sistemleri - Ünite 4 | Lisans Türleri (GPL, MIT, Apache), FSF vs OSI ve Avantajlar",
              "Mini Kampüs (Türkçe)",
              "Mini Kampüs (Turkish)",
              "GPL, MIT ve Apache lisans türlerini, FSF ile OSI arasındaki farkı ve açık kaynak lisansların avantajlarını Türkçe açıklar.",
              "Explains GPL, MIT and Apache licence types, the difference between FSF and OSI and the advantages of open-source licences in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak “kodun erişilebilir olması” ile açık kaynak arasındaki farkı ve source-available lisansların neden OSI ölçütlerini karşılamadığını tartışır; ikincisi Türkçe olarak MIT, GPL ve Apache lisanslarını İngilizce hukuki terimleriyle açıklar.`,
            `Two extras: the first discusses in English why “code being available” is not the same as open source and why source-available licences fail OSI criteria; the second explains MIT, GPL and Apache licences with their English legal terminology in Turkish.`,
            [
              video(
                "B1eZcOC1EK4",
                "Why “Code Is Available” Isn’t always the Same as Open Source",
                "Why “Code Is Available” Isn’t always the Same as Open Source",
                "Lawrence Systems (İngilizce)",
                "Lawrence Systems (English)",
                "Kaynak kodu görünen ancak ticari kullanımı veya barındırmayı kısıtlayan lisansların açık kaynak tanımından neden ayrıldığını anlatır.",
                "Explains why licences that show source code but restrict commercial use or hosting do not meet the open-source definition."
              ),
              video(
                "ScLu6VUA3aU",
                "Yazılım Lisansları: MIT, GPL, Apache - Yazılım için İngilizce",
                "Yazılım Lisansları: MIT, GPL, Apache - Yazılım için İngilizce",
                "Hüseyin Demirtaş ile İngilizce (Türkçe)",
                "Hüseyin Demirtaş ile İngilizce (Turkish)",
                "MIT, GPL ve Apache lisanslarının temel farklarını ve İngilizce lisans terimlerini Türkçe anlatımla ele alır.",
                "Covers the main differences between MIT, GPL and Apache licences and English licence terminology with Turkish narration."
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
            `Aşağıdaki sekiz resmi kaynak lisans metinlerinin birincil kaynağıdır. Bir lisansın güncel sürümünü ve SPDX kimliğini her zaman bu belgelerden doğrulayın; blog özetlerine veya lisansın kısaltılmış kopyalarına güvenmeyin.`,
            `The eight official resources below are the primary source for licence texts. Always verify the current version and SPDX identifier of a licence from these documents; do not rely on blog summaries or abbreviated copies.`
          ),
          links("", "", [
            ext("https://opensource.org/osd", "Open Source Definition", "Açık kaynak tanımının on maddesi ve OSI ölçütleri.", "The ten criteria of the Open Source Definition and OSI requirements."),
            ext("https://opensource.org/licenses", "OSI Approved Licenses", "OSI tarafından onaylanmış lisansların güncel listesi ve SPDX kimlikleri.", "Current list of OSI-approved licences and their SPDX identifiers."),
            ext("https://www.gnu.org/licenses/licenses.html", "GNU Licenses", "GNU lisansları, özgür yazılım tanımı ve lisans uyumluluğu hakkında resmi belgeler.", "Official documents on GNU licences, the free software definition and licence compatibility."),
            ext("https://www.gnu.org/licenses/gpl-3.0.html", "GNU GPLv3", "GPL sürüm 3'ün resmi metni ve sıkça sorulan sorular.", "Official GPL version 3 text and frequently asked questions."),
            ext("https://www.gnu.org/licenses/agpl-3.0.html", "GNU AGPLv3", "AGPL sürüm 3'ün resmi metni ve ağ kullanımı yükümlülükleri.", "Official AGPL version 3 text and network-use obligations."),
            ext("https://opensource.org/licenses/MIT", "MIT License", "MIT lisansının OSI sayfası ve resmi metni.", "OSI page and official text of the MIT licence."),
            ext("https://www.apache.org/licenses/LICENSE-2.0", "Apache License 2.0", "Apache-2.0 lisansının resmi metni ve patent maddeleri.", "Official Apache-2.0 licence text and patent clauses."),
            ext("https://opensource.org/faq", "Open Source Initiative FAQ", "Açık kaynak tanımı, lisanslar ve source-available farkı hakkında sık sorulan sorular.", "Frequently asked questions about the open-source definition, licences and the source-available distinction.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideLicenses]);
})();
