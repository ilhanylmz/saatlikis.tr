<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Faq;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $faqs = [
            [
                'question' => 'Saatlik İş tam olarak nedir?',
                'answer' => 'Saatlik İş; işverenlerin belirli saat aralıkları için ilan açabildiği, iş arayanların ise konumuna ve müsaitliğine göre bu ilanlara başvurabildiği saatlik iş ilan platformudur.',
                'order' => 1,
                'is_active' => true
            ],
            [
                'question' => 'İşveren olarak nasıl ilan verebilirim?',
                'answer' => 'Ücretsiz hesap oluşturduktan sonra İlan Ver butonuna tıklayarak ilanınızı kolayca oluşturabilirsiniz. İlan oluştururken; iş tanımı, tarih, saat aralığı, ücret ve konum bilgilerini girmeniz yeterlidir. Oluşturulan ilanlar, editör onayından geçtikten sonra yayına alınır ve iş arayanların başvurusuna açılır.',
                'order' => 2,
                'is_active' => true
            ],
            [
                'question' => 'İş arayanlar nasıl başvuru yapar?',
                'answer' => 'İş arayanlar ücretsiz üye olur, konumuna en yakın ilanları görüntüler ve uygun olanlara tek tıkla başvuru yapar.',
                'order' => 3,
                'is_active' => true
            ],
            [
                'question' => 'Üyelik ücretsiz mi?',
                'answer' => 'İş arayanlar için platform tamamen ücretsizdir. İşverenler için ise farklı ihtiyaçlara yönelik ilan ve görünürlük seçenekleri sunulur.',
                'order' => 4,
                'is_active' => true
            ],
            [
                'question' => 'Saatlik İş kimler için uygundur?',
                'answer' => 'Belirli saatlerde iş gücüne ihtiyaç duyan veya esnek çalışmak isteyen herkes için uygundur.',
                'order' => 5,
                'is_active' => true
            ]
        ];

        foreach ($faqs as $faq) {
            Faq::create($faq);
        }
    }
}
