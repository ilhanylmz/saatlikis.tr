<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PageContent;

class PageContentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $contents = [
            // HOME PAGE
            [
                'page_key' => 'home',
                'section_key' => 'hero',
                'content' => [
                    'title' => 'İşin <span class="text-[#FF5A3C] font-semibold">Saati</span> Geldi!',
                    'subtitle' => 'İhtiyacın olan gün ve saat için ilan ver. <br class="hidden md:block" /> <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Konumuna en yakın adaylarla</span> hızlıca buluş.',
                ],
            ],
            [
                'page_key' => 'home',
                'section_key' => 'cta',
                'content' => [
                    'title' => 'İşletmenizi Büyütmeye Hazır mısınız?',
                    'subtitle' => 'En iyi adaylara saniyeler içinde ulaşın.',
                    'button_text' => 'Ücretsiz İlan Ver',
                ],
            ],
            
            // LISTINGS PAGE
            [
                'page_key' => 'listings',
                'section_key' => 'hero',
                'content' => [
                    'title' => 'Size En Uygun İşi Keşfedin',
                    'subtitle' => 'Binlerce saatlik ve part-time iş ilanı arasından filtrelerinizi kullanın.',
                ],
            ],

            // LEGAL PAGES
            [
                'page_key' => 'legal-terms',
                'section_key' => 'content',
                'content' => [
                    'title' => 'Kullanım Koşulları',
                    'body' => "Saatlik İş platformuna hoş geldiniz. Bu platformu kullanarak aşağıdaki kullanım koşullarını kabul etmiş sayılırsınız:\n\n1. Hesap Güvenliği: Hesabınızın güvenliğinden siz sorumlusunuz.\n2. İlan Kuralları: Yanıltıcı veya yasal olmayan ilanlar yayınlanamaz.\n3. Hizmet Kullanımı: Platform amacı dışında kullanılamaz.",
                ],
            ],
            [
                'page_key' => 'privacy-policy',
                'section_key' => 'content',
                'content' => [
                    'title' => 'Gizlilik Politikası',
                    'body' => "Verilerinizin gizliliği bizim için en öncelikli konudur.\n\n- Toplanan Veriler: E-posta ve kullanıcı profil bilgileri.\n- Kullanım Amacı: Size daha iyi hizmet sunmak ve iletişimi sağlamak.\n- Paylaşım: Verileriniz üçüncü şahıslarla rızanız dışında paylaşılmaz.",
                ],
            ],
            [
                'page_key' => 'kvkk',
                'section_key' => 'content',
                'content' => [
                    'title' => 'KVKK Metni',
                    'body' => "Kişisel verileriniz kanun çerçevesinde korunmaktadır...",
                ],
            ],
            [
                'page_key' => 'aydinlatma-metni',
                'section_key' => 'content',
                'content' => [
                    'title' => 'Aydınlatma Metni',
                    'body' => "Veri işleme süreçlerimiz hakkında bilgilendirme...",
                ],
            ],
            [
                'page_key' => 'cookie-policy',
                'section_key' => 'content',
                'content' => [
                    'title' => 'Çerez Politikası',
                    'body' => "Sitemizde kullanılan çerezler hakkında detaylı bilgi...",
                ],
            ],
        ];

        foreach ($contents as $item) {
            PageContent::updateOrCreate(
                ['page_key' => $item['page_key'], 'section_key' => $item['section_key']],
                ['content' => $item['content'], 'is_active' => true]
            );
        }
    }
}
