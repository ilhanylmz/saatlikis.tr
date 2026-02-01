<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Company;
use App\Models\JobListing;

class SampleJobsSeeder extends Seeder
{
    public function run()
    {
        // Create sample companies
        $companies = [
            [
                'name' => 'Starbucks Türkiye',
                'industry' => 'Restoran & Cafe',
                'short_name' => 'SB',
                'theme_color' => 'bg-green-600',
            ],
            [
                'name' => 'Amazon Türkiye',
                'industry' => 'Lojistik',
                'short_name' => 'AZ',
                'theme_color' => 'bg-orange-500',
            ],
            [
                'name' => 'Yemeksepeti',
                'industry' => 'Kurye & Dağıtım',
                'short_name' => 'YS',
                'theme_color' => 'bg-red-600',
            ],
            [
                'name' => 'Migros',
                'industry' => 'Mağaza & Satış',
                'short_name' => 'MG',
                'theme_color' => 'bg-blue-600',
            ],
            [
                'name' => 'Teknosa',
                'industry' => 'Mağaza & Satış',
                'short_name' => 'TK',
                'theme_color' => 'bg-purple-600',
            ],
        ];

        foreach ($companies as $companyData) {
            $company = Company::create($companyData);

            // Create 2-3 jobs for each company
            $jobCount = rand(2, 3);
            for ($i = 0; $i < $jobCount; $i++) {
                JobListing::create([
                    'company_id' => $company->id,
                    'title' => $this->getJobTitle($company->industry, $i),
                    'description' => $this->getJobDescription($company->name),
                    'work_type' => $company->industry,
                    'location_city' => $this->getRandomCity(),
                    'location_district' => 'Merkez',
                    'hourly_wage' => rand(150, 400),
                    'type' => $this->getRandomType(),
                    'status' => 'active',
                    'posted_at' => now()->subDays(rand(1, 30)),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        echo "Created " . Company::count() . " companies and " . JobListing::count() . " jobs\n";
    }

    private function getJobTitle($industry, $index)
    {
        $titles = [
            'Restoran & Cafe' => ['Barista', 'Garson', 'Kasa Görevlisi'],
            'Lojistik' => ['Depo Sorumlusu', 'Paketleme Elemanı', 'Forklift Operatörü'],
            'Kurye & Dağıtım' => ['Moto Kurye', 'Araç Sürücüsü', 'Dağıtım Elemanı'],
            'Mağaza & Satış' => ['Satış Danışmanı', 'Kasa Görevlisi', 'Reyon Görevlisi'],
        ];

        $industryTitles = $titles[$industry] ?? ['Çalışan', 'Eleman', 'Personel'];
        return $industryTitles[$index % count($industryTitles)];
    }

    private function getJobDescription($companyName)
    {
        return "{$companyName} bünyesinde çalışmak üzere deneyimli ve dinamik ekip arkadaşları arıyoruz. " .
               "Part-time veya full-time çalışma imkanı. Esnek çalışma saatleri. " .
               "Detaylı bilgi için başvurunuzu yapabilirsiniz.";
    }

    private function getRandomCity()
    {
        $cities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Gaziantep'];
        return $cities[array_rand($cities)];
    }

    private function getRandomType()
    {
        $types = ['part-time', 'full-time', 'contract'];
        return $types[array_rand($types)];
    }
}
