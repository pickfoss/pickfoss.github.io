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


  var guideAudioProduction = {
    id: "linux-multichannel-audio-production-ardour",
    category: "install-hardware",
    order: 13.5,
    icon: "music",
    tone: "plum",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 37,
    level: L("Orta", "Intermediate"),
    title: L(
      "Ses Prodüksiyonu: Linux'ta Çok Kanallı Kayıt ve Miksleme (Ardour + JACK/PipeWire)",
      "Audio Production: Multichannel Recording and Mixing on Linux (Ardour + JACK/PipeWire)"
    ),
    summary: L(
      "Ardour, PipeWire ve JACK uyumluluk katmanıyla düşük gecikmeli çok kanallı kayıt ve profesyonel miksleme kurun: ses zinciri, gerçek zamanlı ayarlar, oturum yönetimi, veri yolu mimarisi, eklentiler, mastering ve sorun giderme.",
      "Build a low-latency multichannel recording and professional mixing workflow with Ardour, PipeWire and the JACK compatibility layer: signal chain, real-time settings, session management, bus architecture, plugins, mastering and troubleshooting."
    ),
    highlights: L(
      [
        "Dijital ses zinciri, örnekleme hızı, tampon boyutu ve gecikme hesabı",
        "PipeWire/JACK gerçek zamanlı yapılandırma, ses arayüzü ve xrun tanılama",
        "Ardour oturumu, iz ve veri yolu yönlendirmesi, çok kanallı kayıt ve komping",
        "LV2/VST3 eklentiler, miks teknikleri, LUFS mastering ve güvenli dışa aktarma"
      ],
      [
        "Digital audio chain, sample rate, buffer size and latency calculation",
        "PipeWire/JACK real-time configuration, audio interface and xrun diagnostics",
        "Ardour sessions, track and bus routing, multichannel recording and comping",
        "LV2/VST3 plugins, mixing techniques, LUFS mastering and safe export"
      ]
    ),
    tags: L(
      ["Linux", "Ardour", "PipeWire", "JACK", "Ses Prodüksiyonu", "Kayıt", "Miks"],
      ["Linux", "Ardour", "PipeWire", "JACK", "Audio Production", "Recording", "Mixing"]
    ),
    sections: [
      section(
        "signal-chain",
        "circle-help",
        "Dijital ses zinciri: kaynaktan hoparlöre",
        "The digital audio chain: from source to speakers",
        [
          p(
            `Çok kanallı kayıt ve miksleme, sinyal zincirinin her aşamasını anlamayı gerektirir. Mikrofon veya enstrüman analog bir sinyal üretir; ses arayüzü bu sinyali ön yükselticiyle güçlendirir, analog-dijital dönüştürücüyle örnekler ve USB veya PCIe üzerinden bilgisayara gönderir. Bilgisayarda ses sunucusu tamponları toplar, DAW işler ve monitör çıkışından dijital-analog dönüştürücüye geri gönderir. Bu zincirdeki her gecikme ve her kazanç aşaması son kaliteyi doğrudan etkiler.`,
            `Multichannel recording and mixing require understanding every stage of the signal chain. A microphone or instrument produces an analogue signal; the audio interface amplifies it with a preamp, samples it with an analogue-to-digital converter and sends it to the computer over USB or PCIe. On the computer the audio server buffers data, the DAW processes it and the monitor output sends it back to the digital-to-analogue converter. Every delay and every gain stage in this chain directly affects final quality.`
          ),
          table(
            ["Aşama", "Görevi", "Tipik değer veya örnek", "Dikkat"],
            ["Stage", "Role", "Typical value or example", "Watch out for"],
            [
              ["Örnekleme hızı", "Saniyedeki örnek sayısı", "44,1 kHz veya 48 kHz", "Tüm cihazları aynı oranda tutun"],
              ["Bit derinliği", "Dijital genlik çözünürlüğü", "24 bit kayıt", "Kırpılmayı önlemek için headroom"],
              ["Tampon", "Gecikme ile kararlılık dengesi", "128 veya 256 örnek", "Düşük tampon daha çok CPU ister"],
              ["Gecikme", "Tampon bölü örnekleme hızı", "256/48000 = 5,3 ms", "Gidiş-dönüş iki katıdır"],
              ["Kazanç", "Sinyal seviyesi", "Tepe -12 ile -6 dBFS arası", "Kırpma ve gürültü tabanı"],
              ["Örnek biçimi", "Dosya kalitesi", "WAV 24 bit veya 32 bit float", "Ara dosyalarda kayıplı sıkıştırma yapmayın"]
            ],
            [
              ["Sample rate", "Samples per second", "44.1 kHz or 48 kHz", "Keep all devices at the same rate"],
              ["Bit depth", "Digital amplitude resolution", "24-bit recording", "Leave headroom to avoid clipping"],
              ["Buffer", "Latency versus stability", "128 or 256 samples", "Smaller buffers need more CPU"],
              ["Latency", "Buffer divided by sample rate", "256/48000 = 5.3 ms", "Round trip is twice that"],
              ["Gain", "Signal level", "Peak between -12 and -6 dBFS", "Clipping and noise floor"],
              ["Sample format", "File quality", "WAV 24-bit or 32-bit float", "Avoid lossy compression for intermediates"]
            ]
          ),
          p(
            `Kayıt sırasında hedefiniz temiz ve yeterli headroom bırakan bir sinyal yakalamaktır. Tepe seviyesini -12 dBFS civarında tutmak, sonradan beklenmedik bir yükselme olduğunda kırpılmayı önler. 24 bit kayıtta gürültü tabanı çok düşük olduğu için sinyali sonuna kadar yükseltmek gerekmez. Monitör seviyesini kulak sağlığını koruyacak düzeyde tutun ve uzun oturumlarda düzenli ara verin.`,
            `Your goal while recording is to capture a clean signal with sufficient headroom. Keeping peaks around -12 dBFS prevents clipping if an unexpected transient arrives. With 24-bit recording the noise floor is very low, so the signal does not need to be pushed to the limit. Keep monitoring levels at a level that protects your hearing and take regular breaks during long sessions.`
          )
        ]
      ),
      section(
        "pipewire-jack",
        "network",
        "PipeWire, JACK uyumluluğu ve gerçek zamanlı ayarlar",
        "PipeWire, JACK compatibility and real-time settings",
        [
          p(
            `Modern Linux dağıtımlarında ses altyapısı PipeWire'dır. PipeWire hem PulseAudio uygulamalarını hem de JACK uygulamalarını tek grafik üzerinde çalıştırabilir. Ardour gibi JACK istemcileri pipewire-jack paketi ve pw-jack sarmalayıcısıyla PipeWire'a bağlanır. Bu sayede tarayıcı sesi, medya oynatıcı ve DAW aynı anda çalışabilir; ayrı bir JACK daemon başlatmak ve PulseAudio'yu durdurmak gerekmez.`,
            `On modern Linux distributions the audio infrastructure is PipeWire. PipeWire runs both PulseAudio and JACK applications on one graph. JACK clients such as Ardour connect to PipeWire through the pipewire-jack package and the pw-jack wrapper. This lets browser audio, a media player and a DAW run at the same time without starting a separate JACK daemon or stopping PulseAudio.`
          ),
          code(
            "PipeWire ve JACK katmanını doğrulama",
            "Verifying the PipeWire and JACK layer",
            `systemctl --user status pipewire pipewire-pulse wireplumber --no-pager
pw-top
pw-jack jack_lsp
pw-jack ardour
PIPEWIRE_LATENCY=256/48000 pw-jack ardour
wpctl status
wpctl settings --list`,
            "pw-top gerçek zamanlı olarak grafikteki düğümleri, tampon boyutlarını ve hata sayılarını gösterir. pw-jack jack_lsp çıktısı sistem giriş ve çıkışlarını listeler. Ardour'u düşük gecikmeyle açmak için PIPEWIRE_LATENCY değerini örnek oranıyla birlikte verin; kararsızlık başlarsa 256 veya 512 değerine çıkın.",
            "pw-top shows nodes in the graph, buffer sizes and error counts in real time. pw-jack jack_lsp lists system inputs and outputs. To launch Ardour with low latency set PIPEWIRE_LATENCY together with the sample rate; if instability appears increase the value to 256 or 512."
          ),
          p(
            `Gerçek zamanlı ses işleme için kullanıcı hesabının yeterli zamanlama önceliğine ve bellek kilitleme hakkına sahip olması gerekir. Birçok dağıtımda kullanıcıyı audio grubuna eklemek ve limits.d altında rtprio ile memlock sınırlarını yükseltmek gerekir. PipeWire ayrıca RTKit veya kendi gerçek zamanlı zamanlayıcısı üzerinden bu hakları kullanır. Bu ayarlar yapılmazsa xrun sayısı artar ve kayıt sırasında tıkırtılar oluşur.`,
            `Real-time audio processing requires the user account to have sufficient scheduling priority and memory locking permission. On many distributions you need to add the user to the audio group and raise the rtprio and memlock limits under limits.d. PipeWire uses these permissions through RTKit or its own real-time scheduler. Without these settings xrun counts rise and clicks appear during recording.`
          ),
          code(
            "Gerçek zamanlı ses izinleri",
            "Real-time audio permissions",
            `groups
ulimit -r -l
sudo usermod -aG audio $USER
sudo tee /etc/security/limits.d/99-audio.conf >/dev/null <<'EOF'
@audio - rtprio 95
@audio - memlock unlimited
@audio - nice -19
EOF
newgrp audio
systemctl --user restart pipewire pipewire-pulse wireplumber
journalctl --user -u pipewire -b --no-pager | tail -n 30`,
            "Değişikliklerin etkili olması için oturumu kapatıp açmak gerekir. PipeWire servislerini yeniden başlatmak mevcut ses oturumlarını kısa süre kesintiye uğratır. limits.conf ayarları yalnızca yeni oturumlarda okunur; bu yüzden test etmeden önce yeniden oturum açın.",
            "Logging out and back in is required for the changes to take effect. Restarting PipeWire services briefly interrupts existing audio sessions. limits.conf settings are read only in new sessions, so log in again before testing."
          )
        ]
      ),
      section(
        "interface-setup",
        "cpu",
        "Ses arayüzü seçimi, bağlantı ve düşük gecikme testi",
        "Audio interface selection, connection and low-latency testing",
        [
          p(
            `Çok kanallı kayıt için USB ses arayüzü en yaygın seçenektir. Arayüzün sınıf uyumlu olması Linux'ta sürücü gerektirmeden çalışmasını sağlar. USB 2.0 veya üzeri bir port ve mümkünse doğrudan anakart üzerindeki kontrolcüye bağlantı önerilir; hub kullanmak gecikmeyi ve kesintileri artırabilir. Kayıt sırasında Wi-Fi, web kamerası ve harici disk gibi aynı USB kontrolcüsünü paylaşan aygıtları yük altında bırakmayın.`,
            `A USB audio interface is the most common choice for multichannel recording. A class-compliant interface works on Linux without a proprietary driver. Use a USB 2.0 or newer port and preferably connect directly to a controller on the motherboard; hubs can increase latency and dropouts. During recording avoid loading Wi-Fi, webcams or external disks that share the same USB controller.`
          ),
          code(
            "Ses aygıtlarını ve yeteneklerini listeleme",
            "Listing audio devices and capabilities",
            `aplay -l
arecord -l
cat /proc/asound/cards
lsusb
dmesg --ctime | grep -i -E 'snd|usb|audio' | tail -n 40
arecord -D hw:1,0 -f S24_3LE -r 48000 -c 2 -d 10 test.wav
aplay -D hw:1,0 test.wav`,
            "hw:1,0 ifadesi ikinci kartın ilk aygıtı anlamına gelir; sizin sisteminizde kart numarası farklı olabilir. arecord komutu on saniyelik bir test kaydı alır. Kayıt dosyasını dinlemek giriş seviyesinin ve kanal düzeninin doğru olduğunu doğrular. Arayüz 24 bit kayıt desteklemiyorsa S24_3LE yerine S16_LE deneyin.",
            "hw:1,0 means the first device on the second card; the card number may differ on your system. The arecord command records ten seconds of test audio. Listening to the file confirms input level and channel mapping. If the interface does not support 24-bit recording try S16_LE instead of S24_3LE."
          ),
          p(
            `Gecikmeyi ölçmek için DAW içinde yuvarlak geri dönüş testi yapın veya qjackctl ve pw-top göstergelerini izleyin. 48 kHz örnekleme hızında 128 örnek tampon yaklaşık 2,7 ms tek yön gecikme, 256 örnek yaklaşık 5,3 ms demektir. Kulaklıkla çalışırken bu değerler rahattır; hoparlörle akustik geri besleme riski varsa daha büyük tampon kullanın. Kayıt sırasında xrun oluşuyorsa tamponu büyütmek, önce gereksiz uygulamaları kapatmaktan daha hızlı çözüm olabilir.`,
            `To measure latency run a loopback test in the DAW or watch the qjackctl and pw-top meters. At a 48 kHz sample rate a 128-sample buffer is about 2.7 ms one-way latency and 256 samples is about 5.3 ms. These values are comfortable with headphones; if acoustic feedback is a risk with speakers use a larger buffer. If xruns occur during recording, increasing the buffer may solve it faster than closing applications one by one.`
          )
        ]
      ),
      section(
        "ardour-session",
        "file-text",
        "Ardour oturumu oluşturma ve yönlendirme temelleri",
        "Creating an Ardour session and routing fundamentals",
        [
          p(
            `Ardour'u ilk açtığınızda Audio/MIDI Setup penceresi gelir. Ses sistemi olarak JACK seçin, örnekleme hızını arayüzünüzle aynı yapın ve tampon boyutunu belirleyin. Yeni oturumda boş şablonu seçin, oturum adını anlamlı verin ve çalışma dizinini yedeklenen bir diskte tutun. Oturum klasörü içinde ses dosyaları, otomatik yedekler ve proje durumu birlikte saklanır; bu nedenle oturum klasörünü tek başına taşımak ve yedeklemek gerekir.`,
            `When you first open Ardour the Audio/MIDI Setup window appears. Select JACK as the audio system, set the sample rate to match your interface and choose the buffer size. In a new session select the empty template, give the session a meaningful name and keep the working directory on a backed-up disk. The session folder stores audio files, automatic backups and project state together, so the session folder must be moved and backed up as a unit.`
          ),
          p(
            `Ardour'da her iz bir girişe bağlanır ve bir çıkışa gönderilir. Varsayılan olarak izler master veri yoluna bağlıdır. Bir izin giriş düğmesine tıklayarak arayüzünüzün hangi kanalından ses alacağını seçin. Mikrofon girişi mono, stereo klavye veya enstrüman çifti stereo olabilir. Kayıt için izin kayıt düğmesini etkinleştirmek, yeterli seviyeyi görmek ve transport çubuğundan kayıt modunu seçmek gerekir.`,
            `In Ardour every track connects to an input and is routed to an output. By default tracks go to the master bus. Click the input button on a track to choose which interface channel it receives. A microphone input is mono, while a stereo keyboard or instrument pair can be stereo. To record, enable the track record button, verify a healthy level and select record mode on the transport bar.`
          ),
          table(
            ["Nesne", "Görevi", "Tipik kullanım", "Dikkat"],
            ["Object", "Role", "Typical use", "Watch out for"],
            [
              ["Ses izi", "Kayıtlı veya içe aktarılmış sesi taşır", "Vokal, gitar, davul kanalı", "Giriş ve çıkış yönlendirmesi"],
              ["MIDI izi", "MIDI verisi ve sanal enstrüman", "Klavye, davul makinesi", "Saat kaynağı ve kanal seçimi"],
              ["Veri yolu", "Birden çok izi toplar", "Davul bus, vokal bus", "Kazanç ve işleme sırası"],
              ["Gönder", "Sinyalin bir kısmını başka yola aktarır", "Reverb ve delay gönderileri", "Pre/post fader seçimi"],
              ["Eklenti", "Sinyali gerçek zamanlı işler", "EQ, kompresör, reverb", "Gecikme telafisi ve CPU yükü"],
              ["Master", "Son çıkışı toplar", "Monitör ve dışa aktarma", "Kırpılmaya karşı headroom"]
            ],
            [
              ["Audio track", "Carries recorded or imported audio", "Vocal, guitar, drum channel", "Input and output routing"],
              ["MIDI track", "MIDI data and virtual instrument", "Keyboard, drum machine", "Clock source and channel selection"],
              ["Bus", "Sums multiple tracks", "Drum bus, vocal bus", "Gain and processing order"],
              ["Send", "Routes part of the signal elsewhere", "Reverb and delay sends", "Pre/post fader choice"],
              ["Plugin", "Processes the signal in real time", "EQ, compressor, reverb", "Latency compensation and CPU load"],
              ["Master", "Sums the final output", "Monitoring and export", "Headroom against clipping"]
            ]
          ),
          callout(
            "tip",
            "Oturumu hemen anlamlı adlarla düzenleyin",
            "Name and organise the session immediately",
            "Kayıt ilerledikçe izleri yeniden adlandırmak ve renk kodları vermek, miks aşamasında hangi kanalın ne olduğunu hatırlamayı kolaylaştırır. Her izin adına enstrümanı ve kanal numarasını yazın; örneğin Gitar_01, Vokal_Ana gibi. Oturum şablonu oluşturup sık kullandığınız veri yolu yapısını kaydetmek daha da hızlıdır.",
            "Renaming tracks and assigning colour codes as recording progresses makes it easier to remember which channel is which during mixing. Include the instrument and channel number in each track name, for example Gtr_01 or LeadVox. Creating a session template and saving your usual bus structure is even faster."
          )
        ]
      ),
      section(
        "recording-drums",
        "music",
        "Çok kanallı kayıt: davul, gitar, vokal ve yığın kayıt",
        "Multichannel recording: drums, guitar, vocals and overdubs",
        [
          p(
            `Çok kanallı kayıtta en kritik konu kanallar arası faz uyumudur. Davul gibi birden fazla mikrofonla kaydedilen kaynaklarda mikrofon mesafeleri eşitlenmeli veya geçişleri hizalayan bir faz kontrolü yapılmalıdır. Kayıttan önce her kanalın seviyesini ayrı ayrı ayarlayın, phantom power gerektiren kondansatör mikrofonların düğmesini yalnızca gerektiğinde açın ve kulaklık mix'ini müzisyenin isteğine göre hazırlayın. Metronom kullanmak comping ve düzenleme aşamasında işinizi büyük ölçüde kolaylaştırır.`,
            `The critical issue in multichannel recording is phase coherence between channels. For sources captured with multiple microphones such as drums, distances must be equalised or phase alignment checked. Before recording set each channel level individually, enable phantom power only when a condenser microphone needs it and prepare the headphone mix according to the performer's request. Using a click track greatly simplifies comping and editing later.`
          ),
          code(
            "Kayıt öncesi disk ve performans hazırlığı",
            "Disk and performance preparation before recording",
            `df -h
sudo sysctl vm.swappiness=10
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor
sudo cpupower frequency-set -g performance
pw-top
uptime
dmesg --ctime | grep -i xhci | tail -n 20`,
            "Kayıt sırasında yeterli disk alanı olduğundan emin olun. 24 bit 48 kHz stereo kayıt saatte yaklaşık 1 GB yer kaplar; çok kanallı oturumda bu değer katlanır. CPU frekans yöneticisini performance yapmak veya en azından powersave'den çıkmak xrun riskini azaltır. Kayıt öncesi boş bir test kaydı yapıp xrun sayısını pw-top ile izleyin.",
            "Ensure there is enough disk space during recording. 24-bit 48 kHz stereo recording uses about 1 GB per hour; a multichannel session multiplies that. Setting the CPU governor to performance or at least leaving powersave reduces xrun risk. Record a short test and watch the xrun count with pw-top before the actual session."
          ),
          p(
            `Vokal ve gitar gibi overdub kayıtlarında dinleme gecikmesini azaltmak için doğrudan monitörleme özelliğini kullanın. Ses arayüzünüzün donanım dinleme özelliği varsa DAW gecikmesinden bağımsız anlık dinleme sağlar. Yazılım monitörlemesinde ise tampon boyutunu mümkün olduğunca düşük tutun. Punch kaydı ve döngü kaydı ile belirli bir bölümü tekrar tekrar kaydedip en iyi alımı seçebilirsiniz; her alım farklı şeritte tutulduğunda karşılaştırma kolaylaşır.`,
            `For overdubs such as vocals and guitars use direct monitoring to reduce monitoring latency. If your audio interface has hardware monitoring it provides instant monitoring independent of DAW latency. With software monitoring keep the buffer as small as possible. Punch recording and loop recording let you capture a section repeatedly and choose the best take; keeping each take on a separate lane makes comparison easier.`
          )
        ]
      ),
      section(
        "mixing-bus",
        "layers",
        "Miksleme: veri yolu mimarisi, EQ, dinamik işleme ve efekt gönderileri",
        "Mixing: bus architecture, EQ, dynamics processing and effect sends",
        [
          p(
            `İyi bir miks birbirinden bağımsız fader ayarlarından çok, düzenli bir veri yolu mimarisinden doğar. Davul, bas, gitar, klavye ve vokal gibi grupları kendi veri yollarında toplamak, hem CPU yükünü azaltır hem de miks üzerinde toplu kontrol sağlar. Her veri yolunda önce temizleme amaçlı yüksek geçiren filtre, ardından gerekliyse düzeltici EQ, sonra dinamik işleme ve en son renk verme amaçlı efektler kullanın.`,
            `A good mix comes more from an organised bus architecture than from isolated fader moves. Grouping drums, bass, guitars, keyboards and vocals on their own buses reduces CPU load and gives collective control over the mix. On each bus use a corrective high-pass filter first, then corrective EQ if needed, then dynamics and finally colour effects.`
          ),
          table(
            ["İşlem", "Amaç", "Tipik kullanım", "Yaygın hata"],
            ["Process", "Purpose", "Typical use", "Common mistake"],
            [
              ["Yüksek geçiren filtre", "Gereksiz düşük frekansları temizler", "Vokal ve gitarda 80-100 Hz", "Bas ve kick'te aşırı kesme"],
              ["Parametrik EQ", "Sorunlu frekansları düzeltir", "Rezonans ve bulanıklık azaltma", "Kulakla değil gözle EQ yapmak"],
              ["Kompresör", "Dinamik aralığı daraltır", "Vokal ve bas kontrolü", "Aşırı sıkıştırma ve pump etkisi"],
              ["Kapı", "Gürültü ve bleed'i azaltır", "Davul kanalları", "Doğal decay'i kesmek"],
              ["Gönder efekti", "Ortak mekan yaratır", "Reverb ve delay bus", "Her izde ayrı reverb kullanmak"],
              ["Paralel işleme", "Sinyali kopyalayıp işler", "Paralel kompresyon", "Faz kayması ve gecikme"]
            ],
            [
              ["High-pass filter", "Removes unnecessary low frequencies", "80-100 Hz on vocals and guitars", "Over-cutting bass and kick"],
              ["Parametric EQ", "Fixes problematic frequencies", "Reducing resonance and mud", "EQ by eyes instead of ears"],
              ["Compressor", "Reduces dynamic range", "Vocal and bass control", "Over-compression and pumping"],
              ["Gate", "Reduces noise and bleed", "Drum channels", "Cutting natural decay"],
              ["Send effect", "Creates shared space", "Reverb and delay bus", "Using separate reverb on every track"],
              ["Parallel processing", "Copies and processes the signal", "Parallel compression", "Phase shift and latency"]
            ]
          ),
          p(
            `Miks kararlarını verirken referans dinleme yapın. Kendi miks'inizi birkaç ticari referans parçayla aynı ses seviyesinde karşılaştırmak, kulak yorgunluğundan kaynaklanan yanlış denge kararlarını azaltır. Monitör hoparlörlerinde ve kulaklıkta ayrı ayrı dinleyin; düşük frekansların küçük hoparlörlerde duyulmadığını unutmayın. Master veri yolunda 6 dB civarı headroom bırakın; son yükseltmeyi mastering aşamasında yapın.`,
            `Use reference listening while making mix decisions. Comparing your mix with several commercial reference tracks at the same loudness reduces wrong balance decisions caused by ear fatigue. Listen on monitor speakers and headphones separately and remember that low frequencies may not be audible on small speakers. Leave around 6 dB of headroom on the master bus and apply final loudness in the mastering stage.`
          )
        ]
      ),
      section(
        "plugins",
        "box",
        "Eklentiler: LV2, VST3, CLAP ve araç seçimi",
        "Plugins: LV2, VST3, CLAP and tool selection",
        [
          p(
            `Linux'ta ses eklentileri için başlıca açık standart LV2'dir. LV2 eklentileri lv2 paketleri halinde gelir ve çoğu DAW ile uyumludur. VST3 desteği de yaygınlaşmıştır; kapalı kaynak Windows VST3 eklentilerini çalıştırmak için yabridge veya Carla kullanılabilir. CLAP yeni ve açık bir standarttır; destekleyen uygulamalarda daha iyi performans ve çok kanallı işleme sunar. Eklenti seçerken yalnızca ücretsiz olmasına değil, lisansına, güncelliğine ve gecikme telafisine bakın.`,
            `On Linux the main open standard for audio plugins is LV2. LV2 plugins ship as lv2 packages and work with most DAWs. VST3 support has also become common; yabridge or Carla can run proprietary Windows VST3 plugins. CLAP is a newer open standard that offers better performance and multichannel processing in supporting applications. When choosing plugins consider not only that they are free but also their licence, maintenance status and latency compensation.`
          ),
          code(
            "Eklenti tarama ve kurulum kontrolü",
            "Plugin scanning and installation checks",
            `sudo apt install lv2-dev lsp-plugins-lv2 zam-plugins x42-plugins calf-plugins
lv2ls | head -n 40
carla
yabridge --version
ls -la ~/.vst3 ~/.lv2 ~/.clap
grep -R "yabridge" ~/.config 2>/dev/null | head`,
            "Paket adları dağıtıma göre değişir. Arch'ta pacman -S lv2 lsp-plugins zam-plugins x42-plugins calf, Fedora'da dnf install lv2 lsp-plugins zam-plugins x42-plugins calf kullanın. yabridge ile Windows VST3 eklentilerini köprülemek için yabridge ve yabridgectl paketlerini kurup eklenti dizinini yabridgectl add ile ekleyin.",
            "Package names vary by distribution. On Arch use pacman -S lv2 lsp-plugins zam-plugins x42-plugins calf and on Fedora use dnf install lv2 lsp-plugins zam-plugins x42-plugins calf. To bridge Windows VST3 plugins with yabridge install the yabridge and yabridgectl packages and add the plugin directory with yabridgectl add."
          ),
          p(
            `Ardour'da eklenti zincirini düzenli tutmak CPU ve gecikme açısından önemlidir. Ekstra gecikme yaratan bir eklentiyi yalnızca miks sırasında kullanın; kayıt sırasında mümkün olduğunca doğrudan monitörlemeyi tercih edin. Her eklentiyi eklediğinizde A/B karşılaştırması yapın; kulağa iyi gelmeyen değişikliği geri alın. Kullandığınız eklenti ve sürümlerini oturum notuna yazmak, başka bir makinede oturumu açtığınızda eksik eklentileri hızla görmenizi sağlar.`,
            `Keeping the plugin chain tidy matters for CPU and latency. Use a high-latency plugin only during mixing; prefer direct monitoring while recording whenever possible. Do an A/B comparison every time you add a plugin and revert changes that do not improve the sound. Recording the plugin names and versions in the session notes lets you quickly spot missing plugins when opening the session on another machine.`
          )
        ]
      ),
      section(
        "editing-comping",
        "code",
        "Düzenleme, comping, otomasyon ve zamanlama",
        "Editing, comping, automation and timing",
        [
          p(
            `Kayıt tamamlandıktan sonra düzenleme aşaması gelir. Ardour'da bölge taşıma, kesme, çapraz geçiş, zaman germe ve otomasyon araçları bulunur. Vokal ve enstrüman kayıtlarında birden fazla alımı birleştirmek için her alımı ayrı lane'de tutun ve beğendiğiniz cümleleri seçin. Çapraz geçişleri mümkün olduğunca nefes veya vurgu aralarına yerleştirin; ani kesmeler tıkırtı ve doğallık kaybı yaratır.`,
            `After recording comes the editing stage. Ardour provides region movement, cutting, crossfades, time stretching and automation tools. To combine multiple takes of vocals or instruments keep each take on a separate lane and select the phrases you prefer. Place crossfades at breaths or pauses whenever possible; sudden cuts create clicks and a loss of naturalness.`
          ),
          p(
            `Otomasyon, miks'in zaman içinde değişmesini sağlar. Vokal seviyesini cümle cümle düzeltmek, reverb gönderisini nakaratta açmak veya bir enstrümanı köprüde kısmak için fader ve eklenti parametre otomasyonu kullanılır. Otomasyon eğrilerini düzenli aralıklarla ve yumuşak geçişlerle çizmek, ani sıçramaların duyulmasını engeller. Miks dosyasını ayrı bir sürüm olarak kaydetmek, önceki dengelere geri dönmeyi kolaylaştırır.`,
            `Automation lets the mix change over time. Use fader and plugin parameter automation to correct vocal level phrase by phrase, open a reverb send in the chorus or pull an instrument back in the bridge. Drawing automation curves with smooth transitions prevents audible jumps. Saving the mix as a separate version makes it easy to return to earlier balances.`
          ),
          table(
            ["Görev", "Araç veya yöntem", "İpucu"],
            ["Task", "Tool or method", "Tip"],
            [
              ["Alım seçme", "Lane görünümü ve comping", "Her alımı dinleyip işaretleyin"],
              ["Kesme ve birleştirme", "Bölge aracı ve çapraz geçiş", "Geçişleri nefes aralarına koyun"],
              ["Zaman düzeltme", "Grid ve zaman germe", "Aşırı germeden kaçının"],
              ["Seviye eşitleme", "Otomasyon veya klip kazancı", "Dinamik işlemeyle birlikte kullanın"],
              ["Nefes temizleme", "Kesme ve sessizleştirme", "Doğallığı koruyun"],
              ["Sürüm kontrolü", "Farklı oturum kopyaları", "Tarih ve açıklama ekleyin"]
            ],
            [
              ["Take selection", "Lane view and comping", "Listen to and mark each take"],
              ["Cutting and joining", "Region tool and crossfade", "Place transitions at breaths"],
              ["Timing correction", "Grid and time stretch", "Avoid excessive stretching"],
              ["Level matching", "Automation or clip gain", "Use together with dynamics"],
              ["Breath removal", "Cutting and muting", "Preserve naturalness"],
              ["Version control", "Separate session copies", "Add dates and descriptions"]
            ]
          )
        ]
      ),
      section(
        "mastering-export",
        "download",
        "Mastering, yükseklik standartları ve dışa aktarma",
        "Mastering, loudness standards and export",
        [
          p(
            `Mastering, miks'in son dengesini, ton dengesini ve yüksekliğini hedef platforma uygun hale getirme aşamasıdır. Çevrimiçi platformlar tipik olarak -14 LUFS civarı entegre yüksekliğe normalize eder; bu nedenle miks'i sonuna kadar sıkıştırmak dinamikliği yok eder. Master veri yolunda hafif bir limiter ve gerekirse yumuşak EQ yeterlidir. Tepe seviyesini -1 dBTP altında tutmak kayıplı kodlama sırasında kırpılmayı önler.`,
            `Mastering is the stage where the final balance, tonal balance and loudness of the mix are prepared for the target platform. Online platforms typically normalise to around -14 LUFS integrated loudness, so crushing the mix destroys dynamics. A gentle limiter and soft EQ where needed on the master bus are enough. Keeping true peaks below -1 dBTP prevents clipping during lossy encoding.`
          ),
          code(
            "Dışa aktarma ve yükseklik ölçümü",
            "Exporting and measuring loudness",
            `ffmpeg -i mix.wav -filter:a ebur128=peak=true -f null -
ffprobe -v error -show_format -show_streams mix.wav
ffmpeg -i mix.wav -c:a flac -compression_level 8 mix.flac
sox mix.wav --i
sox mix.wav -n stats`,
            "ebur128 filtresi entegre yükseklik, kısa süreli yükseklik ve true peak değerlerini raporlar. DAW'dan dışa aktarırken 24 bit veya 32 bit float WAV seçin ve dither'ı son bit derinliğine indirirken uygulayın. Platforma yükleyeceğiniz son dosyayı ayrıca dinleyip kırpılmadığını doğrulayın.",
            "The ebur128 filter reports integrated loudness, short-term loudness and true peak values. When exporting from the DAW choose 24-bit or 32-bit float WAV and apply dither when reducing to the final bit depth. Also listen to the final file you will upload and confirm there is no clipping."
          ),
          p(
            `Bir oturumdan yalnızca stereo master değil, enstrüman gruplarının stem'lerini de dışa aktarmak ileride yeniden miksleme veya farklı platform sürümleri için büyük kolaylık sağlar. Stem dosyalarını aynı başlangıç noktasından ve aynı örnekleme hızından başlatın. Teslim edilecek dosyaların adlandırmasında parça adı, sürüm ve tarih bulunsun; böylece hangi dosyanın son sürüm olduğu karışmaz.`,
            `Exporting not only a stereo master but also stems for instrument groups from a session makes future remixing or platform-specific versions much easier. Start stem files from the same time zero and the same sample rate. Include the track name, version and date in delivered file names so it is clear which file is the final version.`
          )
        ]
      ),
      section(
        "performance-troubleshooting",
        "activity",
        "Performans, xrun ve sorun giderme",
        "Performance, xruns and troubleshooting",
        [
          p(
            `Kayıt veya miks sırasında tıkırtı, kesinti ya da xrun görüyorsanız sorunun kaynağı CPU, disk, USB veya gerçek zamanlı izinlerden biri olabilir. Önce pw-top çıktısında hangi düğümün yük yarattığına bakın. Ardından tampon boyutunu artırın, tarayıcı ve video oynatıcı gibi gereksiz uygulamaları kapatın, güç tasarrufu ayarlarını geçici olarak performansa alın. Sorun yalnızca belirli bir eklentide oluyorsa eklentiyi devre dışı bırakıp test edin.`,
            `If you see clicks, dropouts or xruns during recording or mixing the cause may be CPU, disk, USB or real-time permissions. First inspect pw-top output to see which node creates load. Then increase the buffer size, close unnecessary applications such as browsers and video players and temporarily switch power saving to performance. If the problem occurs only with a specific plugin, bypass it and test.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Düzenli tıkırtılar", "Tampon çok küçük veya CPU yetersiz", "Tamponu büyütün, eklentileri azaltın"],
              ["Kayıt sırasında kesinti", "USB paylaşımı veya güç tasarrufu", "Farklı USB portu, performance profili"],
              ["Gecikme çok yüksek", "Büyük tampon veya yazılım monitörleme", "Doğrudan monitörleme, tamponu düşürün"],
              ["Sadece bir kanal gelmiyor", "Yanlış giriş yönlendirmesi", "Ardour giriş matrisini kontrol edin"],
              ["Eklenti taramada görünmüyor", "Yanlış dizin veya paket eksik", "lv2ls, yabridgectl status, eklenti yolunu kontrol edin"],
              ["Kayıt dosyası bozuk", "Disk doldu veya yazma hatası", "df -h, dmesg, farklı diske kayıt"],
              ["Gerçek zamanlı izin reddedildi", "limits.conf yeni oturumda okunmadı", "Yeniden oturum açın, grupları doğrulayın"]
            ],
            [
              ["Regular clicks", "Buffer too small or insufficient CPU", "Increase buffer, reduce plugins"],
              ["Dropouts during recording", "USB contention or power saving", "Different USB port, performance profile"],
              ["Latency too high", "Large buffer or software monitoring", "Direct monitoring, lower the buffer"],
              ["One channel missing", "Wrong input routing", "Check the Ardour input matrix"],
              ["Plugin missing after scan", "Wrong directory or missing package", "lv2ls, yabridgectl status, check plugin path"],
              ["Corrupt recording file", "Disk full or write error", "df -h, dmesg, record to another disk"],
              ["Real-time permission denied", "limits.conf not read in the new session", "Log in again, verify groups"]
            ]
          ),
          code(
            "Ses sorunlarını tanılama",
            "Diagnosing audio problems",
            `pw-top
pw-link -l
journalctl --user -u pipewire -b --no-pager | tail -n 50
journalctl --user -u wireplumber -b --no-pager | tail -n 50
dmesg --ctime | grep -i -E 'usb|xhci|snd|audio' | tail -n 50
systemctl --user restart pipewire pipewire-pulse wireplumber`,
            "PipeWire ve WirePlumber günlükleri aygıt kaybı, izin hatası ve bağlantı sorunlarını gösterir. Servisleri yeniden başlatmak geçici bir çözümdür; sorun tekrarlıyorsa USB portunu veya ses arayüzünün firmware sürümünü değiştirmeyi deneyin. Kayıt sırasında tanılama komutlarını çalıştırmak yerine önce kısa bir test kaydı yapın.",
            "PipeWire and WirePlumber logs show device loss, permission errors and connection problems. Restarting services is a temporary fix; if the issue repeats try another USB port or check the interface firmware version. Instead of running diagnostic commands while recording, make a short test recording first."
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
            ["Örnekleme hızını, bit derinliğini ve tampon boyutunu tüm cihazlarda tutarlı ayarladım", "I set sample rate, bit depth and buffer size consistently across all devices"],
            ["PipeWire ve JACK katmanının çalıştığını pw-jack ve pw-top ile doğruladım", "I verified PipeWire and the JACK layer with pw-jack and pw-top"],
            ["Gerçek zamanlı ses izinlerini ve kullanıcı gruplarını yapılandırdım", "I configured real-time audio permissions and user groups"],
            ["Ses arayüzünü test kaydıyla kontrol ettim ve kanalları doğruladım", "I checked the audio interface with a test recording and verified channels"],
            ["Ardour oturumunu yedeklenen bir dizinde oluşturdum ve izleri adlandırdım", "I created the Ardour session on a backed-up directory and named the tracks"],
            ["Kayıt öncesi headroom, phantom power ve dinleme seviyelerini kontrol ettim", "I checked headroom, phantom power and monitoring levels before recording"],
            ["Veri yolu mimarisini ve efekt gönderilerini kurdum", "I built the bus architecture and effect sends"],
            ["Kullandığım eklentilerin lisansını ve gecikmesini kontrol ettim", "I checked the licence and latency of the plugins I use"],
            ["Oturumu stem'ler dahil dışa aktardım ve LUFS/true peak ölçtüm", "I exported the session including stems and measured LUFS/true peak"],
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Ardour ile kayıt, düzenleme, miksleme ve dışa aktarma akışını gösterir; ikincisi Türkçe olarak Linux'ta çok kanallı ses prodüksiyonunu ele alır. Ek videolar İngilizce olarak PipeWire/JACK ve Ardour yönlendirmesini, Türkçe olarak Linux ses altyapısını anlatır.`,
            `The two main videos cover the topic in two languages: the first shows recording, editing, mixing and exporting with Ardour in English; the second covers multichannel audio production on Linux in Turkish. The extras cover PipeWire/JACK and Ardour routing in English and the Linux audio stack in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "bfTAKv4htDE",
              "Ardour 6 Quickstart (recording, editing, mixing and exporting)",
              "Ardour 6 Quickstart (recording, editing, mixing and exporting)",
              "unfa (İngilizce)",
              "unfa (English)",
              "Ardour'da oturum kurmayı, çok kanallı kayıt almayı, düzenlemeyi, mikslemeyi ve dışa aktarmayı uçtan uca gösterir.",
              "Shows setting up a session, multichannel recording, editing, mixing and exporting in Ardour end to end."
            ),
            video(
              "E3eappywNEM",
              "LİNUX (WINUX vs MİNT) ''SES SORUNU ÇÖZÜLDÜ''",
              "LİNUX (WINUX vs MİNT) ''SES SORUNU ÇÖZÜLDÜ''",
              "Muhafazakar Seküler (Türkçe)",
              "Muhafazakar Seküler (Turkish)",
              "Linux'ta ses sorunlarının nasıl çözüleceğini ve ses altyapısının temel ayarlarını Türkçe olarak anlatır.",
              "Explains in Turkish how to solve sound problems on Linux and the basic settings of the audio stack."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak PipeWire/JACK, Ardour ve OBS arasındaki ses yönlendirmesini gösterir; ikincisi Türkçe olarak Linux ses sistemini ve prodüksiyon yaklaşımını ele alır.`,
            `Two extras: the first shows audio routing between PipeWire/JACK, Ardour and OBS in English; the second covers the Linux audio system and production approach in Turkish.`,
            [
              video(
                "LUnOcQHv6bA",
                "Ardour Pipewire/Jack, OBS Studio and Davinci Resolve",
                "Ardour Pipewire/Jack, OBS Studio and Davinci Resolve",
                "NapoleonWils0n (İngilizce)",
                "NapoleonWils0n (English)",
                "PipeWire üzerinde JACK'i etkinleştirmeyi, gerçek zamanlı ayarları ve Ardour sesini OBS'ye yönlendirmeyi gösterir.",
                "Shows enabling JACK on PipeWire, real-time settings and routing Ardour audio into OBS."
              ),
              video(
                "tPSu3g-0_Ik",
                "TÜRKÇE ABLETON LIVE DERSLERİ - BÖLÜM 2/2 (Midi Kayıt, Düzenleme Nasıl Yapılır?)",
                "TÜRKÇE ABLETON LIVE DERSLERİ - BÖLÜM 2/2 (Midi Kayıt, Düzenleme Nasıl Yapılır?)",
                "Ev Stüdyosu (Türkçe)",
                "Ev Stüdyosu (Turkish)",
                "Çok kanallı müzik prodüksiyonunda MIDI kayıt, düzenleme ve miksleme mantığını Türkçe olarak anlatır.",
                "Explains the logic of MIDI recording, editing and mixing in multichannel music production in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak Ardour, PipeWire, JACK, LV2 eklentileri ve Linux ses yapılandırması konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve eklenti uyumluluğunu kendi dağıtımınızda doğrulayın.`,
            `The eight official resources below are primary references for Ardour, PipeWire, JACK, LV2 plugins and Linux audio configuration. Verify version differences and plugin compatibility in your own distribution.`
          ),
          links("", "", [
            ext("https://ardour.org/", "Ardour", "Ardour dijital ses iş istasyonunun resmî sitesi ve sürüm bilgileri.", "Official site and release information for the Ardour digital audio workstation."),
            ext("https://manual.ardour.org/", "Ardour Manual", "Ardour kullanım kılavuzu, oturum, yönlendirme ve miksleme belgeleri.", "Ardour user manual covering sessions, routing and mixing."),
            ext("https://pipewire.org/", "PipeWire", "PipeWire ses ve video sunucusunun resmî proje sayfası.", "Official project page for the PipeWire audio and video server."),
            ext("https://docs.pipewire.org/", "PipeWire Documentation", "PipeWire mimarisi, araçları ve JACK uyumluluğu belgeleri.", "PipeWire architecture, tools and JACK compatibility documentation."),
            ext("https://wiki.archlinux.org/title/PipeWire", "Arch Wiki: PipeWire", "PipeWire kurulumu, düşük gecikme ve sorun giderme notları.", "PipeWire installation, low-latency and troubleshooting notes."),
            ext("https://wiki.archlinux.org/title/Professional_audio", "Arch Wiki: Professional Audio", "Profesyonel ses yapılandırması, gerçek zamanlı izinler ve eklentiler.", "Professional audio configuration, real-time permissions and plugins."),
            ext("https://jackaudio.org/", "JACK Audio Connection Kit", "JACK ses sunucusu ve bağlantı modeli hakkında resmî bilgiler.", "Official information about the JACK audio server and connection model."),
            ext("https://lv2plug.in/", "LV2", "LV2 eklenti standardı, geliştirici belgeleri ve araçları.", "LV2 plugin standard, developer documentation and tools.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideAudioProduction]);

})();
