<?php

namespace App\Http\Controllers;

use App\Models\JobListing;
use App\Models\BlogPost;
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

    private function mapJobData($job)
    {
        $id = $job['id'];
        $title = $job['title'];
        $slug = \Illuminate\Support\Str::slug($title) . '-' . $id;

        return [
            'id' => $id,
            'slug' => $slug,
            'title' => $title,
            'description' => $job['description'],
            'hourly_wage' => $job['hourly_rate'],
            'work_type' => $this->translateCategory($job['category']),
            'category' => $job['category'],
            'location_city' => $job['city_name'],
            'location_district' => $job['district_name'],
            'latitude' => $job['latitude'] ?? null,
            'longitude' => $job['longitude'] ?? null,
            'created_at' => $job['created_at'],
            'company' => [
                'name' => $job['employer_name'],
                'logo_path' => $job['employer_photo_url'],
                'rating' => $job['employer_rating'] ?? 4.8,
                'review_count' => $job['employer_reviews_count'] ?? 150,
            ],
            'work_date' => $job['work_date'],
            'start_time' => $job['start_time'],
            'end_time' => $job['end_time'],
        ];
    }

    public function home()
    {
        $apiData = \Illuminate\Support\Facades\Cache::remember('api_jobs_data', 600, function() {
            try {
                $response = \Illuminate\Support\Facades\Http::timeout(5)->withoutVerifying()->get('https://panel.saatlikis.tr/api/jobs');
                return $response->successful() ? $response->json() : null;
            } catch (\Exception $e) {
                \Illuminate\Support\Facades\Log::error("Jobs API Error: " . $e->getMessage());
                return null;
            }
        });

        $featuredJobs = collect([]);
        $categories = collect([]);

        if ($apiData) {
            $allJobs = collect($apiData['data']);
            
            // Get latest 9 jobs for featured section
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

        return Inertia::render('Welcome', [
            'pageData' => $homeData,
            'featuredJobs' => $featuredJobs->values()->all(),
            'categories' => $categories->all(),
            'latestPosts' => $latestPosts,
            'canLogin' => \Illuminate\Support\Facades\Route::has('login'),
            'canRegister' => \Illuminate\Support\Facades\Route::has('register'),
        ]);
    }

    public function index(Request $request)
    {
        $apiData = \Illuminate\Support\Facades\Cache::remember('api_jobs_data', 600, function() {
            try {
                $response = \Illuminate\Support\Facades\Http::timeout(5)->withoutVerifying()->get('https://panel.saatlikis.tr/api/jobs');
                return $response->successful() ? $response->json() : null;
            } catch (\Exception $e) {
                \Illuminate\Support\Facades\Log::error("Jobs API Error: " . $e->getMessage());
                return null;
            }
        });
        
        $jobsData = collect([]);
        $availableCategories = [];
        $availableCities = [];
        
        if ($apiData) {
            $jobsData = collect($apiData['data']);
            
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
            'filters' => $request->only(['search', 'city', 'category', 'wage', 'urgent', 'sort']),
            'availableCategories' => $availableCategories ?? [],
            'availableCities' => $availableCities ?? [],
        ]);
    }

    public function show($idOrSlug)
    {
        $apiData = \Illuminate\Support\Facades\Cache::remember('api_jobs_data', 600, function() {
            try {
                $response = \Illuminate\Support\Facades\Http::timeout(5)->withoutVerifying()->get('https://panel.saatlikis.tr/api/jobs');
                return $response->successful() ? $response->json() : null;
            } catch (\Exception $e) {
                \Illuminate\Support\Facades\Log::error("Jobs API Error: " . $e->getMessage());
                return null;
            }
        });
        
        if (!$apiData) {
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
            'address' => $jobRaw['address'],
            'latitude' => $jobRaw['latitude'],
            'longitude' => $jobRaw['longitude'],
            'requirements' => is_array($jobRaw['requirements']) ? $jobRaw['requirements'] : [],
            'created_at' => $jobRaw['created_at'],
            'company' => (object)[
                'name' => $jobRaw['employer_name'],
                'logo_path' => $jobRaw['employer_photo_url'],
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
