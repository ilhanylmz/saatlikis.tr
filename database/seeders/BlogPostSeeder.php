<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\BlogPost;
use Illuminate\Support\Str;

class BlogPostSeeder extends Seeder
{
    public function run(): void
    {
        $posts = [
            [
                'title' => 'Saatlik İş Nasıl Bulunur? | 2025 Güncel ve Pratik Rehber',
                'excerpt' => '2025 yılında saatlik iş bulmak artık sadece ilan sitelerinde dolaşmak değil; doğru platformda, doğru konumda ve doğru saat aralığında görünmek anlamına geliyor.',
                'content' => '
                    <p>2025 yılında saatlik iş bulmak artık sadece ilan sitelerinde dolaşmak değil; doğru platformda, doğru konumda ve doğru saat aralığında görünmek anlamına geliyor. Özellikle saatlik ve part-time işler, klasik iş arama yöntemlerine göre çok daha hızlı sonuç veriyor.</p>
                    <p>Bu rehberde, evine yakın saatlik işi nasıl daha kolay ve hızlı bulabileceğini adım adım anlatıyoruz.</p>
                    
                    <h2>1️⃣ Doğru Platformu Kullanın</h2>
                    <p>Saatlik iş ilanları her platformda aynı hızda sonuç vermez. Genel iş siteleri yerine, saatlik ve part-time ilanlara özel platformlar tercih edilmelidir.</p>
                    <p>Konum bazlı çalışan platformlar sayesinde:</p>
                    <ul>
                        <li>Evine yakın ilanları görürsün</li>
                        <li>Gereksiz başvurularla vakit kaybetmezsin</li>
                        <li>İşverenle daha hızlı eşleşirsin</li>
                    </ul>
                    <p><strong>👉 Saatlik iş ilanları için özel olarak geliştirilen Saatlik İş, bu noktada en hızlı çözümlerden biridir.</strong></p>

                    <h2>2️⃣ Profilini Net ve Kısa Tut</h2>
                    <p>Saatlik işverenler uzun CV okumaz. Aradıkları şey nettir: ne zaman, nerede ve hangi işi yapabileceğin.</p>
                    <p>Profilinde mutlaka şunlar yer almalı:</p>
                    <ul>
                        <li>Çalışabileceğin saat aralıkları</li>
                        <li>Bulunduğun konum</li>
                        <li>Daha önce yaptığın benzer işler</li>
                        <li>Kısa ve anlaşılır bir açıklama</li>
                    </ul>
                    <p><em>Net profil = daha fazla geri dönüş.</em></p>

                    <h2>3️⃣ Esnek Ol, Deneyim Kazan</h2>
                    <p>İlk başta “en iyi işi” beklemek yerine, deneyim kazandıracak ilanlara da açık olmak uzun vadede avantaj sağlar. Saatlik işler, düzenli çalışma fırsatlarına açılan bir kapı olabilir.</p>
                    <p>Birçok işveren:</p>
                    <ul>
                        <li>Önce saatlik çalışır</li>
                        <li>Memnun kalırsa tekrar çağırır</li>
                        <li>Uzun süreli çalışmaya dönebilir</li>
                    </ul>

                    <h2>4️⃣ Konumuna Yakın İlanları Takip Et</h2>
                    <p>Saatlik işlerde mesafe çok kritiktir. Ulaşımı zor olan işler genelde tercih edilmez. Konumuna göre ilan gösteren platformlar sayesinde yol süresini kısaltırsın ve gün içinde birden fazla işe başvurabilirsin.</p>

                    <h2>5️⃣ Bildirimleri Açık Tut</h2>
                    <p>Saatlik işler genelde hızlı dolar. Yeni ilanlardan anında haberdar olmak büyük avantaj sağlar. Bildirimleri açık tutarak ilk başvuranlar arasında olabilir ve işverenin dikkatini daha kolay çekebilirsin.</p>

                    <div class="bg-orange-50 p-8 rounded-[2rem] border border-orange-100 mt-12">
                        <h3 class="text-orange-950 font-black mb-4">Saatlik İş Bulmanın En Pratik Yolu</h3>
                        <p>Saatlik ve part-time iş arıyorsan, klasik yöntemlerle vakit kaybetmene gerek yok. Saatlik İş ile konumuna yakın ilanları görür, uygun saatleri seçerek hızlıca buluşursun.</p>
                        <p class="mt-4 font-bold">👉 <a href="https://heyorbis.com" class="text-orange-600 underline">heyorbis.com</a> üzerinden ücretsiz kayıt ol ve ilanları hemen incele.</p>
                    </div>
                ',
                'category' => 'İş Arama Rehberi',
                'image' => 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80&auto=format&fit=crop',
                'author' => 'Saatlik İş Editör',
                'tags' => ['saatlik iş', 'iş arama', 'kariyer', '2025'],
                'is_published' => true,
                'published_at' => now(),
            ],
            [
                'title' => 'Part-Time Çalışırken Verimliliği Artırmanın 5 Yolu',
                'excerpt' => 'Sınırlı zamanda maksimum iş çıkarmak bir sanattır. Part-time çalışanlar için zaman yönetimi ipuçlarını derledik.',
                'content' => '
                    <p>Part-time çalışmak, zamanı en verimli şekilde kullanmayı gerektirir. İşte verimliliğinizi artıracak 5 strateji:</p>
                    <h3>1. Öncelik Sıralaması Yapın</h3>
                    <p>Günün en önemli işlerini ilk saatlerde tamamlamaya çalışın. Beyninizin en taze olduğu anları en zor görevlere ayırmak, part-time çalışma sürenizin sonunda kendinizi daha tatmin olmuş hissetmenizi sağlar.</p>
                    <h3>2. Dikkat Dağıtıcıları Uzaklaştırın</h3>
                    <p>Çalışma saatlerinizde telefon bildirimlerini kapatmak odaklanmanızı sağlar. Sadece 4 saatlik bir mesainiz varsa, bunun 1 saatini sosyal medyada geçirmek iş verimliliğinizi %25 oranında düşürür.</p>
                    <h3>3. Mola Vermeyi Unutmayın</h3>
                    <p>Kısa ve etkili molalar zihninizi taze tutar. Pomodoro tekniği (25 dk çalışma, 5 dk mola) part-time çalışanlar için oldukça etkili bir yöntemdir.</p>
                    <blockquote>Zamanınızı yönetemezseniz, zaman sizi yönetir. Esnek çalışmada özdisiplin her şeydir.</blockquote>
                ',
                'category' => 'Kariyer Gelişimi',
                'image' => 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80&auto=format&fit=crop',
                'author' => 'Saatlik İş Editör',
                'tags' => ['verimlilik', 'zaman yönetimi', 'part-time'],
                'is_published' => true,
                'published_at' => now()->subDays(1),
            ],
            [
                'title' => 'Öğrenciler İçin En İyi Saatlik İş Seçenekleri',
                'excerpt' => 'Ders programını aksatmadan para kazanmak isteyen öğrenciler için en popüler saatlik işleri inceledik.',
                'content' => '
                    <p>Öğrencilik hayatı hem sosyal aktiviteler hem de ders yoğunluğu ile doludur. İşte bu tempoya en uygun işler:</p>
                    <ul>
                        <li><strong>Restoran ve Cafe personeli:</strong> Akşam saatleri ve hafta sonları için idealdir.</li>
                        <li><strong>Etkinlik ve Fuar hostesliği:</strong> Günlük yüksek kazanç sağlar.</li>
                        <li><strong>Moto kurye ve Paket servis:</strong> Kendi saati seçme esnekliği sunar.</li>
                        <li><strong>Özel Ders:</strong> Bilginizi kazanca dönüştürmenin en prestijli yolu.</li>
                    </ul>
                    <p>Öğrenciyken çalışmak sadece maddi kazanç değil, aynı zamanda mezuniyet sonrası iş hayatı için müthiş bir network sağlar.</p>
                ',
                'category' => 'İş Hayatı İpuçları',
                'image' => 'https://images.unsplash.com/photo-1523240715639-99a8080ffed1?w=1200&q=80&auto=format&fit=crop',
                'author' => 'Saatlik İş Editör',
                'tags' => ['öğrenci', 'part-time', 'saatlik iş'],
                'is_published' => true,
                'published_at' => now()->subDays(2),
            ]
        ];

        foreach ($posts as $postData) {
            $postData['slug'] = Str::slug($postData['title']);
            BlogPost::updateOrCreate(
                ['slug' => $postData['slug']],
                $postData
            );
        }
    }
}
