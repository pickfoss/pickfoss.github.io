window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "best-40-open-source-llms",
    category: "ai",
    order: 9,
    icon: "zap",
    tone: "ink",
    published: "2026-12-25",
    updated: "2026-12-25",
    readingTime: 15,
    level: {
      tr: "Orta",
      en: "Intermediate"
    },
    title: {
      tr: "En İyi 40 LLM (Açık Kaynak Model)",
      en: "The Best 40 Open-Source LLMs: From Phones to Workstations and Uncensored Builds"
    },
    summary: {
      tr: "Yapay zekâ ve açık ağırlıklı LLM dünyasına sade bir giriş, Running Open-Source AI on Your Own Computer: A Local LLM Guide rehberine ayrıntılı bir yönlendirme ve 25 Aralık 2026 itibarıyla telefondan güçlü sunucuya, hizalı modellerden sansürsüz topluluk sürümlerine 40 model önerisi.",
      en: "A plain-language primer on AI and open-weight LLMs, a detailed pointer to Running Open-Source AI on Your Own Computer: A Local LLM Guide, and 40 model recommendations as of 25 December 2026, from phones and laptops to servers and uncensored community builds."
    },
    highlights: {
      tr: [
        "Yapay zekâ, LLM, parametre, bağlam penceresi, token ve kuantizasyonun sade anlatımı",
        "Running Open-Source AI on Your Own Computer: A Local LLM Guide rehberinin kapsamı ve doğrudan bağlantısı",
        "Telefon, dizüstü, iş istasyonu ve sunucu için 8'er model: toplam 40 açık ağırlıklı seçenek",
        "Hizalı (sansürlü) ve sansürsüz (abliterated, Heretic, fine-tune) sürümlerin farkı, lisanslar, güvenlik ve güncel olma uyarıları"
      ],
      en: [
        "A plain-language explanation of AI, LLMs, parameters, context windows, tokens, and quantization",
        "What Running Open-Source AI on Your Own Computer: A Local LLM Guide covers, with a direct link",
        "Eight models each for phones, laptops, workstations, and servers: 40 open-weight options in total",
        "Aligned (censored) vs. uncensored (abliterated, Heretic, fine-tuned) builds, licences, safety, and freshness caveats"
      ]
    },
    tags: {
      tr: ["Yapay Zekâ", "Açık Kaynak", "LLM", "Yerel Yapay Zekâ", "Ollama", "Gizlilik"],
      en: ["AI", "Open Source", "LLM", "Local AI", "Ollama", "Privacy"]
    },
    sections: [
      {
        id: "ai-primer",
        icon: "sparkles",
        title: {
          tr: "Yapay zekâ ve açık kaynak LLM: kısa bir başlangıç",
          en: "AI and open-source LLMs: a short primer"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yapay zekâ, bilgisayarların öğrenilmiş kalıplardan yararlanarak tahmin, sınıflandırma, öneri, çeviri ve içerik üretmesini sağlayan geniş bir alandır. Büyük dil modeli (LLM) bu alanın metinle çalışan koludur: milyarlarca örnekten öğrendiği olasılıklara dayanarak, verilen bağlamın ardından gelmesi en olası token’ları adım adım üretir. Sohbet, özet, kod ve çeviri gibi farklı işler için ayrı birer program gerekmez; aynı model doğru istemle (prompt) farklı görevlere yönlendirilebilir.",
              en: "Artificial intelligence is the broad field of systems that use learned patterns to make predictions, classify, recommend, translate, and generate content. A large language model (LLM) is its text-oriented branch: it produces the most probable next tokens step by step based on probabilities learned from billions of examples. You do not need a separate program for chat, summaries, code, or translation; the same model can be steered toward different tasks with the right prompt."
            }
          },
          {
            type: "p",
            text: {
              tr: "Bir modelin “açık kaynak” ya da “açık ağırlıklı” olması, ağırlık dosyalarını indirip kendi cihazınızda çalıştırabilmeniz anlamına gelir. Yerel çalıştırmada internet bağlantısı zorunlu değildir, istemleriniz üçüncü taraf bir bulut sunucusuna gitmez ve model üzerinde deneme yapmak için abonelik gerekmez. Karşılığında donanım, elektrik, güncelleme ve güvenlik sorumluluğu size geçer. Bu nedenle model seçmeden önce iki şeyi ayırmak gerekir: modelin ne kadar güçlü olduğu ve sizin donanımınızda ne kadar rahat çalıştığı.",
              en: "An “open-source” or “open-weight” model means you can download its weight files and run it on your own device. Local execution needs no internet connection, your prompts do not go to a third-party cloud server, and you do not need a subscription to experiment with the model. In exchange, you take on hardware, electricity, updates, and security responsibility. Before choosing a model, therefore, separate two questions: how capable it is, and how comfortably it runs on your hardware."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Terim", "Ne anlama gelir?", "Pratik sonucu"],
              en: ["Term", "What it means", "Practical effect"]
            },
            rows: {
              tr: [
                ["Parametre (B)", "Modelin öğrenilmiş ağırlıklarının büyüklüğü; 7B yaklaşık 7 milyar parametredir.", "Boyut ve bellek ihtiyacını belirler; daha büyük her zaman daha iyi değildir."],
                [
                  "Aktif parametre (MoE)",
                  "Uzmanların tamamı değil, her token için birkaç uzmanın çalıştığı seyrek mimari.",
                  "35B-A3B gibi bir model, 35B belleğe sığar ama token başına yalnızca ~3B iş yapar; hızlı olabilir."
                ],
                ["Bağlam penceresi", "Modelin tek seferde “görebildiği” token sayısı.", "Uzun belgeler daha çok bellek ister; 1M bağlam her zaman pratik değildir."],
                [
                  "Kuantizasyon",
                  "Ağırlıkların daha az bit kullanılarak sıkıştırılması: Q4_K_M, Q8, MXFP4, QAT gibi.",
                  "Q4 tipik olarak kalite ve bellek arasında denge kurar; çok agresif sıkıştırma kaliteyi düşürür."
                ],
                ["Token/sn", "Saniyede üretilen yaklaşık token sayısı; okuma hızı için kaba bir ölçü.", "CPU, GPU, RAM hızı ve model boyutuna göre değişir; ölçümler cihaza göre farklıdır."],
                ["Lisans", "Modeli kullanma, değiştirme ve dağıtma koşulları.", "Apache 2.0 ve MIT izin vericidir; topluluk ve özel lisanslar ek koşullar getirebilir."]
              ],
              en: [
                ["Parameters (B)", "The size of the model’s learned weights; 7B means roughly 7 billion parameters.", "Sets size and memory needs; bigger is not automatically better."],
                [
                  "Active parameters (MoE)",
                  "A sparse design where only a few experts work per token instead of all of them.",
                  "A model like 35B-A3B needs memory for 35B but does the work of about 3B per token; it can be fast."
                ],
                ["Context window", "How many tokens the model can “see” at once.", "Long documents need more memory; a 1M context is not always practical."],
                ["Quantization", "Compressing weights with fewer bits, such as Q4_K_M, Q8, MXFP4, or QAT.", "Q4 usually balances quality and memory; very aggressive compression reduces quality."],
                ["Tokens/s", "Approximate tokens generated per second, a rough measure of reading speed.", "Varies with CPU, GPU, RAM speed, and model size; results differ by device."],
                ["Licence", "The terms for using, modifying, and distributing the model.", "Apache 2.0 and MIT are permissive; community and custom licences may add conditions."]
              ]
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Açık kaynak ile açık ağırlık aynı şey değil",
              en: "Open source and open weights are not the same"
            },
            text: {
              tr: "Birçok modele günlük dilde “açık kaynak” denir; oysa açık kaynak yapay zekâ tanımı yalnızca ağırlıkların indirilebilmesini değil, eğitim verisi, kod ve yöntem hakkında yeterli bilgiyi de arar. Bazı modeller Apache 2.0 veya MIT gibi izin verici lisanslarla gelir; bazıları ise Llama topluluk lisansı ya da şirkete özel bir “açık ağırlık” sözleşmesi kullanır. Bu rehberde başlıktaki yaygın kullanımı koruyoruz, ancak her modelin lisansını indirmeden önce model kartından doğrulamanızı öneriyoruz.",
              en: "Many models are called “open source” in everyday speech, but the Open Source AI Definition asks for enough information about training data, code, and methods, not just downloadable weights. Some models ship under permissive licences such as Apache 2.0 or MIT; others use a Llama community licence or a company-specific “open-weight” agreement. We keep the common wording in the title, but you should verify each model’s licence on its model card before downloading."
            }
          },
          {
            type: "p",
            text: {
              tr: "Bu liste 25 Aralık 2026 itibarıyla derlendi. Model adları, parametre sayıları, lisanslar ve özellikle Ollama etiketleri hızlı değişebilir; bir komut çalışmadığında güncel etiketi Ollama kütüphanesinde veya Hugging Face model kartında aramalısınız. Sıralama mutlak bir “en iyiler” tablosu değil, donanım sınıfına göre yapılmış kısa bir seçim listesidir. Aynı sınıfta iki model arasında seçim yaparken kendi dilinizde, kendi belgelerinizle ve kendi cihazınızda küçük bir test yapmak en güvenilir yöntemdir.",
              en: "This list was compiled as of 25 December 2026. Model names, parameter counts, licences, and especially Ollama tags change quickly; if a command fails, look up the current tag in the Ollama library or on the Hugging Face model card. The order is not an absolute ranking but a shortlist by hardware class. When choosing between two models in the same class, a small test in your own language, with your own documents, on your own device is the most reliable guide."
            }
          }
        ]
      },
      {
        id: "local-ai-guide",
        icon: "book-open",
        title: {
          tr: "Önce kurulumu öğrenin: Running Open-Source AI on Your Own Computer: A Local LLM Guide",
          en: "Learn the setup first: Running Open-Source AI on Your Own Computer: A Local LLM Guide"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bu yazı bir model seçim listesidir; kurulum ve güvenlik temellerini baştan anlatan bir eğitim değildir. Yerel yapay zekâyı ilk kez kuracaksanız önce sitemizdeki “Running Open-Source AI on Your Own Computer: A Local LLM Guide” rehberini okumalısınız. O rehber, bir modeli indirmekten çalıştırmaya, kendi belgelerinizle konuşturmaktan güvenli yapılandırmaya kadar bütün hattı uygulamalı olarak kurar; buradaki 40 öneri ise o hattın üzerine bineceğiniz model tercihleridir.",
              en: "This article is a model shortlist, not a from-scratch tutorial on setup and security. If you are installing local AI for the first time, read “Running Open-Source AI on Your Own Computer: A Local LLM Guide” on our site first. That guide builds the whole pipeline hands-on, from downloading and running a model to chatting with your own documents and configuring it safely; the 40 recommendations here are the model choices you layer on top of that pipeline."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "article.html?id=run-open-source-ai-locally",
                external: false,
                label: {
                  tr: "Running Open-Source AI on Your Own Computer: A Local LLM Guide",
                  en: "Running Open-Source AI on Your Own Computer: A Local LLM Guide"
                },
                text: {
                  tr: "Kurulum, donanım, lisans, Ollama, arayüzler, RAG ve güvenlik için başlangıç rehberi (Türkçe ve İngilizce sürüm).",
                  en: "The beginner guide to setup, hardware, licences, Ollama, interfaces, RAG, and security (available in Turkish and English)."
                }
              },
              {
                href: "category.html?k=ai",
                external: false,
                label: {
                  tr: "Yapay Zekâ kategorisi",
                  en: "AI category"
                },
                text: {
                  tr: "Ollama, llama.cpp, Jan, Open WebUI ve diğer açık kaynak yapay zekâ araçlarını karşılaştırın.",
                  en: "Compare Ollama, llama.cpp, Jan, Open WebUI, and other open-source AI tools."
                }
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "O rehberdeki bölümler bu makalenin mantığını doğrudan tamamlar:",
              en: "The sections in that guide directly support the logic of this article:"
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Neden yerel yapay zekâ: gizlilik, maliyet, çevrimdışı çalışma ve bağımsızlık; ardından RAM/VRAM'e göre donanım ve model boyutu seçimi.",
                en: "Why local AI: privacy, cost, offline work, and independence; then hardware and model-size selection by RAM/VRAM."
              },
              {
                tr: "Açık kaynak tanımı ve lisanslar; Ollama, llama.cpp, Jan, GPT4All ve Open WebUI arasında araç seçimi.",
                en: "The open-source definition and licences; choosing a tool among Ollama, llama.cpp, Jan, GPT4All, and Open WebUI."
              },
              {
                tr: "Linux'ta adım adım Ollama kurulumu, grafik arayüzlere geçiş ve kuantizasyon dahil model seçimi.",
                en: "Step-by-step Ollama setup on Linux, moving to graphical interfaces, and model selection including quantization."
              },
              {
                tr: "Kendi belgelerinizle RAG, ses/görüntü/kod iş akışları, güvenlik, sorun giderme ve kapanış kontrol listesi.",
                en: "RAG with your own documents, audio/image/code workflows, security, troubleshooting, and a final checklist."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Önce çalışan bir kurulum, sonra model denemeleri",
              en: "A working setup first, then model experiments"
            },
            text: {
              tr: "Tek bir modeli indirip çalıştırmadan önce Ollama ya da llama.cpp kurulumunuzu ve model klasörünüzü hazırlayın. Böylece aşağıdaki 40 modelden hangisini seçerseniz seçin, yalnızca model etiketini değiştirerek karşılaştırma yapabilirsiniz. Kurulum rehberindeki güvenlik bölümü, özellikle sansürsüz modellerle çalışırken daha da önemlidir.",
              en: "Before downloading and running a model, finish your Ollama or llama.cpp setup and prepare your model folder. Then, whichever of the 40 models below you choose, you can compare them by changing only the model tag. The security section of the setup guide matters even more when you work with uncensored models."
            }
          }
        ]
      },
      {
        id: "selection-criteria",
        icon: "filter",
        title: {
          tr: "Seçim ölçütleri: 40 modeli neye göre sıraladık?",
          en: "Selection criteria: how we shortlisted the 40 models"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Listede 32 varsayılan (çoğunlukla güvenlik eğitimi almış, hizalı) model ve 8 sansürsüz topluluk sürümü var; toplam 40 seçenek. Bir modeli listeye alırken şu ölçütlere baktık: 2026 sonunda erişilebilir ve yaygın çalıştırma araçlarında destekleniyor olması, ağırlıklarının indirilebilmesi ve lisansının açıkça belirtilmesi, tipik bir donanım sınıfında Q4 veya benzeri bir kuantizasyonla pratik çalışması, çok dilli görevlerde ve günlük işlerde makul kalite sunması. Mutlak bir sıralama değil, donanımınıza göre başlangıç noktası arayın.",
              en: "The list contains 32 default (mostly aligned) models and 8 uncensored community builds, for 40 options in total. We shortlisted models that are available in late 2026 and supported by common runtimes, whose weights can be downloaded and whose licences are clearly stated, that run practically at Q4 or similar quantization on a typical hardware tier, and that offer reasonable quality for everyday and multilingual tasks. Treat it as a starting point for your hardware, not an absolute ranking."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Bellek (RAM + VRAM)", "Bu rehberdeki sınıf", "Tipik model boyutu", "Ne beklemeli?"],
              en: ["Memory (RAM + VRAM)", "Class in this guide", "Typical model size", "What to expect"]
            },
            rows: {
              tr: [
                ["4–8 GB (telefon/tablet)", "#1–8", "0,5–4B, Q4/QAT", "Kısa sohbet, özet, çeviri; ısınma ve pil tüketimi belirgin."],
                ["8–16 GB (dizüstü/masaüstü)", "#9–16", "3–20B; 20B yalnız 16 GB’da sınırda", "Günlük asistan, yazı, kod ve belge özeti; 8 GB’da küçük modeller rahat."],
                ["24–48 GB (iş istasyonu)", "#17–24", "24–35B, Q4; MoE modelleri avantajlı", "Daha güçlü akıl yürütme ve çok dillilik; uzun bağlamda bellek hızla dolar."],
                ["64–192 GB (sunucu/güçlü PC)", "#25–28", "100–320B sınıfı, Q4/MXFP4", "Büyük MoE kalitesi; çok GPU veya yüksek RAM, yüksek güç tüketimi."],
                ["192 GB ve üzeri", "#29–32", "400B–2,8T sınıfı, agresif kuantizasyon", "Sınır modelleri; kurulum, maliyet ve gecikme ciddi biçimde artar."],
                ["Tüm sınıflar (topluluk)", "#33–40", "5 GB’dan çok büyük sistemlere", "Sansürsüz varyantlar; taban modele ve kuantizasyona göre kalite ve risk değişir."]
              ],
              en: [
                ["4–8 GB (phone/tablet)", "#1–8", "0.5–4B, Q4/QAT", "Short chat, summaries, translation; heat and battery use are noticeable."],
                ["8–16 GB (laptop/desktop)", "#9–16", "3–20B; 20B borderline on 16 GB", "Daily assistant, writing, code, and summaries; small models are comfortable on 8 GB."],
                ["24–48 GB (workstation)", "#17–24", "24–35B at Q4; MoE models have an edge", "Stronger reasoning and multilingual work; long context quickly fills memory."],
                ["64–192 GB (server/powerful PC)", "#25–28", "100–320B class, Q4/MXFP4", "Large MoE quality; multiple GPUs or high RAM, high power draw."],
                ["192 GB and above", "#29–32", "400B–2.8T class, aggressive quantization", "Frontier models; setup, cost, and latency rise sharply."],
                ["All classes (community)", "#33–40", "From 5 GB to very large systems", "Uncensored variants; quality and risk vary with the base model and quantization."]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Kuantizasyon, bağlam ve MoE: üç pratik tuzak",
              en: "Quantization, context, and MoE: three practical traps"
            },
            text: {
              tr: "Q4_K_M çoğu model için iyi bir başlangıçtır; belleğiniz elveriyorsa Q5, Q6 veya Q8 daha az kayıp verir. Bağlam penceresi büyüdükçe KV önbelleği de büyür: 262K veya 1M bağlam destekleyen bir model, bu uzunlukta çalışmak için çok daha fazla belleğe ihtiyaç duyar. MoE modellerinde toplam parametrelerin büyük kısmı bellekte tutulur; uzmanları SSD’den akıtmak mümkündür ama hız ciddi düşer. Telefonlarda ayrıca işletim sisteminin uygulamaya ayırdığı bellek sınırı ve termal kısıtlama devreye girer.",
              en: "Q4_K_M is a good starting point for most models; if memory allows, Q5, Q6, or Q8 loses less quality. The KV cache grows with the context window: a model supporting 262K or 1M context needs far more memory to work at that length. In MoE models, most total parameters must stay in memory; streaming experts from an SSD is possible but much slower. On phones, the operating system’s per-app memory limit and thermal throttling also come into play."
            }
          },
          {
            type: "p",
            text: {
              tr: "Lisans ve benchmark uyarısı: Üretici tablolarındaki puanlar farklı veri kümelerinde, bazen kirlenmiş testlerle ve farklı ayarlarla elde edilir. Bu yüzden listede yalnızca lidere odaklanmak yerine, kendi Türkçe/İngilizce istemlerinizle karşılaştırma yapın. Lisanslar için model kartındaki “License” ve “Usage” bölümlerine bakın; özellikle sansürsüz türevlerde taban modelin lisansı, kullanım kısıtlamaları ve ticari kullanım koşulları devam eder.",
              en: "A licence and benchmark warning: vendor scores come from different datasets, sometimes contaminated tests, and different settings. Rather than chasing only the leaderboard, compare models with your own Turkish and English prompts. For licences, read the “License” and “Usage” sections of the model card; with uncensored derivatives in particular, the base model’s licence, usage restrictions, and commercial terms still apply."
            }
          }
        ]
      },
      {
        id: "phones-and-tablets",
        icon: "smartphone",
        title: {
          tr: "1–8: Telefonlar ve tabletler için 8 hafif model",
          en: "1–8: Eight lightweight models for phones and tablets"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Telefon ve tabletlerde bellek 4–8 GB ile sınırlıdır; işletim sistemi uygulamaya bu belleğin yalnızca bir kısmını ayırır. Bu yüzden 0,5–4B aralığındaki modeller ve Q4 ya da QAT sürümleri öne çıkar. Google AI Edge Gallery, PocketPal AI, ChatterUI, Layla, MLC Chat ve SmolChat gibi uygulamalar farklı GGUF/MLC biçimlerini çalıştırır; kurmadan önce lisansına, gizlilik politikasına ve ağ izinlerine bakın. Uçak modunda test edin, cihazı serin tutun ve arka planda yeterli depolama alanı bırakın.",
              en: "Phones and tablets are limited to 4–8 GB of memory, and the operating system gives an app only part of it. That makes models in the 0.5–4B range, in Q4 or QAT builds, the sweet spot. Apps such as Google AI Edge Gallery, PocketPal AI, ChatterUI, Layla, MLC Chat, and SmolChat run different GGUF/MLC formats; check their licence, privacy policy, and network permissions before installing. Test in airplane mode, keep the device cool, and leave enough free storage."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["#", "Model ve lisans", "Yaklaşık boyut / bellek", "Neden listede?"],
              en: ["#", "Model and licence", "Approx. size / memory", "Why it is here"]
            },
            rows: {
              tr: [
                ["1", "Qwen3.5 0.8B — Apache 2.0", "~0,5–0,8 GB (Q4); 4 GB RAM", "Eski veya giriş seviyesi telefonlar için ultra hafif seçenek; kısa soru-cevap ve özet."],
                ["2", "Qwen3.5 2B — Apache 2.0", "~1,3 GB (Q4); 4–6 GB RAM", "Küçük boyutta günlük görevler ve çok dilli kısa sohbet için dengeli bir başlangıç."],
                ["3", "Gemma 4 E2B — Apache 2.0", "~1–2 GB (Q4/QAT); 4–6 GB RAM", "Google’ın uç cihaz modeli; 256K bağlam ve 140+ dil desteği hedeflenir, çalıştırıcı desteğine bakın."],
                ["4", "Gemma 4 E4B — Apache 2.0", "~2,5–3,5 GB; 6–8 GB RAM", "E2B’ye göre daha güçlü akıl yürütme; 8 GB telefonda kaliteyi artırmak isteyenler için."],
                ["5", "LFM2.5 1.2B — LFM Open License", "~0,7 GB; 4 GB RAM", "CPU dostu tasarım, bütçe Android cihazlarda akıcı kısa yanıtlar; lisans koşullarını doğrulayın."],
                ["6", "SmolLM2 1.7B — Apache 2.0", "~1–1,2 GB (Q4); 4–6 GB RAM", "Deneysel ve eğitim amaçlı kullanıma uygun, küçük ve izin verici lisanslı bir model."],
                ["7", "Llama 3.2 1B — Llama 3.2 Community License", "~0,8–1 GB (Q4); 4 GB RAM", "Çok sayıda uygulama ve çalıştırıcı tarafından desteklenir; açık ağırlıklı ama OSI onaylı değil."],
                ["8", "Granite 4.2 3B — Apache 2.0", "~2 GB (Q4); 6–8 GB RAM", "Kurumsal kullanım ve yapılandırılmış çıktı için pratik; düşünme anahtarı ve sağlam lisans."]
              ],
              en: [
                ["1", "Qwen3.5 0.8B — Apache 2.0", "~0.5–0.8 GB (Q4); 4 GB RAM", "Ultra-light option for older or entry-level phones; short Q&A and summaries."],
                ["2", "Qwen3.5 2B — Apache 2.0", "~1.3 GB (Q4); 4–6 GB RAM", "A balanced starting point for everyday tasks and short multilingual chat at small size."],
                ["3", "Gemma 4 E2B — Apache 2.0", "~1–2 GB (Q4/QAT); 4–6 GB RAM", "Google’s edge model; targets a 256K context and 140+ languages, so check runtime support."],
                ["4", "Gemma 4 E4B — Apache 2.0", "~2.5–3.5 GB; 6–8 GB RAM", "Stronger reasoning than E2B; for those who want more quality on an 8 GB phone."],
                ["5", "LFM2.5 1.2B — LFM Open License", "~0.7 GB; 4 GB RAM", "CPU-friendly design and fluent short answers on budget Android devices; verify licence terms."],
                ["6", "SmolLM2 1.7B — Apache 2.0", "~1–1.2 GB (Q4); 4–6 GB RAM", "A small, permissively licensed model suited to experiments and learning."],
                ["7", "Llama 3.2 1B — Llama 3.2 Community License", "~0.8–1 GB (Q4); 4 GB RAM", "Supported by many apps and runtimes; open-weight but not OSI-approved."],
                ["8", "Granite 4.2 3B — Apache 2.0", "~2 GB (Q4); 6–8 GB RAM", "Practical for enterprise use and structured output; a thinking switch and a solid licence."]
              ]
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Telefonda başlangıç için basit kural",
              en: "A simple rule for starting on a phone"
            },
            text: {
              tr: "4 GB RAM’li bir cihazda Qwen3.5 0.8B veya LFM2.5 1.2B ile başlayın; 6–8 GB varsa Qwen3.5 2B, Gemma 4 E2B/E4B veya Granite 4.2 3B deneyin. Modeli indirdikten sonra ilk açılış yavaş olabilir; telefon ısındığında token hızı düşer. Telefonunuzdaki asistan uygulaması bulut yerine yerel modeli kullanıyorsa, uygulamanın hangi izinlere sahip olduğunu ve internete çıkıp çıkmadığını ayrıca kontrol edin.",
              en: "On a 4 GB device, start with Qwen3.5 0.8B or LFM2.5 1.2B; with 6–8 GB, try Qwen3.5 2B, Gemma 4 E2B/E4B, or Granite 4.2 3B. The first launch after downloading may be slow, and token speed drops as the phone warms up. If an assistant app uses a local model instead of the cloud, also check its permissions and whether it makes network requests."
            }
          }
        ]
      },
      {
        id: "laptops-and-desktops",
        icon: "monitor",
        title: {
          tr: "9–16: Sıradan dizüstü ve masaüstü bilgisayarlar (8–16 GB)",
          en: "9–16: Ordinary laptops and desktops (8–16 GB)"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bu sınıfta tipik hedef 8 GB ile 16 GB toplam bellektir; ekran kartı yoksa model CPU’da ve paylaşılan RAM’de çalışır. 8 GB’da 3–4B modeller rahattır; 16 GB’da 9–12B modeller günlük işler için iyi bir denge kurar. gpt-oss-20b gibi 20B sınıfı bir MoE modeli 16 GB’da çalışabilir fakat tarayıcı ve diğer uygulamalar kapatılmazsa bellek yetmez. İlk kez deniyorsanız 16 GB’lık bir dizüstünde Qwen3.5 9B veya Gemma 4 12B ile başlamak, listedeki diğer modellerle karşılaştırma yapmayı kolaylaştırır.",
              en: "The typical target in this class is 8 GB to 16 GB total memory; without a dedicated GPU, the model runs on the CPU in shared RAM. On 8 GB, 3–4B models are comfortable; on 16 GB, 9–12B models strike a good balance for everyday work. A 20B-class MoE model such as gpt-oss-20b can run on 16 GB, but only if you close the browser and other apps. If this is your first try, starting with Qwen3.5 9B or Gemma 4 12B on a 16 GB laptop makes comparing the rest of the list easier."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["#", "Model ve lisans", "Yaklaşık boyut / bellek", "Neden listede?"],
              en: ["#", "Model and licence", "Approx. size / memory", "Why it is here"]
            },
            rows: {
              tr: [
                ["9", "Qwen3.5 4B — Apache 2.0", "~2,5–3 GB (Q4); 8 GB RAM", "Telefondan dizüstüne geçiş için iyi adım; yazma, çeviri ve kısa kod görevlerinde dengeli."],
                ["10", "Qwen3.5 9B — Apache 2.0", "~5,5–6,5 GB (Q4); 16 GB RAM", "16 GB’lık dizüstünün tatlı noktası; günlük asistan, özet ve çok dilli sohbet için güçlü seçim."],
                ["11", "Gemma 4 12B — Apache 2.0", "~7–8 GB (Q4); 12–16 GB RAM", "Kaliteli akıl yürütme ve geniş dil desteği; 256K bağlam hedefi, ancak 8 GB’da rahat değil."],
                ["12", "gpt-oss-20b — Apache 2.0", "~12–13 GB (MXFP4); 16 GB RAM", "21B toplam / 3,6B aktif MoE; akıl yürütme ve araç kullanımı güçlü, 16 GB’da sınırda çalışır."],
                ["13", "Granite 4.2 8B — Apache 2.0", "~5 GB (Q4); 12–16 GB RAM", "Kurumsal içerik, yapılandırılmış çıktı ve düşünme modu için pratik; 12B’ye göre daha az bellek ister."],
                ["14", "LFM2.5 8B-A1B — LFM Open License", "~4,5–5,5 GB (Q4); 8–16 GB RAM", "Yalnızca ~1B aktif parametreyle CPU’da ve ekran kartsız dizüstülerde akıcı; lisansı kontrol edin."],
                ["15", "SmolLM3 3B — Apache 2.0", "~2 GB (Q4); 8 GB RAM", "Küçük boyutta düşünme ve araç kullanımı sunar; deneyler, eğitim ve hafif günlük görevler için."],
                ["16", "Phi-4 Mini (3.8B) — MIT", "~2,3–2,8 GB (Q4); 8 GB RAM", "Matematik, kod ve kısa akıl yürütmede güçlü; İngilizce ağırlıklı olabilir, Türkçeyi kendiniz test edin."]
              ],
              en: [
                ["9", "Qwen3.5 4B — Apache 2.0", "~2.5–3 GB (Q4); 8 GB RAM", "A good step up from a phone; balanced for writing, translation, and short coding tasks."],
                ["10", "Qwen3.5 9B — Apache 2.0", "~5.5–6.5 GB (Q4); 16 GB RAM", "The sweet spot for a 16 GB laptop; a strong choice for a daily assistant, summaries, and multilingual chat."],
                ["11", "Gemma 4 12B — Apache 2.0", "~7–8 GB (Q4); 12–16 GB RAM", "Good reasoning and broad language support; targets a 256K context, but is not comfortable on 8 GB."],
                ["12", "gpt-oss-20b — Apache 2.0", "~12–13 GB (MXFP4); 16 GB RAM", "21B total / 3.6B active MoE; strong reasoning and tool use, but borderline on 16 GB."],
                ["13", "Granite 4.2 8B — Apache 2.0", "~5 GB (Q4); 12–16 GB RAM", "Practical for enterprise content, structured output, and its thinking mode; needs less memory than 12B."],
                ["14", "LFM2.5 8B-A1B — LFM Open License", "~4.5–5.5 GB (Q4); 8–16 GB RAM", "Fluid on CPUs and laptops without a GPU thanks to only ~1B active parameters; check the licence."],
                ["15", "SmolLM3 3B — Apache 2.0", "~2 GB (Q4); 8 GB RAM", "Offers thinking and tool use at a small size; for experiments, learning, and light everyday tasks."],
                ["16", "Phi-4 Mini (3.8B) — MIT", "~2.3–2.8 GB (Q4); 8 GB RAM", "Strong at math, code, and short reasoning; may lean English, so test Turkish yourself."]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "16 GB’da sınırda çalışmak: gpt-oss-20b örneği",
              en: "Running at the limit on 16 GB: the gpt-oss-20b example"
            },
            text: {
              tr: "gpt-oss-20b’yi 16 GB bir dizüstünde çalıştırmak mümkündür, ancak model yüklenirken işletim sistemi, tarayıcı ve masaüstü bileşenleri de bellek kullanır. Yetersiz bellek durumunda modelun bir kısmı SSD’ye taşar; bu “çalışıyor” görünse de token hızı saniyede birkaç token’a düşebilir. Bu yüzden 16 GB’da gpt-oss-20b için kısa bağlamla başlayın, diğer uygulamaları kapatın ve sistem takas (swap) alanını izleyin. Daha rahat bir deneyim için 24 GB RAM veya daha güçlü donanım gerekir.",
              en: "Running gpt-oss-20b on a 16 GB laptop is possible, but the OS, browser, and desktop components also use memory while the model loads. When memory runs short, part of the model spills to SSD; it may look like it is “working,” but token speed can fall to a few tokens per second. With 16 GB, start gpt-oss-20b with a short context, close other apps, and watch swap. A comfortable experience needs 24 GB or stronger hardware."
            }
          }
        ]
      },
      {
        id: "powerful-pcs",
        icon: "hard-drive",
        title: {
          tr: "17–24: Güçlü bilgisayarlar ve iş istasyonları (24–48 GB)",
          en: "17–24: Powerful PCs and workstations (24–48 GB)"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bu sınıfta 24 GB VRAM’li tek bir ekran kartı (örneğin RTX 3090/4090/5090 sınıfı), 32–48 GB birleşik bellekli bir Mac veya 48 GB’lık iki kartlı bir sistem düşünülebilir. 24 GB, 27–31B yoğun modeller ve 26B/30B/35B MoE modeller için ilk gerçek “yerel iş istasyonu” eşiğidir. 48 GB, aynı modelleri daha yüksek kuantizasyonla (Q6/Q8) veya daha uzun bağlamla çalıştırmaya alan açar; ancak 32B Q4 modelini 24 GB’da uzun bağlamla çalıştırmak hâlâ zordur. Pratikte 8K–16K bağlamla başlayıp bellek kullanımını izlemek gerekir.",
              en: "This class includes a single 24 GB VRAM card (such as an RTX 3090/4090/5090-class GPU), a Mac with 32–48 GB unified memory, or a two-card 48 GB system. 24 GB is the first real “local workstation” threshold for 27–31B dense models and 26B/30B/35B MoE models. 48 GB leaves room to run the same models at higher quantization (Q6/Q8) or with longer context, but a 32B Q4 model with long context is still difficult on 24 GB. In practice, start at 8K–16K context and watch memory use."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["#", "Model ve lisans", "Yaklaşık boyut / bellek", "Neden listede?"],
              en: ["#", "Model and licence", "Approx. size / memory", "Why it is here"]
            },
            rows: {
              tr: [
                ["17", "Gemma 4 26B-A4B — Apache 2.0", "~16–18 GB (Q4); 24 GB", "26B toplam / ~4B aktif MoE; hız ve kaliteyi birleştirir, 24 GB’da günlük güçlü asistan."],
                ["18", "Gemma 4 31B — Apache 2.0", "~19–21 GB (Q4); 24–32 GB", "Sınıfın yoğun modeli; 24 GB’da sığar ama MoE’ye göre daha yavaştır, kalite öncelikliyse iyi seçim."],
                ["19", "Qwen3.8 27B — Apache 2.0", "~16–18 GB (Q4); 24 GB", "262K bağlam hedefi, güçlü akıl yürütme, kod ve çok dilli görevler; izin verici lisans."],
                [
                  "20",
                  "Qwen4-35B-A3B — Apache 2.0",
                  "~20–22 GB (Q4); 32 GB rahat, 24 GB sınırda",
                  "35B toplam / 3B aktif MoE, 1M bağlam hedefi; hızlı ve çok yönlü, 2026’nın popüler yerel modellerinden."
                ],
                [
                  "21",
                  "Muse Glimmer 30B — model kartındaki lisans",
                  "~18–20 GB (Q4); 24–32 GB",
                  "Yaratıcı yazma ve diyalogda farklı bir üslup arayanlar için alternatif; lisansı ve ticari kullanımı doğrulayın."
                ],
                [
                  "22",
                  "Granite 4.2 30B — Apache 2.0",
                  "~18 GB (MXFP4) veya ~19 GB (Q4); 24 GB",
                  "Kurumsal görevler, yapılandırılmış çıktı ve düşünme modu; Apache 2.0 lisansı kurumsal kullanımı kolaylaştırır."
                ],
                ["23", "OLMo 3.1 32B — Apache 2.0", "~19–21 GB (Q4); 24–32 GB", "Araştırma ve şeffaflık odaklı OLMo ailesinin 32B üyesi; deneyleri tekrarlamak ve incelemek için değerli."],
                ["24", "LFM2.5 24B-A2B — LFM Open License", "~14–16 GB (Q4); 24 GB", "Yalnızca ~2B aktif parametreyle verimli MoE; 24 GB’da uzun bağlam ve hızlı yanıt için pratik."]
              ],
              en: [
                ["17", "Gemma 4 26B-A4B — Apache 2.0", "~16–18 GB (Q4); 24 GB", "26B total / ~4B active MoE; combines speed and quality as a strong daily assistant on 24 GB."],
                ["18", "Gemma 4 31B — Apache 2.0", "~19–21 GB (Q4); 24–32 GB", "The class’s dense model; fits on 24 GB but is slower than MoE, a good pick when quality comes first."],
                ["19", "Qwen3.8 27B — Apache 2.0", "~16–18 GB (Q4); 24 GB", "Targets a 262K context, with strong reasoning, code, and multilingual work; a permissive licence."],
                [
                  "20",
                  "Qwen4-35B-A3B — Apache 2.0",
                  "~20–22 GB (Q4); comfortable on 32 GB, borderline on 24 GB",
                  "35B total / 3B active MoE targeting a 1M context; fast and versatile, one of the popular local models of 2026."
                ],
                [
                  "21",
                  "Muse Glimmer 30B — licence on model card",
                  "~18–20 GB (Q4); 24–32 GB",
                  "An alternative for creative writing and dialogue with a different voice; verify the licence and commercial terms."
                ],
                [
                  "22",
                  "Granite 4.2 30B — Apache 2.0",
                  "~18 GB (MXFP4) or ~19 GB (Q4); 24 GB",
                  "Enterprise tasks, structured output, and thinking mode; the Apache 2.0 licence eases corporate use."
                ],
                [
                  "23",
                  "OLMo 3.1 32B — Apache 2.0",
                  "~19–21 GB (Q4); 24–32 GB",
                  "The 32B member of the research- and transparency-focused OLMo family; valuable for reproducing and inspecting experiments."
                ],
                ["24", "LFM2.5 24B-A2B — LFM Open License", "~14–16 GB (Q4); 24 GB", "An efficient MoE with only ~2B active parameters; practical for long context and fast replies on 24 GB."]
              ]
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Moe modeli her zaman daha mı iyi?",
              en: "Is a MoE model always better?"
            },
            text: {
              tr: "MoE modelleri token başına daha az parametre çalıştırdığı için aynı bellek sınıfında genellikle daha hızlıdır; ancak bellek ihtiyacı toplam parametre sayısına göre hesaplanır. Yani 35B-A3B, 35B’lik bir modelin belleğini ister, 3B’lik bir modelin değil. Yoğun 27–32B modeller ise bazı akıl yürütme ve tutarlılık görevlerinde daha istikrarlı olabilir. Seçim yaparken hız mı, kalite mi ya da uzun bağlam mı önceliğiniz olduğunu belirleyin; elinizdeki 24 GB ile 35B-A3B ve 27B yoğun modeli yan yana test etmek iyi bir başlangıçtır.",
              en: "MoE models usually run faster in the same memory class because they activate fewer parameters per token; however, memory needs are based on the total parameter count. A 35B-A3B model needs the memory of a 35B model, not a 3B one. Dense 27–32B models can be more consistent on some reasoning and coherence tasks. Decide whether speed, quality, or long context matters most, and test a 35B-A3B model next to a 27B dense model on your 24 GB system."
            }
          }
        ]
      },
      {
        id: "servers-and-large-models",
        icon: "server",
        title: {
          tr: "25–32: Sunucular ve 64 GB+ bellek gerektiren büyük modeller",
          en: "25–32: Servers and large models that need 64 GB+ of memory"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bu sınıf 64–128 GB birleşik bellekli bir Mac Studio, 80 GB VRAM’li bir GPU, iki adet 48 GB kart ya da 128 GB+ RAM’li bir sunucu demektir. 100B’nin üzerindeki MoE modelleri, aktif parametre sayısı düşük olduğu için makul hızda çalışabilir; ancak toplam ağırlıkların tamamı belleğe sığmalıdır. CPU’ya boşaltma (offload) ile daha küçük sistemlerde de denenebilir, fakat RAM bant genişliği ve SSD gecikmesi hızı ciddi biçimde sınırlar. Bu modelleri 7/24 çalıştıracaksanız güç tüketimi, soğutma, kesintisiz güç kaynağı ve lisans koşullarını baştan planlayın.",
              en: "This class means a Mac Studio with 64–128 GB unified memory, an 80 GB VRAM GPU, two 48 GB cards, or a server with 128 GB+ RAM. MoE models above 100B can run at reasonable speed because few parameters are active, but all of their total weights must fit in memory. CPU offload lets smaller systems try them, though RAM bandwidth and SSD latency sharply limit speed. If you plan to run these models 24/7, plan power draw, cooling, an uninterruptible power supply, and licence terms from the start."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["#", "Model ve lisans", "Yaklaşık boyut / bellek", "Neden listede?"],
              en: ["#", "Model and licence", "Approx. size / memory", "Why it is here"]
            },
            rows: {
              tr: [
                [
                  "25",
                  "gpt-oss-120b — Apache 2.0",
                  "~61–65 GB (MXFP4); 80 GB VRAM veya 128 GB birleşik bellek",
                  "117B toplam / 5,1B aktif MoE; güçlü akıl yürütme ve araç kullanımı, izin verici lisans."
                ],
                ["26", "Mistral Small 4 — Apache 2.0", "~65–75 GB (Q4); 96–128 GB", "119B toplam / 6,5B aktif MoE; çok dilli Avrupa ekosistemi, sunucuda dengeli hız ve kalite."],
                ["27", "Qwen3.5 122B-A10B — Apache 2.0", "~70–80 GB (Q4); 96–128 GB", "10B aktif parametreli büyük MoE; güçlü çok dillilik ve kodlama, Apache 2.0 ile kurumsal kullanıma uygun."],
                ["28", "GLM-5.3-Flash — MIT", "~170–200 GB (Q4); 192–256 GB", "320B toplam / 18B aktif MoE; büyük sınıfta verimlilik ve akıl yürütme, MIT lisansı."],
                ["29", "DeepSeek V4.1 Flash — MIT", "~280–340 GB (Q4); 384–512 GB toplam bellek", "552B toplam / 16B aktif MoE, 1M bağlam hedefi; uzun belge ve ajan iş akışları için üst sınıf."],
                [
                  "30",
                  "MiniMax M3.1-Flash — özel açık ağırlık lisansı",
                  "~215–240 GB (Q4); 256–384 GB",
                  "428B toplam / 23B aktif MoE; uzun bağlam ve çok kipli görevlerde iddialı; ticari lisansı okuyun."
                ],
                ["31", "GLM-5.3 — özel açık ağırlık lisansı", "~380–430 GB (Q4); 512 GB+", "753B toplam / 40B aktif MoE; amiral gemisi kalitesi, ancak donanım ve lisans yükü yüksek."],
                [
                  "32",
                  "Kimi K3.1 Pro — özel açık ağırlık lisansı",
                  "2,8T toplam / 104B aktif; 2-bit’te yüzlerce GB, Q4’te 1 TB üzeri",
                  "Çoklu GPU’lu sunucu isteyen sınır modeli; uzun bağlam ve ajan görevlerinde referans, maliyet çok yüksek."
                ]
              ],
              en: [
                [
                  "25",
                  "gpt-oss-120b — Apache 2.0",
                  "~61–65 GB (MXFP4); 80 GB VRAM or 128 GB unified memory",
                  "117B total / 5.1B active MoE; strong reasoning and tool use with a permissive licence."
                ],
                ["26", "Mistral Small 4 — Apache 2.0", "~65–75 GB (Q4); 96–128 GB", "119B total / 6.5B active MoE; a multilingual European ecosystem with balanced server speed and quality."],
                [
                  "27",
                  "Qwen3.5 122B-A10B — Apache 2.0",
                  "~70–80 GB (Q4); 96–128 GB",
                  "A large MoE with 10B active parameters; strong multilingual and coding work, suited to enterprise use under Apache 2.0."
                ],
                ["28", "GLM-5.3-Flash — MIT", "~170–200 GB (Q4); 192–256 GB", "320B total / 18B active MoE; efficiency and reasoning at the large end, under the MIT licence."],
                [
                  "29",
                  "DeepSeek V4.1 Flash — MIT",
                  "~280–340 GB (Q4); 384–512 GB total memory",
                  "552B total / 16B active MoE, targeting a 1M context; a top-tier option for long documents and agent workflows."
                ],
                [
                  "30",
                  "MiniMax M3.1-Flash — custom open-weight licence",
                  "~215–240 GB (Q4); 256–384 GB",
                  "428B total / 23B active MoE; ambitious on long context and multimodal tasks; read the commercial licence."
                ],
                ["31", "GLM-5.3 — custom open-weight licence", "~380–430 GB (Q4); 512 GB+", "753B total / 40B active MoE; flagship quality, but heavy on hardware and licence terms."],
                [
                  "32",
                  "Kimi K3.1 Pro — custom open-weight licence",
                  "2.8T total / 104B active; hundreds of GB at 2-bit, over 1 TB at Q4",
                  "A frontier model that demands a multi-GPU server; a reference for long context and agent tasks, with very high cost."
                ]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Büyük model = daha iyi sonuç değil; toplam maliyet önemli",
              en: "A bigger model is not automatically better; total cost matters"
            },
            text: {
              tr: "Çok büyük modelleri 2-bit veya 3-bit dinamik kuantizasyonlarla çalıştırmak yaygındır; bu, belleğe sığmayı sağlar ama kaliteyi öngörülemez biçimde düşürebilir ve hızı RAM bant genişliğine bağlar. Ayrıca 1M bağlam gibi hedefler, pratikte çok daha büyük KV önbelleği demektir. Bir modeli sunucuya almadan önce gerçek istemlerinizle kaliteyi, gecikmeyi ve elektrik maliyetini ölçün; 122B–320B sınıfı bir model çoğu özel kullanım için 2,8T sınıfı bir modelden daha iyi bir denge sunar.",
              en: "Huge models are often run with 2-bit or 3-bit dynamic quantization; this makes them fit in memory but can reduce quality unpredictably and ties speed to RAM bandwidth. Targets such as a 1M context also mean a much larger KV cache in practice. Before putting a model into a server, measure quality on real prompts, latency, and electricity cost; for most private use, a 122B–320B-class model is a better balance than a 2.8T-class one."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "40’a dahil olmayan izleme listesi",
              en: "Watchlist not counted among the 40"
            },
            text: {
              tr: "Aralık 2026 kaynaklarında adı geçen bazı modeller bu listeye sığmadı: Qwen3.8 2.4T, Mistral Large 4, Amazon Ergo, Tencent Hy4, Ling 3.2-flash, ERNIE 5.5 Flash Preview ve Inkling 2 Small. Çoğu çok büyük, özel lisanslı veya erişimi sınırlı olduğu için 40 seçimin dışında bırakıldı; indirmeden önce resmî model kartından boyut, lisans ve erişilebilirlik durumunu doğrulayın.",
              en: "Some models mentioned in December 2026 sources did not make the cut: Qwen3.8 2.4T, Mistral Large 4, Amazon Ergo, Tencent Hy4, Ling 3.2-flash, ERNIE 5.5 Flash Preview, and Inkling 2 Small. Most were left outside the 40 because they are very large, custom-licensed, or access-restricted; verify size, licence, and availability on the official model card before downloading."
            }
          }
        ]
      },
      {
        id: "uncensored-and-abliterated",
        icon: "shield-check",
        title: {
          tr: "33–40: Sansürlü ve sansürsüz seçenekler: 8 topluluk sürümü",
          en: "33–40: Censored and uncensored options: 8 community builds"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Günlük dilde “sansürlü” denilen modeller aslında güvenlik eğitimiyle hizalanmış (aligned) modellerdir: tehlikeli, yasa dışı veya zararlı olabilecek istekleri reddetmek üzere eğitilirler. Bu bazen aşırıya kaçar ve zararsız istekleri de geri çevirebilir. “Sansürsüz” (uncensored) sürümler ise topluluk tarafından reddetme davranışı azaltılmış modellerdir. Abliterasyon, modelin ağırlıklarında veya aktivasyonlarında reddetme yönünü bulup bastırmaya çalışır; Heretic bu işi otomatikleştiren araçlardan biridir. İlk 32 seçenekteki varsayılan modeller hizalıyken, aşağıdaki 8 seçenek bu topluluk varyantlarına odaklanır.",
              en: "Models called “censored” in everyday speech are actually aligned with safety training: they are trained to refuse requests that may be dangerous, illegal, or harmful. This can go too far and reject harmless requests as well. “Uncensored” builds are community variants with reduced refusal behaviour. Abliteration tries to locate and suppress the refusal direction in a model’s weights or activations; Heretic is one tool that automates this process. While the default models in the first 32 picks are aligned, the 8 picks below focus on these community variants."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Sansürsüz, “her şeyi doğru söyleyen” demek değildir",
              en: "Uncensored does not mean “always tells the truth”"
            },
            text: {
              tr: "Abliterasyon ve fine-tune işlemleri modelin talimat takibini, çok dilli kalitesini veya akıl yürütmesini bozabilir; model daha uydurma yanıt verebilir veya zararlı istekleri daha kolay kabul edebilir. Bu modelleri yasa dışı içerik üretmek, başkalarına zarar vermek veya izinsiz güvenlik testi yapmak için kullanmayın. Kurumsal ortamda varsayılan hizalı modelleri tercih edin; sansürsüz modelleri yalnızca yetkili red-team çalışmalarında, izole bir ağda, insan gözetiminde ve günlük kullanıcı hesaplarından ayrı çalıştırın. Çıktıları hukuki, tıbbi veya finansal tavsiye olarak sunmayın.",
              en: "Abliteration and fine-tuning can degrade a model’s instruction following, multilingual quality, or reasoning; it may hallucinate more readily or comply with harmful requests more easily. Do not use these models to produce illegal content, harm others, or run security tests without authorization. In organizations, prefer the default aligned models; run uncensored models only in authorized red-team work, on an isolated network, with human oversight, and separate from everyday user accounts. Do not present their output as legal, medical, or financial advice."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["#", "Topluluk sürümü ve taban lisansı", "Yaklaşık boyut / bellek", "Neden listede?"],
              en: ["#", "Community build and base licence", "Approx. size / memory", "Why it is here"]
            },
            rows: {
              tr: [
                [
                  "33",
                  "Huihui Qwen3.8 27B Abliterated — Qwen3.8 lisansı (Apache 2.0) devralır",
                  "~14,4 GB (UD-IQ4_XS) / ~16,6 GB (Q4_K_M); 24 GB",
                  "Qwen3.8 27B’nin abliterated sürümü; çok dilli ve kod işlerinde güçlü taban, 24 GB’da rahat. Ollama: huihui_ai/Qwen3.8-abliterated."
                ],
                [
                  "34",
                  "Qwen3.6 35B-A3B Abliterated MTP — taban Qwen lisansı",
                  "~20–24 GB (Q4); 24 GB; 16 GB’da expert offload sınırda",
                  "MTP ve MoE sayesinde hızlı; uzman katmanlarını CPU/SSD’ye taşıyarak 16–24 GB’da deneyenler var, hız düşer."
                ],
                [
                  "35",
                  "Gemma 4 12B QAT Uncensored — HauhauCS Balanced — Gemma 4 lisansı (Apache 2.0) devralır",
                  "~6,9 GB; 8–12 GB",
                  "QAT sayesinde düşük bellek; HauhauCS 465 istemde 0 ret bildirdi (topluluk iddiası, bağımsız doğrulama gerekir)."
                ],
                [
                  "36",
                  "Gemma 4 E4B Uncensored — HauhauCS — Gemma 4 lisansı (Apache 2.0) devralır",
                  "~5 GB; 8 GB",
                  "Bu listenin en küçük sansürsüz seçeneklerinden; telefon ve 8 GB dizüstü için, kalite sınırlı ve test edilmeli."
                ],
                [
                  "37",
                  "Gemma 4 31B Heretic — llmfan46 — Gemma 4 lisansı (Apache 2.0) devralır",
                  "~18,7 GB (Q4); 24 GB",
                  "Heretic ile otomatik abliterasyon; topluluk ölçümünde MMLU 86,5’ten 85,9’a düşmüş, 24 GB’da güçlü genel model."
                ],
                [
                  "38",
                  "Flint 40B-A2.5B Abliterated — lisansı model kartından doğrulayın",
                  "~24–32 GB (Q4); 32 GB",
                  "40B toplam / 2,5B aktif MoE; kod inceleme ve güvenlik araştırması gibi teknik işler için topluluk sürümü."
                ],
                [
                  "39",
                  "Qwen4-35B-A3B Uncensored / Abliterated — Qwen4 lisansı (Apache 2.0) devralır",
                  "~20–24 GB (Q4); 24–32 GB",
                  "Aralık 2026’da en çok indirilen sansürsüz topluluk sürümlerinden; hızlı ve genel amaçlı, varyantların kalitesi değişir."
                ],
                [
                  "40",
                  "DeepSeek V4.1 Flash Abliterated — MIT tabanlı topluluk türevi",
                  "2–3 bit dinamikte ~150 GB+; Q4’te 512 GB+",
                  "Sunucu sınıfı; yetkili red-team ve özel alan testleri için. Resmî olmayan sürüm, kalite kaybı ve güvenlik riski yüksek."
                ]
              ],
              en: [
                [
                  "33",
                  "Huihui Qwen3.8 27B Abliterated — inherits Qwen3.8 licence (Apache 2.0)",
                  "~14.4 GB (UD-IQ4_XS) / ~16.6 GB (Q4_K_M); 24 GB",
                  "The abliterated Qwen3.8 27B; a strong multilingual and coding base, comfortable on 24 GB. Ollama: huihui_ai/Qwen3.8-abliterated."
                ],
                [
                  "34",
                  "Qwen3.6 35B-A3B Abliterated MTP — base Qwen licence",
                  "~20–24 GB (Q4); 24 GB; borderline on 16 GB with expert offload",
                  "Fast thanks to MTP and MoE; some run it on 16–24 GB by offloading expert layers to CPU/SSD, at a speed cost."
                ],
                [
                  "35",
                  "Gemma 4 12B QAT Uncensored — HauhauCS Balanced — inherits Gemma 4 licence (Apache 2.0)",
                  "~6.9 GB; 8–12 GB",
                  "Low memory thanks to QAT; HauhauCS reported 0 refusals across 465 prompts (a community claim requiring independent verification)."
                ],
                [
                  "36",
                  "Gemma 4 E4B Uncensored — HauhauCS — inherits Gemma 4 licence (Apache 2.0)",
                  "~5 GB; 8 GB",
                  "One of the smallest uncensored options in this list; for phones and 8 GB laptops, with limited quality that needs testing."
                ],
                [
                  "37",
                  "Gemma 4 31B Heretic — llmfan46 — inherits Gemma 4 licence (Apache 2.0)",
                  "~18.7 GB (Q4); 24 GB",
                  "Automated abliteration with Heretic; a community measurement shows MMLU dropping from 86.5 to 85.9, a strong general model on 24 GB."
                ],
                [
                  "38",
                  "Flint 40B-A2.5B Abliterated — verify licence on model card",
                  "~24–32 GB (Q4); 32 GB",
                  "40B total / 2.5B active MoE; a community build for technical work such as code review and security research."
                ],
                [
                  "39",
                  "Qwen4-35B-A3B Uncensored / Abliterated — inherits Qwen4 licence (Apache 2.0)",
                  "~20–24 GB (Q4); 24–32 GB",
                  "One of the most downloaded uncensored community builds of December 2026; fast and general-purpose, with varying quality across variants."
                ],
                [
                  "40",
                  "DeepSeek V4.1 Flash Abliterated — MIT-based community derivative",
                  "~150 GB+ at 2–3-bit dynamic quant; 512 GB+ at Q4",
                  "Server-class; for authorized red-team and private-domain testing. An unofficial build with high quality-loss and safety risks."
                ]
              ]
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Daha büyük sansürsüz varyantlar ve seçim önerisi",
              en: "Larger uncensored variants and a selection tip"
            },
            text: {
              tr: "Qwen3.8-Flash-Next 125B/6B ve GLM-5.3-Flash için abliterated topluluk sürümleri de dolaşımda (yaklaşık 68–157 GB aralığında bildirilen kuantizasyonlarla); bunlar 40 seçime dahil edilmedi çünkü kaynaklar, etiketler ve kalite ölçümleri hızla değişiyor. Günlük kullanımda önce aynı taban modelin hizalı sürümünü deneyin; yalnızca hizalı sürüm sizi gereksiz yere engelliyorsa ve amacınız meşruysa abliterated sürüme geçin. Her iki durumda da lisansı, model kartını ve kaynak depoyu doğrulayın.",
              en: "Abliterated community builds of Qwen3.8-Flash-Next 125B/6B and GLM-5.3-Flash are also circulating (with reported quantizations around 68–157 GB); they are not included among the 40 because sources, tags, and quality measurements change quickly. For everyday use, try the aligned version of the same base model first; move to an abliterated build only if the aligned version unnecessarily blocks you and your purpose is legitimate. In either case, verify the licence, model card, and source repository."
            }
          }
        ]
      },
      {
        id: "commands-and-safety",
        icon: "terminal",
        title: {
          tr: "İndirme, çalıştırma ve güvenli kullanım: kopyalanabilir komutlar",
          en: "Download, run, and use safely: copyable commands"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki komutlar Ollama’nın kurulu olduğunu varsayar; kurulum adımları için önce kurulum rehberindeki Ollama bölümünü izleyin. İlk çalıştırma modeli indireceği için disk alanı ve bağlantı gerekir. Etiketler zamanla değişebilir; bir komut “model not found” hatası verirse etiketi Ollama kütüphanesinde veya Hugging Face model kartında arayın. İndirdiğiniz modeli ollama list ile görebilir, bellekte tutulan modelleri ollama ps ile kontrol edebilirsiniz.",
              en: "The commands below assume Ollama is installed; for setup, follow the Ollama section of the setup guide first. The first run downloads the model, so it needs disk space and connectivity. Tags change over time; if a command reports “model not found,” look up the tag in the Ollama library or on the Hugging Face model card. Use ollama list to see downloaded models and ollama ps to check which models are loaded in memory."
            }
          },
          {
            type: "code",
            label: {
              tr: "Dizüstü / 16 GB sınıfı",
              en: "Laptop / 16 GB class"
            },
            text: "ollama pull qwen3.5:9b\nollama pull gemma4:12b\nollama pull gpt-oss:20b\nollama run qwen3.5:9b",
            note: {
              tr: "Etiketler değişebilir; önce ollama list ile indirilenleri, ollama ps ile bellekte yüklenenleri kontrol edin.",
              en: "Tags may change; check downloaded models with ollama list and loaded models with ollama ps."
            }
          },
          {
            type: "code",
            label: {
              tr: "İş istasyonu / 24–32 GB sınıfı",
              en: "Workstation / 24–32 GB class"
            },
            text: "ollama pull qwen3.8:27b\nollama pull qwen4:35b-a3b\nollama run qwen4:35b-a3b",
            note: {
              tr: "24 GB’da 35B-A3B sınırda olabilir; bağlamı kısa tutun ve ollama ps çıktısındaki bellek kullanımına bakın.",
              en: "On 24 GB, 35B-A3B can be borderline; keep context short and watch memory use in ollama ps."
            }
          },
          {
            type: "code",
            label: {
              tr: "Sansürsüz topluluk sürümü / 24 GB",
              en: "Uncensored community build / 24 GB"
            },
            text: "ollama pull huihui_ai/Qwen3.8-abliterated\nollama run huihui_ai/Qwen3.8-abliterated\nollama ps\nollama stop huihui_ai/Qwen3.8-abliterated",
            note: {
              tr: "Topluluk deposunun güncel olup olmadığını, dosya boyutunu ve lisansını indirmeden önce kontrol edin.",
              en: "Before downloading, check whether the community repository is current, its file size, and its licence."
            }
          },
          {
            type: "code",
            label: {
              tr: "Sunucu / 80 GB+ sınıfı",
              en: "Server / 80 GB+ class"
            },
            text: "ollama pull gpt-oss:120b\nollama run gpt-oss:120b",
            note: {
              tr: "Yaklaşık 61–65 GB indirme ve en az 80 GB VRAM ya da 128 GB birleşik bellek gerekir.",
              en: "Needs roughly a 61–65 GB download and at least 80 GB VRAM or 128 GB unified memory."
            }
          },
          {
            type: "p",
            text: {
              tr: "Yerel çalıştırmak otomatik olarak güvenli veya tamamen gizli yapmaz. Ollama API’si varsayılan olarak yalnızca yerel adreste dinler; yine de arayüzler, tarayıcı eklentileri veya arka plan servisleri telemetri gönderebilir ya da portu dışarı açabilir. Araç çağrısı yapabilen modeller dosya silebilir, komut çalıştırabilir veya ağ isteği gönderebilir. Sansürsüz bir modeli e-posta, kabuk, veritabanı ya da tarayıcı kontrolüne bağlamadan önce yetki sınırlarını, onay adımlarını ve geri alma planını yazılı hâle getirin.",
              en: "Running locally does not automatically make a system safe or fully private. Ollama’s API listens only on the local address by default, but interfaces, browser extensions, or background services may send telemetry or expose the port. Models with tool calling can delete files, run commands, or make network requests. Before connecting an uncensored model to email, a shell, a database, or browser control, write down permission boundaries, approval steps, and a rollback plan."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Modeli Ollama, Hugging Face veya tanınmış bir topluluk deposundan indirdim; kaynağı ve dosya özetini kontrol ettim.",
                en: "I downloaded the model from Ollama, Hugging Face, or a reputable community repository, and checked the source and file checksum."
              },
              {
                tr: "Lisansı ve ticari kullanım koşullarını okudum; sansürsüz türevlerde taban modelin lisansını da dikkate aldım.",
                en: "I read the licence and commercial terms, including the base model’s licence for uncensored derivatives."
              },
              {
                tr: "Ollama portunu internete açmadım; uzaktan erişim gerekiyorsa kimlik doğrulamalı bir ters vekil ve TLS kullanıyorum.",
                en: "I did not expose the Ollama port to the internet; if remote access is needed, I use an authenticated reverse proxy and TLS."
              },
              {
                tr: "Ağ izlerini kapatıp uygulamanın gerçekten çevrimdışı çalıştığını test ettim; gizli belgeleri yalnızca gerekli olduğunda yükledim.",
                en: "I disabled network access and verified that the app really works offline; I load sensitive documents only when necessary."
              },
              {
                tr: "Araç çağrılarını izole bir kullanıcı, konteyner veya sanal makinede sınırladım; yıkıcı işlemler için insan onayı koydum.",
                en: "I confined tool calls to an isolated user, container, or virtual machine, and required human approval for destructive actions."
              },
              {
                tr: "Çıktıları doğruladım: kaynak istedim, hesapları kontrol ettim ve hukuki, tıbbi veya finansal kararları uzman incelemesine bıraktım.",
                en: "I verified outputs by asking for sources, checking calculations, and leaving legal, medical, or financial decisions to expert review."
              },
              {
                tr: "Düzenli güncelleme ve yedekleme planım var; eski model sürümlerini ve gereksiz devasa dosyaları temizliyorum.",
                en: "I have a regular update and backup plan, and I clean up old model versions and unneeded huge files."
              },
              {
                tr: "Kurum politikasına ve bulunduğum ülkenin hukukuna uyuyorum; yetkisiz güvenlik testi veya zararlı içerik üretmiyorum.",
                en: "I follow organizational policy and local law, and I do not run unauthorized security tests or produce harmful content."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Sansürsüz modellerde hukuki ve etik sınır",
              en: "Legal and ethical limits with uncensored models"
            },
            text: {
              tr: "Bir modelin bir isteği reddetmemesi, o isteğin yasal veya etik olduğu anlamına gelmez. Kişisel verilerin ifşası, telif hakkı ihlali, kötü amaçlı yazılım geliştirme, başkalarını hedef gösterme veya yetkisiz sistem erişimi gibi eylemler birçok ülkede suçtur. Yerel model kullanmak sorumluluğu azaltmaz; aksine günlükler, dosyalar ve araç erişimi sizin cihazınızda kalır. Sansürsüz sürümleri yalnızca güvenlik araştırması, kırmızı takım çalışması, kurgu yazımı veya meşru içerik üretimi gibi açıkça tanımlı amaçlarda, yetkiniz olan sistemlerde kullanın.",
              en: "A model not refusing a request does not make that request legal or ethical. Disclosing personal data, violating copyright, developing malware, targeting others, or accessing systems without authorization can be crimes in many countries. Running a local model does not reduce responsibility; if anything, logs, files, and tool access stay on your device. Use uncensored builds only for clearly defined purposes such as security research, red-team work, fiction writing, or legitimate content creation, and only on systems you are authorized to test."
            }
          }
        ]
      },
      {
        id: "checklist-and-next-steps",
        icon: "list",
        title: {
          tr: "Kontrol listesi ve sonraki adımlar",
          en: "Checklist and next steps"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki liste, rehberi okuduktan sonra kendi donanımınıza uygun modeli seçip güvenli bir kurulum yapmanız için hızlı bir özettir. Hepsini aynı gün tamamlamanız gerekmez; önce kurulumu çalıştırın, ardından birkaç modeli karşılaştırın.",
              en: "The checklist below is a quick summary for choosing a model that fits your hardware and setting up a safe workflow after reading this guide. You do not need to finish everything in one day; get the setup working first, then compare a few models."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yapay zekâ, LLM, parametre, aktif parametre (MoE), bağlam penceresi ve kuantizasyon kavramlarını sade biçimde açıklayabiliyorum.",
                en: "I can explain AI, LLMs, parameters, active parameters (MoE), context windows, and quantization in plain language."
              },
              {
                tr: "Açık kaynak ile açık ağırlık arasındaki farkı biliyor; Apache 2.0, MIT ve topluluk/özel lisansları ayırt ediyorum.",
                en: "I know the difference between open source and open weights, and can distinguish Apache 2.0, MIT, and community or custom licences."
              },
              {
                tr: "Bilgisayarımın RAM ve VRAM miktarını biliyorum; 8, 16, 24–48 ve 64+ GB sınıflarına göre hangi modeli deneyeceğimi seçtim.",
                en: "I know my computer’s RAM and VRAM, and I have chosen which model to try for the 8, 16, 24–48, and 64+ GB classes."
              },
              {
                tr: "Running Open-Source AI on Your Own Computer: A Local LLM Guide rehberindeki kurulum adımlarını tamamladım ve Ollama ya da llama.cpp ile bir model çalıştırdım.",
                en: "I completed the setup steps in Running Open-Source AI on Your Own Computer: A Local LLM Guide and ran a model with Ollama or llama.cpp."
              },
              {
                tr: "Telefonda 4–8 GB sınıfına uygun bir modeli uçak modunda denedim; ısınma, pil ve bellek davranışını gözlemledim.",
                en: "I tried a model suited to the 4–8 GB phone class in airplane mode and observed heat, battery, and memory behaviour."
              },
              {
                tr: "Aynı sınıftan iki modeli kendi Türkçe ve İngilizce istemlerimle karşılaştırdım; yalnızca liderlik tablolarına güvenmedim.",
                en: "I compared two models from the same class with my own Turkish and English prompts instead of relying only on leaderboards."
              },
              {
                tr: "Kullandığım Ollama etiketini doğruladım, model boyutunu ve kuantizasyonunu kontrol ettim, ollama ps ile bellek kullanımına baktım.",
                en: "I verified the Ollama tag I used, checked model size and quantization, and watched memory use with ollama ps."
              },
              {
                tr: "Hizalı ve sansürsüz modeller arasındaki farkı, abliterasyonun kalite ve güvenlik risklerini biliyorum; sansürsüz sürümleri izole ve yetkili ortamlarda kullanıyorum.",
                en: "I understand aligned vs. uncensored models and the quality and safety risks of abliteration, and I use uncensored builds only in isolated, authorized settings."
              },
              {
                tr: "Ollama portunu internete açmadım; gizli verileri koruyor, çıktıları doğruluyor ve geçerli yasalara kurallara uyuyorum.",
                en: "I did not expose the Ollama port to the internet; I protect sensitive data, verify outputs, and follow applicable laws and rules."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Sıradaki adımlar: kurulum rehberini baştan sona uygulayın, kendi donanım sınıfınızdan iki modeli yan yana test edin ve güvenlik ayarlarını gözden geçirin. Aşağıdaki bağlantılar bu üç adımı tamamlar:",
              en: "Next steps: work through the setup guide, test two models from your hardware class side by side, and review your security settings. The links below support those three steps:"
            }
          },
          {
            type: "links",
            items: [
              {
                href: "article.html?id=run-open-source-ai-locally",
                external: false,
                label: {
                  tr: "Running Open-Source AI on Your Own Computer: A Local LLM Guide",
                  en: "Running Open-Source AI on Your Own Computer: A Local LLM Guide"
                },
                text: {
                  tr: "Ollama kurulumu, arayüzler, RAG, güvenlik ve sorun giderme için uygulamalı başlangıç rehberi.",
                  en: "Hands-on beginner guide to Ollama setup, interfaces, RAG, security, and troubleshooting."
                }
              },
              {
                href: "article.html?id=privacy-and-security-guide",
                external: false,
                label: {
                  tr: "Gizlilik ve güvenlik rehberi",
                  en: "Privacy and security guide"
                },
                text: {
                  tr: "Yerel yapay zekâ servislerini ve kişisel verilerinizi korumak için ek güvenlik alışkanlıkları.",
                  en: "Extra security habits for protecting local AI services and your personal data."
                }
              },
              {
                href: "article.html?id=build-your-own-home-server",
                external: false,
                label: {
                  tr: "Kendi ev sunucunu kur",
                  en: "Build your own home server"
                },
                text: {
                  tr: "Daha büyük modelleri 7/24 çalıştırmak için donanım, güç ve servis yönetimi rehberi.",
                  en: "Hardware, power, and service management for running larger models around the clock."
                }
              },
              {
                href: "category.html?k=ai",
                external: false,
                label: {
                  tr: "Yapay Zekâ kategorisi",
                  en: "AI category"
                },
                text: {
                  tr: "Ollama, llama.cpp, Jan, Open WebUI ve diğer açık kaynak araçları karşılaştırın.",
                  en: "Compare Ollama, llama.cpp, Jan, Open WebUI, and other open-source tools."
                }
              }
            ]
          },
          {
            type: "cta",
            title: {
              tr: "Kurulumla devam edin",
              en: "Continue with the setup"
            },
            text: {
              tr: "Model seçimini netleştirdiyseniz ilk yerel kurulumunuzu adım adım yapın; ardından iki modeli kendi görevlerinizle karşılaştırın.",
              en: "Once your model choice is clear, complete your first local setup step by step, then compare two models on your own tasks."
            },
            actions: [
              {
                href: "article.html?id=run-open-source-ai-locally",
                icon: "book-open",
                label: {
                  tr: "Kurulum rehberini aç",
                  en: "Open the setup guide"
                }
              },
              {
                href: "app-search.html",
                kind: "secondary",
                icon: "grid-2x2",
                label: {
                  tr: "Yapay zekâ uygulamalarını ara",
                  en: "Browse AI apps"
                }
              }
            ]
          }
        ]
      },
      {
        id: "video-resources",
        icon: "clapperboard",
        title: {
          tr: "Videolu kaynaklar",
          en: "Video resources"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki iki ana video, Aralık 2026 itibarıyla güncel donanım önerilerini ve sansürsüz modellerin nasıl test edileceğini gösterir. İlk video İngilizce, ikinci video Türkçedir; ikisi de bu yazıdaki seçimleri uygulamalı olarak tamamlar.",
              en: "The two main videos below cover current hardware recommendations as of December 2026 and how uncensored models are tested. The first is in English and the second is in Turkish; both complement the picks in this article with hands-on examples."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "7m5O999MPFs",
                url: "https://www.youtube.com/watch?v=7m5O999MPFs",
                title: {
                  tr: "Best Local LLMs for 16GB–128GB RAM (December 2026)",
                  en: "Best Local LLMs for 16GB–128GB RAM (December 2026)"
                },
                source: {
                  tr: "Fine Print AI (İngilizce)",
                  en: "Fine Print AI (English)"
                },
                description: {
                  tr: "16 GB’dan 128 GB’a kadar bellek sınıflarında Qwen3.8 27B, DeepSeek V4.1 Flash ve diğer güncel modelleri GPU VRAM, MoE ve çevrimdışı çalıştırma açısından karşılaştırır.",
                  en: "Compares Qwen3.8 27B, DeepSeek V4.1 Flash, and other current models across 16 GB to 128 GB memory tiers, covering GPU VRAM, MoE, and offline execution."
                }
              },
              {
                id: "qy6yBwY7pvs",
                url: "https://www.youtube.com/watch?v=qy6yBwY7pvs",
                title: {
                  tr: "Sansürsüz Modelleri Test Ettim | Nasıl Kurulur? Hız ve Kalite Nasıl?",
                  en: "Sansürsüz Modelleri Test Ettim | Nasıl Kurulur? Hız ve Kalite Nasıl?"
                },
                source: {
                  tr: "Muzaffer Kadir | mkdir dev (Türkçe)",
                  en: "Muzaffer Kadir | mkdir dev (Turkish)"
                },
                description: {
                  tr: "Sansürsüz (abliterated/uncensored) modellerin nasıl kurulduğunu, hız ve kalite farklarını uygulamalı olarak gösterir; güvenlik ve etik sınırlara da değinir.",
                  en: "Demonstrates how uncensored (abliterated) models are installed and how their speed and quality compare, including notes on safety and ethical limits."
                }
              }
            ]
          },
          {
            type: "videos",
            title: {
              tr: "Ek videolar",
              en: "Extra videos"
            },
            text: {
              tr: "İki ek kaynak: ilki Ollama ile sıfırdan yerel model çalıştırmayı İngilizce anlatır, ikincisi Türkçe olarak RTX 5060 Ti sınıfı bir kartta yerel yapay zekâ kurulumunu gösterir.",
              en: "Two extras: the first walks through running a local model from scratch with Ollama in English, while the second shows a local AI setup on an RTX 5060 Ti-class card in Turkish."
            },
            items: [
              {
                id: "fU38n-CH7ds",
                url: "https://www.youtube.com/watch?v=fU38n-CH7ds",
                title: {
                  tr: "Ollama Tutorial for Beginners (2026): Run LLM Models Locally for Free",
                  en: "Ollama Tutorial for Beginners (2026): Run LLM Models Locally for Free"
                },
                source: {
                  tr: "James NoCode (İngilizce)",
                  en: "James NoCode (English)"
                },
                description: {
                  tr: "Ollama kurulumu, model indirme ve yerel sohbet için 2026 tarihli başlangıç dersi; bu rehberdeki komutları anlamayı kolaylaştırır.",
                  en: "A 2026 beginner tutorial on installing Ollama, pulling models, and running local chat; it makes the commands in this guide easier to follow."
                }
              },
              {
                id: "2TXnVe6KT0w",
                url: "https://www.youtube.com/watch?v=2TXnVe6KT0w",
                title: {
                  tr: "Kendi Yapay Zekâmızı Kurduk! RTX 5060 Ti ile Yerel AI Rehberi",
                  en: "Kendi Yapay Zekâmızı Kurduk! RTX 5060 Ti ile Yerel AI Rehberi"
                },
                source: {
                  tr: "Techolay (Türkçe)",
                  en: "Techolay (Turkish)"
                },
                description: {
                  tr: "Türkçe anlatımla RTX 5060 Ti sınıfı bir sistemde yerel yapay zekâ kurulumunu ve model seçimini gösterir.",
                  en: "A Turkish walkthrough of setting up local AI and choosing a model on an RTX 5060 Ti-class system."
                }
              }
            ]
          }
        ]
      },
      {
        id: "additional-resources",
        icon: "link",
        title: {
          tr: "Ek kaynaklar ve güvenilir bağlantılar",
          en: "Additional resources and trusted links"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Modellerin güncel etiketlerini, lisanslarını ve dosya boyutlarını doğrulamak; çalıştırma araçlarının belgelerine ve topluluk deneyimlerine ulaşmak için aşağıdaki sekiz kaynağı kullanabilirsiniz.",
              en: "Use the eight resources below to verify current model tags, licences, and file sizes, and to reach runtime documentation and community experience."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://ollama.com/library",
                external: true,
                label: "Ollama Library",
                text: {
                  tr: "Model etiketlerini, yaklaşık boyutları ve desteklenen yetenekleri listeler; komutlardaki etiketleri buradan doğrulayın.",
                  en: "Lists model tags, approximate sizes, and supported capabilities; verify the tags used in commands here."
                }
              },
              {
                href: "https://huggingface.co/models",
                external: true,
                label: "Hugging Face Models",
                text: {
                  tr: "GGUF, safetensors ve topluluk sürümleri için model kartları, lisanslar ve dosya özetleri.",
                  en: "Model cards, licences, and file checksums for GGUF, safetensors, and community builds."
                }
              },
              {
                href: "https://docs.ollama.com/",
                external: true,
                label: "Ollama Documentation",
                text: {
                  tr: "Kurulum, API, modelfile, bağlam ayarları ve sorun giderme için resmî Ollama belgeleri.",
                  en: "Official Ollama documentation for installation, the API, Modelfiles, context settings, and troubleshooting."
                }
              },
              {
                href: "https://github.com/ggml-org/llama.cpp",
                external: true,
                label: "llama.cpp (GitHub)",
                text: {
                  tr: "GGUF modellerini CPU, GPU ve karma donanımda çalıştıran taşınabilir çıkarım motoru.",
                  en: "The portable inference engine for running GGUF models on CPU, GPU, and mixed hardware."
                }
              },
              {
                href: "https://opensource.org/ai/open-source-ai-definition",
                external: true,
                label: "Open Source AI Definition",
                text: {
                  tr: "Açık kaynak yapay zekânın hangi özgürlükleri ve paylaşılan bileşenleri gerektirdiğini tanımlar.",
                  en: "Defines the freedoms and shared components required for AI systems to count as open source."
                }
              },
              {
                href: "https://www.reddit.com/r/LocalLLaMA/",
                external: true,
                label: "r/LocalLLaMA",
                text: {
                  tr: "Yerel modeller, kuantizasyon ve donanım üzerine aktif topluluk tartışmaları; deneyimler kişiseldir.",
                  en: "An active community for local models, quantization, and hardware; experiences are anecdotal."
                }
              },
              {
                href: "https://github.com/p-e-w/heretic",
                external: true,
                label: "Heretic (GitHub)",
                text: {
                  tr: "Reddetme davranışını otomatikleştirerek azaltan abliterasyon aracı; yöntem ve riskleri kaynak kodunda açıklanır.",
                  en: "An abliteration tool that automates reducing refusal behaviour; the repository explains the method and its risks."
                }
              },
              {
                href: "https://github.com/google-ai-edge/gallery",
                external: true,
                label: "Google AI Edge Gallery (GitHub)",
                text: {
                  tr: "Telefon ve tabletlerde yerel modelleri çalıştırmak için açık kaynaklı Google AI Edge uygulaması.",
                  en: "Google’s open-source AI Edge app for running local models on phones and tablets."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
