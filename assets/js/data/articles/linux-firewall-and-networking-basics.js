window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "linux-firewall-and-networking-basics",
    "category": "network-server",
    "order": 23,
    "icon": "shield-check",
    "tone": "teal",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 43,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "Linux'ta Güvenlik Duvarı ve Ağ Temelleri: nftables, UFW, firewalld ve Ağ Tanılama",
      "en": "Linux Firewall and Networking Basics: nftables, UFW, firewalld and Network Diagnostics"
    },
    "summary": {
      "tr": "Paketlerin ağda nasıl ilerlediğinden nftables, UFW ve firewalld ile güvenli kural yazımına, IP/alt ağ/port mantığından NAT, Docker uyarılarına ve SSH kilidini önleyen uygulamalı bir güvenlik duvarı kurulumuna kadar eksiksiz bir Linux ağ ve güvenlik rehberi.",
      "en": "A complete Linux networking and security guide: how packets move, how to write safe rules with nftables, UFW and firewalld, IP/subnet/port fundamentals, NAT, Docker caveats, and a practical firewall setup that prevents SSH lockouts."
    },
    "highlights": {
      "tr": [
        "TCP/IP, port, yönlendirme ve DNS kavramlarını ip, ss, dig ve tcpdump ile okuma",
        "nftables tablo/zincir/kural yapısı; UFW ve firewalld karşılıkları",
        "SSH kilidini önleyen varsayılan reddet profili, NAT ve Docker güvenlik duvarı uyarıları",
        "Günlükleme, sorun giderme ve uygulama öncesi/sonrası kontrol listesi"
      ],
      "en": [
        "Reading TCP/IP, ports, routing and DNS with ip, ss, dig and tcpdump",
        "nftables tables, chains and rules; UFW and firewalld equivalents",
        "A default-deny profile that avoids SSH lockouts, plus NAT and Docker firewall caveats",
        "Logging, troubleshooting, and a pre/post-change checklist"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Güvenlik Duvarı",
        "Ağ",
        "nftables",
        "UFW",
        "firewalld",
        "Güvenlik"
      ],
      "en": [
        "Linux",
        "Firewall",
        "Networking",
        "nftables",
        "UFW",
        "firewalld",
        "Security"
      ]
    },
    "sections": [
      {
        "id": "why-networking",
        "icon": "network",
        "title": {
          "tr": "Güvenlik duvarından önce ağı anlamak",
          "en": "Understand the network before touching the firewall"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir güvenlik duvarı sihirli bir kalkan değil, hangi trafiğin geçeceğine karar veren bir kural motorudur. Bu kararları doğru verebilmek için paketin hangi arayüze geldiğini, hedef adresin ve portun ne olduğunu, bağlantının hangi aşamada olduğunu okuyabilmeniz gerekir. Yanlış yazılmış bir kural ya hizmetinizi erişilemez yapar ya da farkında olmadığınız bir portu tüm internete açar.",
              "en": "A firewall is not a magic shield; it is a rule engine that decides which traffic may pass. Making those decisions correctly requires reading which interface a packet arrived on, its destination address and port, and the connection state. A poorly written rule either makes your service unreachable or exposes a port you did not know was listening."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Kavram",
                "Ne işe yarar",
                "Bu rehberdeki karşılığı"
              ],
              "en": [
                "Concept",
                "What it does",
                "Where you use it here"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Arayüz",
                  "Bilgisayarın ağ kapısı: eth0, enp3s0, wlan0, wg0",
                  "Kuralı hangi girişe uygulayacağınızı seçersiniz"
                ],
                [
                  "IP adresi ve alt ağ",
                  "Cihazı ve aynı ağdaki komşularını tanımlar (ör. 192.168.1.0/24)",
                  "Kaynak/hedef eşleştirmesi ve yönlendirme"
                ],
                [
                  "Port ve protokol",
                  "Aynı makinedeki hizmeti seçer: TCP 443, UDP 51820 gibi",
                  "Servis izinleri ve NAT yönlendirmesi"
                ],
                [
                  "Yönlendirme (routing)",
                  "Paketin hangi arayüzden çıkacağına karar verir",
                  "Gateway, VPS ve VPN senaryoları"
                ],
                [
                  "DNS",
                  "Alan adını IP adresine çevirir; erişim sorunlarının sık kaynağıdır",
                  "Ağ arızalarını ayırmak için ilk test"
                ]
              ],
              "en": [
                [
                  "Interface",
                  "A network gate on the machine: eth0, enp3s0, wlan0, wg0",
                  "Choose which ingress a rule applies to"
                ],
                [
                  "IP address and subnet",
                  "Identifies a host and its local neighbours (e.g. 192.168.1.0/24)",
                  "Source/destination matching and routing"
                ],
                [
                  "Port and protocol",
                  "Selects a service on the host: TCP 443, UDP 51820, etc.",
                  "Service allowances and NAT forwarding"
                ],
                [
                  "Routing",
                  "Decides which interface a packet leaves through",
                  "Gateways, VPS and VPN scenarios"
                ],
                [
                  "DNS",
                  "Resolves names to IP addresses; a frequent cause of access failures",
                  "First check when isolating outages"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Önce gözlem, sonra kural",
              "en": "Observe first, then write rules"
            },
            "text": {
              "tr": "Herhangi bir kuralı değiştirmeden önce `ip -br address`, `ip route` ve `sudo ss -tulpn` çıktılarını kaydedin. Böylece hangi arayüzün ve hangi dinleyen portların gerçekten açık olduğunu bilir, değişikliğin etkisini karşılaştırabilirsiniz.",
              "en": "Before changing any rule, save the output of `ip -br address`, `ip route` and `sudo ss -tulpn`. You will then know which interfaces and listening ports actually exist and can compare the effect of your change."
            }
          }
        ]
      },
      {
        "id": "packet-flow",
        "icon": "layers",
        "title": {
          "tr": "Paket yolculuğu, katmanlar ve netfilter kancaları",
          "en": "Packet flow, layers and netfilter hooks"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Linux çekirdeğindeki netfilter çerçevesi, paketi birden fazla kancada (hook) yakalayabilir: gelen paket yönlendirilmeden önce `prerouting`, yerel makineye gidiyorsa `input`, başka bir ağa aktarılacaksa `forward`, yerel uygulamadan çıkıyorsa `output` ve arayüzden çıkmadan önce `postrouting`. nftables, iptables ve onların ön yüzleri UFW ile firewalld bu kancalara kural yerleştirir.",
              "en": "The netfilter framework inside the Linux kernel can intercept packets at several hooks: `prerouting` before a routing decision, `input` for the local machine, `forward` for traffic passing through, `output` for locally generated packets, and `postrouting` just before a packet leaves an interface. nftables, iptables, and their front-ends UFW and firewalld install rules at these hooks."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Katman / kanca",
                "Tipik örnek",
                "Güvenlik açısından önemi"
              ],
              "en": [
                "Layer / hook",
                "Typical example",
                "Security relevance"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Uygulama",
                  "HTTPS, SSH, DNS istemcisi",
                  "Zayıf servis yapılandırması kuralı aşabilir"
                ],
                [
                  "Taşıma",
                  "TCP el sıkışması, UDP datagramı",
                  "Port ve bağlantı durumu burada okunur"
                ],
                [
                  "Ağ",
                  "IPv4/IPv6 adresleri ve yönlendirme",
                  "Gerçek kaynak/hedef adresine dikkat"
                ],
                [
                  "Kanca: input",
                  "Sunucuya gelen SSH isteği",
                  "Yerel hizmetlere erişimi kısıtlar"
                ],
                [
                  "Kanca: forward",
                  "VPN istemcisinden internete trafik",
                  "Yönlendirme ve NAT güvenliği"
                ],
                [
                  "Kanca: postrouting",
                  "Çıkış arayüzünde kaynak adresi değiştirme",
                  "Masquerade/SNAT burada yapılır"
                ]
              ],
              "en": [
                [
                  "Application",
                  "HTTPS, SSH, a DNS client",
                  "A misconfigured service can bypass your intent"
                ],
                [
                  "Transport",
                  "TCP handshake, UDP datagram",
                  "Ports and connection state are evaluated here"
                ],
                [
                  "Network",
                  "IPv4/IPv6 addresses and routing",
                  "Check the real source/destination address"
                ],
                [
                  "Hook: input",
                  "An SSH request to the server",
                  "Restricts access to local services"
                ],
                [
                  "Hook: forward",
                  "Traffic from a VPN client to the internet",
                  "Routing and NAT security"
                ],
                [
                  "Hook: postrouting",
                  "Rewriting the source address on egress",
                  "Masquerade/SNAT happens here"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Durum bilinçli (stateful) bir güvenlik duvarı yalnızca ilk pakete bakar; `established,related` olarak işaretlenmiş yanıt paketleri ayrı kural gerektirmez. Bu yüzden giden bağlantıların dönüşünü engellememek için `ct state established,related accept` kuralı neredeyse her profilde bulunur. `invalid` paketleri ise sessizce düşürmek gürültüyü ve olası tarama girişimlerini azaltır.",
              "en": "A stateful firewall evaluates only the first packet of a flow; replies marked `established,related` need no separate rule. That is why almost every profile includes `ct state established,related accept`. Dropping `invalid` packets quietly reduces noise and likely scanning attempts."
            }
          }
        ]
      },
      {
        "id": "addressing-ports",
        "icon": "globe",
        "title": {
          "tr": "IP, alt ağ, port ve temel tanılama komutları",
          "en": "IP, subnet, ports and essential diagnostic commands"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "`192.168.1.10/24` ifadesindeki `/24`, ilk 24 bitin ağ adresini, kalan 8 bitin cihaz adresini belirttiğini söyler. `10.0.0.0/8`, `172.16.0.0/12` ve `192.168.0.0/16` özel ağlardır; bu adresler internette doğrudan yönlendirilmez. `127.0.0.1/8` yalnızca yerel makinedir; `::1` ise IPv6'daki karşılığıdır. Varsayılan ağ geçidi (gateway) yerel ağın dışına çıkış kapısıdır.",
              "en": "In `192.168.1.10/24`, `/24` says the first 24 bits identify the network and the remaining 8 bits identify the host. `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16` are private ranges that are not routed directly on the internet. `127.0.0.1/8` is the local host and `::1` is its IPv6 equivalent. The default gateway is the exit point from the local network."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Ağ bilgisini okuma",
              "en": "Reading network state"
            },
            "text": "# Show interfaces, addresses (brief) and the routing table\nip -br address\nip route\nip -6 route\n\n# Show every listening TCP/UDP socket and the owning process\nsudo ss -tulpn\n\n# Resolve a name, check the DNS configuration and test the path\ndig example.com +short\nresolvectl status\ncurl -I --max-time 10 https://example.com\nsudo traceroute -T -p 443 example.com",
            "note": {
              "tr": "Komutları önce masum bir hedefte çalıştırın; `ss -tulpn` yalnızca dinleyen bağlantıları gösterir, tüm trafiği değil.",
              "en": "Run these against a harmless target first; `ss -tulpn` shows only listening sockets, not all traffic."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Önce kontrol edin",
                "Olası neden"
              ],
              "en": [
                "Symptom",
                "Check first",
                "Likely cause"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Alan adı açılmıyor",
                  "`dig` ve `resolvectl status`",
                  "DNS sunucusu, arama alanı veya güvenlik duvarında UDP/TCP 53 engeli"
                ],
                [
                  "IP adresi açılmıyor",
                  "`ip route`, `ping` ve `curl -v`",
                  "Yanlış gateway, rota eksikliği veya uzak servis kapalı"
                ],
                [
                  "Yerel servis erişilemiyor",
                  "`ss -tulpn` ile servisin dinlediği adres",
                  "Servis yalnızca 127.0.0.1'e bağlı veya güvenlik duvarı kapalı"
                ],
                [
                  "Bazı siteler yavaş/kesik",
                  "MTU ve DNS; `mtr` çıktısı",
                  "PMTU sorunu, IPv6 yolu veya aşırı katı ICMP engeli"
                ]
              ],
              "en": [
                [
                  "Hostname fails",
                  "`dig` and `resolvectl status`",
                  "DNS server, search domain, or UDP/TCP 53 blocked by a firewall"
                ],
                [
                  "IP address fails",
                  "`ip route`, `ping` and `curl -v`",
                  "Wrong gateway, missing route, or remote service down"
                ],
                [
                  "Local service unreachable",
                  "`ss -tulpn` for the listen address",
                  "Service bound only to 127.0.0.1 or blocked by the firewall"
                ],
                [
                  "Some sites slow/stalled",
                  "MTU and DNS; `mtr` output",
                  "PMTU issue, broken IPv6 path, or overly strict ICMP blocking"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Açık port, açık davetiyedir",
              "en": "An open port is an invitation"
            },
            "text": {
              "tr": "Güvenlik duvarı yalnızca erişimi sınırlar; yamalanmamış servisi güvenli hale getirmez. Dinlemeye ihtiyaç duymadığınız servisleri kapatın, kalanları da yalnızca gereken arayüz ve kaynak ağdan erişilebilir yapın.",
              "en": "A firewall only limits reachability; it does not make an unpatched service secure. Stop services you do not need, and restrict what remains to the required interface and source network."
            }
          }
        ]
      },
      {
        "id": "firewall-engines",
        "icon": "shield-check",
        "title": {
          "tr": "nftables, iptables, UFW ve firewalld: hangisi ne yapar?",
          "en": "nftables, iptables, UFW and firewalld: which one does what?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Modern Linux çekirdeği paket süzgeci olarak nftables'ı kullanır. iptables komutları geriye dönük uyumluluk için çoğu dağıtımda hâlâ bulunur ve genellikle nftables üzerinden çalışır. UFW (Uncomplicated Firewall) iptables/nftables üzerine basit bir komut satırı; firewalld ise bölge (zone) ve servis kavramlarıyla dinamik kural yönetimi sunar. Aynı makinede iki farklı ön yüzü aynı anda yönetmek kural çatışmalarına yol açabilir.",
              "en": "Modern Linux kernels use nftables as the packet-filtering engine. iptables commands still exist on most distributions for compatibility and usually operate through nftables. UFW (Uncomplicated Firewall) is a simple command-line front-end over iptables/nftables, while firewalld offers dynamic rule management with zones and services. Managing two front-ends on the same host at once can create conflicting rules."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Araç",
                "En uygun olduğu durum",
                "Öne çıkan özellik"
              ],
              "en": [
                "Tool",
                "Best for",
                "Key feature"
              ]
            },
            "rows": {
              "tr": [
                [
                  "nftables",
                  "Ayrıntılı kural, NAT, set, sayaç ve günlükleme",
                  "Tek çekirdek motoru; atomik kural yükleme"
                ],
                [
                  "iptables",
                  "Eski belge ve betiklerle uyumluluk",
                  "Çok yaygın ama kademeli olarak yerini nftables'a bırakıyor"
                ],
                [
                  "UFW",
                  "Ubuntu/Debian masaüstü ve basit sunucular",
                  "Kısa komutlar, uygulama profilleri, limit kuralı"
                ],
                [
                  "firewalld",
                  "Fedora/RHEL ailesi ve dinamik bölge senaryoları",
                  "Zone, service, rich rule ve runtime/permanent ayrımı"
                ]
              ],
              "en": [
                [
                  "nftables",
                  "Granular rules, NAT, sets, counters and logging",
                  "Single kernel engine; atomic ruleset loads"
                ],
                [
                  "iptables",
                  "Compatibility with legacy docs and scripts",
                  "Widely known, but gradually superseded by nftables"
                ],
                [
                  "UFW",
                  "Ubuntu/Debian desktops and simple servers",
                  "Short commands, application profiles, rate limiting"
                ],
                [
                  "firewalld",
                  "Fedora/RHEL family and dynamic zone scenarios",
                  "Zones, services, rich rules, runtime/permanent split"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Kural önce test edilir, sonra kalıcı yapılır",
              "en": "Test rules first, persist them later"
            },
            "text": {
              "tr": "Uzak bir sunucuda SSH oturumu açıkken güvenlik duvarını etkinleştirmek sizi dışarıda bırakabilir. Değişiklikten önce ikinci bir SSH oturumu ve gerekirse sağlayıcınızın web konsolunu açık tutun. `ufw enable`, `firewall-cmd --reload` veya `nft -f` sonrası erişimi hemen doğrulayın.",
              "en": "Enabling a firewall while connected over SSH to a remote server can lock you out. Keep a second SSH session open and know how to reach your provider's web console. After `ufw enable`, `firewall-cmd --reload` or `nft -f`, verify access immediately."
            }
          }
        ]
      },
      {
        "id": "nftables-basics",
        "icon": "terminal",
        "title": {
          "tr": "nftables ile okunabilir ve güvenli kural yazımı",
          "en": "Writing readable, safe nftables rules"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir nftables yapılandırması tablolar (table), zincirler (chain) ve kurallardan oluşur. Tablo bir aileye (`inet`, `ip`, `ip6`) aittir; `inet` hem IPv4 hem IPv6 için tek yerde kural yazmayı sağlar. Zincir bir kancaya ve önceliğe bağlanır, politikası `accept` veya `drop` olur. Kurallar yukarıdan aşağıya değerlendirilir; bu yüzden `accept` kuralları en spesifik olandan başlar.",
              "en": "An nftables ruleset consists of tables, chains and rules. A table belongs to a family (`inet`, `ip`, `ip6`); `inet` lets one ruleset cover both IPv4 and IPv6. A chain is attached to a hook and priority with an `accept` or `drop` policy. Rules are evaluated top to bottom, so specific `accept` rules come first."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Yapı",
                "Görev",
                "Örnek"
              ],
              "en": [
                "Object",
                "Role",
                "Example"
              ]
            },
            "rows": {
              "tr": [
                [
                  "table",
                  "Kuralları mantıksal olarak gruplar",
                  "`table inet filter`"
                ],
                [
                  "chain",
                  "Kanca, öncelik ve politika tanımlar",
                  "`chain input { type filter hook input priority filter; policy drop; }`"
                ],
                [
                  "rule",
                  "Eşleşme + eylem (accept/drop/log/counter)",
                  "`tcp dport 443 accept`"
                ],
                [
                  "set",
                  "Adres/port listelerini verimli tutar",
                  "`set allowed_ports { type inet_service; elements = { 22, 443 }; }`"
                ],
                [
                  "handle",
                  "Tek kuralı numarasıyla silmek/değiştirmek için",
                  "`nft -a list ruleset`"
                ]
              ],
              "en": [
                [
                  "table",
                  "Groups rules logically",
                  "`table inet filter`"
                ],
                [
                  "chain",
                  "Defines hook, priority and policy",
                  "`chain input { type filter hook input priority filter; policy drop; }`"
                ],
                [
                  "rule",
                  "Match + action (accept/drop/log/counter)",
                  "`tcp dport 443 accept`"
                ],
                [
                  "set",
                  "Stores address/port lists efficiently",
                  "`set allowed_ports { type inet_service; elements = { 22, 443 }; }`"
                ],
                [
                  "handle",
                  "Delete/modify one rule by number",
                  "`nft -a list ruleset`"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Minimal durum bilinçli nftables dosyası",
              "en": "Minimal stateful nftables file"
            },
            "text": "#!/usr/sbin/nft -f\n# /etc/nftables.conf - default-deny host firewall example\n\nflush ruleset\n\ntable inet filter {\n  chain input {\n    type filter hook input priority filter; policy drop;\n\n    # Replies to connections initiated by this host\n    ct state established,related accept\n    ct state invalid drop\n    iif \"lo\" accept\n\n    # ICMP/ICMPv6 are useful for diagnostics and path MTU discovery\n    ip protocol icmp accept\n    ip6 nexthdr icmpv6 accept\n\n    # Rate-limited SSH and public HTTPS\n    tcp dport 22 limit rate 10/minute burst 5 packets accept\n    tcp dport 443 accept\n\n    # Count and log what is dropped (enable rate limiting if logs get noisy)\n    counter log prefix \"nft-input-drop: \" level info drop\n  }\n\n  chain forward {\n    type filter hook forward priority filter; policy drop;\n  }\n\n  chain output {\n    type filter hook output priority filter; policy accept;\n  }\n}",
            "note": {
              "tr": "Bu dosyayı doğrudan uygulamadan önce `sudo nft -c -f /etc/nftables.conf` ile sözdizimini kontrol edin. Uzak sunucuda değişikliği uygularken mevcut SSH oturumunuzu kapatmayın.",
              "en": "Check syntax with `sudo nft -c -f /etc/nftables.conf` before applying it. On a remote server, keep your current SSH session open while loading the change."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Geçici denemeler için `sudo nft list ruleset` ve `sudo nft -a list ruleset` çıktılarını inceleyin. Tek kuralı silmek için `sudo nft delete rule inet filter input handle 12` gibi bir komut kullanılabilir. Kalıcılık dağıtıma göre `nftables.service`, `/etc/nftables.conf` veya ayrı bir dosya olan `/etc/nftables.d/` yapılandırmasıyla sağlanır; servisi etkinleştirmeden önce dosyanın açılışta hatasız yüklendiğini test edin.",
              "en": "For temporary experiments inspect `sudo nft list ruleset` and `sudo nft -a list ruleset`. Delete one rule with a command such as `sudo nft delete rule inet filter input handle 12`. Persistence depends on your distribution: `nftables.service`, `/etc/nftables.conf` or an included file under `/etc/nftables.d/`. Test that the file loads cleanly before enabling the service."
            }
          }
        ]
      },
      {
        "id": "ufw",
        "icon": "lock",
        "title": {
          "tr": "UFW: Ubuntu ve Debian'da hızlı, okunabilir güvenlik duvarı",
          "en": "UFW: a fast, readable firewall on Ubuntu and Debian"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "UFW, arka planda netfilter kuralları üretir ve yeni başlayanlar için anlaşılır bir arayüz sunar. Temel mantık üç adımdan oluşur: gelen trafiği varsayılan olarak reddet, giden trafiğe izin ver ve yalnızca gereken servisleri aç. `OpenSSH` gibi uygulama profilleri port numarası ezberlemekten daha okunabilirdir; `sudo ufw app list` ile mevcut profilleri görebilirsiniz.",
              "en": "UFW generates netfilter rules underneath and offers an approachable interface. The model is three steps: deny incoming by default, allow outgoing, and open only the services you need. Application profiles such as `OpenSSH` are more readable than memorising port numbers; list them with `sudo ufw app list`."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "UFW ile temel sunucu profili",
              "en": "Basic server profile with UFW"
            },
            "text": "# Install UFW on Debian/Ubuntu if it is not present\nsudo apt update && sudo apt install -y ufw\n\n# Default policy: deny unsolicited inbound traffic, allow outbound\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\n\n# CRITICAL: allow SSH before enabling UFW\nsudo ufw allow OpenSSH\n# Alternative for SSH rate limiting (use one of the two rules):\n# sudo ufw limit OpenSSH\n\n# Open only the services this server actually provides\nsudo ufw allow 443/tcp\nsudo ufw allow 80/tcp\n\n# Turn it on and verify every rule and its order\nsudo ufw enable\nsudo ufw status verbose\nsudo ufw status numbered",
            "note": {
              "tr": "`allow OpenSSH` ve `limit OpenSSH` aynı anda eklenirse yinelenen kural oluşur; birini seçin. Kural silmek için numarayı `status numbered` çıktısından alıp `sudo ufw delete 3` yazın.",
              "en": "Adding both `allow OpenSSH` and `limit OpenSSH` creates duplicate rules; pick one. To remove a rule, take its number from `status numbered` and run `sudo ufw delete 3`."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Komut",
                "Etkisi",
                "Ne zaman kullanılır?"
              ],
              "en": [
                "Command",
                "Effect",
                "When to use it"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`sudo ufw status verbose`",
                  "Etkinlik, varsayılan politikalar ve kurallar",
                  "Her değişiklikten sonra"
                ],
                [
                  "`sudo ufw allow 443/tcp`",
                  "TCP 443'e izin verir",
                  "Web sunucusu yayına alınırken"
                ],
                [
                  "`sudo ufw limit 22/tcp`",
                  "Bağlantı denemesini sınırlar",
                  "SSH kaba kuvvet denemelerine karşı ek katman"
                ],
                [
                  "`sudo ufw delete <numara>`",
                  "Numaralı kuralı siler",
                  "Yanlışlıkla açılan portu kapatırken"
                ],
                [
                  "`sudo ufw disable`",
                  "Güvenlik duvarını kapatır",
                  "Yalnızca konsol erişimi varken"
                ],
                [
                  "`journalctl -k | grep UFW`",
                  "Çekirdek günlüğünde UFW bloklarını gösterir",
                  "Erişim sorununu ayırırken"
                ]
              ],
              "en": [
                [
                  "`sudo ufw status verbose`",
                  "State, default policies and rules",
                  "After every change"
                ],
                [
                  "`sudo ufw allow 443/tcp`",
                  "Allows TCP 443",
                  "When publishing a web server"
                ],
                [
                  "`sudo ufw limit 22/tcp`",
                  "Rate-limits connection attempts",
                  "Extra layer against SSH brute force"
                ],
                [
                  "`sudo ufw delete <number>`",
                  "Deletes the numbered rule",
                  "When closing an accidentally opened port"
                ],
                [
                  "`sudo ufw disable`",
                  "Turns the firewall off",
                  "Only when you have console access"
                ],
                [
                  "`journalctl -k | grep UFW`",
                  "Shows UFW blocks in the kernel log",
                  "When isolating connectivity issues"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Uygulama profillerini tercih edin",
              "en": "Prefer application profiles"
            },
            "text": {
              "tr": "`80`, `443` gibi portlar servis taşındığında unutulur. `sudo ufw app list` ve `sudo ufw app info 'Nginx Full'` ile profil adlarını kontrol edin; profil kullanmak kuralın amacını belgeler niteliğindedir.",
              "en": "Ports such as `80` and `443` get forgotten when services move. Inspect profile names with `sudo ufw app list` and `sudo ufw app info 'Nginx Full'`; profiles document the intent of a rule."
            }
          }
        ]
      },
      {
        "id": "firewalld",
        "icon": "server",
        "title": {
          "tr": "firewalld: bölgeler, servisler ve rich rule mantığı",
          "en": "firewalld: zones, services and rich rules"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "firewalld ağ arayüzlerini bölgelere ayırır. Varsayılan bölge genellikle `public`'tir ve yalnızca açıkça izin verilen servislere izin verir. Kurallar varsayılan olarak çalışma zamanına (runtime) uygulanır; kalıcı olması için `--permanent` kullanıp `--reload` ile yeniden yüklemek gerekir. Fedora, RHEL, Rocky Linux, AlmaLinux ve openSUSE'de bu yaklaşım standarttır.",
              "en": "firewalld assigns network interfaces to zones. The default zone is usually `public`, which permits only explicitly allowed services. Rules apply to runtime by default; to persist them, add `--permanent` and reload with `--reload`. This model is standard on Fedora, RHEL, Rocky Linux, AlmaLinux and openSUSE."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "firewalld ile servis ve rich rule",
              "en": "Services and a rich rule with firewalld"
            },
            "text": "# Inspect the current state and default zone\nsudo firewall-cmd --state\nsudo firewall-cmd --get-default-zone\nsudo firewall-cmd --list-all\n\n# Permanently allow SSH and HTTPS, then reload the configuration\nsudo firewall-cmd --permanent --add-service=ssh\nsudo firewall-cmd --permanent --add-service=https\nsudo firewall-cmd --reload\n\n# Rate-limit SSH with a rich rule (10 connections per minute)\nsudo firewall-cmd --permanent --add-rich-rule='rule service name=\"ssh\" limit value=\"10/m\" accept'\nsudo firewall-cmd --reload\nsudo firewall-cmd --list-all",
            "note": {
              "tr": "`--permanent` olmadan eklenen kurallar yeniden başlatmada kaybolur. Panik modu `sudo firewall-cmd --panic-on` tüm ağ trafiğini keser; uzaktan bağlıyken kullanmayın.",
              "en": "Rules added without `--permanent` disappear on reboot. Panic mode (`sudo firewall-cmd --panic-on`) drops all networking; do not use it while connected remotely."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bölge ataması yaparken hangi arayüzün hangi güven seviyesine girdiğini kontrol edin: `sudo firewall-cmd --get-active-zones`. Sunucu üzerinde yalnızca internetten gelen arayüz `public` bölgesinde kalmalı, güvenilir iç ağ arayüzü gerekirse daha sınırlı bir bölgeye atanmalıdır. Yönetim erişimini bir VPN veya yönetim VLAN'ı üzerinden alıyorsanız SSH'ı yalnızca o kaynak alt ağa açmak daha güvenlidir.",
              "en": "When assigning zones, check which interface belongs to which trust level: `sudo firewall-cmd --get-active-zones`. On a server, only the internet-facing interface should remain in `public`; a trusted internal interface can be placed in a more restricted zone if appropriate. If administrative access comes through a VPN or management VLAN, restrict SSH to that source subnet."
            }
          }
        ]
      },
      {
        "id": "nat-forwarding",
        "icon": "git-branch",
        "title": {
          "tr": "NAT, yönlendirme ve port yönlendirme: paket nereye gider?",
          "en": "NAT, forwarding and port forwarding: where does the packet go?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir Linux makinesi router ya da VPN sunucusu olarak kullanıldığında paketler `forward` zincirinden geçer. Kaynak adresini çıkış arayüzünün adresiyle değiştirmeye masquerade (SNAT) denir; dışarıdan gelen bir bağlantıyı içerideki sunucuya yönlendirmeye DNAT/port forwarding denir. Her ikisi de yalnızca `net.ipv4.ip_forward=1` etkinleştirildiğinde çalışır.",
              "en": "When a Linux machine acts as a router or VPN server, packets traverse the `forward` chain. Rewriting the source address to the egress interface address is masquerade (SNAT); redirecting an inbound connection to an internal host is DNAT/port forwarding. Both require `net.ipv4.ip_forward=1`."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Tür",
                "Yön",
                "Tipik kullanım"
              ],
              "en": [
                "Type",
                "Direction",
                "Typical use"
              ]
            },
            "rows": {
              "tr": [
                [
                  "SNAT / masquerade",
                  "Çıkış (postrouting)",
                  "İç ağdaki cihazların tek genel IP üzerinden internete çıkması"
                ],
                [
                  "DNAT / port forwarding",
                  "Giriş (prerouting)",
                  "Dış portu iç sunucudaki bir porta yönlendirme"
                ],
                [
                  "Forward policy",
                  "Giriş/çıkış arası",
                  "Yönlendirilen trafiğin ayrıca filtrelenmesi"
                ]
              ],
              "en": [
                [
                  "SNAT / masquerade",
                  "Egress (postrouting)",
                  "Letting LAN devices share one public IP to reach the internet"
                ],
                [
                  "DNAT / port forwarding",
                  "Ingress (prerouting)",
                  "Mapping an external port to an internal server port"
                ],
                [
                  "Forward policy",
                  "Between interfaces",
                  "Filtering forwarded traffic separately"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "nftables ile NAT ve yönlendirme",
              "en": "NAT and forwarding with nftables"
            },
            "text": "# Persist IPv4 forwarding\necho 'net.ipv4.ip_forward=1' | sudo tee /etc/sysctl.d/99-routing.conf\nsudo sysctl --system\n\n# Example: WAN interface eth0, LAN subnet 192.168.10.0/24\n# Add this table to /etc/nftables.conf and reload with: sudo nft -f /etc/nftables.conf\ntable ip nat {\n  chain postrouting {\n    type nat hook postrouting priority srcnat; policy accept;\n    oifname \"eth0\" ip saddr 192.168.10.0/24 masquerade\n  }\n\n  chain prerouting {\n    type nat hook prerouting priority dstnat; policy accept;\n    # Forward external HTTPS to an internal web server\n    iifname \"eth0\" tcp dport 443 dnat to 192.168.10.20:443\n  }\n}",
            "note": {
              "tr": "DNAT hedefini dışarıya açmadan önce `inet filter forward` zincirinde yalnızca gerekli kaynak/hedefe izin verin. Geniş `forward accept` politikası iç ağı tehlikeye atar.",
              "en": "Before exposing a DNAT target, allow only the required source/destination in the `inet filter forward` chain. A broad `forward accept` policy endangers the internal network."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Masquerade tek başına güvenlik sağlamaz",
              "en": "Masquerade alone is not security"
            },
            "text": {
              "tr": "NAT bir filtre değil, adres çevirimidir. Yönlendirilen trafiği `forward` zincirinde ayrıca sınırlamazsanız iç ağdaki cihazlar birbirine ve dışarıya beklediğinizden açık olabilir. Önce `forward` politikasını `drop` yapın, sonra gerekli akışları tek tek açın.",
              "en": "NAT is address translation, not filtering. If you do not also restrict traffic in the `forward` chain, internal hosts may be more exposed than expected. Set `forward` policy to `drop` first, then allow required flows one by one."
            }
          }
        ]
      },
      {
        "id": "docker-containers",
        "icon": "box",
        "title": {
          "tr": "Docker ve konteynerlerin güvenlik duvarını atlatma tuzağı",
          "en": "The Docker and container firewall bypass trap"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Docker, yayınladığı portlar için kendi NAT ve filtre kurallarını ekler ve birçok kurulumda bu kurallar UFW kurallarından önce değerlendirilir. Sonuç: `sudo ufw deny 8080/tcp` yazsanız bile `-p 8080:80` ile başlatılan bir konteyner internete açık olabilir. Podman ve rootless Docker bu davranışı farklı yönetir; ancak her ortamda yayınlanan portları ayrıca doğrulamak gerekir.",
              "en": "Docker inserts its own NAT and filter rules for published ports, and on many hosts those rules are evaluated before UFW rules. As a result, a container started with `-p 8080:80` can be reachable from the internet even after `sudo ufw deny 8080/tcp`. Podman and rootless Docker handle this differently, but you should still verify published ports in every environment."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Yayınlanan portları denetleme",
              "en": "Auditing published ports"
            },
            "text": "# See published ports on running containers\ndocker ps --format 'table {{.Names}}\t{{.Ports}}'\n\n# Bind a container to localhost only; expose it through a reverse proxy if needed\ndocker run -d --name demo -p 127.0.0.1:8080:80 nginx:stable\n\n# Inspect host sockets and Docker's firewall chains\nsudo ss -tulpn | grep -E ':(80|443|8080)\b'\nsudo nft list ruleset | grep -i docker\nsudo iptables -L DOCKER-USER -n -v",
            "note": {
              "tr": "`127.0.0.1:8080:80` yalnızca yerel makineden erişim sağlar. Dışarıya açılması gereken servisleri bilinçli olarak bir ters vekil (Caddy, Nginx) arkasına alın.",
              "en": "`127.0.0.1:8080:80` binds only on localhost. Put services that must be public behind a reverse proxy (Caddy, Nginx) deliberately."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Durum",
                "Risk",
                "Öneri"
              ],
              "en": [
                "Situation",
                "Risk",
                "Recommendation"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`-p 8080:80`",
                  "Tüm arayüzlerde yayınlanır; güvenlik duvarı kuralı atlanabilir",
                  "`127.0.0.1:8080:80` kullanıp ters vekil ile yayınlayın"
                ],
                [
                  "`network_mode: host`",
                  "Konteyner ana makine ağını kullanır",
                  "Gerekli değilse kullanmayın; gerekliyse ayrı firewall profili düşünün"
                ],
                [
                  "Rootless Docker / Podman",
                  "Kural yönetimi farklıdır; yine test gerekir",
                  "Yerel kullanıcı yetkileriyle çalıştırın ve portları denetleyin"
                ]
              ],
              "en": [
                [
                  "`-p 8080:80`",
                  "Published on all interfaces; host firewall rules may be bypassed",
                  "Use `127.0.0.1:8080:80` and publish through a reverse proxy"
                ],
                [
                  "`network_mode: host`",
                  "Container shares the host network",
                  "Avoid unless required; consider a dedicated firewall profile if needed"
                ],
                [
                  "Rootless Docker / Podman",
                  "Rule handling differs; testing is still required",
                  "Run with user privileges and audit published ports"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Konteyner yayını = güvenlik duvarı kuralı değildir",
              "en": "Publishing a container is not a firewall rule"
            },
            "text": {
              "tr": "Docker port yayınlaması güvenlik duvarından bağımsız çalışabilir. Her yeni `docker compose up` sonrasında `ss -tulpn` ve dışarıdan bir tarama ile gerçek erişilebilirliği doğrulayın.",
              "en": "Docker port publishing can operate independently of the host firewall. After every `docker compose up`, verify actual reachability with `ss -tulpn` and an external check."
            }
          }
        ]
      },
      {
        "id": "logging-monitoring",
        "icon": "activity",
        "title": {
          "tr": "Günlükleme, sayaçlar ve izleme",
          "en": "Logging, counters and monitoring"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kuralların çalıştığını kanıtlamak için engellenen paketleri görünür kılmak gerekir; ancak her paketi günlüğe yazmak disk ve CPU tüketir. nftables'da `limit rate 5/minute` ile günlük üretimini sınırlayabilir, `counter` ile kaç paketin eşleştiğini okuyabilirsiniz. UFW bloklarını `journalctl -k | grep UFW`, firewalld olaylarını `journalctl -u firewalld` üzerinden inceleyebilirsiniz.",
              "en": "To prove rules work, make dropped packets visible; however, logging every packet consumes disk and CPU. In nftables you can rate-limit logs with `limit rate 5/minute` and read match counts with `counter`. Review UFW blocks with `journalctl -k | grep UFW` and firewalld events with `journalctl -u firewalld`."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sayaç ve günlük inceleme",
              "en": "Inspecting counters and logs"
            },
            "text": "# Show rules together with packet/byte counters and handles\nsudo nft -a list ruleset\n\n# Follow kernel log lines related to dropped packets\nsudo journalctl -k -f | grep -Ei 'nft|ufw|drop'\n\n# firewalld service logs\nsudo journalctl -u firewalld --since \"1 hour ago\"\n\n# Check current conntrack table size (read-only diagnostic)\nsudo conntrack -C 2>/dev/null || cat /proc/sys/net/netfilter/nf_conntrack_count",
            "note": {
              "tr": "Günlükte kişisel veri veya iç ağ adresleri görünebilir; günlük saklama süresini ve erişimini kurum politikasına göre sınırlayın.",
              "en": "Logs may contain personal data or internal addresses; limit retention and access according to your policy."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Tekrarlanan tarama veya kaba kuvvet denemeleri için `fail2ban` ya da `crowdsec` gibi araçlar günlükleri okuyup geçici yasaklar uygulayabilir. Bunlar güvenlik duvarının yerine geçmez; yalnızca yükü azaltır. Özellikle SSH için parola girişini kapatmak, anahtar tabanlı giriş ve `PermitRootLogin no` ayarları en etkili ilk adımlardır.",
              "en": "Tools such as `fail2ban` or `crowdsec` can read logs and apply temporary bans for repeated scans or brute-force attempts. They do not replace the firewall; they reduce noise. Disabling SSH password login, requiring keys and setting `PermitRootLogin no` are still the highest-value first steps."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: kilitlenme, DNS ve kural çatışmaları",
          "en": "Troubleshooting: lockouts, DNS and rule conflicts"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "Sorun",
                "Belirti",
                "Çözüm yolu"
              ],
              "en": [
                "Problem",
                "Symptom",
                "Resolution path"
              ]
            },
            "rows": {
              "tr": [
                [
                  "SSH kilidi",
                  "Bağlantı zaman aşımına uğruyor",
                  "Sağlayıcı konsolundan oturum açıp 22/tcp kuralını ekleyin; sonra ikinci oturumla test edin"
                ],
                [
                  "DNS çalışmıyor",
                  "Ping IP'ye çalışıyor, alan adı çalışmıyor",
                  "`resolvectl status` ve `dig`; gerekiyorsa UDP/TCP 53'e yerel ağdan izin verin"
                ],
                [
                  "Kural çatışması",
                  "Kural var ama trafik geçmiyor",
                  "`nft list ruleset`, `ufw status numbered`, `firewall-cmd --list-all` çıktılarını karşılaştırın; tek yönetici kullanın"
                ],
                [
                  "Docker erişimi",
                  "UFW kapalı diyor ama port açık",
                  "`docker ps` portlarını ve `DOCKER-USER`/nftables kurallarını kontrol edin; `127.0.0.1` bağlayın"
                ],
                [
                  "IPv6 sürprizi",
                  "IPv4 kapalı, IPv6 açık",
                  "`ip -6` adreslerini ve `inet` tablosunu kontrol edin; IPv6 kurallarını ayrı ayrı doğrulayın"
                ]
              ],
              "en": [
                [
                  "SSH lockout",
                  "Connection times out",
                  "Log in from the provider console, add the 22/tcp rule, then test from a second session"
                ],
                [
                  "DNS failing",
                  "Ping to IP works, name does not",
                  "`resolvectl status` and `dig`; if required, allow UDP/TCP 53 locally"
                ],
                [
                  "Rule conflict",
                  "Rule exists but traffic fails",
                  "Compare `nft list ruleset`, `ufw status numbered`, `firewall-cmd --list-all`; use one manager at a time"
                ],
                [
                  "Docker exposure",
                  "UFW says denied but port is open",
                  "Check `docker ps` ports and `DOCKER-USER`/nftables rules; bind to `127.0.0.1`"
                ],
                [
                  "IPv6 surprise",
                  "IPv4 is blocked, IPv6 is open",
                  "Check `ip -6` addresses and the `inet` table; verify IPv6 rules explicitly"
                ]
              ]
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "İkinci bir SSH oturumu açın ve mevcut oturumu kapatmayın.",
                "en": "Open a second SSH session and keep the current one alive."
              },
              {
                "tr": "Değişiklikten önce kuralları dosyaya yedekleyin: `sudo nft list ruleset > ~/ruleset.backup` veya `sudo cp /etc/ufw/user.rules ~/ufw.backup`.",
                "en": "Back up rules before the change: `sudo nft list ruleset > ~/ruleset.backup` or `sudo cp /etc/ufw/user.rules ~/ufw.backup`."
              },
              {
                "tr": "Yeni kuralı uygulayın, ardından `ss -tulpn`, `curl` ve dışarıdan bir test ile erişimi doğrulayın.",
                "en": "Apply the new rule, then verify with `ss -tulpn`, `curl` and an external test."
              },
              {
                "tr": "Hata varsa yedekten geri dönün; sorun tekrar ediyorsa günlükleri inceleyin.",
                "en": "If something breaks, restore from backup; if the issue persists, inspect the logs."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Sunucu sağlayıcınızın kurtarma konsolunu önceden bulun",
              "en": "Know your provider's recovery console in advance"
            },
            "text": {
              "tr": "Bulut VPS'lerde VNC/web konsolu olmadan yanlış bir kural sunucuyu erişilemez bırakabilir. Üretim sunucusunda değişiklikten önce kurtarma konsolunun nerede olduğunu doğrulayın.",
              "en": "On cloud VPS instances, a wrong rule can make the server unreachable without a VNC/web console. Confirm where the recovery console is before changing rules on a production host."
            }
          }
        ]
      },
      {
        "id": "checklist",
        "icon": "list",
        "title": {
          "tr": "Uygulama öncesi ve sonrası kontrol listesi",
          "en": "Pre- and post-deployment checklist"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Dinleyen tüm portları `sudo ss -tulpn` ile listeledim ve gereksiz servisleri kapattım.",
                "en": "I listed every listening port with `sudo ss -tulpn` and stopped unnecessary services."
              },
              {
                "tr": "SSH için anahtar tabanlı girişi test ettim; ikinci bir oturum açık duruyor.",
                "en": "I tested key-based SSH access and kept a second session open."
              },
              {
                "tr": "Varsayılan politikayı önce `deny` yaptım, yalnızca gerekli portları açtım.",
                "en": "I set the default policy to `deny` first and opened only required ports."
              },
              {
                "tr": "IPv6 kurallarını ayrıca kontrol ettim (`inet` tablosu veya ayrı kurallar).",
                "en": "I checked IPv6 rules separately (`inet` table or dedicated rules)."
              },
              {
                "tr": "Docker/Podman yayınlanan portlarını ve `127.0.0.1` bağlamayı kontrol ettim.",
                "en": "I reviewed Docker/Podman published ports and localhost bindings."
              },
              {
                "tr": "Yönlendirme yapıyorsam `forward` politikası `drop` ve NAT kuralları ayrı test edildi.",
                "en": "If forwarding, I set `forward` policy to `drop` and tested NAT rules separately."
              },
              {
                "tr": "Kural dosyası sözdizimini `nft -c -f` veya dağıtım aracıyla doğruladım.",
                "en": "I validated the ruleset syntax with `nft -c -f` or the distribution tool."
              },
              {
                "tr": "Günlükleme ve sayaç minimum gürültüyle çalışıyor; saklama süresi belirli.",
                "en": "Logging and counters run with minimal noise and a defined retention period."
              },
              {
                "tr": "Değişiklikten sonra erişimi hem içeriden hem dışarıdan doğruladım.",
                "en": "After the change I verified access from inside and outside."
              },
              {
                "tr": "Yedek kural dosyasını ve geri dönüş adımını belgeledim.",
                "en": "I documented the backup ruleset and rollback step."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu rehberdeki temelleri bir sonraki adıma taşımak için ev sunucusu, VPN ve gizlilik rehberlerine göz atabilirsiniz: güvenlik duvarı kuralları VPN trafiğini ve sunucu servislerini yönetmenin ortak dilidir.",
              "en": "To take these fundamentals further, see the home server, VPN and privacy guides: firewall rules are the shared language for managing VPN traffic and server services."
            }
          },
          {
            "type": "links",
            "title": {
              "tr": "İlgili PickFOSS rehberleri",
              "en": "Related PickFOSS guides"
            },
            "items": [
              {
                "href": "article.html?id=build-your-own-vpn-server",
                "external": false,
                "label": {
                  "tr": "Kendi VPN'ini Kur",
                  "en": "Build Your Own VPN"
                },
                "text": {
                  "tr": "WireGuard sunucusu, NAT, yönlendirme ve istemci güvenliği",
                  "en": "WireGuard server, NAT, forwarding and client security"
                }
              },
              {
                "href": "article.html?id=build-your-own-home-server",
                "external": false,
                "label": {
                  "tr": "Kendi ev sunucunu kur",
                  "en": "Build your own home server"
                },
                "text": {
                  "tr": "Docker servisleri, ters vekil ve sunucu sertleştirme",
                  "en": "Docker services, reverse proxy and server hardening"
                }
              },
              {
                "href": "article.html?id=privacy-and-security-guide",
                "external": false,
                "label": {
                  "tr": "Gizlilik ve güvenlik rehberi",
                  "en": "Privacy and security guide"
                },
                "text": {
                  "tr": "Ağ izolasyonu, DNS, VPN ve cihaz güvenliği",
                  "en": "Network isolation, DNS, VPN and device security"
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
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak UFW'nin temellerini ve gerçek kullanım senaryolarını anlatır; ikinci video Türkçe olarak Linux yöneticiliğinde ufw ve firewalld güvenlik duvarlarını karşılaştırmalı gösterir.",
              "en": "Use the two videos below to follow the written steps visually. The first explains UFW fundamentals and practical usage in English; the second compares ufw and firewalld for Linux administration in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "F-ubkT1WNFk",
                "url": "https://www.youtube.com/watch?v=F-ubkT1WNFk",
                "title": {
                  "tr": "UFW Made Easy: Complete Getting Started Guide",
                  "en": "UFW Made Easy: Complete Getting Started Guide"
                },
                "source": {
                  "tr": "Learn Linux TV (İngilizce)",
                  "en": "Learn Linux TV (English)"
                },
                "description": {
                  "tr": "UFW'nin kurulumu, varsayılan politikaları, uygulama profilleri ve günlük kullanımını adım adım gösterir.",
                  "en": "Walks through installing UFW, default policies, application profiles and everyday usage step by step."
                }
              },
              {
                "id": "09iOsF7Pkv0",
                "url": "https://www.youtube.com/watch?v=09iOsF7Pkv0",
                "title": {
                  "tr": "Linux Administrator (Yöneticilik) Eğitimi - Firewall (Güvenlik Duvarı) ufw ve firewalld",
                  "en": "Linux Administrator (Yöneticilik) Eğitimi - Firewall (Güvenlik Duvarı) ufw ve firewalld"
                },
                "source": {
                  "tr": "Koddunyam (Türkçe)",
                  "en": "Koddunyam (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla ufw ve firewalld güvenlik duvarlarının temel kavramlarını ve yapılandırmasını ele alır.",
                  "en": "A Turkish walkthrough of the basic concepts and configuration of ufw and firewalld."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak Red Hat Enterprise Linux üzerinde firewalld ve nftables ile güvenlik duvarı kurmayı anlatır; ikincisi Türkçe olarak OSI, TCP/IP, TCP ve UDP kavramlarını temel ağ eğitimi formatında açıklar.",
              "en": "Two extras: the first covers implementing a firewall with firewalld and nftables on Red Hat Enterprise Linux in English; the second explains OSI, TCP/IP, TCP and UDP fundamentals in Turkish."
            },
            "items": [
              {
                "id": "YJZV79C-rNU",
                "url": "https://www.youtube.com/watch?v=YJZV79C-rNU",
                "title": {
                  "tr": "Implementing a Linux firewall with firewalld and nftables | Into the Terminal 165",
                  "en": "Implementing a Linux firewall with firewalld and nftables | Into the Terminal 165"
                },
                "source": {
                  "tr": "Red Hat Enterprise Linux (İngilizce)",
                  "en": "Red Hat Enterprise Linux (English)"
                },
                "description": {
                  "tr": "Red Hat'in resmî yayınında firewalld bölgeleri, servisler ve nftables arka ucu uygulamalı gösterilir.",
                  "en": "Red Hat's official stream demonstrates firewalld zones, services and the nftables backend hands-on."
                }
              },
              {
                "id": "LsNTlAMUBTs",
                "url": "https://www.youtube.com/watch?v=LsNTlAMUBTs",
                "title": {
                  "tr": "OSI - TCP/IP Model - TCP UDP | Temel Ağ Eğitimi | 3. Ders | linuxdersleri.net",
                  "en": "OSI - TCP/IP Model - TCP UDP | Temel Ağ Eğitimi | 3. Ders | linuxdersleri.net"
                },
                "source": {
                  "tr": "Taylan Bildik (Türkçe)",
                  "en": "Taylan Bildik (Turkish)"
                },
                "description": {
                  "tr": "Ağ katmanları, TCP/IP modeli ve taşıma protokollerini temel düzeyde anlatan Türkçe ders.",
                  "en": "A Turkish lesson explaining network layers, the TCP/IP model and transport protocols at a foundational level."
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
              "tr": "Kural yazımını ve ağ tanılamayı resmî belgelerden derinleştirmek için aşağıdaki sekiz güvenilir kaynağı kullanabilirsiniz. Sürüm ve dağıtım farkları için önce kendi sisteminizin belgelerini ve `man` sayfalarını doğrulayın.",
              "en": "Use the eight trusted sources below to deepen your ruleset and network diagnostics from official documentation. For version and distribution differences, verify your own system's docs and `man` pages first."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://wiki.archlinux.org/title/Nftables",
                "external": true,
                "label": "Arch Wiki — nftables",
                "text": {
                  "tr": "nftables tabloları, zincirleri, NAT ve örnek yapılandırmalar için kapsamlı topluluk belgesi.",
                  "en": "Comprehensive community documentation for nftables tables, chains, NAT and example configurations."
                }
              },
              {
                "href": "https://wiki.archlinux.org/title/Uncomplicated_Firewall",
                "external": true,
                "label": "Arch Wiki — Uncomplicated Firewall",
                "text": {
                  "tr": "UFW komutları, uygulama profilleri, günlükleme ve ileri düzey kurallar.",
                  "en": "UFW commands, application profiles, logging and advanced rules."
                }
              },
              {
                "href": "https://documentation.ubuntu.com/server/how-to/security/firewalls/",
                "external": true,
                "label": "Ubuntu Server — Firewalls",
                "text": {
                  "tr": "Ubuntu Server için UFW kullanımı ve güvenlik duvarı yapılandırması.",
                  "en": "UFW usage and firewall configuration for Ubuntu Server."
                }
              },
              {
                "href": "https://wiki.nftables.org/wiki-nftables/index.php/Main_Page",
                "external": true,
                "label": "nftables Wiki",
                "text": {
                  "tr": "nftables projesinin resmî wiki'si: sözdizimi, set'ler, haritalar ve örnekler.",
                  "en": "The nftables project's official wiki: syntax, sets, maps and examples."
                }
              },
              {
                "href": "https://firewalld.org/documentation/",
                "external": true,
                "label": "firewalld Documentation",
                "text": {
                  "tr": "Bölgeler, servisler, rich rule'lar ve kalıcı yapılandırma için resmî firewalld belgeleri.",
                  "en": "Official firewalld documentation for zones, services, rich rules and persistent configuration."
                }
              },
              {
                "href": "https://www.netfilter.org/documentation/",
                "external": true,
                "label": "Netfilter Documentation",
                "text": {
                  "tr": "Çekirdek paket süzgeci, conntrack ve netfilter kancaları için resmî belge dizini.",
                  "en": "Official documentation index for the kernel packet filter, conntrack and netfilter hooks."
                }
              },
              {
                "href": "https://netfilter.org/projects/nftables/manpage.html",
                "external": true,
                "label": "nftables Man Page",
                "text": {
                  "tr": "nft komutunun tüm ifadeleri ve sözdizimi için başvuru kılavuzu.",
                  "en": "Reference manual for every nft statement and syntax detail."
                }
              },
              {
                "href": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_firewalls_and_packet_filters/index",
                "external": true,
                "label": "Red Hat — Configuring firewalls and packet filters",
                "text": {
                  "tr": "Kurumsal ortamda firewalld, nftables, NAT ve güvenlik duvarı senaryoları.",
                  "en": "Enterprise scenarios for firewalld, nftables, NAT and firewall configuration."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
