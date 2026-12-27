window.LP.data.addApps([
  {
    "id": "home-assistant",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Home Assistant",
    "license": "Apache-2.0",
    "url": "https://www.home-assistant.io/",
    "tags": [
      "Akıllı ev",
      "Otomasyon",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Akıllı ev cihazlarını yerel olarak birleştirip otomasyon kurmayı sağlayan platform.",
      "en": "A platform for unifying smart-home devices locally and building automations."
    },
    "description": {
      "tr": "Home Assistant; Zigbee, Z-Wave, MQTT ve birçok bulut entegrasyonunu tek arayüzde toplar; panolarla cihaz durumlarını gösterir ve zamanlama veya olay tabanlı otomasyonlar çalıştırır. Verileriniz kendi sunucunuzda kalır.",
      "en": "Home Assistant brings Zigbee, Z-Wave, MQTT, and many cloud integrations into one interface, with dashboards for device states and time- or event-based automations. Your data stays on your own server."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name homeassistant --privileged --restart=unless-stopped -e TZ=Europe/Istanbul -v homeassistant:/config --network=host ghcr.io/home-assistant/home-assistant:stable",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.home-assistant.io/",
    "usage": {
      "tr": {
        "steps": [
          "Home Assistant uygulamasını uygulama menüsünden veya `docker start homeassistant` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start homeassistant",
            "desc": "Home Assistant uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Home Assistant from your application menu or with the `docker start homeassistant` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start homeassistant",
            "desc": "Starts Home Assistant"
          }
        ]
      }
    }
  },
  {
    "id": "mosquitto",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "Mosquitto",
    "license": "EPL-2.0",
    "url": "https://mosquitto.org/",
    "tags": [
      "MQTT",
      "IoT",
      "Mesajlaşma"
    ],
    "summary": {
      "tr": "Nesnelerin interneti cihazları için hafif ve yaygın kullanılan MQTT mesaj aracısı.",
      "en": "A lightweight, widely used MQTT message broker for Internet of Things devices."
    },
    "description": {
      "tr": "Mosquitto; sensör ve cihazlardan gelen MQTT mesajlarını abonelere iletir, kullanıcı ve ACL tabanlı erişim denetimi sunar. Home Assistant ve akıllı ev otomasyonlarının temel iletişim katmanıdır.",
      "en": "Mosquitto relays MQTT messages from sensors and devices to subscribers, with user and ACL-based access control. It is a core communication layer for Home Assistant and smart-home automation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mosquitto",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mosquitto",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://mosquitto.org/",
    "usage": {
      "tr": {
        "steps": [
          "Mosquitto aracını uçbirimde `mosquitto -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "mosquitto -h",
            "desc": "Mosquitto uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Mosquitto tool in a terminal with the `mosquitto -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "mosquitto -h",
            "desc": "Starts Mosquitto"
          }
        ]
      }
    }
  },
  {
    "id": "openhab",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "openHAB",
    "license": "EPL-2.0",
    "url": "https://www.openhab.org/",
    "tags": [
      "Otomasyon",
      "Ev",
      "Java"
    ],
    "summary": {
      "tr": "Cihaz üreticisinden bağımsız, olay tabanlı ev otomasyonu platformu.",
      "en": "A vendor-neutral, event-driven home automation platform."
    },
    "description": {
      "tr": "openHAB; yüzlerce marka ve protokol için bağlayıcılar sunar, kurallar ve betiklerle otomasyon kurmanızı sağlar. Tek bir bileteleme arayüzü altında farklı ekosistemleri birleştirmek isteyenler için güçlüdür.",
      "en": "openHAB offers bindings for hundreds of brands and protocols and lets you build automations with rules and scripts. It is powerful for unifying different ecosystems behind one interface."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name openhab -p 8080:8080 -p 8443:8443 -v openhab_conf:/etc/openhab -v openhab_userdata:/var/lib/openhab openhab/openhab:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.openhab.org/",
    "usage": {
      "tr": {
        "steps": [
          "openHAB servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "openhab",
            "desc": "openHAB servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing openHAB, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "openhab",
            "desc": "Command used to start the openHAB service"
          }
        ]
      }
    }
  },
  {
    "id": "domoticz",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Domoticz",
    "license": "GPL-3.0",
    "url": "https://www.domoticz.com/",
    "tags": [
      "Otomasyon",
      "Sensör",
      "Hafif"
    ],
    "summary": {
      "tr": "Hafif sistemlerde de çalışan, sade ev otomasyonu ve sensör izleme platformu.",
      "en": "A lean home automation and sensor monitoring platform that also runs on modest hardware."
    },
    "description": {
      "tr": "Domoticz; ışık, priz, sensör ve kamera cihazlarını tek panoda toplar; zamanlayıcılar ve olay tetikleyicileriyle otomasyon kurar. Düşük kaynak tüketimiyle Raspberry Pi sınıfı cihazlarda yaygındır.",
      "en": "Domoticz brings lights, plugs, sensors, and cameras into one dashboard and builds automations with timers and event triggers. Its low resource use makes it popular on Raspberry Pi-class devices."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name domoticz -p 8080:8080 -p 443:443 -v ~/domoticz:/opt/domoticz/userdata domoticz/domoticz",
        "hint": "docker",
        "note": {
          "tr": "Veri klasörü olarak kendi dizininizi göstermek için ~/domoticz yolunu değiştirin.",
          "en": "Change the ~/domoticz path to point at your own data folder."
        }
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.domoticz.com/",
    "usage": {
      "tr": {
        "steps": [
          "Domoticz servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "domoticz",
            "desc": "Domoticz servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Domoticz, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "domoticz",
            "desc": "Command used to start the Domoticz service"
          }
        ]
      }
    }
  },
  {
    "id": "node-red",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Node-RED",
    "license": "Apache-2.0",
    "url": "https://nodered.org/",
    "tags": [
      "Akış",
      "Otomasyon",
      "Görsel"
    ],
    "summary": {
      "tr": "Cihazları ve servisleri görsel akışlarla birbirine bağlayan programlama aracı.",
      "en": "A visual programming tool that wires devices and services together with flows."
    },
    "description": {
      "tr": "Node-RED; tarayıcıdaki sürükle-bırak arayüzünde düğümleri birleştirerek otomasyon ve veri akışları kurmanızı sağlar. MQTT, HTTP ve akıllı ev entegrasyonlarıyla IoT projelerinde yaygındır.",
      "en": "Node-RED lets you build automations and data flows by connecting nodes in a drag-and-drop browser interface. It is widely used in IoT projects with MQTT, HTTP, and smart-home integrations."
    },
    "install": [
      {
        "label": "npm",
        "cmd": "sudo npm install -g --unsafe-perm node-red",
        "hint": "script"
      }
    ],
    "type": "Web",
    "docsUrl": "https://nodered.org/",
    "usage": {
      "tr": {
        "steps": [
          "Node-RED servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "node-red",
            "desc": "Node-RED servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Node-RED, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "node-red",
            "desc": "Command used to start the Node-RED service"
          }
        ]
      }
    }
  },
  {
    "id": "homebridge",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Homebridge",
    "license": "Apache-2.0",
    "url": "https://homebridge.io/",
    "tags": [
      "Apple Home",
      "Köprü",
      "Eklenti"
    ],
    "summary": {
      "tr": "Apple HomeKit desteği olmayan cihazları HomeKit'e bağlayan köprü yazılımı.",
      "en": "Bridge software that brings non-HomeKit devices into Apple HomeKit."
    },
    "description": {
      "tr": "Homebridge; HomeKit uyumlu olmayan akıllı ev cihazlarını eklentiler aracılığıyla Apple Home uygulamasına tanıtır. Node.js üzerinde çalışır ve web arayüzünden yönetilir.",
      "en": "Homebridge exposes non-HomeKit smart-home devices to the Apple Home app through plugins. It runs on Node.js and is managed from a web interface."
    },
    "install": [
      {
        "label": "npm",
        "cmd": "sudo npm install -g homebridge",
        "hint": "script"
      }
    ],
    "type": "Web",
    "docsUrl": "https://homebridge.io/",
    "usage": {
      "tr": {
        "steps": [
          "Homebridge servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "homebridge",
            "desc": "Homebridge servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Homebridge, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "homebridge",
            "desc": "Command used to start the Homebridge service"
          }
        ]
      }
    }
  },
  {
    "id": "gladys-assistant",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Gladys Assistant",
    "license": "Apache-2.0",
    "url": "https://gladysassistant.com/",
    "tags": [
      "Otomasyon",
      "Gizlilik",
      "Fransızca"
    ],
    "summary": {
      "tr": "Gizlilik odaklı, kendi sunucunda çalışan ev otomasyonu asistanı.",
      "en": "A privacy-focused home automation assistant that runs on your own server."
    },
    "description": {
      "tr": "Gladys Assistant; ışık, priz, sensör ve mesajlaşma servislerini tek arayüzde birleştirir. Verileri buluta göndermeden otomasyon kurmak isteyenler için sade bir Docker kurulumu sunar.",
      "en": "Gladys Assistant combines lights, plugs, sensors, and messaging services in one interface. It offers a simple Docker setup for building automations without sending data to the cloud."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name gladys -p 80:80 -p 443:443 -v gladys:/var/lib/gladysassistant gladysassistant/gladys:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://gladysassistant.com/",
    "usage": {
      "tr": {
        "steps": [
          "Gladys Assistant servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "gladys",
            "desc": "Gladys Assistant servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Gladys Assistant, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "gladys",
            "desc": "Command used to start the Gladys Assistant service"
          }
        ]
      }
    }
  },
  {
    "id": "iobroker",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "ioBroker",
    "license": "MIT",
    "url": "https://www.iobroker.net/",
    "tags": [
      "Otomasyon",
      "Adaptör",
      "Almanca"
    ],
    "summary": {
      "tr": "Çok sayıda protokolü adaptörlerle destekleyen ev otomasyonu platformu.",
      "en": "A home automation platform that supports many protocols through adapters."
    },
    "description": {
      "tr": "ioBroker; farklı üreticilerin cihazlarını adaptörler üzerinden tek veri noktasına bağlar. Görsel betikler ve panolarla karmaşık otomasyonlar kurulabilir.",
      "en": "ioBroker connects devices from different vendors into one state model through adapters. Visual scripts and dashboards help build complex automations."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl -sLf https://iobroker.net/install.sh | bash -",
        "hint": "script"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.iobroker.net/",
    "usage": {
      "tr": {
        "steps": [
          "ioBroker servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "iobroker",
            "desc": "ioBroker servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing ioBroker, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "iobroker",
            "desc": "Command used to start the ioBroker service"
          }
        ]
      }
    }
  },
  {
    "id": "fhem",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "FHEM",
    "license": "GPL-2.0",
    "url": "https://fhem.de/",
    "tags": [
      "Otomasyon",
      "Perl",
      "Hafif"
    ],
    "summary": {
      "tr": "Perl ile yazılmış, uzun yıllardır geliştirilen hafif ev otomasyonu sunucusu.",
      "en": "A lightweight Perl-based home automation server with a long development history."
    },
    "description": {
      "tr": "FHEM; metin tabanlı yapılandırması ve modülleriyle sensörleri, aktüatörleri ve zamanlayıcıları yönetir. Düşük kaynaklı sistemlerde çalışabilen köklü bir alternatiftir.",
      "en": "FHEM manages sensors, actuators, and schedules through text-based configuration and modules. It is an established alternative that runs on low-resource systems."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fhem",
        "hint": "apt"
      }
    ],
    "type": "Web",
    "docsUrl": "https://fhem.de/",
    "usage": {
      "tr": {
        "steps": [
          "FHEM servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "fhem",
            "desc": "FHEM servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing FHEM, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "fhem",
            "desc": "Command used to start the FHEM service"
          }
        ]
      }
    }
  },
  {
    "id": "appdaemon",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "AppDaemon",
    "license": "Apache-2.0",
    "url": "https://appdaemon.readthedocs.io/",
    "tags": [
      "Python",
      "Otomasyon",
      "Home Assistant"
    ],
    "summary": {
      "tr": "Home Assistant için Python tabanlı otomasyon ve pano uygulamaları çalıştıran ortam.",
      "en": "A Python-based environment for running automation apps and dashboards for Home Assistant."
    },
    "description": {
      "tr": "AppDaemon; Home Assistant olaylarına Python sınıflarıyla tepki vermenizi ve özel panolar oluşturmanızı sağlar. YAML otomasyonlarının yetmediği karmaşık senaryolar için geliştirilmiştir.",
      "en": "AppDaemon lets you react to Home Assistant events with Python classes and build custom dashboards. It is made for complex scenarios where YAML automations fall short."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install appdaemon",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://appdaemon.readthedocs.io/",
    "usage": {
      "tr": {
        "steps": [
          "AppDaemon aracını kurulumdan sonra uçbirimde `appdaemon` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "appdaemon",
            "desc": "AppDaemon aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run AppDaemon in a terminal with `appdaemon`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "appdaemon",
            "desc": "Launch AppDaemon from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "zigbee2mqtt",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Zigbee2MQTT",
    "license": "GPL-3.0",
    "url": "https://www.zigbee2mqtt.io/",
    "tags": [
      "Zigbee",
      "MQTT",
      "Köprü"
    ],
    "summary": {
      "tr": "Zigbee cihazlarını MQTT üzerinden yönetmek için açık kaynak köprü.",
      "en": "An open-source bridge for managing Zigbee devices over MQTT."
    },
    "description": {
      "tr": "Zigbee2MQTT; birçok Zigbee koordinatörünü ve cihazını destekler, üretici bulutuna ihtiyaç duymadan yerel kontrol sağlar. Web arayüzünden cihazları eşleştirip Home Assistant gibi sistemlere bağlayabilirsiniz.",
      "en": "Zigbee2MQTT supports many Zigbee coordinators and devices and provides local control without vendor clouds. Its web interface pairs devices and connects them to systems such as Home Assistant."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name zigbee2mqtt -p 8080:8080 -v ~/zigbee2mqtt:/app/data --device=/dev/ttyUSB0 koenkk/zigbee2mqtt",
        "hint": "docker",
        "note": {
          "tr": "Koordinatörünüz farklı bir aygıtsa /dev/ttyUSB0 yolunu kendi cihaz yolunuzla değiştirin.",
          "en": "If your coordinator is on another device, replace /dev/ttyUSB0 with your actual device path."
        }
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.zigbee2mqtt.io/",
    "usage": {
      "tr": {
        "steps": [
          "Zigbee2MQTT servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "zigbee2mqtt",
            "desc": "Zigbee2MQTT servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Zigbee2MQTT, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "zigbee2mqtt",
            "desc": "Command used to start the Zigbee2MQTT service"
          }
        ]
      }
    }
  },
  {
    "id": "zwave-js-ui",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Z-Wave JS UI",
    "license": "MIT",
    "url": "https://zwave-js.github.io/zwave-js-ui/",
    "tags": [
      "Z-Wave",
      "MQTT",
      "Köprü"
    ],
    "summary": {
      "tr": "Z-Wave cihazlarını yönetmek için web arayüzlü Z-Wave JS kontrol paneli.",
      "en": "A Z-Wave JS control panel with a web interface for managing Z-Wave devices."
    },
    "description": {
      "tr": "Z-Wave JS UI; Z-Wave ağınızı dahil etme, dışlama ve yapılandırma işlemleriyle yönetir, MQTT ve WebSocket üzerinden dış sistemlere bağlanır. Home Assistant ile yerel kullanımda yaygındır.",
      "en": "Z-Wave JS UI manages your Z-Wave network with inclusion, exclusion, and configuration tools and connects to other systems over MQTT and WebSocket. It is popular for local use with Home Assistant."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name zwave-js-ui -p 8091:8091 -v zwave-config:/usr/src/app/store zwavejs/zwave-js-ui:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://zwave-js.github.io/zwave-js-ui/",
    "usage": {
      "tr": {
        "steps": [
          "Z-Wave JS UI servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "zwave-js-ui",
            "desc": "Z-Wave JS UI servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Z-Wave JS UI, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "zwave-js-ui",
            "desc": "Command used to start the Z-Wave JS UI service"
          }
        ]
      }
    }
  },
  {
    "id": "python-matter-server",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Python Matter Server",
    "license": "Apache-2.0",
    "url": "https://github.com/home-assistant-libs/python-matter-server",
    "tags": [
      "Matter",
      "Thread",
      "Home Assistant"
    ],
    "summary": {
      "tr": "Matter cihazlarını Home Assistant gibi sistemlere bağlayan WebSocket sunucusu.",
      "en": "A WebSocket server that connects Matter devices to systems such as Home Assistant."
    },
    "description": {
      "tr": "Python Matter Server; Matter ve Thread cihazlarını komisyonlayıp yönetmek için Home Assistant ekosisteminde kullanılan arka uçtur. Yerel kontrol ve şifreli iletişim sağlar.",
      "en": "Python Matter Server is the backend used in the Home Assistant ecosystem to commission and manage Matter and Thread devices. It provides local control and encrypted communication."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install python-matter-server",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/home-assistant-libs/python-matter-server",
    "usage": {
      "tr": {
        "steps": [
          "Python Matter Server aracını kurulumdan sonra uçbirimde `matter-server` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "matter-server",
            "desc": "Python Matter Server aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run Python Matter Server in a terminal with `matter-server`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "matter-server",
            "desc": "Launch Python Matter Server from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "music-assistant",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Music Assistant",
    "license": "Apache-2.0",
    "url": "https://music-assistant.io/",
    "tags": [
      "Müzik",
      "Çoklu oda",
      "Akış"
    ],
    "summary": {
      "tr": "Ses kaynaklarını ve hoparlörleri tek arayüzde birleştiren müzik yöneticisi.",
      "en": "A music manager that brings audio sources and speakers together in one interface."
    },
    "description": {
      "tr": "Music Assistant; Spotify, YouTube Music, yerel kütüphaneler ve internet radyolarını destekleyip farklı hoparlörlere senkron yayın yapabilir. Home Assistant ile akıllı ev komutlarından kontrol edilebilir.",
      "en": "Music Assistant supports Spotify, YouTube Music, local libraries, and internet radio and can stream in sync to different speakers. It can be controlled from smart-home commands through Home Assistant."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name music-assistant -p 8095:8095 -v music-assistant:/data ghcr.io/music-assistant/server:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://music-assistant.io/",
    "usage": {
      "tr": {
        "steps": [
          "Music Assistant servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "music-assistant",
            "desc": "Music Assistant servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Music Assistant, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "music-assistant",
            "desc": "Command used to start the Music Assistant service"
          }
        ]
      }
    }
  },
  {
    "id": "esphome",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "ESPHome",
    "license": "GPL-3.0",
    "url": "https://esphome.io/",
    "tags": [
      "ESP32",
      "ESP8266",
      "YAML"
    ],
    "summary": {
      "tr": "ESP32 ve ESP8266 kartlarını YAML ile programlamanızı sağlayan IoT çerçevesi.",
      "en": "An IoT framework that lets you program ESP32 and ESP8266 boards with YAML."
    },
    "description": {
      "tr": "ESPHome; sensör, röle ve LED kartlarını sade YAML dosyalarıyla yapılandırıp derleyip kablosuz yüklemenizi sağlar. Doğrudan Home Assistant entegrasyonu ve yerel çalışma sunar.",
      "en": "ESPHome lets you configure, compile, and wirelessly flash sensor, relay, and LED boards with simple YAML files. It integrates directly with Home Assistant and runs locally."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install esphome",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://esphome.io/",
    "usage": {
      "tr": {
        "steps": [
          "ESPHome aracını kurulumdan sonra uçbirimde `esphome` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "esphome",
            "desc": "ESPHome aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run ESPHome in a terminal with `esphome`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "esphome",
            "desc": "Launch ESPHome from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "tasmota",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "Tasmota",
    "license": "GPL-3.0",
    "url": "https://tasmota.github.io/docs/",
    "tags": [
      "ESP8266",
      "Röle",
      "MQTT"
    ],
    "summary": {
      "tr": "Ucuz akıllı priz ve röleleri buluttan kurtaran alternatif aygıt yazılımı.",
      "en": "Alternative device firmware that frees cheap smart plugs and relays from the cloud."
    },
    "description": {
      "tr": "Tasmota; ESP82xx ve daha yeni çiplerde çalışan, MQTT, HTTP ve web arayüzü üzerinden yerel kontrol sunan bir yazılımdır. Birçok akıllı priz ve anahtarı özgürleştirmek için kullanılır.",
      "en": "Tasmota runs on ESP82xx and newer chips and offers local control over MQTT, HTTP, and a web interface. It is widely used to free smart plugs and switches from vendor clouds."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/arendst/Tasmota.git",
        "hint": "source"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://tasmota.github.io/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Tasmota aracını kurulumdan sonra uçbirimde `pio` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "Tasmota aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run Tasmota in a terminal with `pio`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "Launch Tasmota from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "espurna",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "ESPurna",
    "license": "GPL-3.0",
    "url": "https://github.com/xoseperez/espurna",
    "tags": [
      "ESP8266",
      "Röle",
      "PlatformIO"
    ],
    "summary": {
      "tr": "ESP8266 tabanlı akıllı anahtarlar için olgun açık kaynak aygıt yazılımı.",
      "en": "A mature open-source firmware for ESP8266-based smart switches."
    },
    "description": {
      "tr": "ESPurna; röle, sensör ve LED kontrolü, yerel web arayüzü ve MQTT desteği sunar. Tasmota'nın yanında güçlü bir alternatif olarak küçük akıllı ev projelerinde kullanılır.",
      "en": "ESPurna offers relay, sensor, and LED control, a local web interface, and MQTT support. It is a strong alternative to Tasmota for small smart-home projects."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/xoseperez/espurna.git",
        "hint": "source"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/xoseperez/espurna",
    "usage": {
      "tr": {
        "steps": [
          "ESPurna aracını kurulumdan sonra uçbirimde `pio` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "ESPurna aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run ESPurna in a terminal with `pio`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "Launch ESPurna from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "wled",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "WLED",
    "license": "EUPL-1.2",
    "url": "https://kno.wled.ge/",
    "tags": [
      "LED",
      "ESP32",
      "Işık"
    ],
    "summary": {
      "tr": "Adreslenebilir LED şeritleri için ESP32 ve ESP8266 yazılımı.",
      "en": "Firmware for ESP32 and ESP8266 boards that drives addressable LED strips."
    },
    "description": {
      "tr": "WLED; ışık efektleri, zamanlayıcılar, sesle tepki ve Home Assistant entegrasyonuyla LED şeritlerinizi yönetmenizi sağlar. Mobil uygulaması ve web arayüzü vardır.",
      "en": "WLED manages LED strips with effects, schedules, sound reactivity, and Home Assistant integration. It includes a mobile app and a web interface."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/wled/WLED.git",
        "hint": "source"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://kno.wled.ge/",
    "usage": {
      "tr": {
        "steps": [
          "WLED aracını kurulumdan sonra uçbirimde `pio` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "WLED aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run WLED in a terminal with `pio`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "Launch WLED from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "openmqttgateway",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "OpenMQTTGateway",
    "license": "GPL-3.0",
    "url": "https://docs.openmqttgateway.com/",
    "tags": [
      "MQTT",
      "Sensör",
      "Köprü"
    ],
    "summary": {
      "tr": "ESP kartlarını BLE, RF ve IR sensörleri için MQTT geçidine dönüştüren yazılım.",
      "en": "Firmware that turns ESP boards into an MQTT gateway for BLE, RF, and IR sensors."
    },
    "description": {
      "tr": "OpenMQTTGateway; Bluetooth düşük enerji, 433 MHz ve kızılötesi cihazları MQTT'ye bağlar. Home Assistant ve benzeri sistemlerle yerel sensör verisi toplamak için kullanılır.",
      "en": "OpenMQTTGateway bridges Bluetooth Low Energy, 433 MHz, and infrared devices to MQTT. It is used to collect local sensor data with Home Assistant and similar systems."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/1technophile/OpenMQTTGateway.git",
        "hint": "source"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.openmqttgateway.com/",
    "usage": {
      "tr": {
        "steps": [
          "OpenMQTTGateway aracını kurulumdan sonra uçbirimde `pio` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "OpenMQTTGateway aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run OpenMQTTGateway in a terminal with `pio`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "Launch OpenMQTTGateway from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "rtl-433",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "rtl_433",
    "license": "GPL-2.0",
    "url": "https://github.com/merbanan/rtl_433",
    "tags": [
      "Radyo",
      "Sensör",
      "RTL-SDR"
    ],
    "summary": {
      "tr": "RTL-SDR ile 433 MHz ve benzeri sensör sinyallerini çözen komut satırı aracı.",
      "en": "A command-line tool that decodes 433 MHz and similar sensor signals with an RTL-SDR."
    },
    "description": {
      "tr": "rtl_433; hava durumu istasyonları, kapı sensörleri ve uzaktan kumandaların radyo sinyallerini dinleyip JSON veya MQTT olarak yayınlar. Ucuz sensörleri yerel sisteme katmak için pratiktir.",
      "en": "rtl_433 listens to radio signals from weather stations, door sensors, and remotes and publishes them as JSON or MQTT. It is a practical way to bring inexpensive sensors into a local system."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rtl-433",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/merbanan/rtl_433",
    "usage": {
      "tr": {
        "steps": [
          "rtl_433 aracını kurulumdan sonra uçbirimde `rtl_433` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "rtl_433",
            "desc": "rtl_433 aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run rtl_433 in a terminal with `rtl_433`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "rtl_433",
            "desc": "Launch rtl_433 from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "weewx",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "WeeWX",
    "license": "GPL-3.0",
    "url": "https://weewx.com/",
    "tags": [
      "Hava durumu",
      "İstasyon",
      "Grafik"
    ],
    "summary": {
      "tr": "Kişisel hava durumu istasyonlarının verilerini kaydeden ve grafikleyen yazılım.",
      "en": "Software that logs and charts data from personal weather stations."
    },
    "description": {
      "tr": "WeeWX; birçok hava istasyonu modelini destekler, ölçümleri veritabanına kaydeder ve web grafikleri üretir. Bahçenizdeki istasyonu kendi sunucunuzda arşivlemek için idealdir.",
      "en": "WeeWX supports many weather station models, stores measurements in a database, and generates web graphs. It is ideal for archiving your garden station on your own server."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install weewx",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://weewx.com/",
    "usage": {
      "tr": {
        "steps": [
          "WeeWX aracını kurulumdan sonra uçbirimde `weewxd` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "weewxd",
            "desc": "WeeWX aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run WeeWX in a terminal with `weewxd`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "weewxd",
            "desc": "Launch WeeWX from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "emoncms",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "Emoncms",
    "license": "GPL-3.0",
    "url": "https://emoncms.org/",
    "tags": [
      "Enerji",
      "İzleme",
      "Sensör"
    ],
    "summary": {
      "tr": "Enerji tüketimi ve sensör verilerini toplayıp görselleştiren açık kaynak platform.",
      "en": "An open-source platform for collecting and visualising energy and sensor data."
    },
    "description": {
      "tr": "Emoncms; elektrik, su ve çevre sensörlerinden gelen verileri kaydeder, panolarla gösterir ve uzaktan kontrol kuralları yazmanızı sağlar. EmonPi gibi açık donanımlarla birlikte yaygındır.",
      "en": "Emoncms logs data from electricity, water, and environmental sensors, displays dashboards, and lets you write control rules. It is popular with open hardware such as EmonPi."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/emoncms/emoncms.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://emoncms.org/",
    "usage": {
      "tr": {
        "steps": [
          "Emoncms servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "php",
            "desc": "Emoncms servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Emoncms, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "php",
            "desc": "Command used to start the Emoncms service"
          }
        ]
      }
    }
  },
  {
    "id": "platformio",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "PlatformIO",
    "license": "Apache-2.0",
    "url": "https://platformio.org/",
    "tags": [
      "Gömülü",
      "Derleme",
      "IoT"
    ],
    "summary": {
      "tr": "Gömülü sistem geliştirme için çok platformlu derleme ve kütüphane yöneticisi.",
      "en": "A cross-platform build and library manager for embedded development."
    },
    "description": {
      "tr": "PlatformIO; ESP32, STM32, Arduino ve diğer birçok kart için kod derlemeyi, yüklemeyi ve kütüphane yönetimini tek araçta toplar. Visual Studio Code eklentisiyle de kullanılabilir.",
      "en": "PlatformIO brings compilation, upload, and library management for ESP32, STM32, Arduino, and many other boards into one tool. It is also available as a Visual Studio Code extension."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install platformio",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://platformio.org/",
    "usage": {
      "tr": {
        "steps": [
          "PlatformIO aracını kurulumdan sonra uçbirimde `pio` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "PlatformIO aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run PlatformIO in a terminal with `pio`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "pio",
            "desc": "Launch PlatformIO from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "theengs-gateway",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "Theengs Gateway",
    "license": "GPL-3.0",
    "url": "https://github.com/theengs/gateway",
    "tags": [
      "BLE",
      "MQTT",
      "Sensör"
    ],
    "summary": {
      "tr": "BLE sensörlerini çözümleyip MQTT'ye yönlendiren hafif geçit.",
      "en": "A lightweight gateway that decodes BLE sensors and publishes them to MQTT."
    },
    "description": {
      "tr": "Theengs Gateway; Xiaomi, Govee ve benzeri Bluetooth sensörlerin reklam paketlerini tanır ve okunabilir MQTT mesajlarına çevirir. Raspberry Pi veya mini PC üzerinde düşük kaynakla çalışır.",
      "en": "Theengs Gateway recognises advertisement packets from Xiaomi, Govee, and similar Bluetooth sensors and turns them into readable MQTT messages. It runs with low overhead on a Raspberry Pi or mini PC."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install theengsgateway",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/theengs/gateway",
    "usage": {
      "tr": {
        "steps": [
          "Theengs Gateway aracını kurulumdan sonra uçbirimde `theengs-gateway` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "theengs-gateway",
            "desc": "Theengs Gateway aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run Theengs Gateway in a terminal with `theengs-gateway`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "theengs-gateway",
            "desc": "Launch Theengs Gateway from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "frigate",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Frigate",
    "license": "MIT",
    "url": "https://frigate.video/",
    "tags": [
      "Kamera",
      "Yapay zekâ",
      "NVR"
    ],
    "summary": {
      "tr": "Yerel yapay zekâ ile kamera görüntülerini analiz eden açık kaynak NVR.",
      "en": "An open-source NVR that analyses camera footage with local AI."
    },
    "description": {
      "tr": "Frigate; RTSP kameralardan gelen görüntüleri kaydeder ve nesne algılama modellerini yerelde çalıştırarak insan, araç ve hayvan hareketlerini ayırt eder. Home Assistant ile derin entegrasyonu vardır.",
      "en": "Frigate records RTSP camera streams and runs object detection models locally to tell people, vehicles, and animals apart. It integrates deeply with Home Assistant."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name frigate --restart=unless-stopped --stop-timeout=30 -v /path/to/config:/config -v /media:/media ghcr.io/blakeblackshear/frigate:stable",
        "hint": "docker",
        "note": {
          "tr": "/path/to/config klasöründe kamera ayarlarını içeren bir config.yml hazırlayın.",
          "en": "Prepare a config.yml with your camera settings in the /path/to/config folder."
        }
      }
    ],
    "type": "Web",
    "docsUrl": "https://frigate.video/",
    "usage": {
      "tr": {
        "steps": [
          "Frigate servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "frigate",
            "desc": "Frigate servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Frigate, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "frigate",
            "desc": "Command used to start the Frigate service"
          }
        ]
      }
    }
  },
  {
    "id": "zoneminder",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "ZoneMinder",
    "license": "GPL-2.0",
    "url": "https://zoneminder.com/",
    "tags": [
      "Kamera",
      "NVR",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Uzun süredir geliştirilen, klasik açık kaynak kamera güvenlik sistemi.",
      "en": "A long-running, classic open-source camera security system."
    },
    "description": {
      "tr": "ZoneMinder; IP ve analog kameraları kaydeder, hareket algılama bölgeleri tanımlar ve olay tabanlı uyarılar üretir. Kurumsal ölçekte kamera izleme için olgun bir seçenektir.",
      "en": "ZoneMinder records IP and analog cameras, defines motion detection zones, and generates event-based alerts. It is a mature option for large-scale camera monitoring."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install zoneminder",
        "hint": "apt"
      }
    ],
    "type": "Web",
    "docsUrl": "https://zoneminder.com/",
    "usage": {
      "tr": {
        "steps": [
          "ZoneMinder servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "zoneminder",
            "desc": "ZoneMinder servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing ZoneMinder, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "zoneminder",
            "desc": "Command used to start the ZoneMinder service"
          }
        ]
      }
    }
  },
  {
    "id": "motion",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Motion",
    "license": "GPL-2.0",
    "url": "https://motion-project.github.io/",
    "tags": [
      "Kamera",
      "Hareket",
      "Hafif"
    ],
    "summary": {
      "tr": "Hareket algılama ve kamera kaydı için hafif komut satırı sunucusu.",
      "en": "A lightweight command-line server for motion detection and camera recording."
    },
    "description": {
      "tr": "Motion; bağlı kameraları izler, görüntüdeki hareketi algılar ve olay anında video veya fotoğraf kaydeder. Düşük kaynaklı cihazlarda basit güvenlik kurulumları için uygundur.",
      "en": "Motion watches connected cameras, detects movement in the frame, and records video or snapshots when events occur. It suits simple security setups on low-resource devices."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install motion",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://motion-project.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Motion aracını kurulumdan sonra uçbirimde `motion` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "motion",
            "desc": "Motion aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run Motion in a terminal with `motion`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "motion",
            "desc": "Launch Motion from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "moonfire-nvr",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Moonfire NVR",
    "license": "GPL-3.0",
    "url": "https://github.com/scottlamb/moonfire-nvr",
    "tags": [
      "Kamera",
      "NVR",
      "Rust"
    ],
    "summary": {
      "tr": "Düşük kaynak tüketimiyle kesintisiz kamera kaydı yapan Rust tabanlı NVR.",
      "en": "A Rust-based NVR that records cameras continuously with minimal overhead."
    },
    "description": {
      "tr": "Moonfire NVR; RTSP kameralardan gelen yayınları saatlik dosyalara kaydeder, web arayüzünden kayıtları arar ve zaman çizelgesi sunar. Sade ama güvenilir bir kayıt çözümü arayanlar içindir.",
      "en": "Moonfire NVR records RTSP camera streams into hourly files and provides a web interface with search and a timeline. It is for those wanting a minimal but reliable recording solution."
    },
    "install": [
      {
        "label": "Cargo",
        "cmd": "cargo install moonfire-nvr",
        "hint": "cargo"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/scottlamb/moonfire-nvr",
    "usage": {
      "tr": {
        "steps": [
          "Moonfire NVR aracını kurulumdan sonra uçbirimde `moonfire-nvr` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "moonfire-nvr",
            "desc": "Moonfire NVR aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run Moonfire NVR in a terminal with `moonfire-nvr`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "moonfire-nvr",
            "desc": "Launch Moonfire NVR from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "motioneye",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "motionEye",
    "license": "GPL-3.0",
    "url": "https://github.com/motioneye-project/motioneye",
    "tags": [
      "Kamera",
      "Web arayüzü",
      "Hareket"
    ],
    "summary": {
      "tr": "Motion için tarayıcıdan yönetilen kamera izleme arayüzü.",
      "en": "A browser-based camera monitoring interface for Motion."
    },
    "description": {
      "tr": "motionEye; Motion sunucusunu web arayüzünden yapılandırmanızı, kameraları canlı izlemenizi ve hareket algılama ayarlarını yönetmenizi sağlar. Basit kurulumlar için pratik bir panodur.",
      "en": "motionEye lets you configure the Motion server from a web interface, watch cameras live, and manage motion detection settings. It is a practical dashboard for simple setups."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install motioneye",
        "hint": "pip"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/motioneye-project/motioneye",
    "usage": {
      "tr": {
        "steps": [
          "motionEye servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "motioneye",
            "desc": "motionEye servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing motionEye, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "motioneye",
            "desc": "Command used to start the motionEye service"
          }
        ]
      }
    }
  },
  {
    "id": "viseron",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Viseron",
    "license": "MIT",
    "url": "https://github.com/roflcoopter/viseron",
    "tags": [
      "Kamera",
      "Nesne algılama",
      "NVR"
    ],
    "summary": {
      "tr": "Nesne algılama destekli, Docker ile çalışan açık kaynak NVR.",
      "en": "A Docker-based open-source NVR with object detection support."
    },
    "description": {
      "tr": "Viseron; kamera akışlarını kaydeder ve TensorFlow, OpenCV gibi algılayıcılarla nesne tespiti yapar. Yerel depolama, zaman çizelgesi ve bildirim entegrasyonları sunar.",
      "en": "Viseron records camera streams and runs object detection with detectors such as TensorFlow and OpenCV. It provides local storage, a timeline, and notification integrations."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name viseron -p 8888:8888 -v /path/to/config:/config -v /path/to/media:/media roflcoopter/viseron:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/roflcoopter/viseron",
    "usage": {
      "tr": {
        "steps": [
          "Viseron servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "viseron",
            "desc": "Viseron servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Viseron, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "viseron",
            "desc": "Command used to start the Viseron service"
          }
        ]
      }
    }
  },
  {
    "id": "go2rtc",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "go2rtc",
    "license": "Apache-2.0",
    "url": "https://github.com/AlexxIT/go2rtc",
    "tags": [
      "Kamera",
      "Yayın",
      "Dönüştürme"
    ],
    "summary": {
      "tr": "Kamera akışlarını birleştirip WebRTC ve RTSP'ye dönüştüren hafif akış sunucusu.",
      "en": "A lightweight stream server that combines camera feeds and serves them over WebRTC and RTSP."
    },
    "description": {
      "tr": "go2rtc; RTSP, RTMP ve Home Assistant kameralarını düşük gecikmeli WebRTC akışına dönüştürür. Frigate ve Home Assistant gibi sistemlerde canlı kamera izleme için tercih edilir.",
      "en": "go2rtc converts RTSP, RTMP, and Home Assistant camera feeds into low-latency WebRTC streams. It is a common choice for live camera viewing with Frigate and Home Assistant."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/AlexxIT/go2rtc.git",
        "hint": "source"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/AlexxIT/go2rtc",
    "usage": {
      "tr": {
        "steps": [
          "go2rtc aracını kurulumdan sonra uçbirimde `go2rtc` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "go2rtc",
            "desc": "go2rtc aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run go2rtc in a terminal with `go2rtc`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "go2rtc",
            "desc": "Launch go2rtc from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "scrypted",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Scrypted",
    "license": "Apache-2.0",
    "url": "https://www.scrypted.app/",
    "tags": [
      "Kamera",
      "HomeKit",
      "Köprü"
    ],
    "summary": {
      "tr": "Kameraları Apple Home, Google Home ve Alexa'ya bağlayan köprü platformu.",
      "en": "A bridge platform that connects cameras to Apple Home, Google Home, and Alexa."
    },
    "description": {
      "tr": "Scrypted; kamera akışlarını HomeKit Secure Video dahil olmak üzere büyük platformlara uyumlu hale getirir. Eklentilerle hareket ve nesne algılama gibi yetenekler eklenebilir.",
      "en": "Scrypted makes camera streams compatible with major platforms, including HomeKit Secure Video. Plugins add capabilities such as motion and object detection."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name scrypted -p 10443:10443 koush/scrypted",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.scrypted.app/",
    "usage": {
      "tr": {
        "steps": [
          "Scrypted servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "scrypted",
            "desc": "Scrypted servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Scrypted, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "scrypted",
            "desc": "Command used to start the Scrypted service"
          }
        ]
      }
    }
  },
  {
    "id": "kerberos-io",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Kerberos.io",
    "license": "GPL-3.0",
    "url": "https://kerberos.io/",
    "tags": [
      "Kamera",
      "Güvenlik",
      "Docker"
    ],
    "summary": {
      "tr": "Modüler yapıda çalışan açık kaynak video gözetim platformu.",
      "en": "An open-source video surveillance platform with a modular architecture."
    },
    "description": {
      "tr": "Kerberos.io; kameraları kaydeder, hareket algılar ve olayları seçili servislere bildirir. Agent ve hub mimarisiyle küçük kurulumlardan çok kameralı sistemlere uzanır.",
      "en": "Kerberos.io records cameras, detects motion, and reports events to chosen services. Its agent and hub architecture scales from small setups to multi-camera systems."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/kerberos-io/agent.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://kerberos.io/",
    "usage": {
      "tr": {
        "steps": [
          "Kerberos.io servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "docker",
            "desc": "Kerberos.io servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Kerberos.io, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "docker",
            "desc": "Command used to start the Kerberos.io service"
          }
        ]
      }
    }
  },
  {
    "id": "rhasspy",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Rhasspy",
    "license": "MIT",
    "url": "https://rhasspy.readthedocs.io/",
    "tags": [
      "Ses",
      "Asistan",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Çevrimdışı çalışan, sesle kontrol için açık kaynak akıllı asistan araç seti.",
      "en": "An open-source voice assistant toolkit that works offline."
    },
    "description": {
      "tr": "Rhasspy; konuşma tanıma, niyet çözümleme ve metin-konuşma bileşenlerini yerelde birleştirir. Home Assistant ile kullanılarak bulut gerektirmeyen sesli komutlar oluşturur.",
      "en": "Rhasspy combines speech recognition, intent handling, and text-to-speech locally. It works with Home Assistant to create voice commands that do not need the cloud."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 12101:12101 -v rhasspy:/profiles rhasspy/rhasspy",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://rhasspy.readthedocs.io/",
    "usage": {
      "tr": {
        "steps": [
          "Rhasspy servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "rhasspy",
            "desc": "Rhasspy servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Rhasspy, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "rhasspy",
            "desc": "Command used to start the Rhasspy service"
          }
        ]
      }
    }
  },
  {
    "id": "openvoiceos",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "OpenVoiceOS",
    "license": "Apache-2.0",
    "url": "https://openvoiceos.org/",
    "tags": [
      "Ses",
      "Asistan",
      "Linux"
    ],
    "summary": {
      "tr": "Mycroft'tan doğan, topluluk odaklı açık kaynak sesli asistan platformu.",
      "en": "A community-driven open-source voice assistant platform that grew out of Mycroft."
    },
    "description": {
      "tr": "OpenVoiceOS; yerel konuşma tanıma, beceriler ve ekranlı cihaz desteğiyle kişisel bir sesli asistan kurmanızı sağlar. Gizlilik odaklı ve tamamen özelleştirilebilirdir.",
      "en": "OpenVoiceOS lets you build a personal voice assistant with local speech recognition, skills, and support for screen devices. It is privacy-focused and fully customisable."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install ovos-core",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://openvoiceos.org/",
    "usage": {
      "tr": {
        "steps": [
          "OpenVoiceOS aracını kurulumdan sonra uçbirimde `ovos-core` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "ovos-core",
            "desc": "OpenVoiceOS aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run OpenVoiceOS in a terminal with `ovos-core`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "ovos-core",
            "desc": "Launch OpenVoiceOS from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "mycroft",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Mycroft",
    "license": "Apache-2.0",
    "url": "https://mycroft.ai/",
    "tags": [
      "Ses",
      "Asistan",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Açık kaynak ilkeleriyle geliştirilen, sesle kontrol odaklı kişisel asistan.",
      "en": "A personal voice assistant built around open-source principles."
    },
    "description": {
      "tr": "Mycroft; sesle etkileşim, beceriler ve yerel çalıştırma seçenekleriyle ev içi asistan deneyimi sunar. Topluluk becerileri ve Home Assistant bağlantılarıyla genişletilebilir.",
      "en": "Mycroft offers a voice-driven home assistant experience with skills and local execution options. It can be extended with community skills and Home Assistant integrations."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install mycroft-core",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://mycroft.ai/",
    "usage": {
      "tr": {
        "steps": [
          "Mycroft aracını kurulumdan sonra uçbirimde `mycroft-cli-client` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "mycroft-cli-client",
            "desc": "Mycroft aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run Mycroft in a terminal with `mycroft-cli-client`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "mycroft-cli-client",
            "desc": "Launch Mycroft from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "traccar",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "Traccar",
    "license": "Apache-2.0",
    "url": "https://www.traccar.org/",
    "tags": [
      "GPS takip",
      "Filo",
      "Sunucu"
    ],
    "summary": {
      "tr": "GPS izleyicileri ve telefonları takip etmek için açık kaynak sunucu.",
      "en": "An open-source server for tracking GPS devices and phones."
    },
    "description": {
      "tr": "Traccar; yüzlerce GPS protokolünü destekleyen bir konum izleme sunucusudur. Web arayüzü, rotalar, raporlar ve coğrafi çitler sunar.",
      "en": "Traccar is a location tracking server supporting hundreds of GPS protocols. It offers a web interface, routes, reports and geofences."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name traccar -p 8082:8082 -p 5055:5055 traccar/traccar:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.traccar.org/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutuyla sunucuyu başlatın.",
          "Tarayıcıdan http://localhost:8082 adresini açıp ilk yönetici hesabını oluşturun."
        ],
        "tips": [
          {
            "cmd": "docker logs traccar",
            "desc": "Sunucu günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the server with the Docker command.",
          "Open http://localhost:8082 in a browser and create the first administrator account."
        ],
        "tips": [
          {
            "cmd": "docker logs traccar",
            "desc": "Show server logs"
          }
        ]
      }
    }
  },
  {
    "id": "mediamtx",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "MediaMTX",
    "license": "MIT",
    "url": "https://github.com/bluenviron/mediamtx",
    "tags": [
      "RTSP",
      "Kamera",
      "Yayın"
    ],
    "summary": {
      "tr": "RTSP, RTMP, HLS ve WebRTC yayınlarını alıp dağıtan hafif medya sunucusu.",
      "en": "A lightweight media server that ingests and distributes RTSP, RTMP, HLS and WebRTC streams."
    },
    "description": {
      "tr": "MediaMTX (eski adıyla rtsp-simple-server), IP kameraların ve kodlayıcıların yayınlarını farklı protokollere köprüler. Düşük kaynak kullanımıyla gözetim ve canlı yayın için uygundur.",
      "en": "MediaMTX (formerly rtsp-simple-server) bridges IP camera and encoder streams across protocols. It is suited to surveillance and live streaming with low resource usage."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name mediamtx -p 8554:8554 -p 1935:1935 -p 8888:8888 -p 8889:8889 bluenviron/mediamtx:latest",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/bluenviron/mediamtx",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutuyla RTSP, RTMP, HLS ve WebRTC portlarını açarak sunucuyu başlatın.",
          "Kamera veya kodlayıcıyı rtsp://localhost:8554/akis gibi bir adrese yönlendirin."
        ],
        "tips": [
          {
            "cmd": "docker logs mediamtx",
            "desc": "Sunucu günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the server with the Docker command exposing the RTSP, RTMP, HLS and WebRTC ports.",
          "Point your camera or encoder at an address such as rtsp://localhost:8554/stream."
        ],
        "tips": [
          {
            "cmd": "docker logs mediamtx",
            "desc": "Show server logs"
          }
        ]
      }
    }
  },
  {
    "id": "owntracks-recorder",
    "categoryId": "smarthome",
    "subcategoryId": "hubs",
    "name": "OwnTracks Recorder",
    "license": "GPL-2.0-or-later",
    "url": "https://github.com/owntracks/recorder",
    "tags": [
      "Konum",
      "MQTT",
      "Takip"
    ],
    "summary": {
      "tr": "OwnTracks istemcilerinden gelen konum verilerini kaydeden ve sunan arşivleyici.",
      "en": "An archiver that stores and serves location data received from OwnTracks clients."
    },
    "description": {
      "tr": "OwnTracks Recorder, MQTT veya HTTP üzerinden gelen konum noktalarını saklar ve web API'siyle geçmiş rotaları sunar. Kendi sunucunuzda konum geçmişi tutmanızı sağlar.",
      "en": "OwnTracks Recorder stores location points received over MQTT or HTTP and serves historical tracks through a web API. It lets you keep location history on your own server."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name recorder -p 8083:8083 -v recorder_data:/store owntracks/recorder",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/owntracks/recorder",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutuyla arşivleyiciyi başlatın.",
          "OwnTracks istemcilerini sunucu adresinize ve 8083 portuna yönlendirin."
        ],
        "tips": [
          {
            "cmd": "docker logs recorder",
            "desc": "Arşivleyici günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the recorder with the Docker command.",
          "Configure OwnTracks clients to use your server address and port 8083."
        ],
        "tips": [
          {
            "cmd": "docker logs recorder",
            "desc": "Show recorder logs"
          }
        ]
      }
    }
  },
  {
    "id": "room-assistant",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "room-assistant",
    "license": "MIT",
    "url": "https://www.room-assistant.io/",
    "tags": [
      "Varlık algılama",
      "Bluetooth",
      "Oda"
    ],
    "summary": {
      "tr": "Bluetooth ve sensör verileriyle hangi cihazın hangi odada olduğunu algılayan yardımcı.",
      "en": "A helper that detects which device is in which room using Bluetooth and sensor data."
    },
    "description": {
      "tr": "room-assistant; Bluetooth beacon, BLE ve diğer sensörleri izleyerek oda bazlı varlık algılama sağlar. Home Assistant ve MQTT gibi sistemlerle entegre olur.",
      "en": "room-assistant monitors Bluetooth beacons, BLE and other sensors to provide room-level presence detection. It integrates with systems such as Home Assistant and MQTT."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name room-assistant --network host -v /path/to/config:/config mkerix/room-assistant",
        "hint": "docker"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.room-assistant.io/guide/",
    "usage": {
      "tr": {
        "steps": [
          "`/path/to/config` klasörüne `configuration.yml` dosyanızı yerleştirin.",
          "Docker komutunu çalıştırarak host ağı üzerinden algılamayı başlatın."
        ],
        "tips": [
          {
            "cmd": "docker logs room-assistant",
            "desc": "Algılama günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Place your `configuration.yml` file in the `/path/to/config` folder.",
          "Run the Docker command to start detection on the host network."
        ],
        "tips": [
          {
            "cmd": "docker logs room-assistant",
            "desc": "Show detection logs"
          }
        ]
      }
    }
  },
  {
    "id": "esptool",
    "categoryId": "smarthome",
    "subcategoryId": "firmware",
    "name": "esptool",
    "license": "GPL-2.0-or-later",
    "url": "https://github.com/espressif/esptool",
    "tags": [
      "ESP32",
      "ESP8266",
      "Firmware"
    ],
    "summary": {
      "tr": "Espressif ESP8266 ve ESP32 çiplerine firmware yazmak için resmî komut satırı aracı.",
      "en": "The official command-line tool for flashing firmware to Espressif ESP8266 and ESP32 chips."
    },
    "description": {
      "tr": "esptool; ESP çiplerini okumak, silmek ve firmware yazmak için kullanılan resmî araçtır. Tasmota, ESPHome ve WLED gibi projelerin kurulumunda yaygın kullanılır.",
      "en": "esptool is the official tool for reading, erasing and flashing ESP chips. It is widely used when installing projects such as Tasmota, ESPHome and WLED."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install esptool",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.espressif.com/projects/esptool/en/latest/",
    "usage": {
      "tr": {
        "steps": [
          "Kartı USB ile bağlayın ve seri port adını belirleyin.",
          "`esptool.py read_mac` komutuyla bağlantıyı doğrulayın."
        ],
        "tips": [
          {
            "cmd": "esptool.py --help",
            "desc": "Komutları ve seçenekleri listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Connect the board over USB and identify its serial port.",
          "Verify communication with `esptool.py read_mac`."
        ],
        "tips": [
          {
            "cmd": "esptool.py --help",
            "desc": "List commands and options"
          }
        ]
      }
    }
  },
  {
    "id": "snapcast",
    "categoryId": "smarthome",
    "subcategoryId": "security",
    "name": "Snapcast",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/badaix/snapcast",
    "tags": [
      "Çok odalı ses",
      "Ses senkronu",
      "Sunucu"
    ],
    "summary": {
      "tr": "Birden fazla cihaza senkronize ses yayını yapan çok odalı ses sistemi.",
      "en": "A multi-room audio system that streams synchronised sound to multiple devices."
    },
    "description": {
      "tr": "Snapcast bir sunucu ve istemcilerden oluşur; ağdaki tüm oynatıcılara aynı anda senkronize ses gönderir. Ev içi çok odalı müzik kurulumları için kullanılır.",
      "en": "Snapcast consists of a server and clients that deliver synchronised audio to every player on the network at once. It is used for multi-room home audio setups."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install snapserver snapclient",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/badaix/snapcast/blob/master/doc/player_setup.md",
    "usage": {
      "tr": {
        "steps": [
          "Sunucu makinede `snapserver` komutunu çalıştırın.",
          "Diğer cihazlarda `snapclient -h sunucu-adresi` komutuyla sunucuya bağlanın."
        ],
        "tips": [
          {
            "cmd": "snapclient -l",
            "desc": "Yerel ses cihazlarını listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `snapserver` on the server machine.",
          "Connect other devices with `snapclient -h server-address`."
        ],
        "tips": [
          {
            "cmd": "snapclient -l",
            "desc": "List local audio devices"
          }
        ]
      }
    }
  }
]);
