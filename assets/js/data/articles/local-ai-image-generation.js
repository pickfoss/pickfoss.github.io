window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "local-ai-image-generation",
    "order": 13,
    "category": "ai",
    "icon": "image",
    "tone": "ink",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 32,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "Ücretsiz ve Sınırsız Yapay Zekâ Görsel Üretimi: Yerel Kurulum, Modeller ve Parametre Rehberi",
      "en": "Free and Unlimited AI Image Generation: Local Setup, Models and Parameters Guide"
    },
    "summary": {
      "tr": "Kendi bilgisayarınızda ücretsiz ve sınırsız yapay zekâ görseli üretmek için kapsamlı rehber: difüzyon, transformer ve GAN teknolojileri, ComfyUI/InvokeAI kurulumu, NVIDIA ve AMD ayarları, model lisansları, sampler/CFG/adım/seed parametreleri, LoRA, ControlNet, inpainting, upscale, performans ve etik.",
      "en": "A comprehensive guide to generating AI images locally for free and without limits: diffusion, transformer and GAN technologies, ComfyUI/InvokeAI installation, NVIDIA and AMD setup, model licences, sampler/CFG/steps/seed parameters, LoRA, ControlNet, inpainting, upscaling, performance and ethics."
    },
    "highlights": {
      "tr": [
        "Difüzyon, VAE, CLIP/T5, DiT, GAN ve transformer tabanlı görsel modelleri",
        "ComfyUI, InvokeAI ve Stable Diffusion WebUI kurulumu; Linux CUDA/ROCm ayarları",
        "Prompt, sampler, adım, CFG, seed, LoRA, ControlNet, inpainting ve upscale parametreleri",
        "VRAM optimizasyonu, lisans/etik, sorun giderme ve diğer PickFOSS AI rehberleri"
      ],
      "en": [
        "Diffusion, VAE, CLIP/T5, DiT, GAN and transformer-based image models",
        "ComfyUI, InvokeAI and Stable Diffusion WebUI installation; Linux CUDA/ROCm setup",
        "Prompt, sampler, steps, CFG, seed, LoRA, ControlNet, inpainting and upscale parameters",
        "VRAM optimisation, licences/ethics, troubleshooting and other PickFOSS AI guides"
      ]
    },
    "tags": {
      "tr": [
        "Yapay Zekâ",
        "Görsel Üretimi",
        "ComfyUI",
        "Stable Diffusion",
        "Flux",
        "Yerel AI",
        "Linux"
      ],
      "en": [
        "AI",
        "Image Generation",
        "ComfyUI",
        "Stable Diffusion",
        "Flux",
        "Local AI",
        "Linux"
      ]
    },
    "sections": [
      {
        "id": "why-local-image",
        "icon": "image",
        "title": {
          "tr": "Neden yerel yapay zekâ görsel üretimi?",
          "en": "Why local AI image generation?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bulut tabanlı görsel üreticileri genellikle aylık abonelik, kredi veya kullanım sınırı getirir; ayrıca yazdığınız prompt'lar ve ürettiğiniz görseller uzak sunucularda işlenir. Kendi bilgisayarınızda açık kaynak bir model çalıştırdığınızda üretim başına ek ücret yoktur, internet bağlantısı olmadan çalışabilir ve hassas belgeleriniz veya fikirleriniz makinenizden çıkmaz. Karşılığında bir GPU'ya, biraz kurulum bilgisine ve model lisanslarını anlamaya ihtiyacınız vardır.",
              "en": "Cloud image generators usually impose subscriptions, credits or usage limits, and your prompts and generated images are processed on remote servers. Running an open-source model on your own machine has no per-image fee, can work without an internet connection, and keeps sensitive ideas or documents on your machine. In return you need a GPU, some setup knowledge and an understanding of model licences."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ölçüt",
                "Yerel açık kaynak",
                "Bulut servisi"
              ],
              "en": [
                "Criterion",
                "Local open source",
                "Cloud service"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Ücret",
                  "Donanım ve elektrik dışında sınırsız",
                  "Abonelik/kredi"
                ],
                [
                  "Gizlilik",
                  "Prompt ve görseller cihazda kalır",
                  "Veriler sağlayıcıya gider"
                ],
                [
                  "Çevrimdışılık",
                  "İnternet olmadan çalışır",
                  "İnternet gerekir"
                ],
                [
                  "Kontrol",
                  "Model, LoRA, iş akışı ve parametreler sizde",
                  "Sağlayıcının sunduğu ayarlarla sınırlı"
                ],
                [
                  "Zorluk",
                  "Kurulum, VRAM ve lisans bilgisi gerekir",
                  "Kutudan çıkar çıkmaz hazır"
                ]
              ],
              "en": [
                [
                  "Cost",
                  "Unlimited beyond hardware and electricity",
                  "Subscription/credits"
                ],
                [
                  "Privacy",
                  "Prompts and images stay on-device",
                  "Data goes to the provider"
                ],
                [
                  "Offline",
                  "Works without internet",
                  "Requires internet"
                ],
                [
                  "Control",
                  "Model, LoRA, workflow and parameters are yours",
                  "Limited to provider settings"
                ],
                [
                  "Difficulty",
                  "Needs setup, VRAM and licence awareness",
                  "Ready out of the box"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu rehber görsel üretimine odaklanır; metin tabanlı yerel LLM kurulumu ve model seçimi için sitedeki diğer yapay zekâ rehberlerine de bakabilirsiniz. Görsel modelleri de metin modelleri gibi donanım, lisans ve gizlilik açısından dikkatlice seçilmelidir.",
              "en": "This guide focuses on image generation; for local text LLM setup and model selection, see the other AI guides on the site. Image models, like text models, must be chosen carefully with hardware, licence and privacy in mind."
            }
          },
          {
            "type": "links",
            "title": {
              "tr": "Sitedeki diğer yapay zekâ rehberleri",
              "en": "Other AI guides on the site"
            },
            "items": [
              {
                "href": "article.html?id=run-open-source-ai-locally",
                "external": false,
                "label": {
                  "tr": "Yerel açık kaynak yapay zekâ çalıştırma",
                  "en": "Running open-source AI locally"
                },
                "text": {
                  "tr": "Ollama, llama.cpp, Jan, GPT4All, Open WebUI, kuantizasyon ve RAG ile metin modelleri.",
                  "en": "Text models with Ollama, llama.cpp, Jan, GPT4All, Open WebUI, quantization and RAG."
                }
              },
              {
                "href": "article.html?id=best-40-open-source-llms",
                "external": false,
                "label": {
                  "tr": "En iyi 40 açık kaynak LLM",
                  "en": "The best 40 open-source LLMs"
                },
                "text": {
                  "tr": "Donanım seviyesine göre metin modelleri, lisanslar ve kullanım notları.",
                  "en": "Text models by hardware tier, licences and usage notes."
                }
              }
            ]
          }
        ]
      },
      {
        "id": "how-images-work",
        "icon": "cpu",
        "title": {
          "tr": "Yapay zekâ görsel teknolojileri nasıl çalışır?",
          "en": "How do AI image technologies work?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bugünkü açık kaynak görsel üreticilerin çoğu difüzyon (diffusion) ailesine aittir. Difüzyon modeli eğitimde görüntülere adım adım gürültü eklemeyi öğrenir; üretimde ise başlangıçtaki rastgele gürültüden adım adım gürültüyü azaltarak görüntüyü oluşturur. Latent difüzyonda işlem doğrudan piksel uzayında değil, VAE adı verilen bir sıkıştırıcının ürettiği düşük çözünürlüklü 'gizli' (latent) uzayda yapılır; bu, daha az bellekle daha hızlı üretim sağlar.",
              "en": "Most open-source image generators today belong to the diffusion family. During training a diffusion model learns to add noise to images step by step; during generation it starts from random noise and removes noise step by step to form an image. In latent diffusion the process happens not in pixel space but in the lower-resolution 'latent' space produced by a compressor called a VAE, enabling faster generation with less memory."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Teknoloji / bileşen",
                "Görevi",
                "Not"
              ],
              "en": [
                "Technology / component",
                "Role",
                "Note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Difüzyon (UNet / DiT)",
                  "Gürültüyü azaltarak görüntü üretir",
                  "Sürümler; SD 1.5/XL UNet, yeni modeller DiT/MMDiT kullanır"
                ],
                [
                  "VAE",
                  "Latent uzayı ile pikseller arasında dönüşüm",
                  "Farklı VAE dosyaları renk ve detayı değiştirir"
                ],
                [
                  "Metin kodlayıcı (CLIP / T5 vb.)",
                  "Prompt'u modelin anlayacağı vektöre çevirir",
                  "Bazı modeller daha uzun ve ayrıntılı prompt'ları anlar"
                ],
                [
                  "Sampler / scheduler",
                  "Gürültüden görüntüye giden adımları yönetir",
                  "Euler, DPM++ ve DDIM farklı hız/detay dengeleri sunar"
                ],
                [
                  "Transformer tabanlı görsel modeller",
                  "Görüntüyü token dizisi gibi işler veya difüzyonla birleştirir",
                  "Flux, SD 3.5 ve yeni modellerde yaygın"
                ],
                [
                  "GAN",
                  "Üretici ve ayırt edici ağları karşılıklı eğitir",
                  "Çok hızlıdır; çeşitlilik ve kararlılık sorunları olabilir"
                ]
              ],
              "en": [
                [
                  "Diffusion (UNet / DiT)",
                  "Generates images by denoising",
                  "Variants; SD 1.5/XL use UNet, newer models use DiT/MMDiT"
                ],
                [
                  "VAE",
                  "Converts between latent space and pixels",
                  "Different VAE files change colour and detail"
                ],
                [
                  "Text encoder (CLIP / T5, etc.)",
                  "Turns the prompt into vectors the model understands",
                  "Some models understand longer, more detailed prompts"
                ],
                [
                  "Sampler / scheduler",
                  "Controls the denoising steps from noise to image",
                  "Euler, DPM++ and DDIM trade speed against detail"
                ],
                [
                  "Transformer-based image models",
                  "Treat images as token sequences or combine with diffusion",
                  "Common in Flux, SD 3.5 and newer models"
                ],
                [
                  "GAN",
                  "Trains generator and discriminator adversarially",
                  "Very fast; can suffer from diversity and stability issues"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Model aileleri kabaca üçe ayrılabilir: SD 1.5 çok düşük VRAM'de çalışan eski ama geniş LoRA ekosistemine sahip modeller; SDXL 1024 pikselde daha iyi kompozisyon ve metin anlama sunan orta seviye modeller; SD 3.5 ve Flux gibi yeni nesil modeller ise daha yüksek kalite ve prompt takibi karşılığında daha fazla VRAM ve işlem gücü ister. Hangi modeli seçerseniz seçin model kartındaki lisansı ve önerilen ayarları okuyun.",
              "en": "Model families fall roughly into three groups: SD 1.5 runs on very low VRAM and has a huge LoRA ecosystem; SDXL offers better composition and text understanding at 1024 pixels; newer families such as SD 3.5 and Flux provide higher quality and prompt adherence at the cost of more VRAM and compute. Whichever model you choose, read its model card for licence and recommended settings."
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Görsel üretimi metin üretiminden farklıdır",
              "en": "Image generation is different from text generation"
            },
            "text": {
              "tr": "LLM'lerde token token metin üretilir; difüzyon modellerinde görüntü onlarca adımda gürültüden oluşur. Bu yüzden parametreler (adım sayısı, sampler, CFG/guidance, çözünürlük) kaliteyi doğrudan etkiler ve her model için önerilen aralıklar farklıdır.",
              "en": "LLMs generate text token by token; diffusion models form an image from noise over dozens of steps. Parameters such as step count, sampler, CFG/guidance and resolution therefore directly affect quality, and recommended ranges differ per model."
            }
          }
        ]
      },
      {
        "id": "hardware",
        "icon": "cpu",
        "title": {
          "tr": "Donanım: hangi GPU, ne kadar VRAM?",
          "en": "Hardware: which GPU and how much VRAM?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yerel görsel üretiminde en belirleyici kaynak GPU belleğidir (VRAM). 4–6 GB VRAM ile SD 1.5 ve kuantize edilmiş küçük modeller çalışır; 8–12 GB VRAM SDXL ve kuantize Flux/sınıfı modeller için rahat bir alan sunar; 16–24 GB VRAM ise büyük modelleri, yüksek çözünürlüğü ve eğitim/LoRA işlerini mümkün kılar. CPU üzerinde de üretim yapılabilir ancak süre dakikalara hatta saatlere çıkabilir. RAM'in en az 16 GB, ideal olarak 32 GB olması model yükleme ve sistem rahatlığı için önerilir.",
              "en": "The deciding resource in local image generation is GPU memory (VRAM). 4–6 GB VRAM runs SD 1.5 and quantized small models; 8–12 GB VRAM is comfortable for SDXL and quantized Flux-class models; 16–24 GB VRAM enables larger models, higher resolutions and training/LoRA work. Generation on CPU is possible but can take minutes or even hours. At least 16 GB RAM, ideally 32 GB, is recommended for model loading and system headroom."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "VRAM",
                "Rahat çalışan işler",
                "Beklenti"
              ],
              "en": [
                "VRAM",
                "Comfortable workloads",
                "Expectation"
              ]
            },
            "rows": {
              "tr": [
                [
                  "4–6 GB",
                  "SD 1.5, küçük LoRA'lar, düşük çözünürlük",
                  "Hızlı taslaklar; büyük modellerde takılma"
                ],
                [
                  "8–12 GB",
                  "SDXL, kuantize Flux/SD 3.5, LoRA ve ControlNet",
                  "Günlük kullanım için tatlı nokta"
                ],
                [
                  "16–24 GB",
                  "Büyük Flux/SD 3.5, yüksek çözünürlük, batch üretim",
                  "Daha az kısıt, daha yüksek kalite"
                ],
                [
                  "CPU / düşük RAM",
                  "SD 1.5 düşük adımlarla",
                  "Çok yavaş; öğrenme ve deneme için"
                ]
              ],
              "en": [
                [
                  "4–6 GB",
                  "SD 1.5, small LoRAs, lower resolutions",
                  "Fast drafts; stutter with larger models"
                ],
                [
                  "8–12 GB",
                  "SDXL, quantized Flux/SD 3.5, LoRA and ControlNet",
                  "Sweet spot for everyday use"
                ],
                [
                  "16–24 GB",
                  "Large Flux/SD 3.5, high resolution, batch generation",
                  "Fewer limits, higher quality"
                ],
                [
                  "CPU / low RAM",
                  "SD 1.5 with low steps",
                  "Very slow; for learning and experiments"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "GPU ve sürücüyü kontrol etme",
              "en": "Checking GPU and driver"
            },
            "text": "# Identify the GPU and kernel driver\nlspci -k | grep -EA3 'VGA|3D|Display'\n\n# NVIDIA: driver, VRAM usage and CUDA version\nnvidia-smi\n\n# AMD: ROCm device information (if ROCm is installed)\nrocm-smi 2>/dev/null || true\n\n# Check system RAM and free disk space for models\nfree -h\ndf -h ~",
            "note": {
              "tr": "Modeller birkaç GB ile 20+ GB arasında yer kaplayabilir. Model indirmeden önce disk alanınızı kontrol edin; SSD kullanmak yükleme sürelerini belirgin biçimde azaltır.",
              "en": "Models can take from a few GB to 20+ GB. Check free disk space before downloading; an SSD noticeably reduces load times."
            }
          }
        ]
      },
      {
        "id": "install-drivers",
        "icon": "download",
        "title": {
          "tr": "Sürücüler ve PyTorch: NVIDIA, AMD ve CPU",
          "en": "Drivers and PyTorch: NVIDIA, AMD and CPU"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Görsel modelleri Python ve PyTorch üzerinde çalışır. NVIDIA kartlarda resmî NVIDIA sürücüsü ve CUDA destekli PyTorch; AMD kartlarda ROCm destekli PyTorch; yalnızca CPU varsa standart PyTorch gerekir. Dağıtımınızın resmî sürücü paketlerini kullanın ve kurulumdan sonra PyTorch'un GPU'yu gerçekten gördüğünü doğrulayın. Yanlış veya eski sürücü, kurulumun en sık başarısız olduğu noktadır.",
              "en": "Image models run on Python and PyTorch. NVIDIA cards need the official NVIDIA driver and CUDA-enabled PyTorch; AMD cards need ROCm-enabled PyTorch; CPU-only systems need standard PyTorch. Use your distribution's official driver packages and verify after installation that PyTorch really sees the GPU. A wrong or old driver is the most common installation failure."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "PyTorch GPU doğrulaması",
              "en": "PyTorch GPU verification"
            },
            "text": "# Create an isolated Python environment for your AI tools\npython3 -m venv ~/ai-image-venv\nsource ~/ai-image-venv/bin/activate\npython -m pip install --upgrade pip\n\n# Install PyTorch using the selector at https://pytorch.org/get-started/locally/\n# NVIDIA example (verify the CUDA wheel index at pytorch.org first):\npip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128\n\n# Verify whether PyTorch sees CUDA or ROCm\npython - <<'PY'\nimport torch\nprint(\"torch:\", torch.__version__)\nprint(\"cuda available:\", torch.cuda.is_available())\nif torch.cuda.is_available():\n    print(\"device:\", torch.cuda.get_device_name(0))\nPY",
            "note": {
              "tr": "CUDA wheel adresi (`cu128` gibi) PyTorch sürümüne göre değişir; resmî seçiciden güncel komutu kopyalayın. AMD kullanıcıları ROCm sürümüne uygun PyTorch tekerleğini kurmalıdır; bazı eski AMD kartları ROCm tarafından desteklenmez.",
              "en": "The CUDA wheel index (such as `cu128`) changes with PyTorch releases; copy the current command from the official selector. AMD users must install the PyTorch wheel matching their ROCm version; some older AMD cards are not supported by ROCm."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Ubuntu/Debian'da NVIDIA sürücüsü için `ubuntu-drivers` aracı veya dağıtımın sürücü yöneticisi kullanılabilir; Fedora'da RPM Fusion ve akmod paketleri tercih edilir. AMD'de ROCm resmî belgeleri kart desteğini ve kurulum komutunu dağıtıma göre verir. CPU üzerinde çalışacaksanız sürücü gerekmez; ancak `--cpu` bayrağını kullanmayı unutmayın.",
              "en": "On Ubuntu/Debian use `ubuntu-drivers` or the distribution driver manager for NVIDIA; on Fedora prefer RPM Fusion and akmod packages. For AMD, official ROCm docs provide card support and install commands per distribution. If you run on CPU no driver is needed, but remember the `--cpu` flag."
            }
          }
        ]
      },
      {
        "id": "install-comfyui",
        "icon": "terminal",
        "title": {
          "tr": "ComfyUI ve alternatiflerini kurmak",
          "en": "Installing ComfyUI and its alternatives"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "ComfyUI, düğüm tabanlı görsel iş akışları oluşturmanıza izin veren güçlü ve açık kaynak bir arayüzdür. Model, prompt, sampler, VAE ve çıktı düğümlerini görsel olarak birleştirir; hazır iş akışlarını yükleyip değiştirebilir, API üzerinden otomatikleştirebilirsiniz. InvokeAI daha derli toplu bir tuval deneyimi, Stable Diffusion WebUI (A1111) ise klasik form tabanlı arayüz arayanlar içindir. Yeni başlayanlar için ComfyUI öğrenme eğrisi biraz dik olabilir; ilk işiniz hazır bir iş akışını açıp parametreleri değiştirmek olmalıdır.",
              "en": "ComfyUI is a powerful open-source interface for building node-based image workflows. It visually connects model, prompt, sampler, VAE and output nodes; you can load and modify ready-made workflows and automate through an API. InvokeAI offers a more integrated canvas experience, while Stable Diffusion WebUI (A1111) suits those who want a classic form-based interface. ComfyUI has a steeper learning curve for beginners; your first task should be opening a ready workflow and changing its parameters."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "ComfyUI manuel kurulum (Linux)",
              "en": "Manual ComfyUI installation (Linux)"
            },
            "text": "# Clone ComfyUI and enter its directory\ngit clone https://github.com/Comfy-Org/ComfyUI.git\ncd ComfyUI\n\n# Use the virtual environment where PyTorch is already installed\nsource ~/ai-image-venv/bin/activate\n\n# Install Python dependencies and start the local web UI\npip install -r requirements.txt\npython main.py --listen 127.0.0.1 --port 8188\n\n# Then open http://127.0.0.1:8188 in your browser.\n# For low-VRAM GPUs add: --lowvram\n# For CPU-only systems add: --cpu",
            "note": {
              "tr": "`--listen 127.0.0.1` yalnızca yerel makineden erişim sağlar. Arayüzü ağa açmak isterseniz kimlik doğrulamalı bir ters vekil kullanın; aksi halde aynı ağdaki herkes iş akışlarınıza erişebilir.",
              "en": "`--listen 127.0.0.1` allows access only from the local machine. If you expose the UI on the network, use an authenticated reverse proxy; otherwise anyone on the same network can access your workflows."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Araç",
                "Güçlü yanı",
                "Kimler için?"
              ],
              "en": [
                "Tool",
                "Strength",
                "Best for"
              ]
            },
            "rows": {
              "tr": [
                [
                  "ComfyUI",
                  "Düğüm tabanlı iş akışı, API, topluluk iş akışları",
                  "Öğrenmek, otomasyon ve ileri kontrol isteyenler"
                ],
                [
                  "InvokeAI",
                  "Birleşik tuval, katman/inpaint araçları",
                  "Görsel düzenleme odaklı kullanıcılar"
                ],
                [
                  "Stable Diffusion WebUI",
                  "Klasik form arayüzü, geniş eklenti ekosistemi",
                  "Hızlı deneme yapmak isteyenler"
                ],
                [
                  "Fooocus",
                  "Sade arayüz, prompt odaklı",
                  "Hiç ayarla uğraşmadan üretim isteyenler"
                ]
              ],
              "en": [
                [
                  "ComfyUI",
                  "Node workflows, API, community workflows",
                  "Learners, automation and advanced control"
                ],
                [
                  "InvokeAI",
                  "Unified canvas, layer/inpaint tools",
                  "Users focused on visual editing"
                ],
                [
                  "Stable Diffusion WebUI",
                  "Classic form UI, broad extension ecosystem",
                  "People who want quick experimentation"
                ],
                [
                  "Fooocus",
                  "Simple prompt-focused interface",
                  "Users who want generation without tuning"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "models-licenses",
        "icon": "folder",
        "title": {
          "tr": "Modeller, klasör yapısı ve lisanslar",
          "en": "Models, folder structure and licences"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Modelleri indirirken yalnızca resmî model kartlarını veya güvenilir topluluk depolarını kullanın. ComfyUI'da model türüne göre klasör yapısı şöyledir: ana modeller `models/checkpoints`, LoRA'lar `models/loras`, VAE'ler `models/vae`, ControlNet modelleri `models/controlnet`, gömme vektörleri `models/embeddings`, büyütme modelleri `models/upscale_models` altına konur. `.safetensors` biçimi, eski pickle tabanlı `.ckpt` dosyalarına göre daha güvenlidir; yine de kaynağı bilinmeyen dosyaları çalıştırmayın.",
              "en": "When downloading models, use only official model cards or trusted community repositories. In ComfyUI the folder layout by model type is: main models under `models/checkpoints`, LoRAs under `models/loras`, VAEs under `models/vae`, ControlNet models under `models/controlnet`, embeddings under `models/embeddings` and upscalers under `models/upscale_models`. The `.safetensors` format is safer than old pickle-based `.ckpt` files; still avoid files from unknown sources."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Model ailesi",
                "Tipik kullanım",
                "Lisans / dikkat"
              ],
              "en": [
                "Model family",
                "Typical use",
                "Licence / caution"
              ]
            },
            "rows": {
              "tr": [
                [
                  "SD 1.5 / türevleri",
                  "Düşük VRAM, geniş LoRA ve topluluk",
                  "Farklı türevlerin lisansları değişebilir; model kartını okuyun"
                ],
                [
                  "SDXL ve türevleri",
                  "1024 px, daha iyi kompozisyon",
                  "Açık ağırlıklı; ticari kullanım şartlarını kontrol edin"
                ],
                [
                  "SD 3.5",
                  "Gelişmiş prompt takibi, çoklu çözünürlük",
                  "Topluluk lisansı; ticari sınırlar olabilir"
                ],
                [
                  "Flux ailesi",
                  "Yüksek kalite ve metin; yüksek VRAM",
                  "Dev/schnell gibi sürümlerin lisansı farklıdır; model kartını okuyun"
                ],
                [
                  "Topluluk ince ayarları / LoRA",
                  "Belirli stil, karakter veya konsept",
                  "Eğitim verisi ve telif hakkı belirsiz olabilir"
                ]
              ],
              "en": [
                [
                  "SD 1.5 / derivatives",
                  "Low VRAM, large LoRA and community ecosystem",
                  "Licences vary by derivative; read the model card"
                ],
                [
                  "SDXL and derivatives",
                  "1024 px, better composition",
                  "Open weights; check commercial-use terms"
                ],
                [
                  "SD 3.5",
                  "Better prompt adherence, multiple resolutions",
                  "Community licence; commercial limits may apply"
                ],
                [
                  "Flux family",
                  "High quality and text; high VRAM",
                  "Dev/schnell variants differ in licence; read the model card"
                ],
                [
                  "Community fine-tunes / LoRA",
                  "Specific style, character or concept",
                  "Training data and copyright may be unclear"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": ".ckpt ve pickle dosyalarına dikkat",
              "en": ".ckpt and pickle files need care"
            },
            "text": {
              "tr": "Eski `.ckpt` modelleri Python pickle içerebilir ve kötü niyetli kod çalıştırabilir. Mümkünse `.safetensors` kullanın; model kaynağını, dosya özetini ve lisansını indirmeden önce doğrulayın. İnternetten gelen dosyaları asla güvenilmeyen betiklerle otomatik yüklemeyin.",
              "en": "Old `.ckpt` models can contain Python pickle and execute malicious code. Prefer `.safetensors`; verify model origin, checksum and licence before downloading. Never auto-load files from the internet with untrusted scripts."
            }
          }
        ]
      },
      {
        "id": "parameters",
        "icon": "filter",
        "title": {
          "tr": "Temel parametreler: adım, sampler, CFG, seed ve çözünürlük",
          "en": "Core parameters: steps, sampler, CFG, seed and resolution"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Görsel üretiminde kaliteyi belirleyen parametreleri anlamak, rastgele sonuçlar yerine kontrollü üretim yapmanızı sağlar. Aşağıdaki aralıklar başlangıç noktasıdır; her model ailesinin kendi önerileri vardır. Örneğin SD 1.5 ve SDXL'de CFG/guidance değeri 5–8 aralığında anlamlıyken Flux gibi modeller daha düşük guidance (yaklaşık 2–4) kullanır. Önce tek parametreyi değiştirip sonucu karşılaştırmak en iyi öğrenme yöntemidir.",
              "en": "Understanding the parameters that determine quality lets you generate with control instead of random luck. The ranges below are starting points; each model family has its own recommendations. For example SD 1.5 and SDXL use meaningful CFG/guidance values around 5–8, while models such as Flux use lower guidance (around 2–4). Changing one parameter at a time and comparing the result is the best way to learn."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Parametre",
                "Ne yapar?",
                "Başlangıç aralığı / ipucu"
              ],
              "en": [
                "Parameter",
                "What it does",
                "Starting range / tip"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Prompt / negative prompt",
                  "İstenen ve istenmeyen öğeleri tarif eder",
                  "Somut özne, stil, ışık, kamera, kompozisyon; negatifte istenmeyen kusurlar"
                ],
                [
                  "Steps",
                  "Gürültü azaltma adım sayısı",
                  "SD 1.5/XL: 20–30; daha fazlası her zaman daha iyi değildir"
                ],
                [
                  "CFG / guidance",
                  "Prompt'a ne kadar bağlı kalınacağı",
                  "SD 1.5/XL: 5–8; çok yüksek kontrast/yapaylık; Flux: ~2–4"
                ],
                [
                  "Sampler / scheduler",
                  "Adım başına gürültü azaltma yöntemi",
                  "Euler a yaratıcı; DPM++ 2M Karras dengeli; DDIM hızlı"
                ],
                [
                  "Seed",
                  "Rastgeleliğin başlangıç değeri",
                  "Aynı seed + ayarlar tekrar üretilebilir sonuç verir"
                ],
                [
                  "Resolution",
                  "Genişlik × yükseklik",
                  "Eğitim çözünürlüğüne yakın kalın: SD 1.5 512, SDXL/Flux 1024; 64'ün katı"
                ],
                [
                  "Batch",
                  "Tek seferde üretilecek görsel sayısı",
                  "VRAM'e göre 1–4; büyük batch OOM üretir"
                ],
                [
                  "Denoise (img2img)",
                  "Girdi görselini ne kadar değiştireceği",
                  "0.3–0.7 arası; yüksek değer daha yaratıcı, düşük değer sadık"
                ],
                [
                  "LoRA weight",
                  "LoRA etkisinin gücü",
                  "0.5–0.9 arası başlayın; çok yüksek görüntüyü bozar"
                ],
                [
                  "ControlNet strength",
                  "Poz, derinlik veya kenar yapısına uyum",
                  "0.5–1.0; çok yüksek yaratıcılığı azaltır"
                ]
              ],
              "en": [
                [
                  "Prompt / negative prompt",
                  "Describes wanted and unwanted elements",
                  "Concrete subject, style, lighting, camera, composition; negatives for unwanted flaws"
                ],
                [
                  "Steps",
                  "Number of denoising steps",
                  "SD 1.5/XL: 20–30; more is not always better"
                ],
                [
                  "CFG / guidance",
                  "How strongly to follow the prompt",
                  "SD 1.5/XL: 5–8; too high adds contrast/artefacts; Flux: ~2–4"
                ],
                [
                  "Sampler / scheduler",
                  "Per-step denoising method",
                  "Euler a creative; DPM++ 2M Karras balanced; DDIM fast"
                ],
                [
                  "Seed",
                  "Starting value of randomness",
                  "Same seed + settings reproduce the same image"
                ],
                [
                  "Resolution",
                  "Width × height",
                  "Stay near training resolution: SD 1.5 512, SDXL/Flux 1024; multiples of 64"
                ],
                [
                  "Batch",
                  "Images per run",
                  "1–4 by VRAM; large batches cause OOM"
                ],
                [
                  "Denoise (img2img)",
                  "How much to change the input image",
                  "0.3–0.7; higher is more creative, lower is faithful"
                ],
                [
                  "LoRA weight",
                  "Strength of a LoRA effect",
                  "Start at 0.5–0.9; too high distorts the image"
                ],
                [
                  "ControlNet strength",
                  "Adherence to pose, depth or edge guidance",
                  "0.5–1.0; too high reduces creativity"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Deney bir tabloyla ilerleyin",
              "en": "Iterate with a record"
            },
            "text": {
              "tr": "Aynı prompt ve seed ile her seferinde yalnızca bir parametreyi değiştirin (örneğin önce sampler, sonra CFG, sonra LoRA ağırlığı) ve çıktıları kaydedin. Böylece hangi değişikliğin ne yaptığını gerçekten öğrenirsiniz; rastgele ayar denemekten çok daha hızlı sonuç alırsınız.",
              "en": "Keep the prompt and seed fixed, change only one parameter per run (first sampler, then CFG, then LoRA weight) and save outputs. You will genuinely learn what each change does, far faster than random tuning."
            }
          }
        ]
      },
      {
        "id": "workflows",
        "icon": "git-branch",
        "title": {
          "tr": "İş akışları: img2img, inpainting, LoRA, ControlNet ve upscale",
          "en": "Workflows: img2img, inpainting, LoRA, ControlNet and upscale"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Temel metinden görsele (text-to-image) üretimden sonra ikinci aşama kontrollü düzenlemedir. Img2img bir taslağı veya fotoğrafı referans alıp yeni bir görsel türetir; inpainting görselin yalnızca seçili bölgesini yeniden üretir; outpainting tuvali genişletir. LoRA'lar belirli bir stil, karakter veya nesneyi küçük dosyalarla ekler; ControlNet ise poz, derinlik, kenar veya segmentasyon haritasıyla kompozisyonu yönlendirir. Büyütme araçları düşük çözünürlüklü iyi bir çıktıyı yüksek çözünürlüğe taşır.",
              "en": "After basic text-to-image generation, the second stage is controlled editing. Img2img uses a sketch or photo as a reference to derive a new image; inpainting regenerates only a selected area; outpainting extends the canvas. LoRAs add a style, character or object with small files; ControlNet guides composition with pose, depth, edge or segmentation maps. Upscalers turn a good low-resolution output into a higher-resolution image."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Teknik",
                "Ne zaman kullanılır?",
                "Anahtar ayar"
              ],
              "en": [
                "Technique",
                "When to use it",
                "Key setting"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Text-to-image",
                  "Sıfırdan görsel taslağı",
                  "Prompt, seed, adım, CFG"
                ],
                [
                  "Img2img",
                  "Fotoğrafı stilize etme, taslağı renklendirme",
                  "Denoise gücü 0.3–0.7"
                ],
                [
                  "Inpainting / outpainting",
                  "Bir bölgeyi düzeltme veya tuvali genişletme",
                  "Maske ve prompt bölgeye uygun olmalı"
                ],
                [
                  "LoRA",
                  "Stil, karakter veya konsept ekleme",
                  "Ağırlık 0.5–0.9; tetikleyici kelimeyi yazın"
                ],
                [
                  "ControlNet",
                  "Poz, kompozisyon veya yapı kilitleme",
                  "Güç 0.5–1.0; ön işlemci ve model uyumlu olmalı"
                ],
                [
                  "Upscale",
                  "Düşük çözünürlüklü çıktıyı büyütme",
                  "Önce iyi bir düşük çözünürlük, sonra 2×/4× upscale"
                ]
              ],
              "en": [
                [
                  "Text-to-image",
                  "Creating an image from scratch",
                  "Prompt, seed, steps, CFG"
                ],
                [
                  "Img2img",
                  "Stylising a photo or colouring a sketch",
                  "Denoise strength 0.3–0.7"
                ],
                [
                  "Inpainting / outpainting",
                  "Fixing a region or extending the canvas",
                  "Mask and prompt must fit the region"
                ],
                [
                  "LoRA",
                  "Adding a style, character or concept",
                  "Weight 0.5–0.9; include the trigger word"
                ],
                [
                  "ControlNet",
                  "Locking pose, composition or structure",
                  "Strength 0.5–1.0; preprocessor and model must match"
                ],
                [
                  "Upscale",
                  "Enlarging a low-resolution output",
                  "Get a good base first, then 2×/4× upscale"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "ComfyUI iş akışını API ile çalıştırma",
              "en": "Running a ComfyUI workflow through the API"
            },
            "text": "# In ComfyUI: Workflow > Export (API) to save a workflow_api.json file.\n# Start ComfyUI locally, then submit the workflow through its API:\ncurl -s -X POST http://127.0.0.1:8188/prompt \\\n  -H 'Content-Type: application/json' \\\n  --data '{\"prompt\": '\"$(cat workflow_api.json)\"'}'\n\n# Check the queue and history endpoints\ncurl -s http://127.0.0.1:8188/queue | head -c 500\ncurl -s http://127.0.0.1:8188/history | head -c 500",
            "note": {
              "tr": "API'yi yalnızca yerel ağda veya TLS/kimlik doğrulamalı bir ters vekil arkasında açın. İş akışı JSON'u model yolları ve node ayarları içerir; paylaşmadan önce hassas bilgileri kontrol edin.",
              "en": "Expose the API only on the local network or behind TLS/authenticated reverse proxy. The workflow JSON contains model paths and node settings; review sensitive details before sharing it."
            }
          }
        ]
      },
      {
        "id": "performance",
        "icon": "zap",
        "title": {
          "tr": "Performans ve VRAM optimizasyonu",
          "en": "Performance and VRAM optimisation"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "`CUDA out of memory` hatası, modelin veya çözünürlüğün VRAM'e sığmadığını gösterir. Çözümler basitten ileriye doğru sıralanır: çözünürlüğü düşürün, batch'i 1 yapın, daha küçük veya kuantize model kullanın, ComfyUI'da `--lowvram` bayrağını açın, gereksiz node'ları ve yüksek çözünürlüklü upscale adımlarını kaldırın. AMD kullanıcıları ROCm sürümünü ve kart destek listesini kontrol etmelidir. CPU üretimi yavaş olsa da düşük adım ve düşük çözünürlükle deneme yapmak için kullanılabilir.",
              "en": "A `CUDA out of memory` error means the model or resolution does not fit in VRAM. Fixes go from simple to advanced: lower the resolution, set batch to 1, use a smaller or quantized model, enable ComfyUI's `--lowvram` flag, and remove unnecessary nodes or high-resolution upscale steps. AMD users should check the ROCm version and supported card list. CPU generation is slow but can be used with low steps and resolution for experiments."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "VRAM izleme ve ComfyUI başlatma bayrakları",
              "en": "VRAM monitoring and ComfyUI launch flags"
            },
            "text": "# Watch NVIDIA GPU usage while generating an image\nwatch -n 1 nvidia-smi\n\n# Start ComfyUI with lower VRAM settings or CPU-only mode\npython main.py --lowvram\npython main.py --cpu\n\n# Check which model files are taking space\ndu -sh models/* 2>/dev/null\nls -lh models/checkpoints models/loras 2>/dev/null",
            "note": {
              "tr": "`--lowvram` üretimi yavaşlatabilir ama daha küçük GPU'larda çalışmayı mümkün kılar. Sürekli OOM alıyorsanız modelin boyutunu ve çözünürlüğünü gerçekçi tutun.",
              "en": "`--lowvram` can slow generation but makes it run on smaller GPUs. If you keep hitting OOM, keep model size and resolution realistic."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Olası neden",
                "Çözüm"
              ],
              "en": [
                "Symptom",
                "Likely cause",
                "Fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "CUDA out of memory",
                  "VRAM yetersiz",
                  "Çözünürlük/batch düşür, `--lowvram`, kuantize model"
                ],
                [
                  "Çok yavaş üretim",
                  "CPU'da çalışıyor veya GPU tanınmıyor",
                  "PyTorch GPU doğrulamasını ve sürücüyü kontrol et"
                ],
                [
                  "Siyah / bozuk görüntü",
                  "Yanlış VAE, NaN, aşırı CFG",
                  "VAE ayarını, FP16'yı ve CFG değerini kontrol et"
                ],
                [
                  "Model bulunamadı",
                  "Yanlış klasör veya dosya adı",
                  "Modeli doğru `models/` alt klasörüne koy ve arayüzü yenile"
                ]
              ],
              "en": [
                [
                  "CUDA out of memory",
                  "Not enough VRAM",
                  "Lower resolution/batch, use `--lowvram` or a quantized model"
                ],
                [
                  "Very slow generation",
                  "Running on CPU or GPU not detected",
                  "Check PyTorch GPU verification and driver"
                ],
                [
                  "Black / corrupt image",
                  "Wrong VAE, NaN, excessive CFG",
                  "Check VAE setting, FP16 and CFG value"
                ],
                [
                  "Model not found",
                  "Wrong folder or filename",
                  "Place the model in the correct `models/` subfolder and refresh the UI"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "ethics-legal",
        "icon": "lock",
        "title": {
          "tr": "Etik, telif ve güvenli kullanım",
          "en": "Ethics, copyright and safe use"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yerel üretim gizlilik avantajı sağlar ama telif ve etik sorumluluğu ortadan kaldırmaz. Bir modelin eğitim verisi telif hakkıyla korunan eserler içerebilir; ürettiğiniz görselin ticari kullanımı model lisansına ve uyguladığınız LoRA'lara bağlıdır. Gerçek kişilerin benzerini üretmek, rıza olmadan deepfake veya yanıltıcı içerik oluşturmak ciddi hukuki ve etik sonuçlar doğurabilir. Özellikle haber, reklam ve kamu içeriklerinde yapay zekâ ile üretildiğini belirtmek şeffaflık açısından önemlidir.",
              "en": "Local generation offers a privacy advantage but does not remove copyright and ethical responsibility. A model's training data may include copyrighted works; commercial use of your output depends on the model licence and the LoRAs you apply. Generating a likeness of real people, non-consensual deepfakes or misleading content can have serious legal and ethical consequences. Especially in news, advertising and public content, disclosing that an image was AI-generated matters for transparency."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Kullandığım modelin lisansını ve ticari kullanım şartlarını okudum.",
                "en": "I read the licence and commercial-use terms of every model I use."
              },
              {
                "tr": "LoRA ve topluluk modellerinin kaynağını ve eğitim verisi notlarını kontrol ettim.",
                "en": "I checked the origin and training-data notes of LoRAs and community models."
              },
              {
                "tr": "Gerçek kişilerin görüntüsünü rıza olmadan üretmiyorum; deepfake içerikte şeffaflık sağlıyorum.",
                "en": "I do not generate real people's likeness without consent and I disclose deepfakes."
              },
              {
                "tr": "İndirdiğim modellerde `.safetensors` tercih ediyor, kaynağı bilinmeyen dosyaları çalıştırmıyorum.",
                "en": "I prefer `.safetensors` and do not run files of unknown origin."
              },
              {
                "tr": "Ticari veya kamusal içerikte AI ile üretildiğini belirtiyorum.",
                "en": "I label AI-generated content in commercial or public use."
              },
              {
                "tr": "Hassas verileri içeren prompt'ları yerel servislerde tutuyor, API'yi dışarıya açmıyorum.",
                "en": "I keep prompts with sensitive data on local services and do not expose the API."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Yerel AI otomatik olarak yasal değildir",
              "en": "Local AI is not automatically legal"
            },
            "text": {
              "tr": "Teknik olarak kendi bilgisayarınızda üretim yapmak veri gizliliğini artırır; ancak model lisansı, telif hakkı, kişisel veri ve reklam/ifade hukuku yükümlülükleri devam eder. Kurumsal kullanımda hukuk ve bilgi güvenliği ekibinizle onay alın.",
              "en": "Generating on your own machine improves data privacy, but model licences, copyright, personal-data and advertising/expression law obligations remain. For organisational use, get approval from legal and information-security teams."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: kurulum, CUDA ve model hataları",
          "en": "Troubleshooting: installation, CUDA and model errors"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "Sorun",
                "Kontrol edilecekler",
                "Çözüm"
              ],
              "en": [
                "Problem",
                "What to check",
                "Fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`torch.cuda.is_available()` False",
                  "Sürücü, PyTorch CUDA tekeri, sanal ortam",
                  "Doğru PyTorch tekerleğini kur, sürücüyü güncelle"
                ],
                [
                  "ComfyUI açılmıyor",
                  "Port, bağımlılıklar, Python sürümü",
                  "`pip install -r requirements.txt`, portu kontrol et"
                ],
                [
                  "Eksik node / workflow hatası",
                  "Custom node paketi",
                  "Yalnızca güvenilir kaynaklardan eksik node'u kur"
                ],
                [
                  "AMD GPU tanınmıyor",
                  "ROCm destek listesi, sürücü",
                  "Desteklenen kart/ROCm sürümünü doğrula veya CPU kullan"
                ],
                [
                  "Model indirme çok yavaş",
                  "Dosya boyutu, disk, kaynak",
                  "Resmî model kartından tek parça indir, özeti doğrula"
                ]
              ],
              "en": [
                [
                  "`torch.cuda.is_available()` False",
                  "Driver, PyTorch CUDA wheel, virtualenv",
                  "Install the correct PyTorch wheel and update the driver"
                ],
                [
                  "ComfyUI will not start",
                  "Port, dependencies, Python version",
                  "Run `pip install -r requirements.txt` and check the port"
                ],
                [
                  "Missing node / workflow error",
                  "Custom node package",
                  "Install the missing node only from a trusted source"
                ],
                [
                  "AMD GPU not detected",
                  "ROCm support list, driver",
                  "Verify supported card/ROCm version or use CPU"
                ],
                [
                  "Model download very slow",
                  "File size, disk, source",
                  "Download a single file from the official model card and verify its checksum"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bir hata mesajını ararken model adını, ComfyUI sürümünü ve işletim sistemi/PyTorch sürümünü birlikte not edin. Forumlarda veya proje sorun takibinde aynı hatayı görmek çoğu zaman çözüme en hızlı yoldur. Hata günlüklerini paylaşmadan önce kullanıcı adı ve dosya yollarını temizleyin.",
              "en": "When searching for an error, record the model name, ComfyUI version and OS/PyTorch version together. Finding the same error in forums or the project issue tracker is usually the fastest route. Remove usernames and file paths before sharing logs."
            }
          }
        ]
      },
      {
        "id": "checklist",
        "icon": "list",
        "title": {
          "tr": "Kurulum ve üretim kontrol listesi",
          "en": "Setup and generation checklist"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "GPU/VRAM ve disk alanını kontrol ettim; CPU kullanımı için beklentimi belirledim.",
                "en": "I checked GPU/VRAM and disk space and set expectations for CPU use."
              },
              {
                "tr": "Sürücüyü ve PyTorch GPU desteğini doğruladım.",
                "en": "I verified the driver and PyTorch GPU support."
              },
              {
                "tr": "ComfyUI'yi sanal ortamda kurdum ve yalnızca `127.0.0.1` üzerinden açtım.",
                "en": "I installed ComfyUI in a virtual environment and exposed it only on `127.0.0.1`."
              },
              {
                "tr": "Model kaynağını ve lisansını kontrol ettim; `.safetensors` kullandım.",
                "en": "I verified model source and licence and used `.safetensors`."
              },
              {
                "tr": "Temel parametreleri (adım, CFG, sampler, seed, çözünürlük) tek tek test ettim.",
                "en": "I tested core parameters (steps, CFG, sampler, seed, resolution) one by one."
              },
              {
                "tr": "LoRA/ControlNet/inpainting için gerekli dosyaları doğru klasörlere koydum.",
                "en": "I placed files for LoRA/ControlNet/inpainting in the correct folders."
              },
              {
                "tr": "VRAM ve performans sorunları için `--lowvram`/çözünürlük ayarlarını denedim.",
                "en": "I tried `--lowvram`/resolution settings for VRAM and performance issues."
              },
              {
                "tr": "Telif, lisans, kişisel veri ve AI içerik etiketi kurallarını gözden geçirdim.",
                "en": "I reviewed copyright, licence, personal-data and AI-labelling rules."
              }
            ]
          },
          {
            "type": "links",
            "title": {
              "tr": "Diğer yapay zekâ rehberleri",
              "en": "Other AI guides"
            },
            "items": [
              {
                "href": "article.html?id=run-open-source-ai-locally",
                "external": false,
                "label": {
                  "tr": "Yerel açık kaynak yapay zekâ çalıştırma",
                  "en": "Running open-source AI locally"
                },
                "text": {
                  "tr": "Metin modelleri, Ollama, llama.cpp ve RAG",
                  "en": "Text models, Ollama, llama.cpp and RAG"
                }
              },
              {
                "href": "article.html?id=best-40-open-source-llms",
                "external": false,
                "label": {
                  "tr": "En iyi 40 açık kaynak LLM",
                  "en": "The best 40 open-source LLMs"
                },
                "text": {
                  "tr": "Donanımına uygun metin modeli seçimi",
                  "en": "Choosing a text model for your hardware"
                }
              }
            ]
          }
        ]
      },
      {
        "id": "video-resources",
        "icon": "clapperboard",
        "title": {
          "tr": "Videolu kaynaklar ve rehberler",
          "en": "Video sources and guides"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak ComfyUI'nin düğüm grafiği temellerini resmî kanaldan anlatır; ikinci video Türkçe olarak ücretsiz ve sınırsız ComfyUI kullanımına giriş seviyesinde bir rehber sunar.",
              "en": "Use the two videos below to follow the written steps visually. The first is the official ComfyUI channel covering node graph basics in English; the second is a Turkish beginner's guide to using ComfyUI for free and unlimited generation."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "TQhIYT1ZYGQ",
                "url": "https://www.youtube.com/watch?v=TQhIYT1ZYGQ",
                "title": {
                  "tr": "ComfyUI Tutorial for Beginners: Full Node Graph Basics (2026)",
                  "en": "ComfyUI Tutorial for Beginners: Full Node Graph Basics (2026)"
                },
                "source": {
                  "tr": "ComfyUI (İngilizce)",
                  "en": "ComfyUI (English)"
                },
                "description": {
                  "tr": "ComfyUI'nin resmî kanalından düğüm grafiği, temel iş akışı ve arayüz mantığını anlatan başlangıç rehberi.",
                  "en": "The official ComfyUI channel's beginner guide to node graphs, basic workflows and the interface."
                }
              },
              {
                "id": "KZxN0htOAp8",
                "url": "https://www.youtube.com/watch?v=KZxN0htOAp8",
                "title": {
                  "tr": "ÜCRETSİZ ve SINIRSIZ YAPAY ZEKA COMFYUI GİRİŞ SEVİYESİ REHBERİ",
                  "en": "ÜCRETSİZ ve SINIRSIZ YAPAY ZEKA COMFYUI GİRİŞ SEVİYESİ REHBERİ"
                },
                "source": {
                  "tr": "Ozan Sihay (Türkçe)",
                  "en": "Ozan Sihay (Turkish)"
                },
                "description": {
                  "tr": "Türkçe olarak ComfyUI'ye giriş seviyesinde kurulum, temel kullanım ve ücretsiz görsel üretimi anlatır.",
                  "en": "A Turkish beginner guide to ComfyUI setup, basic usage and free image generation."
                }
              }
            ]
          },
          {
            "type": "videos",
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "İki ek kaynak: ilki İngilizce olarak Linux üzerinde Flux ve Stable Diffusion 3.5'i ComfyUI ile AMD ROCm dahil ayrıntılı kurmayı gösterir; ikincisi Türkçe olarak ComfyUI'yi sıfırdan kurup ilk görseli üretmeyi anlatır.",
              "en": "Two extras: the first provides a detailed English Linux installation of Flux and Stable Diffusion 3.5 with ComfyUI, including AMD ROCm; the second is a Turkish guide to installing ComfyUI from scratch and generating a first image."
            },
            "items": [
              {
                "id": "NhGtBL4fi0c",
                "url": "https://www.youtube.com/watch?v=NhGtBL4fi0c",
                "title": {
                  "tr": "How to use ComfyUI with Flux and Stable Diffusion 3.5 on Linux. Detailed Installation including ROCm",
                  "en": "How to use ComfyUI with Flux and Stable Diffusion 3.5 on Linux. Detailed Installation including ROCm"
                },
                "source": {
                  "tr": "Next Tech and AI (İngilizce)",
                  "en": "Next Tech and AI (English)"
                },
                "description": {
                  "tr": "Linux'ta ComfyUI, Flux ve SD 3.5 kurulumunu NVIDIA ve AMD ROCm seçenekleriyle gösterir.",
                  "en": "Demonstrates ComfyUI, Flux and SD 3.5 installation on Linux with NVIDIA and AMD ROCm options."
                }
              },
              {
                "id": "hUWbsawwKic",
                "url": "https://www.youtube.com/watch?v=hUWbsawwKic",
                "title": {
                  "tr": "ComfyUI Türkçe Rehber #1 — Sıfırdan Kurulum ve İlk Görsel",
                  "en": "ComfyUI Türkçe Rehber #1 — Sıfırdan Kurulum ve İlk Görsel"
                },
                "source": {
                  "tr": "Lyda AI (Türkçe)",
                  "en": "Lyda AI (Turkish)"
                },
                "description": {
                  "tr": "Türkçe olarak sıfırdan ComfyUI kurulumunu ve ilk görsel üretimini adım adım gösterir.",
                  "en": "A Turkish step-by-step walkthrough of installing ComfyUI from scratch and generating a first image."
                }
              }
            ]
          }
        ]
      },
      {
        "id": "additional-resources",
        "icon": "link",
        "title": {
          "tr": "Ek kaynaklar ve güvenilir bağlantılar",
          "en": "Additional resources and trusted links"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "ComfyUI belgelerini, model lisanslarını ve GPU kurulum rehberlerini resmî kaynaklardan doğrulamak için aşağıdaki sekiz güvenilir bağlantıyı kullanabilirsiniz. Model indirirken mutlaka model kartındaki lisansı ve dosya kaynağını kontrol edin.",
              "en": "Use the eight trusted links below to verify ComfyUI documentation, model licences and GPU setup guides from official sources. Always check the licence and file source on the model card before downloading a model."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://github.com/Comfy-Org/ComfyUI",
                "external": true,
                "label": "ComfyUI (GitHub)",
                "text": {
                  "tr": "Düğüm tabanlı görsel üretim aracının resmî kaynak kodu ve kurulum notları.",
                  "en": "Official source code and installation notes for the node-based image generation tool."
                }
              },
              {
                "href": "https://docs.comfy.org/",
                "external": true,
                "label": "ComfyUI Documentation",
                "text": {
                  "tr": "Kurulum, iş akışları, düğümler ve API kullanımı için resmî belgeler.",
                  "en": "Official documentation for installation, workflows, nodes and API usage."
                }
              },
              {
                "href": "https://huggingface.co/docs/diffusers/index",
                "external": true,
                "label": "Hugging Face Diffusers",
                "text": {
                  "tr": "Difüzyon modellerini Python ile çalıştırma ve eğitme belgeleri.",
                  "en": "Documentation for running and training diffusion models in Python."
                }
              },
              {
                "href": "https://github.com/invoke-ai/InvokeAI",
                "external": true,
                "label": "InvokeAI (GitHub)",
                "text": {
                  "tr": "Birleşik tuval ve görsel düzenleme odaklı açık kaynak üretim arayüzü.",
                  "en": "Open-source generation interface focused on a unified canvas and visual editing."
                }
              },
              {
                "href": "https://pytorch.org/get-started/locally/",
                "external": true,
                "label": "PyTorch — Get Started",
                "text": {
                  "tr": "CPU, CUDA ve ROCm için doğru PyTorch kurulum komutunu seçme aracı.",
                  "en": "Selector for the correct PyTorch installation command for CPU, CUDA and ROCm."
                }
              },
              {
                "href": "https://rocm.docs.amd.com/en/latest/",
                "external": true,
                "label": "AMD ROCm Documentation",
                "text": {
                  "tr": "AMD GPU'lar için ROCm kurulumu, desteklenen kartlar ve uyumluluk belgeleri.",
                  "en": "ROCm installation, supported cards and compatibility documentation for AMD GPUs."
                }
              },
              {
                "href": "https://github.com/black-forest-labs/flux",
                "external": true,
                "label": "Black Forest Labs — FLUX (GitHub)",
                "text": {
                  "tr": "Flux görsel modelleri hakkında resmî depo, model kartları ve lisans bilgileri.",
                  "en": "Official repository, model cards and licence information for FLUX image models."
                }
              },
              {
                "href": "https://huggingface.co/spaces/CompVis/stable-diffusion-license",
                "external": true,
                "label": "CreativeML OpenRAIL-M License",
                "text": {
                  "tr": "Stable Diffusion ailesinin lisans metni ve kullanım kısıtları.",
                  "en": "Licence text and usage restrictions of the Stable Diffusion family."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
