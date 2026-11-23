<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class JobService
{
    private const CATEGORY_TRANSLATIONS = [
        'warehouse' => 'Depo & Lojistik',
        'restaurant' => 'Restoran & Cafe',
        'delivery' => 'Kurye & Dağıtım',
        'tech' => 'Teknoloji',
        'retail' => 'Mağaza & Satış',
        'event' => 'Etkinlik & Fuar',
        'service' => 'Hizmet',
        'creative' => 'Yaratıcı',
        'technical' => 'Teknik',
        'general' => 'Genel Başvuru',
        'cleaning' => 'Temizlik',
        'construction' => 'İnşaat',
        'food' => 'Gıda & Mutfak',
        'other' => 'Diğer',
        'office' => 'Ofis & Yönetim',
        'hospitality' => 'Konaklama & Turizm',
        'healthcare' => 'Sağlık',
        'education' => 'Eğitim',
        'marketing' => 'Pazarlama',
        'sales' => 'Satış',
    ];

    private const JOB_TYPE_TRANSLATIONS = [
        'specific_days' => 'Belirli Günler',
        'one_time' => 'Tek Seferlik İş',
        'steady' => 'Sabit İş',
        'full_time' => 'Tam Zamanlı',
        'part_time' => 'Yarı Zamanlı',
    ];

    public function translateCategory(string $category): string
    {
        return self::CATEGORY_TRANSLATIONS[strtolower($category)] ?? ucfirst($category);
    }

    public function translateJobType(string $type): string
    {
        return self::JOB_TYPE_TRANSLATIONS[$type] ?? 'Dönemsel İş';
    }

    public function getJobsData(): array
    {
        try {
            $settings = \App\Models\Setting::where('key', 'job_data_source')->first();

            $config = $this->resolveConfig($settings);

            return $this->fetchFromApi($config);
        } catch (\Exception $e) {
            Log::error('getJobsData error: ' . $e->getMessage());
            return $this->fetchFromApi([
                'api_endpoint' => 'https://panel.saatlikis.tr/api/jobs',
                'api_key' => null,
            ]);
        }
    }

    private function resolveConfig($settings): array
    {
        $default = [
            'data_source' => 'api',
            'api_endpoint' => 'https://panel.saatlikis.tr/api/jobs',
            'api_key' => null,
        ];

        if (!$settings) {
            return $default;
        }

        $config = $settings->value;

        if (is_string($config)) {
            $config = json_decode($config, true);
        }

        return is_array($config) ? $config : $default;
    }

    public function fetchFromApi(array $config): array
    {
        $cacheKey = 'jobs_api_data';
        $cacheDuration = 300; // 5 dakika

        $cachedData = Cache::get($cacheKey);
        if ($cachedData !== null) {
            return $cachedData;
        }

        try {
            $headers = ['Accept' => 'application/json'];
            if (!empty($config['api_key'])) {
                $headers['Authorization'] = 'Bearer ' . $config['api_key'];
            }

            $allJobs = [];
            $currentPage = 1;
            $lastPage = 1;

            // Tüm sayfaları fetch et
            do {
                $endpoint = $config['api_endpoint'];
                $separator = strpos($endpoint, '?') !== false ? '&' : '?';
                // stable=1: backend konumsuz isteklerde ilanları her istekte
                // yeniden karıştırıyor; sayfalar birbirini tutmuyordu. Bu
                // parametreyle sıra sabitleniyor (panel.saatlikis.tr).
                $endpoint .= $separator . 'stable=1&page=' . $currentPage;

                $response = Http::timeout(10)
                    ->connectTimeout(5)
                    ->withHeaders($headers)
                    ->get($endpoint);

                if (!$response->successful()) {
                    Log::error('API request failed', ['status' => $response->status(), 'page' => $currentPage]);
                    break;
                }

                $data = $response->json();
                
                // İlanları topla
                if (isset($data['data']) && is_array($data['data'])) {
                    $allJobs = array_merge($allJobs, $data['data']);
                }

                // Meta bilgisinden total sayfa sayısını al
                if (isset($data['meta']['last_page'])) {
                    $lastPage = $data['meta']['last_page'];
                }

                $currentPage++;
                
                // Sonsuz döngüye girmeyi önle
                if ($currentPage > 10) { // Maksimum 10 sayfa
                    break;
                }

            } while ($currentPage <= $lastPage);

            // Aynı ilan birden fazla sayfada gelebiliyor (sitede ilanlar iki
            // kez görünüyordu); ilan numarasına göre teke indir, ilk geleni tut.
            $fetchedCount = count($allJobs);
            $uniqueJobs = [];
            foreach ($allJobs as $job) {
                $id = $job['id'] ?? null;
                if ($id === null) {
                    $uniqueJobs[] = $job;
                    continue;
                }
                $uniqueJobs['id_' . $id] ??= $job;
            }
            $allJobs = array_values($uniqueJobs);

            $normalizedData = ['data' => $allJobs];
            
            // Log ile API'den gelen ilan sayısını görelim
            Log::info('API Response - All Pages', [
                'total_jobs_fetched' => $fetchedCount,
                'duplicates_removed' => $fetchedCount - count($allJobs),
                'unique_jobs' => count($allJobs),
                'pages_fetched' => $currentPage - 1,
                'last_page' => $lastPage
            ]);
            
            Cache::put($cacheKey, $normalizedData, $cacheDuration);
            return $normalizedData;

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            Log::error('API timeout/connection error', ['message' => $e->getMessage()]);
            return ['data' => []];
        } catch (\Exception $e) {
            Log::error('API error', ['message' => $e->getMessage()]);
            return ['data' => []];
        }
    }

    private function normalizeApiResponse($data): array
    {
        $normalizedData = ['data' => []];

        if (is_array($data)) {
            if (isset($data[0])) {
                $normalizedData = ['data' => $data];
            } elseif (isset($data['data']) && is_array($data['data'])) {
                $normalizedData = $data;
            } elseif (!empty($data)) {
                $normalizedData = ['data' => [$data]];
            }
        }

        return $normalizedData;
    }

    public function parseLocationFromAddress(array &$job): void
    {
        if ((empty($job['city_name']) || empty($job['district_name'])) && !empty($job['address'])) {
            $address = $job['address'];
            
            // Türkiye şehir listesi (en yaygın olanlar)
            $cities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep',
                'Kocaeli', 'Mersin', 'Diyarbakır', 'Eskişehir', 'Samsun', 'Trabzon', 'Kayseri',
                'Denizli', 'Sakarya', 'Muğla', 'Tekirdağ', 'Balıkesir', 'Manisa', 'Malatya',
                'Erzurum', 'Hatay', 'Aydın', 'Edirne', 'Çanakkale', 'Bolu', 'Düzce', 'Yalova',
                'Afyonkarahisar', 'Aksaray', 'Amasya', 'Artvin', 'Bartın', 'Batman', 'Bayburt',
                'Bilecik', 'Bingöl', 'Bitlis', 'Burdur', 'Çankırı', 'Çorum', 'Elazığ', 'Erzincan',
                'Giresun', 'Gümüşhane', 'Hakkari', 'Iğdır', 'Isparta', 'Kahramanmaraş', 'Karabük',
                'Karaman', 'Kars', 'Kastamonu', 'Kırıkkale', 'Kırklareli', 'Kırşehir', 'Kilis',
                'Mardin', 'Muş', 'Nevşehir', 'Niğde', 'Ordu', 'Osmaniye', 'Rize', 'Siirt',
                'Sinop', 'Sivas', 'Şanlıurfa', 'Şırnak', 'Tokat', 'Tunceli', 'Uşak', 'Van',
                'Yozgat', 'Zonguldak'];
            
            // "İlçe/Şehir" formatını bul (örn: "Beykoz/İstanbul", "Güzelbahçe/İzmir")
            if (preg_match('/(\p{Lu}\p{Ll}+(?:\p{Ll})*)\s*\/\s*(\p{Lu}\p{Ll}+(?:\p{Ll})*)/u', $address, $matches)) {
                $potentialDistrict = $matches[1];
                $potentialCity = $matches[2];
                
                // Şehir listesinde var mı kontrol et
                foreach ($cities as $city) {
                    if (mb_strtolower($potentialCity) === mb_strtolower($city)) {
                        if (empty($job['district_name'])) {
                            $job['district_name'] = $potentialDistrict;
                        }
                        if (empty($job['city_name'])) {
                            $job['city_name'] = $city; // Doğru yazımı kullan
                        }
                        return;
                    }
                }
            }
            
            // Virgülle ayrılmış parçalarda şehir adı ara
            $parts = array_map('trim', explode(',', $address));
            
            foreach ($cities as $city) {
                foreach ($parts as $i => $part) {
                    // Tam eşleşme veya "34805 Beykoz/İstanbul" gibi içinde geçme
                    if (mb_stripos($part, $city) !== false) {
                        if (empty($job['city_name'])) {
                            $job['city_name'] = $city;
                        }
                        
                        // İlçeyi bul - slash'tan önceki kısım veya bir önceki parça
                        if (empty($job['district_name'])) {
                            // "Beykoz/İstanbul" formatı
                            if (preg_match('/(\p{Lu}\p{Ll}+(?:\p{Ll})*)\s*\//u', $part, $dm)) {
                                $job['district_name'] = $dm[1];
                            }
                            // Bir önceki parçada ilçe olabilir
                            elseif ($i > 0) {
                                $prevPart = trim($parts[$i - 1]);
                                // Sayı ile başlamayan, tek kelimelik veya iki kelimelik yer adı
                                if (preg_match('/^(\p{Lu}\p{Ll}+(?:\s+\p{Lu}\p{Ll}+)?)$/u', $prevPart)) {
                                    $job['district_name'] = $prevPart;
                                }
                            }
                        }
                        return;
                    }
                }
            }
        }
    }

    public function mapJobData(array $job): array
    {
        $id = $job['id'] ?? 0;
        $title = $job['title'] ?? 'İsimsiz İlan';
        $titleSlug = Str::slug($title) ?: 'ilan';
        $brandName = $job['employer_brand_name'] ?? $job['employer_name'] ?? 'firma';
        $brandSlug = Str::slug($brandName) ?: 'firma';
        $slug = $titleSlug . '-' . $id;
        // SEO-friendly full path: /ilanlar/{brand}/{title-slug}
        $detailUrl = "/ilanlar/{$brandSlug}/{$titleSlug}-{$id}";

        $this->parseLocationFromAddress($job);

        // Konum bilgisi yoksa address'ten kısa bir gösterim oluştur
        $locationCity = $job['city_name'] ?? '';
        $locationDistrict = $job['district_name'] ?? '';
        
        // Şehir adını doğru Türkçe karşılığına normalize et
        if (!empty($locationCity)) {
            $normalizedCity = $this->normalizeCityName($locationCity);
            if ($normalizedCity) {
                $locationCity = $normalizedCity;
            }
        }
        
        // Hala boşsa address'ten ilk anlamlı parçayı al
        if (empty($locationCity) && empty($locationDistrict) && !empty($job['address'])) {
            $addrParts = array_map('trim', explode(',', $job['address']));
            // Türkiye, Bölgesi gibi genel terimleri filtrele
            $filtered = array_filter($addrParts, function($p) {
                $lower = mb_strtolower(trim($p));
                return $lower !== 'türkiye' && $lower !== 'turkey' && !str_contains($lower, 'bölgesi');
            });
            // Son anlamlı parçayı ilçe olarak kullan
            if (count($filtered) >= 2) {
                $vals = array_values($filtered);
                $locationDistrict = $vals[0]; // İlk parça genelde mahalle/semt
            } elseif (count($filtered) === 1) {
                $locationDistrict = array_values($filtered)[0];
            }
        }

        // Ücret bilgisini API'den gelen veriye göre belirle
        $ratePeriod = $job['rate_period'] ?? 'hourly'; // hourly, daily, monthly
        $rateLabel = $job['rate_label'] ?? 'Saatlik Ücret';
        $rateUnit = $job['rate_unit'] ?? '/saat';
        $periodRate = $job['period_rate'] ?? 0;
        $hourlyRate = $job['hourly_rate'] ?? 0;
        
        // Gerçek ücret ve gösterim şeklini belirle
        $displayWage = 0;
        $wageLabel = '';
        $wagePeriod = '';
        
        switch ($ratePeriod) {
            case 'monthly':
                $displayWage = $periodRate;
                $wageLabel = 'Aylık';
                $wagePeriod = 'ay';
                break;
            case 'daily':
                $displayWage = $periodRate;
                $wageLabel = 'Günlük';
                $wagePeriod = 'gün';
                break;
            case 'hourly':
            default:
                $displayWage = $hourlyRate;
                $wageLabel = 'Saatlik';
                $wagePeriod = 'saat';
                break;
        }

        return [
            'id' => $id,
            'slug' => $slug,
            'detail_url' => $detailUrl,
            'title' => $title,
            'description' => $job['description'] ?? '',
            'hourly_wage' => $displayWage, // Artık dönem bazlı ücret
            'wage_label' => $wageLabel, // Yeni: Aylık/Günlük/Saatlik
            'wage_period' => $wagePeriod, // Yeni: ay/gün/saat
            'rate_period' => $ratePeriod, // API'den gelen orijinal
            'actual_hourly_rate' => $hourlyRate, // Gerçek saatlik ücret (hesaplamalar için)
            'work_type' => $this->translateCategory($job['category'] ?? 'other'),
            'job_type_label' => $this->translateJobType($job['job_type'] ?? ''),
            'category' => $job['category'] ?? 'other',
            'location_city' => $locationCity,
            'location_district' => $locationDistrict,
            'address' => $job['address'] ?? null,
            'latitude' => $job['latitude'] ?? null,
            'longitude' => $job['longitude'] ?? null,
            'created_at' => $job['created_at'] ?? now()->toDateTimeString(),
            'company' => [
                'name' => Str::title($job['employer_brand_name'] ?? $job['employer_name'] ?? 'Şirket'),
                'logo_path' => $job['employer_photo_url'] ?? null,
                'rating' => $job['employer_rating'] ?? 4.8,
                'review_count' => $job['employer_reviews_count'] ?? 150,
            ],
            'application' => [
                'app' => $job['can_apply_via_app'] ?? false,
                'phone' => $job['can_apply_via_phone'] ?? false,
                'phone_number' => $job['application_phone'] ?? null,
            ],
            'experience_level' => $job['experience_level_label'] ?? '',
            'work_date' => $job['display_date'] ?? $job['work_date'] ?? $job['start_date'] ?? null,
            'start_time' => $this->formatTime($job['start_time'] ?? null),
            'end_time' => $this->formatTime($job['end_time'] ?? null),
            'is_urgent' => $job['is_urgent'] ?? false,
            'workers_needed' => $job['workers_needed'] ?? null,
            'gender_preference' => $job['gender_preference_label'] ?? null,
            'payment_type' => $job['payment_type_label'] ?? null,
        ];
    }

    private function formatTime($time): ?string
    {
        if (!$time) return null;
        // Already in HH:MM:SS or HH:MM format
        if (preg_match('/^\d{2}:\d{2}(:\d{2})?$/', $time)) {
            return $time;
        }
        // Try to parse as datetime
        try {
            return \Carbon\Carbon::parse($time)->format('H:i:s');
        } catch (\Exception $e) {
            return $time;
        }
    }

    /**
     * API'den gelen şehir adını doğru Türkçe karşılığına normalize eder.
     * Örn: "Izmir" → "İzmir", "Istanbul" → "İstanbul"
     */
    private function normalizeCityName(string $apiCity): ?string
    {
        $normalized = mb_strtolower(trim($apiCity), 'UTF-8');
        $map = [
            'ı' => 'i', 'ş' => 's', 'ç' => 'c', 'ğ' => 'g',
            'ü' => 'u', 'ö' => 'o', 'â' => 'a', 'î' => 'i', 'û' => 'u',
        ];
        $normalized = strtr($normalized, $map);

        $cities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep',
            'Kocaeli', 'Mersin', 'Diyarbakır', 'Eskişehir', 'Samsun', 'Trabzon', 'Kayseri',
            'Denizli', 'Sakarya', 'Muğla', 'Tekirdağ', 'Balıkesir', 'Manisa', 'Malatya',
            'Erzurum', 'Hatay', 'Aydın', 'Edirne', 'Çanakkale', 'Bolu', 'Düzce', 'Yalova',
            'Afyonkarahisar', 'Aksaray', 'Amasya', 'Artvin', 'Bartın', 'Batman', 'Bayburt',
            'Bilecik', 'Bingöl', 'Bitlis', 'Burdur', 'Çankırı', 'Çorum', 'Elazığ', 'Erzincan',
            'Giresun', 'Gümüşhane', 'Hakkari', 'Iğdır', 'Isparta', 'Kahramanmaraş', 'Karabük',
            'Karaman', 'Kars', 'Kastamonu', 'Kırıkkale', 'Kırklareli', 'Kırşehir', 'Kilis',
            'Mardin', 'Muş', 'Nevşehir', 'Niğde', 'Ordu', 'Osmaniye', 'Rize', 'Siirt',
            'Sinop', 'Sivas', 'Şanlıurfa', 'Şırnak', 'Tokat', 'Tunceli', 'Uşak', 'Van',
            'Yozgat', 'Zonguldak', 'Adıyaman', 'Ağrı', 'Ardahan', 'Kütahya'];

        foreach ($cities as $city) {
            $cityNorm = strtr(mb_strtolower($city, 'UTF-8'), $map);
            if ($cityNorm === $normalized) {
                return $city;
            }
        }
        return null;
    }
}
