window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "run-open-source-ai-locally",
    category: "ai",
    order: 11,
    icon: "cpu",
    tone: "ink",
    published: "2026-12-23",
    updated: "2026-12-23",
    readingTime: 15,
    level: { tr: "Başlangıç", en: "Beginner" },
    title: {
      tr: "Kendi Bilgisayarına Yapay Zeka Kurmak: Açık Kaynak Yerel LLM Rehberi",
      en: "Running Open-Source AI on Your Own Computer: A Local LLM Guide"
    },
    summary: {
      tr: "Bulut aboneliklerine bağımlı kalmadan açık kaynak yapay zeka modellerini kendi donanımınızda çalıştırın: donanım seçiminden Ollama, Jan ve Open WebUI kurulumuna, model seçiminden gizlilik ve güvenliğe kadar adım adım bir rehber.",
      en: "Run open-source AI models on your own hardware without depending on cloud subscriptions: a step-by-step guide from hardware sizing and Ollama, Jan, and Open WebUI setup to model selection, privacy, and security."
    },
    highlights: {
      tr: [
        "Yerel yapay zekanın gizlilik, maliyet ve çevrimdışı çalışma avantajları",
        "RAM ve VRAM'e göre model boyutu seçimi ve kuantizasyonun anlamı",
        "Ollama, llama.cpp, Jan, GPT4All, AnythingLLM ve Open WebUI karşılaştırması",
        "Kendi belgelerinizle çalışma (RAG), güvenlik ve sık görülen hatalar"
      ],
      en: [
        "Privacy, cost, and offline advantages of local AI",
        "Choosing model size by RAM and VRAM, and what quantization means",
        "Ollama, llama.cpp, Jan, GPT4All, AnythingLLM, and Open WebUI compared",
        "Working with your own documents (RAG), security, and common pitfalls"
      ]
    },
    tags: {
      tr: ["Yapay Zeka", "Açık Kaynak", "Yerel LLM", "Ollama", "Gizlilik", "Linux"],
      en: ["AI", "Open Source", "Local LLM", "Ollama", "Privacy", "Linux"]
    },
    sections: [
      {
        id: "why-local",
        icon: "shield-check",
        title: {
          tr: "Neden kendi bilgisayarında yapay zeka? Gizlilik, bağımsızlık ve maliyet",
          en: "Why run AI on your own computer? Privacy, independence, and cost"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "ChatGPT, Gemini veya Claude gibi bulut servisleri güçlüdür; ancak yazdığınız her istem, yüklediğiniz her belge ve ürettiğiniz her yanıt uzak sunucularda işlenir. Yerel yapay zeka ise modelin ağırlıklarını kendi diskinize indirip hesaplamayı kendi işlemcinizde veya ekran kartınızda yapmanız anlamına gelir. Model internet bağlantısı olmadan da çalışır ve verileriniz cihazınızdan çıkmaz.",
              en: "Cloud services such as ChatGPT, Gemini, or Claude are powerful, but every prompt you type, every file you upload, and every response you receive is processed on remote servers. Local AI means downloading the model weights to your own disk and doing the computation on your own processor or graphics card. The model keeps working without an internet connection, and your data never leaves your device."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Hassas belge, kişisel veri veya şirket içi yazışmaları buluta göndermeden işleyebilirsiniz.",
                en: "You can process sensitive documents, personal data, or internal correspondence without sending them to the cloud."
              },
              {
                tr: "Aylık abonelik, kullanım kotası veya API faturası olmadan istediğiniz kadar deneme yapabilirsiniz.",
                en: "You can experiment as much as you like without a monthly subscription, usage quota, or API bill."
              },
              {
                tr: "İnternet kesildiğinde ya da bir hizmet erişime kapandığında araçlarınız çalışmaya devam eder.",
                en: "When the internet drops or a service becomes unavailable, your tools keep working."
              },
              {
                tr: "Modeli, arayüzü ve eklentileri kendi ihtiyacınıza göre seçip değiştirebilirsiniz.",
                en: "You can choose and replace the model, interface, and extensions to suit your own needs."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yerel her zaman daha güçlü demek değildir",
              en: "Local is not automatically more capable"
            },
            text: {
              tr: "8 GB RAM'li bir dizüstünde çalışan 3-8 milyar parametreli bir model, en büyük bulut modellerinin genel bilgi ve karmaşık akıl yürütme düzeyine ulaşamaz. Yerel modelin gücü gizlilik, çevrimdışı çalışma, sınırsız kullanım ve tam denetimdedir. En zor görevler için bulut modelini, hassas ve günlük işler için yerel modeli kullanan hibrit bir düzen çoğu zaman en pratik çözümdür.",
              en: "A 3-8 billion parameter model running on an 8 GB laptop cannot match the general knowledge and complex reasoning of the largest cloud models. The strength of a local model is privacy, offline operation, unlimited use, and full control. A hybrid setup — a cloud model for the hardest tasks and a local model for sensitive, everyday work — is usually the most practical approach."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Yerel model hangi işlerde parlıyor?",
              en: "Where does a local model shine?"
            },
            text: {
              tr: "Uzun bir belgeyi özetlemek, e-posta ve rapor taslağı yazmak, çeviri yapmak, notlardan soru-cevap çıkarmak, kod tamamlama ve kişisel bilgi tabanınızda arama yapmak yerel modellerin rahatça üstesinden geldiği işlerdir. Önce bu görevlerle başlayıp donanımınızın sınırlarını tanıyın.",
              en: "Summarising a long document, drafting emails and reports, translating, answering questions from your notes, completing code, and searching your personal knowledge base are tasks local models handle comfortably. Start with these jobs and learn the limits of your hardware along the way."
            }
          }
        ]
      },
      {
        id: "hardware",
        icon: "cpu",
        title: {
          tr: "Donanım: Hangi model bilgisayarınızda rahat çalışır?",
          en: "Hardware: which model fits your computer?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir dil modelinin çalışırken ağırlıkları belleğe yüklenir; yani modelin boyutu doğrudan RAM ve ekran kartı belleği (VRAM) ihtiyacını belirler. Model adlarındaki 3b, 7b veya 8b ifadeleri milyar parametre sayısını gösterir. 4 bit kuantizasyonlu (örneğin Q4_K_M) bir model kabaca parametre sayısının yarısı kadar gigabayt yer kaplar: 8B bir model yaklaşık 4,5-5 GB, 14B yaklaşık 9 GB, 32B ise 18-20 GB civarındadır. Buna işletim sistemi, bağlam penceresi ve diğer uygulamalar için ek pay eklemek gerekir.",
              en: "When a language model runs, its weights are loaded into memory, so the model size directly determines the RAM and graphics memory (VRAM) you need. The 3b, 7b, or 8b in model names indicate billions of parameters. A 4-bit quantized model (such as Q4_K_M) takes roughly half as many gigabytes as it has billions of parameters: an 8B model is about 4.5-5 GB, a 14B model about 9 GB, and a 32B model around 18-20 GB. Add headroom for the operating system, context window, and other applications."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["RAM / VRAM", "Rahat çalışan model", "Ne beklemeli?"],
              en: ["RAM / VRAM", "Comfortable model size", "What to expect"]
            },
            rows: {
              tr: [
                ["4-6 GB", "1-3B (Q4)", "Hızlı özet ve basit sohbet; karmaşık görevlerde zayıf"],
                ["8 GB", "3-4B rahat, 7-8B sınırda", "Günlük soru-cevap ve kısa metinler; uzun bağlamda yavaşlama"],
                ["16 GB", "7-8B rahat, 14B (Q4) denenebilir", "Kod, çeviri ve belge özeti için tatmin edici denge"],
                ["24-32 GB", "14B rahat, 32B (Q4) sınırda", "Daha iyi akıl yürütme; uzun sohbetlerde daha fazla bellek"],
                ["48 GB ve üzeri", "32B rahat, 70B (Q4) sınırda", "Güçlü yerel model; token hızı donanıma göre değişir"]
              ],
              en: [
                ["4-6 GB", "1-3B (Q4)", "Quick summaries and simple chat; weak on complex tasks"],
                ["8 GB", "3-4B comfortable, 7-8B borderline", "Everyday Q&A and short texts; slower with long context"],
                ["16 GB", "7-8B comfortable, 14B (Q4) worth trying", "A satisfying balance for code, translation, and summaries"],
                ["24-32 GB", "14B comfortable, 32B (Q4) borderline", "Better reasoning; more memory helps in long conversations"],
                ["48 GB and up", "32B comfortable, 70B (Q4) borderline", "A capable local model; token speed depends on the hardware"]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "Bu tablo kaba bir başlangıçtır; asıl sınır ekran kartı belleğidir. GPU'ya sığan model çok daha hızlı yanıt verir. Model VRAM'e tamamen sığmıyorsa Ollama ve llama.cpp katmanların bir kısmını GPU'ya, kalanını RAM'e koyarak yine çalıştırabilir; ancak hız düşer. Apple Silicon Mac'lerde birleşik bellek hem CPU hem GPU tarafından paylaşıldığı için RAM miktarı doğrudan GPU bütçesi gibi davranır.",
              en: "This table is a rough starting point; the real limit is graphics memory. A model that fits in VRAM responds much faster. If the model does not fit entirely in VRAM, Ollama and llama.cpp can offload some layers to the GPU and keep the rest in RAM, but speed drops. On Apple Silicon Macs, unified memory is shared by the CPU and GPU, so the installed RAM acts directly as the GPU budget."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "RAM yetersizse model yüklenmez",
              en: "If RAM is too small, the model will not load"
            },
            text: {
              tr: "8 GB RAM'li bir makinede 14B veya 32B model indirmek zaman kaybıdır; yükleme sırasında sistem donabilir veya süreç bellek yetersizliğinden kapatılabilir. Tarayıcı sekmelerini kapatmak geçici rahatlama sağlar ama kalıcı çözüm daha küçük model veya daha düşük kuantizasyon seçmektir. İlk denemede küçük bir modelle başlayıp yanıt hızına ve kaliteye bakın.",
              en: "Downloading a 14B or 32B model on an 8 GB machine wastes time; the system may freeze during loading or the process may be killed for running out of memory. Closing browser tabs helps temporarily, but the lasting fix is a smaller model or lower quantization. Start with a small model and judge response speed and quality first."
            }
          },
          {
            type: "code",
            label: {
              tr: "Donanımı hızlıca kontrol edin",
              en: "Check your hardware quickly"
            },
            text: "free -h && lscpu | grep -E 'Model name|CPU' && df -h",
            note: {
              tr: "free -h RAM'i, df -h disk alanını gösterir. Model indirmeden önce Ollama'nın model klasörü için yeterli boş alan olduğundan emin olun; varsayılan konum ~/.ollama/models'tir ve du -sh ~/.ollama/models ile boyutunu görebilirsiniz.",
              en: "free -h shows RAM and df -h shows free disk space. Before pulling a model, make sure there is enough room for Ollama's model folder; the default location is ~/.ollama/models and du -sh ~/.ollama/models shows its size."
            }
          },
          {
            type: "code",
            label: {
              tr: "Ekran kartınızı kontrol edin",
              en: "Check your graphics card"
            },
            text: "nvidia-smi",
            note: {
              tr: "NVIDIA kartınız varsa sürücü durumunu ve boş VRAM'i gösterir. AMD kartlar için rocm-smi, Intel entegre GPU'lar için intel_gpu_top deneyebilirsiniz. Çıktı hata veriyorsa sürücü kurulu olmayabilir; yerel model yine CPU üzerinde çalışır ama belirgin şekilde yavaş olur.",
              en: "If you have an NVIDIA card, this shows driver status and free VRAM. Try rocm-smi for AMD cards and intel_gpu_top for integrated Intel GPUs. If the command errors, the driver may not be installed; the model will still run on the CPU, just noticeably slower."
            }
          }
        ]
      },
      {
        id: "open-source-models",
        icon: "package",
        title: {
          tr: "Açık kaynak model, açık ağırlık ve lisanslar",
          en: "Open-source models, open weights, and licences"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yerel yapay zeka ekosisteminin çoğu “açık ağırlıklı” (open-weight) modellerden oluşur: modelin eğitilmiş ağırlıkları indirilebilir ve kendi donanımınızda çalıştırılabilir. Ancak açık ağırlık ile tam anlamıyla açık kaynak aynı şey değildir. Open Source Initiative'ın Open Source AI Definition belgesi; kullanma, inceleme, değiştirme ve paylaşma özgürlüklerinin yanında eğitim verisi ve kodu hakkında da şeffaflık ister. Bazı popüler modeller Apache 2.0 veya MIT gibi izin verici lisanslarla gelirken, bazıları kullanım koşulları, kullanıcı sayısı veya ticari kullanım için ek maddeler içeren topluluk lisanslarıyla yayımlanır.",
              en: "Most of the local AI ecosystem consists of open-weight models: the trained weights can be downloaded and run on your own hardware. Open weights, however, are not the same thing as fully open source. The Open Source Initiative's Open Source AI Definition asks for the freedom to use, study, modify, and share — along with transparency about training data and code. Some popular models ship under permissive licences such as Apache 2.0 or MIT, while others use community licences with extra terms on usage, user counts, or commercial use."
            }
          },
          {
            type: "links",
            title: {
              tr: "Model ve lisans kaynakları",
              en: "Model and licence resources"
            },
            items: [
              {
                href: "https://opensource.org/ai/open-source-ai-definition",
                external: true,
                label: "Open Source AI Definition",
                text: {
                  tr: "OSI'nin açık kaynak yapay zeka tanımı ve özgürlük listesi",
                  en: "The OSI definition of open-source AI and its list of freedoms"
                }
              },
              {
                href: "https://huggingface.co/",
                external: true,
                label: "Hugging Face",
                text: {
                  tr: "Model kartları, lisans bilgileri ve GGUF dosyaları",
                  en: "Model cards, licence details, and GGUF files"
                }
              },
              {
                href: "https://ollama.com/library",
                external: true,
                label: "Ollama Library",
                text: {
                  tr: "Tek komutla indirilebilen modeller ve boyutları",
                  en: "Models you can pull with one command, plus their sizes"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Lisansı okumadan indirmeyin",
              en: "Read the licence before downloading"
            },
            text: {
              tr: "Özellikle ticari kullanım, kurum içi dağıtım ve modelden türetilmiş yeni bir model yayımlama koşulları modele göre değişir. Model kartındaki lisans bağlantısını açıp kullanım amacınızın kapsam içinde olduğundan emin olun. Dosyaları üçüncü taraf dosya paylaşım sitelerinden değil, resmî depodan veya Hugging Face'teki doğrulanmış model kartındaki kaynaktan indirin.",
              en: "Terms for commercial use, internal distribution, and publishing a model derived from it vary from one model to another. Open the licence link on the model card and confirm your intended use is covered. Download files from the official repository or the verified source linked on the Hugging Face model card, not from third-party file-sharing sites."
            }
          },
          {
            type: "p",
            text: {
              tr: "Dosya biçimi de güvenlik ve uyumluluk açısından önemlidir. llama.cpp ve Ollama GGUF biçimini kullanır; bu biçim tek dosyada ağırlıkları ve üst veriyi taşır. Hugging Face'te yaygın olan safetensors biçimi de kod çalıştırmayan güvenli bir kapsayıcıdır. Eski pickle tabanlı .bin dosyaları ise yüklenirken rastgele kod çalıştırabilir; kaynağına güvenmediğiniz pickle dosyalarını model klasörünüze koymayın.",
              en: "File format matters for security and compatibility too. llama.cpp and Ollama use GGUF, which carries weights and metadata in a single file. The safetensors format common on Hugging Face is also a safe container that does not execute code. Old pickle-based .bin files can execute arbitrary code when loaded, so do not put pickle files from untrusted sources into your model folder."
            }
          }
        ]
      },
      {
        id: "tool-selection",
        icon: "layers",
        title: {
          tr: "Araç seçimi: Ollama, llama.cpp, Jan, GPT4All ve Open WebUI",
          en: "Choosing a tool: Ollama, llama.cpp, Jan, GPT4All, and Open WebUI"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki araçların neredeyse tamamı aynı temel motorların (özellikle llama.cpp) üzerine kuruludur; farkları kullanım kolaylığı, arayüz ve hedef kitledir. Yeni başlıyorsanız tek bir çalışma zamanı seçip onunla ilerlemek, aynı modeli üç ayrı aracın klasörüne indirmekten çok daha az disk ve zaman harcatır.",
              en: "Almost all of the tools below build on the same underlying engines (especially llama.cpp); they differ in ease of use, interface, and audience. If you are new, pick one runtime and stick with it — that saves far more disk space and time than downloading the same model into three different app folders."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Rolü", "Kime uygun?", "Not"],
              en: ["Tool", "Role", "Best for", "Note"]
            },
            rows: {
              tr: [
                ["Ollama", "Model indirme, yerel sunucu ve CLI", "Terminalden rahat edenler, API ile entegrasyon isteyenler", "Tek komutla model yönetimi; 11434 portunda REST API"],
                ["llama.cpp", "GGUF çalıştırma motoru", "Performans ve ince ayar isteyen ileri kullanıcılar", "Ollama'nın da temel aldığı motor; derleme gerekir"],
                ["Jan", "Masaüstü sohbet uygulaması", "Grafik arayüzle başlamak isteyenler", "Flatpak ile kolay kurulum; modelleri içeriden indirir"],
                ["GPT4All", "Çevrimdışı sohbet ve belge", "Kurulumsuz hissi veren çevrimdışı asistan", "Python paketi veya masaüstü sürümü; belge ekleyip sorabilirsiniz"],
                ["Open WebUI", "Web tabanlı ChatGPT benzeri arayüz", "Ollama'yı şık ve çok kullanıcılı bir arayüzle kullanmak isteyenler", "Docker veya Python ile kurulur; Ollama'ya bağlanır"],
                ["AnythingLLM", "Belge tabanlı (RAG) çalışma alanı", "PDF ve notlarınızla konuşmak isteyenler", "Docker imajıyla gelir; yerel veya bulut model seçilebilir"]
              ],
              en: [
                ["Ollama", "Model pulls, local server, and CLI", "People comfortable in a terminal and anyone wanting API integration", "One-command model management; REST API on port 11434"],
                ["llama.cpp", "GGUF inference engine", "Advanced users after performance and fine control", "The engine Ollama also builds on; compiling is required"],
                ["Jan", "Desktop chat application", "People who want to start with a graphical UI", "Easy Flatpak install; downloads models from inside the app"],
                ["GPT4All", "Offline chat and documents", "An offline assistant that feels ready out of the box", "Python package or desktop build; add documents and ask questions"],
                ["Open WebUI", "Web-based ChatGPT-style interface", "Anyone wanting a polished, multi-user UI for Ollama", "Installed via Docker or Python; connects to Ollama"],
                ["AnythingLLM", "Document-based (RAG) workspace", "People who want to chat with PDFs and notes", "Ships as a Docker image; local or cloud models can be selected"]
              ]
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS kataloğunda AI araçları",
              en: "AI tools in the PickFOSS catalogue"
            },
            items: [
              {
                href: "app.html?id=ollama",
                label: "Ollama",
                text: {
                  tr: "Yerel model çalıştırma ve yönetme aracı",
                  en: "Run and manage local models"
                }
              },
              {
                href: "app.html?id=llama-cpp",
                label: "llama.cpp",
                text: {
                  tr: "GGUF modelleri için hafif çalıştırma motoru",
                  en: "A lightweight inference engine for GGUF models"
                }
              },
              {
                href: "app.html?id=jan",
                label: "Jan",
                text: {
                  tr: "Çevrimdışı çalışan masaüstü yapay zeka istemcisi",
                  en: "An offline desktop AI client"
                }
              },
              {
                href: "app.html?id=open-webui",
                label: "Open WebUI",
                text: {
                  tr: "Ollama için tarayıcı tabanlı sohbet arayüzü",
                  en: "A browser-based chat interface for Ollama"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Aynı modeli iki kez indirmeyin",
              en: "Do not download the same model twice"
            },
            text: {
              tr: "Ollama modelleri kendi deposunda, Jan kendi klasöründe, GPT4All ise ayrı bir dizinde tutar. Aynı 8B modeli üç uygulamada da indirirseniz diskte 15 GB'a varan gereksiz kopya oluşur. Hangi aracı kullanacağınıza karar verin; birden fazla arayüz kullanmak isterseniz hepsini aynı Ollama sunucusuna bağlayın.",
              en: "Ollama keeps models in its own store, Jan in its own folder, and GPT4All in another directory. Pulling the same 8B model in all three can leave 15 GB of unnecessary copies on disk. Decide which tool you will use; if you want several interfaces, point them all at the same Ollama server."
            }
          }
        ]
      },
      {
        id: "ollama-setup",
        icon: "terminal",
        title: {
          tr: "Adım adım: Linux'ta Ollama ile ilk yerel modelinizi çalıştırın",
          en: "Step by step: run your first local model with Ollama on Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ollama, Linux'ta en hızlı başlangıç yoludur: modeli indirir, arka planda bir servis olarak çalıştırır ve hem komut satırından hem de 11434 portundaki REST API üzerinden kullanmanızı sağlar. Aşağıdaki adımlar Ubuntu, Fedora, Debian, Arch ve Pardus gibi systemd kullanan dağıtımlarda benzer şekilde işler.",
              en: "Ollama is the quickest way to get started on Linux: it downloads models, runs as a background service, and lets you use them from the command line or through the REST API on port 11434. The steps below work much the same on systemd-based distributions such as Ubuntu, Fedora, Debian, Arch, and Pardus."
            }
          },
          {
            type: "code",
            label: {
              tr: "1. Ollama'yı kurun",
              en: "1. Install Ollama"
            },
            text: "curl -fsSL https://ollama.com/install.sh | sh",
            note: {
              tr: "Resmî betik systemd servisini kurar. Betiği doğrudan boruya vermek yerine önce indirip incelemek isterseniz: curl -fsSL https://ollama.com/install.sh -o install.sh komutuyla kaydedip dosyayı bir metin düzenleyiciyle açabilir, ardından sh install.sh ile çalıştırabilirsiniz.",
              en: "The official script installs the systemd service. If you prefer to inspect it before piping it to a shell, save it with curl -fsSL https://ollama.com/install.sh -o install.sh, open the file in a text editor, then run sh install.sh."
            }
          },
          {
            type: "code",
            label: {
              tr: "2. Servisi doğrulayın",
              en: "2. Verify the service"
            },
            text: "ollama --version && systemctl is-active ollama",
            note: {
              tr: "İkinci komut active döndürmelidir. Dönmüyorsa sudo systemctl status ollama ve journalctl -u ollama -n 50 çıktılarına bakın.",
              en: "The second command should return active. If it does not, check sudo systemctl status ollama and journalctl -u ollama -n 50."
            }
          },
          {
            type: "code",
            label: {
              tr: "3. Küçük bir model indirin",
              en: "3. Pull a small model"
            },
            text: "ollama pull llama3.2:3b",
            note: {
              tr: "3b, 3 milyar parametreli küçük sürüm demektir ve 8 GB RAM'li makinelerde rahatça denenir. 16 GB ve üzeri RAM'iniz varsa daha yetenekli bir model için ollama pull qwen2.5:7b komutunu deneyebilirsiniz. İndirme birkaç gigabayt olabilir; bağlantınıza göre sabırlı olun.",
              en: "3b means the small 3-billion-parameter version, which runs comfortably on 8 GB machines. With 16 GB of RAM or more, try ollama pull qwen2.5:7b for a more capable model. The download can be several gigabytes, so give it time on a slower connection."
            }
          },
          {
            type: "code",
            label: {
              tr: "4. Sohbeti başlatın",
              en: "4. Start chatting"
            },
            text: "ollama run llama3.2:3b",
            note: {
              tr: "İlk çalıştırmada model belleğe yüklenir ve birkaç saniye sürebilir. Sohbetten çıkmak için /bye yazın. İndirilen modelleri görmek için ollama list, silmek için ollama rm llama3.2:3b, bellekte yüklü modeli görmek için ollama ps kullanılır.",
              en: "The first run loads the model into memory and may take a few seconds. Type /bye to leave the chat. Use ollama list to see downloaded models, ollama rm llama3.2:3b to remove one, and ollama ps to see which model is loaded in memory."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "ollama list çıktısında indirdiğiniz model görünüyor.",
                en: "The model you pulled appears in the output of ollama list."
              },
              {
                tr: "Basit bir Türkçe soru sorup anlamlı bir yanıt aldınız.",
                en: "You asked a simple question in your own language and got a sensible answer."
              },
              {
                tr: "İnternet bağlantısını kapatıp aynı modeli tekrar çalıştırarak çevrimdışı kullanımı doğruladınız.",
                en: "You turned off the internet and started the same model again to confirm offline use."
              },
              {
                tr: "GPU kullanımını nvidia-smi veya sistem monitöründen gözlemlediniz.",
                en: "You watched GPU usage in nvidia-smi or a system monitor."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Model etiketleri ve boyutları değişir",
              en: "Model tags and sizes change"
            },
            text: {
              tr: "llama3.2, qwen2.5 gibi etiketler güncellenebilir; aynı ad altında farklı bir sürüm veya kuantizasyon gelebilir. İndirmeden önce Ollama Library sayfasındaki güncel açıklamaya ve dosya boyutuna bakın. Emin olmadığınız etiketleri denemek yerine listelenen resmî etiketleri kullanın; sürüm sabitlemek isterseniz etiketi tam yazın (örneğin model:tag biçiminde).",
              en: "Tags such as llama3.2 and qwen2.5 can be updated; the same name may point to a different version or quantization over time. Check the current description and file size on the Ollama Library page before pulling. Use the listed official tags rather than guessing, and pin a version by writing the full tag (model:tag) when you need stability."
            }
          }
        ]
      },
      {
        id: "graphical-ui",
        icon: "monitor",
        title: {
          tr: "Terminalden çıkın: Jan, GPT4All ve Open WebUI ile sohbet arayüzü",
          en: "Beyond the terminal: chat interfaces with Jan, GPT4All, and Open WebUI"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Komut satırı hızlı ve güçlüdür ama günlük kullanımda herkes kod yazmak istemez. Masaüstü uygulamaları model indirmeyi, sohbet geçmişini ve ayarları tek pencerede toplar. Aşağıdaki seçeneklerden donanımınıza ve alışkanlığınıza uygun olanı seçin; hepsi yerel çalışır.",
              en: "The command line is fast and powerful, but not everyone wants to type commands every day. Desktop applications bring model downloads, chat history, and settings into one window. Pick whichever option below suits your hardware and habits; they all run locally."
            }
          },
          {
            type: "code",
            label: "Jan (Flatpak)",
            text: "flatpak install flathub ai.jan.Jan",
            note: {
              tr: "Flatpak kurulumundan sonra uygulamayı menüden veya jan komutuyla açın. Modeli Jan'ın kendi arayüzünden indirebilir ya da mevcut Ollama sunucunuza bağlanabilirsiniz. İlk açılışta Jan sizden bir model seçmenizi ister.",
              en: "After the Flatpak install, open the app from the menu or by running jan. Pull models from inside Jan or connect to your existing Ollama server. On first launch, Jan asks you to choose a model."
            }
          },
          {
            type: "code",
            label: "GPT4All (pip)",
            text: "pip install gpt4all",
            note: {
              tr: "Python paketi geliştirme ve komut satırı için uygundur. Günlük sohbet için GPT4All'un masaüstü sürümünü resmî sitesinden indirmek daha rahattır; içinde model yöneticisi ve belge ekleme özelliği hazır gelir. Sistem Python'unda pip kullanmak yerine sanal ortam oluşturmayı tercih edin.",
              en: "The Python package suits development and command-line use. For everyday chat, the GPT4All desktop app from the official site is easier — it includes a model manager and document upload out of the box. Prefer a virtual environment over installing into the system Python."
            }
          },
          {
            type: "code",
            label: "Open WebUI (Docker)",
            text: "docker run -d -p 127.0.0.1:3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main",
            note: {
              tr: "Konteyner açıldıktan sonra tarayıcıda http://localhost:3000 adresine gidin. Open WebUI aynı makinede çalışan Ollama'ya 11434 portundan bağlanır; ilk açılışta yönetici hesabı oluşturursunuz. Port eşlemesinde 127.0.0.1 yazmak arayüzü yalnızca kendi bilgisayarınıza açar.",
              en: "Once the container is up, open http://localhost:3000 in your browser. Open WebUI connects to Ollama on the same machine through port 11434; you create an admin account on first launch. Binding the port to 127.0.0.1 exposes the interface only to your own computer."
            }
          },
          {
            type: "code",
            label: {
              tr: "Open WebUI (Python 3.11+)",
              en: "Open WebUI (Python 3.11+)"
            },
            text: "python3 -m venv ~/.venvs/open-webui && source ~/.venvs/open-webui/bin/activate && pip install open-webui && open-webui serve",
            note: {
              tr: "Docker kurmak istemiyorsanız izole bir Python sanal ortamında deneyebilirsiniz; Python 3.11 veya üzeri gerekir. Kurulumdan sonra tarayıcıda http://localhost:8080 adresini açın.",
              en: "If you would rather not install Docker, try it in an isolated Python virtual environment; Python 3.11 or newer is required. After installation, open http://localhost:8080 in your browser."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Web arayüzünü güvenlik duvarı olmadan internete açmayın",
              en: "Do not expose the web UI to the internet without a firewall"
            },
            text: {
              tr: "Open WebUI ve Ollama varsayılan olarak yerel makineyi dinler. Bir profili veya sunucuyu dış dünyaya açmak isterseniz kimlik doğrulama, HTTPS ve güvenlik duvarı kurallarını birlikte yapılandırın. Aksi hâlde ağınızdaki herkes modellerinizi ve sohbet geçmişinizi kullanabilir. Ev kullanımında yalnızca localhost veya 127.0.0.1 adreslerini kullanın.",
              en: "Open WebUI and Ollama listen on the local machine by default. If you want to expose an instance to other devices, configure authentication, HTTPS, and firewall rules together. Otherwise anyone on your network can use your models and read chat history. For home use, stick to localhost or 127.0.0.1 addresses."
            }
          }
        ]
      },
      {
        id: "model-selection",
        icon: "sparkles",
        title: {
          tr: "Model seçimi ve kuantizasyon: küçük ama işe yarar modeller",
          en: "Model selection and quantization: small but useful models"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kuantizasyon, model ağırlıklarının daha az bit kullanılarak saklanması demektir. Q4_K_M gibi 4 bit bir kuantizasyon, aynı modelin tam hassasiyetli sürümüne göre bellegi ciddi biçimde azaltır; karşılığında kalitede küçük bir düşüş olur. Günlük kullanım için bu takas neredeyse her zaman mantıklıdır. Model seçerken yalnızca parametre sayısına bakmayın; modelin Türkçe desteği, eğitildiği alan ve lisansı da en az boyutu kadar önemlidir.",
              en: "Quantization means storing model weights with fewer bits. A 4-bit quantization such as Q4_K_M cuts memory use dramatically compared with the full-precision version of the same model, at the cost of a small quality drop. For everyday use that trade-off is almost always worth it. When choosing a model, do not look only at parameter count; Turkish support, the domain it was trained for, and its licence matter just as much as size."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["İhtiyaç", "Düşünülebilecek model aileleri", "İpucu"],
              en: ["Need", "Model families to consider", "Tip"]
            },
            rows: {
              tr: [
                ["Günlük sohbet ve taslak", "Llama 3.2 3B, Qwen2.5 3B-7B, Gemma 3 4B", "8 GB RAM'de 3-4B ile başlayın; Türkçe kaliteyi kendi cümlelerinizle deneyin."],
                ["Kod yazma ve açıklama", "Qwen2.5-Coder, DeepSeek-Coder, CodeLlama", "Kod modelleri bağlam penceresine duyarlıdır; 16 GB RAM avantaj sağlar."],
                ["Adım adım akıl yürütme", "DeepSeek-R1 damıtılmış sürümler, Qwen2.5", "Düşünen modeller yanıt vermeden önce uzun metin üretir; sabırlı olun."],
                ["Görsel anlama", "Llama 3.2 Vision, Gemma 3", "Ekran görüntüsü veya fotoğraf için GPU belleği daha önemlidir."]
              ],
              en: [
                ["Everyday chat and drafts", "Llama 3.2 3B, Qwen2.5 3B-7B, Gemma 3 4B", "Start with 3-4B on 8 GB RAM; test Turkish quality with your own sentences."],
                ["Writing and explaining code", "Qwen2.5-Coder, DeepSeek-Coder, CodeLlama", "Code models are sensitive to context size; 16 GB of RAM helps."],
                ["Step-by-step reasoning", "DeepSeek-R1 distilled variants, Qwen2.5", "Reasoning models generate long text before answering; be patient."],
                ["Vision and images", "Llama 3.2 Vision, Gemma 3", "For screenshots and photos, GPU memory matters even more."]
              ]
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Türkçe kaliteyi kendi testinizle ölçün",
              en: "Measure Turkish quality with your own test"
            },
            text: {
              tr: "Aynı üç istemi iki farklı modelde deneyin: kısa bir paragrafı özetleme, resmî bir e-posta taslağı ve bir paragraf çeviri. Yanıtların doğruluğuna, dilbilgisine ve uydurma bilgiye düşüp düşmediğine bakın. Genel amaçlı benchmark puanları Türkçe nüansları ve sizin alanınızı göstermez; indirme boyutu küçük olan model çoğu zaman günlük iş için yeterince iyidir.",
              en: "Try the same three prompts on two different models: summarise a short paragraph, draft a formal email, and translate a paragraph. Look at accuracy, grammar, and whether the model invents facts. General benchmark scores do not reflect Turkish nuance or your domain; a smaller download is often good enough for daily work."
            }
          },
          {
            type: "p",
            text: {
              tr: "Bağlam penceresi de model seçiminin parçasıdır. 8K, 32K veya 128K token gibi değerler modelin aynı anda ne kadar metni görebileceğini belirtir; pencere büyüdükçe bellek kullanımı da artar. Uzun belgelerle çalışıyorsanız modelin desteklediği bağlamın yanında donanımınızın bu bağlamı kaldırıp kaldıramayacağını da kontrol edin. Gerekmiyorsa varsayılan bağlam boyutunu yükseltmek için acele etmeyin.",
              en: "The context window is part of model selection too. Values such as 8K, 32K, or 128K tokens describe how much text the model can see at once; a larger window uses more memory. If you work with long documents, check not only the context the model supports but whether your hardware can hold it. Do not rush to raise the default context size unless you actually need it."
            }
          }
        ]
      },
      {
        id: "your-own-documents",
        icon: "database",
        title: {
          tr: "Kendi belgelerinizle konuşma: RAG ve yerel bilgi tabanı",
          en: "Chat with your own documents: RAG and a local knowledge base"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir dil modeli yalnızca eğitildiği veriyi bilir; şirket içi prosedürlerinizi, ders notlarınızı veya kişisel PDF'lerinizi kendiliğinden tanımaz. RAG (Retrieval-Augmented Generation, getirmeyle desteklenen üretim) bu boşluğu kapatır: belgeleriniz parçalara ayrılır, vektör temsillerine (embedding) dönüştürülür ve sorunuza en yakın parçalar modelin bağlamına eklenir. Tüm bu adımlar kendi bilgisayarınızda yapıldığında belgeleriniz buluta hiç çıkmaz.",
              en: "A language model only knows what it was trained on; it does not automatically know your internal procedures, lecture notes, or personal PDFs. RAG (Retrieval-Augmented Generation) closes that gap: your documents are split into chunks, converted into vector representations (embeddings), and the chunks closest to your question are added to the model's context. When every step runs on your own computer, your documents never touch the cloud."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Belgelerinizi sade bir klasörde toplayın; taranmış PDF'lerde metin katmanı olduğundan emin olun, yoksa önce OCR uygulayın.",
                en: "Gather your documents in a simple folder; make sure scanned PDFs have a text layer, or run OCR first."
              },
              {
                tr: "AnythingLLM veya Open WebUI içinde bir çalışma alanı oluşturup yerel Ollama modelinizi seçin.",
                en: "Create a workspace in AnythingLLM or Open WebUI and select your local Ollama model."
              },
              {
                tr: "Belgeleri yükleyin, parçalama ve embedding ayarlarını seçin; gizlilik için embedding modelini de yerelde çalıştırın.",
                en: "Upload the documents and choose chunking and embedding settings; for privacy, run the embedding model locally too."
              },
              {
                tr: "Modelden yalnızca verilen belgelere dayanarak yanıt vermesini isteyin ve yanıtlardaki kaynak parçaları kontrol edin.",
                en: "Ask the model to answer only from the supplied documents, and check the source chunks cited in its answers."
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Belge tabanlı çalışma araçları",
              en: "Document-based tools"
            },
            items: [
              {
                href: "app.html?id=anythingllm",
                label: "AnythingLLM",
                text: {
                  tr: "PDF ve notlarınızı çalışma alanına dönüştürür",
                  en: "Turns PDFs and notes into a searchable workspace"
                }
              },
              {
                href: "app.html?id=open-webui",
                label: "Open WebUI",
                text: {
                  tr: "Sohbet arayüzünde belge yükleme ve RAG desteği sunar",
                  en: "Document upload and RAG support inside the chat interface"
                }
              },
              {
                href: "app.html?id=gpt4all",
                label: "GPT4All",
                text: {
                  tr: "Çevrimdışı belge soru-cevabı için hafif bir seçenek",
                  en: "A lightweight option for offline document Q&A"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "RAG yanıtları da hata yapabilir",
              en: "RAG answers can still be wrong"
            },
            text: {
              tr: "Bir model belge bulduğunda bile yanlış yorumlayabilir veya eksik cümleleri tamamlayabilir. Sistem isteminde “Yalnızca verilen bağlamı kullan; bilmiyorsan bilmiyorum de” talimatı verin ve yanıtlardaki kaynak parçaları mutlaka okuyun. Hukuki, tıbbi veya finansal kararlar için çıktıyı tek başına yeterli saymayın. Ayrıca embedding için bulut servisi seçtiğinizde belge parçalarının dışarı gideceğini unutmayın.",
              en: "Even when a model finds the right document, it can misread it or fill gaps. Add a system instruction such as “Use only the provided context; if you do not know, say so,” and always read the cited source chunks. Do not treat the output as sufficient on its own for legal, medical, or financial decisions. Also remember that choosing a cloud embedding service sends your document chunks off the machine."
            }
          }
        ]
      },
      {
        id: "other-workflows",
        icon: "image",
        title: {
          tr: "Sadece sohbet değil: ses, görüntü ve kod üretimi",
          en: "More than chat: audio, images, and code generation"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yerel yapay zeka yalnızca metin sohbetiyle sınırlı değildir. Whisper ile toplantı kayıtlarını veya ses notlarını kendi makinenizde metne çevirebilir, ComfyUI veya InvokeAI gibi arayüzlerle Stable Diffusion modellerini yerelde çalıştırabilirsiniz. Görüntü üretimi metin modellerine göre çok daha fazla VRAM ister; 8 GB VRAM rahat bir başlangıçtır, CPU üzerinde ise saniyeler yerine dakikalar sürer.",
              en: "Local AI is not limited to text chat. Whisper can transcribe meeting recordings or voice notes on your own machine, and interfaces such as ComfyUI or InvokeAI can run Stable Diffusion models locally. Image generation needs much more VRAM than text models; 8 GB of VRAM is a comfortable start, while CPU-only generation takes minutes rather than seconds."
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS'ta ilgili uygulamalar",
              en: "Related apps on PickFOSS"
            },
            items: [
              {
                href: "app.html?id=whisper",
                label: "Whisper",
                text: {
                  tr: "Konuşmaları yerel olarak metne dönüştürür",
                  en: "Transcribes speech to text locally"
                }
              },
              {
                href: "app.html?id=comfyui",
                label: "ComfyUI",
                text: {
                  tr: "Düğüm tabanlı yerel görsel üretim arayüzü",
                  en: "A node-based interface for local image generation"
                }
              },
              {
                href: "app.html?id=invokeai",
                label: "InvokeAI",
                text: {
                  tr: "Stable Diffusion için düzenlenebilir çalışma alanı",
                  en: "An editable workspace for Stable Diffusion"
                }
              },
              {
                href: "category.html?k=ai",
                label: {
                  tr: "Yapay Zeka kategorisi",
                  en: "AI category"
                },
                text: {
                  tr: "Yerel çalışma zamanları, sohbet arayüzleri ve üretim araçları",
                  en: "Local runtimes, chat interfaces, and generation tools"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Kod düzenleyicinizi yerel modele bağlayın",
              en: "Connect your code editor to a local model"
            },
            text: {
              tr: "Kod tamamlama ve açıklama için Ollama'nın 11434 portundaki API'sine bağlanabilen eklentiler kullanabilirsiniz. Bu düzen, kaynak kodunuzun bir bulut kod asistanına gönderilmesini istemediğiniz projelerde özellikle değerlidir. Küçük modeller karmaşık refaktörlerde zorlanabilir; görevi küçük parçalara bölmek ve yeterli bağlam vermek sonucu belirgin şekilde iyileştirir.",
              en: "For code completion and explanation, you can use editor extensions that talk to Ollama's API on port 11434. This is especially valuable on projects where you do not want source code sent to a cloud coding assistant. Small models struggle with large refactors; splitting the task into small pieces and providing enough context improves results noticeably."
            }
          }
        ]
      },
      {
        id: "security",
        icon: "lock",
        title: {
          tr: "Güvenlik ve gizlilik: yerel olmak tek başına yeterli değil",
          en: "Security and privacy: local alone is not enough"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Verilerinizin cihazda kalması güçlü bir gizlilik avantajıdır, ancak yanlış yapılandırılmış bir yerel servis ağınızdaki diğer cihazlara açılabilir. Aynı şekilde güvenilmeyen bir kaynaktan indirilen model dosyası veya üçüncü taraf eklentisi yeni bir risk yüzeyi oluşturur. Aşağıdaki kontroller kısa sürede yapılır ve olası sorunların çoğunu baştan engeller.",
              en: "Keeping your data on the device is a strong privacy advantage, but a misconfigured local service can be exposed to other devices on your network. Likewise, a model file or third-party extension from an untrusted source creates a new risk surface. The checks below take little time and prevent most problems up front."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Modelleri yalnızca resmî kütüphaneden veya model kartındaki güvenilir depodan indirdiniz.",
                en: "You download models only from the official library or the trusted repository linked on the model card."
              },
              {
                tr: "Ollama ve Open WebUI yalnızca 127.0.0.1 veya localhost üzerinde dinliyor; güvenlik duvarı dış erişimi engelliyor.",
                en: "Ollama and Open WebUI listen only on 127.0.0.1 or localhost, and the firewall blocks outside access."
              },
              {
                tr: "İnterneti kapatıp modelin çevrimdışı çalıştığını doğruladınız.",
                en: "You turned off the internet and confirmed the model works offline."
              },
              {
                tr: "Disk şifreleme (örneğin LUKS) açık ve sohbet/model verileriniz için yedekleme planınız var.",
                en: "Disk encryption (for example LUKS) is enabled and you have a backup plan for chat and model data."
              },
              {
                tr: "Kurumsal kullanımda KVKK ve veri sınıflandırma politikasına göre hangi belgelerin işleneceği tanımlandı.",
                en: "For organisational use, you defined which documents may be processed under data-protection policy and data classification rules."
              },
              {
                tr: "Kullandığınız modellerin lisanslarını ticari kullanım ve dağıtım açısından kontrol ettiniz.",
                en: "You checked the licences of the models you use for commercial use and distribution."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Servisin hangi adresi dinlediğini kontrol edin",
              en: "Check which address the service listens on"
            },
            text: "ss -ltnp | grep 11434",
            note: {
              tr: "Yalnızca 127.0.0.1:11434 görüyorsanız servis dışarıya kapalıdır. 0.0.0.0:11434 veya *:11434 görüyorsanız ağınızdaki diğer cihazlar da modelinize erişebilir; bunu bilerek yapın ve gerekmiyorsa kapatın.",
              en: "If you only see 127.0.0.1:11434, the service is closed to the outside. If you see 0.0.0.0:11434 or *:11434, other devices on your network can reach your model; keep that only if you intend it, and close it otherwise."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "API'yi güvenlik duvarı olmadan açmayın",
              en: "Do not expose the API without a firewall"
            },
            text: {
              tr: "Docker çalıştırırken -p 3000:8080 yazmak portu tüm ağ arayüzlerine açar; -p 127.0.0.1:3000:8080 yazmak ise yalnızca yerel bilgisayara bağlar. Uzaktan erişim gerekiyorsa araya kimlik doğrulama, HTTPS ve erişim kuralları koyan bir ters vekil sunucu yerleştirin. Sohbet geçmişi ve yüklenen belgeler de kişisel veri içerebileceği için bu klasörlerin yedeklerini şifreli tutun.",
              en: "With Docker, -p 3000:8080 publishes the port on every network interface, while -p 127.0.0.1:3000:8080 binds it to the local machine only. If you need remote access, put a reverse proxy in front that enforces authentication, HTTPS, and access rules. Chat history and uploaded documents can contain personal data too, so keep backups of those folders encrypted."
            }
          }
        ]
      },
      {
        id: "troubleshooting",
        icon: "alert-circle",
        title: {
          tr: "Sık karşılaşılan hatalar ve çözümleri",
          en: "Common problems and fixes"
        },
        blocks: [
          {
            type: "table",
            headers: {
              tr: ["Belirti", "Olası neden", "Çözüm"],
              en: ["Symptom", "Likely cause", "Fix"]
            },
            rows: {
              tr: [
                ["Model yükleniyor deyip hata veriyor", "RAM/VRAM yetersiz veya disk dolu", "Daha küçük ya da daha düşük kuantizasyonlu model deneyin; df -h ve free -h çıktılarına bakın."],
                ["Yanıtlar çok yavaş", "Model CPU'da çalışıyor, GPU kullanılmıyor", "nvidia-smi veya rocm-smi ile sürücüyü doğrulayın; modeli VRAM'e sığacak boyuta düşürün."],
                ["ollama: command not found", "Kurulum tamamlanmamış veya PATH güncel değil", "Terminali yeniden açın; servis durumunu ve kurulum betiğinin çıktısını kontrol edin."],
                ["Open WebUI Ollama'ya bağlanamıyor", "Yanlış adres veya servis kapalı", "Adres olarak http://localhost:11434 deneyin; Docker içinden host.docker.internal:11434 kullanın."],
                ["Cevap uyduruyor veya yanlış", "Model küçük ya da bağlam yetersiz", "Daha büyük model, daha net istem ve RAG deneyin; kritik bilgiyi kaynaktan doğrulayın."],
                ["İlk cevap çok uzun sürüyor", "Model belleğe yükleniyor", "İlk istek modeli yükler, sonrakiler hızlanır; ollama ps ile bellekteki modeli görün."]
              ],
              en: [
                ["Model starts loading and then errors", "Not enough RAM/VRAM or the disk is full", "Try a smaller or lower-quantization model; check df -h and free -h."],
                ["Responses are very slow", "The model is running on the CPU; no GPU is used", "Verify the driver with nvidia-smi or rocm-smi; drop to a model that fits in VRAM."],
                ["ollama: command not found", "Install did not finish or PATH is stale", "Reopen the terminal; check service status and the install script output."],
                ["Open WebUI cannot reach Ollama", "Wrong address or the service is down", "Try http://localhost:11434 as the address; from inside Docker use host.docker.internal:11434."],
                ["The answer is made up or wrong", "The model is small or lacks context", "Try a larger model, a clearer prompt, and RAG; verify critical facts at the source."],
                ["The first answer takes very long", "The model is loading into memory", "The first request loads it and later ones speed up; use ollama ps to see the loaded model."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Servis günlüğünü inceleyin",
              en: "Inspect the service log"
            },
            text: "journalctl -u ollama -n 100 --no-pager",
            note: {
              tr: "Hata mesajları çoğunlukla yetersiz bellek, eksik sürücü veya izin sorununu doğrudan söyler. Günlükte “out of memory” görüyorsanız model boyutunu düşürün; “CUDA” ile ilgili hata varsa sürücü ve çalışma zamanı sürümlerini kontrol edin.",
              en: "Error messages usually name the problem directly: insufficient memory, a missing driver, or a permission issue. If the log says “out of memory,” reduce the model size; if it mentions CUDA, check driver and runtime versions."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Sorunu daraltmak için tek değişkeni değiştirin",
              en: "Change one variable at a time"
            },
            text: {
              tr: "Çalışan bir kurulumda modeli, arayüzü ve ayarları aynı anda değiştirmek sorunun kaynağını bulmayı zorlaştırır. Önce terminalden ollama run ile modelin kendisini test edin; orada sorun yoksa arayüzün adres ve port ayarlarına, ardından GPU ayarlarına bakın. Hangi adımda bozulduğunu bilmek yarım saatlik deneme yanılmayı beş dakikaya indirir.",
              en: "Changing the model, interface, and settings all at once on a working setup makes the cause hard to find. First test the model itself from the terminal with ollama run; if that works, check the interface's address and port settings, then GPU settings. Knowing which step broke turns half an hour of trial and error into five minutes."
            }
          }
        ]
      },
      {
        id: "checklist",
        icon: "list",
        title: {
          tr: "Kurulum sonrası kontrol listesi ve ileri adımlar",
          en: "Post-setup checklist and next steps"
        },
        blocks: [
          {
            type: "checklist",
            items: [
              {
                tr: "En az bir model indirildi ve terminalden çalıştırıldı.",
                en: "At least one model is downloaded and has been run from the terminal."
              },
              {
                tr: "Grafik arayüz (Jan, GPT4All veya Open WebUI) aynı modele bağlandı.",
                en: "A graphical interface (Jan, GPT4All, or Open WebUI) is connected to the same model."
              },
              {
                tr: "İnternet kapalıyken sohbet testi yapıldı.",
                en: "A chat test was completed with the internet turned off."
              },
              {
                tr: "Model boyutu RAM/VRAM bütçesine uygun ve sistem donmuyor.",
                en: "The model size fits the RAM/VRAM budget and the system does not freeze."
              },
              {
                tr: "Hassas belgeler için RAG aracı yerel embedding modeliyle denendi.",
                en: "The RAG tool was tested on sensitive documents with a local embedding model."
              },
              {
                tr: "Servis adresleri, lisanslar ve yedekleme düzeni gözden geçirildi.",
                en: "Service addresses, licences, and the backup routine have been reviewed."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Bu noktadan sonra ilerlemek isterseniz iki yol var. Birincisi araçları birbirine bağlamak: Ollama'nın 11434 portundaki API'si sayesinde kendi betiklerinizden, not uygulamanızdan veya kod düzenleyicinizden aynı yerel modele istek gönderebilirsiniz. İkincisi modeli kendi verinizle özelleştirmek: LoRA veya tam ince ayar (fine-tuning) daha fazla GPU belleği ve teknik bilgi ister; çoğu kullanıcı için iyi bir istem ve RAG, ince ayardan önce denenmesi gereken adımlardır.",
              en: "To go further from here you have two paths. First, connect your tools: Ollama's API on port 11434 lets your own scripts, note-taking app, or code editor send requests to the same local model. Second, customise the model with your own data: LoRA or full fine-tuning demands more GPU memory and technical skill; for most users, a good prompt and RAG are the steps to try before fine-tuning."
            }
          },
          {
            type: "cta",
            title: {
              tr: "Bir sonraki adım: araç setinizi genişletin",
              en: "Next step: expand your toolkit"
            },
            text: {
              tr: "Yerel yapay zeka araçlarının tamamını Yapay Zeka kategorisinden bulabilir, başka bir uygulamanın Linux'ta olup olmadığını Uygulama Ara sayfasında sorgulayabilirsiniz.",
              en: "Browse all local AI tools in the AI category, or check whether another application is available on Linux from the Find an App page."
            },
            actions: [
              {
                label: {
                  tr: "Yapay Zeka kategorisi",
                  en: "AI category"
                },
                href: "category.html?k=ai",
                kind: "primary",
                icon: "sparkles"
              },
              {
                label: {
                  tr: "Uygulama Ara",
                  en: "Find an App"
                },
                href: "app-search.html",
                kind: "secondary",
                icon: "search"
              }
            ]
          }
        ]
      },
      {
        id: "video-resources",
        icon: "clapperboard",
        title: {
          tr: "Videolu kaynaklar ve resmî belgeler",
          en: "Video sources and official documentation"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve Ollama ile yerel model çalıştırmayı 15 dakikada anlatır; ikinci video Türkçe olarak Ollama, DeepSeek ve AnythingLLM ile kendi bilgisayarınızda yapay zeka kurulumunu gösterir.",
              en: "If you want to follow the written steps visually, use the two videos below. The first is in English and teaches running local models with Ollama in 15 minutes; the second is in Turkish and shows setting up AI on your own computer with Ollama, DeepSeek, and AnythingLLM."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "UtSSMs6ObqY",
                url: "https://www.youtube.com/watch?v=UtSSMs6ObqY",
                title: {
                  tr: "Learn Ollama in 15 Minutes - Run LLM Models Locally for FREE",
                  en: "Learn Ollama in 15 Minutes - Run LLM Models Locally for FREE"
                },
                source: {
                  tr: "Tech With Tim (İngilizce)",
                  en: "Tech With Tim (English)"
                },
                description: {
                  tr: "Ollama kurulumu, model indirme, terminalden sohbet ve REST API'ye kısa bir giriş.",
                  en: "A short introduction to installing Ollama, pulling models, chatting from the terminal, and the REST API."
                }
              },
              {
                id: "-MSwiPRPvkE",
                url: "https://www.youtube.com/watch?v=-MSwiPRPvkE",
                title: {
                  tr: "Kendi bilgisayarınızda yapay zeka kurun: Ollama + DeepSeek + Anything LLM",
                  en: "Kendi bilgisayarınızda yapay zeka kurun: Ollama + DeepSeek + Anything LLM"
                },
                source: {
                  tr: "Mücteba Dikmen (Türkçe)",
                  en: "Mücteba Dikmen (Turkish)"
                },
                description: {
                  tr: "Ollama ile DeepSeek modellerini indirme, AnythingLLM ile belgelerinizle konuşma ve yerel kurulum adımları.",
                  en: "Pulling DeepSeek models with Ollama and chatting with your documents using AnythingLLM, step by step."
                }
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Resmî belgeler ve topluluk kaynakları",
              en: "Official docs and community resources"
            },
            items: [
              {
                href: "https://docs.ollama.com/",
                external: true,
                label: "Ollama Docs",
                text: {
                  tr: "Kurulum, komutlar, API ve model seçenekleri",
                  en: "Installation, commands, API, and model options"
                }
              },
              {
                href: "https://github.com/ggml-org/llama.cpp",
                external: true,
                label: "llama.cpp",
                text: {
                  tr: "Kaynak kod, derleme notları ve GGUF araçları",
                  en: "Source code, build notes, and GGUF tooling"
                }
              },
              {
                href: "https://docs.openwebui.com/",
                external: true,
                label: "Open WebUI Docs",
                text: {
                  tr: "Docker, yapılandırma ve Ollama bağlantısı",
                  en: "Docker, configuration, and connecting Ollama"
                }
              },
              {
                href: "https://jan.ai/docs/",
                external: true,
                label: "Jan Docs",
                text: {
                  tr: "Masaüstü istemci kurulumu ve model ayarları",
                  en: "Desktop client setup and model settings"
                }
              },
              {
                href: "https://opensource.org/ai/open-source-ai-definition",
                external: true,
                label: "Open Source AI Definition",
                text: {
                  tr: "Açık kaynak yapay zekanın ölçütleri",
                  en: "The criteria for open-source AI"
                }
              },
              {
                href: "https://huggingface.co/",
                external: true,
                label: "Hugging Face",
                text: {
                  tr: "Model kartları, lisanslar ve topluluk dosyaları",
                  en: "Model cards, licences, and community files"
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
              tr: "Yerel LLM kurulumunu adım adım görmek için iki ek video: ilki İngilizce olarak Ollama ile ücretsiz yerel yapay zeka kullanımını, ikincisi Türkçe olarak Ollama kurulumunu ve RAM gereksinimlerini anlatıyor.",
              en: "Two extras for seeing local LLM setup step by step: the first demonstrates using free local AI with Ollama in English, the second explains installing Ollama and RAM requirements in Turkish."
            },
            items: [
              {
                id: "btMoPRHz8eM",
                url: "https://www.youtube.com/watch?v=btMoPRHz8eM",
                title: {
                  tr: "How to Use Ollama (Free Local AI)",
                  en: "How to Use Ollama (Free Local AI)"
                },
                source: {
                  tr: "Kevin Stratvert (İngilizce)",
                  en: "Kevin Stratvert (English)"
                },
                description: {
                  tr: "Ollama'yı kurup model indirme, sohbet ve temel kullanım adımlarını gösteren uygulamalı bir rehber.",
                  en: "A hands-on guide that installs Ollama and demonstrates downloading models, chatting, and basic usage."
                }
              },
              {
                id: "PCL1GxmA8pM",
                url: "https://www.youtube.com/watch?v=PCL1GxmA8pM",
                title: {
                  tr: "Ollama Nasıl Kurulur? | Yapay Zeka Modelleri, RAM Gereksinimleri ve Türkçe Rehber",
                  en: "How to Install Ollama? | AI Models, RAM Requirements, and Turkish Guide"
                },
                source: {
                  tr: "Ayberk Sedefoğlu (Türkçe)",
                  en: "Ayberk Sedefoğlu (Turkish)"
                },
                description: {
                  tr: "Ollama kurulumu, model seçenekleri ve yerel çalıştırma için RAM gereksinimleri.",
                  en: "Ollama installation, model options, and RAM requirements for running locally."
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
          tr: "Ek kaynaklar ve güvenilir kaynaklar",
          en: "Extra resources and trusted sources"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yerel yapay zeka araçlarının resmî belgelerine, model kaynaklarına ve topluluk tartışmalarına aşağıdaki bağlantılardan ulaşabilirsiniz.",
              en: "Use the links below for official documentation of local AI tools, model sources, and community discussions."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://github.com/ollama/ollama",
                external: true,
                label: "Ollama (GitHub)",
                text: {
                  tr: "Ollama kaynak kodu, kurulum notları ve sürüm notları",
                  en: "Ollama source code, installation notes, and release notes"
                }
              },
              {
                href: "https://ollama.com/library",
                external: true,
                label: "Ollama Model Library",
                text: {
                  tr: "İndirilebilir açık ağırlıklı modeller ve boyutları",
                  en: "Downloadable open-weight models and their sizes"
                }
              },
              {
                href: "https://github.com/ggml-org/llama.cpp",
                external: true,
                label: "llama.cpp (GitHub)",
                text: {
                  tr: "Yerel LLM çalıştırmanın temelini oluşturan açık kaynak motor",
                  en: "The open-source engine behind many local LLM runtimes"
                }
              },
              {
                href: "https://huggingface.co/",
                external: true,
                label: "Hugging Face",
                text: {
                  tr: "Açık modeller, veri kümeleri ve model kartları",
                  en: "Open models, datasets, and model cards"
                }
              },
              {
                href: "https://jan.ai/",
                external: true,
                label: "Jan",
                text: {
                  tr: "Çevrimdışı çalışabilen açık kaynak masaüstü yapay zeka istemcisi",
                  en: "Open-source desktop AI client that works offline"
                }
              },
              {
                href: "https://docs.openwebui.com/",
                external: true,
                label: "Open WebUI belgeleri",
                text: {
                  tr: "Kendi sunucunuzda çalışan sohbet arayüzü kurulumu ve yapılandırması",
                  en: "Installing and configuring the self-hosted chat interface"
                }
              },
              {
                href: "https://www.nomic.ai/gpt4all",
                external: true,
                label: "GPT4All",
                text: {
                  tr: "Yerel belgelerle çalışabilen açık kaynak masaüstü asistanı",
                  en: "Open-source desktop assistant that works with local documents"
                }
              },
              {
                href: "https://www.reddit.com/r/LocalLLaMA/",
                external: true,
                label: "r/LocalLLaMA",
                text: {
                  tr: "Yerel modeller, donanım ve kurulum tartışmaları için topluluk",
                  en: "Community for local models, hardware, and setup discussions"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
