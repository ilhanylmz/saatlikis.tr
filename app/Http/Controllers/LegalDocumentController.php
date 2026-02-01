<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use PhpOffice\PhpWord\PhpWord;
use PhpOffice\PhpWord\IOFactory;
use PhpOffice\PhpWord\SimpleType\Jc;
use PhpOffice\PhpWord\Style\Font;

class LegalDocumentController extends Controller
{
    private function getDocumentContent($slug)
    {
        $documents = [
            'kvkk' => [
                'title' => 'KVKK Politikası',
                'subtitle' => 'İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ',
                'date' => '1 Ocak 2026',
                'sections' => [
                    [
                        'heading' => 'Kapsam',
                        'content' => 'Kişisel Verilerin Korunması ve Gizlilik Politikası İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ (Bundan sonra kısaca "İŞBULSAM" olarak anılacaktır) tarafından ticari faaliyetleri kapsamında müşteri, çalışan, çalışan adayı, tedarikçi, iş ortağı, ziyaretçi ve üçüncü kişilere ait kişisel verilerin, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") ve ikincil mevzuata uygun olarak işlenmesine ilişkin usul ve esasları belirlemek amacıyla hazırlanmıştır.'
                    ],
                    [
                        'heading' => 'Tanımlar',
                        'content' => "Kişisel veri: Kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgi.\n\nİlgili Kişi: Kişisel verisi işlenen gerçek kişi.\n\nAçık rıza: Belirli bir konuya ilişkin, bilgilendirilmeye dayanan ve özgür iradeyle açıklanan rıza.\n\nVeri sorumlusu: Kişisel verilerin işleme amaçlarını ve vasıtalarını belirleyen, veri kayıt sisteminin kurulmasından ve yönetilmesinden sorumlu olan gerçek veya tüzel kişi.\n\nKişisel verileri işleme: Kişisel verilerin tamamen veya kısmen otomatik olan ya da herhangi bir veri kayıt sisteminin parçası olmak kaydıyla otomatik olmayan yollarla elde edilmesi, kaydedilmesi, depolanması, muhafaza edilmesi, değiştirilmesi, yeniden düzenlenmesi, açıklanması, aktarılması, devralınması, elde edilebilir hâle getirilmesi, sınıflandırılması ya da kullanılmasının engellenmesi gibi veriler üzerinde gerçekleştirilen her türlü işlem.\n\nAnonim hale getirme: Kişisel verilerin, başka verilerle eşleştirilerek dahi hiçbir surette kimliği belirli veya belirlenebilir bir gerçek kişiyle ilişkilendirilemeyecek hâle getirilmesi."
                    ],
                    [
                        'heading' => 'Genel İlkeler',
                        'content' => "İŞBULSAM, KVKK 4. maddesi uyarınca aşağıdaki ilkelere uygun olarak kişisel veri işlemektedir:\n\n1. Hukuka ve dürüstlük kurallarına uygun olma: Veri işleme süreçleri yasalara tam uyumludur.\n\n2. Doğru ve gerektiğinde güncel olma: Verilerin doğruluğu için gerekli mekanizmalar kuruludur.\n\n3. Belirli, açık ve meşru amaçlar için işlenme: İşleme amaçları net ve yasaldır.\n\n4. İşlendikleri amaçla bağlantılı, sınırlı ve ölçülü olma: Sadece ihtiyaç duyulan veri, ihtiyaç duyulan kadar işlenir.\n\n5. İlgili mevzuatta öngörülen veya işlendikleri amaç için gerekli olan süre kadar muhafaza edilme: Yasal süreler sonunda veriler güvenle imha edilir."
                    ],
                    [
                        'heading' => 'İşlenen Veriler',
                        'content' => "İşbulsam tarafından işlenen veri türleri başlıca şunlardır:\n\nKişisel Bilgiler: İsim, soy isim, meslek, unvan, eğitim durumu, cinsiyet, medeni durum, askerlik bilgisi.\n\nKimlik Belgeleri: Nüfus cüzdanı, pasaport veya sürücü belgesinde yer alan doğum tarihi, doğum yeri, kimlik no.\n\nİletişim Verileri: Adres, e-posta, telefon numarası ve görüşme kayıtları gibi sesli veriler."
                    ],
                    [
                        'heading' => 'Veri Sahibi Hakları',
                        'content' => "KVKK 11. Madde kapsamında her veri sahibi şu haklara sahiptir:\n\n• Veri işlenip işlenmediğini öğrenme\n• İşlenmişse bilgi talep etme\n• Amacını ve uygunluğunu sorgulama\n• Aktarılan 3. kişileri bilme\n• Eksik verileri düzelttirme\n• Verilerin silinmesini talep etme\n• İşlemlere itiraz etme\n• Zararın giderilmesini talep etme\n\nBaşvuru Süreci: Talepleriniz en geç 30 gün içerisinde ücretsiz olarak sonuçlandırılacaktır. Başvurularınızı şirketimize ait e-posta adresi üzerinden veya noter kanalıyla yazılı olarak iletebilirsiniz."
                    ],
                    [
                        'heading' => 'Güvenlik Önlemleri',
                        'content' => "İŞBULSAM, verilerin muhafazasını sağlamak için gerekli her türlü idari ve teknik önlemi almaktadır:\n\n• Erişim Yetkilendirmesi\n• Log Kayıtları\n• Uçtan Uca Şifreleme\n• Gizlilik Taahhütnameleri\n• Periyodik Denetimler\n• Personel Eğitimleri"
                    ]
                ]
            ],
            'aydinlatma-metni' => [
                'title' => 'Aydınlatma Metni',
                'subtitle' => 'İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ',
                'date' => '1 Ocak 2026',
                'sections' => [
                    [
                        'heading' => 'Giriş',
                        'content' => 'İşbu Aydınlatma Metni, 6698 Sayılı Kişisel Verilerin Korunması Kanunu\'nun ("KVKK") 10. maddesi kapsamında veri sorumlusu sıfatıyla İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ ("İŞBULSAM") tarafından hazırlanmıştır. Verilerinizin güvenliğini sağlamak ve hukuka uygun işlemek en temel sorumluluğumuzdur.'
                    ],
                    [
                        'heading' => 'Temel İlkelerimiz',
                        'content' => "1. Hukuka ve Dürüstlük: Veri işleme süreçlerimiz yasalara ve dürüstlük kurallarına tam uyumludur.\n\n2. Doğru ve Güncel: İşlediğimiz verilerin doğruluğunu ve güncelliğini sağlıyoruz.\n\n3. Meşru Amaçlar: Sadece belirli, açık ve yasal amaçlar için veri işliyoruz.\n\n4. Ölçülülük: Verileri sadece amaçla bağlantılı, sınırlı ve ölçülü şekilde kullanıyoruz."
                    ],
                    [
                        'heading' => 'Hangi Verileri İşliyoruz?',
                        'content' => "Çalışan Adayları: Kimlik Bilgisi, İletişim, Referans, Eğitim, Mesleki Deneyim, Sağlık Verisi (Rızalı), Sürücü Belgesi\n\nÇalışanlar: Kimlik, İletişim, Mesleki Bilgi, Finansal/Bordro, Beden Ölçüsü, Sağlık Verisi, Hukuki İşlem\n\nMüşteriler: Kimlik, İletişim, Finansal Bilgi, Müşteri İşlem, Fiziksel Güvenlik, Görsel Kayıtlar\n\nStajyer ve Öğrenciler: Kimlik, İletişim, Eğitim, Fiziksel Mekan Güvenliği, İşlem Bilgisi, Sağlık Verisi\n\nZiyaretçiler: Ad Soyad, Fiziksel Mekan Güvenliği (Kamera), Ziyaret Bilgisi, İletişim"
                    ],
                    [
                        'heading' => 'İşleme Amaçlarımız',
                        'content' => "Verileriniz şu amaçlar doğrultusunda işlenmektedir:\n\n• İşe alım ve istihdam süreçlerinin yönetimi\n• İş akdi ve mevzuattan kaynaklı yükümlülükler\n• Finans ve muhasebe işlerinin yürütülmesi\n• Hukuk işlerinin takibi ve operasyonel güvenlik\n• Müşteri ilişkileri ve memnuniyet aktiviteleri\n• Bilgi güvenliği ve IT altyapı çalışmaları\n• İş sağlığı ve güvenliği süreçleri\n• Saklama ve arşiv faaliyetleri"
                    ],
                    [
                        'heading' => 'Yasal Haklarınız',
                        'content' => "KVKK'nın 11. maddesi uyarınca veri sahipleri olarak şu haklara sahipsiniz:\n\n• Veri işlenip işlenmediğini öğrenme\n• Bilgi talep etme\n• Amacını ve uygunluğunu sorgulama\n• Yurt içi/dışı aktarılan kişileri bilme\n• Düzeltilmesini isteme\n• Silinmesini veya yok edilmesini isteme\n• İtiraz etme ve zararın giderilmesini talep etme\n\nBaşvuru Yöntemi: Taleplerinizi yazılı olarak Atakent Mah. Mithatpaşa Cad. Çağla Plaza No:116 İç Kapı No: 18 Ümraniye/İstanbul adresine iletebilirsiniz. Başvurularınız en geç 30 gün içinde sonuçlandırılacaktır."
                    ]
                ]
            ],
            'cerez-politikasi' => [
                'title' => 'Çerez Politikası',
                'subtitle' => 'İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ',
                'date' => '1 Ocak 2026',
                'sections' => [
                    [
                        'heading' => 'Aydınlatma Metni Hakkında',
                        'content' => 'İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ tarafından, çevrimiçi mecralarımızın ziyaret edildiğinde site kullanıcılarının/üyelerin/ziyaretçilerin deneyimini geliştirmek için çerezler (Cookies) kullanılmaktadır. Söz konusu teknolojilerin kullanımı 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") ve şirketimizin tabi olduğu mevzuata uygun şekilde gerçekleştirilmektedir.'
                    ],
                    [
                        'heading' => 'Çerez Türleri ve Amaçları',
                        'content' => "Birinci Taraf Çerezleri: Gezmekte olduğunuz web sitesi tarafından tanımlanır ve sadece bu site tarafından okunabilirler.\n\nÜçüncü Taraf Çerezleri: Analiz hizmeti sunan Google, Yandex gibi diğer organizasyonlar tarafından tanımlanır.\n\nÇerezler aşağıdaki temel amaçlarla kullanılır:\n• İnternet sitesinin çalışması için gerekli temel fonksiyonları gerçekleştirmek.\n• Siteyi analiz etmek ve performans artışı (ziyaretçi sayısı tespiti vb.) sağlamak.\n• İşlevselliği arttırmak ve kullanım kolaylığı tesis etmek (dil tercihi, sosyal medya paylaşımı vb.)."
                    ],
                    [
                        'heading' => 'Kullanılan Çerezler',
                        'content' => "Sosyal Medya Çerezleri: Twitter, FB, Insta, Linkedin ağları üzerinden pazar analizi ve ürün gelişimi için kullanılır.\n\nArama Motoru Analitikleri: Google ve Yandex Analitik araçlarıyla site kullanımının geliştirilmesini sağlar.\n\nTeknik ve Güvenlik Çerezleri: Oturum sürekliliği, yük dengeleme ve dolandırıcılık tespiti için kullanılır.\n\nKişiselleştirme Çerezleri: Dil seçimi, mobil cihaz uyumluluğu ve medya oynatma tercihlerini kaydeder.\n\nGeçerlilik Süreleri: Geçici çerezler tarayıcınızı kapatıncaya kadar geçerlidir. Kalıcı çerezler (2 yıl süreli) ise siz silinceye veya süresi doluncaya kadar ayarlarınızı hatırlamamızı sağlar."
                    ],
                    [
                        'heading' => 'Veri Sahibi Hakları',
                        'content' => "• Kişisel verilerinizin işlenip işlenmediğini öğrenme\n• İşlenmişse buna ilişkin bilgi talep etme\n• İşlenme amacını ve amacına uygunluğu öğrenme\n• Aktarılan üçüncü kişileri bilme\n• Eksik veya yanlışların düzeltilmesini isteme\n• Verilerin silinmesini veya yok edilmesini isteme\n• İşlemlerin aktarılan 3. kişilere bildirilmesi\n• Analiz itirazı ve zararın giderilmesi talebi\n\nBaşvuru ve İletişim: Talepleriniz en geç 30 gün içerisinde ücretsiz olarak sonuçlandırılacaktır. Başvurularınızı şirketimize ait web sitesindeki Başvuru Formunu kullanarak veya yazılı olarak merkez adresimize iletebilirsiniz."
                    ]
                ]
            ]
        ];

        return $documents[$slug] ?? null;
    }

    public function download($slug)
    {
        $doc = $this->getDocumentContent($slug);

        if (!$doc) {
            abort(404, 'Döküman bulunamadı.');
        }

        // Create new Word document
        $phpWord = new PhpWord();
        
        // Set document properties
        $properties = $phpWord->getDocInfo();
        $properties->setCreator('İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LTD. ŞTİ.');
        $properties->setTitle($doc['title']);
        $properties->setSubject($doc['title']);
        $properties->setDescription('Yasal Döküman - ' . $doc['subtitle']);

        // Add section
        $section = $phpWord->addSection([
            'marginTop' => 1440,
            'marginBottom' => 1440,
            'marginLeft' => 1440,
            'marginRight' => 1440,
        ]);

        // Title style
        $phpWord->addFontStyle('titleStyle', [
            'name' => 'Arial',
            'size' => 18,
            'bold' => true,
            'color' => 'EA580C'
        ]);

        // Subtitle style
        $phpWord->addFontStyle('subtitleStyle', [
            'name' => 'Arial',
            'size' => 11,
            'bold' => true,
            'color' => '64748b'
        ]);

        // Heading style
        $phpWord->addFontStyle('headingStyle', [
            'name' => 'Arial',
            'size' => 14,
            'bold' => true,
            'color' => '0F172A'
        ]);

        // Body style
        $phpWord->addFontStyle('bodyStyle', [
            'name' => 'Arial',
            'size' => 11,
            'color' => '475569'
        ]);

        // Add title
        $section->addText(
            $doc['title'],
            'titleStyle',
            ['alignment' => Jc::CENTER, 'spaceAfter' => 240]
        );

        // Add subtitle
        $section->addText(
            $doc['subtitle'],
            'subtitleStyle',
            ['alignment' => Jc::CENTER, 'spaceAfter' => 120]
        );

        // Add date
        $section->addText(
            'Son Güncelleme: ' . $doc['date'],
            ['name' => 'Arial', 'size' => 9, 'italic' => true, 'color' => '94a3b8'],
            ['alignment' => Jc::CENTER, 'spaceAfter' => 480]
        );

        // Add separator line
        $section->addLine([
            'weight' => 1,
            'width' => 450,
            'height' => 0,
            'color' => 'e2e8f0'
        ]);

        $section->addTextBreak(1);

        // Add sections
        foreach ($doc['sections'] as $sec) {
            $section->addText(
                $sec['heading'],
                'headingStyle',
                ['spaceAfter' => 240, 'spaceBefore' => 240]
            );

            // Split content by newlines and add each paragraph
            $paragraphs = explode("\n", $sec['content']);
            foreach ($paragraphs as $paragraph) {
                if (trim($paragraph) !== '') {
                    $section->addText(
                        $paragraph,
                        'bodyStyle',
                        ['alignment' => Jc::BOTH, 'spaceBefore' => 0, 'spaceAfter' => 120, 'lineHeight' => 1.5]
                    );
                }
            }

            $section->addTextBreak(1);
        }

        // Add footer
        $footer = $section->addFooter();
        $footer->addText(
            '© 2026 İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LTD. ŞTİ. Tüm hakları saklıdır.',
            ['name' => 'Arial', 'size' => 8, 'color' => '94a3b8'],
            ['alignment' => Jc::CENTER]
        );

        // Generate filename
        $filename = str_replace(' ', '_', $doc['title']) . '_' . date('Y-m-d') . '.docx';

        // Save to temp file
        $tempFile = tempnam(sys_get_temp_dir(), 'phpword_');
        $objWriter = IOFactory::createWriter($phpWord, 'Word2007');
        $objWriter->save($tempFile);

        // Return download response
        return response()->download($tempFile, $filename, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ])->deleteFileAfterSend(true);
    }
}
