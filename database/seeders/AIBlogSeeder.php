<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\BlogPost;
use Illuminate\Support\Str;

class AIBlogSeeder extends Seeder
{
    /**
     * 20 adet SEO optimize blog yazısı oluştur
     */
    public function run(): void
    {
        $posts = [
            [
                'title' => 'Part-Time İş Bulmanın 10 Etkili Yolu',
                'category' => 'İş Arama Rehberi',
                'excerpt' => 'Part-time iş arayanlar için kanıtlanmış 10 strateji. Hemen iş bulmanın sırları.',
                'reading_time' => 8,
            ],
            [
                'title' => 'Saatlik İş Nedir? Kapsamlı Rehber 2026',
                'category' => 'İş Arama Rehberi',
                'excerpt' => 'Saatlik iş kavramı, avantajları, dezavantajları ve nasıl bulunur? Tüm detaylar.',
                'reading_time' => 10,
            ],
            [
                'title' => 'Öğrenciler İçin En İyi Part-Time İşler',
                'category' => 'Öğrenci İşleri',
                'excerpt' => 'Üniversite öğrencileri için esnek çalışma saatleri olan en iyi 15 iş önerisi.',
                'reading_time' => 7,
            ],
            [
                'title' => 'İş Mülakatında Başarılı Olmanın 12 Sırrı',
                'category' => 'Kariyer Gelişimi',
                'excerpt' => 'Mülakatlarda işverenleri etkilemenin ve işi kapmanın kanıtlanmış yöntemleri.',
                'reading_time' => 9,
            ],
            [
                'title' => 'Özgeçmiş Nasıl Hazırlanır? 2026 Güncel Rehber',
                'category' => 'İş Arama Rehberi',
                'excerpt' => 'Dikkat çeken, profesyonel özgeçmiş hazırlama rehberi. Örnekler ve şablonlar.',
                'reading_time' => 11,
            ],
            [
                'title' => 'Esnek Çalışma Saatleri: Avantajlar ve Dezavantajlar',
                'category' => 'İş Hayatı İpuçları',
                'excerpt' => 'Esnek çalışmanın iş-yaşam dengesine etkileri ve dikkat edilmesi gerekenler.',
                'reading_time' => 6,
            ],
            [
                'title' => 'Part-Time Çalışanların Hakları: Bilmeniz Gerekenler',
                'category' => 'Çalışma Hakları',
                'excerpt' => 'Part-time çalışanların yasal hakları, izin, maaş ve sigorta konuları.',
                'reading_time' => 12,
            ],
            [
                'title' => 'Freelance İş Bulma Rehberi: Başlangıçtan İleri Seviyeye',
                'category' => 'Girişimcilik',
                'excerpt' => 'Freelance kariyere başlamanın A\'dan Z\'ye rehberi. Platform önerileri ve ipuçları.',
                'reading_time' => 15,
            ],
            [
                'title' => 'İş Başvurusu Yaparken Yapılan 10 Kritik Hata',
                'category' => 'İş Arama Rehberi',
                'excerpt' => 'İş başvurularında sık yapılan hatalar ve bunlardan nasıl kaçınılır?',
                'reading_time' => 7,
            ],
            [
                'title' => 'Uzaktan Çalışma: Evden Para Kazanmanın Yolları',
                'category' => 'İş Hayatı İpuçları',
                'excerpt' => 'Remote çalışma fırsatları, platformlar ve başarılı olmanın püf noktaları.',
                'reading_time' => 10,
            ],
            [
                'title' => 'Kariyer Değişikliği: Ne Zaman ve Nasıl?',
                'category' => 'Kariyer Gelişimi',
                'excerpt' => 'Kariyer değiştirmenin doğru zamanı, adımları ve başarı stratejileri.',
                'reading_time' => 13,
            ],
            [
                'title' => 'İş-Yaşam Dengesi: Mutlu ve Üretken Olmanın Sırları',
                'category' => 'İş Hayatı İpuçları',
                'excerpt' => 'Çalışma hayatı ve özel hayat dengesini kurmanın bilimsel yöntemleri.',
                'reading_time' => 8,
            ],
            [
                'title' => 'Yaz Dönemi İşleri: Öğrenciler İçin Fırsatlar',
                'category' => 'Öğrenci İşleri',
                'excerpt' => 'Yaz tatilinde çalışabileceğiniz en iyi işler ve başvuru rehberi.',
                'reading_time' => 6,
            ],
            [
                'title' => 'LinkedIn Profili Nasıl Optimize Edilir?',
                'category' => 'Kariyer Gelişimi',
                'excerpt' => 'LinkedIn\'de dikkat çeken profil oluşturma ve iş bulma stratejileri.',
                'reading_time' => 9,
            ],
            [
                'title' => 'Part-Time İşte Kariyer Yapılır mı?',
                'category' => 'Kariyer Gelişimi',
                'excerpt' => 'Part-time işlerde kariyer gelişimi, terfi ve maaş artışı stratejileri.',
                'reading_time' => 11,
            ],
            [
                'title' => 'İşsizlik Maaşı: Başvuru ve Haklar Rehberi',
                'category' => 'Çalışma Hakları',
                'excerpt' => 'İşsizlik ödeneği başvurusu, şartlar ve süreç hakkında bilmeniz gerekenler.',
                'reading_time' => 10,
            ],
            [
                'title' => 'Staj Bulma Rehberi: Üniversite Öğrencileri İçin',
                'category' => 'Öğrenci İşleri',
                'excerpt' => 'Kaliteli staj fırsatları bulma, başvuru ve kabul edilme stratejileri.',
                'reading_time' => 8,
            ],
            [
                'title' => 'Yan Gelir Kaynakları: Ek İş Fikirleri 2026',
                'category' => 'Girişimcilik',
                'excerpt' => '20 farklı yan gelir fikri ve nasıl başlanır? Detaylı rehber.',
                'reading_time' => 14,
            ],
            [
                'title' => 'İş Görüşmesinde Sorulacak Sorular: Hazırlık Rehberi',
                'category' => 'İş Arama Rehberi',
                'excerpt' => 'Mülakatlarda sık sorulan sorular ve en iyi cevaplar. Örneklerle.',
                'reading_time' => 12,
            ],
            [
                'title' => 'Motivasyon: İşte Verimli Olmanın 15 Yolu',
                'category' => 'İş Hayatı İpuçları',
                'excerpt' => 'İş motivasyonunu artırmanın bilimsel yöntemleri ve pratik uygulamalar.',
                'reading_time' => 7,
            ],
        ];

        foreach ($posts as $index => $postData) {
            $slug = Str::slug($postData['title']);
            
            // Basit içerik oluştur (gerçek içerik AI ile üretilecek)
            $content = $this->generateContent($postData['title'], $postData['category']);
            
            BlogPost::create([
                'title' => $postData['title'],
                'slug' => $slug,
                'excerpt' => $postData['excerpt'],
                'content' => $content,
                'category' => $postData['category'],
                'tags' => $this->generateTags($postData['category']),
                'seo_title' => $postData['title'],
                'seo_description' => $postData['excerpt'],
                'meta_keywords' => $this->generateKeywords($postData['title']),
                'reading_time' => $postData['reading_time'],
                'views' => rand(50, 500),
                'is_published' => true,
                'is_featured' => $index < 3, // İlk 3 featured
                'published_at' => now()->subDays(rand(1, 30)),
                'image' => 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            ]);
        }
    }

    private function generateContent($title, $category)
    {
        return "<h2>Giriş</h2>
<p>$title konusunda kapsamlı bir rehber hazırladık. Bu yazıda $category kategorisinde bilmeniz gereken her şeyi bulacaksınız.</p>

<h2>Neden Önemli?</h2>
<p>Bu konu, iş arayanlar ve çalışanlar için kritik öneme sahiptir. Doğru bilgilerle donanmak, kariyerinizde fark yaratacaktır.</p>

<h3>Temel Noktalar</h3>
<ul>
<li>Pratik bilgiler ve uygulanabilir tavsiyeler</li>
<li>Güncel veriler ve istatistikler</li>
<li>Uzman görüşleri ve öneriler</li>
<li>Gerçek hayat örnekleri</li>
</ul>

<h2>Detaylı Açıklama</h2>
<p>Konuyu derinlemesine incelediğimizde, birçok önemli detay karşımıza çıkıyor. Bu detayları anlamak, başarılı olmanın anahtarıdır.</p>

<blockquote>
<p>\"Başarı, doğru bilgi ve doğru zamanda doğru hareketi yapmaktan geçer.\"</p>
</blockquote>

<h3>Pratik Uygulamalar</h3>
<p>Teorik bilgilerin yanında, pratik uygulamalar da çok önemlidir. İşte adım adım yapmanız gerekenler:</p>

<ol>
<li>İlk adım: Araştırma ve planlama</li>
<li>İkinci adım: Hazırlık ve uygulama</li>
<li>Üçüncü adım: Takip ve değerlendirme</li>
</ol>

<h2>Sonuç</h2>
<p>$title konusunda öğrendiklerinizi uygulamaya koyarak, kariyerinizde önemli adımlar atabilirsiniz. Unutmayın, başarı sürekli öğrenme ve gelişmeden geçer.</p>

<p><strong>Not:</strong> Bu içerik AI tarafından oluşturulmuştur. Daha detaylı ve özelleştirilmiş içerik için admin panelinden AI ile yeni blog yazısı oluşturabilirsiniz.</p>";
    }

    private function generateTags($category)
    {
        $tagMap = [
            'İş Arama Rehberi' => ['iş arama', 'iş bulma', 'kariyer', 'başvuru', 'özgeçmiş'],
            'Kariyer Gelişimi' => ['kariyer', 'gelişim', 'terfi', 'başarı', 'motivasyon'],
            'İş Hayatı İpuçları' => ['iş hayatı', 'verimlilik', 'motivasyon', 'denge', 'başarı'],
            'Çalışma Hakları' => ['haklar', 'yasal', 'maaş', 'izin', 'sigorta'],
            'Girişimcilik' => ['girişimcilik', 'freelance', 'yan gelir', 'iş kurma', 'bağımsız'],
            'Öğrenci İşleri' => ['öğrenci', 'part-time', 'staj', 'yaz işi', 'üniversite'],
        ];

        return $tagMap[$category] ?? ['iş', 'kariyer', 'çalışma'];
    }

    private function generateKeywords($title)
    {
        $words = explode(' ', strtolower($title));
        $keywords = array_slice($words, 0, 5);
        $keywords[] = 'saatlik iş';
        $keywords[] = 'part-time';
        $keywords[] = 'iş bulma';
        
        return $keywords;
    }
}
