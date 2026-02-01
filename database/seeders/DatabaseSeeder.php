<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Company;
use App\Models\JobListing;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Default User
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // 2. Companies
        $trendyol = Company::create([
            'name' => 'Trendyol Go',
            'short_name' => 'TY',
            'industry' => 'Lojistik & E-Ticaret',
            'theme_color' => 'bg-orange-500',
            'logo_path' => 'https://cdn.dsmcdn.com/web/logo/ty-web.svg',
            'banner_path' => 'https://images.unsplash.com/photo-1586191582056-a15cd1039864?auto=format&fit=crop&q=80&w=1200', // Real logistic vibe
        ]);

        $getir = Company::create([
            'name' => 'Getir',
            'short_name' => 'G',
            'industry' => 'Hızlı Teslimat',
            'theme_color' => 'bg-purple-600',
            'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Getir_logo.svg/2560px-Getir_logo.svg.png',
            'banner_path' => 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1200', // Delivery vibe
        ]);

        $starbucks = Company::create([
            'name' => 'Starbucks',
            'short_name' => 'S',
            'industry' => 'Gıda & Kafe',
            'theme_color' => 'bg-green-700',
            'logo_path' => 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png',
            'banner_path' => 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200', // Cafe vibe
        ]);

        $lcw = Company::create([
            'name' => 'LC Waikiki',
            'short_name' => 'LCW',
            'industry' => 'Mağazacılık',
            'theme_color' => 'bg-blue-600',
            'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/LC_Waikiki_logo.svg/2560px-LC_Waikiki_logo.svg.png',
            'banner_path' => 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200', // Retail vibe
        ]);

        $yemeksepeti = Company::create([
            'name' => 'Yemeksepeti',
            'short_name' => 'YS',
            'industry' => 'Food Delivery',
            'theme_color' => 'bg-pink-600',
            'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Yemeksepeti_logo.svg/2560px-Yemeksepeti_logo.svg.png',
            'banner_path' => 'https://images.unsplash.com/photo-1526367790999-015078648402?auto=format&fit=crop&q=80&w=1200', // Order delivery
        ]);

        $migros = Company::create([
            'name' => 'Migros',
            'short_name' => 'M',
            'industry' => 'Perakende',
            'theme_color' => 'bg-orange-600',
            'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Migros_logo.svg/2560px-Migros_logo.svg.png',
            'banner_path' => 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200', // Market vibe
        ]);

        // 3. Job Listings
        JobListing::create([
            'company_id' => $trendyol->id,
            'title' => 'Moto Kurye',
            'category_icon' => '🛵',
            'location_city' => 'Yalova',
            'location_district' => 'Merkez',
            'description' => 'Yalova genelinde hızlı ve güvenli teslimat sağlayacak takım arkadaşları arıyoruz.',
            'hourly_wage' => 250,
            'work_type' => 'Yarı Zamanlı',
            'perks' => ['Günlük Ödeme', 'Bahşiş', 'Esnek'],
            'benefits' => ['Yol Yardımı', 'Kıyafet Desteği', 'Performans Primi'],
            'is_urgent' => true,
        ]);

        JobListing::create([
            'company_id' => $getir->id,
            'title' => 'Depo Elemanı',
            'category_icon' => '📦',
            'location_city' => 'Yalova',
            'location_district' => 'Çiftlikköy',
            'description' => 'Depo düzeni ve ürün hazırlama süreçlerinde görev alacak dikkatli personel arayışımız mevcuttur.',
            'hourly_wage' => 230,
            'work_type' => 'Tam Zamanlı',
            'perks' => ['Yemek', 'Sigorta'],
            'benefits' => ['Özel Sağlık Sigortası', 'Erzak Yardımı'],
        ]);

        JobListing::create([
            'company_id' => $starbucks->id,
            'title' => 'Barista',
            'category_icon' => '☕',
            'location_city' => 'Yalova',
            'location_district' => 'Merkez',
            'description' => 'Kahve tutkusunu misafirlerimize yansıtacak enerjik ekip üyeleri bekliyoruz.',
            'hourly_wage' => 190,
            'work_type' => 'Part-time',
            'perks' => ['Vardiyalı', 'Kahve İkramı'],
            'benefits' => ['Esnek Çalışma', 'Eğitim Desteği'],
            'is_urgent' => true,
        ]);

        JobListing::create([
            'company_id' => $lcw->id,
            'title' => 'Kasiyer',
            'category_icon' => '🏷️',
            'location_city' => 'Yalova',
            'location_district' => 'Armor AVM',
            'description' => 'Mağazacılık sektöründe kariyer hedefleyen, güleryüzlü kasiyer çalışma arkadaşları.',
            'hourly_wage' => 210,
            'work_type' => 'Dönemsel',
            'perks' => ['Prim', 'Yol'],
            'benefits' => ['Personel İndirimi', 'Öğlen Yemeği'],
        ]);

        JobListing::create([
            'company_id' => $yemeksepeti->id,
            'title' => 'Araçlı Kurye',
            'category_icon' => '🚗',
            'location_city' => 'Antalya',
            'location_district' => 'Muratpaşa',
            'description' => 'Kendi aracıyla teslimat yaparak yüksek kazanç elde etmek isteyenler için.',
            'hourly_wage' => 300,
            'work_type' => 'Serbest',
            'perks' => ['Yakıt Desteği', 'Prim'],
            'benefits' => ['Kendi Aracına Kira Desteği'],
            'is_urgent' => true,
        ]);

        JobListing::create([
            'company_id' => $migros->id,
            'title' => 'Reyon Görevlisi',
            'category_icon' => '🛒',
            'location_city' => 'İstanbul',
            'location_district' => 'Ümraniye',
            'description' => 'Market içi düzen ve reyon yönetiminde aktif rol alacak personeller.',
            'hourly_wage' => 200,
            'work_type' => 'Tam Zamanlı',
            'perks' => ['Yemek Kartı'],
            'benefits' => ['Alışveriş Çeki', 'Yılda 2 Maaş İkramiye'],
        ]);

        // Add some more random ones for volume
        for ($i=0; $i < 20; $i++) { 
             $icons = ['📦', '🛎️', '💼', '📊', '🏗️', '🧹', '🍽️'];
             JobListing::create([
                'company_id' => rand(1, 6),
                'title' => ['Paketleme Elemanı', 'Garson', 'Hostes', 'Anketör'][rand(0, 3)],
                'category_icon' => $icons[rand(0, count($icons)-1)],
                'location_city' => ['Yalova', 'İstanbul', 'Bursa', 'İzmir'][rand(0, 3)],
                'location_district' => 'Merkez',
                'description' => 'Günlük çalışma imkanı ile anında kazanç.',
                'hourly_wage' => rand(180, 280),
                'work_type' => 'Günlük',
                'perks' => ['Hızlı Ödeme'],
                'benefits' => ['Yol', 'Yemek'],
                'is_urgent' => rand(0, 5) == 1,
            ]);
        }

        // Call other seeders
        $this->call([
            JobSettingsSeeder::class,
        ]);
    }
}
