window.LP.data.addApps([
  {
    "id": "ollama",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "Ollama",
    "icon": "ollama",
    "license": "MIT",
    "url": "https://ollama.com/",
    "tags": [
      "LLM",
      "Yerel model",
      "CLI"
    ],
    "summary": {
      "tr": "Açık ağırlıklı dil modellerini tek komutla indirip kendi makinenizde çalıştırmanızı sağlar.",
      "en": "Download open-weight language models and run them locally with a single command."
    },
    "description": {
      "tr": "Ollama, açık ağırlıklı dil modellerini tek bir komutla indirip yerel makinede çalıştırır. llama.cpp tabanlı çalışma zamanı GPU hızlandırmayı destekler; REST API'si sayesinde diğer uygulamalar da aynı model sunucusuna bağlanabilir.",
      "en": "Ollama downloads open-weight language models and runs them on your own machine with a single command. Its llama.cpp-based runtime supports GPU acceleration, and its REST API lets other applications share the same model server."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl -fsSL https://ollama.com/install.sh | sh",
        "hint": "script"
      },
      {
        "label": "Docker",
        "cmd": "docker run -d -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/ollama/ollama/tree/main/docs",
    "usage": {
      "tr": {
        "steps": [
          "Bir modeli indirin: ollama pull llama3.2",
          "Sohbeti başlatın: ollama run llama3.2",
          "Model sunucusu 11434 portunda REST API sunar; diğer istemcileri bu adrese yönlendirin."
        ],
        "tips": [
          {
            "cmd": "ollama list",
            "desc": "İndirilmiş modelleri listeler"
          },
          {
            "cmd": "ollama ps",
            "desc": "Bellekte yüklü modelleri gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Download a model: ollama pull llama3.2",
          "Start a chat: ollama run llama3.2",
          "The server exposes a REST API on port 11434 for other clients to connect to."
        ],
        "tips": [
          {
            "cmd": "ollama list",
            "desc": "List downloaded models"
          },
          {
            "cmd": "ollama ps",
            "desc": "Show models currently loaded in memory"
          }
        ]
      }
    }
  },
  {
    "id": "llama-cpp",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "llama.cpp",
    "license": "MIT",
    "url": "https://github.com/ggml-org/llama.cpp",
    "tags": [
      "GGUF",
      "C++",
      "Çıkarım"
    ],
    "summary": {
      "tr": "GGUF biçimindeki modelleri CPU ve GPU üzerinde verimli çalıştıran temel çıkarım motoru.",
      "en": "The foundational inference engine for running GGUF models efficiently on CPUs and GPUs."
    },
    "description": {
      "tr": "llama.cpp, C ve C++ ile yazılmış düşük seviyeli bir dil modeli çıkarım motorudur. GGUF biçimini ve çeşitli nicemleme yöntemlerini destekler; CPU üzerinde çalışabildiği gibi Vulkan, CUDA ve Metal arka uçlarıyla hızlandırılabilir. Birçok yerel LLM uygulamasının temelinde bu motor bulunur.",
      "en": "llama.cpp is a low-level language model inference engine written in C and C++. It supports the GGUF format and several quantisation methods, running on CPUs as well as being accelerated through Vulkan, CUDA, and Metal backends. Many local LLM applications build on this engine."
    },
    "install": [
      {
        "label": "Kaynaktan derleme",
        "cmd": "git clone https://github.com/ggml-org/llama.cpp && cd llama.cpp && cmake -B build && cmake --build build --config Release",
        "hint": "source"
      },
      {
        "label": "Docker",
        "cmd": "docker run -p 8080:8080 -v ~/.cache/llama.cpp:/models ghcr.io/ggml-org/llama.cpp:server -m /models/model.gguf --host 0.0.0.0 --port 8080",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/ggml-org/llama.cpp/tree/master/docs",
    "usage": {
      "tr": {
        "steps": [
          "Kaynaktan derleyin veya Docker imajını kullanın.",
          "Hugging Face'ten GGUF biçiminde bir model indirin.",
          "Etkileşimli sohbet için ./build/bin/llama-cli -m model.gguf komutunu çalıştırın.",
          "API sunucusu için ./build/bin/llama-server -m model.gguf komutunu kullanın."
        ],
        "tips": [
          {
            "cmd": "-ngl 99",
            "desc": "Model katmanlarının tamamını GPU'ya taşır"
          },
          {
            "cmd": "./build/bin/llama-bench",
            "desc": "Donanımınızda çıkarım hızını ölçer"
          }
        ]
      },
      "en": {
        "steps": [
          "Build from source or use the Docker image.",
          "Download a model in GGUF format from Hugging Face.",
          "Run ./build/bin/llama-cli -m model.gguf for an interactive chat.",
          "Use ./build/bin/llama-server -m model.gguf to serve an API."
        ],
        "tips": [
          {
            "cmd": "-ngl 99",
            "desc": "Offload all model layers to the GPU"
          },
          {
            "cmd": "./build/bin/llama-bench",
            "desc": "Measure inference speed on your hardware"
          }
        ]
      }
    }
  },
  {
    "id": "localai",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "LocalAI",
    "license": "MIT",
    "url": "https://localai.io/",
    "tags": [
      "API",
      "OpenAI uyumlu",
      "Docker"
    ],
    "summary": {
      "tr": "Kendi sunucunuzda OpenAI uyumlu API sunan, çoklu model destekli açık kaynak çalışma zamanı.",
      "en": "A self-hosted, multi-model runtime that serves an OpenAI-compatible API."
    },
    "description": {
      "tr": "LocalAI, OpenAI API'siyle uyumlu uç noktalar sunan kendi kendine barındırılan bir çıkarım sunucusudur. Metin, görsel ve ses modellerini destekler; GPU gerektirmeden CPU üzerinde de çalışabilir ve mevcut istemcilerle doğrudan konuşabilir.",
      "en": "LocalAI is a self-hosted inference server that exposes OpenAI-compatible endpoints. It supports text, image, and audio models, can run on CPUs without a GPU, and works directly with existing client libraries."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name local-ai -p 8080:8080 -v local-ai-models:/models localai/localai:latest-cpu",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://localai.io/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Konteyneri başlatın ve tarayıcıda http://localhost:8080 adresini açın.",
          "Model galerisinden kullanmak istediğiniz modeli kurun.",
          "Uygulamalarınızı http://localhost:8080/v1 adresine yönlendirin.",
          "Chat completions isteklerini OpenAI istemcileriyle gönderin."
        ],
        "tips": [
          {
            "cmd": "curl http://localhost:8080/v1/models",
            "desc": "Kurulu modelleri listeler"
          },
          {
            "cmd": "/v1/chat/completions",
            "desc": "OpenAI uyumlu sohbet uç noktası"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the container and open http://localhost:8080 in a browser.",
          "Install the model you want from the model gallery.",
          "Point your applications at http://localhost:8080/v1.",
          "Send chat completion requests with OpenAI client libraries."
        ],
        "tips": [
          {
            "cmd": "curl http://localhost:8080/v1/models",
            "desc": "List installed models"
          },
          {
            "cmd": "/v1/chat/completions",
            "desc": "OpenAI-compatible chat endpoint"
          }
        ]
      }
    }
  },
  {
    "id": "open-webui",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "Open WebUI",
    "license": "BSD-3-Clause",
    "url": "https://openwebui.com/",
    "tags": [
      "Sohbet",
      "Web arayüzü",
      "Ollama"
    ],
    "summary": {
      "tr": "Ollama ve OpenAI uyumlu sunuculara bağlanan, tarayıcıda çalışan zengin sohbet arayüzü.",
      "en": "A feature-rich browser chat interface for Ollama and OpenAI-compatible servers."
    },
    "description": {
      "tr": "Open WebUI, yerel dil modelleri için çok kullanıcılı bir web sohbet arayüzüdür. Ollama ve OpenAI uyumlu uç noktalara bağlanır; belge yükleme, sohbet geçmişi, roller ve model yönetimi gibi özellikler sunar. Veriler kendi sunucunuzda kalır.",
      "en": "Open WebUI is a multi-user web chat interface for local language models. It connects to Ollama and OpenAI-compatible endpoints and offers document upload, chat history, roles, and model management. Your data stays on your own server."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main",
        "hint": "docker",
        "note": {
          "tr": "Konteyner 3000 portunu kullanır ve host makinedeki Ollama sunucusuna host.docker.internal üzerinden erişir.",
          "en": "The container listens on port 3000 and reaches a host-side Ollama server through host.docker.internal."
        }
      }
    ],
    "type": "Web",
    "docsUrl": "https://docs.openwebui.com/",
    "usage": {
      "tr": {
        "steps": [
          "Konteyneri başlatın ve http://localhost:3000 adresini açın.",
          "İlk hesabı yönetici olarak oluşturun.",
          "Ayarlar bölümünden Ollama bağlantısını doğrulayıp bir model seçin.",
          "Yeni sohbet başlatın; isterseniz belge yükleyip içeriği hakkında soru sorun."
        ],
        "tips": [
          {
            "cmd": "ollama pull qwen2.5",
            "desc": "Arayüzde kullanılacak modeli indirir"
          },
          {
            "cmd": "Belge yükleme",
            "desc": "PDF veya metin dosyalarını sohbete ekleyerek soru sorabilirsiniz"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the container and open http://localhost:3000.",
          "Create the first account as the administrator.",
          "Confirm the Ollama connection in settings and pick a model.",
          "Start a new chat; optionally upload a document and ask questions about it."
        ],
        "tips": [
          {
            "cmd": "ollama pull qwen2.5",
            "desc": "Download a model to use in the interface"
          },
          {
            "cmd": "Document upload",
            "desc": "Attach PDFs or text files and ask questions about them"
          }
        ]
      }
    }
  },
  {
    "id": "comfyui",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "ComfyUI",
    "license": "GPL-3.0",
    "url": "https://github.com/comfyanonymous/ComfyUI",
    "tags": [
      "Görsel üretim",
      "Düğüm tabanlı",
      "Stable Diffusion"
    ],
    "summary": {
      "tr": "Görsel üretim modellerini düğüm tabanlı akışlarla çalıştıran esnek arayüz.",
      "en": "A flexible node-based interface for running image generation models."
    },
    "description": {
      "tr": "ComfyUI, görsel üretim modellerini düğüm tabanlı bir grafik üzerinden çalıştırmanızı sağlar. Akışları kaydedip paylaşabilir, ControlNet, LoRA ve video modellerini aynı çalışma alanında birleştirebilirsiniz. Ağırlıklı olarak Stable Diffusion ve türevleriyle kullanılır.",
      "en": "ComfyUI lets you run image generation models through a node-based graph. Workflows can be saved and shared, and ControlNet, LoRA, and video models can be combined in the same canvas. It is mainly used with Stable Diffusion and its derivatives."
    },
    "install": [
      {
        "label": "Python ortamı",
        "cmd": "git clone https://github.com/comfyanonymous/ComfyUI.git && cd ComfyUI && python3 -m venv .venv && source .venv/bin/activate && pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements.txt",
        "hint": "pip",
        "note": {
          "tr": "Bu komut PyTorch'un CPU sürümünü kurar. NVIDIA ekran kartı için PyTorch kurulum adresini resmî belgelerdeki CUDA sürümüyle değiştirin.",
          "en": "This command installs the CPU build of PyTorch. For an NVIDIA GPU, switch the PyTorch index URL to the CUDA build listed in the official documentation."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.comfy.org/",
    "usage": {
      "tr": {
        "steps": [
          "Kurulum klasöründe sanal ortamı etkinleştirip python main.py komutunu çalıştırın.",
          "Tarayıcıda http://127.0.0.1:8188 adresini açın.",
          "Model dosyalarını models/checkpoints klasörüne kopyalayın.",
          "Hazır bir akış yükleyip Queue Prompt ile üretimi başlatın."
        ],
        "tips": [
          {
            "cmd": "python main.py --lowvram",
            "desc": "Düşük bellekli ekran kartları için bellek kullanımını azaltır"
          },
          {
            "cmd": "Akışı kaydet",
            "desc": "Üretim grafiğini JSON olarak dışa aktarıp paylaşabilirsiniz"
          }
        ]
      },
      "en": {
        "steps": [
          "Activate the virtual environment in the install folder and run python main.py.",
          "Open http://127.0.0.1:8188 in a browser.",
          "Copy model files into the models/checkpoints folder.",
          "Load a ready-made workflow and start generation with Queue Prompt."
        ],
        "tips": [
          {
            "cmd": "python main.py --lowvram",
            "desc": "Reduce memory use for GPUs with less VRAM"
          },
          {
            "cmd": "Save workflow",
            "desc": "Export the graph as JSON to share it"
          }
        ]
      }
    }
  },
  {
    "id": "invokeai",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "InvokeAI",
    "license": "Apache-2.0",
    "url": "https://www.invoke.com/",
    "tags": [
      "Görsel üretim",
      "Tuval",
      "Web arayüzü"
    ],
    "summary": {
      "tr": "Tuval tabanlı düzenleme araçlarıyla gelen, kendi kendine barındırılan görsel üretim stüdyosu.",
      "en": "A self-hosted image generation studio with canvas-based editing tools."
    },
    "description": {
      "tr": "InvokeAI; metinden görsel üretme, iç boyama ve tuval üzerinde düzenleme araçlarını tek bir web arayüzünde toplar. Modelleri kütüphanesinden yönetir, iş akışlarını düğümlerle genişletir ve tüm verileri yerel makinede tutar.",
      "en": "InvokeAI brings text-to-image generation, inpainting, and canvas editing together in one web interface. It manages models in a built-in library, extends workflows with nodes, and keeps all data on the local machine."
    },
    "install": [
      {
        "label": "Python ortamı",
        "cmd": "python3 -m venv invokeai-venv && source invokeai-venv/bin/activate && pip install invokeai && invokeai-web",
        "hint": "pip"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invoke-ai.github.io/InvokeAI/",
    "usage": {
      "tr": {
        "steps": [
          "Kurulum komutunu çalıştırın; son adım web arayüzünü başlatır.",
          "Tarayıcıda http://localhost:9090 adresini açın.",
          "Model Yöneticisi'nden bir Stable Diffusion modeli ekleyin.",
          "Üretim sekmesinde isteminizi yazın veya tuvalde düzenlemeye başlayın."
        ],
        "tips": [
          {
            "cmd": "invokeai-web --help",
            "desc": "Port ve veri klasörü seçeneklerini gösterir"
          },
          {
            "cmd": "Model Yöneticisi",
            "desc": "İndirilen modelleri tarar ve kütüphaneye ekler"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the install command; the last step starts the web interface.",
          "Open http://localhost:9090 in a browser.",
          "Add a Stable Diffusion model from the Model Manager.",
          "Type a prompt in the Generate tab or start editing on the canvas."
        ],
        "tips": [
          {
            "cmd": "invokeai-web --help",
            "desc": "Show port and data directory options"
          },
          {
            "cmd": "Model Manager",
            "desc": "Scan downloaded models and add them to the library"
          }
        ]
      }
    }
  },
  {
    "id": "whisper",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "Whisper",
    "license": "MIT",
    "url": "https://github.com/openai/whisper",
    "tags": [
      "Konuşma tanıma",
      "Altyazı",
      "Çeviri"
    ],
    "summary": {
      "tr": "Ses kayıtlarını Türkçe dahil birçok dilde yazıya döken açık kaynak konuşma tanıma modeli.",
      "en": "An open-source speech recognition model that transcribes recordings in many languages, including Turkish."
    },
    "description": {
      "tr": "Whisper, konuşma tanıma ve çeviri için eğitilmiş açık kaynak bir model ailesidir. Ses dosyalarını altyazıya dönüştürebilir, dili otomatik algılayabilir ve farklı boyutlardaki modellerle donanımınıza göre denge kurabilir. Komut satırı aracı olarak veya Python kütüphanesiyle kullanılır.",
      "en": "Whisper is a family of open-source speech recognition models trained for transcription and translation. It can turn audio files into subtitles, detect the spoken language automatically, and scale from tiny to large models to match your hardware. It works as a command-line tool or Python library."
    },
    "install": [
      {
        "label": "Python ortamı",
        "cmd": "python3 -m venv whisper-venv && source whisper-venv/bin/activate && pip install openai-whisper",
        "hint": "pip",
        "note": {
          "tr": "Whisper ses dosyalarını çözmek için ffmpeg ister. Kurulu değilse sudo apt install ffmpeg komutunu çalıştırın.",
          "en": "Whisper needs ffmpeg to decode audio files. If it is missing, run sudo apt install ffmpeg."
        }
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/openai/whisper",
    "usage": {
      "tr": {
        "steps": [
          "Sanal ortamı etkinleştirip ffmpeg'in kurulu olduğundan emin olun.",
          "whisper ses.mp3 --model small --language Turkish --output_format srt komutunu çalıştırın.",
          "Oluşan .srt altyazı dosyasını video oynatıcınıza ekleyin."
        ],
        "tips": [
          {
            "cmd": "--task translate",
            "desc": "Konuşmayı İngilizceye çevirerek yazıya döker"
          },
          {
            "cmd": "--model medium",
            "desc": "Daha yavaş ama daha doğru sonuç verir"
          }
        ]
      },
      "en": {
        "steps": [
          "Activate the virtual environment and make sure ffmpeg is installed.",
          "Run whisper audio.mp3 --model small --output_format srt.",
          "Load the generated .srt subtitle file in your video player."
        ],
        "tips": [
          {
            "cmd": "--task translate",
            "desc": "Transcribe speech translated into English"
          },
          {
            "cmd": "--model medium",
            "desc": "Slower, but more accurate"
          }
        ]
      }
    }
  },
  {
    "id": "text-generation-webui",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "Text Generation WebUI",
    "license": "AGPL-3.0",
    "url": "https://github.com/oobabooga/text-generation-webui",
    "tags": [
      "LLM",
      "Web arayüzü",
      "Eklenti"
    ],
    "summary": {
      "tr": "Birçok model biçimini destekleyen, eklentilerle genişletilebilen yerel LLM web arayüzü.",
      "en": "A local LLM web interface supporting many model formats and a plugin system."
    },
    "description": {
      "tr": "Text Generation WebUI (oobabooga), GGUF, EXL2 ve Transformers modellerini tek arayüzden çalıştırmanızı sağlar. Karakter sohbetleri, belge tabanlı soru cevap, eklenti sistemi ve OpenAI uyumlu API sunar. Kurulum betiği gerekli Python ortamını kendisi hazırlar.",
      "en": "Text Generation WebUI (oobabooga) runs GGUF, EXL2, and Transformers models from a single interface. It offers character chats, document-based question answering, a plugin system, and an OpenAI-compatible API. Its install script sets up the required Python environment itself."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "git clone https://github.com/oobabooga/text-generation-webui.git && cd text-generation-webui && ./start_linux.sh",
        "hint": "script"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/oobabooga/text-generation-webui/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Kurulum betiğini çalıştırın ve ilk açılışta gereken bileşenlerin kurulmasını bekleyin.",
          "Tarayıcıda açılan arayüzde Model sekmesinden bir model indirin veya dosya yolu gösterin.",
          "Load düğmesiyle modeli yükleyip Chat sekmesinden sohbete başlayın."
        ],
        "tips": [
          {
            "cmd": "./start_linux.sh --api",
            "desc": "OpenAI uyumlu API'yi de etkinleştirir"
          },
          {
            "cmd": "Eklentiler",
            "desc": "Sohbet ve belge araçlarını Eklentiler sekmesinden açın"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the install script and wait for dependencies to finish installing on first launch.",
          "In the browser interface, download a model or point to a local file from the Model tab.",
          "Press Load and start chatting from the Chat tab."
        ],
        "tips": [
          {
            "cmd": "./start_linux.sh --api",
            "desc": "Also enable the OpenAI-compatible API"
          },
          {
            "cmd": "Extensions",
            "desc": "Enable chat and document tools from the Extensions tab"
          }
        ]
      }
    }
  },
  {
    "id": "koboldcpp",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "KoboldCpp",
    "license": "AGPL-3.0",
    "url": "https://github.com/LostRuins/koboldcpp",
    "tags": [
      "LLM",
      "GGUF",
      "llama.cpp"
    ],
    "summary": {
      "tr": "llama.cpp tabanlı modelleri tek çalıştırılabilir dosyayla sunan taşınabilir çıkarım aracı.",
      "en": "A portable, single-file inference engine based on llama.cpp for running GGUF language models."
    },
    "description": {
      "tr": "KoboldCpp, GGUF biçimindeki modelleri ek bağımlılık gerektirmeden çalıştırır ve tarayıcı tabanlı bir sohbet arayüzü sunar. CPU ve GPU hızlandırma seçenekleriyle yerel yazarlık ve rol yapma senaryolarında popülerdir.",
      "en": "KoboldCpp runs GGUF models without extra dependencies and includes a browser-based chat interface. It is popular for local writing and roleplay scenarios with CPU and GPU acceleration."
    },
    "install": [
      {
        "label": "İkili dosya indirme",
        "cmd": "curl -L https://github.com/LostRuins/koboldcpp/releases/latest/download/koboldcpp-linux-x64 -o koboldcpp && chmod +x koboldcpp && sudo install koboldcpp /usr/local/bin/koboldcpp",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/LostRuins/koboldcpp",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `koboldcpp` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "koboldcpp --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `koboldcpp` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "koboldcpp --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "vllm",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "vLLM",
    "license": "Apache-2.0",
    "url": "https://docs.vllm.ai/",
    "tags": [
      "LLM",
      "Sunucu",
      "GPU"
    ],
    "summary": {
      "tr": "Yüksek verimli LLM çıkarımı ve sunucusu için PagedAttention tabanlı motor.",
      "en": "A high-throughput LLM inference and serving engine built around PagedAttention."
    },
    "description": {
      "tr": "vLLM, OpenAI uyumlu API sunarak dil modellerini çok sayıda eşzamanlı isteğe yanıt verecek şekilde çalıştırır. GPU bellek kullanımını verimli yönetir; yerel model sunucusu ve üretim ortamı için uygundur.",
      "en": "vLLM serves language models behind an OpenAI-compatible API with high concurrency and efficient GPU memory usage. It suits both local model servers and production deployments."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install vllm",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.vllm.ai/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `vllm serve` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "vllm serve model-adi",
            "desc": "Modeli API sunucusu olarak başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `vllm serve` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "vllm serve model-adi",
            "desc": "Start a model as an API server"
          }
        ]
      }
    }
  },
  {
    "id": "jan",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "Jan",
    "license": "Apache-2.0",
    "url": "https://jan.ai/",
    "tags": [
      "LLM",
      "Masaüstü",
      "Çevrimdışı"
    ],
    "summary": {
      "tr": "Yerel dil modellerini indirip sohbet etmenizi sağlayan, çevrimdışı çalışabilen masaüstü istemcisi.",
      "en": "A desktop client for downloading and chatting with local language models completely offline."
    },
    "description": {
      "tr": "Jan, Llama ve Mistral gibi açık modelleri dahili model deposundan indirir ve kendi makinenizdeki bir OpenAI uyumlu sunucu üzerinden çalıştırır. Sohbet geçmişi yerelde kalır ve eklentilerle yetenekleri genişletilebilir.",
      "en": "Jan downloads open models such as Llama and Mistral from its model hub and runs them through a local OpenAI-compatible server. Chat history stays on-device and extensions add capabilities."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub ai.jan.Jan",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://jan.ai/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `jan` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "jan",
            "desc": "Jan uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `jan` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "jan",
            "desc": "Launch Jan from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "librechat",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "LibreChat",
    "license": "MIT",
    "url": "https://www.librechat.ai/",
    "tags": [
      "Sohbet",
      "Çoklu model",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Birden fazla yapay zekâ sağlayıcısını tek arayüzde birleştiren, kendi sunucunuzda çalışabilen sohbet platformu.",
      "en": "A self-hostable chat platform that unifies multiple AI providers behind one interface."
    },
    "description": {
      "tr": "LibreChat; OpenAI, Anthropic, Google ve yerel modellerle konuşmanıza, sohbet geçmişini kalıcı tutmanıza ve eklentiler kullanmanıza olanak tanır. Docker ile kendi sunucunuzda çalıştırarak verilerinizi kontrol altında tutabilirsiniz.",
      "en": "LibreChat lets you chat with OpenAI, Anthropic, Google, and local models while keeping history persistent and enabling plugins. Running it with Docker keeps your data under your control."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name librechat -p 3080:3080 ghcr.io/danny-avila/librechat:latest",
        "hint": "docker"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.librechat.ai/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `http://localhost:3080` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f librechat",
            "desc": "Sunucu günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `http://localhost:3080` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "docker logs -f librechat",
            "desc": "Follow the server logs"
          }
        ]
      }
    }
  },
  {
    "id": "alpaca",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "Alpaca",
    "license": "GPL-3.0",
    "url": "https://flathub.org/apps/com.jeffser.Alpaca",
    "tags": [
      "LLM",
      "GNOME",
      "Yerel"
    ],
    "summary": {
      "tr": "GNOME masaüstü için yerel modelleri indirip sohbet etmeyi sağlayan sade istemci.",
      "en": "A clean GNOME client for downloading and chatting with local language models."
    },
    "description": {
      "tr": "Alpaca, llama.cpp tabanlı modelleri uygulama içinden indirip sohbet başlatmanıza olanak tanır; çoklu konuşma, model parametreleri ve sistem istemleri sunar. GNOME ve Libadwaita ile uyumlu modern bir arayüze sahiptir.",
      "en": "Alpaca downloads llama.cpp-based models from within the app and starts chats with multiple conversations, model parameters, and system prompts. Its interface follows GNOME and Libadwaita conventions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.jeffser.Alpaca",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://flathub.org/apps/com.jeffser.Alpaca",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `alpaca` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "alpaca",
            "desc": "Alpaca uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `alpaca` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "alpaca",
            "desc": "Launch Alpaca from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "sillytavern",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "SillyTavern",
    "license": "AGPL-3.0",
    "url": "https://sillytavern.app/",
    "tags": [
      "Sohbet",
      "Karakter",
      "Yerel"
    ],
    "summary": {
      "tr": "Yerel ve uzak dil modelleriyle karakter kartı tabanlı sohbetler için gelişmiş arayüz.",
      "en": "An advanced interface for character-card roleplay and interactive stories with local or remote LLMs."
    },
    "description": {
      "tr": "SillyTavern; karakter kartları, dünya bilgisi, grup sohbetleri ve çoklu model arka uçları desteğiyle yaratıcı yazarlık ve rol yapma deneyimini zenginleştirir. Kendi bilgisayarınızda çalışır ve verilerinizi yerelde tutar.",
      "en": "SillyTavern enriches creative writing and roleplay with character cards, lorebooks, group chats, and multiple model backends. It runs on your own computer and keeps data local."
    },
    "install": [
      {
        "label": "Kaynaktan kurulum",
        "cmd": "git clone https://github.com/SillyTavern/SillyTavern -b release ~/SillyTavern && cd ~/SillyTavern && ./start.sh",
        "hint": "script"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://sillytavern.app/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `cd ~/SillyTavern && ./start.sh` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cd ~/SillyTavern && ./start.sh",
            "desc": "Sunucuyu yeniden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `cd ~/SillyTavern && ./start.sh` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "cd ~/SillyTavern && ./start.sh",
            "desc": "Start the server again"
          }
        ]
      }
    }
  },
  {
    "id": "stable-diffusion-webui",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "Stable Diffusion WebUI",
    "license": "AGPL-3.0",
    "url": "https://github.com/AUTOMATIC1111/stable-diffusion-webui",
    "tags": [
      "Görsel üretme",
      "Stable Diffusion",
      "Web arayüzü"
    ],
    "summary": {
      "tr": "Stable Diffusion modelleriyle görsel üretmek için en yaygın kullanılan tarayıcı arayüzü.",
      "en": "The most widely used browser interface for generating images with Stable Diffusion models."
    },
    "description": {
      "tr": "AUTOMATIC1111 WebUI; metinden görsel üretme, görselden görsele dönüştürme, inpaint ve ControlNet gibi gelişmiş araçları tek bir sekmeli arayüzde sunar. Eklentilerle yeni modeller ve araçlar eklenebilir.",
      "en": "AUTOMATIC1111 WebUI offers text-to-image, image-to-image, inpainting, and ControlNet tools in one tabbed interface, with extensions for adding models and workflows."
    },
    "install": [
      {
        "label": "Depoyu klonla",
        "cmd": "git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui.git ~/stable-diffusion-webui",
        "hint": "script"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/AUTOMATIC1111/stable-diffusion-webui",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `cd ~/stable-diffusion-webui && ./webui.sh` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cd ~/stable-diffusion-webui && ./webui.sh",
            "desc": "Web arayüzünü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `cd ~/stable-diffusion-webui && ./webui.sh` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "cd ~/stable-diffusion-webui && ./webui.sh",
            "desc": "Launch the web interface"
          }
        ]
      }
    }
  },
  {
    "id": "fooocus",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "Fooocus",
    "license": "GPL-3.0",
    "url": "https://github.com/lllyasviel/Fooocus",
    "tags": [
      "Görsel üretme",
      "SDXL",
      "Kolay"
    ],
    "summary": {
      "tr": "SDXL modellerini karmaşık ayar gerektirmeden kullanmayı amaçlayan sade görsel üretim arayüzü.",
      "en": "An image generation UI built around SDXL that aims to work well with almost no manual tuning."
    },
    "description": {
      "tr": "Fooocus, en iyi çalışan varsayılan ayarlarla gelir; stil seçenekleri, otomatik vaat ve prompt iyileştirme sunar. Yeni başlayanların kaliteli görseller üretmesini kolaylaştırmak için tasarlanmıştır.",
      "en": "Fooocus ships with well-chosen defaults, style presets, and automatic prompt enhancement. It is designed to make high-quality image generation approachable for newcomers."
    },
    "install": [
      {
        "label": "Depoyu klonla",
        "cmd": "git clone https://github.com/lllyasviel/Fooocus.git ~/Fooocus",
        "hint": "script"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/lllyasviel/Fooocus",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `cd ~/Fooocus && python3 entry_with_update.py` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cd ~/Fooocus && python3 entry_with_update.py",
            "desc": "Arayüzü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `cd ~/Fooocus && python3 entry_with_update.py` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "cd ~/Fooocus && python3 entry_with_update.py",
            "desc": "Launch the interface"
          }
        ]
      }
    }
  },
  {
    "id": "sd-next",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "SD.Next",
    "license": "Apache-2.0",
    "url": "https://github.com/vladmandic/automatic",
    "tags": [
      "Görsel üretme",
      "Stable Diffusion",
      "Deneysel"
    ],
    "summary": {
      "tr": "Yeni model mimarilerini ve deneysel özellikleri hızla destekleyen Stable Diffusion arayüzü.",
      "en": "A feature-rich Stable Diffusion interface that quickly adopts new model architectures and experimental features."
    },
    "description": {
      "tr": "SD.Next, AUTOMATIC1111 projesinden türeyen ve modern diffusers kütüphanesiyle çalışan gelişmiş bir arayüzdür. Flux, SDXL ve yeni nesil modellerle uyumluluk ile gelişmiş bellek optimizasyonları sunar.",
      "en": "SD.Next grew out of AUTOMATIC1111 and runs on the modern diffusers library, adding compatibility with Flux, SDXL, and newer architectures plus advanced memory optimisations."
    },
    "install": [
      {
        "label": "Depoyu klonla",
        "cmd": "git clone https://github.com/vladmandic/automatic.git ~/sd-next",
        "hint": "script"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/vladmandic/automatic",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `cd ~/sd-next && ./webui.sh` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cd ~/sd-next && ./webui.sh",
            "desc": "Arayüzü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `cd ~/sd-next && ./webui.sh` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "cd ~/sd-next && ./webui.sh",
            "desc": "Launch the interface"
          }
        ]
      }
    }
  },
  {
    "id": "jupyterlab",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "JupyterLab",
    "license": "BSD-3-Clause",
    "url": "https://jupyter.org/",
    "tags": [
      "Not defteri",
      "Veri bilimi",
      "Python"
    ],
    "summary": {
      "tr": "Etkileşimli not defterleri, terminaller ve veri görselleştirme için modern web tabanlı çalışma ortamı.",
      "en": "A web-based interactive development environment for notebooks, code, and data visualization."
    },
    "description": {
      "tr": "JupyterLab; çoklu sekme ve bölmelerde Python, R ve Julia kodlarını çalıştırmanıza, çıktıları ve grafikleri belge içinde tutmanıza olanak tanır. Eklentilerle IDE benzeri deneyim kazanır.",
      "en": "JupyterLab lets you run Python, R, and Julia code in tabbed, split notebooks with inline outputs and charts. Extensions add an IDE-like experience."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install jupyterlab",
        "hint": "pip"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://jupyter.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `jupyter lab` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "jupyter lab",
            "desc": "Tarayıcıda JupyterLab arayüzünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `jupyter lab` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "jupyter lab",
            "desc": "Open the JupyterLab interface in a browser"
          }
        ]
      }
    }
  },
  {
    "id": "label-studio",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "Label Studio",
    "license": "Apache-2.0",
    "url": "https://labelstud.io/",
    "tags": [
      "Etiketleme",
      "Veri",
      "Eğitim"
    ],
    "summary": {
      "tr": "Görsel, metin, ses ve video verilerini etiketlemek için çok modlu açık kaynak araç.",
      "en": "A multi-modal open-source data labelling tool for images, text, audio, and video."
    },
    "description": {
      "tr": "Label Studio; görsel sınıflandırma, nesne tespiti, metin işaretleme ve ses transkripsiyonu gibi görevler için özelleştirilebilir arayüzler sunar. Etiketleri makine öğrenmesi modelleriyle önceden doldurmak mümkündür.",
      "en": "Label Studio provides configurable interfaces for image classification, object detection, text annotation, and audio transcription. Labels can be pre-filled with machine learning models."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install label-studio",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://labelstud.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `label-studio` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "label-studio start",
            "desc": "Etiketleme sunucusunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `label-studio` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "label-studio start",
            "desc": "Start the labelling server"
          }
        ]
      }
    }
  },
  {
    "id": "dvc",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "DVC",
    "license": "Apache-2.0",
    "url": "https://dvc.org/",
    "tags": [
      "Veri sürümleme",
      "MLOps",
      "Git"
    ],
    "summary": {
      "tr": "Veri kümelerini ve makine öğrenmesi modellerini Git ile sürümlemek için araç.",
      "en": "A data version control tool that brings Git-like workflows to datasets and machine learning models."
    },
    "description": {
      "tr": "DVC büyük veri dosyalarını Git dışında depolar, küçük metin işaretçilerini depoya ekler ve deneyleri izler. Böylece model ve veri değişiklikleri tekrarlanabilir biçimde izlenebilir.",
      "en": "DVC stores large data files outside Git while committing small pointer files, and tracks experiments. This makes model and data changes reproducible over time."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install dvc",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://dvc.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `dvc` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "dvc init",
            "desc": "Depoda DVC'yi başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `dvc` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "dvc init",
            "desc": "Initialise DVC in a repository"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "gpt4all",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "GPT4All",
    "license": "MIT",
    "url": "https://www.nomic.ai/gpt4all",
    "tags": [
      "LLM",
      "Yerel model",
      "Çevrimdışı"
    ],
    "summary": {
      "tr": "İnternet bağlantısı olmadan kendi bilgisayarınızda açık ağırlıklı dil modelleriyle sohbet etmenizi sağlar.",
      "en": "Lets you chat with open-weight language models on your own computer without an internet connection."
    },
    "description": {
      "tr": "GPT4All, llama.cpp tabanlı çalışma zamanıyla GGUF modellerini CPU ve GPU üzerinde çalıştırır. Masaüstü istemcisi model indirme, belge tabanlı soru-cevap ve yerel API erişimi sunar.",
      "en": "GPT4All runs GGUF models on CPU and GPU through a llama.cpp-based runtime. Its desktop client offers model downloads, document-based question answering, and local API access."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install gpt4all",
        "hint": "pip"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.nomic.ai/gpt4all",
    "usage": {
      "tr": {
        "steps": [
          "Python paketini kurduktan sonra GPT4All istemcisini başlatın veya model dosyalarını `~/.cache/gpt4all` altında yönetin.",
          "İlk açılışta donanımınıza uygun küçük bir model indirip yerel sohbeti başlatın."
        ],
        "tips": [
          {
            "cmd": "python -m gpt4all",
            "desc": "Yerel model arayüzünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing the Python package, start the GPT4All client or manage model files under `~/.cache/gpt4all`.",
          "On first launch, download a small model suited to your hardware and start a local chat."
        ],
        "tips": [
          {
            "cmd": "python -m gpt4all",
            "desc": "Opens the local model interface"
          }
        ]
      }
    }
  },
  {
    "id": "llamafile",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "llamafile",
    "license": "Apache-2.0",
    "url": "https://github.com/Mozilla-Ocho/llamafile",
    "tags": [
      "LLM",
      "Tek dosya",
      "GGUF"
    ],
    "summary": {
      "tr": "Model ağırlıklarını ve çalışma zamanını tek bir taşınabilir dosyada birleştiren yerel LLM çalıştırıcısı.",
      "en": "A local LLM runner that bundles model weights and the runtime into a single portable file."
    },
    "description": {
      "tr": "Mozilla'nın geliştirdiği llamafile, llama.cpp'yi tek çalıştırılabilir dosyaya paketler. Ek kurulum gerektirmeden bir GGUF modelini komut satırından veya yerleşik web arayüzüyle çalıştırabilirsiniz.",
      "en": "Developed by Mozilla, llamafile packages llama.cpp into a single executable. You can run a GGUF model from the command line or through its built-in web interface without extra dependencies."
    },
    "install": [
      {
        "label": "İkili dosya indirme",
        "cmd": "curl -LO https://github.com/Mozilla-Ocho/llamafile/releases/latest/download/llamafile && chmod +x llamafile",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/Mozilla-Ocho/llamafile/blob/main/docs/llamafile.md",
    "usage": {
      "tr": {
        "steps": [
          "İndirdiğiniz `llamafile` dosyasını çalıştırılabilir yapın ve bir GGUF modeliyle birlikte çalıştırın.",
          "Tarayıcıda açılan yerel adresi kullanarak sohbet arayüzüne erişin."
        ],
        "tips": [
          {
            "cmd": "./llamafile -m model.gguf --server",
            "desc": "Yerel web sohbet sunucusunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Make the downloaded `llamafile` executable and run it together with a GGUF model.",
          "Open the local address shown in your browser to use the chat interface."
        ],
        "tips": [
          {
            "cmd": "./llamafile -m model.gguf --server",
            "desc": "Starts the local web chat server"
          }
        ]
      }
    }
  },
  {
    "id": "sglang",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "SGLang",
    "license": "Apache-2.0",
    "url": "https://github.com/sgl-project/sglang",
    "tags": [
      "LLM",
      "Sunucu",
      "Python"
    ],
    "summary": {
      "tr": "Yüksek verimli dil modeli çıkarımı ve çoklu istek sunuculuğu için açık kaynak çalışma zamanı.",
      "en": "An open-source runtime for high-throughput language model inference and batched serving."
    },
    "description": {
      "tr": "SGLang, RadixAttention gibi optimizasyonlarla çoklu istekleri verimli biçimde işler. OpenAI uyumlu API sunucusu sayesinde yerel modelleri diğer uygulamalara tek adresten bağlayabilirsiniz.",
      "en": "SGLang processes concurrent requests efficiently using optimisations such as RadixAttention. Its OpenAI-compatible API server exposes local models to other applications from a single endpoint."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install sglang[all]",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.sglang.ai/",
    "usage": {
      "tr": {
        "steps": [
          "Paketi GPU sürücüleriyle uyumlu bir Python ortamına kurun.",
          "Model yolunu ve portu belirterek sunucuyu başlatın; OpenAI uyumlu uç noktaya istek gönderin."
        ],
        "tips": [
          {
            "cmd": "python -m sglang.launch_server --model-path model --port 30000",
            "desc": "API sunucusunu başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package into a Python environment compatible with your GPU drivers.",
          "Start the server with a model path and port, then send requests to the OpenAI-compatible endpoint."
        ],
        "tips": [
          {
            "cmd": "python -m sglang.launch_server --model-path model --port 30000",
            "desc": "Starts the API server"
          }
        ]
      }
    }
  },
  {
    "id": "exllamav2",
    "categoryId": "ai",
    "subcategoryId": "local-runtime",
    "name": "ExLlamaV2",
    "license": "MIT",
    "url": "https://github.com/turboderp/exllamav2",
    "tags": [
      "LLM",
      "CUDA",
      "Nicemleme"
    ],
    "summary": {
      "tr": "NVIDIA ekran kartlarında nicemlenmiş dil modellerini hızlı çalıştıran çıkarım kütüphanesi.",
      "en": "An inference library that runs quantised language models quickly on NVIDIA graphics cards."
    },
    "description": {
      "tr": "ExLlamaV2, EXL2 nicemleme biçimini kullanarak sınırlı VRAM'de büyük modelleri çalıştırmayı kolaylaştırır. Python kütüphanesi ve örnek sohbet betikleriyle model testi yapabilirsiniz.",
      "en": "ExLlamaV2 makes it easier to run large models in limited VRAM through the EXL2 quantisation format. You can test models with its Python library and example chat scripts."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install exllamav2",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/turboderp/exllamav2/wiki",
    "usage": {
      "tr": {
        "steps": [
          "CUDA destekli PyTorch ortamında ExLlamaV2 paketini kurun.",
          "EXL2 biçimindeki bir model klasörünü göstererek örnek sohbet betiğini çalıştırın."
        ],
        "tips": [
          {
            "cmd": "python examples/chat.py -m model_exl2",
            "desc": "Modelle etkileşimli sohbet başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the ExLlamaV2 package in a PyTorch environment with CUDA support.",
          "Run the example chat script pointing at an EXL2 model folder."
        ],
        "tips": [
          {
            "cmd": "python examples/chat.py -m model_exl2",
            "desc": "Starts an interactive chat with the model"
          }
        ]
      }
    }
  },
  {
    "id": "anythingllm",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "AnythingLLM",
    "license": "MIT",
    "url": "https://anythingllm.com/",
    "tags": [
      "LLM",
      "RAG",
      "Sohbet"
    ],
    "summary": {
      "tr": "Yerel belgelerinizi ve modellerinizi tek bir özel çalışma alanında birleştiren masaüstü ve sunucu sohbet uygulaması.",
      "en": "A desktop and server chat application that combines your local documents and models in private workspaces."
    },
    "description": {
      "tr": "AnythingLLM; Ollama, LM Studio ve OpenAI uyumlu uç noktalarla çalışır. PDF ve belgeleri çalışma alanına yükleyip kaynaklarına atıf yapan yanıtlar üretebilirsiniz.",
      "en": "AnythingLLM works with Ollama, LM Studio, and OpenAI-compatible endpoints. You can upload PDFs and documents to a workspace and generate answers with source citations."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 3001:3001 --name anythingllm -v anythingllm:/app/server/storage mintplexlabs/anythingllm",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://anythingllm.com/",
    "usage": {
      "tr": {
        "steps": [
          "Docker imajını başlatın ve tarayıcıda `http://localhost:3001` adresini açın.",
          "Sihirbazda sağlayıcı olarak yerel Ollama veya başka bir OpenAI uyumlu uç nokta seçin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f anythingllm",
            "desc": "Kurulum bağlantısını ve günlükleri izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the Docker image and open `http://localhost:3001` in your browser.",
          "In the setup wizard, choose local Ollama or another OpenAI-compatible endpoint as the provider."
        ],
        "tips": [
          {
            "cmd": "docker logs -f anythingllm",
            "desc": "Follows setup link and logs"
          }
        ]
      }
    }
  },
  {
    "id": "lobechat",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "LobeChat",
    "license": "MIT",
    "url": "https://lobehub.com/",
    "tags": [
      "LLM",
      "Çoklu model",
      "Eklenti"
    ],
    "summary": {
      "tr": "Çoklu model sağlayıcıları, eklentiler ve bilgi tabanı desteği sunan modern açık kaynak sohbet arayüzü.",
      "en": "A modern open-source chat interface with multi-provider support, plugins, and knowledge-base features."
    },
    "description": {
      "tr": "LobeChat, OpenAI uyumlu API'ler ve yerel modellerle çalışan zengin bir web arayüzü sunar. Sohbet konularını düzenleyebilir, eklenti marketini kullanabilir ve kendi sunucunuzda barındırabilirsiniz.",
      "en": "LobeChat offers a rich web interface that works with OpenAI-compatible APIs and local models. You can organise conversations, use its plugin marketplace, and self-host it on your own server."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 3210:3210 --name lobechat -e OPENAI_API_KEY=sk-xxx lobehub/lobe-chat",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://lobehub.com/",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutundaki API anahtarını kendi anahtarınızla değiştirip konteyneri başlatın.",
          "Tarayıcıda `http://localhost:3210` adresine giderek ayarlardan model sağlayıcınızı seçin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f lobechat",
            "desc": "Başlatma günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Replace the API key in the Docker command with your own and start the container.",
          "Open `http://localhost:3210` in your browser and choose your model provider in settings."
        ],
        "tips": [
          {
            "cmd": "docker logs -f lobechat",
            "desc": "Follows startup logs"
          }
        ]
      }
    }
  },
  {
    "id": "big-agi",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "big-AGI",
    "license": "MIT",
    "url": "https://bigagi.com/",
    "tags": [
      "LLM",
      "Çoklu model",
      "Ajan"
    ],
    "summary": {
      "tr": "Birden fazla modeli yan yana deneyebileceğiniz, ajan ve akış özellikli açık kaynak yapay zekâ çalışma alanı.",
      "en": "An open-source AI workspace with agents and flows where you can compare multiple models side by side."
    },
    "description": {
      "tr": "big-AGI; OpenAI, Anthropic, Google ve yerel modelleri destekler. Gelişmiş istem şablonları, kişiler ve çok adımlı akışlarla karmaşık görevleri tek arayüzden yürütebilirsiniz.",
      "en": "big-AGI supports OpenAI, Anthropic, Google, and local models. Advanced prompt templates, personas, and multi-step flows let you run complex tasks from one interface."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 3000:3000 --name big-agi ghcr.io/enricoros/big-agi",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://bigagi.com/",
    "usage": {
      "tr": {
        "steps": [
          "Konteyneri başlatın ve tarayıcıda `http://localhost:3000` adresini açın.",
          "Ayarlar bölümünden kullanmak istediğiniz model sağlayıcıların anahtarlarını veya yerel uç noktaları girin."
        ],
        "tips": [
          {
            "cmd": "docker logs -f big-agi",
            "desc": "Sunucu günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the container and open `http://localhost:3000` in your browser.",
          "Enter API keys for the providers you want to use, or local endpoints, in the settings."
        ],
        "tips": [
          {
            "cmd": "docker logs -f big-agi",
            "desc": "Shows server logs"
          }
        ]
      }
    }
  },
  {
    "id": "nextchat",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "NextChat",
    "license": "MIT",
    "url": "https://github.com/ChatGPTNextWeb/NextChat",
    "tags": [
      "LLM",
      "Sohbet",
      "PWA"
    ],
    "summary": {
      "tr": "Hafif, hızlı ve kendi sunucunuzda çalıştırabileceğiniz açık kaynak sohbet istemcisi.",
      "en": "A lightweight, fast, self-hostable open-source chat client."
    },
    "description": {
      "tr": "NextChat, masaüstü ve mobil tarayıcılarda çalışan sade bir sohbet deneyimi sunar. Birden fazla sağlayıcıyı destekler, sohbet geçmişini cihazda saklar ve Docker ile kolayca yayına alınabilir.",
      "en": "NextChat provides a simple chat experience that works in desktop and mobile browsers. It supports multiple providers, stores chat history on the device, and deploys easily with Docker."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 3000:3000 --name nextchat yidadaa/chatgpt-next-web",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/ChatGPTNextWeb/NextChat",
    "usage": {
      "tr": {
        "steps": [
          "Konteyneri başlatın ve tarayıcıda `http://localhost:3000` adresini açın.",
          "Ayarlar penceresinden API uç noktası, anahtar ve model adını yapılandırın."
        ],
        "tips": [
          {
            "cmd": "docker logs -f nextchat",
            "desc": "Servis günlüklerini izler"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the container and open `http://localhost:3000` in your browser.",
          "Configure the API endpoint, key, and model name in the settings dialog."
        ],
        "tips": [
          {
            "cmd": "docker logs -f nextchat",
            "desc": "Follows service logs"
          }
        ]
      }
    }
  },
  {
    "id": "stable-diffusion-cpp",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "stable-diffusion.cpp",
    "license": "MIT",
    "url": "https://github.com/leejet/stable-diffusion.cpp",
    "tags": [
      "Görsel üretim",
      "GGUF",
      "C++"
    ],
    "summary": {
      "tr": "Kararlı difüzyon modellerini CPU ve GPU üzerinde hafif biçimde çalıştıran C++ tabanlı çıkarım motoru.",
      "en": "A C++ inference engine that runs Stable Diffusion models lightly on CPU and GPU."
    },
    "description": {
      "tr": "stable-diffusion.cpp, GGUF ve safetensors biçimindeki difüzyon modellerini düşük bellek kullanımıyla üretir. Komut satırından görsel oluşturabilir veya diğer uygulamalara kütüphane olarak eklenebilir.",
      "en": "stable-diffusion.cpp generates images from diffusion models in GGUF and safetensors formats with low memory use. You can create images from the command line or embed it in other applications as a library."
    },
    "install": [
      {
        "label": "Kaynaktan derleme",
        "cmd": "git clone https://github.com/leejet/stable-diffusion.cpp && cd stable-diffusion.cpp && cmake -B build && cmake --build build -j",
        "hint": "source"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/leejet/stable-diffusion.cpp",
    "usage": {
      "tr": {
        "steps": [
          "Projeyi klonlayıp CMake ile derleyin; CUDA veya Vulkan desteği için derleme seçeneklerini açın.",
          "Bir GGUF modeli ve istem metni vererek çıktı görselini oluşturun."
        ],
        "tips": [
          {
            "cmd": "./build/bin/sd -m model.gguf -p \"a mountain lake\" -o output.png",
            "desc": "İstemden görsel üretir"
          }
        ]
      },
      "en": {
        "steps": [
          "Clone the repository and build it with CMake, enabling CUDA or Vulkan support as needed.",
          "Generate an output image by supplying a GGUF model and a prompt."
        ],
        "tips": [
          {
            "cmd": "./build/bin/sd -m model.gguf -p \"a mountain lake\" -o output.png",
            "desc": "Generates an image from a prompt"
          }
        ]
      }
    }
  },
  {
    "id": "upscayl",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "Upscayl",
    "license": "MIT",
    "url": "https://upscayl.org/",
    "tags": [
      "Görsel",
      "Büyütme",
      "Vulkan"
    ],
    "summary": {
      "tr": "Düşük çözünürlüklü fotoğrafları yapay zekâ modelleriyle büyüten kullanımı kolay masaüstü uygulaması.",
      "en": "An easy-to-use desktop app that enlarges low-resolution photos with AI models."
    },
    "description": {
      "tr": "Upscayl, Real-ESRGAN tabanlı modelleri Vulkan üzerinden çalıştırarak fotoğrafları keskinleştirir ve büyütür. Toplu işlem ve farklı model seçenekleriyle arşiv görsellerini canlandırmak için uygundur.",
      "en": "Upscayl sharpens and enlarges photos by running Real-ESRGAN-based models over Vulkan. Batch processing and multiple models make it useful for reviving archive images."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.upscayl.Upscayl",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://upscayl.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açıp bir veya birden fazla görsel ekleyin.",
          "Uygun modeli ve çıktı klasörünü seçerek büyütme işlemini başlatın."
        ],
        "tips": [
          {
            "cmd": "upscayl",
            "desc": "Upscayl masaüstü uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add one or more images.",
          "Choose a suitable model and output folder, then start the upscaling job."
        ],
        "tips": [
          {
            "cmd": "upscayl",
            "desc": "Starts the Upscayl desktop app"
          }
        ]
      }
    }
  },
  {
    "id": "chainner",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "ChaiNNer",
    "license": "GPL-3.0",
    "url": "https://chainner.app/",
    "tags": [
      "Görsel",
      "Düğüm",
      "İş akışı"
    ],
    "summary": {
      "tr": "Görüntü işleme ve yapay zekâ modellerini düğüm tabanlı akışlarla birleştiren görsel araç.",
      "en": "A visual tool that combines image processing and AI models in node-based workflows."
    },
    "description": {
      "tr": "ChaiNNer, büyütme, arındırma ve renk düzeltme gibi işlemleri sürükle-bırak düğümlerle zincirlemenizi sağlar. PyTorch ve ONNX modellerini destekler; toplu görsel işleme akışları kurulabilir.",
      "en": "ChaiNNer lets you chain operations such as upscaling, denoising, and colour correction with drag-and-drop nodes. It supports PyTorch and ONNX models and can build batch image-processing pipelines."
    },
    "install": [
      {
        "label": "Kaynaktan derleme",
        "cmd": "git clone https://github.com/chaiNNer-org/chaiNNer && cd chaiNNer && npm install && npm run make",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://chainner.app/",
    "usage": {
      "tr": {
        "steps": [
          "Depoyu klonlayıp Node.js bağımlılıklarını kurarak uygulamayı derleyin.",
          "Çalışma alanına bir görüntü yükleme düğümü ve model düğümü ekleyip bağlantıları çizin."
        ],
        "tips": [
          {
            "cmd": "chainner",
            "desc": "ChaiNNer arayüzünü açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Clone the repository, install Node.js dependencies, and build the application.",
          "Add an image input node and a model node to the workspace, then connect them."
        ],
        "tips": [
          {
            "cmd": "chainner",
            "desc": "Opens the ChaiNNer interface"
          }
        ]
      }
    }
  },
  {
    "id": "real-esrgan",
    "categoryId": "ai",
    "subcategoryId": "image-gen",
    "name": "Real-ESRGAN",
    "license": "BSD-3-Clause",
    "url": "https://github.com/xinntao/Real-ESRGAN",
    "tags": [
      "Görsel",
      "Büyütme",
      "Python"
    ],
    "summary": {
      "tr": "Gerçek dünya fotoğraflarını ve videoları süper çözünürlüklü hâle getiren yapay zekâ modeli.",
      "en": "An AI model that super-resolves real-world photos and videos."
    },
    "description": {
      "tr": "Real-ESRGAN, bozulmuş görselleri gerçekçi ayrıntılarla büyütmek için eğitilmiş üretici bir ağ kullanır. Komut satırı betikleriyle tek görsel, toplu klasör veya video kareleri işlenebilir.",
      "en": "Real-ESRGAN uses a generative network trained to enlarge degraded images with realistic detail. Command-line scripts can process single images, whole folders, or video frames."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install realesrgan",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/xinntao/Real-ESRGAN",
    "usage": {
      "tr": {
        "steps": [
          "Paketi ve PyTorch bağımlılıklarını kurun; model ağırlıklarını projenin sürüm sayfasından indirin.",
          "Girdi görselini ve model adını vererek çıkarım betiğini çalıştırın."
        ],
        "tips": [
          {
            "cmd": "python inference_realesrgan.py -n RealESRGAN_x4plus -i input.png",
            "desc": "Görseli 4 kat büyütür"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package and PyTorch dependencies, then download the model weights from the project releases page.",
          "Run the inference script with the input image and model name."
        ],
        "tips": [
          {
            "cmd": "python inference_realesrgan.py -n RealESRGAN_x4plus -i input.png",
            "desc": "Upscales the image by 4x"
          }
        ]
      }
    }
  },
  {
    "id": "mlflow",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "MLflow",
    "license": "Apache-2.0",
    "url": "https://mlflow.org/",
    "tags": [
      "MLOps",
      "Deney takibi",
      "Python"
    ],
    "summary": {
      "tr": "Makine öğrenmesi deneylerini, modelleri ve metrikleri düzenli biçimde izleyen açık kaynak platform.",
      "en": "An open-source platform for tracking machine learning experiments, models, and metrics."
    },
    "description": {
      "tr": "MLflow; deney kaydı, model paketleme, model kayıt defteri ve proje yürütme bileşenleri sunar. Eğitim parametrelerini ve metriklerini karşılaştırmak için tarayıcı tabanlı bir arayüz içerir.",
      "en": "MLflow provides experiment tracking, model packaging, a model registry, and project execution components. It includes a browser-based interface for comparing training parameters and metrics."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install mlflow",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://mlflow.org/",
    "usage": {
      "tr": {
        "steps": [
          "MLflow paketini kurun ve kodunuzda `mlflow.log_param` ile deney kaydı başlatın.",
          "Sonuçları incelemek için yerel arayüzü başlatıp tarayıcıdan açın."
        ],
        "tips": [
          {
            "cmd": "mlflow ui",
            "desc": "Deney takip arayüzünü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the MLflow package and start logging runs in your code with `mlflow.log_param`.",
          "Launch the local UI and open it in a browser to inspect the results."
        ],
        "tips": [
          {
            "cmd": "mlflow ui",
            "desc": "Starts the experiment tracking UI"
          }
        ]
      }
    }
  },
  {
    "id": "netron",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "Netron",
    "license": "MIT",
    "url": "https://netron.app/",
    "tags": [
      "Model",
      "Görselleştirme",
      "ONNX"
    ],
    "summary": {
      "tr": "ONNX, PyTorch ve TensorFlow gibi formatlardaki sinir ağı modellerini görselleştiren ağ görüntüleyici.",
      "en": "A network viewer that visualises neural network models in formats such as ONNX, PyTorch, and TensorFlow."
    },
    "description": {
      "tr": "Netron, model dosyasının katmanlarını, giriş-çıkış biçimlerini ve ağırlık boyutlarını etkileşimli bir grafikte gösterir. Model yapısını hızlıca anlamak ve hata ayıklamak için idealdir.",
      "en": "Netron shows a model's layers, input-output shapes, and weight sizes in an interactive graph. It is ideal for quickly understanding and debugging model structures."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install netron",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://netron.app/",
    "usage": {
      "tr": {
        "steps": [
          "Netron paketini kurun veya resmî web sürümünü açın.",
          "Model dosyasını sürükleyip bırakarak katman grafiğini inceleyin."
        ],
        "tips": [
          {
            "cmd": "netron model.onnx",
            "desc": "Modeli yerel arayüzde açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the Netron package or open the official web version.",
          "Drag and drop a model file to inspect its layer graph."
        ],
        "tips": [
          {
            "cmd": "netron model.onnx",
            "desc": "Opens the model in the local viewer"
          }
        ]
      }
    }
  },
  {
    "id": "tensorboard",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "TensorBoard",
    "license": "Apache-2.0",
    "url": "https://www.tensorflow.org/tensorboard",
    "tags": [
      "Görselleştirme",
      "Eğitim",
      "Metrik"
    ],
    "summary": {
      "tr": "Eğitim kayıtlarını, kayıp eğrilerini ve model grafiklerini tarayıcıda görselleştiren araç.",
      "en": "A tool that visualises training logs, loss curves, and model graphs in the browser."
    },
    "description": {
      "tr": "TensorBoard; TensorFlow, PyTorch ve diğer kütüphanelerin yazdığı özet dosyalarını okuyarak skaler, histogram, görsel ve grafik görünümleri sunar. Eğitim sürecini izlemek ve karşılaştırmak için standart araçtır.",
      "en": "TensorBoard reads summary files written by TensorFlow, PyTorch, and other libraries, offering scalar, histogram, image, and graph views. It is a standard tool for monitoring and comparing training runs."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install tensorboard",
        "hint": "pip"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.tensorflow.org/tensorboard",
    "usage": {
      "tr": {
        "steps": [
          "Projelerinizin özet kayıtlarını bir log klasörüne yazdırın.",
          "TensorBoard'u log dizinine yönlendirerek başlatın ve tarayıcıda gösterilen adresi açın."
        ],
        "tips": [
          {
            "cmd": "tensorboard --logdir logs",
            "desc": "Tarayıcı arayüzünü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Write your project summaries to a log directory.",
          "Start TensorBoard pointed at the log directory and open the address shown in your browser."
        ],
        "tips": [
          {
            "cmd": "tensorboard --logdir logs",
            "desc": "Starts the browser interface"
          }
        ]
      }
    }
  },
  {
    "id": "aider",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "Aider",
    "license": "Apache-2.0",
    "url": "https://aider.chat/",
    "tags": [
      "AI kodlama",
      "CLI",
      "LLM"
    ],
    "summary": {
      "tr": "Birçok LLM desteği ve otomatik Git commit'leriyle terminalde yapay zekâ destekli eşli programlama.",
      "en": "AI pair programming in your terminal with support for many LLMs and automatic Git commits."
    },
    "description": {
      "tr": "Aider, kod tabanınızı okuyup doğrudan dosyalarda değişiklik yapabilen terminal tabanlı bir kodlama asistanıdır. Yapılan her değişikliği Git ile izler ve açıklayıcı commit mesajları oluşturur.",
      "en": "Aider is a terminal-based coding assistant that reads your codebase and edits files directly. It tracks every change with Git and writes descriptive commit messages."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user aider-chat",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://aider.chat/docs/usage.html",
    "usage": {
      "tr": {
        "steps": [
          "Projenizin kök dizininde `aider` komutunu çalıştırın.",
          "İlk çalıştırmada kullanmak istediğiniz model sağlayıcısını ve API anahtarını yapılandırın.",
          "Değiştirmek istediğiniz dosyaları sohbette belirtin; Aider düzenlemeleri uygular ve Git'e commit eder."
        ],
        "tips": [
          {
            "cmd": "/help",
            "desc": "Oturum içi komutları listeler"
          },
          {
            "cmd": "aider --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `aider` in the root directory of your project.",
          "Configure your model provider and API key on first launch.",
          "Mention the files you want to change in the chat; Aider applies the edits and commits them to Git."
        ],
        "tips": [
          {
            "cmd": "/help",
            "desc": "List in-session commands"
          },
          {
            "cmd": "aider --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "open-interpreter",
    "categoryId": "ai",
    "subcategoryId": "chat-ui",
    "name": "Open Interpreter",
    "license": "Apache-2.0",
    "url": "https://openinterpreter.com/",
    "tags": [
      "Doğal dil",
      "Kod çalıştırma",
      "CLI"
    ],
    "summary": {
      "tr": "Bilgisayarınızda doğal dille kod yazıp çalıştırmanızı sağlayan açık kaynak ajan.",
      "en": "An open-source agent that lets you write and run code on your computer using natural language."
    },
    "description": {
      "tr": "Open Interpreter, doğal dil isteklerini yerel olarak Python, JavaScript ve kabuk komutlarına dönüştürür. Çalıştırmadan önce onay ister ve çıktıları sohbet içinde gösterir.",
      "en": "Open Interpreter turns natural-language requests into local Python, JavaScript and shell commands. It asks for confirmation before execution and shows results in the chat."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user open-interpreter",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.openinterpreter.com/",
    "usage": {
      "tr": {
        "steps": [
          "Terminalde `interpreter` komutunu çalıştırarak sohbeti başlatın.",
          "Yapmak istediğiniz işi doğal dille yazın; komutlar çalıştırılmadan önce onayınızı ister."
        ],
        "tips": [
          {
            "cmd": "interpreter --help",
            "desc": "Kullanılabilir seçenekleri gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `interpreter` in a terminal to start the chat.",
          "Describe the task in natural language; commands ask for your confirmation before running."
        ],
        "tips": [
          {
            "cmd": "interpreter --help",
            "desc": "Show available options"
          }
        ]
      }
    }
  },
  {
    "id": "faster-whisper",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "faster-whisper",
    "license": "MIT",
    "url": "https://github.com/SYSTRAN/faster-whisper",
    "tags": [
      "Konuşma tanıma",
      "Whisper",
      "Python"
    ],
    "summary": {
      "tr": "Whisper modellerini CTranslate2 ile çok daha hızlı ve az bellek kullanarak çalıştıran kütüphane.",
      "en": "A library that runs Whisper models much faster and with less memory using CTranslate2."
    },
    "description": {
      "tr": "faster-whisper, OpenAI Whisper modellerini CTranslate2 motoruyla çalıştırarak ses dosyalarını CPU veya GPU üzerinde hızlıca yazıya döker. Python API'si ve komut satırı aracı sunar.",
      "en": "faster-whisper transcribes audio on CPU or GPU by running OpenAI Whisper models through the CTranslate2 engine. It provides a Python API and a command-line tool."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user faster-whisper",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/SYSTRAN/faster-whisper",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra Python betiğinizde `from faster_whisper import WhisperModel` ile kütüphaneyi içe aktarın.",
          "Modeli `WhisperModel(\"base\")` gibi bir adla yükleyip `transcribe()` ile ses dosyasını yazıya dökün."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"from faster_whisper import WhisperModel\"",
            "desc": "Kurulumu doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Import the library in your Python script with `from faster_whisper import WhisperModel`.",
          "Load a model such as `WhisperModel(\"base\")` and transcribe an audio file with `transcribe()`."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"from faster_whisper import WhisperModel\"",
            "desc": "Verify the installation"
          }
        ]
      }
    }
  },
  {
    "id": "piper-tts",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "Piper TTS",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/OHF-Voice/piper1-gpl",
    "tags": [
      "Metin okuma",
      "TTS",
      "Yerel"
    ],
    "summary": {
      "tr": "Yerel olarak hızlı ve doğal konuşma üreten açık kaynak metin-konuşma motoru.",
      "en": "A fast, local open-source text-to-speech engine that produces natural-sounding speech."
    },
    "description": {
      "tr": "Piper, ONNX biçimindeki hafif ses modelleriyle çevrimdışı çalışan bir metin-konuşma sistemidir. Komut satırından metni WAV dosyasına dönüştürebilir ve diğer uygulamalara entegre edilebilir.",
      "en": "Piper is an offline text-to-speech system that uses lightweight ONNX voice models. It converts text to WAV files from the command line and can be integrated into other applications."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user piper-tts",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/OHF-Voice/piper1-gpl",
    "usage": {
      "tr": {
        "steps": [
          "Bir ses modeli (.onnx ve .onnx.json dosyaları) indirin.",
          "`echo \"Merhaba\" | piper --model model.onnx --output_file cikti.wav` komutuyla metni sese dönüştürün."
        ],
        "tips": [
          {
            "cmd": "piper --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Download a voice model (.onnx and .onnx.json files).",
          "Convert text to speech with `echo \"Hello\" | piper --model model.onnx --output_file output.wav`."
        ],
        "tips": [
          {
            "cmd": "piper --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "pytorch",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "PyTorch",
    "license": "BSD-3-Clause",
    "url": "https://pytorch.org/",
    "tags": [
      "Derin öğrenme",
      "Python",
      "GPU"
    ],
    "summary": {
      "tr": "Araştırma ve üretimde yaygın kullanılan açık kaynak derin öğrenme çerçevesi.",
      "en": "An open-source deep learning framework widely used in research and production."
    },
    "description": {
      "tr": "PyTorch, dinamik hesaplama grafikleri ve GPU hızlandırma sunan kapsamlı bir makine öğrenmesi kütüphanesidir. Sinir ağı geliştirme, eğitim ve dağıtım araçlarını tek ekosistemde toplar.",
      "en": "PyTorch is a comprehensive machine learning library with dynamic computation graphs and GPU acceleration. It brings neural network development, training and deployment tools into one ecosystem."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user torch",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://pytorch.org/docs/stable/index.html",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra Python ortamınızda `import torch` ile kütüphaneyi içe aktarın.",
          "Model ve tensörlerinizi `torch.device(\"cuda\")` veya `torch.device(\"cpu\")` üzerinde çalıştırın."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import torch; print(torch.__version__)\"",
            "desc": "Kurulu sürümü doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Import the library in your Python environment with `import torch`.",
          "Run models and tensors on `torch.device(\"cuda\")` or `torch.device(\"cpu\")`."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import torch; print(torch.__version__)\"",
            "desc": "Verify the installed version"
          }
        ]
      }
    }
  },
  {
    "id": "scikit-learn",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "scikit-learn",
    "license": "BSD-3-Clause",
    "url": "https://scikit-learn.org/",
    "tags": [
      "Makine öğrenmesi",
      "Python",
      "Veri bilimi"
    ],
    "summary": {
      "tr": "Sınıflandırma, regresyon, kümeleme ve veri ön işleme için klasik makine öğrenmesi kütüphanesi.",
      "en": "A classic machine learning library for classification, regression, clustering and preprocessing."
    },
    "description": {
      "tr": "scikit-learn, NumPy ve SciPy üzerine kurulu tutarlı API'lerle sınıflandırma, regresyon, kümeleme, boyut indirgeme ve model değerlendirme araçları sunar.",
      "en": "Built on NumPy and SciPy, scikit-learn offers consistent APIs for classification, regression, clustering, dimensionality reduction and model evaluation."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user scikit-learn",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://scikit-learn.org/stable/user_guide.html",
    "usage": {
      "tr": {
        "steps": [
          "Python ortamınızda `from sklearn import datasets` gibi içe aktarmalarla kullanmaya başlayın.",
          "Veri kümenizi `fit()` ile eğitin ve `predict()` ile tahminler alın."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import sklearn; print(sklearn.__version__)\"",
            "desc": "Kurulu sürümü doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Start using it in Python with imports such as `from sklearn import datasets`.",
          "Train on your dataset with `fit()` and get predictions with `predict()`."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import sklearn; print(sklearn.__version__)\"",
            "desc": "Verify the installed version"
          }
        ]
      }
    }
  },
  {
    "id": "langchain",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "LangChain",
    "license": "MIT",
    "url": "https://www.langchain.com/",
    "tags": [
      "LLM",
      "Ajanlar",
      "Python"
    ],
    "summary": {
      "tr": "Dil modellerini araçlara, veri kaynaklarına ve bellek katmanlarına bağlayan geliştirme çerçevesi.",
      "en": "A development framework for connecting language models to tools, data sources and memory."
    },
    "description": {
      "tr": "LangChain, LLM tabanlı uygulamalar oluşturmak için zincirler, ajanlar, belge yükleyicileri ve vektör deposu entegrasyonları sunar. RAG ve sohbet botu gibi akışları standart bileşenlerle kurmayı kolaylaştırır.",
      "en": "LangChain provides chains, agents, document loaders and vector store integrations for building LLM-powered applications. It makes RAG and chatbot workflows easier to assemble from standard components."
    },
    "install": [
      {
        "label": "PyPI (pip)",
        "cmd": "python3 -m pip install --user langchain",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://python.langchain.com/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Python betiğinizde `from langchain_core.prompts import ChatPromptTemplate` gibi bileşenleri içe aktarın.",
          "İstem şablonlarını, sohbet modellerini ve çıktı ayrıştırıcılarını zincirleyerek uygulamanızı oluşturun."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import langchain; print(langchain.__version__)\"",
            "desc": "Kurulu sürümü doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Import components such as `from langchain_core.prompts import ChatPromptTemplate` in your Python script.",
          "Chain prompt templates, chat models and output parsers to build your application."
        ],
        "tips": [
          {
            "cmd": "python3 -c \"import langchain; print(langchain.__version__)\"",
            "desc": "Verify the installed version"
          }
        ]
      }
    }
  },
  {
    "id": "qdrant",
    "categoryId": "ai",
    "subcategoryId": "ml-tooling",
    "name": "Qdrant",
    "license": "Apache-2.0",
    "url": "https://qdrant.tech/",
    "tags": [
      "Vektör veritabanı",
      "Arama",
      "Rust"
    ],
    "summary": {
      "tr": "Rust ile yazılmış, yapay zekâ uygulamaları için yüksek performanslı vektör arama motoru.",
      "en": "A high-performance vector search engine written in Rust for AI applications."
    },
    "description": {
      "tr": "Qdrant, yoğun vektörler ve ek filtreler üzerinde hızlı benzerlik araması yapan bir vektör veritabanıdır. REST ve gRPC API'leri ile RAG ve öneri sistemlerine doğrudan bağlanır.",
      "en": "Qdrant is a vector database that performs fast similarity search over dense vectors with payload filtering. Its REST and gRPC APIs connect directly to RAG and recommendation systems."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name qdrant -p 6333:6333 -p 6334:6334 -v qdrant_storage:/qdrant/storage qdrant/qdrant",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://qdrant.tech/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutuyla Qdrant'ı 6333 (HTTP) ve 6334 (gRPC) portlarında başlatın.",
          "Tarayıcıdan http://localhost:6333/dashboard adresini açarak web arayüzüne erişin."
        ],
        "tips": [
          {
            "cmd": "curl http://localhost:6333/collections",
            "desc": "Koleksiyonları listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Start Qdrant on ports 6333 (HTTP) and 6334 (gRPC) with the Docker command.",
          "Open http://localhost:6333/dashboard in a browser to access the web interface."
        ],
        "tips": [
          {
            "cmd": "curl http://localhost:6333/collections",
            "desc": "List collections"
          }
        ]
      }
    }
  }
]);
