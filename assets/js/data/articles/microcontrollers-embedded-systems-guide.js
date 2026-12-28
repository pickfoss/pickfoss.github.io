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

  var guideMicrocontrollers = {
    id: "microcontrollers-embedded-systems-guide",
    category: "install-hardware",
    order: 31,
    icon: "cpu",
    tone: "teal",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 50,
    level: L("Orta", "Intermediate"),
    title: L(
      "Mikrodenetleyicilerle Gömülü Sistemlere Giriş: ESP32, Arduino, Raspberry Pi ve STM32",
      "Embedded Systems with Microcontrollers: ESP32, Arduino, Raspberry Pi and STM32"
    ),
    summary: L(
      "Mikrodenetleyicinin ne olduğundan GPIO, haberleşme protokolleri ve gerçek zamanlı programlamaya; ESP32, Arduino, Raspberry Pi ve STM32 karşılaştırmasından sunucu, ağ, ev otomasyonu, öğrenci projeleri ve yetkili siber güvenlik testlerine kadar uygulamalı ve güvenlik odaklı bir gömülü sistem rehberi.",
      "A hands-on, security-minded embedded systems guide: what a microcontroller is, GPIO, communication protocols and real-time programming, ESP32, Arduino, Raspberry Pi and STM32 compared, and practical use in servers, networking, home automation, student projects and authorised security testing."
    ),
    highlights: L(
      [
        "Mikrodenetleyici, tek kart bilgisayar ve işlemci arasındaki fark",
        "ESP32, Arduino, Raspberry Pi ve STM32 için bilinçli seçim rehberi",
        "GPIO, PWM, ADC, UART, I2C, SPI ve güvenli elektrik temelleri",
        "Pi-hole, router, ev sunucusu, ESP32 ağ araçları ve yetkili pentest kullanımları"
      ],
      [
        "The difference between a microcontroller, a single-board computer and a CPU",
        "An informed choice between ESP32, Arduino, Raspberry Pi and STM32",
        "GPIO, PWM, ADC, UART, I2C, SPI and safe electrical fundamentals",
        "Pi-hole, routers, home servers, ESP32 network tools and authorised pentest use"
      ]
    ),
    tags: L(
      ["ESP32", "Arduino", "Raspberry Pi", "STM32", "Gömülü sistemler", "GPIO", "IoT", "Pi-hole", "Pentest"],
      ["ESP32", "Arduino", "Raspberry Pi", "STM32", "Embedded systems", "GPIO", "IoT", "Pi-hole", "Pentest"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Mikrodenetleyici nedir ve bu rehber kimin için?",
        "What is a microcontroller and who is this guide for?",
        [
          p(
            `Mikrodenetleyici (MCU), bir çipte işlemci çekirdeği, bellek (flash ve RAM), saat üreteci ve GPIO, zamanlayıcı, ADC, UART, I2C, SPI gibi çevre birimlerini bir arada barındıran küçük bir bilgisayardır. Üzerinde işletim sistemi çalıştırmak zorunda değildir; genellikle tek bir görevi belirlenen zaman sınırları içinde tekrar tekrar yapar. Çamaşır makinesindeki motor kontrolcüsü, arabanın airbag beyni, tıbbi bir infüzyon pompası, akıllı priz ve bir öğrenci robotu aynı temel fikirle çalışır: sensörden oku, karar ver, aktüatörü sür.`,
            `A microcontroller (MCU) is a small computer on a single chip that combines a processor core, memory (flash and RAM), a clock and peripherals such as GPIO, timers, ADC, UART, I2C and SPI. It does not need to run an operating system; it usually repeats one task within defined timing limits. A washing-machine motor controller, a car airbag unit, a medical infusion pump, a smart plug and a student robot all follow the same idea: read a sensor, decide, drive an actuator.`
          ),
          p(
            `Bu rehber orta seviye bir okuyucuyu hedefler: temel programlamayı bilen, elektroniğe meraklı veya daha önce Arduino blink projesi yapmış biri için ileri konulara köprü kurar. Konuyu dört platform üzerinden anlatır. Arduino hızlı prototip ve öğrenme içindir; ESP32 Wi-Fi/Bluetooth, görece güçlü çift çekirdek ve düşük maliyetle bağlantılı projelerin standardıdır; Raspberry Pi tek kart bilgisayardır ve Linux çalıştırarak sunucu, Pi-hole, router, VPN veya medya merkezi olur; STM32 ise endüstriyel ürünlerde tercih edilen, gerçek zamanlılığı ve çevre birimleri güçlü bir ARM Cortex-M ailesidir.`,
            `This guide targets an intermediate reader: someone who knows basic programming, is curious about electronics or has already built an Arduino blink project, and now wants a bridge to advanced work. It covers four platforms. Arduino is for fast prototyping and learning; ESP32 is the standard for connected projects thanks to Wi-Fi/Bluetooth, a capable dual-core CPU and low cost; Raspberry Pi is a single-board computer that runs Linux and becomes a server, Pi-hole, router, VPN or media centre; STM32 is an ARM Cortex-M family preferred in industrial products for its real-time behaviour and strong peripherals.`
          ),
          p(
            `Kullanım alanları bu rehberde bilinçli olarak geniş tutulur. Bir öğrenci tıbbi cihaz prototipi veya bitirme projesi için ESP32 ve STM32 öğrenebilir; bir hobi kullanıcısı Raspberry Pi ile Pi-hole kurup ağının reklamlarını engelleyebilir; bir geliştirici OpenWrt destekli router yönetip ağını izleyebilir; bir siber güvenlik öğrencisi ise yalnızca kendi laboratuvarında veya yazılı izin aldığı ağlarda ESP32 tabanlı Wi-Fi/BLE keşif kartlarını, UART/JTAG hata ayıklamayı ve ürün yazılımı (firmware) analizini öğrenebilir.`,
            `The applications are deliberately broad. A student can learn ESP32 and STM32 for a medical-device prototype or graduation project; a hobbyist can install Pi-hole on a Raspberry Pi to block ads on the network; a developer can manage an OpenWrt-capable router and monitor the network; a security learner can study ESP32-based Wi-Fi/BLE discovery boards, UART/JTAG debugging and firmware analysis only in their own lab or on networks where they have written authorisation.`
          ),
          callout(
            "info",
            "Bu bir kopyala-yapıştır proje listesi değil",
            "This is not a copy-paste project list",
            `Rehberdeki her kod örneği İngilizce komut ve yorumlarla verilmiştir; amaç komutları ezberlemek değil, ne yaptıklarını ve hangi durumda tehlikeli olabileceklerini anlamaktır. Bilmediğiniz bir komutu çalıştırmadan önce hedefini, geri dönüşünü ve ölçüm yöntemini bilin.`,
            `Every code example uses English commands and comments on purpose; the goal is not to memorise commands but to understand what they do and when they can be dangerous. Before running an unfamiliar command, know its target, rollback path and how you will verify the result.`
          ),
          callout(
            "warn",
            "Elektrik ve yasal güvenlik önce gelir",
            "Electrical and legal safety comes first",
            `5 V veya 3,3 V devrelerde bile yanlış kablolama kartı ve bağlı bilgisayarı yakabilir. Güvenlik testleri ise yalnızca kendi cihazınızda veya yazılı izinli kapsamda yapılmalıdır; başkasının Wi-Fi ağına paket enjeksiyonu, deauth veya port taraması birçok ülkede hukuki sorumluluk doğurur.`,
            `Even in 5 V or 3.3 V circuits, wrong wiring can destroy the board and the attached computer. Security testing must stay on your own devices or within a scope you are authorised for in writing; packet injection, deauth or port scanning on someone else's Wi-Fi network creates legal liability in many countries.`
          ),
          links("Sitedeki ilgili içerikler", "Related content on the site", [
            pageLink(
              "article",
              "linux-installation-guide",
              "Linux kurulum rehberi",
              "Linux installation guide",
              "Raspberry Pi'ye işletim sistemi yazmadan önce USB/SD hazırlama ve ilk açılış mantığı.",
              "USB/SD preparation and first-boot logic before writing an OS to a Raspberry Pi."
            ),
            pageLink(
              "article",
              "linux-terminal-guide",
              "Linux terminal rehberi",
              "Linux terminal guide",
              "Raspberry Pi ve sunucu yönetiminde ihtiyaç duyacağınız kabuk komutları.",
              "Shell commands you will need for Raspberry Pi and server administration."
            ),
            pageLink(
              "article",
              "network-security-and-pentest-basics",
              "Ağ güvenliği ve pentest temelleri",
              "Network security and pentest basics",
              "Yetkili test kapsamı, keşif ve savunma tarafını öğrenmek için.",
              "To learn authorised test scope, discovery and the defensive side."
            ),
            pageLink(
              "category",
              "terminal",
              "Terminal araçları kategorisi",
              "Terminal tools category",
              "Gömülü geliştirme ve sunucu işleri için komut satırı araçları.",
              "Command-line tools for embedded development and server work."
            )
          ])
        ]
      ),
      section(
        "selection",
        "layers",
        "Hangi kart, hangi iş için? Arduino, ESP32, Raspberry Pi, STM32",
        "Which board for which job? Arduino, ESP32, Raspberry Pi, STM32",
        [
          p(
            `Yeni başlayanların en sık hatası, ihtiyacı analiz etmeden popüler bir kart almak ve sonra ya çok zayıf ya da gereğinden karmaşık bir platformla uğraşmaktır. Doğru soru “hangi kart daha iyi?” değil, “proje ne kadar güç tüketecek, hangi arayüzleri kullanacak, ne kadar sürede teslim edilecek ve ürünleşecek mi?” sorusudur. Aşağıdaki tablo dört aileyi temel farklarıyla karşılaştırır.`,
            `The most common beginner mistake is buying a popular board without analysing the need, then struggling with a platform that is either too weak or unnecessarily complex. The right question is not “which board is better?” but “how much power will the project use, which interfaces does it need, how soon must it ship and will it become a product?” The table below compares the four families at a high level.`
          ),
          table(
            ["Platform", "Çekirdek ve bellek", "Güçlü yönü", "Dikkat", "En uygun kullanım"],
            ["Platform", "Core and memory", "Strength", "Watch out", "Best fit"],
            [
              ["Arduino Uno / Nano", "ATmega328P, 16 MHz, 32 KB flash, 2 KB RAM", "Basit API, 5 V uyumluluğu, dev kütüphane ve shield ekosistemi", "Wi-Fi yok, RAM çok sınırlı, 5 V mantık", "İlk dersler, basit sensör ve motor denemeleri"],
              ["ESP32 (WROOM/DevKit)", "Çift çekirdek Xtensa, 240 MHz, Wi-Fi + BLE", "Bağlantı, FreeRTOS, Uygun fiyat, geniş topluluk", "3,3 V mantık, ADC doğrusallığı zayıf, bazı GPIO'lar boot sırasında özel", "IoT, web sunucusu, MQTT, BLE, ağ taraması"],
              ["ESP32-C3 / S3 / C6", "RISC-V veya Xtensa, Wi-Fi/BLE (C6'da Wi-Fi 6 + Thread/Zigbee)", "Daha düşük güç veya daha fazla GPIO/USB/FPU", "Model başına çevre birimi ve pin farklı", "Yeni tasarımlar, düşük güç, USB, Matter/Thread denemeleri"],
              ["Raspberry Pi Pico / Pico 2", "RP2040 / RP2350, ARM Cortex-M0+ / M33", "MicroPython ve C/C++, PIO, çok düşük maliyet", "Pico W dışında Wi-Fi yok, 3,3 V", "MicroPython öğrenme, gerçek zamanlı I/O, düşük maliyetli ürün"],
              ["STM32 (F103, F411, G0, H7...)", "ARM Cortex-M0+ ile M7 arası, zengin çevre birim", "Gerçek zamanlı kararlılık, zamanlayıcı/ADC/DMA, SWD hata ayıklama", "Öğrenme eğrisi dik, HAL/LL/register seçimi, orijinal çip tedariki", "Endüstriyel kontrol, motor sürme, ölçüm, ürün firmware'i"],
              ["Raspberry Pi 4 / 5", "ARM Cortex-A, 1-16 GB RAM, tam Linux", "Sunucu, Pi-hole, router, VPN, medya, Docker", "Gerçek zamanlı değil, SD kart aşınması, güç ve soğutma gerekir", "Ağ servisleri, ev sunucusu, eğitim, kamera, masaüstü"]
            ],
            [
              ["Arduino Uno / Nano", "ATmega328P, 16 MHz, 32 KB flash, 2 KB RAM", "Simple API, 5 V compatibility, huge library and shield ecosystem", "No Wi-Fi, very limited RAM, 5 V logic", "First lessons, simple sensors and motors"],
              ["ESP32 (WROOM/DevKit)", "Dual-core Xtensa, 240 MHz, Wi-Fi + BLE", "Connectivity, FreeRTOS, low price, large community", "3.3 V logic, weak ADC linearity, some GPIOs are bootstrapping pins", "IoT, web server, MQTT, BLE, network scanning"],
              ["ESP32-C3 / S3 / C6", "RISC-V or Xtensa, Wi-Fi/BLE (C6 adds Wi-Fi 6 + Thread/Zigbee)", "Lower power or more GPIO/USB/FPU", "Peripherals and pins differ per model", "New designs, low power, USB, Matter/Thread experiments"],
              ["Raspberry Pi Pico / Pico 2", "RP2040 / RP2350, ARM Cortex-M0+ / M33", "MicroPython and C/C++, PIO, very low cost", "No Wi-Fi except Pico W, 3.3 V", "Learning MicroPython, real-time I/O, low-cost products"],
              ["STM32 (F103, F411, G0, H7...)", "ARM Cortex-M0+ up to M7, rich peripherals", "Real-time determinism, timers/ADC/DMA, SWD debugging", "Steep learning curve, HAL/LL/register choice, genuine part sourcing", "Industrial control, motor drive, measurement, product firmware"],
              ["Raspberry Pi 4 / 5", "ARM Cortex-A, 1-16 GB RAM, full Linux", "Server, Pi-hole, router, VPN, media, Docker", "Not real-time, SD card wear, needs power and cooling", "Network services, home server, education, camera, desktop"]
            ]
          ),
          p(
            `Kısa karar kılavuzu: İlk hafta pinleri, sensörleri ve seri portu öğrenmek istiyorsanız Arduino Uno yeterlidir; projede Wi-Fi, telefon bağlantısı, web arayüzü veya Bluetooth varsa ESP32'ye geçin; Linux, Pi-hole, router, VPN veya Docker gibi servisler çalıştıracaksanız Raspberry Pi seçin; ürünleşecek, zamanlaması kritik, düşük güçlü ve hata ayıklanabilir bir firmware hedefliyorsanız STM32 öğrenin. Birçok gerçek proje bunları birleştirir: STM32 motor kontrolü yapar, ESP32 ağa bağlanır, Raspberry Pi verileri toplar ve gösterir.`,
            `Short decision guide: if you want to learn pins, sensors and the serial port in your first week, an Arduino Uno is enough; if the project needs Wi-Fi, a phone connection, a web UI or Bluetooth, move to ESP32; if you will run services such as Linux, Pi-hole, a router, VPN or Docker, choose a Raspberry Pi; if you target manufacturable, timing-critical, low-power and debuggable firmware, learn STM32. Many real projects combine them: STM32 drives motors, ESP32 connects to the network, and a Raspberry Pi collects and displays the data.`
          ),
          callout(
            "warn",
            "3,3 V ve 5 V karıştırmayın",
            "Do not mix 3.3 V and 5 V blindly",
            `ESP32, STM32 ve Raspberry Pi GPIO pinleri 3,3 V mantığındadır ve çoğu 5 V'a dayanmaz. Arduino Uno 5 V çalışır. 5 V sensör veya modülü 3,3 V karta bağlarken seviye dönüştürücü (level shifter) kullanın; ortak toprak (GND) bağlantısını unutmayın.`,
            `ESP32, STM32 and Raspberry Pi GPIO pins use 3.3 V logic and most are not 5 V tolerant. Arduino Uno runs at 5 V. Use a level shifter when connecting a 5 V sensor or module to a 3.3 V board, and never forget the common ground (GND).`
          )
        ]
      ),
      section(
        "basics",
        "cpu",
        "Elektrik, GPIO ve haberleşmenin temelleri",
        "Electrical basics, GPIO and communication",
        [
          p(
            `Gömülü sistem geliştirmenin yarısı yazılım, yarısı ölçüm ve donanımdır. GPIO (General Purpose Input/Output) pinleri iki temel modda çalışır: giriş olarak bir düğmeyi veya sensörü okur, çıkış olarak LED, röle veya motor sürücüsüne sinyal verir. GPIO'dan doğrudan motor sürmek çoğu kartta akım sınırı nedeniyle kartı yakabilir; röle, transistör veya motor sürücü entegresi kullanın. LED için seri direnç, düğme için pull-up veya pull-down direnci gerekir; yüzen (floating) giriş rastgele değerler okur.`,
            `Half of embedded development is software; the other half is measurement and hardware. GPIO (General Purpose Input/Output) pins work in two basic modes: as inputs they read a button or sensor, as outputs they signal an LED, relay or motor driver. Driving a motor directly from a GPIO often exceeds the current limit and destroys the board; use a relay, transistor or motor-driver IC. An LED needs a series resistor and a button needs a pull-up or pull-down resistor; a floating input reads random values.`
          ),
          table(
            ["Kavram", "Ne işe yarar?", "Pratik not"],
            ["Concept", "What it does", "Practical note"],
            [
              ["Dijital giriş/çıkış", "0 veya 1 (LOW/HIGH) okumak veya yazmak", "Butonlarda dahili pull-up kullanıp aktif-low okumak yaygındır"],
              ["PWM", "LED parlaklığı, servo, motor hızı", "ESP32'de LEDC, STM32'de zamanlayıcı kanalı, Arduino'da analogWrite"],
              ["ADC", "Analog gerilimi sayıya çevirmek", "ESP32 ADC doğrusal değildir; kalibrasyon ve gerilim bölücü gerekir"],
              ["Kesme (interrupt)", "Olay olunca ana döngüyü bölmeden tepki vermek", "Kesme içinde uzun işlem yapılmaz; bayrak set edilip loop'ta işlenir"],
              ["Zamanlayıcı", "Periyodik görev ve hassas gecikme", "delay() yerine millis() veya donanım zamanlayıcısı kullanın"],
              ["UART", "İki cihaz arasında noktadan noktaya seri veri", "TX-RX çaprazlanır, ortak GND şart; debug için hız 115200 yaygındır"],
              ["I2C", "Aynı iki tel üzerinde çok sayıda sensör", "SDA/SCL hatlarında pull-up gerekir; adres çakışmasına dikkat"],
              ["SPI", "Yüksek hızlı ekran, flash ve sensör bağlantısı", "CS/SCK/MOSI/MISO; her cihazın ayrı CS hattı olur"]
            ],
            [
              ["Digital I/O", "Read or write 0 or 1 (LOW/HIGH)", "Buttons commonly use internal pull-up and active-low reading"],
              ["PWM", "LED brightness, servo, motor speed", "LEDC on ESP32, a timer channel on STM32, analogWrite on Arduino"],
              ["ADC", "Convert an analog voltage to a number", "ESP32 ADCs are non-linear; calibration and a voltage divider are needed"],
              ["Interrupt", "React to an event without polling the main loop", "Keep ISRs short; set a flag and handle it in loop"],
              ["Timer", "Periodic tasks and precise delays", "Prefer millis() or a hardware timer over delay()"],
              ["UART", "Point-to-point serial data between two devices", "Cross TX-RX, share GND; 115200 baud is common for debug"],
              ["I2C", "Many sensors on two shared wires", "SDA/SCL need pull-ups; watch for address conflicts"],
              ["SPI", "High-speed display, flash and sensor links", "CS/SCK/MOSI/MISO; each device needs its own CS line"]
            ]
          ),
          code(
            "Seri porttan sensör okuma ve güvenli LED blink iskeleti",
            "Sensor read over serial and a safe LED blink skeleton",
            `// Tested pattern for Arduino / ESP32 (adapt the pin numbers)
const int LED_PIN = 2;
const int BUTTON_PIN = 4;
unsigned long lastBlink = 0;
bool ledState = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
  Serial.println("Board ready");
}

void loop() {
  // Non-blocking blink every 500 ms
  if (millis() - lastBlink >= 500) {
    lastBlink = millis();
    ledState = !ledState;
    digitalWrite(LED_PIN, ledState);
  }

  // Button is active-low because of INPUT_PULLUP
  if (digitalRead(BUTTON_PIN) == LOW) {
    Serial.println("Button pressed");
    delay(50); // simple software debounce for the example
  }
}`,
            `delay() ana döngüyü durdurur; millis() ile bloklamayan zamanlama kurun. Gerçek üründe buton için kesme veya kütüphane tabanlı debounce kullanın.`,
            `delay() blocks the main loop; use millis() for non-blocking timing. In a real product use an interrupt or a debounce library for the button.`
          ),
          bulletList([
            [`Ölçüm olmadan hata ayıklamayın: multimetre ile gerilim ve süreklilik ölçün, UART çıktısını okuyun, gerekirse mantık analizörü veya osiloskop kullanın.`, `Never debug without measurement: check voltage and continuity with a multimeter, read UART output, and use a logic analyser or oscilloscope when needed.`],
            [`Toprak (GND) ortak değilse UART, I2C ve SPI sessizce çalışmaz; iki kart arasındaki ilk kontrol her zaman GND bağlantısıdır.`, `UART, I2C and SPI fail silently without a common ground; the first check between two boards is always the GND connection.`],
            [`LED'i doğrudan pin ile sürmeyin: 220-1 kΩ seri direnç ve pin akım sınırını kontrol edin.`, `Do not drive an LED directly from a pin: use a 220 Ω to 1 kΩ series resistor and check the pin current limit.`],
            [`USB'den beslenen devrede motor veya röle gibi yüksek akım çeken yükleri ayrı besleyin ve toprakları birleştirin; ani akım çekimi kartı resetler.`, `Power high-current loads such as motors or relays separately from the USB supply and tie the grounds together; sudden current draw resets the board.`]
          ])
        ]
      ),
      section(
        "setup",
        "terminal",
        "Araç zinciri: IDE, derleyici, sürücü ve yükleme",
        "Toolchain: IDE, compiler, driver and flashing",
        [
          p(
            `Arduino IDE 2 hızlı başlangıç için yeterlidir; PlatformIO (VS Code eklentisi) çok kartlı projelerde, kütüphane sürümlerini sabitlemede ve otomatik derlemede daha güçlüdür. ESP32 için Espressif'in resmi ESP-IDF'i ileri seviye özellikleri (FreeRTOS, güvenli önyükleme, OTA, düşük güç) doğrudan sunar. STM32'de STM32CubeMX pin/clock yapılandırmasını üretir, STM32CubeIDE derleyip SWD üzerinden hata ayıklar. Raspberry Pi Pico için MicroPython Thonny ile, C/C++ ise Pico SDK ile geliştirilir.`,
            `Arduino IDE 2 is enough for a quick start; PlatformIO (a VS Code extension) is stronger for multi-board projects, pinned library versions and automated builds. For ESP32, Espressif's official ESP-IDF exposes advanced features (FreeRTOS, secure boot, OTA, low power) directly. On STM32, STM32CubeMX generates pin/clock configuration and STM32CubeIDE compiles and debugs over SWD. Raspberry Pi Pico uses MicroPython with Thonny, or the Pico SDK for C/C++.`
          ),
          code(
            "Linux'ta seri port ve yükleme araçlarını kurma",
            "Installing serial and flashing tools on Linux",
            `# Debian / Ubuntu / Linux Mint
sudo apt update
sudo apt install python3 python3-pip python3-venv git picocom minicom \
  android-tools-adb

# Fedora
sudo dnf install python3 python3-pip git picocom minicom

# Arch Linux
sudo pacman -S python python-pip git picocom minicom

# Add your user to the serial group (log out and back in afterwards)
sudo usermod -aG dialout "$USER"

# Identify the USB-to-serial chip and the kernel driver
lsusb
dmesg | tail -n 20

# ESP32: install esptool in a virtual environment
python3 -m venv ~/.venvs/esp
source ~/.venvs/esp/bin/activate
pip install esptool
esptool.py chip_id

# STM32: install stlink tools or OpenOCD
sudo apt install stlink-tools openocd
st-info --probe`,
            `Kart takıldığında /dev/ttyUSB0, /dev/ttyACM0 veya /dev/ttyS* oluşur. Windows'ta CP210x/CH340 sürücüsü gerekebilir. Arduino IDE'de Tools > Board ve Port seçimini her yüklemeden önce doğrulayın.`,
            `The board appears as /dev/ttyUSB0, /dev/ttyACM0 or /dev/ttyS*. Windows may need a CP210x/CH340 driver. Verify Tools > Board and Port in Arduino IDE before every upload.`
          ),
          table(
            ["Platform", "Önerilen araç", "Yükleme / hata ayıklama", "Simülatör"],
            ["Platform", "Recommended tool", "Flashing / debugging", "Simulator"],
            [
              ["Arduino Uno", "Arduino IDE 2 veya PlatformIO", "USB bootloader, avrdude", "Wokwi, Tinkercad Circuits"],
              ["ESP32", "Arduino IDE (ESP32 core), PlatformIO, ESP-IDF", "USB-UART veya yerleşik USB; esptool", "Wokwi, QEMU (ESP32 desteği sınırlı)"],
              ["Raspberry Pi Pico", "Thonny + MicroPython, Pico SDK, PlatformIO", "BOOTSEL + UF2 dosyası veya picotool", "Wokwi"],
              ["STM32", "STM32CubeIDE / CubeMX, PlatformIO, arm-none-eabi-gcc", "ST-Link SWD, DFU veya UART bootloader", "Renode, QEMU (bazı kartlar)"],
              ["Raspberry Pi 5", "Raspberry Pi Imager, SSH, VS Code Remote", "SSH / VNC / headless", "Docker (servisler için)"]
            ],
            [
              ["Arduino Uno", "Arduino IDE 2 or PlatformIO", "USB bootloader, avrdude", "Wokwi, Tinkercad Circuits"],
              ["ESP32", "Arduino IDE (ESP32 core), PlatformIO, ESP-IDF", "USB-UART or native USB; esptool", "Wokwi, QEMU (limited ESP32 support)"],
              ["Raspberry Pi Pico", "Thonny + MicroPython, Pico SDK, PlatformIO", "BOOTSEL + UF2 file or picotool", "Wokwi"],
              ["STM32", "STM32CubeIDE / CubeMX, PlatformIO, arm-none-eabi-gcc", "ST-Link SWD, DFU or UART bootloader", "Renode, QEMU (some boards)"],
              ["Raspberry Pi 5", "Raspberry Pi Imager, SSH, VS Code Remote", "SSH / VNC / headless", "Docker (for services)"]
            ]
          ),
          callout(
            "tip",
            "Donanım olmadan başlayın",
            "Start without hardware",
            `Wokwi gibi çevrimiçi simülatörlerde ESP32, Arduino ve Pico kodlarını deneyebilir, sensörleri sanal bağlayabilirsiniz. Yine de gerçek kartta ilk denemeyi yapmadan önce pin gerilimlerini ve besleme sınırlarını okuyun.`,
            `Online simulators such as Wokwi let you test ESP32, Arduino and Pico code and wire virtual sensors. Still, read pin voltages and supply limits before your first run on a real board.`
          )
        ]
      ),
      section(
        "esp32",
        "wifi",
        "ESP32 derinlemesine: Wi-Fi, BLE, web sunucusu, OTA ve uyku",
        "ESP32 in depth: Wi-Fi, BLE, web server, OTA and sleep",
        [
          p(
            `ESP32, Espressif'in Wi-Fi ve Bluetooth Low Energy'yi aynı çipte sunduğu ailesidir. Klasik ESP32 iki Xtensa çekirdeği, 520 KB SRAM ve zengin çevre birimlerine sahiptir; ESP32-C3/C6 RISC-V tabanlıdır, ESP32-S2/S3 ise USB OTG, daha fazla GPIO ve güvenlik özellikleriyle gelir. Arduino çekirdeğiyle hızlıca prototip yapılabilir; ESP-IDF ise FreeRTOS görevleri, güvenli önyükleme, flash şifreleme, NVS ve OTA gibi ürün özelliklerini yönetir.`,
            `ESP32 is Espressif's family that integrates Wi-Fi and Bluetooth Low Energy on one chip. Classic ESP32 has two Xtensa cores, 520 KB SRAM and rich peripherals; ESP32-C3/C6 use RISC-V, while ESP32-S2/S3 add USB OTG, more GPIO and security features. The Arduino core is fast for prototypes; ESP-IDF manages product features such as FreeRTOS tasks, secure boot, flash encryption, NVS and OTA.`
          ),
          code(
            "ESP32: Wi-Fi ağına bağlanıp basit web sunucusu başlatma",
            "ESP32: connect to Wi-Fi and start a simple web server",
            `// Arduino IDE example. Replace SSID_NAME and WIFI_PASSWORD.
#include <WiFi.h>
#include <WebServer.h>

const char* ssid = "SSID_NAME";
const char* password = "WIFI_PASSWORD";
WebServer server(80);

void handleRoot() {
  String html = "<!doctype html><meta charset='utf-8'><title>ESP32</title>"
                "<h1>ESP32 is online</h1><p>Uptime: " + String(millis() / 1000) + " s</p>";
  server.send(200, "text/html", html);
}

void setup() {
  Serial.begin(115200);
  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.print("IP address: ");
  Serial.println(WiFi.localIP());
  server.on("/", handleRoot);
  server.begin();
}

void loop() {
  server.handleClient();
}`,
            `Gizli bilgileri kaynak koda gömmeyin; örnek için bile ayrı bir secrets.h veya NVS kullanın. Wi-Fi şifresini paylaşmadan önce seri çıktıyı temizleyin.`,
            `Do not hard-code secrets in source; use a separate secrets.h or NVS even in examples. Clean serial output before sharing logs.`
          ),
          code(
            "ESP32: derin uyku ve zamanlayıcıyla uyanma",
            "ESP32: deep sleep and timer wake-up",
            `#include <esp_sleep.h>

#define WAKE_INTERVAL_SECONDS 60

void setup() {
  Serial.begin(115200);
  Serial.println("Booted from timer");
  // Your measurement and transmission code goes here.
  // Use Wi-Fi only when needed and call WiFi.disconnect(true) afterwards.
  esp_sleep_enable_timer_wakeup((uint64_t)WAKE_INTERVAL_SECONDS * 1000000ULL);
  esp_sleep_pd_config(ESP_PD_DOMAIN_RTC_PERIPH, ESP_PD_OPTION_OFF);
  Serial.flush();
  esp_deep_sleep_start();
}

void loop() {
  // Deep sleep never returns here.
}`,
            `Derin uykuda RAM kaybolur; kalıcı verileri NVS veya RTC belleğinde tutun. Uyanma kaynağını cihazın ömrünü ve güç bütçesini hesaplayarak seçin.`,
            `RAM is lost in deep sleep; store persistent data in NVS or RTC memory. Choose the wake source by calculating device lifetime and power budget.`
          ),
          p(
            `ESP32'de sık karşılaşılan tuzaklar: bazı GPIO'lar (örneğin GPIO 0, 2, 12, 15) önyükleme sırasında özel anlam taşır ve çevre donanımı önyüklemeyi bozabilir; sadece girdi olarak çalışan pinler vardır; Wi-Fi açıkken ADC2 pinleri kullanılamaz; dahili ADC doğrusal değildir. Ayrıca OTA güncellemesi kullanılacaksa partition tablosunda en az iki uygulama alanı ve imza doğrulaması gerekir. Ürünleşen cihazlarda güvenli önyükleme (Secure Boot) ve flash şifreleme açılmalı, varsayılan parola bırakılmamalıdır.`,
            `Common ESP32 traps: some GPIOs (for example GPIO 0, 2, 12, 15) have special boot-time roles and attached hardware can break boot; some pins are input-only; ADC2 pins are unavailable while Wi-Fi is active; the built-in ADC is not linear. If OTA updates are used, the partition table needs at least two application slots and signature verification. Shipping devices should enable Secure Boot and flash encryption and must not keep default passwords.`
          ),
          links("ESP32 ile ağ ve sunucu projeleri", "Networking and server projects with ESP32", [
            pageLink(
              "article",
              "build-your-own-home-server",
              "Kendi ev sunucunu kur",
              "Build your own home server",
              "Raspberry Pi veya eski PC üzerinde Docker, Pi-hole, Nextcloud ve servis yönetimi.",
              "Docker, Pi-hole, Nextcloud and service management on a Raspberry Pi or old PC."
            ),
            pageLink(
              "article",
              "linux-firewall-and-networking-basics",
              "Linux güvenlik duvarı ve ağ temelleri",
              "Linux firewall and networking basics",
              "Bir IoT cihazını ağ segmentine ayırmadan önce öğrenmeniz gereken temel kavramlar.",
              "Core concepts to learn before isolating an IoT device in a network segment."
            )
          ])
        ]
      ),
      section(
        "arduino",
        "cpu",
        "Arduino ekosistemi: hızlı prototipin gücü ve sınırları",
        "The Arduino ecosystem: the power and limits of fast prototyping",
        [
          p(
            `Arduino bir çip değil, kart ve yazılım ekosistemidir. Arduino Uno ATmega328P, Nano aynı çipi küçük formda kullanır; MKR, Portenta ve Nano 33 gibi modeller ARM tabanlıdır. asıl güç, pinMode/digitalRead/analogWrite gibi sade API, binlerce kütüphane ve fiziksel shield uyumluluğudur. İlk öğrenme, hızlı prototip, sanat enstalasyonu ve basit otomasyon için mükemmeldir; ancak 2 KB RAM, Wi-Fi eksikliği ve 5 V mantık seviyesi ciddi projelerde sınır olur.`,
            `Arduino is not a chip but a board and software ecosystem. Arduino Uno uses an ATmega328P and Nano puts the same chip in a small form; MKR, Portenta and Nano 33 models are ARM-based. Its real power is the simple pinMode/digitalRead/analogWrite API, thousands of libraries and physical shield compatibility. It is excellent for first lessons, quick prototypes, art installations and simple automation, but 2 KB of RAM, no Wi-Fi and 5 V logic become limits in serious projects.`
          ),
          code(
            "Arduino: kesme ile buton sayacı ve EEPROM kontrolü",
            "Arduino: interrupt-based button counter and EEPROM check",
            `#include <EEPROM.h>

volatile unsigned long pressCount = 0;
volatile unsigned long lastPressMs = 0;

void onButtonPress() {
  unsigned long now = millis();
  if (now - lastPressMs > 50) { // simple debounce
    lastPressMs = now;
    pressCount++;
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(2, INPUT_PULLUP); // Uno pin 2 is INT0
  attachInterrupt(digitalPinToInterrupt(2), onButtonPress, FALLING);
  Serial.print("Stored counter: ");
  Serial.println(EEPROM.read(0));
}

void loop() {
  static unsigned long lastReport = 0;
  if (millis() - lastReport >= 1000) {
    lastReport = millis();
    Serial.print("Presses: ");
    Serial.println(pressCount);
    if (pressCount < 256) EEPROM.update(0, (uint8_t)pressCount);
  }
}`,
            `EEPROM yazma ömrü sınırlıdır; her döngüde yazmayın, değişiklik olduğunda veya belirli aralıklarla yazın. Kesme içinde Serial.println çağırmak gerçek zamanlılığı bozabilir.`,
            `EEPROM has a limited write endurance; do not write every loop, write on change or at long intervals. Calling Serial.println inside an ISR can break real-time behaviour.`
          ),
          p(
            `Arduino'dan sonraki adımınız ihtiyaca göre ESP32 veya STM32 olmalıdır. Arduino kütüphanelerinin çoğu ESP32'de de çalışır; ancak pin tanımları, 3,3 V mantık, çift çekirdek ve FreeRTOS farklarını öğrenmeniz gerekir. STM32'ye geçerken ise HAL kütüphanesi, saat ağacı (clock tree), kesme öncelikleri ve SWD hata ayıklama kavramlarını öğrenmek şarttır.`,
            `Your next step after Arduino should be ESP32 or STM32 depending on need. Many Arduino libraries also work on ESP32, but you must learn pin definitions, 3.3 V logic, dual cores and FreeRTOS differences. Moving to STM32 requires understanding the HAL library, the clock tree, interrupt priorities and SWD debugging.`
          )
        ]
      ),
      section(
        "raspberry-pi",
        "server",
        "Raspberry Pi: tek kart bilgisayar, sunucu ve ağ aracı",
        "Raspberry Pi: single-board computer, server and network tool",
        [
          p(
            `Raspberry Pi bir mikrodenetleyici değil, tam Linux çalıştıran tek kart bilgisayardır. Bu yüzden gerçek zamanlı pin kontrolü için uygun değildir; ancak Pi-hole, DNS/DHCP sunucusu, WireGuard VPN, Nextcloud, Home Assistant, Node-RED, kameralı izleme, küçük web siteleri ve medya merkezi gibi servisler için mükemmeldir. Raspberry Pi Pico ise ayrı bir üründür: RP2040/RP2350 mikrodenetleyici çiplidir ve MicroPython/C++ ile gerçek zamanlı I/O yapar.`,
            `A Raspberry Pi is not a microcontroller but a single-board computer running full Linux. It is therefore unsuitable for hard real-time pin control, yet excellent for Pi-hole, a DNS/DHCP server, WireGuard VPN, Nextcloud, Home Assistant, Node-RED, camera monitoring, small websites and media centres. Raspberry Pi Pico is a separate product: an RP2040/RP2350 microcontroller chip for real-time I/O in MicroPython/C++.`
          ),
          code(
            "Raspberry Pi: güvenli ilk kurulum ve temel sertleştirme",
            "Raspberry Pi: secure first setup and basic hardening",
            `# 1) On your workstation, write Raspberry Pi OS Lite with Raspberry Pi Imager.
#    Enable SSH, set a username, a strong password and Wi-Fi in the imager settings.
# 2) After boot, find the Pi and connect:
ssh user@raspberrypi.local

# 3) Update the system and install basic tools
sudo apt update && sudo apt full-upgrade -y
sudo apt install -y unattended-upgrades ufw fail2ban htop

# 4) Enable automatic security updates
sudo dpkg-reconfigure -plow unattended-upgrades

# 5) Firewall: allow SSH and DNS/DHCP only where needed
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw enable

# 6) Disable SSH password login after copying your key
# (edit /etc/ssh/sshd_config carefully, keep a second session open)
sudo systemctl restart ssh

# 7) Check services and temperatures
systemctl --failed
vcgencmd measure_temp`,
            `Bu adımlar Pi'yi İnternet'e açmadan önce yapılmalıdır. Varsayılan kullanıcı/parola bırakmayın, SSH'ı başka bir ağa yönlendirmeyin ve yönetim erişimini mümkünse VPN arkasına alın.`,
            `Do this before exposing the Pi to the Internet. Never leave default credentials, do not forward SSH directly from the Internet, and keep management access behind a VPN where possible.`
          ),
          p(
            `Pi-hole, ağınızdaki cihazların DNS sorgularını filtreleyerek reklam ve izleyici alan adlarını engelleyen bir DNS boşluğudur (sinkhole). Bir antivirüs veya güvenlik duvarı değildir; yalnızca DNS seviyesinde çalışır. Kurmadan önce yönlendiricinizde Pi'ye sabit bir IP verin, DHCP'nin DNS olarak Pi'yi dağıttığından emin olun ve tek arıza noktası oluşturmamak için ikinci bir DNS örneği veya yedek plan düşünün.`,
            `Pi-hole is a DNS sinkhole that filters DNS queries from devices on your network and blocks ad and tracker domains. It is not an antivirus or a firewall; it only works at the DNS layer. Before installing, give the Pi a static IP on your router, make sure DHCP hands out the Pi as DNS, and consider a second DNS instance or a fallback plan to avoid a single point of failure.`
          ),
          code(
            "Raspberry Pi: Pi-hole resmi kurulumunu indirip inceleyerek çalıştırma",
            "Raspberry Pi: download, inspect and run the official Pi-hole installer",
            `# Do not pipe an unreviewed remote script directly into bash.
curl -sSL https://install.pi-hole.net -o install-pihole.sh
less install-pihole.sh
sudo bash install-pihole.sh

# After installation, set the admin password
sudo pihole setpassword

# Test DNS filtering from a client
dig ads.example.com @192.168.1.10
nslookup doubleclick.net 192.168.1.10

# Update gravity lists regularly
sudo pihole -g
pihole status`,
            `Kurulum betiğini her sürümde inceleyin ve indirdiğiniz adresin resmi olduğundan emin olun. Pi-hole yönetim arayüzünü yalnızca yerel ağdan erişilebilir tutun; dışarıya açmayın.`,
            `Review the installer script on every version and confirm the download URL is official. Keep the Pi-hole admin interface reachable only from the local network; do not expose it to the Internet.`
          ),
          p(
            `Raspberry Pi'yi router olarak kullanmak için USB Ethernet/Wi-Fi adaptörü, ikinci arayüz ve yönlendirme bilgisi gerekir; tek kablolu bir Pi ile router yapmak darboğaz oluşturur. Desteklenen bir router'da OpenWrt çoğu zaman daha düşük güç, daha iyi kablosuz ve daha az bakım sunar. Pi'yi yetkili bir güvenlik laboratuvarında ağ sensörü veya saldırı hedefi olarak kullanacaksanız ayrı bir VLAN/segment oluşturun ve test kapsamını yazılı hale getirin.`,
            `Using a Raspberry Pi as a router requires a USB Ethernet/Wi-Fi adapter, a second interface and routing knowledge; a single-cable Pi makes a bottleneck router. OpenWrt on a supported router often offers lower power, better wireless and less maintenance. If you use a Pi as a network sensor or attack target in an authorised security lab, put it in a separate VLAN/segment and document the test scope in writing.`
          )
        ]
      ),
      section(
        "stm32",
        "cpu",
        "STM32: gerçek zamanlı kontrol ve endüstriyel güvenilirlik",
        "STM32: real-time control and industrial reliability",
        [
          p(
            `STM32, STMicroelectronics'in ARM Cortex-M çekirdekli 32 bit mikrodenetleyici ailesidir. F0/F1 düşük maliyetli giriş, F3/F4 karışık sinyal ve DSP, G0/G4 düşük güç ve analog, H7 yüksek performans, L4/L5 ultra düşük güç içindir. Endüstriyel kontrol, motor sürme, güç elektroniği, tıbbi cihazlar, drone ve otomotiv alt sistemlerinde yaygındır. Arduino'ya kıyasla daha karmaşıktır; karşılığında hassas zamanlama, zengin zamanlayıcı/PWM/ADC/DMA, donanım hata ayıklama ve uzun ömürlü tedarik sunar.`,
            `STM32 is STMicroelectronics' 32-bit ARM Cortex-M microcontroller family. F0/F1 target low-cost entry, F3/F4 mixed-signal and DSP, G0/G4 low power and analog, H7 high performance, L4/L5 ultra-low power. It is common in industrial control, motor drive, power electronics, medical devices, drones and automotive subsystems. It is more complex than Arduino; in return it offers precise timing, rich timers/PWM/ADC/DMA, hardware debugging and long-term availability.`
          ),
          steps([
            [`STM32CubeMX'te kart veya çipi seçin; harici kristal, saat ağacı, hata ayıklama (SWD) ve gerekli çevre birimlerini yapılandırın.`, `Select the board or chip in STM32CubeMX; configure the external crystal, clock tree, debug (SWD) and required peripherals.`],
            [`Pin çakışmalarını kontrol edin; her GPIO için mod, hız ve pull-up/pull-down ayarını bilinçli seçin.`, `Check pin conflicts; choose each GPIO mode, speed and pull-up/pull-down deliberately.`],
            [`Kod üretin ve STM32CubeIDE veya PlatformIO ile derleyin; ilk denemede yalnızca LED ve UART çıktısı test edin.`, `Generate code and build with STM32CubeIDE or PlatformIO; on the first run test only an LED and UART output.`],
            [`ST-Link ile SWD üzerinden yükleyin; kesme önceliklerini ve zamanlayıcı periyotlarını ölçerek doğrulayın.`, `Flash over SWD with ST-Link; verify interrupt priorities and timer periods by measurement.`],
            [`Ürünleşmeden önce watchdog, brown-out, flash okuma koruması, güncelleme yolu ve hata günlüğü ekleyin.`, `Before shipping add a watchdog, brown-out detection, flash read protection, an update path and error logging.`]
          ]),
          code(
            "STM32 HAL: zamanlayıcı kesmesiyle LED toggle ve UART raporu",
            "STM32 HAL: toggle an LED from a timer interrupt and report over UART",
            `/* CubeMX: enable TIM3 with 1 Hz update interrupt and USART2 at 115200.
   Keep the generated MX_* init calls in main(). */
volatile uint32_t tick_seconds = 0;

void HAL_TIM_PeriodElapsedCallback(TIM_HandleTypeDef *htim) {
  if (htim->Instance == TIM3) {
    tick_seconds++;
    HAL_GPIO_TogglePin(LED_GPIO_Port, LED_Pin);
  }
}

int main(void) {
  HAL_Init();
  SystemClock_Config();
  MX_GPIO_Init();
  MX_TIM3_Init();
  MX_USART2_UART_Init();

  HAL_TIM_Base_Start_IT(&htim3);

  char msg[64];
  while (1) {
    if (tick_seconds % 5 == 0) {
      int len = snprintf(msg, sizeof(msg), "uptime=%lu s\\r\\n",
                         (unsigned long)tick_seconds);
      HAL_UART_Transmit(&huart2, (uint8_t *)msg, len, 100);
      HAL_Delay(1000); // replace with a non-blocking task in production
    }
  }
}`,
            `Kesme geri çağrılarında uzun işlem yapmayın; bayrak set edip ana döngüde işleyin. Gerçek üründe HAL_Delay yerine zamanlayıcı tabanlı durum makinesi veya RTOS kullanın.`,
            `Keep interrupt callbacks short; set a flag and process it in the main loop. In production replace HAL_Delay with a timer-driven state machine or an RTOS.`
          ),
          code(
            "STM32: komut satırından derleme, yükleme ve hata ayıklama",
            "STM32: build, flash and debug from the command line",
            `# Inspect the connected ST-Link probe
st-info --probe

# Flash a compiled ELF image (use the exact file name from your build)
st-flash write firmware.bin 0x08000000

# Read back and compare the first 256 bytes
st-flash read readback.bin 0x08000000 256
xxd readback.bin | head

# Start OpenOCD for GDB debugging
openocd -f interface/stlink.cfg -f target/stm32f4x.cfg

# In a second terminal, connect GDB to OpenOCD
arm-none-eabi-gdb firmware.elf
(gdb) target extended-remote :3333
(gdb) monitor reset halt
(gdb) break main
(gdb) continue`,
            `Flash adresi çipe göre değişir (STM32F4'te çoğunlukla 0x08000000). Yanlış adres veya yanlış çip için üretilmiş binary çalışmaz; okuma koruması (RDP) açıksa okuma başarısız olur.`,
            `The flash address depends on the chip (usually 0x08000000 on STM32F4). The wrong address or a binary built for another chip will not run; if read protection (RDP) is enabled reads fail.`
          )
        ]
      ),
      section(
        "communication",
        "network",
        "Sensörler, protokoller ve güvenilir iletişim",
        "Sensors, protocols and reliable communication",
        [
          p(
            `Gömülü bir sistemde en pahalı hata, protokolü yanlış seçmek veya sinyal seviyesini yanlış bağlamaktır. UART hızlı debug ve GPS/GSM modülleri için idealdir; I2C birçok düşük hızlı sensörü iki kabloyla bağlar; SPI ekran, SD kart ve yüksek hızlı ADC'ler için uygundur. Araba ve endüstride CAN, uzun mesafede RS485, düşük güçlü geniş alanda LoRa kullanılır. Kablosuz tarafta Wi-Fi, BLE, Zigbee/Thread ve LoRaWAN farklı menzil/güç ödünleşimleri sunar.`,
            `The most expensive mistake in an embedded system is choosing the wrong protocol or wiring the wrong signal level. UART is ideal for fast debug and GPS/GSM modules; I2C connects many low-speed sensors with two wires; SPI suits displays, SD cards and high-speed ADCs. CAN is used in cars and industry, RS485 over long distances and LoRa for low-power wide-area links. On the wireless side Wi-Fi, BLE, Zigbee/Thread and LoRaWAN trade range against power.`
          ),
          table(
            ["Protokol", "Hız / mesafe", "Kablolar", "Tipik kullanım", "Dikkat"],
            ["Protocol", "Speed / distance", "Wires", "Typical use", "Watch out"],
            [
              ["UART", "Genelde 9600-921600 bps, kısa", "TX, RX, GND", "Debug, GPS, GSM, bootloader", "Baud hızı iki tarafta aynı olmalı; RX/TX çaprazlanmalı"],
              ["I2C", "100 kHz-1 MHz, kart üzeri", "SDA, SCL, GND + pull-up", "Sıcaklık, nem, IMU, OLED", "Adres çakışması, pull-up direnci, saat uzama (clock stretching)"],
              ["SPI", "MHz mertebesi, kısa", "SCK, MOSI, MISO, CS, GND", "TFT, SD kart, flash, yüksek hızlı sensör", "Her cihaz için ayrı CS; uzun kabloda sinyal bozulması"],
              ["CAN", "1 Mbps'e kadar, yüzlerce metre", "CAN_H, CAN_L, sonlandırma", "Otomotiv, robotik, endüstriyel", "120 Ω sonlandırma ve transceiver gerekir"],
              ["Wi-Fi", "Yüksek hız, onlarca metre", "Kablosuz", "Web, MQTT, kamera, OTA", "Güç tüketimi, güvenlik, kanal kalabalığı"],
              ["BLE", "Düşük güç, onlarca metre", "Kablosuz", "Sensör çevre birimleri, telefon bağlantısı", "Eşleştirme güvenliği ve GATT tasarımı"],
              ["LoRa", "Çok düşük hız, kilometreler", "Kablosuz", "Tarım, sayaç, uzak sensör", "Duty-cycle ve yerel regülasyonlar"]
            ],
            [
              ["UART", "Usually 9600-921600 bps, short", "TX, RX, GND", "Debug, GPS, GSM, bootloader", "Both sides need the same baud; cross RX/TX"],
              ["I2C", "100 kHz-1 MHz, on-board", "SDA, SCL, GND + pull-ups", "Temperature, humidity, IMU, OLED", "Address conflicts, pull-up values, clock stretching"],
              ["SPI", "MHz range, short", "SCK, MOSI, MISO, CS, GND", "TFT, SD card, flash, high-speed sensors", "A separate CS per device; signal integrity on long wires"],
              ["CAN", "Up to 1 Mbps, hundreds of metres", "CAN_H, CAN_L, termination", "Automotive, robotics, industrial", "Needs 120 Ω termination and a transceiver"],
              ["Wi-Fi", "High speed, tens of metres", "Wireless", "Web, MQTT, camera, OTA", "Power draw, security, channel congestion"],
              ["BLE", "Low power, tens of metres", "Wireless", "Sensor peripherals, phone links", "Pairing security and GATT design"],
              ["LoRa", "Very low rate, kilometres", "Wireless", "Agriculture, metering, remote sensors", "Duty-cycle and local regulations"]
            ]
          ),
          p(
            `IoT cihazlarında güvenlik çoğu zaman sonradan düşünülür. Ürün yazılımına gömülü Wi-Fi şifresi, varsayılan parola, şifresiz MQTT veya HTTP, imzasız OTA güncellemesi ve açık hata ayıklama portu en yaygın açıklardır. Mümkünse TLS (MQTT over TLS, HTTPS), cihaz başına benzersiz anahtar, güncelleme imzası, güvenli önyükleme ve üretim sonrası JTAG/SWD kilitleme kullanın.`,
            `Security in IoT devices is often an afterthought. Hard-coded Wi-Fi passwords, default credentials, unencrypted MQTT or HTTP, unsigned OTA updates and open debug ports are the most common weaknesses. Where possible use TLS (MQTT over TLS, HTTPS), per-device unique keys, update signatures, secure boot and JTAG/SWD locking after production.`
          )
        ]
      ),
      section(
        "server-network",
        "server",
        "Sunucu, ağ ve ev otomasyonu: Pi ve ESP32 ile gerçek projeler",
        "Server, network and home automation: real projects with a Pi and ESP32",
        [
          p(
            `Dört platformu birleştiren projeler öğrenmeyi hızlandırır. Aşağıdaki tarifler her biri tek başına bir hafta sonu projesi olacak şekilde seçildi; hepsi yerel ağda, yetkili olduğunuz cihazlarda ve düşük riskle denenebilir.`,
            `Projects that combine the four platforms accelerate learning. The recipes below are each a weekend project; all run on your local network, on devices you own and with low risk.`
          ),
          table(
            ["Proje", "Donanım", "Yazılım", "Öğrendikleriniz"],
            ["Project", "Hardware", "Software", "What you learn"],
            [
              ["Ağ reklam engelleyici", "Raspberry Pi 4/5 veya eski PC", "Pi-hole + dnsmasq / Unbound", "DNS, DHCP, sabit IP, log ve filtreleme"],
              ["Sıcaklık/nem kaydı", "ESP32 + BME280", "Arduino/ESP-IDF + MQTT", "I2C, kalibrasyon, MQTT, Kalıcı veri"],
              ["Uzaktan röle kontrolü", "ESP32 + röle modülü", "Web sunucusu veya MQTT + kimlik doğrulama", "GPIO, güvenli web, OTA"],
              ["Ev otomasyonu", "Raspberry Pi + Zigbee dongle", "Home Assistant + Mosquitto", "Servis yönetimi, yedek, otomasyon"],
              ["Motor kontrolü", "STM32 + sürücü kartı + encoder", "STM32 HAL veya PlatformIO", "PWM, zamanlayıcı, kesme, PID temelleri"],
              ["Kablosuz ağ keşfi", "ESP32 (yalnızca kendi ağınız)", "Wi-Fi scan örneği / Bruce (yetkili)", "802.11 kanalları, RSSI, BLE reklamları"]
            ],
            [
              ["Network ad blocker", "Raspberry Pi 4/5 or an old PC", "Pi-hole + dnsmasq / Unbound", "DNS, DHCP, static IP, logging and filtering"],
              ["Temperature/humidity logging", "ESP32 + BME280", "Arduino/ESP-IDF + MQTT", "I2C, calibration, MQTT, persistent data"],
              ["Remote relay control", "ESP32 + relay module", "Web server or MQTT + authentication", "GPIO, secure web, OTA"],
              ["Home automation", "Raspberry Pi + Zigbee dongle", "Home Assistant + Mosquitto", "Service management, backup, automation"],
              ["Motor control", "STM32 + driver board + encoder", "STM32 HAL or PlatformIO", "PWM, timers, interrupts, PID basics"],
              ["Wireless network survey", "ESP32 (your own network only)", "Wi-Fi scan example / Bruce (authorised)", "802.11 channels, RSSI, BLE advertisements"]
            ]
          ),
          code(
            "Raspberry Pi: servislerin durumunu ve ağ dinlemelerini kontrol etme",
            "Raspberry Pi: check services and network listeners",
            `# List failed services
systemctl --failed

# Show listening TCP/UDP ports with process names
sudo ss -tulpn

# Show recent logs for a service
journalctl -u pihole-FTL --no-pager -n 50

# Check disk usage; SD cards fill quickly with logs and containers
df -h
sudo du -xh /var/log | sort -h | tail

# If Docker is installed, list containers and their health
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# Back up configuration before changing firewall or DHCP
sudo tar czf /root/network-config-backup-$(date +%F).tar.gz /etc/dnsmasq.d /etc/network/interfaces*`,
            `Servisleri dışarıya açmadan önce hangi portların dinlendiğini görün. SSH, web arayüzü ve veritabanı portlarını yalnızca gerekli ağlara sınırlayın.`,
            `See which ports listen before exposing services. Limit SSH, web UI and database ports to the networks that need them.`
          ),
          callout(
            "warn",
            "Ev sunucusunu İnternet'e doğrudan açmayın",
            "Do not expose a home server directly to the Internet",
            `Port yönlendirme (port forwarding) ile 22, 80 veya 443'ü doğrudan açmak, güncellemeyi geciktirdiğiniz anda cihazı tarama botlarına hedef yapar. Tailscale/WireGuard gibi bir VPN veya ters vekil (reverse proxy) + kimlik doğrulama kullanın; yönetim arayüzlerini yalnızca yerel ağda tutun.`,
            `Forwarding ports 22, 80 or 443 directly turns the device into a target for scanning bots the moment you delay an update. Use a VPN such as Tailscale/WireGuard or a reverse proxy with authentication, and keep admin interfaces local-only.`
          )
        ]
      ),
      section(
        "pentest",
        "shield-check",
        "Siber güvenlik, kablosuz keşif ve yetkili test sınırları",
        "Cybersecurity, wireless discovery and authorised testing limits",
        [
          p(
            `ESP32 ve Raspberry Pi, güvenlik öğreniminde ucuz ve etkili laboratuvar araçlarıdır. ESP32 tabanlı hazır firmware'ler (örneğin Bruce veya ESP32 Marauder) Wi-Fi ağlarını tarar, BLE cihazlarını listeler, RSSI ölçer, bazı sürümlerde yakalama (capture) ve yetkili ortamda deauth/beacon testleri yapar; SD karta log yazabilir. Raspberry Pi ise Pi-hole, Suricata/Zeek (öğrenme amaçlı), Wireshark uzaktan yakalama, WireGuard ve küçük bir kırmızı takım köprüsü olarak kullanılabilir.`,
            `ESP32 and Raspberry Pi are cheap, effective lab tools for security learning. Ready-made ESP32 firmware (such as Bruce or ESP32 Marauder) scans Wi-Fi networks, lists BLE devices, measures RSSI, performs captures and, where authorised, deauth/beacon tests, and logs to an SD card. A Raspberry Pi can run Pi-hole, learning setups of Suricata/Zeek, remote Wireshark capture, WireGuard or a small red-team bridge.`
          ),
          callout(
            "warn",
            "Yazılı izin olmadan kablosuz saldırı yapmayın",
            "Do not perform wireless attacks without written authorisation",
            `Deauth, sahte erişim noktası (evil portal), beacon spam ve parola yakalama girişimleri hedef ağdaki kullanıcıları etkiler. Yalnızca kendi laboratuvarınızda, izole bir SSID'de veya imzalı test kapsamı içinde çalışın. Kamuya açık Wi-Fi'da yalnızca pasif dinleme bile yerel yasalara tabidir.`,
            `Deauth, fake access points (evil portal), beacon spam and password-capture attempts affect users on the target network. Work only in your own lab, on an isolated SSID or within a signed test scope. Even passive monitoring on public Wi-Fi is subject to local law.`
          ),
          table(
            ["Kullanım", "Platform", "Yetkili senaryo", "Risk / not"],
            ["Use", "Platform", "Authorised scenario", "Risk / note"],
            [
              ["Wi-Fi/BLE keşfi", "ESP32 + Bruce/Marauder", "Kendi ofisinizde kapsam dışı cihazları görmek", "Pasif tarama genelde düşük risk; yayın yapan saldırılar değil"],
              ["DNS filtreleme ve log", "Raspberry Pi + Pi-hole", "Ev/aile ağında reklam ve izleyici engelleme", "DNS'i atlayan uygulamaları durdurmaz"],
              ["Ağ trafiği yakalama", "Raspberry Pi + tcpdump/Wireshark", "Kendi cihazlarınızın trafiğini analiz etmek", "Üçüncü taraf trafiğini kaydetmek gizlilik ve hukuk sorunu"],
              ["VPN geçidi", "Raspberry Pi + WireGuard", "Dış ağdan ev laboratuvarına güvenli erişim", "Zayıf anahtar ve açık port riski"],
              ["UART/JTAG inceleme", "ESP32/STM32 + USB-TTL/ST-Link", "Kendi cihazınızın firmware'ini okumak", "Cihazı tuğlalayabilir; yedek alın"],
              ["Firmware analizi", "Linux + binwalk/Ghidra", "Satın aldığınız cihazın yazılımını incelemek", "Lisans ve garanti koşullarını kontrol edin"]
            ],
            [
              ["Wi-Fi/BLE discovery", "ESP32 + Bruce/Marauder", "See out-of-scope devices in your own office", "Passive scanning is usually low risk; transmitting attacks are not"],
              ["DNS filtering and logs", "Raspberry Pi + Pi-hole", "Block ads and trackers on a home/family network", "Does not stop apps that bypass DNS"],
              ["Traffic capture", "Raspberry Pi + tcpdump/Wireshark", "Analyse your own devices' traffic", "Recording third-party traffic raises privacy and legal issues"],
              ["VPN gateway", "Raspberry Pi + WireGuard", "Secure remote access to a home lab", "Weak keys and open ports are a risk"],
              ["UART/JTAG inspection", "ESP32/STM32 + USB-TTL/ST-Link", "Read firmware from your own device", "Can brick the device; take a backup"],
              ["Firmware analysis", "Linux + binwalk/Ghidra", "Study software on a device you bought", "Check licence and warranty terms"]
            ]
          ),
          code(
            "Yetkili laboratuvarda ESP32/STM32 firmware yedeği alma (yalnızca kendi cihazınız)",
            "Backing up ESP32/STM32 firmware in an authorised lab (your own device only)",
            `# ESP32: identify the chip and read the whole flash to a file
esptool.py --port /dev/ttyUSB0 chip_id
esptool.py --port /dev/ttyUSB0 read_flash 0x0 0x400000 backup-esp32-4mb.bin

# Verify the dump and inspect readable strings
sha256sum backup-esp32-4mb.bin
strings -n 8 backup-esp32-4mb.bin | less

# STM32: read flash through OpenOCD (address and size depend on the chip)
openocd -f interface/stlink.cfg -f target/stm32f4x.cfg \\
  -c "init; reset halt; flash read_bank 0 backup-stm32.bin 0 0x100000; shutdown"

# Analyse extracted firmware in an isolated VM, never on the host
binwalk backup-esp32-4mb.bin`,
            `Yalnızca sahibi olduğunuz veya yazılı izin aldığınız cihazlarda okuma yapın. Okuma korumalı (RDP/readout protection) çiplerde okuma başarısız olur veya korumayı kaldırmak cihazı silebilir.`,
            `Read only devices you own or are authorised for in writing. On read-protected chips (RDP) the read fails, and removing protection may erase the device.`
          ),
          p(
            `ESP32'yi savunma tarafında da kullanabilirsiniz: BLE reklamlarını dinleyen bir izleyici, Wi-Fi kanal yoğunluğunu ölçen bir sensör veya fiziksel bir alarm girişi yapabilirsiniz. Ürünleşen firmware'de en kritik konular güvenli önyükleme, flash şifreleme, imzalı OTA, benzersiz cihaz kimliği ve hata ayıklama portlarının üretimde kapatılmasıdır.`,
            `You can also use ESP32 on the defensive side: a BLE advertisement monitor, a Wi-Fi channel-congestion sensor or a physical alarm input. In shipping firmware the critical items are secure boot, flash encryption, signed OTA, unique device identity and closing debug ports in production.`
          )
        ]
      ),
      section(
        "security",
        "lock",
        "Güvenlik, güç ve sağlamlık: prototipten ürüne",
        "Security, power and robustness: from prototype to product",
        [
          p(
            `Prototip çalışmak zorunda değildir; ürün her koşulda çalışmak zorundadır. Ürünleşen bir gömülü tasarımda besleme düzenleyici, giriş sigortası, ESD koruması, decoupling kondansatörleri, doğru toprak düzeni ve kutu içi termal yönetim gerekir. Yazılımda watchdog zamanlayıcı, brown-out algılama, güvenli başlangıç durumu, hata kaydı ve güncelleme sonrası geri dönüş (rollback) bulunmalıdır.`,
            `A prototype only has to work once; a product must work in every condition. A shipping embedded design needs a power regulator, input fuse, ESD protection, decoupling capacitors, proper grounding and thermal management inside the enclosure. Firmware needs a watchdog timer, brown-out detection, a safe boot state, error logging and rollback after updates.`
          ),
          checklist([
            [`Besleme gerilimi, akım sınırı ve polarite ters bağlantıya karşı koruma doğrulandı.`, `Supply voltage, current limit and reverse-polarity protection were verified.`],
            [`Harici watchdog ve brown-out algılama etkin; hata sonrası güvenli duruma dönüş test edildi.`, `External watchdog and brown-out detection are enabled; recovery to a safe state was tested.`],
            [`Ürün yazılımı imzalı OTA ile güncellenebiliyor ve başarısız güncellemede eski sürüme dönüyor.`, `Firmware updates over signed OTA and rolls back after a failed update.`],
            [`Seri port ve hata ayıklama arayüzleri üretim modunda kilitli veya kapalı.`, `Serial and debug interfaces are locked or disabled in production mode.`],
            [`Wi-Fi/BLE parolaları ve API anahtarları kaynak kodda değil, güvenli depolama veya şifreli NVS'te.`, `Wi-Fi/BLE passwords and API keys are not in source; they live in secure storage or encrypted NVS.`],
            [`Cihaz benzersiz kimliği ve üretim testi (self-test) tanımlı.`, `A unique device identity and a manufacturing self-test are defined.`],
            [`Kutu, konektör, kablo gerilme boşluğu ve kullanıcı hatası senaryoları test edildi.`, `Enclosure, connectors, cable strain relief and user-error scenarios were tested.`],
            [`Lisans, açık kaynak yükümlülükleri ve varsa CE/FCC gibi sertifikasyon gereksinimleri gözden geçirildi.`, `Licences, open-source obligations and certification requirements such as CE/FCC were reviewed where applicable.`]
          ]),
          callout(
            "tip",
            "Ölçmeden optimize etmeyin",
            "Do not optimise without measuring",
            `Uyku modu akımını multimetre veya güç profiler ile ölçün, RSSI ve haberleşme menzilini sahada test edin, sıcaklığı kutunun içinde ölçün. “Daha düşük güç” veya “daha güvenli” gibi ifadeler ölçüm ve test olmadan mühendislik iddiası değildir.`,
            `Measure sleep current with a multimeter or power profiler, test RSSI and communication range in the field, and measure temperature inside the enclosure. Claims such as “lower power” or “more secure” are not engineering without measurement and testing.`
          )
        ]
      ),
      section(
        "projects",
        "list",
        "Öğrenme yolu, altı uygulamalı proje ve sorun giderme",
        "Learning path, six hands-on projects and troubleshooting",
        [
          p(
            `Sağlam bir öğrenme sırası şöyledir: önce Arduino ile GPIO, düğme, LED, PWM ve seri port; ardından ESP32 ile Wi-Fi, web sunucusu, MQTT ve düşük güç; paralelde Linux komutları ve Raspberry Pi ile SSH, servis yönetimi, Pi-hole; sonra STM32 ile CubeMX, HAL, zamanlayıcı, kesme, ADC ve SWD hata ayıklama. Her aşamada ölçüm yapın, kodunuzu sürüm kontrolüne (Git) alın ve küçük testler yazın.`,
            `A solid learning order is: first Arduino for GPIO, buttons, LEDs, PWM and serial; then ESP32 for Wi-Fi, a web server, MQTT and low power; in parallel Linux commands and a Raspberry Pi for SSH, service management and Pi-hole; then STM32 for CubeMX, HAL, timers, interrupts, ADC and SWD debugging. At every stage measure, put your code under version control (Git) and write small tests.`
          ),
          steps([
            [`Blink ve buton: LED yak, düğmeyle durumu değiştir, seri porttan raporla ve debounce yap.`, `Blink and button: toggle an LED, report over serial and debounce.`],
            [`Sensör ve ekran: I2C üzerinden BME280 oku, OLED'de göster, ADC kalibrasyonunu öğren.`, `Sensor and display: read a BME280 over I2C, show it on an OLED and learn ADC calibration.`],
            [`Bağlantılı cihaz: ESP32'de web arayüzü veya MQTT yayını yap; kimlik doğrulama ve OTA ekle.`, `Connected device: build a web UI or MQTT publish on ESP32; add authentication and OTA.`],
            [`Sunucu ve ağ: Raspberry Pi'de Pi-hole kur, sabit IP ve yedek planını test et.`, `Server and network: install Pi-hole on a Raspberry Pi, configure a static IP and test the fallback plan.`],
            [`Gerçek zamanlı kontrol: STM32 ile bir DC motorun PWM hızını ve zamanlayıcı kesmesini kontrol et.`, `Real-time control: control a DC motor's PWM speed and timer interrupt with STM32.`],
            [`Yetkili güvenlik laboratuvarı: izole SSID'de ESP32 ile pasif Wi-Fi/BLE taraması yap ve raporla.`, `Authorised security lab: perform and report a passive Wi-Fi/BLE scan with ESP32 on an isolated SSID.`]
          ]),
          table(
            ["Belirti", "Olası neden", "İlk kontrol"],
            ["Symptom", "Likely cause", "First check"],
            [
              ["Yükleme başarısız", "Yanlış port, sürücü, 3,3 V/USB kablo veya boot pin", "Kart/port seçimi, USB kablosu, boot düğmesi, dmesg/aygıt yöneticisi"],
              ["Kart sürekli reset atıyor", "Yetersiz besleme, brown-out veya watchdog", "5 V hattını ve akımı ölçün, decoupling ekleyin, harici yükü ayırın"],
              ["I2C cihaz bulunamıyor", "Pull-up yok, yanlış adres, kablo uzunluğu veya GND eksik", "SDA/SCL gerilimi, i2c scanner, ortak GND, kısa kablo"],
              ["Wi-Fi kopuyor", "Zayıf RSSI, kanal çakışması, güç düşüşü", "RSSI ölçün, kanalı değiştirin, besleme kondansatörü ekleyin"],
              ["Raspberry Pi'ye SSH yok", "IP değişmiş, SSH kapalı, anahtar/parola yanlış", "Router istemci listesi, monitör/klavye, SD kartı yeniden yazma"],
              ["Raspberry Pi SD kart bozuluyor", "Ucuz kart, yazma yoğunluğu, ani güç kesintisi", "A2/U3 kart, log2ram, UPS veya NVMe, düzenli yedek"],
              ["STM32 flash'lanmıyor", "ST-Link bağlantısı, BOOT pinleri veya RDP", "SWDIO/SWCLK/GND, NRST, st-info --probe, RDP durumu"]
            ],
            [
              ["Upload fails", "Wrong port, driver, cable or boot pin", "Board/port selection, USB cable, boot button, dmesg/device manager"],
              ["Board keeps resetting", "Insufficient supply, brown-out or watchdog", "Measure the 5 V rail and current, add decoupling, isolate external load"],
              ["I2C device not found", "Missing pull-up, wrong address, long wire or missing GND", "SDA/SCL voltage, i2c scanner, common GND, short wires"],
              ["Wi-Fi drops", "Weak RSSI, channel congestion, voltage droop", "Measure RSSI, change channel, add a bulk capacitor"],
              ["No SSH to Raspberry Pi", "IP changed, SSH disabled, wrong key/password", "Router client list, monitor/keyboard, reflash the SD card"],
              ["Raspberry Pi SD card fails", "Cheap card, write load, sudden power loss", "A2/U3 card, log2ram, UPS or NVMe, regular backups"],
              ["STM32 will not flash", "ST-Link wiring, BOOT pins or RDP", "SWDIO/SWCLK/GND, NRST, st-info --probe, RDP state"]
            ]
          )
        ]
      ),
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            `Aşağıdaki iki ana video, rehberdeki iki temel platformu uygulamalı olarak görmenizi sağlar: ilki İngilizce olarak ESP32'ye girişi, ikincisi Türkçe olarak Raspberry Pi 5'i baştan sona kurmayı anlatır. Ek videolar İngilizce olarak STM32'yi sıfırdan tanıtır, Türkçe olarak STM32 gömülü sistem dersine giriş yapar. Videolardaki kart ve sürümler örnektir; kendi donanımınızın pin ve gerilim değerlerini resmi belgeden doğrulayın.`,
            `The two main videos below show the guide's two foundational platforms in practice: the first introduces ESP32 in English, the second walks through setting up a Raspberry Pi 5 in Turkish. The extra videos introduce STM32 from scratch in English and start a Turkish STM32 embedded-systems course. Boards and versions in videos are examples; verify your own hardware's pin and voltage details from the official datasheet.`
          ),
          videos("", "", "", "", [
            video(
              "xPlN_Tk3VLQ",
              "Introduction to ESP32 - Getting Started",
              "Introduction to ESP32 - Getting Started",
              "DroneBot Workshop (İngilizce)",
              "DroneBot Workshop (English)",
              "ESP32 kart aileleri, Arduino IDE kurulumu, blink, Wi-Fi taraması ve web sunucusu gibi temel uygulamaları gösterir.",
              "Covers ESP32 board families, Arduino IDE setup, blink, Wi-Fi scanning and a simple web server."
            ),
            video(
              "X7PbNBtGReY",
              "Raspberry Pi Nedir? Ne Yapılır? | Tam Başlangıç Rehberi (Raspberry Pi 5)",
              "Raspberry Pi Nedir? Ne Yapılır? | Tam Başlangıç Rehberi (Raspberry Pi 5)",
              "Robolink (Türkçe)",
              "Robolink (Turkish)",
              "Raspberry Pi 5 kutusundan çıkarıp Raspberry Pi OS kurulumu, SSH/VNC bağlantısı ve temel kullanımı uygulamalı gösterir.",
              "Unboxes Raspberry Pi 5 and demonstrates Raspberry Pi OS installation, SSH/VNC access and basic use."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak STM32 ailesini temel alır: ilki İngilizce olarak STM32'nin ne olduğunu, ARM Cortex-M mimarisini ve kullanım alanlarını anlatır; ikincisi Türkçe olarak gömülü sistemlere ve STM32'ye giriş dersi yapar.`,
            `Two extras focus on the STM32 family: the first explains what STM32 is, the ARM Cortex-M architecture and its applications in English; the second is a Turkish introduction to embedded systems and STM32.`,
            [
              video(
                "UwRNGYLCtHg",
                "STM32 Microcontroller Explained from Scratch | Complete Introduction for Beginners",
                "STM32 Microcontroller Explained from Scratch | Complete Introduction for Beginners",
                "Embedded System (İngilizce)",
                "Embedded System (English)",
                "STM32'nin ne olduğunu, ARM Cortex-M çekirdeğini, ailelerini, Arduino ile farkını ve gerçek uygulamalarını anlatır.",
                "Explains what STM32 is, the ARM Cortex-M core, its families, how it differs from Arduino and real-world applications."
              ),
              video(
                "F4gB6cgla_c",
                "STM32 Ders 1 Gömülü Sistemler Nedir?",
                "STM32 Ders 1 Gömülü Sistemler Nedir?",
                "Fixaj (Türkçe)",
                "Fixaj (Turkish)",
                "Gömülü sistem nedir, STM32 neden kullanılır, HAL kütüphanesi ve ARM mimarisinin sağladığı kararlılık üzerine giriş dersi.",
                "An introductory lesson on what embedded systems are, why STM32 is used, the HAL library and the determinism of ARM."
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
            `Aşağıdaki sekiz resmi kaynak, kart veri sayfaları, bellek ve çevre birim dokümantasyonu, araç zinciri ve güvenlik konularında birincil başvuru kaynağınızdır. Rastgele blog yazıları yerine üretici ve proje dokümantasyonunu esas alın; bir videodaki eski sürüm bilgisini resmi belgeyle doğrulayın.`,
            `The eight official resources below are your primary references for board datasheets, memory and peripheral documentation, toolchains and security. Rely on vendor and project documentation rather than random blog posts, and verify outdated video information against the official source.`
          ),
          links("", "", [
            ext("https://www.espressif.com/en/products/socs/esp32", "Espressif — ESP32 SoC", "ESP32 çip ailesi, veri sayfaları ve ürün seçici.", "ESP32 chip family, datasheets and product selector."),
            ext("https://docs.espressif.com/projects/esp-idf/en/stable/esp32/index.html", "ESP-IDF Documentation", "Resmi ESP32 geliştirme çerçevesi, FreeRTOS, güvenli önyükleme ve OTA belgeleri.", "Official ESP32 development framework, FreeRTOS, secure boot and OTA documentation."),
            ext("https://docs.arduino.cc/", "Arduino Documentation", "Arduino kartları, dil referansı, kütüphaneler ve öğretici projeler.", "Arduino boards, language reference, libraries and tutorial projects."),
            ext("https://www.arduino.cc/en/software", "Arduino IDE", "Arduino IDE 2 indirme sayfası ve sürüm notları.", "Arduino IDE 2 download page and release notes."),
            ext("https://www.raspberrypi.com/documentation/", "Raspberry Pi Documentation", "Raspberry Pi bilgisayarları, Raspberry Pi OS, GPIO ve güvenlik belgeleri.", "Raspberry Pi computers, Raspberry Pi OS, GPIO and security documentation."),
            ext("https://www.raspberrypi.com/documentation/microcontrollers/", "Raspberry Pi Microcontrollers", "Pico, RP2040/RP2350, Pico SDK ve MicroPython belgeleri.", "Pico, RP2040/RP2350, Pico SDK and MicroPython documentation."),
            ext("https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html", "STMicroelectronics — STM32", "STM32 aileleri, ürün seçici ve resmi üretici belgeleri.", "STM32 families, product selector and official vendor documentation."),
            ext("https://wiki.st.com/stm32mcu/", "STM32 Wiki", "STM32Cube, HAL/LL, kart ve çevre birim öğreticileri.", "STM32Cube, HAL/LL, board and peripheral tutorials.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideMicrocontrollers]);
})();
