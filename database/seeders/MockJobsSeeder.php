<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\JobListing;
use App\Models\Company;

class MockJobsSeeder extends Seeder
{
    public function run()
    {
        // Önce mevcut mock ilanları temizle
        JobListing::where('title', 'LIKE', '%Aranıyor')->delete();
        
        // Şirketler oluştur
        $companies = [
            ['name' => 'Amazon Türkiye', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/200px-Amazon_logo.svg.png'],
            ['name' => 'Google Istanbul', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/200px-Google_2015_logo.svg.png'],
            ['name' => 'Meta Turkey', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/200px-Facebook_f_logo_%282019%29.svg.png'],
            ['name' => 'Microsoft Türkiye', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/200px-Microsoft_logo.svg.png'],
            ['name' => 'Apple Store', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/200px-Apple_logo_black.svg.png'],
            ['name' => 'Netflix Turkey', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/200px-Netflix_2015_logo.svg.png'],
            ['name' => 'Nike Store', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/200px-Logo_NIKE.svg.png'],
            ['name' => 'Adidas Türkiye', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Adidas_logo.svg/200px-Adidas_logo.svg.png'],
            ['name' => 'McDonald\'s', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/200px-McDonald%27s_Golden_Arches.svg.png'],
            ['name' => 'Starbucks', 'logo_path' => 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/200px-Starbucks_Corporation_Logo_2011.svg.png'],
        ];

        $createdCompanies = [];
        foreach ($companies as $companyData) {
            $createdCompanies[] = Company::firstOrCreate(
                ['name' => $companyData['name']],
                ['logo_path' => $companyData['logo_path']]
            );
        }

        // İstanbul lokasyonları
        $locations = [
            ['city' => 'İstanbul', 'district' => 'Kadıköy', 'lat' => 40.9900, 'lng' => 29.0250],
            ['city' => 'İstanbul', 'district' => 'Beşiktaş', 'lat' => 41.0422, 'lng' => 29.0100],
            ['city' => 'İstanbul', 'district' => 'Şişli', 'lat' => 41.0602, 'lng' => 28.9887],
            ['city' => 'İstanbul', 'district' => 'Beyoğlu', 'lat' => 41.0370, 'lng' => 28.9857],
            ['city' => 'İstanbul', 'district' => 'Üsküdar', 'lat' => 41.0226, 'lng' => 29.0200],
            ['city' => 'İstanbul', 'district' => 'Bakırköy', 'lat' => 40.9833, 'lng' => 28.8667],
            ['city' => 'İstanbul', 'district' => 'Maltepe', 'lat' => 40.9333, 'lng' => 29.1333],
            ['city' => 'İstanbul', 'district' => 'Ataşehir', 'lat' => 40.9833, 'lng' => 29.1167],
            ['city' => 'İstanbul', 'district' => 'Kartal', 'lat' => 40.9000, 'lng' => 29.1833],
            ['city' => 'İstanbul', 'district' => 'Pendik', 'lat' => 40.8764, 'lng' => 29.2331],
        ];

        // İş kategorileri ve başlıklar
        $jobTypes = [
            ['type' => 'Depo & Lojistik', 'title' => 'Depo Sorumlusu Aranıyor'],
            ['type' => 'Restoran & Cafe', 'title' => 'Garson Aranıyor'],
            ['type' => 'Kurye & Dağıtım', 'title' => 'Moto Kurye Aranıyor'],
            ['type' => 'Mağaza & Satış', 'title' => 'Satış Temsilcisi Aranıyor'],
            ['type' => 'Etkinlik & Fuar', 'title' => 'Host/Hostes Aranıyor'],
            ['type' => 'Temizlik', 'title' => 'Temizlik Görevlisi Aranıyor'],
            ['type' => 'Teknoloji', 'title' => 'Teknik Destek Aranıyor'],
            ['type' => 'Ofis & Yönetim', 'title' => 'Ofis Asistanı Aranıyor'],
        ];

        // 50 mock ilan oluştur
        for ($i = 0; $i < 50; $i++) {
            $company = $createdCompanies[$i % count($createdCompanies)];
            $location = $locations[$i % count($locations)];
            $jobType = $jobTypes[$i % count($jobTypes)];
            
            JobListing::create([
                'title' => $jobType['title'],
                'description' => "Bu pozisyon için deneyimli ve çalışkan adaylar arıyoruz. Part-time çalışma imkanı sunuyoruz.",
                'company_id' => $company->id,
                'work_type' => $jobType['type'],
                'location_city' => $location['city'],
                'location_district' => $location['district'],
                'location' => $location['district'] . ', ' . $location['city'],
                'hourly_wage' => 200 + ($i * 5),
                'posted_at' => now()->subHours($i),
                'status' => 'active',
            ]);
        }

        $this->command->info('✅ 50 mock ilan başarıyla oluşturuldu!');
        $this->command->info('💡 Bu ilanlar admin panelden düzenlenebilir.');
    }
}
