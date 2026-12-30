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

  var guideSupplyChain = {
    id: "software-supply-chain-security-provenance-guide",
    category: "privacy-security",
    order: 46,
    icon: "package",
    tone: "ink",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingTime: 82,
    level: L("İleri", "Advanced"),
    title: L(
      "Tedarik Zinciri Güvenliği ve Yazılım Provenansı: SBOM, İmzalama, SLSA ve Yeniden Üretilebilir Derlemeler",
      "Software Supply Chain Security and Provenance: SBOM, Signing, SLSA and Reproducible Builds"
    ),
    summary: L(
      "Yazılım tedarik zinciri saldırılarına karşı uçtan uca savunma kurun: bağımlılık yönetimi, SBOM üretimi, Sigstore ve cosign ile imzalama, in-toto atıfları, SLSA seviyeleri, yeniden üretilebilir derlemeler, politika doğrulaması ve olay müdahalesi.",
      "Build end-to-end defence against software supply chain attacks: dependency governance, SBOM generation, signing with Sigstore and cosign, in-toto attestations, SLSA levels, reproducible builds, policy verification and incident response."
    ),
    highlights: L(
      [
        "Tehdit modeli, kriptografik temeller, SBOM ve provenans arasındaki farklar",
        "Bağımlılık, kaynak kodu, CI/CD ve derleme ortamının sertleştirilmesi",
        "Sigstore, cosign, in-toto, SLSA ve yeniden üretilebilir derleme uygulamaları",
        "Tüketici tarafı doğrulama, politika zorlaması, VEX ve olay müdahalesi",
        "Uçtan uca referans iş akışı, olgunluk yol haritası ve hata ayıklama"
      ],
      [
        "Threat model, cryptographic foundations, SBOM and the difference from provenance",
        "Hardening dependencies, source code, CI/CD and build environments",
        "Practising Sigstore, cosign, in-toto, SLSA and reproducible builds",
        "Consumer-side verification, policy enforcement, VEX and incident response",
        "End-to-end reference workflow, maturity roadmap and debugging"
      ]
    ),
    tags: L(
      ["Tedarik Zinciri", "SBOM", "SLSA", "Sigstore", "İmzalama", "Yeniden Üretilebilir Derleme", "Güvenlik"],
      ["Supply Chain", "SBOM", "SLSA", "Sigstore", "Signing", "Reproducible Builds", "Security"]
    ),
    sections: [
      section(
        "threat-model",
        "circle-help",
        "Tehdit modeli: tedarik zinciri saldırıları ve savunma hedefleri",
        "Threat model: supply chain attacks and defence objectives",
        [
          p(
            `Yazılım tedarik zinciri, kaynak koddan üretim ortamındaki çalışan koda kadar geçen tüm insan, süreç ve sistemleri kapsar. Saldırgan bu zincirin en zayıf halkasını seçer: bakımı bırakılmış bir bağımlılık, ele geçirilmiş bir geliştirici hesabı, hatalı yapılandırılmış bir CI iş akışı, zehirlenmiş bir paket deposu veya imzalı görünen kötü niyetli bir güncelleme. SolarWinds, Codecov, event-stream ve xz Utils vakaları saldırının kaynak kodda değil, derleme ve dağıtım hattında da gerçekleşebileceğini gösterdi.`,
            `The software supply chain covers every person, process and system from source code to the code running in production. An attacker picks the weakest link: an abandoned dependency, a compromised developer account, a misconfigured CI workflow, a poisoned package registry or a malicious update that looks signed. SolarWinds, Codecov, event-stream and xz Utils showed that attacks can happen in the build and distribution pipeline rather than in the source code itself.`
          ),
          table(
            ["Saldırı sınıfı", "Örnek mekanizma", "Birincil savunma"],
            ["Attack class", "Example mechanism", "Primary defence"],
            [
              ["Bağımlılık karışıklığı", "Özel kapsam adının genel depodan alınması", "Kapsam kayıt defteri sabitleme, izin listesi"],
              ["Typosquatting", "Benzer adlı zararlı paket yayınlama", "Kilit dosyası, hash doğrulama, kaynak incelemesi"],
              ["Bakımcı hesabı ele geçirme", "Yeni sürümde arka kapı yayınlama", "MFA, sürüm imzalama, bağımlılık gözden geçirmesi"],
              ["CI/CD zehirleme", "İş akışına enjekte edilen kod veya çalınan token", "En az yetki, OIDC, sabitlenmiş action, ortam koruması"],
              ["Derleme sunucusu ele geçirme", "Üretilen ikiliye zararlı kod ekleme", "Yeniden üretilebilir derleme, yalıtılmış runner, provenans"],
              ["Artefakt değiştirme", "Depodaki imaj veya arşivin değiştirilmesi", "Dijest sabitleme, imza ve politika doğrulaması"],
              ["Güncelleme kanalı", "İmzalı meşru güncelleyici üzerinden saldırı", "Yayın imzalama, şeffaflık günlüğü, geri alma"],
              ["Kaynak kodu manipülasyonu", "İncelenmemiş commit veya etiket", "İmzalı commit, dal koruması, zorunlu inceleme"]
            ],
            [
              ["Dependency confusion", "Private scope name resolved from the public registry", "Scope registry pinning, allowlist"],
              ["Typosquatting", "Publishing a malicious package with a similar name", "Lockfile, hash verification, source review"],
              ["Maintainer account takeover", "Publishing a backdoor in a new release", "MFA, release signing, dependency review"],
              ["CI/CD poisoning", "Code injected into a workflow or stolen token", "Least privilege, OIDC, pinned actions, environment protection"],
              ["Build server compromise", "Adding malicious code to the produced binary", "Reproducible builds, isolated runners, provenance"],
              ["Artifact tampering", "Changing an image or archive in the registry", "Digest pinning, signature and policy verification"],
              ["Update channel", "Attack through a signed legitimate updater", "Release signing, transparency log, rollback"],
              ["Source code manipulation", "Unreviewed commit or tag", "Signed commits, branch protection, mandatory review"]
            ]
          ),
          p(
            `Savunma hedefleri net olmalıdır: üretilen artefaktın hangi kaynaktan ve hangi derleme adımlarından geldiğini kanıtlamak (provenance), içinde hangi bileşenlerin bulunduğunu listelemek (SBOM), artefaktın beklenen kimlik tarafından imzalandığını doğrulamak (authenticity) ve aynı girdilerle aynı çıktının yeniden üretilebildiğini göstermek (reproducibility). Bu dört özellik birbirinin yerine geçmez; birlikte kullanıldığında tespit, müdahale ve adli inceleme yeteneği sağlar.`,
            `Defence objectives must be explicit: prove which source and build steps produced an artifact (provenance), list which components it contains (SBOM), verify that the artifact was signed by the expected identity (authenticity) and show that the same inputs reproduce the same output (reproducibility). These four properties are not interchangeable; used together they provide detection, response and forensic capability.`
          ),
          callout(
            "warn",
            "Tek başına imza güven anlamına gelmez",
            "A signature alone is not trust",
            "İmza yalnızca bir anahtarın belirli bir içeriği imzaladığını kanıtlar. Anahtarın kime ait olduğu, derleme sürecinin güvenilirliği ve imzalanan içeriğin zararlı olmadığı ayrıca doğrulanmalıdır. Kimlik, politika ve provenans olmadan imza doğrulaması yanıltıcı bir güven duygusu yaratır.",
            "A signature only proves that a key signed specific content. Who owns the key, whether the build process is trustworthy and whether the signed content is benign must be verified separately. Signature verification without identity, policy and provenance creates a false sense of trust."
          )
        ]
      ),
      section(
        "fundamentals",
        "git-branch",
        "Kriptografik temeller: özet, imza, atıf ve provenans",
        "Cryptographic foundations: digest, signature, attestation and provenance",
        [
          p(
            `Tedarik zinciri güvenliğinin yapı taşları kriptografik özetler, dijital imzalar, atıflar (attestation) ve şeffaflık günlükleridir. Özet (hash), içeriğin parmak izidir; tek bir bit değiştiğinde değişir ve içerik adresleme için kullanılır. İmza, özel anahtarın sahibi tarafından üretilen ve açık anahtarla doğrulanabilen kriptografik bir kanıttır. Atıf ise imzalı bir ifadedir: "bu artefakt şu kaynaktan, şu derleyiciyle, şu adımlarla üretildi" gibi iddiaları makine tarafından doğrulanabilir biçimde taşır.`,
            `Supply chain security builds on cryptographic digests, digital signatures, attestations and transparency logs. A digest (hash) is the fingerprint of content; it changes when a single bit changes and is used for content addressing. A signature is cryptographic proof produced by the owner of a private key and verifiable with the public key. An attestation is a signed statement carrying machine-verifiable claims such as "this artifact was produced from this source with this builder and these steps".`
          ),
          table(
            ["Kavram", "Ne kanıtlar?", "Ne kanıtlamaz?", "Tipik araç"],
            ["Concept", "What it proves", "What it does not prove", "Typical tool"],
            [
              ["Özet / digest", "İçeriğin belirli bir sürümle aynı olduğunu", "İçeriğin güvenilir veya zararsız olduğunu", "sha256sum, OCI digest"],
              ["İmza", "Bir anahtarın içeriği imzaladığını", "Anahtar sahibinin güvenilir olduğunu", "cosign, gpg, ssh-keygen"],
              ["SBOM", "Yazılımda hangi bileşenlerin olduğunu", "Bileşenlerin güvenli olduğunu", "Syft, CycloneDX, SPDX"],
              ["Provenans", "Artefaktın nasıl ve nereden üretildiğini", "Kaynak kodda açık olmadığını", "SLSA, in-toto, Sigstore"],
              ["Şeffaflık günlüğü", "İmzanın belirli zamanda kaydedildiğini", "İmzalanan şeyin doğru olduğunu", "Rekor, Certificate Transparency"],
              ["Yeniden üretilebilirlik", "Aynı girdilerin aynı çıktıyı verdiğini", "Girdilerin güvenilir olduğunu", "diffoscope, reprotest"]
            ],
            [
              ["Digest", "Content matches a specific version", "Content is trustworthy or benign", "sha256sum, OCI digest"],
              ["Signature", "A key signed the content", "The key owner is trustworthy", "cosign, gpg, ssh-keygen"],
              ["SBOM", "Which components are in the software", "The components are safe", "Syft, CycloneDX, SPDX"],
              ["Provenance", "How and from where the artifact was built", "There is no vulnerability in the source", "SLSA, in-toto, Sigstore"],
              ["Transparency log", "The signature existed at a specific time", "The signed content is correct", "Rekor, Certificate Transparency"],
              ["Reproducibility", "The same inputs produce the same output", "The inputs are trustworthy", "diffoscope, reprotest"]
            ]
          ),
          p(
            `Pratikte tüm bu yapılar DSF (Dead Simple Signing) zarfları, JSON tabanlı atıf biçimleri ve OCI artefaktları içinde taşınır. Bir imza veya atıf doğrulanırken yalnızca kriptografik geçerliliğe değil, imzalayan kimliğe, sertifika veren kuruma, kayıt zamanına ve politikanıza da bakılır. Örneğin Sigstore'da kimliksiz (keyless) imzalama kısa ömürlü bir sertifika ve OIDC kimliği kullanır; doğrulama sırasında beklenen iş akışı adresi ve veren kurum açıkça belirtilmelidir.`,
            `In practice these structures are carried in DSSE (Dead Simple Signing) envelopes, JSON-based attestation formats and OCI artifacts. Verifying a signature or attestation checks not only cryptographic validity but also the signer identity, the certificate authority, the log timestamp and your policy. For example Sigstore keyless signing uses a short-lived certificate and an OIDC identity; verification must explicitly specify the expected workflow address and issuer.`
          )
        ]
      ),
      section(
        "sbom",
        "file-text",
        "SBOM: yazılım malzeme listesi üretimi ve kullanımı",
        "SBOM: generating and using a software bill of materials",
        [
          p(
            `SBOM (Software Bill of Materials), bir yazılım artefaktındaki bileşenlerin, sürümlerin, lisansların ve bağımlılık ilişkilerinin makine tarafından okunabilir listesidir. İki yaygın biçim vardır: SPDX ve CycloneDX. SBOM'un değeri, bir CVE yayınlandığında "bu açık hangi ürünlerimizi etkiliyor?" sorusunu dakikalar içinde yanıtlayabilmektir. Bu nedenle SBOM derleme sırasında üretilmeli, artefaktın dijestiyle ilişkilendirilmeli ve imzalanmalıdır; elle hazırlanan güncelliğini yitirmiş listeler güvenilir değildir.`,
            `An SBOM (Software Bill of Materials) is a machine-readable list of components, versions, licences and dependency relationships in a software artifact. Two common formats are SPDX and CycloneDX. The value of an SBOM is answering "which of our products are affected?" within minutes when a CVE is published. Therefore the SBOM should be generated during the build, tied to the artifact digest and signed; stale manual lists are not trustworthy.`
          ),
          code(
            "Syft ile SBOM üretme ve Grype ile tarama",
            "Generating an SBOM with Syft and scanning with Grype",
            `syft dir:. -o spdx-json=sbom.spdx.json
syft dir:. -o cyclonedx-json=sbom.cdx.json
syft ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000 -o cyclonedx-json=image-sbom.cdx.json
grype sbom:sbom.cdx.json
grype sbom:sbom.cdx.json -o json > vulnerabilities.json
jq '.matches[] | {id: .vulnerability.id, package: .artifact.name, version: .artifact.version}' vulnerabilities.json | head -n 40`,
            "syft dizin, konteyner imajı veya arşivden SBOM üretebilir; imajı etiket yerine dijestiyle belirtmek taranan içeriğin değişmediğini garanti eder. grype aynı SBOM'u açıklardan tarar; JSON çıktısını jq ile süzerek yalnızca paket ve CVE kimliklerini görebilirsiniz. SBOM'un içinde kaynak dosya yolları veya gizli bilgi bulunabileceğini unutmayın; paylaşmadan önce içeriğini gözden geçirin.",
            "syft can generate an SBOM from a directory, container image or archive; specifying the image by digest rather than tag guarantees the scanned content cannot change. grype scans the same SBOM for vulnerabilities; filter the JSON output with jq to see only package and CVE identifiers. Remember that an SBOM may contain source file paths or secrets; review its contents before sharing."
          ),
          p(
            `SBOM'da her bileşen için ad, sürüm, tedarikçi, benzersiz kimlik (PURL veya CPE), bağımlılık ilişkisi ve lisans bilgisi bulunmalıdır. NTIA'nın minimum SBOM öğeleri bu alanları tanımlar. Üretim hattında SBOM'u hem kaynak ağacı hem de nihai imaj için ayrı ayrı üretin; çok aşamalı derlemelerde yalnızca son katmanı taramak, derleme araçlarında kullanılan ama imaja girmeyen zararlı bileşenleri gözden kaçırabilir.`,
            `For each component an SBOM should include name, version, supplier, a unique identifier (PURL or CPE), dependency relationships and licence information. NTIA's minimum SBOM elements define these fields. Generate SBOMs for both the source tree and the final image in the pipeline; scanning only the final layer in multi-stage builds can miss malicious components used in build tools but not included in the image.`
          ),
          callout(
            "info",
            "SBOM bir envanterdir, güvenlik garantisi değildir",
            "An SBOM is an inventory, not a security guarantee",
            "SBOM'daki bir bileşenin güvenli olduğunu veya açığı olmadığını göstermez; yalnızca varlığını ve sürümünü gösterir. Açık yönetimi için düzenli tarama, VEX istihbaratı ve bağlam değerlendirmesi gerekir.",
            "An SBOM does not show that a component is safe or free of vulnerabilities; it shows only presence and version. Vulnerability management requires regular scanning, VEX intelligence and contextual assessment."
          )
        ]
      ),
      section(
        "dependency-governance",
        "package",
        "Bağımlılık yönetişimi ve tedarikçi riski",
        "Dependency governance and supplier risk",
        [
          p(
            `Bağımlılıklar saldırı yüzeyinin büyük bölümünü oluşturur. Her ek paket bir bakım, lisans ve güvenlik yükü getirir. Kilit dosyalarını sürüm kontrolünde tutun, sürüm aralıklarını sabitleyin ve yeni bağımlılık eklemeyi bir inceleme sürecine bağlayın. Bağımlılık karışıklığı saldırılarına karşı özel kapsam adlarını (scope) yalnızca iç kayıt defterine yönlendirin ve genel depoda aynı adın kullanılmadığından emin olun.`,
            `Dependencies make up a large part of the attack surface. Every additional package adds maintenance, licence and security burden. Keep lockfiles in version control, pin version ranges and make adding a new dependency a reviewed process. Against dependency confusion attacks route private scope names only to the internal registry and ensure the same name is not available on the public registry.`
          ),
          code(
            "Bağımlılık sabitleme ve bütünlük kontrolleri",
            "Dependency pinning and integrity checks",
            `npm config set @company:registry https://registry.internal.example.com/
npm ci --ignore-scripts
pip install --require-hashes -r requirements.txt
cargo build --locked
go mod verify
git diff --exit-code go.sum package-lock.json Cargo.lock`,
            "npm ci kilit dosyasına göre temiz kurulum yapar; --ignore-scripts kurulum betiklerini engeller ancak yerel derleme gerektiren paketlerde uyumluluk sorunu çıkarabilir. pip --require-hashes her paketin beklenen hash ile gelmesini zorunlu kılar. cargo --locked ve go mod verify kilit dosyası ile modül içeriğinin tutarlılığını denetler. Kilit dosyası değişikliklerini kod incelemesinde ayrıca görün.",
            "npm ci performs a clean install from the lockfile; --ignore-scripts blocks install scripts but may break packages requiring native builds. pip --require-hashes requires every package to match its expected hash. cargo --locked and go mod verify check consistency between the lockfile and module content. Review lockfile changes separately during code review."
          ),
          p(
            `Kurumsal ortamda iç kayıt defteri vekili kullanmak, paketleri indirme anında taramak ve onaylanmamış sürümleri engellemek tedarik zinciri riskini merkezî olarak azaltır. Açık kaynak bağımlılıkların bakım durumunu, son sürüm tarihini, bakımcı sayısını ve güvenlik politikasını değerlendirin; tek bakımcıya bağlı kritik paketler için yedek plan düşünün. Lisans uyumluluğu da tedarik zinciri yönetişiminin parçasıdır.`,
            `In organisations an internal registry proxy that scans packages on download and blocks unapproved versions reduces supply chain risk centrally. Assess the maintenance status, last release date, number of maintainers and security policy of open-source dependencies; consider a contingency plan for critical packages maintained by one person. Licence compliance is also part of supply chain governance.`
          )
        ]
      ),
      section(
        "source-integrity",
        "lock",
        "Kaynak kodu bütünlüğü: commit, etiket ve inceleme",
        "Source code integrity: commits, tags and review",
        [
          p(
            `Kaynak kodu deposu tedarik zincirinin başlangıcıdır. Dalları koruma altına alın, doğrudan ana dala push'u kapatın, zorunlu inceleme ve durum kontrolleri isteyin. Commit ve etiketleri imzalayın; ancak imzanın yalnızca bir hesabın anahtarına ait olduğunu, kodun doğru olduğunu kanıtlamadığını unutmayın. Gizli bilgi taraması, bağımlılık incelemesi ve statik analiz gibi kontrolleri çekme isteği sürecine ekleyin.`,
            `The source repository is the start of the supply chain. Protect branches, block direct pushes to the main branch and require review and status checks. Sign commits and tags; however remember that a signature only ties a change to an account key, not to correctness. Add secret scanning, dependency review and static analysis to the pull request process.`
          ),
          code(
            "Git imzalama ve doğrulama",
            "Git signing and verification",
            `git config --global user.signingkey GPGKEYID
git config --global commit.gpgsign true
git config --global tag.gpgsign true
git tag -s v1.2.3 -m "Release v1.2.3"
git verify-tag v1.2.3
git verify-commit HEAD
git log --show-signature -1`,
            "GPG anahtarı yerine SSH anahtarıyla imzalama da kullanılabilir; bu durumda gpg.format ssh ve user.signingkey ayarları yapılır. İmzalı etiket, yayınlanan sürümün belirli bir commit'e işaret ettiğini gösterir; ancak etiketin imzalandığı anahtarın güvenilirliği ayrıca doğrulanmalıdır. Kurum içinde imzalama anahtarlarının donanım güvenlik modülünde veya güvenli anahtarlıkta tutulması önerilir.",
            "Signing with an SSH key instead of a GPG key is also possible; in that case configure gpg.format ssh and user.signingkey. A signed tag shows that a released version points to a specific commit; however the trustworthiness of the signing key must be verified separately. In organisations keep signing keys in a hardware security module or secure key store."
          ),
          p(
            `SLSA'nın kaynak izi (source track), kaynak kodun nasıl üretildiğini ve incelendiğini tarif eder: kaynak yönetimi, inceleme süreci ve sürüm geçmişi. Bu izi güçlendirmek için korumalı dallar, iki kişilik inceleme, imzalı sürüm etiketleri ve değiştirilemez denetim günlükleri kullanın. Açık kaynak projelerde bağımlılık incelemesi ve OpenSSF Scorecard gibi araçlarla depo sağlığını izlemek, hangi projeye ne kadar güveneceğinize karar vermeyi kolaylaştırır.`,
            `SLSA's source track describes how source code is produced and reviewed: source management, review process and release history. Strengthen this track with protected branches, two-person review, signed release tags and immutable audit logs. For open-source projects, monitoring repository health with dependency review and tools such as OpenSSF Scorecard makes it easier to decide how much to trust a project.`
          )
        ]
      ),
      section(
        "build-hardening",
        "server",
        "CI/CD ve derleme ortamını sertleştirme",
        "Hardening the CI/CD and build environment",
        [
          p(
            `Modern saldırıların çoğu CI/CD sistemini hedefler; çünkü bu sistemler kaynak koda, imzalama anahtarlarına ve dağıtım kimlik bilgilerine erişir. İş akışlarına en az yetki verin, uzun ömürlü token'lar yerine OIDC ile kısa ömürlü kimlik bilgileri kullanın, üçüncü taraf action ve eklentileri tam commit SHA'sı ile sabitleyin ve çekme isteklerinden gelen girdileri güvenilmeyen veri olarak işleyin.`,
            `Most modern attacks target the CI/CD system because it has access to source code, signing keys and deployment credentials. Give workflows least privilege, use short-lived credentials through OIDC instead of long-lived tokens, pin third-party actions and plugins to full commit SHAs and treat input from pull requests as untrusted data.`
          ),
          table(
            ["Risk", "Kötü örnek", "İyi uygulama"],
            ["Risk", "Bad example", "Good practice"],
            [
              ["Aşırı token yetkisi", "Tüm iş akışlarında write-all", "İş başına permissions ve contents: read"],
              ["Sabitlenmemiş action", "actions/checkout@main", "Tam commit SHA'sına sabitleme"],
              ["Çekme isteği gizli bilgisi", "pull_request_target ve gizli kullanımı", "Güvenilmeyen kodu izole işte çalıştırma"],
              ["Uzun ömürlü bulut anahtarı", "Depoda saklanan erişim anahtarı", "OIDC ile kısa ömürlü rol"],
              ["Paylaşılan runner", "Kalıcı önbellek ve dizinler", "Geçici izole runner, imzalı önbellek"],
              ["Denetimsiz ortam", "Ana dal push'unda otomatik yayın", "Korumalı ortam ve onay kapısı"],
              ["Güvensiz artefakt aktarımı", "İmzasız build çıktısı", "Artefakt dijesti, atıf ve imza"]
            ],
            [
              ["Excessive token permission", "write-all across all workflows", "Per-job permissions and contents: read"],
              ["Unpinned action", "actions/checkout@main", "Pin to full commit SHA"],
              ["Pull request secrets", "pull_request_target with secrets", "Run untrusted code in an isolated job"],
              ["Long-lived cloud key", "Access key stored in the repository", "Short-lived role through OIDC"],
              ["Shared runner", "Persistent cache and directories", "Ephemeral isolated runner, signed cache"],
              ["Unreviewed environment", "Automatic release on main branch push", "Protected environment and approval gate"],
              ["Insecure artifact transfer", "Unsigned build output", "Artifact digest, attestation and signature"]
            ]
          ),
          code(
            "En az yetkili GitHub Actions iş akışı",
            "Least-privilege GitHub Actions workflow",
            `name: build
on:
  push:
    tags:
      - "v*"
permissions:
  contents: read
  id-token: write
  attestations: write
  packages: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          persist-credentials: false
      - uses: actions/setup-go@v5
        with:
          go-version-file: go.mod
      - run: go build -trimpath -buildvcs=true -o dist/app ./cmd/app
      - uses: actions/attest-build-provenance@v2
        with:
          subject-path: dist/app`,
            "Üst düzey permissions bloğu tüm iş akışına yalnızca gerekli izinleri verir; id-token: write OIDC için, attestations: write ise provenans atfı için gereklidir. Üçüncü taraf action'ları üretimde tam commit SHA'sına sabitleyin ve Dependabot/Renovate ile güncelleyin. persist-credentials: false, checkout sonrası kalan git kimlik bilgilerinin sonraki adımlara sızmasını engeller.",
            "The top-level permissions block grants only the required permissions to the workflow; id-token: write is needed for OIDC and attestations: write for provenance attestation. Pin third-party actions to full commit SHAs in production and update them with Dependabot or Renovate. persist-credentials: false prevents git credentials left by checkout from leaking into later steps."
          ),
          callout(
            "warn",
            "Runner'ı güvenilir sınır saymayın",
            "Do not treat the runner as a trusted boundary",
            "Kendi kendine barındırılan runner'lar kalıcı olabilir, önceki işlerden kalan dosyalar ve süreçler sonraki işleri etkileyebilir. Mümkünse her iş için geçici runner kullanın; kalıcı runner'larda iş sonrası temizlik, ayrı kullanıcı ve disk izolasyonu uygulayın.",
            "Self-hosted runners can be persistent; files and processes left by previous jobs can affect later ones. Use ephemeral runners per job where possible; on persistent runners apply post-job cleanup, separate users and disk isolation."
          )
        ]
      ),
      section(
        "slsa",
        "layers",
        "SLSA: tedarik zinciri seviyeleri ve provenans",
        "SLSA: supply chain levels and provenance",
        [
          p(
            `SLSA (Supply-chain Levels for Software Artifacts), derleme ve kaynak bütünlüğü için olgunluk seviyeleri tanımlayan açık bir çerçevedir. SLSA v1.0'da Track (iz) kavramı vardır: Build ve Source. Build track L1'de provenansın varlığını, L2'de barındırılan bir derleme servisinin provenans üretmesini, L3'te ise kaynak ve derleme adımlarının güçlü biçimde yalıtılmasını ve doğrulanamaz şekilde değiştirilememesini hedefler. Seviyeler bir sertifika değil, artan güvence basamaklarıdır.`,
            `SLSA (Supply-chain Levels for Software Artifacts) is an open framework defining maturity levels for build and source integrity. In SLSA v1.0 there is a Track concept: Build and Source. Build track L1 requires provenance to exist, L2 requires a hosted build service to generate provenance and L3 targets strong isolation of source and build steps so they cannot be tampered with undetectably. Levels are graduated assurance steps, not a certificate.`
          ),
          table(
            ["Build seviyesi", "Temel gereksinim", "Sağladığı güvence", "Pratik adım"],
            ["Build level", "Core requirement", "Assurance provided", "Practical step"],
            [
              ["L1", "Provenans üretilir ve dağıtılır", "Artefaktın nasıl üretildiği görülür", "CI'da provenans dosyası oluşturma"],
              ["L2", "Barındırılan derleme servisi, kimlik doğrulamalı provenans", "Derleme geçmişi değiştirilemez biçimde kaydedilir", "OIDC, platform provenansı, imzalı atıf"],
              ["L3", "İzole, tek kullanımlık, sıkılaştırılmış derleme ortamı", "Kaynak ve adımlar yetkisiz değiştirilemez", "Geçici runner, sabitlenmiş bağımlılıklar, korumalı ortam"],
              ["Source L1-L2", "Sürüm kontrolü ve inceleme süreçleri", "Kaynak değişikliklerinin kimden geldiği izlenir", "Dal koruması, zorunlu inceleme, imzalı etiket"]
            ],
            [
              ["L1", "Provenance is generated and distributed", "Visibility into how the artifact was built", "Generate a provenance file in CI"],
              ["L2", "Hosted build service, authenticated provenance", "Build history recorded in a tamper-resistant way", "OIDC, platform provenance, signed attestation"],
              ["L3", "Isolated, ephemeral, hardened build environment", "Source and steps cannot be changed without detection", "Ephemeral runner, pinned dependencies, protected environment"],
              ["Source L1-L2", "Version control and review processes", "Traceability of who changed source", "Branch protection, mandatory review, signed tags"]
            ]
          ),
          p(
            `SLSA, tek başına bir araç değildir; mevcut CI/CD ve derleme sisteminize uyarlanır. Çoğu ekip L1 ile başlar: her sürüm için kaynak URI'si, commit, derleyici sürümü ve çıktı digestini içeren provenans üretir. L2'ye geçiş için GitHub Actions, GitLab CI veya Google Cloud Build gibi barındırılan bir sistemin kendi provenansını kullanmak ve bunu imzalamak gerekir. L3 için kendi runner'ınızı geçici ve izole hale getirmek, yapılandırmayı kod olarak yönetmek ve değişiklikleri denetlemek gerekir.`,
            `SLSA is not a standalone tool; it is adapted to your existing CI/CD and build system. Most teams start at L1: for each release generate provenance containing the source URI, commit, builder version and output digest. Moving to L2 requires using the provenance of a hosted system such as GitHub Actions, GitLab CI or Google Cloud Build and signing it. For L3, make your own runner ephemeral and isolated, manage configuration as code and audit changes.`
          )
        ]
      ),
      section(
        "signing-sigstore",
        "key",
        "Sigstore ve cosign ile imzalama",
        "Signing with Sigstore and cosign",
        [
          p(
            `Sigstore, yazılım imzalamayı erişilebilir kılmak için Fulcio (kısa ömürlü sertifika otoritesi), Rekor (şeffaflık günlüğü) ve cosign istemcisinden oluşan açık kaynak bir ekosistemdir. Kimliksiz (keyless) imzalama, CI iş akışının OIDC kimliğini kullanarak kısa ömürlü bir sertifika alır ve imzayı Rekor'a kaydeder; uzun ömürlü özel anahtar saklama yükünü azaltır. Anahtar tabanlı imzalama ise hava boşluklu veya kendi anahtar altyapınızı kullanan ortamlar için uygundur.`,
            `Sigstore is an open-source ecosystem for making software signing accessible, consisting of Fulcio (short-lived certificate authority), Rekor (transparency log) and the cosign client. Keyless signing uses the CI workflow's OIDC identity to obtain a short-lived certificate and records the signature in Rekor, reducing long-lived private key custody. Key-based signing suits air-gapped environments or organisations using their own key infrastructure.`
          ),
          code(
            "Blob imzalama ve doğrulama",
            "Blob signing and verification",
            `cosign generate-key-pair
cosign sign-blob --key cosign.key artifact.tar.gz > artifact.sig
cosign verify-blob --key cosign.pub --signature artifact.sig artifact.tar.gz
cosign sign-blob --yes --bundle artifact.bundle artifact.tar.gz
cosign verify-blob --bundle artifact.bundle --certificate-identity https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.2.3 --certificate-oidc-issuer https://token.actions.githubusercontent.com artifact.tar.gz`,
            "Anahtar tabanlı imzada cosign.key gizli anahtarı asla depoya girmemeli; donanım anahtarı, KMS veya gizli yönetimi kullanın. Kimliksiz imzada --bundle dosyası sertifikayı, imzayı ve Rekor kanıtını taşır; doğrulamada beklenen sertifika kimliği ve OIDC veren kurum tam olarak belirtilmelidir. Yanlış kimlik veya joker karakter içeren doğrulama, saldırganın kendi iş akışıyla imzaladığı artefaktı kabul edebilir.",
            "In key-based signing the cosign.key private key must never enter the repository; use a hardware key, KMS or secret manager. In keyless signing the --bundle file carries the certificate, signature and Rekor proof; verification must specify the exact expected certificate identity and OIDC issuer. Verification with the wrong identity or an overly broad wildcard can accept an artifact signed by an attacker's own workflow."
          ),
          code(
            "Konteyner imajı imzalama ve doğrulama",
            "Container image signing and verification",
            `cosign sign --yes ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
cosign verify --certificate-identity https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.2.3 --certificate-oidc-issuer https://token.actions.githubusercontent.com ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
cosign tree ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000`,
            "İmajları etiketle değil digest ile imzalayın ve doğrulayın; etiketler zamanla başka bir dijeste işaret edebilir. cosign tree imajla ilişkili imzaları, atıfları ve SBOM eklerini listeler. Kimliksiz imza doğrulamasında her zaman hem sertifika kimliğini hem OIDC veren kurumu vermek gerekir; yalnızca imaj adına bakmak yeterli değildir.",
            "Sign and verify images by digest, not by tag; tags can later point to another digest. cosign tree lists signatures, attestations and SBOM attachments associated with the image. Keyless signature verification must always include both the certificate identity and the OIDC issuer; checking only the image name is not sufficient."
          )
        ]
      ),
      section(
        "attestations-intoto",
        "file-text",
        "in-toto atıfları, DSSE zarfları ve OCI artefaktları",
        "in-toto attestations, DSSE envelopes and OCI artifacts",
        [
          p(
            `in-toto, tedarik zincirindeki her adımın kim tarafından, hangi girdilerle ve hangi çıktılarla çalıştırıldığını kanıtlayan bir çerçevedir. Atıflar DSSE zarfı içinde imzalanır ve "subject", "predicate" ve "predicateType" alanlarını taşır. SLSA provenansı, SPDX veya CycloneDX SBOM'u, OpenVEX açıklamaları ve test sonuçları birer atıf türüdür. Bu yapı sayesinde imajın yanına yalnızca imza değil, doğrulanabilir iddialar da eklenir.`,
            `in-toto is a framework proving which step in the supply chain ran, who ran it and with which inputs and outputs. Attestations are signed inside DSSE envelopes and carry "subject", "predicate" and "predicateType" fields. SLSA provenance, SPDX or CycloneDX SBOMs, OpenVEX statements and test results are all attestation types. This structure attaches verifiable claims to an image, not just a signature.`
          ),
          code(
            "SBOM atfını imzalama ve inceleme",
            "Signing and inspecting an SBOM attestation",
            `cosign attest --yes --predicate sbom.spdx.json --type spdxjson ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
cosign verify-attestation --type spdxjson --certificate-identity https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.2.3 --certificate-oidc-issuer https://token.actions.githubusercontent.com ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
cosign verify-attestation --type spdxjson --certificate-identity https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.2.3 --certificate-oidc-issuer https://token.actions.githubusercontent.com ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000 | jq -r '.payload' | base64 -d | jq .`,
            "cosign attest, SBOM'u imzalı bir atıf olarak imaja ekler ve Rekor'a kaydeder. Doğrulama çıktısı DSSE zarfı içindeki base64 kodlu payload'u taşır; jq ve base64 -d ile içeriği okuyabilirsiniz. Atıf türü olarak spdxjson veya cyclonedx gibi uygun predicate türünü kullanın; tüketici tarafı yalnızca beklenen türü ve kimliği kabul etmelidir.",
            "cosign attest attaches the SBOM to the image as a signed attestation and records it in Rekor. Verification output carries a base64-encoded payload inside the DSSE envelope; read the content with jq and base64 -d. Use the appropriate predicate type such as spdxjson or cyclonedx; the consumer should accept only the expected type and identity."
          ),
          p(
            `Atıfların değeri, üretim sonrası değiştirilememeleri ve doğrulanabilmeleridir. Ancak bir atıf yanlış bilgi içerebilir; örneğin kötü niyetli bir derleme adımı kendi provenansını gerçeğe uymayan biçimde üretebilir. Bu nedenle atıf doğrulaması, güvenilir derleme ortamı ve imzalayan kimliğin sıkı politikalarla sınırlanmasıyla birlikte anlam kazanır. Atıfları saklarken şeffaflık günlüğü kanıtını da koruyun; yalnızca yerel kopya yeterli değildir.`,
            `The value of attestations lies in their immutability after production and their verifiability. However an attestation can contain false claims; a malicious build step could generate provenance that does not match reality. Therefore attestation verification gains meaning together with a trusted build environment and strict policies around the signer identity. When storing attestations preserve the transparency log proof as well; a local copy alone is not sufficient.`
          )
        ]
      ),
      section(
        "reproducible-builds",
        "activity",
        "Yeniden üretilebilir derlemeler ve determinizm",
        "Reproducible builds and determinism",
        [
          p(
            `Yeniden üretilebilir derleme, aynı kaynak kodu, aynı araç zinciri ve aynı ortam verildiğinde farklı zamanlarda ve farklı makinelerde bit düzeyinde aynı çıktının üretilmesidir. Bu özellik, derleme sunucusuna güvenmek zorunda kalmadan artefaktın gerçekten kaynaktan üretildiğini bağımsız olarak doğrulamayı sağlar. Pratikte zaman damgaları, dosya yolları, ortam değişkenleri, yerel ayarlar, dosya sıralaması, izinler ve derleme kimlikleri determinizmi bozan başlıca kaynaklardır.`,
            `A reproducible build produces bit-for-bit identical output from the same source code, toolchain and environment at different times and on different machines. This property lets anyone independently verify that an artifact really came from the source without trusting the build server. In practice timestamps, file paths, environment variables, locale settings, file ordering, permissions and build IDs are the main sources of non-determinism.`
          ),
          table(
            ["Determinizmi bozan kaynak", "Tipik etki", "Çözüm"],
            ["Source of non-determinism", "Typical effect", "Fix"],
            [
              ["Zaman damgaları", "Arşiv ve ikili içinde farklı tarih", "SOURCE_DATE_EPOCH kullanımı"],
              ["Mutlak dosya yolları", "Hata ayıklama bilgisinde derleme dizini", "Trimpath veya eşlenmiş derleme yolu"],
              ["Derleme kimliği", "Her derlemede farklı buildid", "Buildid kaldırma veya deterministik üretim"],
              ["Dosya sıralaması", "Arşiv içeriğinin farklı sırada olması", "LC_ALL=C ile sabit sıralama"],
              ["Ortam değişkenleri", "Farklı varsayılanlar ve saat dilimi", "Temiz ortam ve açık değişken listesi"],
              ["Araç zinciri sürümü", "Farklı derleyici çıktısı", "Tam sürüm ve araç zinciri sabitleme"],
              ["Ağ erişimi", "Derleme sırasında değişen bağımlılık", "Çevrimdışı veya önbellekli hermetik derleme"]
            ],
            [
              ["Timestamps", "Different dates inside archives and binaries", "Use SOURCE_DATE_EPOCH"],
              ["Absolute file paths", "Build directory in debug information", "Trimpath or mapped build paths"],
              ["Build ID", "Different buildid on each build", "Remove buildid or generate deterministically"],
              ["File ordering", "Archive contents in different order", "Fixed ordering with LC_ALL=C"],
              ["Environment variables", "Different defaults and timezone", "Clean environment and explicit variable list"],
              ["Toolchain version", "Different compiler output", "Pin exact version and toolchain"],
              ["Network access", "Dependency changing during build", "Offline or cached hermetic build"]
            ]
          ),
          code(
            "Go ikilisinde determinizm testi",
            "Determinism test on a Go binary",
            `SOURCE_DATE_EPOCH=1700000000 go build -trimpath -buildvcs=false -ldflags="-buildid=" -o app-a ./cmd/app
sleep 2
SOURCE_DATE_EPOCH=1700000000 go build -trimpath -buildvcs=false -ldflags="-buildid=" -o app-b ./cmd/app
sha256sum app-a app-b
diffoscope app-a app-b
reprotest . "go build -trimpath -buildvcs=false -ldflags=-buildid= -o app ./cmd/app"`,
            "Aynı kaynak ve aynı Go sürümüyle iki derleme arasında fark varsa sha256sum farklı sonuç verir; diffoscope farkın hangi dosya veya bayttan kaynaklandığını gösterir. -trimpath derleme dizinini kaldırır, -buildid= derleme kimliğini boşaltır. reprotest farklı ortam koşullarında derlemeyi tekrarlayarak determinizmi otomatik sınar.",
            "If two builds with the same source and Go version differ, sha256sum returns different results; diffoscope shows which file or byte caused the difference. -trimpath removes the build directory and -buildid= clears the build ID. reprotest repeats the build under varying environment conditions to test determinism automatically."
          ),
          p(
            `Yeniden üretilebilirlik tek başına güvenlik sağlamaz; kaynak kodun kendisi zararlıysa yeniden üretilen çıktı da zararlıdır. Ancak bağımsız doğrulama, tedarik zinciri saldırılarının tespitinde güçlü bir kanıt sunar. Debian ve F-Droid gibi projeler yeniden üretilebilir derlemeleri ölçekli olarak uygular; kendi projenizde önce en kritik bir veya iki artefaktla başlayıp doğrulamayı CI'ya ekleyin.`,
            `Reproducibility alone does not provide security; if the source code itself is malicious, the reproduced output is malicious too. However independent verification provides strong evidence for detecting supply chain attacks. Projects such as Debian and F-Droid apply reproducible builds at scale; in your project start with one or two critical artifacts and add verification to CI.`
          )
        ]
      ),
      section(
        "hermetic-toolchains",
        "box",
        "Hermetik derleme, sabitlenmiş araç zincirleri ve imaj üretimi",
        "Hermetic builds, pinned toolchains and image production",
        [
          p(
            `Hermetik derleme, derleme sırasında dış dünyaya yapılan bağımlılıkları en aza indirir: ağ erişimi kapalı veya önbellekli, araç zinciri sürümleri sabit, temel imajlar dijeste sabitlenmiş ve ortam değişkenleri açıkça tanımlanmıştır. Bu yaklaşım, derleme sırasında dışarıdan değişen bir bağımlılığın veya zararlı bir paketin sessizce içeri sızmasını engeller. Konteyner tabanlı derlemelerde Docker Buildx'in yerleşik SBOM ve provenans üretimi hızlı bir başlangıç sağlar.`,
            `A hermetic build minimises dependencies on the outside world during compilation: network access is disabled or cached, toolchain versions are fixed, base images are pinned by digest and environment variables are explicitly defined. This prevents a dependency that changes externally or a malicious package from silently entering the build. In container-based builds Docker Buildx's built-in SBOM and provenance generation offers a fast start.`
          ),
          code(
            "Buildx ile SBOM ve provenans üretimi",
            "Generating SBOM and provenance with Buildx",
            `docker buildx build --sbom=true --provenance=mode=max -t ghcr.io/example/app:v1.2.3 --push .
docker buildx imagetools inspect ghcr.io/example/app:v1.2.3 --format '{{json .Provenance}}'
docker buildx imagetools inspect ghcr.io/example/app:v1.2.3 --format '{{json .SBOM}}'
docker buildx imagetools inspect ghcr.io/example/app:v1.2.3 --format '{{json .Image}}'`,
            "Buildx'in provenance ve SBOM çıktıları imaja OCI artefaktı olarak eklenir. imaj etiketi yerine dijestiyle incelediğinizden emin olun. Temel imajı FROM satırında digest ile sabitleyin; örneğin golang:1.23@sha256:... biçiminde. Bu çıktılar tek başına imzalı değildir; cosign ile imzalayıp atıf olarak doğrulayın.",
            "Buildx provenance and SBOM outputs are attached to the image as OCI artifacts. Ensure you inspect the image by digest rather than tag. Pin the base image by digest in the FROM line, for example golang:1.23@sha256:.... These outputs are not signed by themselves; sign and verify them as attestations with cosign."
          ),
          p(
            `Nix, Guix ve Bazel gibi sistemler hermetikliği ve yeniden üretilebilirliği dil düzeyinde destekler; girdiler içerik adresli depolarda saklanır ve derleme izolasyonu güçlüdür. Her proje bu araçlara geçmek zorunda değildir; ancak mevcut derleme sisteminizde temel imaj, paket sürümleri, derleyici bayrakları ve önbellek davranışını açıkça sabitlemek büyük fark yaratır. Önbellek anahtarlarının kullanıcı veya dal adına göre değil, içerik özetine göre oluşturulmasına dikkat edin.`,
            `Systems such as Nix, Guix and Bazel support hermeticity and reproducibility at the language level; inputs are stored in content-addressed stores and build isolation is strong. Not every project must migrate to these tools; however explicitly pinning base images, package versions, compiler flags and cache behaviour in your existing build system makes a major difference. Ensure cache keys are derived from content digests rather than user or branch names.`
          )
        ]
      ),
      section(
        "registry-admission",
        "cloud",
        "Konteyner kayıt defteri ve küme kabul politikaları",
        "Container registries and cluster admission policies",
        [
          p(
            `Artefaktların üretildiği yer kadar saklandığı ve dağıtıldığı yer de önemlidir. Kayıt defterlerinde etiketleri değiştirilemez yapmak, dijeste göre çekme zorunluluğu getirmek, erişimleri en az yetkiyle sınırlamak ve yalnızca imzalı artefaktları dağıtıma kabul etmek gerekir. Kubernetes gibi ortamlarda admission controller veya politika motoru (Kyverno, OPA Gatekeeper, Connaisseur) imza, SBOM ve provenans doğrulamasını çalışma zamanı öncesinde zorlayabilir.`,
            `Where artifacts are stored and distributed matters as much as where they are built. Make tags immutable in registries, require pulling by digest, restrict access with least privilege and admit only signed artifacts to deployment. In environments such as Kubernetes an admission controller or policy engine (Kyverno, OPA Gatekeeper, Connaisseur) can enforce signature, SBOM and provenance verification before runtime.`
          ),
          code(
            "SBOM ekleme ve imaj ağacını inceleme",
            "Attaching an SBOM and inspecting the image tree",
            `cosign attach sbom --sbom sbom.spdx.json ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
cosign tree ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
oras attach ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000 --artifact-type application/spdx+json sbom.spdx.json
oras discover ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000`,
            "cosign attach sbom SBOM'u imajla ilişkili bir ek olarak kaydeder; ORAS ise OCI artefaktlarını genel amaçlı ekleme ve keşfetme için kullanılır. Ekler tek başına imzalı değildir; SBOM'u cosign attest ile imzalı atıf olarak eklemek veya ayrıca imzalamak gerekir. Kayıt defterinde imajın ve eklerin dijeste göre sabitlendiğini doğrulayın.",
            "cosign attach sbom records the SBOM as an attachment associated with the image; ORAS is used for general-purpose attachment and discovery of OCI artifacts. Attachments are not signed by themselves; attach the SBOM as a signed attestation with cosign attest or sign it separately. Verify in the registry that the image and attachments are pinned by digest."
          ),
          p(
            `Kabul politikası yalnızca imza varlığına bakmamalı; imzalayan kimliği, beklenen kayıt defterini, atıf türünü ve kritik yapılandırmaları da denetlemelidir. Üretim kümesinde politika ihlali olduğunda çalışma zamanı hatası değil, dağıtım öncesi ret oluşmalıdır. Politika motorunu devreye almadan önce denetim modunda çalıştırıp mevcut imajların ne kadarının uyumlu olduğunu ölçün.`,
            `An admission policy must not check only for the presence of a signature; it must inspect the signer identity, expected registry, attestation type and critical configuration. In a production cluster a policy violation should cause rejection before deployment, not a runtime failure. Run the policy engine in audit mode before enforcing it and measure how many existing images comply.`
          )
        ]
      ),
      section(
        "policy-verification",
        "shield-check",
        "Tüketici tarafı doğrulama ve politika zorlaması",
        "Consumer-side verification and policy enforcement",
        [
          p(
            `Tedarik zinciri güvenliği yalnızca üreticinin sorumluluğu değildir; tüketici de indirdiği artefaktı doğrulamalıdır. Doğrulama üç soruyu yanıtlar: Bu artefaktı beklediğim kimlik mi imzaladı? Bu kimlik hangi iş akışından veya sertifikadan geliyor? Artefaktın provenansı beklenen kaynak ve derleme adımlarıyla uyumlu mu? GitHub CLI, cosign ve slsa-verifier bu kontrolleri komut satırından yapmayı sağlar.`,
            `Supply chain security is not the producer's responsibility alone; the consumer must verify the artifact it downloads. Verification answers three questions: Did the identity I expect sign this artifact? Which workflow or certificate does this identity come from? Does the artifact's provenance match the expected source and build steps? GitHub CLI, cosign and slsa-verifier make these checks available from the command line.`
          ),
          code(
            "Tüketici tarafı doğrulama komutları",
            "Consumer-side verification commands",
            `gh attestation verify app.tar.gz --repo example/app
slsa-verifier verify-artifact app.tar.gz --provenance-path provenance.intoto.jsonl --source-uri github.com/example/app --source-tag v1.2.3
cosign verify --certificate-identity https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.2.3 --certificate-oidc-issuer https://token.actions.githubusercontent.com ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
cosign verify-attestation --type slsaprovenance --certificate-identity https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.2.3 --certificate-oidc-issuer https://token.actions.githubusercontent.com ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000`,
            "gh attestation verify GitHub'ın ürettiği atıfları depoya ve iş akışına bağlar. slsa-verifier, verilen provenans dosyasının kaynak URI'si ve etiketiyle eşleştiğini doğrular; kaynak deposunun ve etiketin doğru olduğundan ayrıca emin olun. cosign verify ve verify-attestation komutlarında beklenen sertifika kimliği ve OIDC veren kurumu tam olarak belirtilmelidir.",
            "gh attestation verify binds attestations produced by GitHub to the repository and workflow. slsa-verifier checks that the given provenance file matches the source URI and tag; also confirm the source repository and tag are correct. In cosign verify and verify-attestation commands specify the exact expected certificate identity and OIDC issuer."
          ),
          p(
            `Doğrulamayı insan eliyle çalıştırmak ölçeklenmez; CI/CD, paket yöneticisi veya küme kabul politikası içinde otomatikleştirin. Örneğin bir Helm chart veya Kubernetes imajı dağıtılırken imza doğrulaması başarısız olursa dağıtım durmalıdır. Tüketici politikası, kabul edilen kayıt defterlerini, imzalayan kimlikleri ve atıf türlerini açıkça listelemeli; bilinmeyen imzalayanları reddetmelidir.`,
            `Running verification manually does not scale; automate it in CI/CD, package managers or cluster admission policy. For example, if signature verification fails while deploying a Helm chart or Kubernetes image, deployment must stop. The consumer policy should explicitly list accepted registries, signer identities and attestation types and reject unknown signers.`
          ),
          callout(
            "warn",
            "Doğrulamayı es geçen bir yedek yol bırakmayın",
            "Do not leave a bypass path around verification",
            "Politika motorunda acil durumlar için doğrulamayı devre dışı bırakan bir istisna varsa bu istisna denetlenmeli, süreli olmalı ve günlüğe yazılmalıdır. Kalıcı hale gelen istisnalar tedarik zinciri savunmasını tamamen etkisiz kılabilir.",
            "If a policy engine has an exception that disables verification during emergencies, that exception must be audited, time-limited and logged. Exceptions that become permanent can neutralise supply chain defence entirely."
          )
        ]
      ),
      section(
        "vulnerability-response",
        "alert-circle",
        "SBOM tabanlı açık yönetimi, VEX ve olay müdahalesi",
        "SBOM-driven vulnerability management, VEX and incident response",
        [
          p(
            `Bir güvenlik açığı duyurulduğunda ilk soru "etkileniyor muyuz?" sorusudur. SBOM envanteri bu soruyu hızlı yanıtlamak için kullanılır; ancak her SBOM satırı gerçek bir risk değildir. VEX (Vulnerability Exploitability eXchange) belgeleri bir üründeki bileşenin o açıktan etkilenip etkilenmediğini, etkileniyorsa hangi koşullarda sömürülebildiğini veya etkilenmediğini açıklar. OpenVEX ve CSAF gibi biçimler bu istihbaratı makine tarafından okunabilir kılar.`,
            `When a vulnerability is announced the first question is "are we affected?". The SBOM inventory answers this quickly, but not every SBOM line is a real risk. VEX (Vulnerability Exploitability eXchange) documents explain whether a component in a product is affected by that vulnerability, under which conditions it is exploitable or whether it is not affected. Formats such as OpenVEX and CSAF make this intelligence machine-readable.`
          ),
          code(
            "SBOM taraması ve yüksek öncelikli bulgular",
            "SBOM scanning and high-priority findings",
            `grype sbom:sbom.cdx.json --fail-on high
trivy sbom sbom.spdx.json --severity HIGH,CRITICAL
grype sbom:sbom.cdx.json -o json | jq -r '.matches[] | select(.vulnerability.severity == "Critical") | [.artifact.name, .artifact.version, .vulnerability.id, .vulnerability.fixedInVersion] | @tsv'
grype db update
syft dir:. -o cyclonedx-json=sbom-latest.cdx.json`,
            "grype --fail-on high yüksek veya kritik bulgu varsa sıfır dışı dönüş kodu üretir ve CI'da derlemeyi durdurabilir. trivy SBOM dosyasını doğrudan tarayabilir. jq filtresi kritik bulguları paket, sürüm, CVE ve düzeltilmiş sürüm bilgisiyle tablo halinde gösterir. Tarama veritabanını güncel tutmadan yapılan sonuçlar yanıltıcı olabilir.",
            "grype --fail-on high returns a non-zero exit code when high or critical findings exist and can stop a CI build. trivy can scan an SBOM file directly. The jq filter lists critical findings with package, version, CVE and fixed version. Results from scanning without an updated vulnerability database can be misleading."
          ),
          p(
            `Olay müdahalesi için önceden senaryo hazırlayın: ele geçirilmiş bir bağımlılık veya yayın anahtarı tespit edildiğinde hangi artefaktlar geri çağrılacak, hangi imajlar yeniden derlenecek, hangi müşteriler bilgilendirilecek ve adli kanıtlar nasıl korunacak? Kayıt defterindeki imajları silmek yerine karantinaya almak, imza ve atıf kayıtlarını korumak ve yeniden derlemeyi temiz bir ortamda yapmak gerekir.`,
            `Prepare incident scenarios in advance: when a compromised dependency or release key is detected, which artifacts will be recalled, which images rebuilt, which customers notified and how forensic evidence preserved? Quarantine registry images instead of deleting them, preserve signature and attestation records and rebuild in a clean environment.`
          )
        ]
      ),
      section(
        "ci-platforms",
        "activity",
        "CI platformları ve tedarik zinciri saldırı yüzeyi",
        "CI platforms and the supply chain attack surface",
        [
          p(
            `GitHub Actions, GitLab CI ve Jenkins gibi platformlar farklı güvenlik modelleri sunar; ortak nokta, iş akışı tanımlarının da kaynak kod gibi incelenmesi ve sürümlenmesi gerektiğidir. Pull request tetikleyicileri, ortam değişkenleri, önbellekler, artefaktlar ve üçüncü taraf eklentiler saldırganın ilgisini çeker. İş akışlarını kod olarak yönetin, değişikliklerini zorunlu incelemeye tabi tutun ve üretim gizli bilgilerine yalnızca korumalı ortamlar üzerinden erişim verin.`,
            `Platforms such as GitHub Actions, GitLab CI and Jenkins offer different security models; the common point is that workflow definitions must be reviewed and versioned like source code. Pull request triggers, environment variables, caches, artifacts and third-party plugins attract attackers. Manage workflows as code, require review for their changes and allow access to production secrets only through protected environments.`
          ),
          table(
            ["Yüzey", "GitHub Actions", "GitLab CI", "Jenkins"],
            ["Surface", "GitHub Actions", "GitLab CI", "Jenkins"],
            [
              ["Kimlik bilgisi", "GITHUB_TOKEN, OIDC", "CI_JOB_TOKEN, OIDC", "Credentials, OIDC plugin"],
              ["Üçüncü taraf kod", "Action SHA sabitleme", "Include ve bileşen sürümü", "Eklenti sürümü ve imzası"],
              ["Tetikleyici riski", "pull_request_target", "Protected branch ve ortam", "Multibranch ve webhook"],
              ["Önbellek", "Cache anahtarı ve zehirlenme", "Cache key ve erişim", "Paylaşılan workspace"],
              ["Artefakt", "Attestation ve imza", "Artefakt imzalama ve SBOM", "Arşiv bütünlüğü"],
              ["Gizli bilgi", "Environment ve OIDC", "Protected environment", "Credential binding"]
            ],
            [
              ["Credential", "GITHUB_TOKEN, OIDC", "CI_JOB_TOKEN, OIDC", "Credentials, OIDC plugin"],
              ["Third-party code", "Pin action SHA", "Include and component version", "Plugin version and signature"],
              ["Trigger risk", "pull_request_target", "Protected branch and environment", "Multibranch and webhook"],
              ["Cache", "Cache key and poisoning", "Cache key and access", "Shared workspace"],
              ["Artifact", "Attestation and signature", "Artifact signing and SBOM", "Archive integrity"],
              ["Secret", "Environment and OIDC", "Protected environment", "Credential binding"]
            ]
          ),
          p(
            `Özellikle pull_request_target gibi hedef dalın gizli bilgilerine erişebilen tetikleyicilerde çekme isteğinden gelen kodu doğrudan çalıştırmak tehlikelidir. Güvenilmeyen kodu izole bir işte çalıştırın, ardından ayrı bir işte güvenilir adımlarla artefaktı işleyin. Jenkins gibi kendi barındırdığınız sistemlerde eklentileri güncel tutun, yönetici erişimini sınırlayın ve ajan makinelerini işler arasında temizleyin.`,
            `Triggers such as pull_request_target that can access the target branch's secrets make it dangerous to run pull request code directly. Run untrusted code in an isolated job, then process the artifact in a separate trusted job. On self-hosted systems such as Jenkins keep plugins updated, restrict administrator access and clean agent machines between jobs.`
          )
        ]
      ),
      section(
        "standards-compliance",
        "file-text",
        "Standartlar, mevzuat ve uyum eşlemesi",
        "Standards, regulation and compliance mapping",
        [
          p(
            `Tedarik zinciri güvenliği çeşitli standart ve düzenlemelerin ortak konusudur. NIST SSDF (SP 800-218) güvenli yazılım geliştirme uygulamalarını, ABD 14028 sayılı başkanlık emri ve CISA rehberleri SBOM ve tedarik zinciri güvenliğini, Avrupa Birliği Siber Dayanıklılık Yasası (CRA) ise ürünlerde güvenlik güncellemeleri ve SBOM yükümlülüklerini gündeme getirmiştir. SPDX ISO/IEC 5962 olarak, CycloneDX ise ECMA-424 olarak standartlaştırılmıştır.`,
            `Supply chain security is a common subject across standards and regulations. NIST SSDF (SP 800-218) covers secure software development practices, US Executive Order 14028 and CISA guidance address SBOM and supply chain security, and the EU Cyber Resilience Act (CRA) introduces security update and SBOM obligations for products. SPDX is standardised as ISO/IEC 5962 and CycloneDX as ECMA-424.`
          ),
          table(
            ["Çerçeve", "Odak", "Pratik karşılık"],
            ["Framework", "Focus", "Practical mapping"],
            [
              ["NIST SSDF SP 800-218", "Güvenli geliştirme yaşam döngüsü", "Tehdit modeli, kod incelemesi, güvenli derleme, doğrulama"],
              ["SLSA", "Derleme ve kaynak bütünlüğü", "Provenans, L1-L3 yol haritası, slsa-verifier"],
              ["SPDX / CycloneDX", "SBOM biçimi", "Derleme sırasında SBOM üretimi ve imza"],
              ["Sigstore / in-toto", "İmza ve atıf", "Keyless imza, Rekor, DSSE atıfları"],
              ["OpenSSF Scorecard", "Açık kaynak depo sağlığı", "Bağımlılık seçimi ve tedarikçi değerlendirmesi"],
              ["CRA ve EO 14028", "Düzenleyici beklentiler", "SBOM, VEX, güvenlik duyuruları, güncelleme süreci"]
            ],
            [
              ["NIST SSDF SP 800-218", "Secure development lifecycle", "Threat model, code review, secure build, verification"],
              ["SLSA", "Build and source integrity", "Provenance, L1-L3 roadmap, slsa-verifier"],
              ["SPDX / CycloneDX", "SBOM format", "Generate and sign SBOM during the build"],
              ["Sigstore / in-toto", "Signature and attestation", "Keyless signature, Rekor, DSSE attestations"],
              ["OpenSSF Scorecard", "Open-source repository health", "Dependency selection and supplier assessment"],
              ["CRA and EO 14028", "Regulatory expectations", "SBOM, VEX, security advisories, update process"]
            ]
          ),
          callout(
            "info",
            "Uyum, güvenliğin yan ürünü olmalıdır",
            "Compliance should be a by-product of security",
            "Yalnızca denetim için belge üretmek tedarik zincirini güvenli yapmaz. SBOM, imza, atıf ve politika kontrollerini gerçek derleme hattına yerleştirdiğinizde hem denetim hem de operasyonel güvenlik aynı veriden faydalanır.",
            "Producing documents only for an audit does not make the supply chain secure. When you place SBOM, signature, attestation and policy checks into the real build pipeline, both audit and operational security benefit from the same data."
          )
        ]
      ),
      section(
        "reference-pipeline",
        "git-branch",
        "Uçtan uca referans iş akışı",
        "End-to-end reference workflow",
        [
          p(
            `Aşağıdaki örnek, bir Go ikilisini derleyen, SBOM üreten, provenans atfı oluşturan ve artefaktı Sigstore ile imzalayan minimal bir yayın iş akışını gösterir. Üretimde tüm action'ları tam commit SHA'sına sabitleyin, ortam koruması ve onay kapısı ekleyin, gizli bilgileri yalnızca OIDC ile kısa ömürlü olarak kullanın ve çıktıları uzun süreli saklama ve şeffaflık günlüğüyle ilişkilendirin.`,
            `The example below shows a minimal release workflow that builds a Go binary, generates an SBOM, creates a provenance attestation and signs the artifact with Sigstore. In production pin every action to a full commit SHA, add environment protection and an approval gate, use secrets only as short-lived OIDC credentials and associate outputs with long-term retention and the transparency log.`
          ),
          code(
            "Tam yayın iş akışı örneği",
            "Complete release workflow example",
            `name: release
on:
  push:
    tags:
      - "v*"
permissions:
  contents: read
  id-token: write
  attestations: write
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          persist-credentials: false
      - uses: actions/setup-go@v5
        with:
          go-version-file: go.mod
      - run: go build -trimpath -buildvcs=true -o dist/app ./cmd/app
      - uses: anchore/sbom-action@v0
        with:
          path: .
          format: spdx-json
          output-file: dist/sbom.spdx.json
      - uses: actions/attest-build-provenance@v2
        with:
          subject-path: dist/app
      - uses: sigstore/cosign-installer@v3
      - run: cosign sign-blob --yes --bundle dist/app.bundle dist/app
      - run: cosign attest-blob --yes --predicate dist/sbom.spdx.json --type spdxjson --bundle dist/sbom.bundle dist/app
      - uses: actions/upload-artifact@v4
        with:
          name: release-artifacts
          path: dist/`,
            "Bu iş akışında attest-build-provenance GitHub'ın OIDC kimliğiyle imzalı provenans üretir; cosign sign-blob ve attest-blob ise artefaktı ve SBOM atfını Sigstore'a kaydeder. Üretimde anchore/sbom-action, actions/checkout ve diğer tüm action'ları SHA ile sabitleyin. Yükleme öncesi artefaktların izinlerini ve boyutlarını sınırlayın; imzalama adımını yalnızca etiketle tetiklenen güvenilir iş akışında çalıştırın.",
            "In this workflow attest-build-provenance creates signed provenance with GitHub's OIDC identity, while cosign sign-blob and attest-blob record the artifact and SBOM attestation in Sigstore. In production pin anchore/sbom-action, actions/checkout and every other action by SHA. Restrict artifact permissions and sizes before upload and run the signing step only in a trusted workflow triggered by a tag."
          )
        ]
      ),
      section(
        "implementation-roadmap",
        "list",
        "Olgunluk yol haritası ve ölçüm",
        "Maturity roadmap and measurement",
        [
          p(
            `Tedarik zinciri güvenliğini bir anda kurmaya çalışmak çoğu ekibi yorar. Aşamalı bir yol izleyin: önce envanter ve görünürlük, sonra derleme sertleştirmesi, ardından imzalama ve atıflar, daha sonra tüketici politikası ve yeniden üretilebilirlik. Her aşamada ölçülebilir çıktılar tanımlayın: SBOM kapsama oranı, imzalı artefakt oranı, SLSA seviyesi, doğrulama başarısızlığında dağıtımın durma oranı ve ortalama yama süresi.`,
            `Trying to implement supply chain security all at once exhausts most teams. Follow a phased path: inventory and visibility first, then build hardening, then signing and attestations, then consumer policy and reproducibility. Define measurable outputs at every stage: SBOM coverage, signed artifact ratio, SLSA level, deployment stop rate on verification failure and mean time to patch.`
          ),
          table(
            ["Aşama", "Hedef", "Çıktı", "Ölçüt"],
            ["Phase", "Goal", "Output", "Metric"],
            [
              ["0. Görünürlük", "Bağımlılık ve artefakt envanteri", "Kilit dosyaları, SBOM, kayıt defteri", "Kapsanan depo ve imaj oranı"],
              ["1. Temel", "Derleme ve CI en az yetki", "Sabitlenmiş action, OIDC, korumalı dal", "Açık kritik yapılandırma sayısı"],
              ["2. Provenans", "SLSA L1-L2 ve imzalı atıflar", "Provenans, imza, Rekor kaydı", "İmzalı sürüm oranı"],
              ["3. Zorlama", "Tüketici politikası", "Kabul denetleyicisi, doğrulama kapısı", "Politika dışı dağıtım sayısı"],
              ["4. Olgunluk", "Yeniden üretilebilirlik ve VEX", "Bağımsız yeniden derleme, VEX akışı", "Yeniden üretim başarı oranı, yama süresi"]
            ],
            [
              ["0. Visibility", "Dependency and artifact inventory", "Lockfiles, SBOM, registry", "Covered repository and image ratio"],
              ["1. Baseline", "Least-privilege build and CI", "Pinned actions, OIDC, protected branch", "Count of critical misconfigurations"],
              ["2. Provenance", "SLSA L1-L2 and signed attestations", "Provenance, signature, Rekor record", "Signed release ratio"],
              ["3. Enforcement", "Consumer policy", "Admission controller, verification gate", "Policy-violating deployments"],
              ["4. Maturity", "Reproducibility and VEX", "Independent rebuild, VEX flow", "Rebuild success rate, patch time"]
            ]
          ),
          p(
            `Ölçümleri yalnızca raporlamak için değil, zayıf noktaları önceliklendirmek için kullanın. Örneğin SBOM kapsamı yüksek olup imza doğrulaması hiç uygulanmıyorsa bir sonraki adım doğrulama kapısıdır. Tüm sürümler imzalı olsa bile yeniden üretilebilirlik yoksa derleme sunucusunun ele geçirilmesi hâlâ fark edilmeyebilir. Risk temelli yaklaşım, en kritik ürün ve artefaktlardan başlamanızı sağlar.`,
            `Use measurements not only for reporting but to prioritise weaknesses. For example, if SBOM coverage is high but signature verification is not enforced, the next step is a verification gate. Even if all releases are signed, without reproducibility a build server compromise can still go unnoticed. A risk-based approach lets you start with the most critical products and artifacts.`
          )
        ]
      ),
      section(
        "failure-modes",
        "alert-circle",
        "Hata ayıklama ve yaygın hata modları",
        "Debugging and common failure modes",
        [
          p(
            `Doğrulama hataları genellikle yapılandırma uyuşmazlığından kaynaklanır: yanlış sertifika kimliği, yanlış OIDC veren kurum, eski Rekor kanıtı, farklı kayıt defteri adresi veya beklenmeyen atıf türü. Sorunu çözmek için doğrulama komutunu ayrıntılı çıktıyla çalıştırın, sertifikadaki konu ve vereni inceleyin, atıf yükünü çözümleyin ve artefakt dijentinin beklenen sürümle eşleştiğini doğrulayın.`,
            `Verification failures usually come from configuration mismatches: wrong certificate identity, wrong OIDC issuer, stale Rekor proof, different registry address or unexpected attestation type. To resolve the issue run the verification command with verbose output, inspect the subject and issuer in the certificate, decode the attestation payload and verify the artifact digest matches the expected version.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["İmza doğrulanamıyor", "Yanlış kimlik veya veren kurum", "Tam sertifika kimliği ve OIDC verenini girin"],
              ["Atıf bulunamadı", "Atıf farklı dijeste eklenmiş", "Doğru imaj dijentini ve atıf türünü kullanın"],
              ["Provenans kaynakla uyuşmuyor", "Yanlış depo, etiket veya commit", "Kaynak URI'sini ve sürüm etiketini doğrulayın"],
              ["Yeniden derleme farklı çıktı", "Zaman, yol veya araç zinciri farkı", "SOURCE_DATE_EPOCH ve trimpath ayarlayın"],
              ["SBOM boş görünüyor", "Yanlış dizin veya derinlik", "Doğru hedefi ve kapsamı tarayın"],
              ["Politika mevcut imajı reddediyor", "Eski imaj imzalı değil", "İmajı yeniden imzalayın veya karantinaya alın"],
              ["Rezor doğrulaması başarısız", "Ağ erişimi veya saat hatası", "Güncel TUF kökünü ve sistem saatini kontrol edin"]
            ],
            [
              ["Signature fails verification", "Wrong identity or issuer", "Provide exact certificate identity and OIDC issuer"],
              ["Attestation not found", "Attestation attached to a different digest", "Use the correct image digest and attestation type"],
              ["Provenance does not match source", "Wrong repository, tag or commit", "Verify source URI and release tag"],
              ["Rebuild produces different output", "Time, path or toolchain difference", "Set SOURCE_DATE_EPOCH and trimpath"],
              ["SBOM appears empty", "Wrong directory or depth", "Scan the correct target and scope"],
              ["Policy rejects existing image", "Legacy image is unsigned", "Re-sign the image or quarantine it"],
              ["Rekor verification fails", "Network access or clock error", "Check current TUF root and system time"]
            ]
          ),
          code(
            "Doğrulama hatalarını inceleme",
            "Inspecting verification failures",
            `cosign verify --verbose --certificate-identity https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.2.3 --certificate-oidc-issuer https://token.actions.githubusercontent.com ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
cosign verify-attestation --type spdxjson --certificate-identity https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.2.3 --certificate-oidc-issuer https://token.actions.githubusercontent.com ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000 | jq -r '.payload' | base64 -d | jq .
cosign tree ghcr.io/example/app@sha256:0000000000000000000000000000000000000000000000000000000000000000
gh attestation verify app.tar.gz --repo example/app --verbose`,
            "verbose çıktısı sertifika zincirini, imzalayan kimliği ve Rekor kanıtını gösterir. tree komutuyla hangi tür atıfların hangi dijeste bağlı olduğunu doğrulayın. jq ile çözümlenen atıf yükünde subject digest, predicateType ve builder bilgisinin beklediğinizle eşleştiğini kontrol edin. Hatayı düzeltmeden politikayı gevşetmeyin.",
            "Verbose output shows the certificate chain, signer identity and Rekor proof. Use tree to confirm which attestation types are attached to which digest. In the attestation payload decoded with jq check that subject digest, predicateType and builder match expectations. Do not relax the policy before fixing the error."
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
            ["Tehdit modelini, kritik artefaktları ve kabul edilebilir riskleri belirledim", "I defined the threat model, critical artifacts and acceptable risks"],
            ["Bağımlılıkları kilit dosyası ve hash ile sabitledim, özel kayıt defterlerini yönlendirdim", "I pinned dependencies with lockfiles and hashes and routed private registries"],
            ["Kaynak depoda dal koruması, zorunlu inceleme ve imzalı etiketleri etkinleştirdim", "I enabled branch protection, mandatory review and signed tags in the source repository"],
            ["CI iş akışlarında en az yetki, OIDC ve SHA sabitlemesi kullandım", "I used least privilege, OIDC and SHA pinning in CI workflows"],
            ["Derleme sırasında SPDX veya CycloneDX SBOM üretip artefaktla ilişkilendirdim", "I generated an SPDX or CycloneDX SBOM during the build and tied it to the artifact"],
            ["Artefaktları digest ile imzaladım ve kimlik/veren kurum doğrulamasını zorunlu kıldım", "I signed artifacts by digest and enforced identity and issuer verification"],
            ["SLSA L1-L2 provenansını üretip imzaladım ve gerekli yerde doğruladım", "I generated and signed SLSA L1-L2 provenance and verified it where required"],
            ["Kritik bir artefakt için yeniden üretilebilir derlemeyi test ettim", "I tested reproducible builds for a critical artifact"],
            ["Tüketici tarafında imza, atıf ve SBOM doğrulamasını otomatikleştirdim", "I automated signature, attestation and SBOM verification on the consumer side"],
            ["VEX, açık taraması ve olay müdahalesi senaryosunu tanımladım", "I defined VEX, vulnerability scanning and an incident response scenario"],
            ["Ölçümleri ve geri alma planını düzenli olarak gözden geçiriyorum", "I regularly review metrics and the rollback plan"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak SLSA, Sigstore, SBOM ve yazılım tedarik zinciri güvenliğinin ne anlama geldiğini açıklar; ikincisi Türkçe olarak tedarik zinciri saldırılarından nasıl korunulacağını ele alır. Ek videolar İngilizce olarak Syft ve Grype ile SBOM üretimi ve açık taramasını, Türkçe olarak SolarWinds vakasını ve sonrasında alınacak dersleri inceler.`,
            `The two main videos cover the topic in two languages: the first explains what SLSA, Sigstore, SBOM and software supply chain security mean in English; the second discusses how to protect against supply chain attacks in Turkish. The extras cover SBOM generation and vulnerability scanning with Syft and Grype in English and examine the SolarWinds case and its lessons in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "hF95PiItWtM",
              "SLSA, SigStore, SBOM & Software Supply Chain Security. What does it all mean?",
              "SLSA, SigStore, SBOM & Software Supply Chain Security. What does it all mean?",
              "NDC Conferences (İngilizce)",
              "NDC Conferences (English)",
              "SBOM, SLSA, Sigstore ve provenans kavramlarını yazılım tedarik zinciri güvenliği bağlamında anlaşılır biçimde açıklar.",
              "Explains SBOM, SLSA, Sigstore and provenance concepts in the context of software supply chain security."
            ),
            video(
              "qklrlSz78d0",
              "Tedarik Zinciri Saldırılarından (Supply Chain Attacks) nasıl korunuruz?",
              "Tedarik Zinciri Saldırılarından (Supply Chain Attacks) nasıl korunuruz?",
              "Gökhan Güzelkokar (Türkçe)",
              "Gökhan Güzelkokar (Turkish)",
              "Tedarik zinciri saldırılarının nasıl işlediğini ve kurumların hangi temel önlemleri alabileceğini Türkçe olarak anlatır.",
              "Explains in Turkish how supply chain attacks work and which basic measures organisations can take."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Syft ve Grype araçlarıyla SBOM üretimi ve açık taramasını gösterir; ikincisi Türkçe olarak SolarWinds saldırısını ve sonrasında alınacak dersleri inceler.`,
            `Two extras: the first demonstrates SBOM generation and vulnerability scanning with Syft and Grype in English; the second examines the SolarWinds attack and its lessons in Turkish.`,
            [
              video(
                "aLG_B7TH_kc",
                "Easy SBOM & Vuln Scanning with Syft & Grype (Getting Started Tutorial)",
                "Easy SBOM & Vuln Scanning with Syft & Grype (Getting Started Tutorial)",
                "Anchore (İngilizce)",
                "Anchore (English)",
                "Syft ile ilk SBOM'u üretmeyi ve Grype ile güvenlik açıklarını taramayı uygulamalı olarak gösterir.",
                "Demonstrates generating a first SBOM with Syft and scanning for vulnerabilities with Grype."
              ),
              video(
                "JJzViFGyxu8",
                "Solarwinds Vaka Analizi: Ne oldu? Sonrasında Ne Yapabiliriz?",
                "Solarwinds Vaka Analizi: Ne oldu? Sonrasında Ne Yapabiliriz?",
                "ISACA İstanbul Chapter (Türkçe)",
                "ISACA İstanbul Chapter (Turkish)",
                "SolarWinds saldırısının nasıl gerçekleştiğini ve tedarik zinciri güvenliği için çıkarılacak dersleri vaka analizi olarak ele alır.",
                "Examines how the SolarWinds attack happened and the lessons for supply chain security as a case study."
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
            `Aşağıdaki sekiz resmî kaynak SBOM, SLSA, imzalama, atıflar ve yeniden üretilebilir derlemeler konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve araç komutlarını kendi ortamınızdaki sürümlere göre doğrulayın.`,
            `The eight official resources below are primary references for SBOM, SLSA, signing, attestations and reproducible builds. Verify version differences and tool commands against the versions in your own environment.`
          ),
          links("", "", [
            ext("https://slsa.dev/", "SLSA", "SLSA spesifikasyonu, seviyeler, provenans şeması ve doğrulama araçları.", "SLSA specification, levels, provenance schema and verification tools."),
            ext("https://spdx.dev/", "SPDX", "SPDX SBOM standardı, spesifikasyonu ve araç ekosistemi.", "SPDX SBOM standard, specification and tooling ecosystem."),
            ext("https://cyclonedx.org/", "CycloneDX", "CycloneDX SBOM standardı, spesifikasyonu ve araçları.", "CycloneDX SBOM standard, specification and tools."),
            ext("https://www.sigstore.dev/", "Sigstore", "Keyless imzalama, Fulcio, Rekor ve şeffaflık günlüğü hakkında resmî kaynak.", "Official resource on keyless signing, Fulcio, Rekor and the transparency log."),
            ext("https://github.com/sigstore/cosign", "cosign", "Artefakt imzalama, doğrulama ve atıf komutları için resmî depo ve belgeler.", "Official repository and documentation for artifact signing, verification and attestation commands."),
            ext("https://in-toto.io/", "in-toto", "Tedarik zinciri adımlarının bütünlüğü ve atıf çerçevesi hakkında resmî belgeler.", "Official documentation on supply chain step integrity and the attestation framework."),
            ext("https://reproducible-builds.org/", "Reproducible Builds", "Yeniden üretilebilir derleme ilkeleri, araçlar ve proje belgeleri.", "Reproducible build principles, tools and project documentation."),
            ext("https://openssf.org/", "OpenSSF", "Açık kaynak tedarik zinciri güvenliği projeleri, Scorecard ve rehberler.", "Open-source supply chain security projects, Scorecard and guides.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideSupplyChain]);
})();
