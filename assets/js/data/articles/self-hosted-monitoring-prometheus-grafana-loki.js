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


  var guideMonitoring = {
    id: "self-hosted-monitoring-prometheus-grafana-loki",
    category: "network-server",
    order: 33.5,
    icon: "activity",
    tone: "teal",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 57,
    level: L("İleri", "Advanced"),
    title: L(
      "Sistem İzleme ve Günlük Yönetimi: Prometheus, Grafana ve Loki ile Kendi Barındırma İzleme Yığını",
      "System Monitoring and Log Management: A Self-Hosted Observability Stack with Prometheus, Grafana and Loki"
    ),
    summary: L(
      "Kendi sunucunuzda uçtan uca gözlemlenebilirlik kurun: Prometheus metrik toplama, node_exporter ve diğer exporter'lar, PromQL, Alertmanager, Grafana panoları, Loki günlük toplama, LogQL, güvenlik, saklama ve sorun giderme.",
      "Build end-to-end observability on your own server: Prometheus metrics collection, node_exporter and other exporters, PromQL, Alertmanager, Grafana dashboards, Loki log collection, LogQL, security, retention and troubleshooting."
    ),
    highlights: L(
      [
        "Metrik, günlük ve iz kavramları, kartinalite ve saklama maliyeti",
        "Docker Compose ile Prometheus, Alertmanager, Grafana, Loki ve exporter dağıtımı",
        "PromQL sorguları, kayıt kuralları, uyarı kuralları ve bildirim yönlendirme",
        "Grafana panoları, LogQL, TLS/kimlik doğrulama, yedekleme ve kapasite planlama"
      ],
      [
        "Metrics, logs and traces; cardinality and retention cost",
        "Deploying Prometheus, Alertmanager, Grafana, Loki and exporters with Docker Compose",
        "PromQL queries, recording rules, alert rules and notification routing",
        "Grafana dashboards, LogQL, TLS/authentication, backups and capacity planning"
      ]
    ),
    tags: L(
      ["Prometheus", "Grafana", "Loki", "İzleme", "Günlük", "Gözlemlenebilirlik", "Docker"],
      ["Prometheus", "Grafana", "Loki", "Monitoring", "Logging", "Observability", "Docker"]
    ),
    sections: [
      section(
        "observability",
        "circle-help",
        "Gözlemlenebilirlik: metrik, günlük ve iz arasındaki fark",
        "Observability: the difference between metrics, logs and traces",
        [
          p(
            `Gözlemlenebilirlik, bir sistemin iç durumunu dışarıdan toplanan verilerle anlayabilme yeteneğidir. Üç temel sinyal türü vardır: metrikler sayısal ve zaman serisi verileridir; günlükler belirli olayların zaman damgalı kayıtlarıdır; izler ise bir isteğin birden fazla servis arasındaki yolculuğunu gösterir. Prometheus metrikler, Loki günlükler, Grafana ise bu verilerin görselleştirilmesi ve uyarılarla birleştirilmesi için kullanılır.`,
            `Observability is the ability to understand a system's internal state from externally collected data. There are three main signal types: metrics are numeric time-series data; logs are timestamped records of specific events; traces show a request's journey across multiple services. Prometheus collects metrics, Loki collects logs and Grafana visualises and combines this data with alerting.`
          ),
          table(
            ["Sinyal", "Örnek", "Güçlü yön", "Maliyet"],
            ["Signal", "Example", "Strength", "Cost"],
            [
              ["Metrik", "CPU kullanımı, istek sayısı", "Ucuz, hızlı sorgulanır, uzun saklanır", "Kartinalite patlaması"],
              ["Günlük", "Hata mesajı, erişim kaydı", "Ayrıntılı bağlam", "Depolama ve dizinleme"],
              ["İz", "İstek zinciri, gecikme dağılımı", "Servisler arası nedensellik", "Örnekleme ve altyapı"],
              ["Olay", "Dağıtım, yapılandırma değişikliği", "Değişiklik bağlamı", "Korelasyon ihtiyacı"]
            ],
            [
              ["Metric", "CPU usage, request count", "Cheap, fast to query, long retention", "Cardinality explosion"],
              ["Log", "Error message, access record", "Detailed context", "Storage and indexing"],
              ["Trace", "Request chain, latency distribution", "Cross-service causality", "Sampling and infrastructure"],
              ["Event", "Deployment, configuration change", "Change context", "Correlation needed"]
            ]
          ),
          p(
            `İzleme sistemini kurarken yalnızca araçları değil, hangi sorulara yanıt vermek istediğinizi tanımlayın. Sunucu çöküyor mu, disk doluyor mu, servis yavaşladı mı, hata oranı arttı mı, sertifika süresi doluyor mu gibi sorular metrik ve uyarıların temelini oluşturur. Her metriği ve her günlüğü sınırsız toplamak maliyeti artırır ve gürültü yaratır. Etiketleri düşük kartinaliteli tutmak, uzun vadeli saklama ve hızlı sorgu için kritiktir.`,
            `When building a monitoring system define not only the tools but the questions you want to answer. Questions such as is the server down, is the disk filling, has a service slowed, has the error rate increased, is a certificate expiring form the basis of metrics and alerts. Collecting every metric and log without limits increases cost and creates noise. Keeping label cardinality low is critical for long retention and fast queries.`
          )
        ]
      ),
      section(
        "architecture",
        "layers",
        "Yığın mimarisi: çekme modeli, bileşenler ve portlar",
        "Stack architecture: pull model, components and ports",
        [
          p(
            `Prometheus hedef sistemlerdeki exporter'lardan HTTP üzerinden metrik çeker. Bu çekme modeli, hedefin ayakta olup olmadığını da doğal olarak izler. Alertmanager Prometheus'tan gelen uyarıları gruplar, susturur ve e-posta, webhook veya mesajlaşma kanallarına yönlendirir. Grafana veri kaynağı olarak Prometheus ve Loki'ye bağlanır. Loki, Promtail veya Alloy gibi bir ajanla toplanan günlükleri etiketleyerek depolar.`,
            `Prometheus pulls metrics over HTTP from exporters on target systems. This pull model naturally tracks whether a target is up. Alertmanager groups, silences and routes alerts from Prometheus to email, webhook or messaging channels. Grafana connects to Prometheus and Loki as data sources. Loki stores logs collected by an agent such as Promtail or Alloy and indexed by labels.`
          ),
          table(
            ["Bileşen", "Port", "Görev", "Erişim"],
            ["Component", "Port", "Role", "Access"],
            [
              ["Prometheus", "9090", "Metrik toplama ve sorgulama", "Yerel ağ veya VPN"],
              ["node_exporter", "9100", "Sunucu metrikleri", "Yalnızca Prometheus"],
              ["Alertmanager", "9093", "Uyarı yönlendirme", "Yerel ağ veya VPN"],
              ["Grafana", "3000", "Panolar ve görselleştirme", "Kimlik doğrulamalı ters vekil"],
              ["Loki", "3100", "Günlük depolama ve sorgulama", "İç ağ"],
              ["Promtail veya Alloy", "9080", "Günlük toplama", "İç ağ"],
              ["cAdvisor", "8080", "Konteyner metrikleri", "Yalnızca Prometheus"],
              ["Blackbox exporter", "9115", "Uç nokta ve sertifika testi", "Yalnızca Prometheus"]
            ],
            [
              ["Prometheus", "9090", "Metric collection and querying", "Local network or VPN"],
              ["node_exporter", "9100", "Host metrics", "Prometheus only"],
              ["Alertmanager", "9093", "Alert routing", "Local network or VPN"],
              ["Grafana", "3000", "Dashboards and visualisation", "Authenticated reverse proxy"],
              ["Loki", "3100", "Log storage and querying", "Internal network"],
              ["Promtail or Alloy", "9080", "Log collection", "Internal network"],
              ["cAdvisor", "8080", "Container metrics", "Prometheus only"],
              ["Blackbox exporter", "9115", "Endpoint and certificate checks", "Prometheus only"]
            ]
          ),
          p(
            `Tek bir sunucuda tüm bileşenleri çalıştırmak küçük ortamlar için uygundur; üretimde Prometheus, Loki ve Grafana ayrı makinelere veya en azından ayrı disk alanlarına dağıtılmalıdır. Prometheus zaman serisi veritabanı yerel diskte büyür; Loki günlük verisi de benzer biçimde büyür. İzleme sisteminin kendisi izlenmeli, disk dolduğunda veya servis çöktüğünde uyarı üretebilmelidir.`,
            `Running all components on one server suits small environments; in production Prometheus, Loki and Grafana should be spread across separate machines or at least separate disk areas. Prometheus's time-series database grows on local disk and Loki log data grows similarly. The monitoring system itself must be monitored and able to raise alerts when disk fills or a service crashes.`
          )
        ]
      ),
      section(
        "docker-compose",
        "file-text",
        "Docker Compose ile izleme yığınını dağıtma",
        "Deploying the monitoring stack with Docker Compose",
        [
          p(
            `Aşağıdaki Compose dosyası Prometheus, Alertmanager, Grafana, Loki ve Promtail bileşenlerini tek bir ağ üzerinde çalıştırır. Bağlantı noktalarını 127.0.0.1 adresine bağlamak, servislerin doğrudan dışarıdan erişilmesini engeller; uzaktan erişim için VPN veya ters vekil kullanın. Yapılandırma dosyaları host üzerinde tutulur ve konteynerlere salt okunur bağlanır; böylece güncelleme ve yedekleme kolaydır.`,
            `The Compose file below runs Prometheus, Alertmanager, Grafana, Loki and Promtail on a single network. Binding ports to 127.0.0.1 prevents direct external access; use a VPN or reverse proxy for remote access. Configuration files live on the host and are mounted read-only into containers, making updates and backups easy.`
          ),
          code(
            "compose.yaml",
            "compose.yaml",
            `services:
  prometheus:
    image: prom/prometheus:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:9090:9090"
    volumes:
      - ./prometheus/prometheus.yml:/etc/prometheus/prometheus.yml:ro
      - ./prometheus/rules:/etc/prometheus/rules:ro
      - prometheus_data:/prometheus
    command:
      - --config.file=/etc/prometheus/prometheus.yml
      - --storage.tsdb.path=/prometheus
      - --storage.tsdb.retention.time=30d
      - --web.enable-lifecycle
    networks:
      - monitoring

  alertmanager:
    image: prom/alertmanager:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:9093:9093"
    volumes:
      - ./alertmanager/alertmanager.yml:/etc/alertmanager/alertmanager.yml:ro
      - alertmanager_data:/alertmanager
    networks:
      - monitoring

  grafana:
    image: grafana/grafana:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:3000:3000"
    environment:
      GF_SECURITY_ADMIN_USER: admin
      GF_SECURITY_ADMIN_PASSWORD: CHANGE_ME
      GF_USERS_ALLOW_SIGN_UP: "false"
    volumes:
      - grafana_data:/var/lib/grafana
      - ./grafana/provisioning:/etc/grafana/provisioning:ro
    networks:
      - monitoring

  loki:
    image: grafana/loki:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:3100:3100"
    volumes:
      - ./loki/loki-config.yml:/etc/loki/local-config.yaml:ro
      - loki_data:/loki
    command:
      - -config.file=/etc/loki/local-config.yaml
    networks:
      - monitoring

  promtail:
    image: grafana/promtail:latest
    restart: unless-stopped
    volumes:
      - ./promtail/promtail-config.yml:/etc/promtail/config.yml:ro
      - /var/log:/var/log:ro
      - promtail_positions:/tmp
    command:
      - -config.file=/etc/promtail/config.yml
    networks:
      - monitoring

  node-exporter:
    image: prom/node-exporter:latest
    restart: unless-stopped
    pid: host
    volumes:
      - /:/host:ro,rslave
    command:
      - --path.rootfs=/host
    networks:
      - monitoring

volumes:
  prometheus_data:
  alertmanager_data:
  grafana_data:
  loki_data:
  promtail_positions:

networks:
  monitoring:
    driver: bridge`,
            "CHANGE_ME değerini güçlü bir parolayla değiştirin. Grafana parolasını daha sonra değiştirecekseniz ortam değişkenini kaldırmak veya kalıcı veritabanını kullanmak gerekir. Prometheus lifecycle özelliği yapılandırmayı yeniden başlatmadan yeniden yüklemeyi sağlar; bu uç noktayı dışarıya açmayın. node-exporter host kök dosya sistemini salt okunur bağlar; bazı dağıtımlarda ek seçenekler gerekebilir.",
            "Replace CHANGE_ME with a strong password. If you want to change the Grafana password later remove the environment variable or use the persistent database. The Prometheus lifecycle feature reloads configuration without restarting; do not expose this endpoint externally. node-exporter mounts the host root filesystem read-only; additional options may be needed on some distributions."
          )
        ]
      ),
      section(
        "prometheus-config",
        "file-text",
        "Prometheus yapılandırması: scrape, etiketleme ve kayıt kuralları",
        "Prometheus configuration: scrape, relabelling and recording rules",
        [
          p(
            `Prometheus yapılandırması scrape hedeflerini, değerlendirme aralığını, kural dosyalarını ve Alertmanager bağlantısını tanımlar. Her iş için anlamlı bir job_name ve tutarlı etiketler kullanın. Gereksiz yüksek frekanslı scrape aralıkları disk ve CPU tüketimini artırır; çoğu sunucu metriği için 15 veya 30 saniye yeterlidir. Sık kullanılan sorguları kayıt kurallarıyla önceden hesaplamak pano ve uyarı sorgularını hızlandırır.`,
            `Prometheus configuration defines scrape targets, evaluation interval, rule files and the Alertmanager connection. Use a meaningful job_name and consistent labels for each job. Unnecessarily frequent scrape intervals increase disk and CPU use; 15 or 30 seconds is sufficient for most host metrics. Precomputing frequently used queries with recording rules speeds up dashboard and alert queries.`
          ),
          code(
            "prometheus.yml",
            "prometheus.yml",
            `global:
  scrape_interval: 15s
  evaluation_interval: 15s
  external_labels:
    cluster: home-lab
    replica: prometheus-1

rule_files:
  - /etc/prometheus/rules/*.yml

alerting:
  alertmanagers:
    - static_configs:
        - targets:
            - alertmanager:9093

scrape_configs:
  - job_name: prometheus
    static_configs:
      - targets: ["localhost:9090"]

  - job_name: node
    static_configs:
      - targets: ["node-exporter:9100"]

  - job_name: loki
    static_configs:
      - targets: ["loki:3100"]

  - job_name: grafana
    static_configs:
      - targets: ["grafana:3000"]`,
            "Hedef adları Docker ağındaki servis adlarıdır; host üzerindeki başka makineleri izlemek için IP veya DNS adı yazın. external_labels küme ve replika bilgisini ekler; federasyon veya uzak yazma kullanacaksanız önemlidir. Kural dosyalarını değiştirdikten sonra promtool check rules ile doğrulayın ve Prometheus'u yeniden yükleyin.",
            "Target names are service names on the Docker network; for other machines on the host network write their IP or DNS name. external_labels add cluster and replica information and matter for federation or remote write. After changing rule files validate them with promtool check rules and reload Prometheus."
          ),
          p(
            `Etiketler Prometheus'un gücü ve zayıflığıdır. Her benzersiz etiket kombinasyonu yeni bir zaman serisi oluşturur; kullanıcı kimliği, istek kimliği veya serbest metin gibi yüksek kartinaliteli değerleri etiket olarak kullanmayın. Bu tür veriler metrik yerine günlüklere veya izlere aittir. Relabeling kurallarıyla gereksiz etiketleri kaldırmak ve hedef adreslerini okunabilir hale getirmek bellek kullanımını önemli ölçüde azaltabilir.`,
            `Labels are both the strength and weakness of Prometheus. Every unique label combination creates a new time series; do not use high-cardinality values such as user ids, request ids or free text as labels. Such data belongs in logs or traces rather than metrics. Removing unnecessary labels and making target addresses readable with relabelling rules can significantly reduce memory use.`
          )
        ]
      ),
      section(
        "exporters",
        "activity",
        "Exporter'lar: sunucu, konteyner, uç nokta ve uygulama metrikleri",
        "Exporters: host, container, endpoint and application metrics",
        [
          p(
            `node_exporter Linux sunucusunun CPU, bellek, disk, ağ, dosya sistemi ve çekirdek metriklerini sunar. cAdvisor konteynerlerin kaynak kullanımını toplar. blackbox_exporter HTTP, TCP, ICMP ve DNS uç noktalarını dışarıdan test eder ve sertifika süresi gibi bilgileri raporlar. Uygulamalar kendi metriklerini /metrics uç noktasından yayınlıyorsa Prometheus doğrudan scrape edebilir. Veritabanı ve web sunucusu gibi bileşenler için ilgili exporter'ları kullanın.`,
            `node_exporter exposes CPU, memory, disk, network, filesystem and kernel metrics of a Linux server. cAdvisor collects container resource usage. blackbox_exporter tests HTTP, TCP, ICMP and DNS endpoints externally and reports information such as certificate expiry. Applications publishing their own metrics at a /metrics endpoint can be scraped directly by Prometheus. Use the relevant exporters for components such as databases and web servers.`
          ),
          table(
            ["Exporter", "Topladığı veri", "Kurulum", "Kullanım"],
            ["Exporter", "Data collected", "Installation", "Use"],
            [
              ["node_exporter", "Host CPU, RAM, disk, ağ", "Paket veya konteyner", "Tüm Linux sunucular"],
              ["cAdvisor", "Konteyner kaynak kullanımı", "Konteyner", "Docker/Podman izleme"],
              ["blackbox_exporter", "HTTP/TCP/ICMP/DNS ve TLS", "Konteyner", "Dış erişim ve sertifika"],
              ["postgres_exporter", "PostgreSQL istatistikleri", "Paket veya konteyner", "Veritabanı sağlığı"],
              ["nginx_exporter", "Nginx bağlantı ve istekleri", "Paket", "Web sunucusu"],
              ["Pushgateway", "Kısa ömürlü iş metrikleri", "Konteyner", "Batch işler"]
            ],
            [
              ["node_exporter", "Host CPU, RAM, disk, network", "Package or container", "All Linux servers"],
              ["cAdvisor", "Container resource usage", "Container", "Docker/Podman monitoring"],
              ["blackbox_exporter", "HTTP/TCP/ICMP/DNS and TLS", "Container", "External reachability and certificates"],
              ["postgres_exporter", "PostgreSQL statistics", "Package or container", "Database health"],
              ["nginx_exporter", "Nginx connections and requests", "Package", "Web server"],
              ["Pushgateway", "Short-lived job metrics", "Container", "Batch jobs"]
            ]
          ),
          code(
            "Blackbox exporter ile uç nokta ve sertifika testi",
            "Endpoint and certificate testing with blackbox exporter",
            `sudo tee ./prometheus/blackbox.yml >/dev/null <<'EOF'
modules:
  http_2xx:
    prober: http
    timeout: 5s
    http:
      preferred_ip_protocol: ip4
      valid_http_versions: ["HTTP/1.1", "HTTP/2.0"]
      follow_redirects: true
  tcp_connect:
    prober: tcp
    timeout: 3s
EOF
docker run -d --name blackbox-exporter --restart unless-stopped --network monitoring -p 127.0.0.1:9115:9115 -v $PWD/prometheus/blackbox.yml:/etc/blackbox_exporter/config.yml:ro prom/blackbox-exporter:latest
curl "http://127.0.0.1:9115/probe?target=https://example.com&module=http_2xx" | head -n 30`,
            "blackbox_exporter probe isteklerini URL parametreleriyle alır ve sonucu metrik olarak döndürür. Prometheus scrape yapılandırmasında relabeling ile hedef URL'yi __param_target etiketine taşıyın. Sertifika süresi için probe_ssl_earliest_cert_expiry metriğini kullanın; süresi yaklaşan sertifikalar için uyarı kuralı yazın.",
            "blackbox_exporter accepts probe requests through URL parameters and returns results as metrics. In the Prometheus scrape configuration move the target URL to the __param_target label with relabelling. Use the probe_ssl_earliest_cert_expiry metric for certificate expiry and write an alert rule for certificates nearing expiry."
          )
        ]
      ),
      section(
        "promql",
        "search",
        "PromQL: temel sorgular, oranlar, histogramlar ve uyarı ifadeleri",
        "PromQL: basic queries, rates, histograms and alert expressions",
        [
          p(
            `PromQL zaman serileri üzerinde filtreleme, toplama, oran hesaplama ve gruplama yapmak için kullanılan sorgu dilidir. Sayaç metriklerinde (counter) her zaman rate veya increase kullanın; doğrudan sayaç değerini grafikte göstermek yanıltıcıdır. Gösterge metriklerinde (gauge) değeri doğrudan kullanabilirsiniz. Histogram metriklerinde ortalama yerine genellikle yüzdelik dilimler (quantile) daha anlamlıdır.`,
            `PromQL is the query language for filtering, aggregating, calculating rates and grouping time series. For counter metrics always use rate or increase; plotting the raw counter value is misleading. For gauge metrics you can use the value directly. For histogram metrics percentiles (quantiles) are usually more meaningful than averages.`
          ),
          code(
            "Örnek PromQL sorguları",
            "Example PromQL queries",
            `up
node_cpu_seconds_total
100 - (avg by(instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)
node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes * 100
node_filesystem_avail_bytes{mountpoint="/"} / node_filesystem_size_bytes{mountpoint="/"} * 100
rate(node_network_receive_bytes_total{device="eth0"}[5m]) * 8 / 1000000
histogram_quantile(0.95, sum by(le) (rate(http_request_duration_seconds_bucket[5m])))
sum by(job) (rate(prometheus_http_requests_total[5m]))
absent(up{job="node"} == 1)
count(up == 1) by(job)`,
            "Yüzde değerlerinde 0-100 aralığında sonuç almak için ifadeyi 100 ile çarpın. Byte değerlerini megabite çevirmek için 8 ile çarpıp 1.000.000'a bölün. histogram_quantile yalnızca _bucket, _sum ve _count serileri bulunan histogram metriklerinde çalışır. up metriği 0 veya 1 döndürür; hedef kaybolduğunda seri tamamen kaybolabilir, bu yüzden absent() önemlidir.",
            "Multiply by 100 to get percentage results in the 0-100 range. To convert bytes to megabits multiply by 8 and divide by 1,000,000. histogram_quantile works only on histogram metrics with _bucket, _sum and _count series. The up metric returns 0 or 1; when a target disappears the series may vanish entirely, which is why absent() matters."
          ),
          p(
            `Uyarı ifadeleri kısa, anlamlı ve eyleme dönüştürülebilir olmalıdır. Her uyarının bir sahibi, şiddet düzeyi, özeti ve açıklaması bulunmalıdır. Geçici sıçramalarda uyarı fırtınasını önlemek için for süresi kullanın. Kayıt kuralları karmaşık ifadeleri düzenli aralıklarla hesaplayarak panoların ve uyarıların hızlı çalışmasını sağlar; ancak gereksiz kayıt kuralları da depolama maliyeti yaratır.`,
            `Alert expressions should be short, meaningful and actionable. Every alert should have an owner, severity level, summary and description. Use a for duration to prevent alert storms on transient spikes. Recording rules precompute complex expressions at regular intervals so dashboards and alerts run fast; however unnecessary recording rules also create storage cost.`
          )
        ]
      ),
      section(
        "alertmanager",
        "alert-circle",
        "Alertmanager: uyarı kuralları, yönlendirme, susturma ve bildirim",
        "Alertmanager: alert rules, routing, silencing and notifications",
        [
          p(
            `Prometheus uyarı kurallarını değerlendirir ve tetiklenen uyarıları Alertmanager'a gönderir. Alertmanager tekrarlayan uyarıları gruplar, belirli etiketlere göre farklı alıcılara yönlendirir, bakım sırasında susturur ve aynı sorunun farklı bileşenlerden gelen kopyalarını engeller. E-posta, webhook, Telegram veya Slack gibi bir alıcı yapılandırmadan önce test bildirimi göndermeyi unutmayın.`,
            `Prometheus evaluates alert rules and sends firing alerts to Alertmanager. Alertmanager groups repeated alerts, routes them to different receivers by label, silences them during maintenance and inhibits duplicate alerts for the same issue from different components. Before configuring a receiver such as email, webhook, Telegram or Slack, do not forget to send a test notification.`
          ),
          code(
            "Uyarı kuralları",
            "Alert rules",
            `groups:
  - name: host-alerts
    rules:
      - alert: HostDown
        expr: up{job="node"} == 0
        for: 2m
        labels:
          severity: critical
        annotations:
          summary: "Host metrics target is down"
          description: "{{ $labels.instance }} has not responded for two minutes."
      - alert: HostHighCpuLoad
        expr: 100 - (avg by(instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100) > 85
        for: 10m
        labels:
          severity: warning
        annotations:
          summary: "High CPU usage"
          description: "{{ $labels.instance }} CPU usage has been above 85 percent for 10 minutes."
      - alert: HostDiskWillFillIn24h
        expr: predict_linear(node_filesystem_avail_bytes{mountpoint="/"}[6h], 86400) < 0
        for: 30m
        labels:
          severity: warning
        annotations:
          summary: "Disk will fill within 24 hours"
          description: "Estimated time to fill the root filesystem on {{ $labels.instance }} is less than 24 hours."
      - alert: CertificateExpiringSoon
        expr: probe_ssl_earliest_cert_expiry - time() < 14 * 86400
        for: 1h
        labels:
          severity: warning
        annotations:
          summary: "Certificate expiry approaching"
          description: "The certificate for {{ $labels.instance }} expires in less than 14 days."`,
            "Türkçe karakterler YAML içinde sorunsuz kullanılabilir; ancak tırnak içindeki süslü parantezli ifadeler Prometheus şablonudur. predict_linear doğrusal tahmin yapar ve ani sıçramalarda yanlış pozitif üretebilir; eşik ve for süresini kendi ortamınızda ayarlayın. Sertifika uyarısı yalnızca blackbox_exporter bu tür probe'ları topluyorsa çalışır.",
            "Turkish characters work fine in YAML, but the curly-brace expressions inside quotes are Prometheus templates. predict_linear performs linear prediction and can produce false positives on sudden spikes; tune thresholds and for duration in your environment. The certificate alert works only if blackbox_exporter collects such probes."
          ),
          code(
            "alertmanager.yml yönlendirme örneği",
            "alertmanager.yml routing example",
            `global:
  resolve_timeout: 5m

route:
  receiver: default-webhook
  group_by: ["alertname", "instance"]
  group_wait: 30s
  group_interval: 5m
  repeat_interval: 4h
  routes:
    - matchers:
        - severity="critical"
      receiver: critical-webhook
      continue: true

inhibit_rules:
  - source_matchers:
      - alertname="HostDown"
    target_matchers:
      - severity=~"warning|critical"
    equal: ["instance"]

receivers:
  - name: default-webhook
    webhook_configs:
      - url: http://webhook-receiver:5001/alerts
        send_resolved: true
  - name: critical-webhook
    webhook_configs:
      - url: http://webhook-receiver:5001/critical
        send_resolved: true`,
            "Webhook adresini kendi bildirim servisinizle değiştirin. E-posta için smtp_* ayarları ve email_configs kullanılır; kimlik bilgilerini dosyada düz metin tutmak yerine secret veya ortam değişkeni tercih edin. group_by değerlerini çok geniş tutmak uyarıları geciktirir, çok dar tutmak bildirim kalabalığı yaratır. inhibit_rules, sunucu tamamen kapalıyken diğer uyarıların gürültüsünü azaltır.",
            "Replace the webhook address with your notification service. For email use smtp_* settings and email_configs; prefer secrets or environment variables rather than plaintext credentials in the file. Grouping too broadly delays alerts, grouping too narrowly creates notification spam. inhibit_rules reduces noise from other alerts when the host is completely down."
          )
        ]
      ),
      section(
        "grafana",
        "monitor",
        "Grafana: veri kaynakları, panolar, değişkenler ve erişim kontrolü",
        "Grafana: data sources, dashboards, variables and access control",
        [
          p(
            `Grafana, Prometheus ve Loki verilerini panolarda birleştirir. İlk girişten sonra yönetici parolasını değiştirin, yeni kullanıcı kaydını kapatın ve veri kaynaklarını provisioning dosyalarıyla otomatik tanımlayın. Prometheus veri kaynağı için http://prometheus:9090, Loki için http://loki:3100 adresini kullanın. Panolarda değişkenler tanımlayarak sunucu, iş veya ortam seçimini tek yerden değiştirebilirsiniz.`,
            `Grafana combines Prometheus and Loki data in dashboards. After first login change the admin password, disable new user registration and define data sources automatically with provisioning files. Use http://prometheus:9090 for the Prometheus data source and http://loki:3100 for Loki. Define dashboard variables to change the server, job or environment selection from one place.`
          ),
          code(
            "Grafana veri kaynağı provisioning",
            "Grafana data source provisioning",
            `mkdir -p ./grafana/provisioning/datasources
sudo tee ./grafana/provisioning/datasources/datasources.yml >/dev/null <<'EOF'
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    editable: false
  - name: Loki
    type: loki
    access: proxy
    url: http://loki:3100
    editable: false
EOF
docker compose restart grafana
curl -s http://127.0.0.1:3000/api/health`,
            "Provisioning dosyaları Grafana başladığında okunur ve arayüzden değiştirilemeyen veri kaynakları oluşturur. Daha fazla denetim için Grafana'yı ters vekil arkasına alın, HTTPS zorunlu kılın, güçlü parola ve iki adımlı doğrulama kullanın. Grafana eklentilerini yalnızca gerekliyse ve güvenilir kaynaklardan kurun.",
            "Provisioning files are read when Grafana starts and create data sources that cannot be changed from the interface. For more control place Grafana behind a reverse proxy, enforce HTTPS and use a strong password and two-factor authentication. Install Grafana plugins only when needed and from trusted sources."
          ),
          p(
            `İyi bir pano üstte genel durum ve SLO özetini, ortada kaynak kullanım grafiklerini, altta uyarı ve günlük bağlantılarını gösterir. Gereksiz yüzlerce panel yerine eyleme dönüştürülebilir birkaç panel daha faydalıdır. Aynı panoyu JSON olarak dışa aktarıp git ile sürüm kontrolüne almak, değişiklikleri izlemeyi ve geri almayı kolaylaştırır. Panolarda mutlak zaman aralığı yerine göreli aralıklar kullanmak tekrar kullanılabilirliği artırır.`,
            `A good dashboard shows overall status and an SLO summary at the top, resource usage graphs in the middle and alerts and log links at the bottom. A few actionable panels are more useful than hundreds of unnecessary ones. Exporting the same dashboard as JSON and keeping it in git makes changes traceable and reversible. Using relative time ranges rather than absolute ranges improves reusability.`
          )
        ]
      ),
      section(
        "loki",
        "file-text",
        "Loki ve Promtail: günlük toplama, etiketleme ve LogQL",
        "Loki and Promtail: log collection, labelling and LogQL",
        [
          p(
            `Loki günlük satırlarının içeriğini dizinlemez; yalnızca düşük kartinaliteli etiketleri dizinler ve sıkıştırılmış parçaları nesne depolamada veya yerel dosya sisteminde saklar. Bu tasarım maliyeti düşürür ancak günlük içinde arama yapmayı sorgu zamanına taşır. Etiket olarak container, job, host ve level gibi sınırlı değerler kullanın; kullanıcı kimliği veya istek kimliği gibi değişkenleri etiket yapmayın. Promtail günlük dosyalarını ve systemd journal kayıtlarını toplayabilir; Alloy yeni nesil ajan olarak Promtail'in yerini almaktadır.`,
            `Loki does not index the content of log lines; it indexes only low-cardinality labels and stores compressed chunks on object storage or local filesystem. This design lowers cost but moves full-text search to query time. Use limited values such as container, job, host and level as labels; do not use variable values such as user ids or request ids as labels. Promtail can collect log files and systemd journal entries; Alloy is the newer agent replacing Promtail.`
          ),
          code(
            "loki-config.yml",
            "loki-config.yml",
            `auth_enabled: false

server:
  http_listen_port: 3100
  grpc_listen_port: 9096

common:
  instance_addr: 127.0.0.1
  path_prefix: /loki
  storage:
    filesystem:
      chunks_directory: /loki/chunks
      rules_directory: /loki/rules
  replication_factor: 1
  ring:
    kvstore:
      store: inmemory

schema_config:
  configs:
    - from: 2024-01-01
      store: tsdb
      object_store: filesystem
      schema: v13
      index:
        prefix: index_
        period: 24h

limits_config:
  retention_period: 720h
  ingestion_rate_mb: 10
  ingestion_burst_size_mb: 20

compactor:
  working_directory: /loki/compactor
  retention_enabled: true
  delete_request_store: filesystem`,
            "auth_enabled false yalnızca güvenilir iç ağda kullanılmalıdır; dışarıya açık bir Loki mutlaka kimlik doğrulama ve TLS ile korunmalıdır. retention_period 30 gündür; compactor retention_enabled ile eski parçaları temizler. filesystem depolama tek düğüm için uygundur; çok düğümlü kurulumda S3 uyumlu nesne depolama tercih edilir. schema_config tarihi mevcut kurulumda korunmalıdır.",
            "auth_enabled false should be used only on a trusted internal network; a Loki exposed externally must be protected with authentication and TLS. retention_period is 30 days and the compactor removes old chunks with retention_enabled. filesystem storage suits a single node; multi-node setups prefer S3-compatible object storage. The schema_config date must be preserved in an existing installation."
          ),
          code(
            "promtail-config.yml ve LogQL sorguları",
            "promtail-config.yml and LogQL queries",
            `server:
  http_listen_port: 9080
  grpc_listen_port: 0

positions:
  filename: /tmp/positions.yaml

clients:
  - url: http://loki:3100/loki/api/v1/push

scrape_configs:
  - job_name: system-logs
    static_configs:
      - targets: [localhost]
        labels:
          job: system
          host: monitoring-host
          __path__: /var/log/*.log
  - job_name: journal
    journal:
      max_age: 12h
      labels:
        job: systemd-journal
    relabel_configs:
      - source_labels: ["__journal__systemd_unit"]
        target_label: unit
      - source_labels: ["__journal_priority_keyword"]
        target_label: level`,
            "LogQL sorgularında {job=\"system\"} gibi akış seçicileri kullanılır. |= \"error\" içerik filtresi, | json ayrıştırıcı, |~ \"timeout|refused\" düzenli ifade filtresi ve rate({job=\"system\"}[5m]) günlük hacmi hesaplar. Günlük kayıtlarında parola, token veya kişisel veri bulunuyorsa toplama başlamadan önce maskeleme kuralı ekleyin. Docker konteyner günlükleri için /var/lib/docker/containers yolunu bağlamak veya Alloy discovery kullanmak gerekir.",
            "LogQL queries use stream selectors such as {job=\"system\"}. |= \"error\" filters content, | json parses JSON, |~ \"timeout|refused\" filters by regex and rate({job=\"system\"}[5m]) calculates log volume. If log records contain passwords, tokens or personal data add masking rules before collection starts. For Docker container logs mount /var/lib/docker/containers or use Alloy discovery."
          )
        ]
      ),
      section(
        "security-hardening",
        "lock",
        "İzleme yığınını sertleştirme: TLS, kimlik doğrulama ve ağ sınırı",
        "Hardening the monitoring stack: TLS, authentication and network boundary",
        [
          p(
            `İzleme sistemi ağ topolojisi, servis adları, günlük içeriği ve güvenlik açıkları hakkında hassas bilgi toplar. Bu nedenle yönetim arayüzlerini doğrudan internete açmamak gerekir. Prometheus, Alertmanager ve Loki için Kimlik doğrulaması yerleşik olarak sınırlıdır; ters vekil arkasında temel kimlik doğrulama, OAuth veya istemci sertifikasıyla korunmalıdır. Grafana'da güçlü parola, iki adımlı doğrulama ve rol tabanlı erişim kullanın.`,
            `A monitoring system collects sensitive information about network topology, service names, log content and vulnerabilities. Management interfaces must therefore not be exposed to the internet. Built-in authentication for Prometheus, Alertmanager and Loki is limited; protect them behind a reverse proxy with basic authentication, OAuth or client certificates. In Grafana use a strong password, two-factor authentication and role-based access.`
          ),
          code(
            "İzleme erişimini sınırlama",
            "Restricting monitoring access",
            `sudo ufw default deny incoming
sudo ufw allow from 192.168.1.0/24 to any port 22 proto tcp
sudo ufw allow from 192.168.1.0/24 to any port 3000 proto tcp
sudo ufw allow from 192.168.1.0/24 to any port 9090 proto tcp
sudo ufw allow from 192.168.1.0/24 to any port 9093 proto tcp
sudo ufw enable
sudo ufw status verbose
docker compose port grafana 3000
grep -R "GF_SECURITY" compose.yaml
grep -R -i "password\|token\|secret" ./prometheus ./alertmanager ./loki ./promtail`,
            "Portları yalnızca yönetim ağına veya VPN'e açın. Yapılandırma dosyalarında düz metin parola veya token bulunmadığından emin olun; Docker secret veya ortam değişkeni kullanın. Ters vekil kullanıyorsanız TLS sertifikasını otomatik yenileyin ve güvenlik başlıklarını ekleyin. Günlük toplarken parola, kimlik doğrulama başlığı ve kişisel veri satırlarını maskeleyin.",
            "Open ports only to the management network or VPN. Make sure configuration files contain no plaintext passwords or tokens; use Docker secrets or environment variables. If using a reverse proxy renew TLS certificates automatically and add security headers. When collecting logs mask password, authentication header and personal data lines."
          ),
          p(
            `İzleme ajanlarını en az yetkiyle çalıştırın. node_exporter'ın host kök dosya sistemini salt okunur bağlaması, konteynerlerin ayrıcalıklı çalıştırılmaması ve Docker soketinin yalnızca gerekli konteynerlere verilmesi önemlidir. Prometheus'un yaşam döngüsü API'sini ve yönetim uç noktalarını dışarıya açmayın. Düzenli güncelleme ve yapılandırma denetimi, izleme sisteminin kendisinin saldırı yüzeyi olmasını engeller.`,
            `Run monitoring agents with least privilege. Mount the host root filesystem read-only in node_exporter, avoid running containers privileged and give the Docker socket only to containers that need it. Do not expose Prometheus lifecycle and administration endpoints externally. Regular updates and configuration audits prevent the monitoring system itself from becoming an attack surface.`
          )
        ]
      ),
      section(
        "backups-retention",
        "database",
        "Yedekleme, saklama süresi ve felaket kurtarma",
        "Backups, retention and disaster recovery",
        [
          p(
            `İzleme verisi çoğu zaman yeniden üretilebilir görünse de uzun süreli eğilimler, denetim kayıtları ve olay sonrası inceleme için değerlidir. Prometheus TSDB anlık görüntüsü, Grafana panoları ve veritabanı, Loki yapılandırması ve Alertmanager yapılandırması düzenli olarak yedeklenmelidir. Yapılandırma dosyalarını git ile sürüm kontrolüne almak, yanlış değişiklikten dönmeyi kolaylaştırır.`,
            `Although monitoring data may seem reproducible, long-term trends, audit records and post-incident analysis are valuable. Prometheus TSDB snapshots, Grafana dashboards and database, Loki configuration and Alertmanager configuration should be backed up regularly. Keeping configuration files under git version control makes reverting bad changes easy.`
          ),
          code(
            "Prometheus anlık görüntüsü ve yapılandırma yedeği",
            "Prometheus snapshot and configuration backup",
            `curl -X POST http://127.0.0.1:9090/api/v1/admin/tsdb/snapshot
ls -lh ./prometheus_data/snapshots 2>/dev/null
docker compose exec prometheus ls -lh /prometheus/snapshots
tar -czf monitoring-config-backup.tar.gz ./prometheus ./alertmanager ./grafana ./loki ./promtail ./compose.yaml
docker compose exec prometheus promtool tsdb list /prometheus 2>/dev/null | head -n 20
docker compose logs --tail=50 prometheus`,
            "Snapshot API'si web.enable-admin-api bayrağı gerektirir; bu bayrağı dışarıya açık ortamda dikkatli kullanın. Yedek arşivini başka bir diske veya uzak depoya kopyalayın. Grafana veritabanı SQLite ise dosyayı kopyalamak yerine grafana-cli veya pg_dump gibi tutarlı yedekleme yöntemi kullanın. Geri yükleme tatbikatı yapmadan yedeğin çalıştığını varsaymayın.",
            "The snapshot API requires the web.enable-admin-api flag; use it carefully on an externally reachable instance. Copy the backup archive to another disk or remote storage. If Grafana uses SQLite take a consistent backup with grafana-cli or pg_dump rather than copying the file live. Do not assume a backup works without a restore drill."
          )
        ]
      ),
      section(
        "capacity-performance",
        "cpu",
        "Kapasite planlama ve performans: kartinalite, WAL ve saklama",
        "Capacity planning and performance: cardinality, WAL and retention",
        [
          p(
            `Prometheus bellek kullanımı büyük ölçüde aktif zaman serisi sayısına bağlıdır. Yüksek kartinaliteli etiketler bellek ve disk tüketimini hızla artırır. prometheus_tsdb_head_series metrikleriyle aktif seri sayısını izleyin, scrape örneklerini azaltın ve gereksiz metrikleri relabeling ile düşürün. Loki tarafında günlük hacmi, etiket kartinalitesi ve sorgu karmaşıklığı maliyeti belirler; ingestion limitleri ve saklama süresiyle sınır koyun.`,
            `Prometheus memory use depends largely on the number of active time series. High-cardinality labels rapidly increase memory and disk use. Monitor active series count with prometheus_tsdb_head_series metrics, reduce scrape samples and drop unnecessary metrics with relabelling. On the Loki side log volume, label cardinality and query complexity determine cost; set limits with ingestion limits and retention.`
          ),
          code(
            "Kapasite ve sağlık metrikleri",
            "Capacity and health metrics",
            `curl -s "http://127.0.0.1:9090/api/v1/query?query=prometheus_tsdb_head_series" | head -c 500
curl -s "http://127.0.0.1:9090/api/v1/query?query=prometheus_tsdb_storage_blocks_bytes" | head -c 500
curl -s "http://127.0.0.1:9090/api/v1/query?query=rate(prometheus_tsdb_head_samples_appended_total[5m])" | head -c 500
docker stats --no-stream
df -h
docker compose logs --tail=100 loki
du -sh ./loki_data ./prometheus_data ./grafana_data`,
            "Aktif seri sayısı beklenenden çok yüksekse scrape hedeflerini ve etiketleri gözden geçirin. Disk doluluk oranı yüzde 80'i geçmeden saklama süresini kısaltın veya depolamayı büyütün. Prometheus WAL diskte beklenmedik biçimde büyüyorsa scrape veya kural değerlendirmesinde sorun olabilir. Loki günlüklerinde rate limit hataları görünüyorsa ajan yapılandırmasını ve limitleri ayarlayın.",
            "If the active series count is much higher than expected review scrape targets and labels. Before disk usage passes 80 percent reduce retention or expand storage. If the Prometheus WAL grows unexpectedly there may be a problem with scraping or rule evaluation. If rate limit errors appear in Loki logs adjust the agent configuration and limits."
          )
        ]
      ),
      section(
        "troubleshooting",
        "bug",
        "Sorun giderme: hedef kapalı, sorgu yavaş, disk dolu, etiket patlaması",
        "Troubleshooting: target down, slow query, disk full, label explosion",
        [
          p(
            `Prometheus'ta hedef DOWN görünüyorsa önce hedefin kendisinin çalıştığını ve Prometheus konteynerinden erişilebilir olduğunu kontrol edin. Docker ağındaki servis adlarının doğru yazıldığından emin olun. Grafana'da veri kaynağı hatası varsa veri kaynağı URL'sini ve kimlik bilgilerini test edin. Loki'de veri gelmiyorsa Promtail günlüklerinde bağlantı, izin ve etiket hatası arayın.`,
            `If a target shows DOWN in Prometheus first check that the target itself is running and reachable from the Prometheus container. Make sure service names on the Docker network are spelled correctly. If Grafana shows a data source error test the data source URL and credentials. If no data arrives in Loki look for connection, permission and label errors in Promtail logs.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Hedef DOWN", "Servis çalışmıyor veya ağ yanlış", "docker compose ps, curl hedef, ağ adı"],
              ["Grafana veri yok", "Veri kaynağı URL'si veya saat farkı", "Bağlantıyı test edin, NTP ve saat dilimi"],
              ["Yüksek bellek", "Kartinalite veya uzun saklama", "Etiketleri azaltın, retention düşürün"],
              ["Disk doldu", "WAL, günlük veya TSDB büyümesi", "Retention, temizlik, disk genişletme"],
              ["Loki 429 hatası", "Ingestion limiti aşıldı", "Batch boyutu, limit artışı, örnekleme"],
              ["Uyarı gitmiyor", "Alertmanager yönlendirme veya webhook", "amtool, Alertmanager logları, test"],
              ["Sorgu zaman aşımı", "Ağır PromQL veya yüksek kartinalite", "Kayıt kuralları, zaman aralığı daraltma"],
              ["Konteyner günlüğü yok", "Yol bağlanmamış veya etiket yok", "Volume ve scrape_config kontrolü"]
            ],
            [
              ["Target DOWN", "Service not running or wrong network", "docker compose ps, curl target, network name"],
              ["No data in Grafana", "Data source URL or clock skew", "Test connection, NTP and timezone"],
              ["High memory", "Cardinality or long retention", "Reduce labels, lower retention"],
              ["Disk full", "WAL, log or TSDB growth", "Retention, cleanup, expand disk"],
              ["Loki 429 error", "Ingestion limit exceeded", "Batch size, raise limits, sampling"],
              ["Alerts not delivered", "Alertmanager routing or webhook", "amtool, Alertmanager logs, test"],
              ["Query timeout", "Heavy PromQL or high cardinality", "Recording rules, narrow time range"],
              ["No container logs", "Path not mounted or no label", "Check volume and scrape_config"]
            ]
          ),
          code(
            "İzleme yığını tanılama",
            "Diagnosing the monitoring stack",
            `docker compose ps
docker compose logs --tail=100 prometheus
docker compose logs --tail=100 loki
docker compose logs --tail=100 promtail
docker compose logs --tail=100 alertmanager
curl -s http://127.0.0.1:9090/-/ready
curl -s http://127.0.0.1:9090/-/healthy
curl -s http://127.0.0.1:9090/api/v1/targets | head -c 1500
curl -s http://127.0.0.1:9093/-/ready
curl -s http://127.0.0.1:3100/ready`,
            "Prometheus /-/ready ve /-/healthy uç noktaları servis durumunu gösterir. /api/v1/targets çıktısı hangi hedefin neden başarısız olduğunu ve son hata mesajını içerir. Alertmanager için amtool veya /-/ready kullanılabilir. Loki /ready uç noktası hazır olup olmadığını bildirir. Günlüklerde hassas bilgi olabileceğini unutmadan paylaşın.",
            "The Prometheus /-/ready and /-/healthy endpoints show service status. The /api/v1/targets output includes which target failed and the last error message. For Alertmanager use amtool or /-/ready. The Loki /ready endpoint reports readiness. Remember logs may contain sensitive information before sharing them."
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
            ["Hangi sorulara yanıt almak istediğimi ve saklama sürelerini belirledim", "I defined the questions I need answered and retention periods"],
            ["Bileşenleri ayrı ağ ve salt okunur yapılandırmalarla dağıttım", "I deployed components on a separate network with read-only configurations"],
            ["Prometheus scrape hedeflerini ve etiket kartinalitesini gözden geçirdim", "I reviewed Prometheus scrape targets and label cardinality"],
            ["node_exporter, blackbox_exporter ve gerekli uygulama metriklerini ekledim", "I added node_exporter, blackbox_exporter and required application metrics"],
            ["Anlamlı uyarı kuralları ve test bildirimleri yapılandırdım", "I configured meaningful alert rules and test notifications"],
            ["Grafana parolasını değiştirip kayıtları kapattım, HTTPS erişim planladım", "I changed the Grafana password, disabled registration and planned HTTPS access"],
            ["Loki etiketlerini ve günlük saklama süresini sınırladım", "I limited Loki labels and log retention"],
            ["Yapılandırmayı git ile yedekledim ve geri yükleme tatbikatı yaptım", "I backed up configuration with git and ran a restore drill"],
            ["Disk, bellek ve seri sayısı için kapasite izlemesi kurdum", "I set up capacity monitoring for disk, memory and series count"],
            ["Sorun giderme ve geri dönüş adımlarını belgeledim", "I documented troubleshooting and rollback steps"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Prometheus, Grafana ve Loki ile sunucu izlemeyi uçtan uca gösterir; ikincisi Türkçe olarak sıfırdan gözlemlenebilirlik ve Loki kullanımını anlatır. Ek videolar İngilizce olarak Docker ve Linux günlüklerini Loki ile merkezi toplamayı, Türkçe olarak Prometheus ve Grafana kurulumunu ele alır.`,
            `The two main videos cover the topic in two languages: the first demonstrates server monitoring with Prometheus, Grafana and Loki end to end in English; the second explains observability from scratch and Loki usage in Turkish. The extras cover centralising Docker and Linux logs with Loki in English and installing Prometheus and Grafana in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "ddZjhv66o_o",
              "Server Monitoring with Grafana Prometheus and Loki",
              "Server Monitoring with Grafana Prometheus and Loki",
              "Piyush Garg (İngilizce)",
              "Piyush Garg (English)",
              "Prometheus, Grafana ve Loki ile sunucu metriklerini ve günlüklerini toplayıp panolarda görselleştirmeyi uçtan uca gösterir.",
              "Shows collecting and visualising server metrics and logs with Prometheus, Grafana and Loki end to end."
            ),
            video(
              "Pk1EhdkwTZI",
              "Sıfırdan Observability: Go, Grafana, Tempo, Loki",
              "Sıfırdan Observability: Go, Grafana, Tempo, Loki",
              "Hüseyin BABAL (Türkçe)",
              "Hüseyin BABAL (Turkish)",
              "Gözlemlenebilirlik kavramlarını ve Grafana, Tempo, Loki bileşenlerini sıfırdan Türkçe olarak anlatır.",
              "Explains observability concepts and Grafana, Tempo and Loki components from scratch in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Docker ve Linux günlüklerini Grafana Loki ile merkezi toplamayı gösterir; ikincisi Türkçe olarak Prometheus ve Grafana kurulumunu basit bir örnekle anlatır.`,
            `Two extras: the first shows centralising Docker and Linux logs with Grafana Loki in English; the second explains Prometheus and Grafana installation with a simple example in Turkish.`,
            [
              video(
                "KK9FI4OfPUY",
                "Central Log Management for Docker + Linux // Grafana Loki",
                "Central Log Management for Docker + Linux // Grafana Loki",
                "Christian Lempa (İngilizce)",
                "Christian Lempa (English)",
                "Docker ve Linux günlüklerini Grafana Loki ile merkezi olarak toplamayı ve sorgulamayı gösterir.",
                "Shows centrally collecting and querying Docker and Linux logs with Grafana Loki."
              ),
              video(
                "U1vZORgDob0",
                "Prometheus ve Grafana Kurulumu ve Basit Bir Örnek",
                "Prometheus ve Grafana Kurulumu ve Basit Bir Örnek",
                "Denizhan Öksüz (Türkçe)",
                "Denizhan Öksüz (Turkish)",
                "Prometheus ve Grafana kurulumunu ve basit bir metrik izleme örneğini Türkçe olarak anlatır.",
                "Explains Prometheus and Grafana installation and a simple metric monitoring example in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak Prometheus, Grafana, Loki, Alertmanager, node_exporter, cAdvisor ve blackbox_exporter konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve yapılandırma ayrıntılarını kendi ortamınızda doğrulayın.`,
            `The eight official resources below are primary references for Prometheus, Grafana, Loki, Alertmanager, node_exporter, cAdvisor and blackbox_exporter. Verify version differences and configuration details in your own environment.`
          ),
          links("", "", [
            ext("https://prometheus.io/docs/", "Prometheus Documentation", "Prometheus kurulumu, PromQL, uyarı kuralları ve yapılandırma belgeleri.", "Prometheus installation, PromQL, alert rules and configuration documentation."),
            ext("https://grafana.com/docs/grafana/latest/", "Grafana Documentation", "Grafana kurulumu, veri kaynakları, panolar ve güvenlik belgeleri.", "Grafana installation, data sources, dashboards and security documentation."),
            ext("https://grafana.com/docs/loki/latest/", "Grafana Loki Documentation", "Loki mimarisi, yapılandırması, LogQL ve saklama belgeleri.", "Loki architecture, configuration, LogQL and retention documentation."),
            ext("https://prometheus.io/docs/alerting/latest/alertmanager/", "Alertmanager Documentation", "Uyarı yönlendirme, gruplama, susturma ve alıcı yapılandırması.", "Alert routing, grouping, silencing and receiver configuration."),
            ext("https://github.com/prometheus/node_exporter", "node_exporter", "Linux sunucu metriklerini toplayan resmî exporter deposu.", "Official exporter repository for collecting Linux host metrics."),
            ext("https://github.com/google/cadvisor", "cAdvisor", "Konteyner kaynak kullanımı ve performans analizi aracı.", "Container resource usage and performance analysis tool."),
            ext("https://github.com/prometheus/blackbox_exporter", "blackbox_exporter", "HTTP, TCP, ICMP, DNS ve TLS uç nokta testleri için exporter.", "Exporter for HTTP, TCP, ICMP, DNS and TLS endpoint checks."),
            ext("https://grafana.com/docs/alloy/latest/", "Grafana Alloy", "Promtail'in yeni nesil alternatifi olan günlük ve metrik ajanı belgeleri.", "Documentation for the next-generation log and metrics agent replacing Promtail.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideMonitoring]);

})();
