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


  var guideVoiceAssistant = {
    id: "linux-local-voice-assistant-whisper-piper",
    category: "ai",
    order: 29.5,
    icon: "message-square",
    tone: "teal",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 45,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Linux'ta Sesli Asistan: Whisper ve Piper ile Tamamen Yerel Konuşma Tanıma ve Açık Kaynak Çevrimiçi Alternatifler",
      "Voice Assistant on Linux: Fully Local Speech Recognition with Whisper and Piper and Open-Source Online Alternatives"
    ),
    summary: L(
      "Kendi sesli asistanınızı Linux'ta kurun: Whisper ile konuşma tanıma, Piper ile doğal Türkçe sentez, uyandırma kelimesi, yerel dil modeli, Home Assistant Assist entegrasyonu, gizlilik, gecikme iyileştirme ve açık kaynak bulut alternatifleri.",
      "Build your own voice assistant on Linux: speech recognition with Whisper, natural Turkish synthesis with Piper, wake word, local language model, Home Assistant Assist integration, privacy, latency tuning and open-source cloud alternatives."
    ),
    highlights: L(
      [
        "Uyandırma kelimesi, konuşma tanıma, dil modeli ve sentez mimarisi",
        "Whisper.cpp ve faster-whisper kurulumu, Türkçe model seçimi ve transkripsiyon",
        "Piper TTS, Türkçe ses modelleri, openWakeWord ve Ollama ile yerel asistan hattı",
        "Home Assistant Assist, Wyoming, gizlilik, performans ve bulut alternatifleri"
      ],
      [
        "Wake word, speech recognition, language model and synthesis architecture",
        "Installing Whisper.cpp and faster-whisper, choosing Turkish models and transcription",
        "Piper TTS, Turkish voice models, openWakeWord and a local assistant pipeline with Ollama",
        "Home Assistant Assist, Wyoming, privacy, performance and cloud alternatives"
      ]
    ),
    tags: L(
      ["Linux", "Whisper", "Piper", "Sesli Asistan", "Konuşma Tanıma", "Yerel Yapay Zeka", "Gizlilik"],
      ["Linux", "Whisper", "Piper", "Voice Assistant", "Speech Recognition", "Local AI", "Privacy"]
    ),
    sections: [
      section(
        "architecture",
        "circle-help",
        "Sesli asistan mimarisi: uyandırma, tanıma, akıl yürütme ve sentez",
        "Voice assistant architecture: wake, recognition, reasoning and synthesis",
        [
          p(
            `Bir sesli asistan dört ardışık aşamadan oluşur. İlk aşamada mikrofon sürekli dinler ve yalnızca uyandırma kelimesi duyulduğunda kayda başlar. İkinci aşamada konuşma tanıma motoru sesi metne çevirir. Üçüncü aşamada metin bir kural motoruna, yerel dil modeline veya Home Assistant gibi bir otomasyon sistemine iletilir ve yanıt üretilir. Dördüncü aşamada metin sese çevrilerek hoparlörden çalınır. Her aşamanın gecikmesi toplam yanıt süresini doğrudan etkiler.`,
            `A voice assistant consists of four consecutive stages. First the microphone listens continuously and starts recording only when the wake word is detected. Second a speech recognition engine converts the audio to text. Third the text goes to a rule engine, a local language model or an automation system such as Home Assistant and a response is produced. Fourth the text is converted to speech and played through the speaker. The latency of each stage directly affects total response time.`
          ),
          table(
            ["Aşama", "Görev", "Açık kaynak araç", "Gecikme hedefi"],
            ["Stage", "Task", "Open-source tool", "Latency target"],
            [
              ["Uyandırma kelimesi", "Sürekli dinleme ve tetikleme", "openWakeWord, Vosk gramer", "50-200 ms"],
              ["Konuşma tanıma", "Sesi metne çevirme", "Whisper.cpp, faster-whisper", "0,5-3 sn"],
              ["Akıl yürütme", "Niyet veya yanıt üretme", "Ollama, Home Assistant Assist", "0,5-5 sn"],
              ["Seslendirme", "Metni sese çevirme", "Piper, espeak-ng", "0,1-1 sn"],
              ["Orkestrasyon", "Aşamaları yönetme", "Wyoming, Rhasspy, özel betik", "Değişken"]
            ],
            [
              ["Wake word", "Continuous listening and trigger", "openWakeWord, Vosk grammar", "50-200 ms"],
              ["Speech recognition", "Convert audio to text", "Whisper.cpp, faster-whisper", "0.5-3 s"],
              ["Reasoning", "Produce intent or response", "Ollama, Home Assistant Assist", "0.5-5 s"],
              ["Speech synthesis", "Convert text to speech", "Piper, espeak-ng", "0.1-1 s"],
              ["Orchestration", "Coordinate stages", "Wyoming, Rhasspy, custom script", "Variable"]
            ]
          ),
          p(
            `Tamamen yerel bir kurulumda ses verisi bilgisayardan dışarı çıkmaz. Bu, gizlilik ve çevrimdışı çalışma açısından büyük avantaj sağlar; ancak model boyutu, donanım gücü ve Türkçe model kalitesi gibi kısıtlar getirir. Bulut tabanlı ticari asistanlara alternatif olarak açık kaynak modelleri kendi sunucunuzda barındırabilir veya açık kaynak ilkelerine dayalı çevrimiçi hizmetleri değerlendirebilirsiniz.`,
            `In a fully local setup audio never leaves the computer. This is a major advantage for privacy and offline operation, but it brings constraints in model size, hardware power and Turkish model quality. As alternatives to commercial cloud assistants you can host open-source models on your own server or evaluate online services built on open-source principles.`
          )
        ]
      ),
      section(
        "whisper-setup",
        "download",
        "Whisper kurulumu: whisper.cpp ve faster-whisper karşılaştırması",
        "Installing Whisper: whisper.cpp versus faster-whisper",
        [
          p(
            `Whisper, OpenAI tarafından yayınlanan ve çok dilli konuşma tanıma için eğitilmiş açık kaynak bir model ailesidir. whisper.cpp C++ ile yazılmış, CPU ve GPU üzerinde hızlı çalışan hafif bir uygulamadır. faster-whisper ise CTranslate2 tabanlı Python kütüphanesidir ve özellikle NVIDIA GPU veya iyi bir CPU üzerinde yüksek hız sunar. İlk denemeler için whisper.cpp kurulumu daha basittir; üretim hattında Python entegrasyonu gerekiyorsa faster-whisper daha esnektir.`,
            `Whisper is an open-source model family released by OpenAI and trained for multilingual speech recognition. whisper.cpp is a lightweight C++ implementation that runs fast on CPU and GPU. faster-whisper is a Python library based on CTranslate2 and offers high speed especially on NVIDIA GPUs or good CPUs. whisper.cpp is easier for initial experiments; faster-whisper is more flexible when Python integration is needed in a production pipeline.`
          ),
          code(
            "whisper.cpp derleme ve model indirme",
            "Building whisper.cpp and downloading a model",
            `sudo apt install build-essential cmake git ffmpeg
git clone https://github.com/ggerganov/whisper.cpp
cd whisper.cpp
cmake -B build
cmake --build build -j$(nproc)
bash ./models/download-ggml-model.sh small
bash ./models/download-ggml-model.sh medium
./build/bin/whisper-cli --help | head -n 30`,
            "Küçük model ilk testler için hızlıdır; Türkçe doğruluk için small veya medium model belirgin fark yaratır. GPU desteği için CMake seçeneklerini CUDA, ROCm veya Vulkan ile etkinleştirebilirsiniz. Model dosyaları büyük olduğundan disk alanını kontrol edin. İlk derleme birkaç dakika sürebilir; sonraki derlemeler önbellek sayesinde hızlıdır.",
            "The small model is fast for initial tests; for Turkish accuracy the small or medium model makes a noticeable difference. For GPU support enable CUDA, ROCm or Vulkan in CMake options. Model files are large, so check disk space. The first build may take a few minutes; subsequent builds are faster thanks to caching."
          ),
          code(
            "faster-whisper ile Python kurulumu",
            "Python setup with faster-whisper",
            `sudo apt install python3-venv ffmpeg
python3 -m venv ~/voice-env
source ~/voice-env/bin/activate
pip install --upgrade pip
pip install faster-whisper
python3 -c "from faster_whisper import WhisperModel; m=WhisperModel('small', device='cpu', compute_type='int8'); print('loaded')"
python3 -c "from faster_whisper import WhisperModel; m=WhisperModel('medium', device='cuda', compute_type='float16'); print('loaded')"`,
            "compute_type int8 CPU'da bellek kullanımını azaltır, float16 GPU'da hız sağlar. CUDA kullanacaksanız uygun cuBLAS ve cuDNN kütüphanelerinin kurulu olması gerekir. Sanal ortam kullanmak sistem Python paketleriyle çakışmayı önler. Model ilk çalıştırmada indirilir ve önbelleğe alınır.",
            "compute_type int8 reduces memory use on CPU and float16 provides speed on GPU. Using CUDA requires appropriate cuBLAS and cuDNN libraries. A virtual environment prevents conflicts with system Python packages. The model is downloaded on first run and cached."
          ),
          callout(
            "tip",
            "Model seçimi doğruluk ve gecikme dengesidir",
            "Model choice is a balance between accuracy and latency",
            "tiny ve base modelleri hızlıdır ancak Türkçe aksan, gürültü ve teknik terimlerde daha çok hata yapar. small modeli dizüstü CPU'sunda kabul edilebilir hızda çalışırken medium modeli daha doğru sonuç verir. large modelleri güçlü bir GPU veya yüksek bellek gerektirir. Önce kendi ses kayıtlarınızla küçük ve orta modeli karşılaştırıp hata oranına göre karar verin.",
            "The tiny and base models are fast but make more errors with Turkish accents, noise and technical terms. The small model runs at acceptable speed on a laptop CPU while medium gives more accurate results. Large models require a powerful GPU or high memory. First compare small and medium on your own recordings and decide based on error rate."
          )
        ]
      ),
      section(
        "whisper-usage",
        "terminal",
        "Whisper ile ses dosyasını metne çevirme, altyazı ve dil seçimi",
        "Transcribing audio files, subtitles and language selection with Whisper",
        [
          p(
            `Whisper, WAV, MP3, M4A ve benzeri dosyaları ffmpeg üzerinden 16 kHz mono WAV'a dönüştürerek işler. Türkçe için -l tr parametresi vermek modelin dil tahminine göre hata yapma riskini azaltır. Uzun kayıtlarda parçalama, kelime zaman damgaları ve altyazı çıktısı için ilgili bayrakları kullanın. Gürültülü kayıtlarda önce basit bir yüksek geçiren filtre veya gürültü azaltma uygulamak doğruluğu artırabilir.`,
            `Whisper processes WAV, MP3, M4A and similar files by converting them to 16 kHz mono WAV through ffmpeg. Supplying -l tr for Turkish reduces the risk of errors compared with automatic language detection. For long recordings use the relevant flags for segmentation, word timestamps and subtitle output. On noisy recordings a simple high-pass filter or noise reduction first can improve accuracy.`
          ),
          code(
            "Whisper.cpp ile transkripsiyon ve altyazı",
            "Transcription and subtitles with whisper.cpp",
            `ffmpeg -i recording.m4a -ar 16000 -ac 1 recording.wav
./build/bin/whisper-cli -m models/ggml-small.bin -f recording.wav -l tr -otxt -of recording
./build/bin/whisper-cli -m models/ggml-medium.bin -f recording.wav -l tr -osrt -of recording_subtitles
./build/bin/whisper-cli -m models/ggml-small.bin -f recording.wav -l tr -oj -of recording_json
./build/bin/whisper-cli -m models/ggml-small.bin -f recording.wav -l auto -tr
ls -lh recording*`,
            "ffmpeg dönüşümü Whisper'ın beklediği örnekleme hızını ve kanal sayısını sağlar. -otxt düz metin, -osrt SRT altyazı, -oj JSON çıktısı üretir. -of çıktı dosyası adının önekini belirler. -l auto dil otomatik algılanır; -tr çeviri modunu etkinleştirir. Uzun dosyalarda bellek ve süre ihtiyacını göz önünde bulundurun.",
            "The ffmpeg conversion provides the sample rate and channel count Whisper expects. -otxt produces plain text, -osrt an SRT subtitle and -oj JSON output. -of sets the output file prefix. -l auto detects the language and -tr enables translation mode. Consider memory and time requirements on long files."
          ),
          code(
            "faster-whisper ile toplu transkripsiyon",
            "Batch transcription with faster-whisper",
            `source ~/voice-env/bin/activate
python3 -c "from faster_whisper import WhisperModel; m=WhisperModel('small', device='cpu', compute_type='int8'); segs,info=m.transcribe('recording.wav', language='tr', vad_filter=True); print(info.language, info.duration); print(''.join(s.text for s in segs))"
python3 -c "from faster_whisper import WhisperModel; m=WhisperModel('small', device='cpu', compute_type='int8'); segs,info=m.transcribe('recording.wav', language='tr', word_timestamps=True); print([(s.start,s.end,s.text) for s in segs])"
python3 -c "from faster_whisper import WhisperModel; m=WhisperModel('small', device='cpu', compute_type='int8'); segs,info=m.transcribe('recording.wav', language='tr', initial_prompt='Technical terms: Klipper, WireGuard, LUKS2'); print(''.join(s.text for s in segs))"`,
            "vad_filter sessiz bölümleri atlayarak hızı artırır ve halüsinasyonu azaltır. word_timestamps kelime düzeyinde zaman bilgisi verir. initial_prompt modele bağlam ve özel terimler hakkında ipucu verir; Türkçe teknik kelimelerde doğruluğu artırabilir. Uzun kayıtları parçalara ayırmak bellek kullanımını sınırlar.",
            "vad_filter skips silent sections, improving speed and reducing hallucination. word_timestamps provides word-level timing. initial_prompt gives the model context and hints about specific terms and can improve accuracy on Turkish technical words. Splitting long recordings into chunks limits memory use."
          )
        ]
      ),
      section(
        "piper-tts",
        "music",
        "Piper TTS: Türkçe ses modelleri ve doğal konuşma sentezi",
        "Piper TTS: Turkish voice models and natural speech synthesis",
        [
          p(
            `Piper, VITS tabanlı nöral bir metin-ses dönüştürme sistemidir ve düşük gecikmeyle yerel olarak çalışır. espeak-ng'ye göre çok daha doğal bir ses sunar ve Türkçe dahil birçok dil için topluluk ses modelleri vardır. Model dosyası bir ONNX ağı ve yanında bir JSON yapılandırma dosyasından oluşur. Ses kalitesi modelin eğitim verisine ve seçilen konuşmacıya bağlıdır; birkaç Türkçe sesi deneyip kullanım amacınıza uygun olanı seçmek gerekir.`,
            `Piper is a VITS-based neural text-to-speech system that runs locally with low latency. It produces a much more natural voice than espeak-ng and has community voice models for many languages including Turkish. A model consists of an ONNX network file and a JSON configuration file next to it. Voice quality depends on the training data and chosen speaker; try several Turkish voices and pick the one suited to your use case.`
          ),
          code(
            "Piper kurulumu ve ses üretimi",
            "Installing Piper and generating speech",
            `python3 -m venv ~/piper-env
source ~/piper-env/bin/activate
pip install piper-tts
mkdir -p ~/piper-voices
cd ~/piper-voices
wget https://huggingface.co/rhasspy/piper-voices/resolve/main/tr/tr_TR/dfki/medium/tr_TR-dfki-medium.onnx
wget https://huggingface.co/rhasspy/piper-voices/resolve/main/tr/tr_TR/dfki/medium/tr_TR-dfki-medium.onnx.json
echo "Hello, how can I help you?" | piper --model tr_TR-dfki-medium.onnx --output_file reply.wav
aplay reply.wav
piper --help | head -n 30`,
            "Ses modeli dosyalarını kendi diliniz ve tercih ettiğiniz konuşmacıyla değiştirebilirsiniz. Piper komutu metni standart girdiden okur ve WAV dosyasına yazar. Gerçek zamanlı kullanım için çıktıyı doğrudan aplay veya paplay'a boru ile gönderebilirsiniz. Türkçe karakterlerin doğru okunması modelin eğitimine bağlıdır; kısaltmaları ve sayıları sesli okunuşa çevirmek için metni ön işlemden geçirmek faydalı olabilir.",
            "Replace the voice model files with your language and preferred speaker. The Piper command reads text from standard input and writes a WAV file. For real-time use pipe the output directly to aplay or paplay. Correct pronunciation of Turkish characters depends on the model training; preprocessing abbreviations and numbers into spoken forms can help."
          ),
          callout(
            "info",
            "Türkçe için birden fazla ses deneyin",
            "Try multiple voices for Turkish",
            "Tek bir model tüm cümlelerde aynı kalitede olmayabilir. Kısa bir test metniyle farklı Türkçe modelleri karşılaştırın; hız, ton ve telaffuz farklarını dinleyin. Ses seviyesini sabitlemek ve kırpılmayı önlemek için çıktıyı ffmpeg ile normalize edebilirsiniz. Asistan sesi olarak kullanacaksanız yanıtları kısa ve net cümleler halinde üretmek daha anlaşılır olur.",
            "A single model may not perform equally well on every sentence. Compare different Turkish models with a short test text and listen for speed, tone and pronunciation differences. You can normalise output with ffmpeg to keep volume consistent and prevent clipping. If used as an assistant voice, generating responses as short clear sentences is more intelligible."
          )
        ]
      ),
      section(
        "wake-word",
        "activity",
        "Uyandırma kelimesi: openWakeWord, Vosk ve yanlış tetiklemeyi azaltma",
        "Wake word: openWakeWord, Vosk and reducing false triggers",
        [
          p(
            `Sürekli konuşma tanıma çalıştırmak enerji ve CPU açısından pahalıdır. Bu nedenle asistanlar önce hafif bir uyandırma kelimesi modeli çalıştırır ve yalnızca tetiklendiğinde Whisper'ı devreye alır. openWakeWord açık kaynak bir uyandırma kelimesi kütüphanesidir ve özel kelimelerle model eğitilebilir. Vosk ise küçük bir gramer modeliyle kelime tabanlı tespit yapabilir. Yanlış tetiklemeleri azaltmak için eşik değerini ayarlamak, mikrofon kazancını sabitlemek ve gürültü kaynaklarını azaltmak gerekir.`,
            `Running continuous speech recognition is expensive in energy and CPU. Assistants therefore run a lightweight wake word model first and activate Whisper only when triggered. openWakeWord is an open-source wake word library and custom words can be trained. Vosk can perform keyword detection with a small grammar model. To reduce false triggers adjust the threshold, fix microphone gain and reduce noise sources.`
          ),
          code(
            "openWakeWord kurulumu ve test",
            "Installing and testing openWakeWord",
            `python3 -m venv ~/wake-env
source ~/wake-env/bin/activate
pip install openwakeword
python3 -c "import openwakeword; print(openwakeword.__version__)"
python3 -c "from openwakeword.model import Model; m=Model(); print(list(m.models.keys()))"
arecord -D default -f S16_LE -r 16000 -c 1 -d 5 test_wake.wav
python3 -c "import wave, numpy as np; from openwakeword.model import Model; w=wave.open('test_wake.wav'); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16); m=Model(); print([m.predict(a[i:i+1280]) for i in range(0,len(a)-1280,1280)][-5:])"`,
            "openWakeWord 16 kHz tek kanal ses bekler. Test kaydında uyandırma kelimesini söyleyip skor çıktısını inceleyin; eşik değerini kendi ortamınızda belirleyin. Hazır modeller yerine kendi uyandırma kelimenizi eğitmek için projenin eğitim betiklerini kullanabilirsiniz. Arka planda müzik veya konuşma varsa yanlış tetikleme oranı artabilir.",
            "openWakeWord expects 16 kHz mono audio. In a test recording say the wake word and inspect the score output; determine the threshold in your own environment. To train your own wake word instead of using ready models use the project's training scripts. False triggers increase when music or conversation is playing in the background."
          ),
          p(
            `Uyandırma kelimesi seçerken kısa, iki-üç heceli ve günlük konuşmada seyrek geçen ifadeler tercih edin. Asistanın kendi yanıtlarının uyandırma kelimesini tekrar tetiklememesi için çalma sırasında dinlemeyi geçici olarak duraklatın. Echo iptali olmayan ucuz hoparlörlerde bu sorun sık görülür. Mikrofonu asistanın sesinden uzak tutmak veya yankı önleyici yazılım kullanmak da çözüm olabilir.`,
            `When choosing a wake word prefer short two- or three-syllable phrases that occur rarely in everyday speech. Pause listening while playing a response so the assistant's own speech does not retrigger the wake word. This problem is common with cheap speakers that lack echo cancellation. Keeping the microphone away from the assistant's speaker or using echo cancellation software also helps.`
          )
        ]
      ),
      section(
        "assistant-pipeline",
        "layers",
        "Yerel asistan hattı: Ollama, Home Assistant Assist ve Wyoming",
        "Local assistant pipeline: Ollama, Home Assistant Assist and Wyoming",
        [
          p(
            `Asistanın akıl yürütme katmanı iki yaklaşımla kurulabilir. Kural tabanlı yaklaşımda belirli cümle kalıpları niyetlere eşlenir ve ışık açma, sıcaklık okuma gibi komutlar güvenilir biçimde çalıştırılır. Üretken yaklaşımda yerel bir dil modeli serbest konuşmayı yanıtlar. İkisini birleştirmek en pratik yoldur: önce Home Assistant Assist niyetleri yakalar, eşleşme yoksa istek Ollama gibi yerel bir modele iletilir. Wyoming protokolü Whisper, Piper ve diğer servisleri Home Assistant'a standart bir arayüzle bağlar.`,
            `The assistant's reasoning layer can be built in two ways. In the rule-based approach specific sentence patterns map to intents and commands such as turning on a light or reading temperature run reliably. In the generative approach a local language model answers open conversation. Combining both is the most practical path: Home Assistant Assist first matches intents, and if there is no match the request goes to a local model such as Ollama. The Wyoming protocol connects Whisper, Piper and other services to Home Assistant through a standard interface.`
          ),
          table(
            ["Yaklaşım", "Güçlü yön", "Zayıf yön", "Kullanım"],
            ["Approach", "Strength", "Weakness", "Use"],
            [
              ["Kural tabanlı niyet", "Hızlı, öngörülebilir, yerel", "Sınırlı cümle kalıpları", "Ev otomasyonu komutları"],
              ["Yerel LLM", "Serbest konuşma, özet, soru yanıtlama", "Halüsinasyon, gecikme, kaynak", "Sohbet, bilgi, yaratıcı görev"],
              ["RAG + LLM", "Şirket belgelerine dayalı yanıt", "Kurulum ve güncelleme yükü", "Destek ve bilgi bankası"],
              ["Hibrit", "Güvenilir komut + esnek sohbet", "Daha karmaşık orkestrasyon", "Önerilen genel kurulum"]
            ],
            [
              ["Rule-based intent", "Fast, predictable, local", "Limited sentence patterns", "Home automation commands"],
              ["Local LLM", "Open conversation, summaries, questions", "Hallucination, latency, resources", "Chat, information, creative tasks"],
              ["RAG + LLM", "Answers grounded in documents", "Setup and update overhead", "Support and knowledge base"],
              ["Hybrid", "Reliable commands plus flexible chat", "More complex orchestration", "Recommended general setup"]
            ]
          ),
          code(
            "Ollama ile yerel model çalıştırma",
            "Running a local model with Ollama",
            `curl -fsSL https://ollama.com/install.sh | sh
ollama --version
ollama pull qwen2.5:7b
ollama pull llama3.2:3b
ollama list
ollama run qwen2.5:7b "Introduce yourself briefly as a voice assistant."
curl -s http://127.0.0.1:11434/api/tags | head -c 500`,
            "Türkçe yanıtlarda başarı için çok dilli modeller tercih edin; model boyutu arttıkça kalite artar ancak RAM ve yanıt süresi de artar. Ollama yerel HTTP API'si 11434 portunda dinler; dışarı açmayın. Sistem isteminde asistanın kısa, doğrudan ve sesli okunmaya uygun cümleler kurmasını isteyin. Halüsinasyon riskini azaltmak için bilmediği konularda açıkça belirtmesini söyleyin.",
            "Prefer multilingual models for Turkish responses; quality increases with model size but RAM use and response time increase too. The Ollama local HTTP API listens on port 11434; do not expose it externally. In the system prompt ask the assistant to produce short, direct sentences suitable for reading aloud. To reduce hallucination tell it to state clearly when it does not know."
          )
        ]
      ),
      section(
        "build-local",
        "code",
        "Uçtan uca yerel asistan betiği ve systemd servisi",
        "End-to-end local assistant script and systemd service",
        [
          p(
            `Aşağıdaki örnek betik, hazır bir WAV kaydını Whisper ile metne çevirir, metni Ollama ile yanıtlar ve yanıtı Piper ile sese dönüştürür. Betikte yorum satırı kullanılmaz; hata durumunda set -euo pipefail ile erken çıkar ve geçici dosyaları temizler. Gerçek bir asistan için mikrofon kaydı, uyandırma kelimesi ve yanıt çalma adımları da eklenmelidir.`,
            `The example script below transcribes a prepared WAV recording with Whisper, answers the text with Ollama and converts the answer to speech with Piper. The script uses no comment lines; it exits early on error with set -euo pipefail and cleans up temporary files. For a real assistant add microphone recording, wake word and response playback steps.`
          ),
          code(
            "assistant.sh",
            "assistant.sh",
            `set -euo pipefail
AUDIO="\${1:?usage: assistant.sh input.wav}"
WORK="$(mktemp -d)"
cleanup() { rm -rf "$WORK"; }
trap cleanup EXIT
ffmpeg -y -i "$AUDIO" -ar 16000 -ac 1 "$WORK/input.wav" >/dev/null 2>&1
./whisper.cpp/build/bin/whisper-cli -m ./whisper.cpp/models/ggml-small.bin -f "$WORK/input.wav" -l tr -nt -otxt -of "$WORK/transcript" >/dev/null 2>&1
PROMPT="$(cat "$WORK/transcript.txt")"
SYSTEM="You are a Turkish voice assistant. Answer briefly, directly and in a way suitable for reading aloud. Say when you do not know something."
printf '%s\n' "$PROMPT" | ollama run qwen2.5:7b "$SYSTEM" > "$WORK/reply.txt"
piper --model ./piper-voices/tr_TR-dfki-medium.onnx --output_file "$WORK/reply.wav" < "$WORK/reply.txt"
aplay -q "$WORK/reply.wav"
cat "$WORK/transcript.txt"
cat "$WORK/reply.txt"`,
            "Betiği çalıştırmadan önce whisper.cpp ve piper yollarını kendi dizinlerinize göre düzenleyin. Ollama servisinin çalışıyor olması gerekir. Piper'ı doğrudan hoparlöre bağlamak worm veya paplay kullanılabilir; bu örnekte aplay ile WAV oynatılır. Gerçek zamanlı kullanımda her istek için yeni süreç başlatmak gecikmeyi artırır; modeli bellekte tutan kalıcı bir servis daha hızlıdır.",
            "Before running the script adjust the whisper.cpp and Piper paths to your directories. The Ollama service must be running. Piper can be connected directly to the speaker or to paplay; this example plays WAV with aplay. In real-time use starting a new process for each request increases latency; a persistent service keeping models in memory is faster."
          ),
          p(
            `Betiği sürekli çalışan bir servise dönüştürmek için systemd kullanıcı birimi oluşturabilirsiniz. Böylece asistan oturum açıldığında başlar ve çökerse yeniden başlatılır. Ancak sürekli mikrofon dinleme gizlilik açısından kullanıcının bilinçli tercihi olmalıdır; servis yalnızca uyandırma kelimesi modelini çalıştırmalı, kayda başlamadan önce tamponı temizlemelidir. Günlüklerde kullanıcı ses içeriğini saklamamak için metin çıktılarını günlüğe yazmayın.`,
            `To turn the script into an always-running service create a systemd user unit. Then the assistant starts at login and restarts if it crashes. However continuous microphone listening must be a conscious user choice for privacy; the service should run only the wake word model and clear the buffer before recording. Avoid writing transcript output to logs so user speech content is not retained.`
          )
        ]
      ),
      section(
        "home-assistant-integration",
        "house",
        "Home Assistant Assist, Wyoming ve akıllı ev entegrasyonu",
        "Home Assistant Assist, Wyoming and smart home integration",
        [
          p(
            `Home Assistant kullanıyorsanız Assist, sesli komutları yerel olarak işleyen bir çerçeve sunar. Whisper konuşma tanıma, Piper metin-ses dönüştürme ve bir niyet işleyiciyle birlikte çalışır. Container kurulumunda Whisper ve Piper'ı Wyoming sunucusu olarak ayrı konteynerlerde çalıştırıp Home Assistant'a Wyoming entegrasyonuyla ekleyebilirsiniz. Assist'in gücü, komutları Home Assistant varlıklarına ve otomasyonlarına doğrudan bağlamasıdır.`,
            `If you use Home Assistant, Assist provides a framework that processes voice commands locally. It works with Whisper speech recognition, Piper text-to-speech and an intent handler. In a Container install you can run Whisper and Piper as separate Wyoming server containers and add them to Home Assistant through the Wyoming integration. The strength of Assist is connecting commands directly to Home Assistant entities and automations.`
          ),
          code(
            "Wyoming Whisper ve Piper konteynerleri",
            "Wyoming Whisper and Piper containers",
            `mkdir -p ~/voice-services
docker run -d --name wyoming-whisper --restart unless-stopped -p 10300:10300 -v ~/voice-services/whisper:/data rhasspy/wyoming-whisper:latest --model small-int8 --language tr
docker run -d --name wyoming-piper --restart unless-stopped -p 10200:10200 -v ~/voice-services/piper:/data rhasspy/wyoming-piper:latest --voice tr_TR-dfki-medium
docker ps
docker logs --tail=50 wyoming-whisper
docker logs --tail=50 wyoming-piper
ss -tulpn | grep -E "10200|10300"`,
            "Home Assistant'ta Ayarlar, Cihazlar ve Servisler, Entegrasyon Ekle bölümünden Wyoming seçip sunucu adresi ve portu girin. Whisper için host IP ve 10300, Piper için host IP ve 10200 kullanılır. Assist ayarlarında konuşma tanıma motoru ve metin-ses motoru olarak bu servisleri seçin. Modelleri Türkçe için small-int8 veya medium ile değiştirerek doğruluk ve hız dengesini ayarlayın.",
            "In Home Assistant go to Settings, Devices and Services, Add Integration, choose Wyoming and enter the server address and port. Use the host IP and 10300 for Whisper and the host IP and 10200 for Piper. In Assist settings select these services as the speech-to-text and text-to-speech engines. Balance accuracy and speed by changing models to small-int8 or medium for Turkish."
          ),
          p(
            `Assist niyetleri sınırlıdır; serbest sohbet için bir konuşma ajanı veya yerel LLM entegrasyonu gerekir. Home Assistant'ta Assist için özel cümleler tanımlayarak kendi komutlarınızı ekleyebilirsiniz. Cihaz adlarını kısa ve telaffuzu kolay seçmek tanıma başarısını artırır. Sesli yanıtları kısa tutmak, hem yanıt süresini azaltır hem de yanlış anlaşılmaları önler.`,
            `Assist intents are limited; open conversation requires a conversation agent or local LLM integration. You can add your own commands by defining custom sentences for Assist in Home Assistant. Choosing short, easy-to-pronounce device names improves recognition. Keeping spoken responses short reduces both response time and misunderstandings.`
          )
        ]
      ),
      section(
        "open-source-online-alternatives",
        "globe",
        "Açık kaynak çevrimiçi alternatifler ve kendi sunucunda barındırma",
        "Open-source online alternatives and self-hosting",
        [
          p(
            `Tamamen yerel kurulum her ortamda mümkün olmayabilir. Daha güçlü modeller veya daha düşük gecikme gerektiğinde açık kaynak modelleri kendi bulut sunucunuzda veya güvendiğiniz bir sağlayıcıda çalıştırabilirsiniz. Open WebUI, LibreChat veya benzeri arayüzler Ollama ve OpenAI uyumlu yerel API'lerle çalışır. Açık kaynak ilkelerine dayalı hizmetlerde veri işleme koşullarını, model lisanslarını ve kaynak kod erişimini dikkatle inceleyin.`,
            `A fully local setup may not be possible in every environment. When stronger models or lower latency are needed you can run open-source models on your own cloud server or a trusted provider. Interfaces such as Open WebUI or LibreChat work with Ollama and OpenAI-compatible local APIs. For services based on open-source principles carefully review data processing terms, model licences and source code access.`
          ),
          table(
            ["İhtiyaç", "Yerel çözüm", "Kendi sunucunda", "Dikkat"],
            ["Need", "Local solution", "Self-hosted", "Watch out for"],
            [
              ["Konuşma tanıma", "whisper.cpp, faster-whisper", "GPU VPS üzerinde Whisper", "Ses verisinin sunucuya gitmesi"],
              ["Metin-ses", "Piper", "Piper veya Coqui TTS", "Ses klonlama ve izin"],
              ["Dil modeli", "Ollama, llama.cpp", "vLLM, Ollama sunucusu", "Lisans ve veri saklama"],
              ["Ev otomasyonu", "Home Assistant Assist", "Uzaktan Assist ajanı", "TLS, kimlik doğrulama"],
              ["Çeviri", "LibreTranslate yerel", "LibreTranslate sunucusu", "Dil kalitesi"],
              ["Arayüz", "Open WebUI yerel", "Open WebUI, LibreChat", "Çok kullanıcılı erişim"]
            ],
            [
              ["Speech recognition", "whisper.cpp, faster-whisper", "Whisper on a GPU VPS", "Audio data leaving the device"],
              ["Text-to-speech", "Piper", "Piper or Coqui TTS", "Voice cloning and consent"],
              ["Language model", "Ollama, llama.cpp", "vLLM, Ollama server", "Licence and data retention"],
              ["Home automation", "Home Assistant Assist", "Remote Assist agent", "TLS, authentication"],
              ["Translation", "Local LibreTranslate", "LibreTranslate server", "Language quality"],
              ["Interface", "Local Open WebUI", "Open WebUI, LibreChat", "Multi-user access"]
            ]
          ),
          p(
            `Çevrimiçi bir hizmete ses göndermeden önce hangi verilerin saklandığını, model eğitimi için kullanılıp kullanılmadığını ve üçüncü taraflarla paylaşılıp paylaşılmadığını kontrol edin. Kendi sunucunuzda barındırıyorsanız bile erişim günlükleri, TLS sertifikaları ve güncelleme sorumluluğu sizde olur. Gizlilik açısından en güçlü seçenek yerel çalışmadır; çevrimiçi alternatifler ise donanım sınırlamaları veya ekip kullanımı gerektiğinde anlamlıdır.`,
            `Before sending audio to an online service check what data is stored, whether it is used for model training and whether it is shared with third parties. Even when self-hosting you are responsible for access logs, TLS certificates and updates. The strongest privacy option is local operation; online alternatives make sense when hardware limits or team usage require them.`
          )
        ]
      ),
      section(
        "privacy-security",
        "lock",
        "Gizlilik, güvenlik ve ses verisi yönetimi",
        "Privacy, security and voice data handling",
        [
          p(
            `Sesli asistan mikrofonu sürekli kullanır; bu nedenle gizlilik varsayılanları kritik önemdedir. Yalnızca uyandırma kelimesi tespit edildikten sonra kayıt yapın, kayıtları geçici dizinde tutup işlem sonunda silin ve günlüklerde ses içeriği saklamayın. Model dosyalarını güvenilir kaynaklardan indirin ve lisanslarını kontrol edin. Yerel LLM'e verilen istemlerde kişisel veri veya parola bulunmamasına özen gösterin.`,
            `A voice assistant uses the microphone continuously, so privacy defaults are critical. Record only after wake word detection, keep recordings in a temporary directory and delete them after processing, and do not store audio content in logs. Download model files from trusted sources and check their licences. Be careful not to include personal data or passwords in prompts sent to the local LLM.`
          ),
          code(
            "Mikrofon izinleri ve servis güvenliği",
            "Microphone permissions and service security",
            `arecord -l
pactl list sources short
wpctl status
sudo ufw deny 10200/tcp
sudo ufw deny 10300/tcp
sudo ufw deny 11434/tcp
sudo ufw status verbose
find ~/voice-services -maxdepth 2 -type f -ls
chmod 700 ~/voice-services
ls -la ~/.config/systemd/user 2>/dev/null`,
            "Wyoming ve Ollama portlarını yalnızca yerel ağdan erişilebilir tutun; Home Assistant aynı makinedeyse 127.0.0.1 adresini kullanın. Kayıt dizinlerinin izinlerini yalnızca sahibine kısıtlayın. Mikrofonu kullanmayan uygulamaların ses kaynağına erişmesini masaüstü izin ayarlarından sınırlayın. Sistem günlüklerinde asistan çıktılarının kişisel veri içermediğini periyodik olarak kontrol edin.",
            "Keep Wyoming and Ollama ports accessible only from the local network; if Home Assistant is on the same machine use 127.0.0.1. Restrict recording directory permissions to the owner only. Limit microphone access for applications that do not need it through desktop permission settings. Periodically check that assistant output in system logs does not contain personal data."
          )
        ]
      ),
      section(
        "performance-troubleshooting",
        "alert-circle",
        "Performans, gecikme ve sorun giderme",
        "Performance, latency and troubleshooting",
        [
          p(
            `Sesli asistan deneyimini belirleyen en önemli ölçüt yanıt süresidir. Toplam gecikmeyi ölçmek için her aşamanın süresini ayrı ayrı kaydedin: kayıt, Whisper transkripsiyonu, LLM yanıtı ve Piper sentezi. Genellikle en büyük gecikme LLM veya büyük Whisper modelinden gelir. Daha küçük model, GPU hızlandırma, daha kısa istem, yanıt uzunluğunu sınırlama ve modeli bellekte tutma başlıca iyileştirme yollarıdır.`,
            `The most important metric for voice assistant experience is response time. To measure total latency log the duration of each stage separately: recording, Whisper transcription, LLM response and Piper synthesis. Usually the largest delay comes from the LLM or a large Whisper model. A smaller model, GPU acceleration, shorter prompts, limiting response length and keeping models in memory are the main improvements.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Yanıt çok yavaş", "Büyük model veya CPU yetersiz", "Küçük model, GPU, yanıt sınırı"],
              ["Transkripsiyon hatalı", "Gürültü, model boyutu veya dil", "Yakın mikrofon, small/medium, -l tr"],
              ["Ses bozuk veya kesik", "Yanlış örnekleme hızı veya tampon", "16 kHz mono, ses aygıtını kontrol edin"],
              ["Yanlış tetikleme", "Eşik düşük veya yankı", "Eşiği yükseltin, çalma sırasında duraklatın"],
              ["Piper ses çıkarmıyor", "Model yolu veya ses aygıtı", "Stderr çıktısını okuyun, aplay testi yapın"],
              ["LLM bağlantı hatası", "Ollama servisi çalışmıyor", "systemctl status ollama, port 11434"],
              ["Halüsinasyon", "Model güveni yüksek yanıt", "Sistem isteminde bilmiyorsa söyle kuralı"],
              ["Yüksek RAM", "Büyük modeller aynı anda yüklü", "Kullanılmayan modeli boşaltın, model boyutunu düşürün"]
            ],
            [
              ["Response too slow", "Large model or weak CPU", "Smaller model, GPU, response limit"],
              ["Transcription wrong", "Noise, model size or language", "Close microphone, small/medium, -l tr"],
              ["Audio broken or cut", "Wrong sample rate or buffer", "16 kHz mono, check audio device"],
              ["False trigger", "Threshold too low or echo", "Raise threshold, pause during playback"],
              ["Piper produces no sound", "Model path or audio device", "Read stderr, test with aplay"],
              ["LLM connection error", "Ollama service not running", "systemctl status ollama, port 11434"],
              ["Hallucination", "Model answers confidently", "Add unknown-means-unknown rule to system prompt"],
              ["High RAM use", "Large models loaded at once", "Unload unused model, reduce model size"]
            ]
          ),
          code(
            "Asistan servislerini tanılama",
            "Diagnosing assistant services",
            `systemctl status ollama --no-pager
journalctl -u ollama -n 50 --no-pager
ollama ps
curl -s http://127.0.0.1:11434/api/ps | head -c 500
arecord -D default -f S16_LE -r 16000 -c 1 -d 5 mic_test.wav
aplay mic_test.wav
python3 -c "import time,subprocess; t=time.time(); subprocess.run(['./whisper.cpp/build/bin/whisper-cli','-m','./whisper.cpp/models/ggml-small.bin','-f','mic_test.wav','-l','tr','-nt'],stdout=subprocess.DEVNULL); print(round(time.time()-t,2))"
nvidia-smi 2>/dev/null | head -n 20
free -h`,
            "Mikrofon test kaydını dinleyerek gürültü ve seviye sorunlarını ayırın. Whisper süresini ölçmek için küçük bir komutla kronometre çalıştırın. Ollama ps hangi modelin bellekte olduğunu gösterir. Bellek yetersizse daha küçük bir model seçin veya aynı anda birden fazla model yüklemeyin.",
            "Listen to the microphone test recording to separate noise and level problems. Time Whisper with a small command. Ollama ps shows which model is loaded in memory. If memory is insufficient choose a smaller model or avoid loading multiple models at once."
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
            ["Donanımımın hangi Whisper modelini ve LLM boyutunu kaldırabileceğini ölçtüm", "I measured which Whisper model and LLM size my hardware can run"],
            ["Whisper.cpp veya faster-whisper kurup Türkçe test kaydıyla doğruladım", "I installed whisper.cpp or faster-whisper and verified with a Turkish test recording"],
            ["Piper için Türkçe ses modelini indirip ses kalitesini test ettim", "I downloaded a Turkish voice model for Piper and tested voice quality"],
            ["Uyandırma kelimesi ve yanlış tetikleme eşiğini ayarladım", "I configured the wake word and false trigger threshold"],
            ["Yerel LLM için kısa ve sesli okumaya uygun sistem istemi yazdım", "I wrote a concise voice-friendly system prompt for the local LLM"],
            ["Uçtan uca gecikmeyi ölçtüm ve darboğazı iyileştirdim", "I measured end-to-end latency and improved the bottleneck"],
            ["Home Assistant veya kendi betiğimle entegrasyonu test ettim", "I tested integration with Home Assistant or my own script"],
            ["Mikrofon, kayıt ve günlük gizliliğini yapılandırdım", "I configured microphone, recording and log privacy"],
            ["Servis portlarını yerel ağla sınırladım ve güncellemeleri takip ediyorum", "I restricted service ports to the local network and follow updates"],
            ["Yerel ve çevrimiçi alternatifler arasındaki veri akışını belgeledim", "I documented data flow for local and online alternatives"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Whisper, Piper ve Wyoming ile tamamen yerel bir sesli asistan kurulumunu gösterir; ikincisi Türkçe olarak internet olmadan çalışan Türkçe sesli asistanı anlatır. Ek videolar İngilizce olarak Home Assistant yerel ses kurulumunu, Türkçe olarak yerel yapay zeka asistanı deneyimini ele alır.`,
            `The two main videos cover the topic in two languages: the first shows building a fully local voice assistant with Whisper, Piper and Wyoming in English; the second demonstrates a Turkish voice assistant working without internet in Turkish. The extras cover local Home Assistant voice setup in English and a local AI assistant experience in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "tQFbQr_fAbY",
              "Building a Fully Local Voice Assistant: Whisper, Piper, and Wyoming",
              "Building a Fully Local Voice Assistant: Whisper, Piper, and Wyoming",
              "BigIron AI (İngilizce)",
              "BigIron AI (English)",
              "Whisper, Piper ve Wyoming protokolünü kullanarak tamamen yerel bir sesli asistan hattının nasıl kurulacağını anlatır.",
              "Explains how to build a fully local voice assistant pipeline using Whisper, Piper and the Wyoming protocol."
            ),
            video(
              "U2uNYrmzmRA",
              "İnternetsiz Türkçe Sesli Asistan: Tek Tıkla Kur, Kısayolla Konuş",
              "İnternetsiz Türkçe Sesli Asistan: Tek Tıkla Kur, Kısayolla Konuş",
              "Baretli Kafa (Türkçe)",
              "Baretli Kafa (Turkish)",
              "İnternet bağlantısı olmadan çalışan Türkçe bir sesli asistanın kurulumunu ve kısayolla kullanımını gösterir.",
              "Demonstrates installing and using with a shortcut a Turkish voice assistant that works without an internet connection."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Home Assistant Voice cihazında Whisper ve Piper ile yerel kurulumu gösterir; ikincisi Türkçe olarak yerel yapay zeka ve sesli asistan deneyimini anlatır.`,
            `Two extras: the first shows local setup with Whisper and Piper on a Home Assistant Voice device in English; the second covers a local AI and voice assistant experience in Turkish.`,
            [
              video(
                "1eZJPhR30ek",
                "Home Assistant Voice Preview Edition (VPE) #03 | Local Setup with Whisper & Piper",
                "Home Assistant Voice Preview Edition (VPE) #03 | Local Setup with Whisper & Piper",
                "Thorsten-Voice (İngilizce)",
                "Thorsten-Voice (English)",
                "Home Assistant Voice cihazında Whisper ve Piper kullanarak yerel sesli asistan kurulumunu gösterir.",
                "Shows setting up a local voice assistant on the Home Assistant Voice device using Whisper and Piper."
              ),
              video(
                "hU9epXxrXDc",
                "Yeni Yapay Zeka Sistemim",
                "Yeni Yapay Zeka Sistemim",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Yerel yapay zeka ve sesli asistan bileşenlerini kendi sisteminde nasıl kurduğunu Türkçe olarak anlatır.",
                "Explains in Turkish how he set up local AI and voice assistant components on his own system."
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
            `Aşağıdaki sekiz resmî kaynak Whisper, whisper.cpp, faster-whisper, Piper, openWakeWord, Ollama, Wyoming ve Home Assistant Assist konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve model lisanslarını kendi ortamınızda doğrulayın.`,
            `The eight official resources below are primary references for Whisper, whisper.cpp, faster-whisper, Piper, openWakeWord, Ollama, Wyoming and Home Assistant Assist. Verify version differences and model licences in your own environment.`
          ),
          links("", "", [
            ext("https://github.com/ggerganov/whisper.cpp", "whisper.cpp", "Whisper'ın C++ uygulaması, derleme seçenekleri ve model indirme araçları.", "C++ implementation of Whisper, build options and model download tools."),
            ext("https://github.com/SYSTRAN/faster-whisper", "faster-whisper", "CTranslate2 tabanlı hızlı Whisper kütüphanesi ve kullanım örnekleri.", "Fast Whisper library based on CTranslate2 with usage examples."),
            ext("https://github.com/rhasspy/piper", "Piper", "Piper nöral metin-ses dönüştürme sistemi ve ses modeli bağlantıları.", "Piper neural text-to-speech system and voice model links."),
            ext("https://github.com/dscripka/openWakeWord", "openWakeWord", "Açık kaynak uyandırma kelimesi tespiti ve özel model eğitimi.", "Open-source wake word detection and custom model training."),
            ext("https://github.com/ollama/ollama", "Ollama", "Yerel dil modellerini çalıştırmak için komut satırı ve API belgeleri.", "Command line and API documentation for running local language models."),
            ext("https://www.home-assistant.io/voice_control/", "Home Assistant Voice Control", "Assist, yerel ses işleme ve sesli komut entegrasyonu belgeleri.", "Documentation for Assist, local voice processing and voice command integration."),
            ext("https://developers.home-assistant.io/docs/voice/", "Home Assistant Voice Development", "Wyoming protokolü, ses işleme hattı ve geliştirici belgeleri.", "Wyoming protocol, voice pipeline and developer documentation."),
            ext("https://rhasspy.readthedocs.io/", "Rhasspy", "Açık kaynak sesli asistan çerçevesi ve yerel niyet işleme belgeleri.", "Open-source voice assistant framework and local intent processing documentation.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideVoiceAssistant]);

})();
