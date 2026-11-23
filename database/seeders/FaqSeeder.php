<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        // Mevcut FAQ'ları temizle
        Faq::truncate();

        $faqs = [
            [
                'question' => 'Saatlikİş.tr nedir?',
                'answer' => 'Saatlikİş.tr, saatlik, günlük ve part-time iş ilanlarını bir araya getiren Türkiye\'nin yeni nesil iş platformudur. Kısa süreli personel ihtiyacı olan işletmeler ile ek gelir arayan bireyleri hızlı ve güvenli şekilde buluşturur. İŞKUR onaylı Özel İstihdam Bürosu\'dur.',
                'category' => 'Genel',
                'is_active' => true,
                'order' => 1,
            ],
            [
                'question' => 'İş arayanlardan ücret alınıyor mu?',
                'answer' => 'Hayır. 4904 sayılı Kanun gereği iş arayanlardan hiçbir ücret alınmaz. Platform tamamen ücretsizdir.',
                'category' => 'Genel',
                'is_active' => true,
                'order' => 2,
            ],
            [
                'question' => 'Nasıl iş bulurum ve başvuruda bulunurum?',
                'answer' => "Mobil uygulamayı veya web sitesini indirin/kayıt olun.\nKonumunuzu açın ve yakınınızdaki ilanları görün.\nBeğendiğiniz ilana \"Başvur\" butonuyla anında başvurun.\nİşveren kabul ederse mesajlaşma başlar.",
                'category' => 'İş Arayanlar',
                'is_active' => true,
                'order' => 3,
            ],
            [
                'question' => 'Hangi tür işler var?',
                'answer' => 'Temizlik (ev/ofis), kurye, bulaşıkçı, garson, depo elemanı, organizasyon/staj, bakım, etkinlik host/hostes, kısa süreli ofis işleri ve daha fazlası.',
                'category' => 'İş Arayanlar',
                'is_active' => true,
                'order' => 4,
            ],
            [
                'question' => 'İlan vermek ücretsiz mi?',
                'answer' => 'Evet, ilk ilan tamamen ücretsizdir. Sonraki ilanlar için panelden fiyatlandırma bilgisine ulaşabilirsiniz.',
                'category' => 'İşverenler',
                'is_active' => true,
                'order' => 5,
            ],
            [
                'question' => 'İlanı nasıl veririm ve ne kadar sürede personel bulurum?',
                'answer' => "Panelden \"Hemen İlan Verin\" butonuna tıklayın. Yapay zeka size ilan metni önerir. Yayınladıktan sonra başvurular anında gelir. Ortalama eşleşme süresi 5 dakikanın altındadır.",
                'category' => 'İşverenler',
                'is_active' => true,
                'order' => 6,
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::create($faq);
        }
    }
}
