<?php

namespace App\Http\Controllers;

use App\Models\JobListing;
use App\Models\BlogPost;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JobController extends Controller
{
    private function translateCategory($category)
    {
        $translations = [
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
            'sales' => 'Satış'
        ];

        return $translations[strtolower($category)] ?? ucfirst($category);
    }

    private function getJobsData()
    {
        // SADECE API'DEN VERİ ÇEK
        try {
            $settings = \App\Models\Setting::where('key', 'job_data_source')->first();
            
            if ($settings) {
                $config = $settings->value;
                
                // Eğer string ise JSON decode et
                if (is_string($config)) {
                    $config = json_decode($config, true);
                }
                
                // Eğer hala array değilse varsayılan API config kullan
                if (!is_array($config)) {
                    $config = [
                        'data_source' => 'api',
                        'api_endpoint' => 'https://panel.saatlikis.tr/api/jobs',
                        'api_key' => null
                    ];
                }
            } else {
                // Settings yoksa varsayılan API config
                $config = [
                    'data_source' => 'api',
                    'api_endpoint' => 'https://panel.saatlikis.tr/api/jobs',
                    'api_key' => null
                ];
            }
            
            \Illuminate\Support\Facades\Log::info('Fetching jobs from API only', [
                'api_endpoint' => $config['api_endpoint'] ?? 'N/A'
            ]);
            
            return $this->getApiJobs($config);
            
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('getJobsData error: ' . $e->getMessage());
            // Hata durumunda bile API'den çekmeyi dene
            return $this->getApiJobs([
                'api_endpoint' => 'https://panel.saatlikis.tr/api/jobs',
                'api_key' => null
            ]);
        }
    }

    private function getDatabaseJobs()
    {
        try {
            $jobs = \App\Models\JobListing::with('company')
                ->where(function($query) {
                    // Status kolonu varsa aktif olanları getir
                    try {
                        $query->where('status', 'active');
                    } catch (\Exception $e) {
                        // Status kolonu yoksa tümünü getir
                    }
                })
                ->orderBy('created_at', 'desc')
                ->limit(50)
                ->get();

            // If no jobs in database, return empty array (don't use mock data)
            if ($jobs->isEmpty()) {
                \Illuminate\Support\Facades\Log::info('No jobs in database');
                return ['data' => []];
            }

            $formattedJobs = $jobs->map(function($job) {
                return [
                    'id' => $job->id,
                    'title' => $job->title,
                    'description' => $job->description ?? '',
                    'hourly_rate' => $job->hourly_wage ?? 0,
                    'category' => $job->work_type ?? 'general',
                    'city_name' => $job->location_city ?? '',
                    'district_name' => $job->location_district ?? '',
                    'address' => $job->location ?? null,
                    'employer_name' => $job->company->name ?? 'Şirket',
                    'employer_photo_url' => $job->company->logo_path ?? null,
                    'work_date' => $job->posted_at ? $job->posted_at->format('Y-m-d') : now()->format('Y-m-d'),
                    'start_time' => '09:00',
                    'end_time' => '17:00',
                    'created_at' => $job->created_at->toIso8601String(),
                    'employer_rating' => 4.5,
                    'employer_reviews_count' => 100,
                    'latitude' => null,
                    'longitude' => null,
                    'requirements' => []
                ];
            })->toArray();

            return ['data' => $formattedJobs];
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('getDatabaseJobs error: ' . $e->getMessage());
            return ['data' => []];
        }
    }

    private function getApiJobs($config)
    {
        // Cache kullanma - her zaman fresh data
        try {
            $headers = ['Accept' => 'application/json'];
            
            // API key varsa ekle
            if (!empty($config['api_key'])) {
                $headers['Authorization'] = 'Bearer ' . $config['api_key'];
            }
            
            \Illuminate\Support\Facades\Log::info('Fetching jobs from API', [
                'endpoint' => $config['api_endpoint'],
                'has_api_key' => !empty($config['api_key'])
            ]);
            
            $response = \Illuminate\Support\Facades\Http::timeout(30)
                ->withHeaders($headers)
                ->withoutVerifying()
                ->get($config['api_endpoint']);
            
            if ($response->successful()) {
                $data = $response->json();
                
                \Illuminate\Support\Facades\Log::info('API Response received', [
                    'status' => $response->status(),
                    'count' => is_array($data) ? (isset($data['data']) ? count($data['data']) : count($data)) : 0
                ]);
                
                // API yanıtını normalize et
                if (is_array($data)) {
                    if (isset($data[0])) {
                        return ['data' => $data];
                    } elseif (isset($data['data']) && is_array($data['data'])) {
                        return $data;
                    } elseif (empty($data)) {
                        return ['data' => []];
                    } else {
                        return ['data' => [$data]];
                    }
                }
                
                return ['data' => []];
            }
            
            \Illuminate\Support\Facades\Log::error('API request failed', [
                'status' => $response->status(),
                'endpoint' => $config['api_endpoint']
            ]);
            
            return ['data' => []];
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error("Jobs API Error", [
                'message' => $e->getMessage(),
                'endpoint' => $config['api_endpoint']
            ]);
            return ['data' => []];
        }
    }

    private function getMockJobs()
    {
        // Real company logos from Wikimedia Commons
        $companyLogos = [
            'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/200px-Amazon_logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/200px-Google_2015_logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/200px-Facebook_f_logo_%282019%29.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/200px-Microsoft_logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/200px-Apple_logo_black.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/200px-Netflix_2015_logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/200px-Logo_NIKE.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Adidas_logo.svg/200px-Adidas_logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/200px-McDonald%27s_Golden_Arches.svg.png',
            'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/200px-Starbucks_Corporation_Logo_2011.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Android_O_Preview_Logo.png/200px-Android_O_Preview_Logo.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Airbnb_Logo_B%C3%A9lo.svg/200px-Airbnb_Logo_B%C3%A9lo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Coca-Cola_logo.svg/200px-Coca-Cola_logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Pepsi_logo_2014.svg/200px-Pepsi_logo_2014.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Spotify_logo_with_text.svg/200px-Spotify_logo_with_text.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/200px-H%26M-Logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Zara_Logo.svg/200px-Zara_Logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Ikea_logo.svg/200px-Ikea_logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/200px-MasterCard_Logo.svg.png',
        ];

        $companyNames = [
            'Amazon Türkiye', 'Google Istanbul', 'Meta Turkey', 'Microsoft Türkiye', 'Apple Store',
            'Netflix Turkey', 'Nike Store', 'Adidas Türkiye', 'McDonald\'s', 'Starbucks',
            'Android Development', 'Airbnb Turkey', 'Coca-Cola', 'Pepsi Türkiye', 'Spotify',
            'H&M Türkiye', 'Zara Store', 'IKEA Turkey', 'Visa Europe', 'Mastercard'
        ];

        // Real coordinates for Istanbul districts
        $istanbulLocations = [
            ['district' => 'Kadıköy', 'lat' => 40.9900, 'lng' => 29.0250],
            ['district' => 'Beşiktaş', 'lat' => 41.0422, 'lng' => 29.0100],
            ['district' => 'Şişli', 'lat' => 41.0602, 'lng' => 28.9887],
            ['district' => 'Beyoğlu', 'lat' => 41.0370, 'lng' => 28.9857],
            ['district' => 'Üsküdar', 'lat' => 41.0226, 'lng' => 29.0200],
            ['district' => 'Bakırköy', 'lat' => 40.9833, 'lng' => 28.8667],
            ['district' => 'Maltepe', 'lat' => 40.9333, 'lng' => 29.1333],
            ['district' => 'Ataşehir', 'lat' => 40.9833, 'lng' => 29.1167],
            ['district' => 'Kartal', 'lat' => 40.9000, 'lng' => 29.1833],
            ['district' => 'Pendik', 'lat' => 40.8764, 'lng' => 29.2331],
        ];

        $mockJobs = [];
        $categories = ['warehouse', 'restaurant', 'delivery', 'retail', 'event', 'cleaning', 'tech', 'office'];
        $titles = ['Depo Sorumlusu', 'Garson', 'Moto Kurye', 'Satış Temsilcisi', 'Host/Hostes', 'Temizlik Görevlisi', 'Teknik Destek', 'Ofis Asistanı'];
       
        for ($i = 1; $i <= 50; $i++) {
            $catIndex = ($i - 1) % count($categories);
            $logoIndex = ($i - 1) % count($companyLogos);
            $locationIndex = ($i - 1) % count($istanbulLocations);
            $location = $istanbulLocations[$locationIndex];
            
            $mockJobs[] = [
                'id' => $i,
                'title' => $titles[$catIndex % count($titles)] . ' Aranıyor',
                'description' => 'Mock iş ilanı açıklaması.',
                'hourly_rate' => 200 + ($i * 5),
                'category' => $categories[$catIndex],
                'city_name' => 'İstanbul',
                'district_name' => $location['district'],
                'address' => $location['district'] . ', İstanbul',
                'employer_name' => $companyNames[$logoIndex],
                'employer_photo_url' => $companyLogos[$logoIndex],
                'work_date' => now()->addDays($i)->format('Y-m-d'),
                'start_time' => '09:00',
                'end_time' => '17:00',
                'created_at' => now()->subHours($i)->toIso8601String(),
                'employer_rating' => 4.5,
                'employer_reviews_count' => 10 + $i,
                'latitude' => $location['lat'],
                'longitude' => $location['lng'],
                'requirements' => []
            ];
        }
        
        return ['data' => $mockJobs];
    }

    private function parseLocationFromAddress(&$job)
    {
        // Fix: Parse address if city/district is missing (API bug workaround)
        if ((empty($job['city_name']) || empty($job['district_name'])) && !empty($job['address'])) {
            $parts = array_map('trim', explode(',', $job['address']));
            $count = count($parts);
            
            // Heuristic address parsing
            // Check from end: Country -> Region -> City -> District
            $cityIndex = -1;
            
            // Iterate backwards to find City
            for ($i = $count - 1; $i >= 0; $i--) {
                $part = $parts[$i];
                
                // Skip Country
                if (strtolower($part) === 'türkiye' || strtolower($part) === 'turkey') continue;
                
                // Skip Regions (containing "Bölgesi")
                if (str_contains($part, 'Bölgesi') || str_contains($part, 'Region')) continue;
                
                // Found City (first non-country, non-region part from end)
                $cityIndex = $i;
                break;
            }
            
            if ($cityIndex !== -1) {
                // Set City if missing
                if (empty($job['city_name'])) {
                    $job['city_name'] = $parts[$cityIndex];
                }
                
                // Set District if missing (part before City)
                if (empty($job['district_name']) && $cityIndex > 0) {
                    $job['district_name'] = $parts[$cityIndex - 1];
                }
            }
        }
    }

    private function translateJobType($type)
    {
        $translations = [
            'specific_days' => 'Belirli Günler',
            'one_time' => 'Tek Seferlik İş',
            'steady' => 'Sabit İş',
            'full_time' => 'Tam Zamanlı',
            'part_time' => 'Yarı Zamanlı',
        ];

        return $translations[$type] ?? 'Dönemsel İş';
    }

    private function mapJobData($job)
    {
        $id = $job['id'];
        $title = $job['title'];
        $slug = \Illuminate\Support\Str::slug($title) . '-' . $id;

        // Apply fix for missing location data
        $this->parseLocationFromAddress($job);

        return [
            'id' => $id,
            'slug' => $slug,
            'title' => $title,
            'description' => $job['description'],
            'hourly_wage' => $job['hourly_rate'],
            'work_type' => $this->translateCategory($job['category']),
            'job_type_label' => $this->translateJobType($job['job_type'] ?? ''), 
            'category' => $job['category'],
            'location_city' => $job['city_name'],
            'location_district' => $job['district_name'],
            'address' => $job['address'] ?? null,
            'latitude' => $job['latitude'] ?? null,
            'longitude' => $job['longitude'] ?? null,
            'created_at' => $job['created_at'],
            'company' => [
                'name' => \Illuminate\Support\Str::title($job['employer_brand_name'] ?? $job['employer_name']),
                'logo_path' => $job['employer_photo_url'],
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
            'start_time' => $job['start_time'],
            'end_time' => $job['end_time'],
        ];
    }

    public function home()
    {
        $apiData = $this->getJobsData();

        $featuredJobs = collect([]);
        $categories = collect([]);

        if ($apiData && !empty($apiData['data'])) {
            $allJobs = collect($apiData['data']);
            
            \Illuminate\Support\Facades\Log::info('Home page jobs loaded', [
                'total_jobs' => $allJobs->count()
            ]);
            
            // Get latest 50 jobs for featured section
            $featuredJobs = $allJobs->sortByDesc('created_at')
                ->take(50)
                ->map(fn($job) => $this->mapJobData($job));

            // Extract categories and counts
            $categories = $allJobs->groupBy('category')
                ->map(function ($jobs, $name) {
                    return [
                        'original_name' => $name,
                        'name' => $this->translateCategory($name),
                        'count' => number_format($jobs->count()),
                        'value' => $name,
                    ];
                })->values();
        } else {
            \Illuminate\Support\Facades\Log::info('No jobs available for home page');
        }
        // Fetch Dynamic Page Content
        $pageContents = \App\Models\PageContent::where('page_key', 'home')->get()->keyBy('section_key');
        
        $homeData = [
            'hero' => $pageContents['hero']->content ?? [
                'title' => 'İşin <span class="text-[#FF5A3C] font-semibold">Saati</span> Geldi!',
                'subtitle' => 'İhtiyacın olan gün ve saat için ilan ver. <br class="hidden md:block" /> <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Konumuna en yakın adaylarla</span> hızlıca buluş.',
                'button_primary' => 'Hemen İş Bul',
                'button_secondary' => 'İlan Ver',
                'stats' => [
                    ['label' => 'Aktif İlan', 'value' => '2.500+'],
                    ['label' => 'Kayıtlı Aday', 'value' => '10.000+']
                ]
            ],
            'cta' => $pageContents['cta']->content ?? [
                'title' => 'İşletmenizi Büyütmeye Hazır mısınız?',
                'subtitle' => 'En iyi adaylara saniyeler içinde ulaşın.',
                'button_text' => 'Ücretsiz İlan Ver'
            ]
        ];

        $latestPosts = BlogPost::published()->latest('published_at')->take(3)->get();

        // Fetch active FAQs
        $faqs = \App\Models\Faq::active()->ordered()->get();

        return Inertia::render('Welcome', [
            'pageData' => $homeData,
            'featuredJobs' => $featuredJobs->values()->all(),
            'categories' => $categories->all(),
            'latestPosts' => $latestPosts,
            'faqs' => $faqs,
            'canLogin' => \Illuminate\Support\Facades\Route::has('login'),
            'canRegister' => \Illuminate\Support\Facades\Route::has('register'),
        ]);
    }

    public function index(Request $request)
    {
        $apiData = $this->getJobsData();
        
        $jobsData = collect([]);
        $availableCategories = [];
        $availableCities = [];
        
        if ($apiData && !empty($apiData['data'])) {
            $jobsData = collect($apiData['data']);
            
            \Illuminate\Support\Facades\Log::info('Listings page jobs loaded', [
                'total_jobs' => $jobsData->count()
            ]);
            
            // Extract unique categories and cities BEFORE filtering
            $availableCategories = $jobsData->pluck('category')->unique()->values()->map(function($cat) {
                return [
                    'label' => $this->translateCategory($cat),
                    'value' => $cat
                ];
            })->all();
            
            $availableCities = $jobsData->pluck('city_name')->unique()->values()->all();

            // Apply Filters (Fix: Support both 'search' and 'q' for backward compatibility/home search)
            $searchTerm = $request->input('search') ?: $request->input('q');
            if ($searchTerm) {
                $search = strtolower($searchTerm);
                $jobsData = $jobsData->filter(function($job) use ($search) {
                    return str_contains(strtolower($job['title']), $search) || 
                           str_contains(strtolower($job['employer_name']), $search);
                });
            }
            
            // Supporting both 'city' and 'loc' from home search
            $cityParam = $request->input('city') ?: $request->input('loc');
            if ($cityParam) {
                $jobsData = $jobsData->filter(fn($job) => $job['city_name'] == $cityParam);
            }

            // District filter
            if ($request->filled('district')) {
                $district = $request->district;
                $jobsData = $jobsData->filter(fn($job) => $job['district_name'] == $district);
            }

            if ($request->filled('category')) {
                $category = $request->category;
                $jobsData = $jobsData->filter(fn($job) => $job['category'] == $category);
            }

            if ($request->filled('urgent')) {
                // Mocking urgency: maybe based on a field or just latest for now if NO explicit field
                // For demonstration, let's assume jobs with specific IDs or categories are urgent 
                // In real app, this would be $job['is_urgent']
                $jobsData = $jobsData->filter(fn($job) => $job['id'] % 5 === 0);
            }

            if ($request->filled('wage')) {
                $minWage = (int)$request->wage;
                $jobsData = $jobsData->filter(fn($job) => $job['hourly_rate'] >= $minWage);
            }

            // Map data
            $jobsData = $jobsData->map(fn($job) => $this->mapJobData($job));

            // Apply Sorting
            $sort = $request->input('sort', 'latest');
            switch ($sort) {
                case 'oldest':
                    $jobsData = $jobsData->sortBy('created_at');
                    break;
                case 'wage_desc':
                    $jobsData = $jobsData->sortByDesc('hourly_wage');
                    break;
                case 'wage_asc':
                    $jobsData = $jobsData->sortBy('hourly_wage');
                    break;
                case 'latest':
                default:
                    $jobsData = $jobsData->sortByDesc('created_at');
                    break;
            }
        }

        // Manual Pagination logic
        $perPage = 15;
        $currentPage = (int)$request->input('page', 1);
        
        // If a specific job is selected, ensure it's in the results
        $selectedJobId = $request->input('selected');
        $selectedJob = null;
        
        if ($selectedJobId && $apiData) {
            $allJobs = collect($apiData['data']);
            $selectedJobData = $allJobs->firstWhere('id', (int)$selectedJobId);
            
            if ($selectedJobData) {
                $selectedJob = $this->mapJobData($selectedJobData);
                
                // Check if selected job is already in filtered results
                $isInResults = $jobsData->contains('id', (int)$selectedJobId);
                
                if (!$isInResults) {
                    // Add selected job to the beginning of results
                    $jobsData = collect([$selectedJob])->merge($jobsData);
                }
            }
        }
        
        $total = $jobsData->count();
        $lastPage = max(1, ceil($total / $perPage));
        
        // Ensure current page is within bounds
        $currentPage = max(1, min($currentPage, $lastPage));
        
        $pagedData = $jobsData->values()->slice(($currentPage - 1) * $perPage, $perPage)->all();

        // Build simple pagination links for Inertia
        $links = [];
        
        // Previous link
        $links[] = [
            'url' => $currentPage > 1 ? route('jobs.index', array_merge($request->query(), ['page' => $currentPage - 1])) : null,
            'label' => '&laquo; Önceki',
            'active' => false
        ];

        // Page numbers
        for ($i = 1; $i <= $lastPage; $i++) {
            if ($lastPage > 7) {
                // Show first, last, and pages around current
                if ($i == 1 || $i == $lastPage || ($i >= $currentPage - 1 && $i <= $currentPage + 1)) {
                    $links[] = [
                        'url' => route('jobs.index', array_merge($request->query(), ['page' => $i])),
                        'label' => (string)$i,
                        'active' => $currentPage === $i
                    ];
                } elseif ($i == 2 && $currentPage > 3) {
                    $links[] = ['url' => null, 'label' => '...', 'active' => false];
                } elseif ($i == $lastPage - 1 && $currentPage < $lastPage - 2) {
                    $links[] = ['url' => null, 'label' => '...', 'active' => false];
                }
            } else {
                $links[] = [
                    'url' => route('jobs.index', array_merge($request->query(), ['page' => $i])),
                    'label' => (string)$i,
                    'active' => $currentPage === $i
                ];
            }
        }

        // Next link
        $links[] = [
            'url' => $currentPage < $lastPage ? route('jobs.index', array_merge($request->query(), ['page' => $currentPage + 1])) : null,
            'label' => 'Sonraki &raquo;',
            'active' => false
        ];

        $pageContents = \App\Models\PageContent::where('page_key', 'listings')->get()->keyBy('section_key');
        $listingsData = [
            'hero' => $pageContents['hero']->content ?? [
                'title' => 'Size En Uygun İşi Keşfedin',
                'subtitle' => 'Binlerce saatlik ve part-time iş ilanı arasından filtrelerinizi kullanın.'
            ]
        ];

        return Inertia::render('Listings', [
            'pageData' => $listingsData,
            'jobs' => [
                'data' => array_values($pagedData),
                'total' => $total,
                'current_page' => $currentPage,
                'last_page' => $lastPage,
                'links' => $links,
            ],
            'filters' => $request->only(['search', 'city', 'district', 'category', 'wage', 'urgent', 'sort']),
            'availableCategories' => $availableCategories ?? [],
            'availableCities' => $availableCities ?? [],
        ]);
    }

    public function show($idOrSlug)
    {
        $apiData = $this->getJobsData();
        
        if (!$apiData || empty($apiData['data'])) {
            abort(404);
        }

        $allJobs = collect($apiData['data']);

        // Try to find by ID first, then by slug
        $jobRaw = $allJobs->firstWhere('id', $idOrSlug);
        
        if (!$jobRaw) {
            $jobRaw = $allJobs->first(function($item) use ($idOrSlug) {
                $slug = \Illuminate\Support\Str::slug($item['title']) . '-' . $item['id'];
                return $slug === $idOrSlug;
            });
        }

        if (!$jobRaw) {
            abort(404);
        }

        // Apply fix for missing location data
        $this->parseLocationFromAddress($jobRaw);

        // Get Similar Jobs (Same category, but not the current job)
        $similarJobs = $allJobs->filter(function($item) use ($jobRaw) {
            return $item['category'] === $jobRaw['category'] && $item['id'] !== $jobRaw['id'];
        })->take(3)->map(fn($j) => $this->mapJobData($j))->values()->all();

        $job = (object)[
            'id' => $jobRaw['id'],
            'title' => $jobRaw['title'],
            'description' => $jobRaw['description'],
            'hourly_wage' => $jobRaw['hourly_rate'],
            'work_type' => $this->translateCategory($jobRaw['category']),
            'location_city' => $jobRaw['city_name'],
            'location_district' => $jobRaw['district_name'],
            'address' => $jobRaw['address'] ?? null,
            'latitude' => $jobRaw['latitude'] ?? null,
            'longitude' => $jobRaw['longitude'] ?? null,
            'requirements' => isset($jobRaw['requirements']) && is_array($jobRaw['requirements']) ? $jobRaw['requirements'] : [],
            'created_at' => $jobRaw['created_at'],
            'company' => (object)[
                'name' => $jobRaw['employer_name'],
                'logo_path' => $jobRaw['employer_photo_url'] ?? null,
                'industry' => $this->translateCategory($jobRaw['category']),
                'rating' => $jobRaw['employer_rating'] ?? 0,
            ],
            'work_date' => $jobRaw['work_date'],
            'start_time' => $jobRaw['start_time'],
            'end_time' => $jobRaw['end_time'],
            'benefits' => [],
            'seo_description' => \Illuminate\Support\Str::limit(strip_tags($jobRaw['description']), 160),
        ];

        return Inertia::render('Jobs/Show', [
            'job' => $job,
            'similarJobs' => $similarJobs
        ]);
    }

    public function legalPage($slug)
    {
        $pageKey = $slug; 
        $content = \App\Models\PageContent::where('page_key', $pageKey)->where('section_key', 'content')->first();
        
        $defaults = [
            'legal-terms' => [
                'title' => 'Kullanım Koşulları',
                'body' => "Platformumuzu kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız..."
            ],
            'privacy-policy' => [
                'title' => 'Gizlilik Politikası',
                'body' => "Verilerinizin güvenliği bizim için önemlidir..."
            ]
        ];

        $pageData = $content ? $content->content : ($defaults[$pageKey] ?? ['title' => 'Sayfa Bulunamadı', 'body' => 'İçerik henüz eklenmemiş.']);

        return Inertia::render('LegalPage', [
            'pageData' => $pageData
        ]);
    }
}
