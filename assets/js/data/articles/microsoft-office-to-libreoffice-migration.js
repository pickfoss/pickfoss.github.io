window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "microsoft-office-to-libreoffice-migration",
    "category": "office-public",
    "order": 22,
    "icon": "file-text",
    "tone": "amber",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 28,
    "level": {
      "tr": "Başlangıç",
      "en": "Beginner"
    },
    "title": {
      "tr": "Microsoft Office'ten LibreOffice'ye Geçiş: Biçim Uyumluluğu, Eğitim ve Kurulum Planı",
      "en": "Migrating from Microsoft Office to LibreOffice: Format Compatibility, Training and Rollout Plan"
    },
    "summary": {
      "tr": "Word, Excel ve PowerPoint alışkanlıklarınızı LibreOffice Writer, Calc ve Impress'e taşımak için uygulamalı bir geçiş rehberi: dosya biçimleri, yazı tipleri, formüller, makrolar, toplu dönüştürme betikleri, ekip eğitimi ve kurumsal geçiş planı.",
      "en": "A practical migration guide for moving Word, Excel and PowerPoint habits to LibreOffice Writer, Calc and Impress: file formats, fonts, formulas, macros, batch conversion scripts, team training and an organisational rollout plan."
    },
    "highlights": {
      "tr": [
        "Office uygulamalarının LibreOffice karşılıkları ve dürüst sınırlar",
        "ODF/OOXML biçimleri, yazı tipi eşlemesi ve toplu dönüştürme betikleri",
        "Calc formülleri, VBA makroları ve Impress sunumlarında dikkat edilecekler",
        "Pilot ekip, şablon standardı ve 4 haftalık kurumsal geçiş planı"
      ],
      "en": [
        "LibreOffice equivalents for Office apps and an honest look at the limits",
        "ODF/OOXML formats, font mapping and batch conversion scripts",
        "Things to watch in Calc formulas, VBA macros and Impress presentations",
        "Pilot team, template standard and a four-week organisational rollout plan"
      ]
    },
    "tags": {
      "tr": [
        "LibreOffice",
        "Microsoft Office",
        "Ofis",
        "ODF",
        "Geçiş",
        "Açık Kaynak"
      ],
      "en": [
        "LibreOffice",
        "Microsoft Office",
        "Office",
        "ODF",
        "Migration",
        "Open Source"
      ]
    },
    "sections": [
      {
        "id": "why-switch",
        "icon": "circle-help",
        "title": {
          "tr": "Neden LibreOffice ve neleri beklemelisiniz?",
          "en": "Why LibreOffice, and what should you expect?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "LibreOffice, The Document Foundation tarafından geliştirilen özgür ve açık kaynaklı bir ofis paketidir; Writer (kelime işlemci), Calc (hesap tablosu), Impress (sunum), Draw (çizim), Base (veritabanı) ve Math (formül) bileşenlerini içerir. Windows, Linux ve macOS'ta çalışır, temel kullanımda ücretsizdir ve belgeleri sizin makinenizde işler. Microsoft 365 aboneliğine göre maliyet, lisans bağımsızlığı ve çevrimdışı çalışma en güçlü yanlarıdır.",
              "en": "LibreOffice is a free and open-source office suite developed by The Document Foundation; it includes Writer (word processing), Calc (spreadsheets), Impress (presentations), Draw (drawing), Base (databases) and Math (formulas). It runs on Windows, Linux and macOS, is free for core use, and works on documents on your own machine. Its strongest advantages over a Microsoft 365 subscription are cost, licence independence and offline use."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Dürüst olmak gerekirse birebir kopya değildir. Karmaşık Excel çalışma kitapları, Power Query, bazı gelişmiş Office 365 işlevleri, VBA makroları, özel yazı tipleri ve hassas sayfa düzeni olan Word belgeleri sorun çıkarabilir. Bu rehber bu farkları görmezden gelmek yerine test edilebilir bir geçiş yolu sunar.",
              "en": "To be honest, it is not a one-to-one clone. Complex Excel workbooks, Power Query, some advanced Microsoft 365 features, VBA macros, custom fonts and Word documents with delicate page layouts can cause problems. Rather than ignoring those differences, this guide provides a testable migration path."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Microsoft Office",
                "LibreOffice karşılığı",
                "Geçiş notu"
              ],
              "en": [
                "Microsoft Office",
                "LibreOffice equivalent",
                "Migration note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Word",
                  "Writer",
                  "Temel belgeler, stiller, izlenen değişiklikler ve PDF dışa aktarma iyi çalışır; karmaşık şablonları test edin"
                ],
                [
                  "Excel",
                  "Calc",
                  "Çoğu formül ve grafik desteklenir; Power Query, bazı dinamik diziler ve gelişmiş özellikler sınırlıdır"
                ],
                [
                  "PowerPoint",
                  "Impress",
                  "Sunumlar açılır ve düzenlenir; animasyon, yazı tipi ve master slaytlarda görsel kayma olabilir"
                ],
                [
                  "Visio / Publisher",
                  "Draw",
                  "Çizim ve basit masaüstü yayıncılığı için temel araç; karmaşık şablonlar taşınmaz"
                ],
                [
                  "Access",
                  "Base",
                  "Veritabanı formları ve sorguları için başlangıç; karmaşık Access uygulamaları yeniden tasarlanmalıdır"
                ],
                [
                  "Outlook",
                  "Thunderbird / Nextcloud",
                  "E-posta için Thunderbird; ortak takvim ve kişiler için Nextcloud gibi çözümler gerekir"
                ]
              ],
              "en": [
                [
                  "Word",
                  "Writer",
                  "Basic documents, styles, tracked changes and PDF export work well; test complex templates"
                ],
                [
                  "Excel",
                  "Calc",
                  "Most formulas and charts are supported; Power Query, some dynamic arrays and advanced features are limited"
                ],
                [
                  "PowerPoint",
                  "Impress",
                  "Presentations open and edit; animations, fonts and slide masters may shift visually"
                ],
                [
                  "Visio / Publisher",
                  "Draw",
                  "Basic drawing and desktop publishing; complex templates do not transfer directly"
                ],
                [
                  "Access",
                  "Base",
                  "A starting point for database forms and queries; complex Access apps need redesign"
                ],
                [
                  "Outlook",
                  "Thunderbird / Nextcloud",
                  "Thunderbird for email; shared calendars and contacts require something like Nextcloud"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Hangi kullanıcı için uygun?",
              "en": "Who is it suitable for?"
            },
            "text": {
              "tr": "Günlük yazışma, rapor, tablo, form doldurma ve sunum hazırlayan kullanıcıların büyük bölümü LibreOffice'e kolayca alışır. Günde saatlerce özel Excel modelleri veya karmaşık makrolarla çalışan ekipler için ise önce pilot test ve gerekirse karma iş akışı gerekir.",
              "en": "Most people who write letters, reports, tables, forms and presentations adapt to LibreOffice easily. Teams that spend hours in custom Excel models or complex macros need a pilot test first and possibly a hybrid workflow."
            }
          }
        ]
      },
      {
        "id": "before-migrate",
        "icon": "list",
        "title": {
          "tr": "Geçişten önce envanter ve risk analizi",
          "en": "Inventory and risk assessment before the migration"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Geçişin en yaygın hatası, tüm dosyaları topluca dönüştürmeye çalışmaktır. Önce hangi dosya türlerinin, şablonların, makroların ve eklentilerin gerçekten kullanıldığını çıkarın. Az sayıda ama kritik dosya, binlerce sıradan belgeden daha önemlidir.",
              "en": "The most common migration mistake is trying to convert every file at once. First identify which file types, templates, macros and add-ins are actually used. A small number of critical files matters more than thousands of ordinary documents."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Sık kullanılan .docx, .xlsx, .pptx dosyalarını ve şablonlarını listeledim.",
                "en": "I listed frequently used .docx, .xlsx, .pptx files and templates."
              },
              {
                "tr": "Makro içeren dosyalar ve bunların kimler için kritik olduğu belirlendi.",
                "en": "Files containing macros and who depends on them are identified."
              },
              {
                "tr": "Özel yazı tipleri, kurumsal şablonlar ve köprü/mektup birleştirme iş akışları not edildi.",
                "en": "Custom fonts, corporate templates and mail-merge workflows are noted."
              },
              {
                "tr": "Dış paylaşım yapılan tarafların hangi biçimi beklediği biliniyor (özellikle .docx/.xlsx/.pptx zorunluluğu).",
                "en": "I know which format external parties expect (especially mandatory .docx/.xlsx/.pptx)."
              },
              {
                "tr": "Pilot için 10–20 kullanıcı ve 30–50 gerçek belge seçildi.",
                "en": "A pilot group of 10–20 users and 30–50 real documents is selected."
              },
              {
                "tr": "Geri dönüş planı ve dosya yedekleri hazır.",
                "en": "A rollback plan and file backups are ready."
              }
            ]
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Risk alanı",
                "Neden önemli?",
                "İlk aksiyon"
              ],
              "en": [
                "Risk area",
                "Why it matters",
                "First action"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Karmaşık Excel",
                  "Formül, pivot, dış veri bağlantısı ve makrolar farklı davranabilir",
                  "Kritik çalışma kitaplarını Calc'ta açıp hücre hücre karşılaştırın"
                ],
                [
                  "VBA makroları",
                  "LibreOffice Basic ile tam uyumlu değildir",
                  "Makroları envanterleyin; kritik olanları yeniden yazın veya test edin"
                ],
                [
                  "Yazı tipleri",
                  "Calibri/Arial yoksa satır sonları ve sayfa düzeni kayar",
                  "Carlito, Caladea ve Liberation yazı tiplerini kurun"
                ],
                [
                  "Dış paylaşım",
                  "Karşı taraf yalnızca Microsoft biçimi açabiliyor olabilir",
                  "Varsayılan biçimi ODF yapın; dış gönderimde gerektiğinde OOXML seçin"
                ]
              ],
              "en": [
                [
                  "Complex Excel",
                  "Formulas, pivots, external data links and macros may behave differently",
                  "Open critical workbooks in Calc and compare cell by cell"
                ],
                [
                  "VBA macros",
                  "Not fully compatible with LibreOffice Basic",
                  "Inventory macros; rewrite or test the critical ones"
                ],
                [
                  "Fonts",
                  "Without Calibri/Arial, line breaks and page layout shift",
                  "Install Carlito, Caladea and Liberation fonts"
                ],
                [
                  "External sharing",
                  "The recipient may only open Microsoft formats",
                  "Default to ODF; choose OOXML for outbound files when required"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Toplu dönüştürme geri alınamaz",
              "en": "Bulk conversion is not easily reversible"
            },
            "text": {
              "tr": "Orijinal dosyaların üzerine yazmayın. Dönüştürülmüş kopyaları ayrı bir klasöre yazın, orijinalleri salt okunur bir arşivde saklayın ve pilot sonuçlarını gözden geçirmeden tüm kullanıcılara yaymayın.",
              "en": "Never overwrite original files. Write converted copies to a separate folder, keep originals in a read-only archive, and do not roll out to all users before reviewing pilot results."
            }
          }
        ]
      },
      {
        "id": "install",
        "icon": "download",
        "title": {
          "tr": "LibreOffice kurulumu, dil ve yazı tipi desteği",
          "en": "Installing LibreOffice, language and font support"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "LibreOffice'i dağıtımın paket yöneticisinden veya Flathub'dan kurabilirsiniz. Masaüstünde güncel sürümü tercih edin; kurumsal ortamda ise test edilmiş sürümü sabitleyin. Türkçe arayüz, yazım denetimi ve Office belgeleriyle uyumlu yazı tipleri ayrı paketler halinde gelebilir.",
              "en": "Install LibreOffice from your distribution's package manager or Flathub. On a desktop, prefer a current release; in an organisation, pin a tested version. The Turkish interface, spell-checking and Office-compatible fonts may come as separate packages."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Kurulum ve dil paketleri (örnekler)",
              "en": "Installation and language packs (examples)"
            },
            "text": "# Debian / Ubuntu / Linux Mint\nsudo apt install libreoffice libreoffice-l10n-tr hunspell-tr\nsudo apt install fonts-crosextra-carlito fonts-crosextra-caladea fonts-liberation\n\n# Fedora / RHEL-compatible desktops\nsudo dnf install libreoffice libreoffice-langpack-tr hunspell-tr\n# Search for compatible metric fonts if they are not already installed\nsudo dnf search carlito caladea liberation\n\n# Arch Linux: choose one branch\nsudo pacman -S libreoffice-fresh hunspell-tr\n# sudo pacman -S libreoffice-still hunspell-tr\n\n# Flatpak (sandboxed, cross-distribution)\nflatpak install flathub org.libreoffice.LibreOffice\n\n# Verify the command-line launcher and version\nsoffice --version",
            "note": {
              "tr": "Paket adları dağıtımdan dağıtıma değişebilir. Flatpak sürümünde belgelerinize erişim için dosya sistemi izinlerini kontrol edin; kurumsal merkezi dağıtım için paket deponuzu veya yapılandırma yönetiminizi kullanın.",
              "en": "Package names vary by distribution. With the Flatpak build, check filesystem permissions for your documents; for managed fleets use your package repository or configuration management."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Türkçe kullanıcılar için Araçlar → Seçenekler → Dil Ayarları bölümünden arayüz, yerel ayar ve yazım denetimi dillerini doğrulayın. Ekran görüntüleri ve kısayollar İngilizce belgelerle farklı görünebilir; eğitim notlarınızda hem Türkçe hem İngilizce menü adlarını yazmak destek yükünü azaltır.",
              "en": "Turkish users should verify interface, locale and spell-check languages under Tools → Options → Language Settings. Screenshots and shortcuts can differ from English documentation; including both Turkish and English menu names in training notes reduces support load."
            }
          }
        ]
      },
      {
        "id": "file-formats",
        "icon": "file-text",
        "title": {
          "tr": "ODF, OOXML ve varsayılan kayıt biçimi",
          "en": "ODF, OOXML and the default save format"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "LibreOffice yerel olarak OpenDocument Format (ODF) kullanır: `.odt`, `.ods`, `.odp`. ODF, OASIS tarafından standartlaştırılmış açık bir biçimdir; uzun vadeli arşivleme ve satıcı bağımsızlığı için idealdir. Microsoft Office ise `.docx`, `.xlsx` ve `.pptx` gibi Office Open XML (OOXML) biçimlerini kullanır. LibreOffice bu dosyaları açıp kaydedebilir; ancak her iki yönde de karmaşık biçimlendirme birebir korunmayabilir.",
              "en": "LibreOffice uses OpenDocument Format (ODF) natively: `.odt`, `.ods`, `.odp`. ODF is an open standard published by OASIS and is preferable for long-term archiving and vendor independence. Microsoft Office uses Office Open XML (OOXML) formats such as `.docx`, `.xlsx` and `.pptx`. LibreOffice opens and saves these files, but complex formatting may not survive perfectly in either direction."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Biçim",
                "Ne zaman kullanılır?",
                "Dikkat"
              ],
              "en": [
                "Format",
                "When to use it",
                "Caveat"
              ]
            },
            "rows": {
              "tr": [
                [
                  "ODF (.odt/.ods/.odp)",
                  "Kurum içi ana çalışma ve uzun süreli arşiv",
                  "Dışarıdan gelen Office dosyalarını açarken biçim farkını kontrol edin"
                ],
                [
                  "OOXML (.docx/.xlsx/.pptx)",
                  "Microsoft Office kullanan dış paylaşımlar",
                  "Her kayıtta uyumluluk uyarısı çıkabilir; dönüşte test edin"
                ],
                [
                  "PDF / PDF-A",
                  "Değiştirilemeyen nihai belge ve arşiv",
                  "Düzenlenebilir kaynak dosyayı ayrı saklayın"
                ],
                [
                  "CSV",
                  "Veri alışverişi ve basit tablolar",
                  "Biçim, yerel ayar ve karakter kodlaması (UTF-8) seçin"
                ]
              ],
              "en": [
                [
                  "ODF (.odt/.ods/.odp)",
                  "Primary internal work and long-term archive",
                  "Check visual differences when opening incoming Office files"
                ],
                [
                  "OOXML (.docx/.xlsx/.pptx)",
                  "Outbound sharing with Microsoft Office users",
                  "Compatibility prompts may appear on save; test round trips"
                ],
                [
                  "PDF / PDF-A",
                  "Final, non-editable documents and archives",
                  "Keep the editable source file separately"
                ],
                [
                  "CSV",
                  "Data exchange and simple tables",
                  "Choose encoding (UTF-8) and locale delimiters carefully"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Kurumsal ortamda önerilen yol: ana çalışma biçimi ODF, dış paylaşım için gerektiğinde OOXML, arşiv için PDF/A ve kaynak dosyadır. Varsayılan kayıt biçimini Araçlar → Seçenekler → Yükleme/Kaydetme → Genel ekranından değiştirebilir, dışarı gönderilecek dosyalarda ise Farklı Kaydet ile Word/Excel/PowerPoint biçimini seçebilirsiniz.",
              "en": "The recommended organisational approach is: ODF for primary work, OOXML only when external sharing requires it, PDF/A plus the source file for archives. Change the default save format under Tools → Options → Load/Save → General, and use Save As with the Word/Excel/PowerPoint format for outbound files."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Başsız toplu dönüştürme ve arşiv betiği",
              "en": "Headless batch conversion and archive script"
            },
            "text": "#!/usr/bin/env bash\n# convert-office.sh - convert incoming Office files without opening the GUI\n\nset -euo pipefail\n\nINPUT_DIR=\"${1:-incoming}\"\nOUTPUT_ODF=\"converted/odf\"\nOUTPUT_PDF=\"converted/pdf\"\n\nmkdir -p \"$OUTPUT_ODF\" \"$OUTPUT_PDF\"\n\n# Use a temporary profile so an open LibreOffice window is not affected\nPROFILE=\"file:///tmp/lo-convert-profile\"\n\nfor file in \"$INPUT_DIR\"/*.{doc,docx,xls,xlsx,ppt,pptx}; do\n  [ -e \"$file\" ] || continue\n  echo \"Converting: $file\"\n  # Save an editable ODF copy and a read-only PDF for review\n  soffice -env:UserInstallation=\"$PROFILE\" --headless \\\n    --convert-to odt --outdir \"$OUTPUT_ODF\" \"$file\" 2>/dev/null || true\n  soffice -env:UserInstallation=\"$PROFILE\" --headless \\\n    --convert-to pdf --outdir \"$OUTPUT_PDF\" \"$file\" 2>/dev/null || true\ndone\n\necho \"Review the converted files before replacing any originals.\" ",
            "note": {
              "tr": "Betikte tüm dosyalar `odt` hedefine dönüştürülür; Excel/PowerPoint dosyaları için hedefi `ods` veya `odp` yapın ya da dosya uzantısına göre ayırın. Orijinalleri asla yerinde değiştirmeyin; dönüşüm sonrası rastgele örnekleri elle kontrol edin.",
              "en": "The script targets `odt` for every input; use `ods` or `odp` for spreadsheets and presentations, or branch by extension. Never overwrite originals; manually inspect a sample of converted files."
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Yazı tiplerini eşleyerek düzeni koruyun",
              "en": "Preserve layout by mapping fonts"
            },
            "text": {
              "tr": "Calibri yerine Carlito, Cambria yerine Caladea, Arial/Times New Roman/Courier New yerine Liberation yazı tipleri metrik olarak uyumludur. Bu paketler kuruluysa Word belgelerindeki satır sonları ve sayfa sayısı çoğu zaman korunur.",
              "en": "Carlito is metric-compatible with Calibri, Caladea with Cambria, and the Liberation family with Arial, Times New Roman and Courier New. With these packages installed, line breaks and page counts in Word documents are often preserved."
            }
          }
        ]
      },
      {
        "id": "writer",
        "icon": "file-text",
        "title": {
          "tr": "Writer: Word belgelerini güvenle taşımak",
          "en": "Writer: safely moving Word documents"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Writer günlük yazışma, rapor, tez ve mektup birleştirme işlerinde Word'e çok yakın bir deneyim sunar. Farklar genellikle stiller, bölüm sonları, içindekiler tablosu, alan kodları, eşzamanlı düzenleme ve özel yazı tiplerinde ortaya çıkar. En iyi yaklaşım, belgeyi açıp yalnızca görsel değil yapısal olarak da kontrol etmektir: paragraf stilleri, başlık hiyerarşisi ve sayfa düzeni.",
              "en": "Writer offers a very close Word experience for everyday letters, reports, theses and mail merge. Differences usually appear in styles, section breaks, tables of contents, field codes, co-editing and custom fonts. The best approach is to inspect a document not only visually but structurally: paragraph styles, heading hierarchy and page layout."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Word'de alışkanlık",
                "Writer'da karşılığı",
                "İpucu"
              ],
              "en": [
                "Word habit",
                "Writer equivalent",
                "Tip"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Stiller (Styles)",
                  "Stillere ve Biçimlendirme paneli (F11)",
                  "Elle biçimlendirme yerine paragraf stilleri kullanın"
                ],
                [
                  "İzlenen değişiklikler",
                  "Düzenle → İzlenen Değişiklikler",
                  "Kaydetmeden önce değişiklikleri kabul/red edin veya temiz kopya dışa aktarın"
                ],
                [
                  "Mektup birleştirme",
                  "Araçlar → Mektup Birleştirme Sihirbazı",
                  "Veri kaynağını CSV olarak test edin; alan eşlemesini kontrol edin"
                ],
                [
                  "İçindekiler",
                  "Ekle → İçindekiler ve Dizin",
                  "Başlık stillerini güncelleyip tabloyu yenileyin"
                ],
                [
                  "PDF dışa aktarma",
                  "Dosya → Dışa Aktar → PDF olarak",
                  "Form alanları, yer imleri ve PDF/A seçeneklerini kontrol edin"
                ]
              ],
              "en": [
                [
                  "Styles",
                  "Styles and Formatting panel (F11)",
                  "Use paragraph styles instead of manual formatting"
                ],
                [
                  "Track Changes",
                  "Edit → Track Changes",
                  "Accept/reject changes or export a clean copy before sending"
                ],
                [
                  "Mail Merge",
                  "Tools → Mail Merge Wizard",
                  "Test the data source as CSV and check field mapping"
                ],
                [
                  "Table of Contents",
                  "Insert → Table of Contents and Index",
                  "Update heading styles and refresh the table"
                ],
                [
                  "PDF export",
                  "File → Export As → Export as PDF",
                  "Check form fields, bookmarks and PDF/A options"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Kurumsal belgelerde en sık sorun çıkaran şey, Microsoft'tan gelen `.dotx` şablonlarındaki karmaşık iç içe tablolardır. Bu şablonları olduğu gibi kullanmak yerine Writer'da `.ott` şablonuna dönüştürüp stilleri yeniden adlandırmak, ileride bakımı kolaylaştırır. Toplu yazışmalarda alıcı adı, tarih ve imza alanlarını sabit metin yerine alan olarak tanımlayın.",
              "en": "In organisational documents, the most troublesome items are often complex nested tables inside `.dotx` templates from Microsoft. Rather than using them unchanged, convert them to `.ott` templates in Writer and rename styles for easier maintenance. In mass correspondence, define recipient, date and signature placeholders as fields rather than fixed text."
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Varsayılan yazı tipini kurumsal olarak sabitleyin",
              "en": "Set a corporate default font"
            },
            "text": {
              "tr": "Araçlar → Seçenekler → LibreOffice Writer → Temel Yazı Tipleri bölümünden kurumun onaylı yazı tipini ve boyutunu belirleyin. Böylece dışarıdan gelen belgelerde yazı tipi değişse bile yeni belgeler tutarlı görünür.",
              "en": "Set the approved corporate font and size under Tools → Options → LibreOffice Writer → Basic Fonts. New documents then stay consistent even if incoming documents use other fonts."
            }
          }
        ]
      },
      {
        "id": "calc",
        "icon": "grid-2x2",
        "title": {
          "tr": "Calc: Excel formülleri, biçimler ve sınırlar",
          "en": "Calc: Excel formulas, formatting and limits"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Calc günlük tablolar, bütçeler, filtreler, pivot tablolar ve grafikler için güçlü bir araçtır; ancak formül ayırıcıları ve bazı ileri işlevler Excel'den farklıdır. Türkçe yerel ayarda ondalık ayırıcı virgül, işlev bağımsız değişkeni ayırıcı noktalı virgül olabilir. Formülleri test ederken hem görünen değeri hem de bağımlı hücreleri kontrol edin.",
              "en": "Calc is a strong tool for everyday tables, budgets, filters, pivot tables and charts, but formula separators and some advanced features differ from Excel. In a Turkish locale the decimal separator may be a comma and the function argument separator a semicolon. When testing formulas, check both the visible value and the dependent cells."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Excel işlevi",
                "Calc karşılığı",
                "Not"
              ],
              "en": [
                "Excel function",
                "Calc equivalent",
                "Note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "SUM, AVERAGE, IF",
                  "SUM, AVERAGE, IF",
                  "Temel işlevler aynı adla çalışır"
                ],
                [
                  "VLOOKUP / HLOOKUP",
                  "VLOOKUP / HLOOKUP veya INDEX+MATCH",
                  "INDEX+MATCH daha esnek ve sürüm bağımsızdır"
                ],
                [
                  "SUMIFS, COUNTIFS",
                  "SUMIFS, COUNTIFS",
                  "Ölçüt aralıklarının boyutlarını kontrol edin"
                ],
                [
                  "XLOOKUP",
                  "XLOOKUP (yeni sürümler) veya INDEX+MATCH",
                  "Sürümünüzde yoksa INDEX+MATCH kullanın"
                ],
                [
                  "Power Query",
                  "Doğrudan karşılığı yok",
                  "CSV içe aktarma, veritabanı aralığı veya Python/UNO betikleri"
                ],
                [
                  "Dinamik diziler",
                  "Kısmi destek; sürüm ve işleve göre değişir",
                  "Kritik modelleri test edin; yardımcı sütunlarla sadeleştirin"
                ]
              ],
              "en": [
                [
                  "SUM, AVERAGE, IF",
                  "SUM, AVERAGE, IF",
                  "Core functions work with the same names"
                ],
                [
                  "VLOOKUP / HLOOKUP",
                  "VLOOKUP / HLOOKUP or INDEX+MATCH",
                  "INDEX+MATCH is more flexible and version-independent"
                ],
                [
                  "SUMIFS, COUNTIFS",
                  "SUMIFS, COUNTIFS",
                  "Check criteria range sizes"
                ],
                [
                  "XLOOKUP",
                  "XLOOKUP (recent versions) or INDEX+MATCH",
                  "Use INDEX+MATCH if your version lacks it"
                ],
                [
                  "Power Query",
                  "No direct equivalent",
                  "Use CSV import, database ranges or Python/UNO scripts"
                ],
                [
                  "Dynamic arrays",
                  "Partial support; varies by version and function",
                  "Test critical models; simplify with helper columns"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Ayırıcı ayarlarını Araçlar → Seçenekler → LibreOffice Calc → Formül bölümünden görebilirsiniz. Dışa aktarımda `.xlsx` yerine `.ods` kullanmak veri türlerini ve formülleri daha güvenli korur; ancak karşı taraf Excel istiyorsa `Farklı Kaydet` ile `.xlsx` seçin ve kaydettikten sonra dosyayı yeniden açıp sonuçları doğrulayın.",
              "en": "View separator settings under Tools → Options → LibreOffice Calc → Formula. Using `.ods` instead of `.xlsx` for internal saving protects data types and formulas better; if the recipient requires Excel, choose `.xlsx` with Save As and reopen the file to verify results."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Pivot tablo ve dış bağlantıları yeniden kontrol edin",
              "en": "Recheck pivot tables and external links"
            },
            "text": {
              "tr": "Excel'den gelen pivot tablolar, dış veri bağlantıları ve koşullu biçimlendirme kuralları Calc'ta farklı görünebilir. Salt okunur bir kopyada pivotları yenileyin, bağlantı yollarını güncelleyin ve orijinal dosyayla toplamları karşılaştırın.",
              "en": "Pivot tables, external data connections and conditional formatting from Excel may look different in Calc. Refresh pivots in a read-only copy, update connection paths and compare totals with the original."
            }
          }
        ]
      },
      {
        "id": "impress",
        "icon": "monitor",
        "title": {
          "tr": "Impress: sunumları görsel kayıp olmadan taşımak",
          "en": "Impress: moving presentations without visual loss"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Impress `.pptx` dosyalarını açıp düzenleyebilir ve `.odp` sağlayıcıdan bağımsız sunumlar oluşturabilir. En sık sorunlar yazı tipi değişimi, animasyon ve geçişlerin farklı çalışması, video/gömülü nesneler ve slayt ustalarıdır. Sunumu paylaşmadan önce hedef makinede açıp yazı tiplerini ve slayt sonlarını kontrol edin.",
              "en": "Impress opens and edits `.pptx` files and creates `.odp` presentations independent of a vendor. Typical problems are font substitution, animations and transitions behaving differently, embedded media and slide masters. Before sharing, open the presentation on the target machine and check fonts and slide endings."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Öğe",
                "Taşıma durumu",
                "Öneri"
              ],
              "en": [
                "Element",
                "Transfer status",
                "Recommendation"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Metin, resim, temel şekiller",
                  "Genellikle sorunsuz",
                  "Yine de düzen ve satır sonlarını kontrol edin"
                ],
                [
                  "Master slaytlar / temalar",
                  "Kısmi uyumluluk",
                  "Kurumsal `.otp` şablonu oluşturup yeniden uygulayın"
                ],
                [
                  "Animasyon ve geçişler",
                  "Farklı hız/efekt olabilir",
                  "Kritik sunumlarda sade geçişler kullanın, PDF yedeği alın"
                ],
                [
                  "Gömülü video/ses",
                  "Kodlama ve bağlantı sorunları",
                  "Video dosyasını yanında taşıyın veya PDF/bağlantı kullanın"
                ],
                [
                  "Yazı tipleri",
                  "Değişirse taşma olur",
                  "Carlito/Caladea/Liberation kullanın veya PDF dışa aktarın"
                ]
              ],
              "en": [
                [
                  "Text, images, basic shapes",
                  "Usually fine",
                  "Still check layout and line breaks"
                ],
                [
                  "Slide masters / themes",
                  "Partial compatibility",
                  "Create a corporate `.otp` template and reapply it"
                ],
                [
                  "Animations and transitions",
                  "Timing/effect may differ",
                  "Use simple transitions for critical decks and keep a PDF backup"
                ],
                [
                  "Embedded video/audio",
                  "Codec and link issues",
                  "Ship the media alongside or use a link/PDF fallback"
                ],
                [
                  "Fonts",
                  "Substitution can cause overflow",
                  "Use Carlito/Caladea/Liberation or export a PDF"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Sunumu PDF ile yedekleyin",
              "en": "Back up the presentation as PDF"
            },
            "text": {
              "tr": "Dosya → Dışa Aktar → PDF olarak seçeneğiyle her slaytı doğru görünen bir PDF elde edin. Düzenlenebilir `.odp` veya `.pptx` dosyasını ayrıca saklayın; böylece sunum salon bilgisayarında bozulsa bile içerik güvende olur.",
              "en": "Use File → Export As → PDF to produce a PDF in which every slide renders correctly. Keep the editable `.odp` or `.pptx` separately so the content is safe even if the venue computer misbehaves."
            }
          }
        ]
      },
      {
        "id": "macros",
        "icon": "code",
        "title": {
          "tr": "VBA makroları, güvenlik ve otomasyon",
          "en": "VBA macros, security and automation"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "LibreOffice, birçok VBA makrosunu çalıştırabilir ancak bu destek eksiksiz değildir. Windows API çağrıları, ActiveX denetimleri, Outlook otomasyonu ve karmaşık Excel nesne modeli kullanan makrolar genellikle yeniden yazılmalıdır. Kurumsal geçişte makroları tek tek envanterleyip 'çalışıyor / düzeltme gerekli / yeniden yazılacak' olarak sınıflandırın.",
              "en": "LibreOffice can run many VBA macros, but support is not complete. Macros using Windows API calls, ActiveX controls, Outlook automation or the complex Excel object model usually need to be rewritten. In an organisational migration, inventory macros one by one and classify them as 'works / needs a fix / rewrite'."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Makro türü",
                "Beklenti",
                "Yaklaşım"
              ],
              "en": [
                "Macro type",
                "Expectation",
                "Approach"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Basit döngü ve hücre işlemleri",
                  "Çoğu çalışabilir",
                  "VBA uyumluluğunu açıp test edin"
                ],
                [
                  "Dosya/dialog işlemleri",
                  "Kısmi uyumluluk",
                  "LibreOffice Basic veya Python/UNO ile yeniden yazın"
                ],
                [
                  "Outlook/Windows API",
                  "Genellikle çalışmaz",
                  "Harici araç veya platform bağımsız alternatif tasarlayın"
                ],
                [
                  "Güvenilmeyen belge makroları",
                  "Güvenlik riski",
                  "Makro güvenliğini 'Yüksek' yapın; yalnızca imzalı kaynaklara izin verin"
                ]
              ],
              "en": [
                [
                  "Simple loops and cell operations",
                  "Most may work",
                  "Enable VBA compatibility and test"
                ],
                [
                  "File/dialog operations",
                  "Partial compatibility",
                  "Rewrite in LibreOffice Basic or Python/UNO"
                ],
                [
                  "Outlook/Windows API",
                  "Often fails",
                  "Design an external or cross-platform alternative"
                ],
                [
                  "Untrusted document macros",
                  "Security risk",
                  "Set macro security to High; allow trusted signed sources only"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Makro güvenliği ayarları Araçlar → Seçenekler → Güvenlik → Makro Güvenliği bölümündedir. İnternetten gelen ofis belgelerinde makroları etkinleştirmeyin; e-posta ekleri en yaygın zararlı yazılım vektörlerinden biridir. LibreOffice, makro çalıştırmadan önce uyarı gösterse bile kullanıcıyı eğitmek kurumsal savunmanın parçasıdır.",
              "en": "Macro security settings live under Tools → Options → Security → Macro Security. Do not enable macros in Office documents from the internet; email attachments remain a common malware vector. Even when LibreOffice warns before running macros, training users is part of organisational defence."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Makroları geçişten sonra sessizce kaybetmeyin",
              "en": "Do not silently lose macros during migration"
            },
            "text": {
              "tr": "Dosya dönüştürme sırasında makrolar kaybolabilir veya imzaları geçersiz olabilir. Makro içeren kritik dosyaları ayrı bir test listesine alın ve iş sahipleriyle birlikte doğrulayın.",
              "en": "Macros can be lost or their signatures invalidated during conversion. Put macro-bearing critical files on a separate test list and validate them with the business owners."
            }
          }
        ]
      },
      {
        "id": "collaboration",
        "icon": "users",
        "title": {
          "tr": "Ortak düzenleme, bulut ve ekip çalışması",
          "en": "Co-editing, cloud and team collaboration"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Masaüstü LibreOffice dosyaları yerel olarak saklar. Birden fazla kişinin aynı belgeyi eşzamanlı düzenlemesi gerekiyorsa Nextcloud gibi kendi sunucunuzda barındırdığınız bir platform üzerine Collabora Online veya ONLYOFFICE Docs entegrasyonu gerekir. Bu çözümler LibreOffice/ODF ya da OOXML uyumluluğu sunar; kurulum ve yönetim maliyeti masaüstü sürümden fazladır.",
              "en": "Desktop LibreOffice stores files locally. If several people must edit the same document at the same time, you need a self-hosted platform such as Nextcloud with Collabora Online or ONLYOFFICE Docs. These offer LibreOffice/ODF or OOXML compatibility; installation and administration cost more than the desktop suite."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Seçenek",
                "En uygun kullanım",
                "Dikkat"
              ],
              "en": [
                "Option",
                "Best for",
                "Caveat"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Paylaşılan klasör + masaüstü LibreOffice",
                  "Küçük ekipler, sıralı düzenleme",
                  "Eşzamanlı düzenlemede kilit ve çakışma yönetimi"
                ],
                [
                  "Nextcloud + Collabora Online",
                  "Tarayıcıdan ortak belge düzenleme",
                  "TLS, kaynak planlaması, düzenli yedekleme"
                ],
                [
                  "Nextcloud + ONLYOFFICE Docs",
                  "Microsoft biçimlerine yakın görünüm",
                  "JWT güvenliği, sürüm uyumluluğu, ters vekil"
                ],
                [
                  "Sadece e-posta eki",
                  "Küçük ve dış paylaşımlar",
                  "Sürüm karmaşası; dosya kilitleme yok"
                ]
              ],
              "en": [
                [
                  "Shared folder + desktop LibreOffice",
                  "Small teams, sequential editing",
                  "Locking and conflict handling under concurrent edits"
                ],
                [
                  "Nextcloud + Collabora Online",
                  "Browser-based collaborative editing",
                  "TLS, capacity planning, regular backups"
                ],
                [
                  "Nextcloud + ONLYOFFICE Docs",
                  "Closer Microsoft-format appearance",
                  "JWT security, version compatibility, reverse proxy"
                ],
                [
                  "Email attachments only",
                  "Small and external exchanges",
                  "Version chaos; no file locking"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Kamu kurumları veya büyük ekipler için bu bileşenlerin birlikte nasıl kurulacağını, belge yönetimi ve güvenlik adımlarını ayrı bir rehberde ele aldık. Kamu sektöründe ofis ve belge yönetimi kurulumu için ilgili rehberi okumanızı öneririz.",
              "en": "We cover how to combine these components, along with document management and security steps, in a separate guide for public institutions and larger teams. If you are planning an office and document management deployment, read that guide next."
            }
          },
          {
            "type": "links",
            "title": {
              "tr": "İlgili rehberler",
              "en": "Related guides"
            },
            "items": [
              {
                "href": "article.html?id=public-sector-open-source-office-document-management",
                "external": false,
                "label": {
                  "tr": "Kamu kurumları için açık kaynak ofis ve belge yönetimi",
                  "en": "Open-source office and document management for public institutions"
                },
                "text": {
                  "tr": "LibreOffice, Nextcloud, ONLYOFFICE/Collabora ve belge yönetimi mimarisi",
                  "en": "LibreOffice, Nextcloud, ONLYOFFICE/Collabora and document management architecture"
                }
              },
              {
                "href": "article.html?id=public-sector-open-source-migration",
                "external": false,
                "label": {
                  "tr": "Kamu kurumları açık kaynak geçiş rehberi",
                  "en": "Public-sector open-source migration guide"
                },
                "text": {
                  "tr": "Kurumsal dönüşüm, pilot, eğitim ve 12 aylık yol haritası",
                  "en": "Organisational transformation, pilot, training and a 12-month roadmap"
                }
              }
            ]
          }
        ]
      },
      {
        "id": "training",
        "icon": "book-open",
        "title": {
          "tr": "Eğitim, şablonlar ve değişim yönetimi",
          "en": "Training, templates and change management"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kullanıcılar LibreOffice'e yalnızca kurulumla geçmez; menüler, kısayollar ve alışkanlıklar değişir. En etkili yöntem, kısa bir başlangıç eğitimi, iki sayfalık bir 'Office → LibreOffice' kılavuzu ve haftalık soru-cevap oturumlarıdır. Eğitimi tıklama ezberi yerine stiller, şablonlar, biçim uyumluluğu ve güvenli makro kullanımı etrafında kurun.",
              "en": "Users do not migrate to LibreOffice by installation alone; menus, shortcuts and habits change. The most effective approach is a short induction, a two-page 'Office → LibreOffice' cheat sheet and weekly office hours. Base training on styles, templates, format compatibility and safe macro use rather than click memorisation."
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "Pilot grubunu seçin: farklı departmanlardan 10–20 gönüllü ve gerçek iş dosyaları.",
                "en": "Select a pilot group: 10–20 volunteers from different departments with real work files."
              },
              {
                "tr": "Ortak bir test belgesi seti oluşturun: 10 Word, 10 Excel, 5 PowerPoint ve 2 makrolu dosya.",
                "en": "Build a shared test corpus: 10 Word, 10 Excel, 5 PowerPoint files and 2 macro-enabled files."
              },
              {
                "tr": "Sorunları tek bir listede toplayın: görsel kayma, kaybolan formül, çalışmayan makro, eksik yazı tipi.",
                "en": "Track issues in one list: visual shift, lost formula, broken macro, missing font."
              },
              {
                "tr": "Kurumsal `.ott`, `.ots`, `.otp` şablonlarını ve onaylı yazı tiplerini yayınlayın.",
                "en": "Publish corporate `.ott`, `.ots`, `.otp` templates and approved fonts."
              },
              {
                "tr": "Su hazırlık ekibini belirleyin: 1–2 gönüllü 'şampiyon' kullanıcı ilk soruları yanıtlar.",
                "en": "Nominate internal champions: 1–2 volunteer users answer first-line questions."
              },
              {
                "tr": "Dört haftalık pilot sonunda ölçün ve yaygınlaştırma kararını verin.",
                "en": "After the four-week pilot, measure results and decide on wider rollout."
              }
            ]
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Hafta",
                "Hedef",
                "Çıktı"
              ],
              "en": [
                "Week",
                "Goal",
                "Deliverable"
              ]
            },
            "rows": {
              "tr": [
                [
                  "1. hafta",
                  "Kurulum, yazı tipleri ve risk envanteri",
                  "Test ortamı ve sorun listesi"
                ],
                [
                  "2. hafta",
                  "Gerçek belgelerle pilot testi ve eğitim",
                  "Düzeltilen şablonlar, ilk geri bildirim"
                ],
                [
                  "3. hafta",
                  "Makrolar, dış paylaşım ve destek akışı",
                  "Makro kararları ve destek rehberi"
                ],
                [
                  "4. hafta",
                  "Ölçüm, rapor ve yaygınlaştırma planı",
                  "Geçiş kararı ve iletişim planı"
                ]
              ],
              "en": [
                [
                  "Week 1",
                  "Installation, fonts and risk inventory",
                  "Test environment and issue list"
                ],
                [
                  "Week 2",
                  "Pilot testing with real documents and training",
                  "Fixed templates, first feedback"
                ],
                [
                  "Week 3",
                  "Macros, external sharing and support flow",
                  "Macro decisions and support guide"
                ],
                [
                  "Week 4",
                  "Measurement, report and rollout plan",
                  "Go/no-go decision and communication plan"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Kısayol ve menü farklarını görünür kılın",
              "en": "Make shortcut and menu differences visible"
            },
            "text": {
              "tr": "Ctrl+Shift+V yapıştırma, F5 gezinme, F11 stiller gibi birkaç temel farkı gösteren bir kart hazırlayın. Kullanıcıların en çok zorlandığı yer küçük kısayol farklarıdır; bunları önceden belgelemek destek taleplerini azaltır.",
              "en": "Create a card showing a few key differences such as paste special, F5 navigator and F11 styles. Small shortcut differences are where users struggle most; documenting them upfront reduces support tickets."
            }
          }
        ]
      },
      {
        "id": "rollout",
        "icon": "calendar",
        "title": {
          "tr": "Kurumsal geçiş planı ve geri dönüş",
          "en": "Organisational rollout plan and rollback"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kurumsal geçişte başarı, teknik dönüştürmeden çok planlama ve iletişimle ilgilidir. Tek seferlik 'büyük patlama' yerine dalga dalga geçiş yapın: önce dosya biçimi standardı ve şablonlar, sonra gönüllü ekipler, ardından departmanlar. Her dalgada geri dönüş için orijinal dosyalar ve gerekirse Microsoft lisansları bir süre daha erişilebilir kalmalıdır.",
              "en": "Success in organisational migration depends more on planning and communication than on technical conversion. Roll out in waves instead of a single big bang: first file-format standards and templates, then volunteer teams, then departments. Keep original files and, if needed, existing Microsoft licences available for a while for rollback in each wave."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "Dalga 0 — Hazırlık: envanter, yazı tipi paketi, test belgeleri, güvenlik politikası ve destek kanalı.",
                "en": "Wave 0 — Preparation: inventory, font packages, test documents, security policy and support channel."
              },
              {
                "tr": "Dalga 1 — Pilot: 10–20 kullanıcı, 4 hafta, haftalık sorun incelemesi ve düzeltme.",
                "en": "Wave 1 — Pilot: 10–20 users, 4 weeks, weekly issue review and fixes."
              },
              {
                "tr": "Dalga 2 — Departman pilotları: iki farklı birim, ölçüm ve eğitim materyallerinin güncellenmesi.",
                "en": "Wave 2 — Department pilots: two different units, measurement and updated training material."
              },
              {
                "tr": "Dalga 3 — Yaygınlaştırma: kalan kullanıcılar, yardım masası, şablon kütüphanesi ve düzenli geri bildirim.",
                "en": "Wave 3 — Rollout: remaining users, service desk, template library and regular feedback."
              },
              {
                "tr": "Dalga 4 — Değerlendirme: maliyet, memnuniyet, destek yükü ve kalan risklerin gözden geçirilmesi.",
                "en": "Wave 4 — Review: cost, satisfaction, support load and remaining risks."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Kamu kurumlarındaki daha kapsamlı dönüşüm, tedarik ve mevzuat boyutu için Kamu Kurumları İçin Açık Kaynak Ofis ve Belge Yönetimi rehberine, genel dönüşüm yöntemi için Kamu Kurumları Açık Kaynak Geçiş rehberine başvurabilirsiniz.",
              "en": "For the wider transformation, procurement and regulatory side in public institutions, see the Open-Source Office and Document Management for Public Institutions guide; for the overall transformation method, see the Public-Sector Open-Source Migration guide."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Lisans ve dosya sahipliğini kontrol edin",
              "en": "Check licences and file ownership"
            },
            "text": {
              "tr": "Microsoft lisanslarınızı erken iptal etmeyin; bazı kritik iş dosyaları için geçiş süresi gerekebilir. Öte yandan LibreOffice'in MPL 2.0 lisansı ve ODF'nin açık standardı, uzun vadede dosyalarınız üzerindeki denetimi artırır. Kurumsal politika ve hukuk birimiyle yazılı bir geçiş kararı alın.",
              "en": "Do not cancel Microsoft licences early; some critical business files may need a transition period. At the same time, LibreOffice's MPL 2.0 licence and the open ODF standard increase long-term control over your files. Agree a written migration decision with policy and legal teams."
            }
          }
        ]
      },
      {
        "id": "checklist",
        "icon": "list",
        "title": {
          "tr": "Geçiş kontrol listesi ve sonraki adımlar",
          "en": "Migration checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Kritik dosya ve şablon envanteri çıkarıldı; orijinaller yedeklendi.",
                "en": "A critical file and template inventory is done; originals are backed up."
              },
              {
                "tr": "LibreOffice, Türkçe dil paketi ve uyumlu yazı tipleri kuruldu.",
                "en": "LibreOffice, the Turkish language pack and compatible fonts are installed."
              },
              {
                "tr": "Varsayılan kayıt biçimi kurum kararına göre ayarlandı (iç kullanım ODF, dış paylaşımda gerektiğinde OOXML).",
                "en": "The default save format matches policy (ODF internally, OOXML for external sharing when needed)."
              },
              {
                "tr": "30–50 gerçek belgeyle pilot test yapıldı ve görsel/formül karşılaştırmaları kaydedildi.",
                "en": "A pilot test with 30–50 real documents is complete and visual/formula comparisons are recorded."
              },
              {
                "tr": "Makro içeren dosyalar sınıflandırıldı; güvenilmeyen makrolar için güvenlik ayarı yükseltildi.",
                "en": "Macro-bearing files are classified; macro security is raised for untrusted files."
              },
              {
                "tr": "Kurumsal şablonlar (.ott/.ots/.otp) ve iki dilli kısayol kartı hazırlandı.",
                "en": "Corporate templates (.ott/.ots/.otp) and a bilingual shortcut card are ready."
              },
              {
                "tr": "Toplu dönüştürme betiği ayrı bir klasörde denendi; orijinaller değiştirilmedi.",
                "en": "The batch conversion script was tested in a separate folder; originals were untouched."
              },
              {
                "tr": "Ekip eğitimi ve destek kanalı planlandı; geri dönüş yolu belgelendi.",
                "en": "Team training and a support channel are planned; the rollback path is documented."
              }
            ]
          },
          {
            "type": "cta",
            "title": {
              "tr": "Kurumsal ofis ve belge yönetimine devam edin",
              "en": "Continue to organisational office and document management"
            },
            "text": {
              "tr": "Bireysel geçişi tamamladıysanız kurum içinde Nextcloud, ONLYOFFICE/Collabora ve belge yönetimi bileşenleriyle nasıl bir mimari kuracağınızı okuyun.",
              "en": "Once the individual migration is done, read how to design an architecture with Nextcloud, ONLYOFFICE/Collabora and document management components in your organisation."
            },
            "actions": [
              {
                "href": "article.html?id=public-sector-open-source-office-document-management",
                "icon": "briefcase",
                "label": {
                  "tr": "Ofis ve belge yönetimi rehberini aç",
                  "en": "Open the office and document management guide"
                }
              },
              {
                "href": "article.html?id=public-sector-open-source-migration",
                "kind": "secondary",
                "icon": "layers",
                "label": {
                  "tr": "Kamu geçiş rehberini aç",
                  "en": "Open the public-sector migration guide"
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
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak Microsoft Office'ten LibreOffice'e geçişte karşılaşılan farkları ve pratik önerileri anlatır; ikinci video Türkçe olarak MS Office'ten LibreOffice'e geçiş sürecini ele alır.",
              "en": "Use the two videos below to follow the written steps visually. The first discusses the differences and practical advice for moving from Microsoft Office to LibreOffice in English; the second covers the migration process from MS Office to LibreOffice in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "I0jeYe8iNWo",
                "url": "https://www.youtube.com/watch?v=I0jeYe8iNWo",
                "title": {
                  "tr": "Microsoft Office vs LibreOffice | How to Make the Change",
                  "en": "Microsoft Office vs LibreOffice | How to Make the Change"
                },
                "source": {
                  "tr": "Chris Titus Tech (İngilizce)",
                  "en": "Chris Titus Tech (English)"
                },
                "description": {
                  "tr": "Office ve LibreOffice arasındaki farkları ve geçişte dikkat edilmesi gerekenleri pratik örneklerle anlatır.",
                  "en": "Explains the differences between Office and LibreOffice and practical points to consider when switching."
                }
              },
              {
                "id": "GHEUkAgEHTs",
                "url": "https://www.youtube.com/watch?v=GHEUkAgEHTs",
                "title": {
                  "tr": "MS Office'ten Libre Office'e Geçiş",
                  "en": "MS Office'ten Libre Office'e Geçiş"
                },
                "source": {
                  "tr": "Linux Öğrenirken (Türkçe)",
                  "en": "Linux Öğrenirken (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla MS Office'ten LibreOffice'e geçişte karşılaşılan temel farkları gösterir.",
                  "en": "A Turkish walkthrough of the main differences encountered when moving from MS Office to LibreOffice."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak LibreOffice'i Microsoft Office ve Microsoft 365 dosyalarıyla daha uyumlu hale getiren ayarları paylaşır; ikincisi Türkçe olarak LibreOffice Calc'ta tablo, formül ve ipuçlarını uygulamalı gösterir.",
              "en": "Two extras: the first shares settings that make LibreOffice more compatible with Microsoft Office and Microsoft 365 files in English; the second demonstrates tables, formulas and tips in LibreOffice Calc in Turkish."
            },
            "items": [
              {
                "id": "G0che2Az9hw",
                "url": "https://www.youtube.com/watch?v=G0che2Az9hw",
                "title": {
                  "tr": "Make LIBREOFFICE more compatible with MICROSOFT OFFICE & 365",
                  "en": "Make LIBREOFFICE more compatible with MICROSOFT OFFICE & 365"
                },
                "source": {
                  "tr": "The Linux Experiment (İngilizce)",
                  "en": "The Linux Experiment (English)"
                },
                "description": {
                  "tr": "Yazı tipleri, kayıt biçimi ve uyumluluk ayarlarıyla Office dosyalarının daha iyi açılmasını sağlayan ipuçları.",
                  "en": "Tips on fonts, save formats and compatibility settings that help Office files open more faithfully."
                }
              },
              {
                "id": "PJtX-XTsArU",
                "url": "https://www.youtube.com/watch?v=PJtX-XTsArU",
                "title": {
                  "tr": "LibreOffice Calc Türkçe Kullanımı | Tablolar, Formüller ve İpuçları- 750.video | Ömer BAĞCI",
                  "en": "LibreOffice Calc Türkçe Kullanımı | Tablolar, Formüller ve İpuçları- 750.video | Ömer BAĞCI"
                },
                "source": {
                  "tr": "Ömer Bağcı – Excel ve Yapay Zekâ Eğitmeni (Türkçe)",
                  "en": "Ömer Bağcı – Excel ve Yapay Zekâ Eğitmeni (Turkish)"
                },
                "description": {
                  "tr": "Türkçe olarak LibreOffice Calc'ta tablo oluşturma, formüller ve günlük kullanım ipuçlarını anlatır.",
                  "en": "A Turkish tutorial on creating tables, using formulas and everyday productivity tips in LibreOffice Calc."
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
              "tr": "LibreOffice belgelerini, resmî kitapları, ODF standardını ve topluluk desteğini güvenilir kaynaklardan incelemek için aşağıdaki sekiz bağlantıyı kullanabilirsiniz. Sürüm farkı nedeniyle menü adları değişebilir; kendi sürümünüzün yardım sayfasını açın.",
              "en": "Use the eight links below to study LibreOffice documentation, official books, the ODF standard and community support from trusted sources. Menu names can change between versions; open your own version's help page."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://books.libreoffice.org/en/",
                "external": true,
                "label": "LibreOffice Guides — Books",
                "text": {
                  "tr": "Writer, Calc, Impress ve Draw için resmî topluluk kılavuzlarının indirilebilir sürümleri.",
                  "en": "Downloadable official community guides for Writer, Calc, Impress and Draw."
                }
              },
              {
                "href": "https://wiki.documentfoundation.org/Migration_Guide",
                "external": true,
                "label": "The Document Foundation — Migration Guide",
                "text": {
                  "tr": "Microsoft Office'ten LibreOffice'e geçiş için resmî topluluk geçiş rehberi.",
                  "en": "Official community migration guide for moving from Microsoft Office to LibreOffice."
                }
              },
              {
                "href": "https://help.libreoffice.org/latest/en-US/text/swriter/main0000.html",
                "external": true,
                "label": "LibreOffice Writer Help",
                "text": {
                  "tr": "Writer menüleri, stiller, alanlar ve biçimlendirme için resmî çevrimiçi yardım.",
                  "en": "Official online help for Writer menus, styles, fields and formatting."
                }
              },
              {
                "href": "https://www.oasis-open.org/standard/opendocumentv1-0/",
                "external": true,
                "label": "OASIS — OpenDocument Format",
                "text": {
                  "tr": "ODF standardının resmî tanımı ve belge biçimlerinin temeli.",
                  "en": "The official specification of the ODF standard underlying LibreOffice document formats."
                }
              },
              {
                "href": "https://ask.libreoffice.org/",
                "external": true,
                "label": "Ask LibreOffice",
                "text": {
                  "tr": "Kullanıcıların soru sorduğu, gönüllülerin yanıtladığı resmî topluluk forumu.",
                  "en": "The official community Q&A forum where volunteers answer user questions."
                }
              },
              {
                "href": "https://extensions.libreoffice.org/",
                "external": true,
                "label": "LibreOffice Extensions",
                "text": {
                  "tr": "Şablon, sözlük ve eklentilerin resmî dizini; kurumsal eklemelerden önce inceleyin.",
                  "en": "Official directory of templates, dictionaries and extensions; review before deploying add-ons."
                }
              },
              {
                "href": "https://www.documentfoundation.org/",
                "external": true,
                "label": "The Document Foundation",
                "text": {
                  "tr": "LibreOffice'i geliştiren vakfın resmî sitesi; sürümler, duyurular ve proje bilgileri.",
                  "en": "Official site of the foundation behind LibreOffice: releases, announcements and project information."
                }
              },
              {
                "href": "https://www.libreoffice.org/get-help/",
                "external": true,
                "label": "LibreOffice — Get Help",
                "text": {
                  "tr": "Resmî yardım kanalları, topluluk desteği ve sorun bildirme yolları.",
                  "en": "Official help channels, community support and issue reporting paths."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
